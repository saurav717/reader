/**
 * The PDF and arXiv proxy as a Cloudflare Worker, for when the app is on a
 * static host (GitHub Pages) that cannot run `server/api.js`.
 *
 * This duplicates the routes in server/api.js rather than importing them: the
 * Workers runtime speaks Request/Response, not Node's req/res, so there is no
 * shared shape to reuse. Keep the two in step. The one thing both do share is
 * `server/fetchPdf.js`, which is written against web APIs only — the rules for
 * which URLs may be fetched are too important to keep two copies of.
 *
 * Deploy:  npx wrangler deploy
 * Then rebuild the app with VITE_API_BASE=https://<your-worker>.workers.dev (or its custom domain)
 */
import { disposition, fetchChecked, readPdf, rejectUrl } from '../server/fetchPdf.js';
import { fetchOpenReview, openReviewAccount, openReviewFiles, saidChallenge } from '../server/openreview.js';
import { pmcFiles } from '../server/pmc.js';
import {
  authorSearchUrl,
  getScholar,
  parseAuthors,
  parseCitationView,
  parseProfile,
  parseProfileWorks,
  parseResults,
  profileUrl,
  profileSort,
  searchUrl,
  versionsUrl,
  workUrl,
} from '../server/scholar.js';
import { askServices, servicesLabel } from '../server/scholarServices.js';
import { captchaPassed, emailAllowed, googleEmail, issuePass, readPass } from '../server/passes.js';
import { addressTag, invitationMail, mailConfigured, sendMail, tryItMail } from '../server/mail.js';
import { contributionsAsked, readContributions } from '../server/contributionReader.js';
import { PROFILE_MODEL } from '../server/profileReader.js';
import { aiCounts } from './usage.js';
import { checkRequest, GeminiRefused, MAX_REQUEST_BYTES, relayGemini, tokensOf as geminiTokens, usageIn as geminiUsageIn } from '../server/geminiRelay.js';
import { aiForEveryone, aiKey, aiKeys, AiRefused, anthropicTokens, checkAi, deepseekTokens, KEY_NAMES, relayAi, relayedUsage, usageIn } from '../server/aiRelay.js';
import { fetchPicture, readPage, searchImages, searchWeb, webAvailable, WebRefused } from '../server/webSearch.js';
import { handleColab, isColabPath, readSocketTicket } from '../server/colab.js';
import { bridgeSocket } from './colabSocket.js';
import { cloudRunPlan, handleLatex, isLatexPath, latexAvailable, latexCompiler, latexMonth } from './latex.js';
import { handleGithub, isGithubPath } from './github.js';
import { googleDesktopConfigured, handleGoogleDesktop, isGoogleDesktopPath } from './googleDesktop.js';
import { readBalance } from './deepseekBalance.js';
import { accessToken, gcloudAction, gcloudConfigured, gcloudOverview, projectOf } from './gcloud.js';
import { checkVertex, relayVertex, vertexCatalogue, vertexHealth, VertexRefused } from '../server/vertexRelay.js';
import { cloudflareOverview } from './cloudflare.js';
import { mailOverview, unblockAddress } from './mailUsage.js';
import { FRESH_MS as TAVILY_FRESH_MS, readTavilyUsage } from './tavilyUsage.js';
import * as browse from './browse.js';
import { askGranola, granolaKeyOf, granolaPath, makeUpload, makeZoomMeeting, recallApiUrl, recallConfigured, zoomConfigured } from './meetings.js';
import { CITE_ACCEPT, citeContentType, citeSourceUrl } from '../server/citeSources.js';
import * as browserless from './browserless.js';

// The Durable Object that holds the browser session open; the runtime needs
// it exported from the entry. See worker/browserSession.js.
export { BrowserSession } from './browserSession.js';
export { Usage } from './usage.js';
export { Devices } from './devices.js';
export { Kernels } from './kernels.js';
export { AgentJob } from './agentJobs.js';
export { ProjectMove } from './moves.js';
import { handleMoves, isMovesPath } from './moves.js';
import { isJobId, jobsEnabled, PROVIDERS as JOB_PROVIDERS } from './agentJobs.js';
import { DEEPSEEK_OFF, deepseekEnabled, handleDeepseekSwitch } from './deepseekSwitch.js';
export { LatexJob } from './latex.js';
export { ProjectRoom } from './projectRoom.js';
export { Invites } from './invites.js';
import { rateLimited, refusal } from './browserSession.js';
import { accountSummary, eraseAccount } from './account.js';

const ARXIV_ID = /^(?:[0-9]{4}\.[0-9]{4,5}|[a-z-]+(?:\.[A-Z]{2})?\/[0-9]{7})(?:v[0-9]+)?$/;
const UA = 'reader/0.1 (personal research reading tool)';
const ASSET_HOSTS = new Set(['arxiv.org', 'ar5iv.labs.arxiv.org', 'ar5iv.org', 'browse.arxiv.org']);

// Which origins may call this worker. Narrow it to your own site: a wide-open
// proxy is one anybody can point at arXiv on your account's quota.
const ALLOWED_ORIGINS = ['https://koios.dev', 'http://localhost:5173', 'http://localhost:8080'];

function cors(origin) {
  const allowed = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    'Access-Control-Allow-Origin': allowed,
    'Vary': 'Origin',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, PATCH, DELETE, OPTIONS',
    // The browser session's input arrives as JSON; the app's token and its
    // client id come as headers (see `authorized` and `clientOf` below).
    'Access-Control-Allow-Headers': 'Content-Type, Authorization, X-Reader-Client, X-Google-Token, X-Captcha-Token, X-Granola-Key, X-Provider-Key',
    'Access-Control-Max-Age': '86400',
    // Only ever https to this proxy, for a year, so a browser that has been here once never tries http.
    'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
  };
}

/** A string from a request body, cut to size; anything else is nothing. */
const text = (value, max) => (typeof value === 'string' ? value.slice(0, max) : '');

const json = (body, status, headers) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json; charset=utf-8', ...headers },
  });

/**
 * Who may use what costs something or belongs to someone. A Worker on the
 * open internet is reachable by anyone who reads its address out of the
 * site's JavaScript, and an Origin header is a browser's courtesy, not a
 * credential — anything but a browser sends whichever it likes. So the
 * routes that drive a browser, keep or use a sign-in, or spend a metered
 * account (Browserless, SerpApi) take a token: the READER_TOKEN secret,
 * which whoever runs this Worker pastes into Settings → Paper proxy once.
 *
 *     npx wrangler secret put READER_TOKEN
 *
 * Without the secret those routes are simply off, and say so. Everything a
 * stranger could do no harm with — arXiv, an open-access PDF, Scholar asked
 * directly — needs no token, so the site keeps working for a visitor who
 * has none.
 */
const TOKEN_MESSAGE = 'sign in with Google to use this (Settings → Google), or paste this proxy’s token under Settings → Paper proxy';
const NO_TOKEN_MESSAGE = 'this Worker has no READER_TOKEN secret, so what needs one is off — see wrangler.toml';

function sameSecret(given, expected) {
  // Compared byte for byte whatever the outcome, so a wrong token takes as
  // long to refuse as a nearly right one.
  const a = new TextEncoder().encode(given);
  const b = new TextEncoder().encode(expected);
  let differ = a.length ^ b.length;
  for (let i = 0; i < Math.max(a.length, b.length); i += 1) differ |= (a[i] ?? 0) ^ (b[i] ?? 0);
  return differ === 0;
}

/**
 * Who the request is from, as far as the gated routes care: the owner, with
 * READER_TOKEN itself; anyone signed in with Google, with the pass this
 * Worker gave them (see server/passes.js); or nobody — null.
 */
async function authorized(request, env) {
  const expected = String(env.READER_TOKEN || '').trim();
  if (!expected) return null;
  const given = (request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!given) return null;
  if (sameSecret(given, expected)) return { owner: true };
  const pass = await readPass(given, expected);
  if (!pass || !emailAllowed(pass.email, env.READER_EMAILS)) return null;
  // Signed in as one of the owners named in READER_OWNERS: the owner, by
  // their Google account, with no token to keep — the usage tally is theirs
  // to read, and the per-person limit is not for them.
  const owners = String(env.READER_OWNERS || '').trim();
  return owners && emailAllowed(pass.email, owners) ? { email: pass.email, owner: true } : { email: pass.email };
}

// Google sign-ins already checked with Google, by a hash of the token: the
// Usage page asks a few routes at once, and Google needn't be asked each time.
const ownersSeen = new Map();
const OWNER_SEEN_MS = 5 * 60_000;

async function tokenKey(token) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(token));
  return btoa(String.fromCharCode(...new Uint8Array(digest)));
}

/**
 * Who asks for the owner's routes (the Usage page): READER_TOKEN or an owner's
 * pass, as `authorized` says; or else, with no pass at all, a Google sign-in
 * itself (X-Google-Token) whose email Google vouches for, for this app's client
 * ID, and READER_OWNERS names. The owner is known by the email they sign in
 * with, with no pass or captcha first. Anyone else's sign-in gets nothing here.
 */
async function ownerAuthorized(request, env) {
  const who = await authorized(request, env);
  if (who?.owner) return who;
  const owners = String(env.READER_OWNERS || '').trim();
  const googleToken = (request.headers.get('X-Google-Token') || '').trim();
  if (!owners || !googleToken || !env.GOOGLE_CLIENT_ID) return who;
  const key = await tokenKey(googleToken);
  const seen = ownersSeen.get(key);
  let email = seen && seen.until > Date.now() ? seen.email : null;
  if (!email) {
    email = await googleEmail(googleToken, env.GOOGLE_CLIENT_ID).catch(() => null);
    if (!email) return who;
    if (ownersSeen.size > 200) ownersSeen.clear();
    ownersSeen.set(key, { email, until: Date.now() + OWNER_SEEN_MS });
  }
  return emailAllowed(email, owners) ? { email, owner: true } : who;
}

/** The invitations ledger (worker/invites.js): a call on it, or nothing where it is not bound. */
async function invites(env, route, body) {
  if (!env.INVITES) return null;
  try {
    const answer = await env.INVITES.get(env.INVITES.idFromName('invites')).fetch(`https://invites${route}`, body ? { method: 'POST', body: JSON.stringify(body) } : undefined);
    return await answer.json();
  } catch {
    return null;
  }
}

/** A mail the Worker tried to send, into the site's mail log (worker/invites.js) for the Usage page's Email tab. */
function logMail(env, ctx, entry) {
  if (!env.INVITES) return;
  const done = invites(env, '/mail', entry);
  if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(done);
}

/**
 * Whether a signed-in person is asking faster than a person does — the one
 * guard on the owner's paid accounts now that anyone with a Google account
 * may use them. The owner is never limited; without the binding, nobody is.
 */
async function personOverLimit(env, who) {
  if (!who?.email || who.owner || !env.PERSON_LIMIT) return false;
  try {
    const { success } = await env.PERSON_LIMIT.limit({ key: who.email });
    return !success;
  } catch {
    return false;
  }
}

/**
 * Put `counts` on the tally of whoever `who` is (see worker/usage.js): their
 * email for a pass, "owner" for READER_TOKEN itself. After the answer has
 * gone, where the runtime lets it; never in the way of one.
 */
function tally(env, ctx, who, counts) {
  if (!env.USAGE || !who) return;
  const email = who.email || 'owner';
  const done = env.USAGE.get(env.USAGE.idFromName('usage'))
    .fetch('https://usage/record', { method: 'POST', body: JSON.stringify({ email, counts, at: Date.now() }) })
    .catch(() => undefined);
  if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(done);
}

/**
 * Ask DeepSeek for the owner's balance and keep it as a snapshot in the Usage
 * object. Nothing without DEEPSEEK_KEY; DeepSeek's refusal comes back as the
 * reason, never thrown.
 */
async function snapshotDeepSeek(env) {
  const key = String(env.DEEPSEEK_KEY || '').trim();
  if (!key || !env.USAGE) return null;
  try {
    const snapshot = await readBalance(key);
    await env.USAGE.get(env.USAGE.idFromName('usage')).fetch('https://usage/balance/record', {
      method: 'POST',
      body: JSON.stringify({ snapshot, at: Date.now() }),
    });
    return null;
  } catch (error) {
    return String(error?.message || error);
  }
}

/**
 * Ask Tavily what the owner's key has used and keep it as a snapshot in the
 * Usage object — unless the last snapshot is fresher than `minAge`, since
 * Tavily allows ten such asks in ten minutes. Nothing without TAVILY_KEY;
 * Tavily's refusal comes back as the reason, never thrown.
 */
async function snapshotTavily(env, { minAge = 0 } = {}) {
  const key = String(env.TAVILY_KEY || '').trim();
  if (!key || !env.USAGE) return null;
  const usage = env.USAGE.get(env.USAGE.idFromName('usage'));
  try {
    if (minAge) {
      const { account } = await (await usage.fetch('https://usage/tavily/report?days=1')).json();
      if (account && Date.now() - account.at < minAge) return null;
    }
    const snapshot = await readTavilyUsage(key);
    await usage.fetch('https://usage/tavily/record', { method: 'POST', body: JSON.stringify({ snapshot, at: Date.now() }) });
    return null;
  } catch (error) {
    return String(error?.message || error);
  }
}

/** The routes that ask a model on this Worker's own key, and whose. */
const AI_ROUTES = { '/ai/anthropic': 'anthropic', '/ai/deepseek': 'deepseek', '/ai/gemini': 'gemini' };
/** Google Cloud's Vertex AI, by the family of API the model speaks (server/vertexRelay.js). */
const VERTEX_ROUTES = { '/ai/vertex/gemini': 'gemini', '/ai/vertex/anthropic': 'anthropic', '/ai/vertex/openai': 'openai' };
const AI_NAMES = { anthropic: 'Claude', deepseek: 'DeepSeek', gemini: 'Gemini' };

/** The refusal, worded for whether there is a token to give at all. */
const needsToken = (env, headers) =>
  json({ error: env.READER_TOKEN ? TOKEN_MESSAGE : NO_TOKEN_MESSAGE, token: true, google: Boolean(env.READER_TOKEN && env.GOOGLE_CLIENT_ID) }, 401, headers);

/**
 * Which browser this is: an id the app makes up once and keeps, sent with
 * every request. The browser session and the jar of cookies are both kept
 * under it, so one person's sign-in is never another's. Its shape is
 * checked and nothing else: it is a name, not a secret — the session token
 * and READER_TOKEN are the secrets.
 */
const CLIENT_ID = /^[A-Za-z0-9_-]{16,64}$/;
function clientOf(request, url) {
  const given = request.headers.get('X-Reader-Client') || url.searchParams.get('client') || '';
  return CLIENT_ID.test(given) ? given : '';
}

/** Who is asking, for the rate limit: the connecting address. */
const addressOf = (request) => request.headers.get('CF-Connecting-IP') || 'unknown';

/**
 * How many times a minute one address may ask for a file. A rate-limit
 * binding in wrangler.toml; without one the Worker relies on the token
 * alone, which is what gates the paths that cost anything.
 */
async function overLimit(env, request) {
  if (!env.PDF_LIMIT) return false;
  try {
    const { success } = await env.PDF_LIMIT.limit({ key: addressOf(request) });
    return !success;
  } catch {
    return false;
  }
}

/**
 * How many Google sign-ins a minute one address may try (LOGIN_LIMIT in
 * wrangler.toml, five). Asked before anything else is done with a sign-in —
 * before Google or Turnstile is asked — so a script hammering /auth/google
 * costs one counter and nothing more. Without the binding, nobody is held.
 */
async function loginOverLimit(env, request) {
  if (!env.LOGIN_LIMIT) return false;
  try {
    const { success } = await env.LOGIN_LIMIT.limit({ key: addressOf(request) });
    return !success;
  } catch {
    return false;
  }
}

/**
 * Whether sign-ins must come with a Turnstile answer: when the Worker has
 * both halves of a Turnstile widget, the public site key (a var, which
 * /health hands the app so it can draw the widget) and the secret.
 */
const captchaSiteKey = (env) => (String(env.TURNSTILE_SITE_KEY || '').trim() && String(env.TURNSTILE_SECRET || '').trim() ? String(env.TURNSTILE_SITE_KEY).trim() : null);

/**
 * The one session object, which holds the browser. It lives where its
 * first request came from, which is near the person and, when the browser
 * is at Browserless, far from the browser — and every frame and every
 * click crosses that distance. BROWSER_SESSION_LOCATION, a plain var,
 * asks for it to be made near the browser instead (wnam for Browserless's
 * San Francisco, weur for London or Amsterdam); the object is named by
 * the hint, so changing it makes a new one there.
 */
function sessionStub(env, client) {
  const hint = String(env.BROWSER_SESSION_LOCATION || '').trim().toLowerCase();
  // One object per browser that uses the reader, named by its client id —
  // never one for everyone, whose screen and sign-in the next visitor
  // would land in.
  const name = `client:${client}${hint ? `@${hint}` : ''}`;
  return env.BROWSER_SESSION.get(env.BROWSER_SESSION.idFromName(name), hint ? { locationHint: hint } : undefined);
}

export default {
  async fetch(request, env = {}, ctx = undefined) {
    // A SerpApi key, as a secret: `npx wrangler secret put SERPAPI_KEY`. With
    // it, Scholar is asked through SerpApi, which is the one way Scholar
    // answers a Worker at all. See server/serpapi.js.
    const serpKey = (env.SERPAPI_KEY || '').trim();
    // A Serply key, the same way: `npx wrangler secret put SERPLY_KEY`. Serply
    // fetches Scholar's own pages, read by the parsers the direct way uses,
    // and is asked first when both are set. See server/serply.js.
    const serplyKey = (env.SERPLY_KEY || '').trim();
    // The keys Ask AI's Web button searches with, first set first (server/webSearch.js).
    const webKeys = { tavily: (env.TAVILY_KEY || '').trim(), brave: (env.BRAVE_KEY || '').trim(), serply: serplyKey, serpapi: serpKey };
    const origin = request.headers.get('Origin') || '';
    const headers = cors(origin);
    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers });
    const url = new URL(request.url);
    const path = url.pathname.replace(/^\/api(?=\/|$)/, '') || '/';
    if (request.method !== 'GET' && !path.startsWith('/access/') && !path.startsWith('/scholar/captcha') && !path.startsWith('/browse/') && path !== '/auth/google' && path !== '/account' && !path.startsWith('/devices/') && !path.startsWith('/kernels/') && !path.startsWith('/rooms') && path !== '/zoom/meetings' && path !== '/notes/upload' && path !== '/invite' && !path.startsWith('/invites') && path !== '/usage/ai' && path !== '/usage/gcloud/service' && !path.startsWith('/usage/mail/') && path !== '/site/look' && path !== '/site/agent-jobs' && path !== '/site/deepseek' && !path.startsWith('/agent-jobs/') && !isMovesPath(path) && !AI_ROUTES[path] && !VERTEX_ROUTES[path] && !isColabPath(path) && !isLatexPath(path) && !isGithubPath(path) && !isGoogleDesktopPath(path)) {
      return json({ error: 'method not allowed' }, 405, headers);
    }

    try {
      if (path === '/health') {
        // DeepSeek only while the owner's switch is on (worker/deepseekSwitch.js): off, the site holds no key for it as far as the app is concerned.
        const deepseek = await deepseekEnabled(env);
        return json(
          { ok: true, access: false, auth: Boolean(String(env.READER_TOKEN || '').trim()), google: Boolean(String(env.READER_TOKEN || '').trim() && env.GOOGLE_CLIENT_ID), googleClientId: String(env.GOOGLE_CLIENT_ID || ''), captcha: captchaSiteKey(env), browse: browse.availability(env).available, gemini: Boolean(aiKey(env, 'gemini')), ai: { ...aiKeys(env), deepseek: deepseek && aiKeys(env).deepseek }, deepseek, vertex: vertexHealth(env, { configured: gcloudConfigured(env), project: projectOf(env) }), web: webAvailable(webKeys), colab: true, latex: latexAvailable(env), latexOn: latexCompiler(env), zoom: zoomConfigured(env), googleDesktop: googleDesktopConfigured(env), notes: recallConfigured(env) ? { recall: recallApiUrl(env) } : false, scholar: servicesLabel({ serply: serplyKey, serpapi: serpKey }, env.SCHOLAR_FIRST), mail: mailConfigured(env) },
          200,
          headers,
        );
      }

      // A Google sign-in, swapped for a pass: see server/passes.js. POST, from
      // this app only, with the signed-in person's Google access token.
      if (path === '/auth/google') {
        if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
        if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'not from this app' }, 403, headers);
        const secret = String(env.READER_TOKEN || '').trim();
        if (!secret || !env.GOOGLE_CLIENT_ID) {
          return json({ error: 'this Worker does not take Google sign-ins: it needs READER_TOKEN and GOOGLE_CLIENT_ID — see wrangler.toml' }, 501, headers);
        }
        // A few tries a minute from one address, then a wait: a person signs
        // in once, a bot over and over.
        if (await loginOverLimit(env, request)) {
          return json({ error: 'too many sign-ins from this address; wait a minute and try again', limited: true }, 429, { ...headers, 'Retry-After': '60' });
        }
        // Renewing a pass that is still good needs no captcha — it happens
        // quietly, with no widget on the screen, and the pass already says a
        // person solved one. Anything else does, when the Worker has Turnstile.
        const held = await readPass((request.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '').trim(), secret);
        const siteKey = captchaSiteKey(env);
        if (siteKey && !held && !(await captchaPassed(request.headers.get('X-Captcha-Token') || '', String(env.TURNSTILE_SECRET).trim(), addressOf(request)))) {
          return json({ error: 'the check that you are a person did not pass; tick it again, then sign in', captcha: siteKey }, 403, headers);
        }
        const email = await googleEmail(request.headers.get('X-Google-Token') || '', env.GOOGLE_CLIENT_ID);
        if (!email) return json({ error: 'Google did not vouch for that sign-in; sign in again' }, 401, headers);
        if (siteKey && held && held.email !== email) {
          return json({ error: 'the check that you are a person did not pass; tick it again, then sign in', captcha: siteKey }, 403, headers);
        }
        // Anyone signed in, unless the owner has named who in READER_EMAILS.
        if (!emailAllowed(email, env.READER_EMAILS)) {
          return json({ error: `${email} is not on this proxy's list; ask whoever runs it to add you` }, 403, headers);
        }
        const pass = await issuePass(email, secret);
        tally(env, ctx, { email }, { signin: 1 });
        // An invitation by mail to this address is taken up by the sign-in (worker/invites.js).
        if (env.INVITES && ctx?.waitUntil) ctx.waitUntil(invites(env, '/converted', { email, how: 'signin' }));
        const { expires } = await readPass(pass, secret);
        return json({ pass, email, expires }, 200, { ...headers, 'Cache-Control': 'no-store' });
      }

      // LaTeX compiled for anyone signed in, on Cloud Run or GitHub Actions: worker/latex.js.
      // A person's GitHub token, kept sealed, and the few GitHub calls made with it: worker/github.js.
      if (isGithubPath(path)) return await handleGithub(request, env, path, { json, headers, authorized, personOverLimit, origins: ALLOWED_ORIGINS });
      // The Reader app staying signed in to Google: the code flow's exchange and renewals, worker/googleDesktop.js.
      if (isGoogleDesktopPath(path)) return await handleGoogleDesktop(request, env, path, { json, headers, origins: ALLOWED_ORIGINS, overLimit: loginOverLimit });

      if (isLatexPath(path)) return await handleLatex(request, env, path, { json, headers, authorized, personOverLimit, tally: (who, counts) => tally(env, ctx, who, counts) });

      // Whose pass this is: the Companion asks, to know which account a page
      // that wants to pair or claim it is signed in as (it can't read a pass).
      if (path === '/me') {
        const who = await authorized(request, env);
        if (!who?.email) return json({ error: 'sign in with Google first' }, 401, headers);
        return json({ email: who.email }, 200, { ...headers, 'Cache-Control': 'no-store' });
      }

      // "Delete my account" (worker/account.js): GET says what is kept about the account signed in, POST deletes it
      // all. Deleting takes the pass and a Google token for the same account, checked with Google now — a pass
      // alone, which lasts thirty days, is not enough to delete someone.
      if (path === '/account') {
        if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'not from this app' }, 403, headers);
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        const who = await authorized(request, env);
        if (!who?.email) return json({ error: 'sign in with Google first' }, 401, noStore);
        if (request.method === 'GET') return json(await accountSummary(env, who.email), 200, noStore);
        if (request.method !== 'DELETE') return json({ error: 'GET or DELETE' }, 405, noStore);
        const proved = env.GOOGLE_CLIENT_ID ? await googleEmail(request.headers.get('X-Google-Token') || '', env.GOOGLE_CLIENT_ID).catch(() => null) : null;
        if (proved !== who.email) return json({ error: 'sign in with Google again to delete this account', reauth: true }, 403, noStore);
        const client = clientOf(request, url);
        // The rooms the page's own library says it is in, beside the ledger's: a room one of them lost is still seen to.
        const body = await request.json().catch(() => ({}));
        const rooms = Array.isArray(body.rooms) ? body.rooms.filter((id) => /^[0-9a-f]{32}$/.test(String(id))).slice(0, 200) : [];
        const done = await eraseAccount(env, who.email, { client, rooms, browserSession: client && env.BROWSER_SESSION ? sessionStub(env, client) : null });
        return json({ ok: true, ...done }, 200, noStore);
      }

      // The computers an account has connected: worker/devices.js. The list
      // and claiming and forgetting take the account's pass; a Companion's
      // beat takes the secret it was given when claimed.
      if (path === '/devices' || path.startsWith('/devices/')) {
        if (!env.DEVICES) return json({ error: 'no DEVICES object is bound here — see wrangler.toml' }, 501, headers);
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        const of = (email) => env.DEVICES.get(env.DEVICES.idFromName(`devices:${email.toLowerCase()}`));
        if (path === '/devices/beat') {
          const body = await request.json().catch(() => ({}));
          if (typeof body.email !== 'string' || !body.email) return json({ error: 'whose computer?' }, 400, headers);
          const answer = await of(body.email).fetch('https://devices/beat', { method: 'POST', body: JSON.stringify(body) });
          return json(await answer.json(), answer.status, noStore);
        }
        const who = await authorized(request, env);
        if (!who?.email) return json({ error: 'sign in with Google to see your computers' }, 401, headers);
        if (path === '/devices') {
          const answer = await of(who.email).fetch('https://devices/list');
          return json(await answer.json(), answer.status, noStore);
        }
        if (path === '/devices/claim' || path === '/devices/forget') {
          const body = await request.json().catch(() => ({}));
          const answer = await of(who.email).fetch(`https://devices${path.slice('/devices'.length)}`, { method: 'POST', body: JSON.stringify(body) });
          return json({ ...(await answer.json()), email: who.email }, answer.status, noStore);
        }
        return json({ error: 'not found' }, 404, headers);
      }

      // The kernels and runs an account has going (worker/kernels.js): a row per project, read by a browser that
      // opens the project elsewhere to join the same kernel and follow what runs. The account's pass, every call.
      if (path === '/kernels' || path.startsWith('/kernels/')) {
        if (!env.KERNELS) return json({ error: 'no KERNELS object is bound here — see wrangler.toml' }, 501, headers);
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        const who = await authorized(request, env);
        if (!who?.email) return json({ error: 'sign in with Google first' }, 401, headers);
        const object = env.KERNELS.get(env.KERNELS.idFromName(`kernels:${who.email.toLowerCase()}`));
        if (path === '/kernels') {
          const answer = await object.fetch('https://kernels/list');
          return json(await answer.json(), answer.status, noStore);
        }
        if (path === '/kernels/put' || path === '/kernels/drop') {
          if (request.method !== 'POST') return json({ error: 'POST' }, 405, noStore);
          const body = await request.json().catch(() => ({}));
          const answer = await object.fetch(`https://kernels${path.slice('/kernels'.length)}`, { method: 'POST', body: JSON.stringify(body) });
          return json(await answer.json(), answer.status, noStore);
        }
        return json({ error: 'not found' }, 404, headers);
      }

      // "Invite someone": a mail from someone signed in to a colleague or anyone who may never have opened Reader — what it
      // is, a note of their own, and the site's address (server/mail.js). Only a link to this app is ever sent,
      // under the same per-person limit as Scholar; where READER_EMAILS limits who may sign in, an address not on
      // it is refused here with the reason, rather than mailed an invitation it cannot take up.
      if (path === '/invite') {
        if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        const who = await authorized(request, env);
        if (!who?.email) return json({ error: 'sign in with Google to invite someone' }, 401, headers);
        if (!mailConfigured(env)) return json({ error: 'this site cannot send mail: MAIL_API_KEY and MAIL_FROM are not set (wrangler.toml)' }, 501, headers);
        const body = await request.json().catch(() => ({}));
        const to = String(body.email || '').trim().toLowerCase();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return json({ error: 'an email address' }, 400, headers);
        const link = String(body.link || '').trim();
        if (!ALLOWED_ORIGINS.some((allowed) => link === allowed || link.startsWith(`${allowed}/`))) return json({ error: 'only a link to this site is sent' }, 400, headers);
        const limited = String(env.READER_EMAILS || '').trim();
        if (limited && !emailAllowed(to, limited)) return json({ error: `${to} could not sign in here: this site's sign-in is limited to certain addresses (READER_EMAILS). Add theirs there first.` }, 403, noStore);
        if (await personOverLimit(env, who)) return json({ error: 'too many invitations at once; try again in a minute' }, 429, noStore);
        const mail = tryItMail({ to, inviter: text(body.name, 200), inviterEmail: who.email, note: text(body.note, 1000), link });
        const sent = await sendMail(env, { to, ...mail, replyTo: who.email });
        logMail(env, ctx, { kind: 'try', to, by: who.email, ok: sent.ok, error: sent.error });
        if (sent.ok) await invites(env, '/event', { kind: 'mail', by: who.email, byName: text(body.name, 200), to });
        return json(sent.ok ? { ok: true, to } : { ok: false, error: sent.error }, sent.ok ? 200 : 502, noStore);
      }

      // Invitations that need no link in hand (worker/invites.js): a personal link with your name and a note,
      // what a link says to whoever opens it, who signed in from it, and the projects waiting for you.
      if (path === '/invites' || path.startsWith('/invites/')) {
        if (!env.INVITES) return json({ error: 'no INVITES object is bound here — see wrangler.toml' }, 501, headers);
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        const opened = /^\/invites\/link\/([a-z0-9]{6,20})$/.exec(path);
        // What a link says, to anyone who opens it: a name and a note, nothing more.
        if (opened && request.method === 'GET') {
          const answer = await invites(env, `/link/${opened[1]}?open=${url.searchParams.get('open') === '1' ? '1' : '0'}`);
          return json(answer ?? { error: 'no such link' }, answer && !answer.error ? 200 : 404, noStore);
        }
        const who = await authorized(request, env);
        if (!who?.email) return json({ error: 'sign in with Google first' }, 401, headers);
        if (path === '/invites/link' && request.method === 'POST') {
          const body = await request.json().catch(() => ({}));
          const site = String(body.link || '').trim();
          if (!ALLOWED_ORIGINS.some((allowed) => site === allowed || site.startsWith(`${allowed}/`))) return json({ error: 'only a link to this site' }, 400, headers);
          if (await personOverLimit(env, who)) return json({ error: 'too many links at once; try again in a minute' }, 429, noStore);
          const made = await invites(env, '/link', { by: who.email, byName: text(body.name, 200), note: text(body.note, 1000) });
          if (!made?.token) return json({ error: 'the link could not be made' }, 502, noStore);
          return json({ token: made.token, expiresAt: made.expiresAt, url: `${site}${site.includes('?') ? '&' : '?'}invite=${made.token}` }, 200, noStore);
        }
        const joined = /^\/invites\/link\/([a-z0-9]{6,20})\/joined$/.exec(path);
        if (joined && request.method === 'POST') {
          const body = await request.json().catch(() => ({}));
          const answer = await invites(env, `/link/${joined[1]}/joined`, { email: who.email, name: text(body.name, 200) });
          return json(answer ?? { error: 'no such link' }, answer && !answer.error ? 200 : 404, noStore);
        }
        if (path === '/invites/inbox') return json((await invites(env, `/inbox?email=${encodeURIComponent(who.email)}`)) ?? { invitations: [] }, 200, noStore);
        if (path === '/invites/mine') return json((await invites(env, `/mine?email=${encodeURIComponent(who.email)}`)) ?? {}, 200, noStore);
        return json({ error: 'not found' }, 404, headers);
      }

      // A meeting's Zoom call, made by the site's Zoom app, and its notes read back from Granola with the person's own key
      // (worker/meetings.js). Both for someone signed in, so the Worker is nobody's open relay.
      if (path === '/zoom/meetings' || path === '/notes/upload' || path === '/granola' || path.startsWith('/granola/')) {
        const who = await authorized(request, env);
        if (!who) return json({ error: 'sign in with Google first' }, 401, headers);
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        if (path === '/zoom/meetings') {
          if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
          if (!zoomConfigured(env)) return json({ error: 'this site has no Zoom app set up — paste the meeting’s link instead' }, 501, headers);
          try {
            return json(await makeZoomMeeting(env, await request.json().catch(() => ({}))), 200, noStore);
          } catch (error) {
            return json({ error: error.message }, error.status || 502, headers);
          }
        }
        // A recording of a meeting on the person's own computer (desktop/app/main.js): the token it uploads with.
        if (path === '/notes/upload') {
          if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
          if (!recallConfigured(env)) return json({ error: 'this site has no Recall.ai key set up, so meetings cannot be recorded here' }, 501, headers);
          if (await personOverLimit(env, who)) return json({ error: 'too many recordings at once; try again in a minute' }, 429, headers);
          try {
            return json({ ...(await makeUpload(env)), apiUrl: recallApiUrl(env) }, 200, noStore);
          } catch (error) {
            return json({ error: error.message }, error.status || 502, headers);
          }
        }
        const key = granolaKeyOf(request);
        if (!key) return json({ error: 'a Granola API key, in Settings → Meetings' }, 400, headers);
        const asked = granolaPath(path, url.search);
        if (!asked) return json({ error: 'not found' }, 404, headers);
        const answer = await askGranola(key, asked);
        return json(answer.body, answer.status, noStore);
      }

      // A project shared with the people you work with: worker/projectRoom.js.
      // Every call takes the account's pass; the room checks the email on it
      // against its members. The live socket is taken only from this app.
      if (path === '/rooms' || path.startsWith('/rooms/')) {
        if (!env.ROOMS) return json({ error: 'no ROOMS object is bound here — see wrangler.toml' }, 501, headers);
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        // The live socket carries no headers of its own: the page sends its pass as a subprotocol, read here as the Authorization header would be.
        let asked = request;
        if (path.endsWith('/live') && !request.headers.get('Authorization')) {
          const pass = (request.headers.get('Sec-WebSocket-Protocol') || '').split(',').map((item) => item.trim()).find((item) => item.startsWith('rp1.'));
          if (pass) asked = new Request(request, { headers: { ...Object.fromEntries(request.headers), Authorization: `Bearer ${pass}` } });
        }
        const who = await authorized(asked, env);
        if (!who?.email) return json({ error: 'sign in with Google to share a project' }, 401, headers);
        const roomOf = (id) => env.ROOMS.get(env.ROOMS.idFromName(`room:${id}`));
        const forward = async (id, route, body) => {
          const answer = await roomOf(id).fetch(`https://room${route}?email=${encodeURIComponent(who.email)}`, body ? { method: 'POST', body: JSON.stringify(body) } : undefined);
          return json(await answer.json(), answer.status, noStore);
        };
        if (path === '/rooms') {
          if (request.method !== 'POST') return json({ error: 'POST a project to share it' }, 405, headers);
          const body = await request.json().catch(() => ({}));
          // A new room, or the one the project already has: its id is the project's own to keep.
          const id = /^[0-9a-f]{32}$/.test(body.room || '') ? body.room : crypto.randomUUID().replace(/-/g, '');
          const answer = await roomOf(id).fetch(`https://room/create?email=${encodeURIComponent(who.email)}`, { method: 'POST', body: JSON.stringify({ ...body, room: id }) });
          const state = await answer.json();
          // The ledger (worker/invites.js) knows which rooms each account is in, to put a lost record back.
          if (answer.ok) await invites(env, '/member', { email: who.email, room: id, role: 'owner', project: state.project?.name });
          return json(state, answer.status, noStore);
        }
        if (path === '/rooms/mine') return json((await invites(env, `/rooms?email=${encodeURIComponent(who.email)}`)) ?? { rooms: [] }, 200, noStore);
        const [, , id, action = 'state'] = path.split('/');
        if (!/^[0-9a-f]{32}$/.test(id || '')) return json({ error: 'no such room' }, 404, headers);
        if (action === 'live') {
          if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'not from this app' }, 403, headers);
          if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return json({ error: 'a WebSocket upgrade' }, 426, headers);
          return roomOf(id).fetch(new URL(`https://room/live?email=${encodeURIComponent(who.email)}`), { headers: request.headers });
        }
        if (action === 'state') {
          // A member opening the room is also the ledger (worker/invites.js) hearing of them again: a record it lost is put back.
          const answer = await roomOf(id).fetch(`https://room/state?email=${encodeURIComponent(who.email)}`);
          const state = await answer.json();
          if (answer.ok && state.role) ctx?.waitUntil?.(invites(env, '/member', { email: who.email, room: id, role: state.role, project: state.project?.name }));
          return json(state, answer.status, noStore);
        }
        // The project's logbook (worker/logbook.js): read with a GET, changed with a POST naming the change.
        if (action === 'log') return forward(id, '/log', request.method === 'POST' ? await request.json().catch(() => ({})) : undefined);
        // An invitation is also a mail to the address, when the site can send one (server/mail.js): the
        // project's link, which only that Google account can join by. The link is the page's own, and is
        // sent only to an address of this app's, so the mailer writes nothing to anywhere else.
        if (action === 'invite') {
          if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
          const body = await request.json().catch(() => ({}));
          const answer = await roomOf(id).fetch(`https://room/invite?email=${encodeURIComponent(who.email)}`, { method: 'POST', body: JSON.stringify(body) });
          const state = await answer.json();
          if (!answer.ok) return json(state, answer.status, noStore);
          // The ledger (worker/invites.js): the invitee's inbox on Home, and the owner's tally — mailed or not.
          const inviter = (state.members || []).find((member) => member.email === who.email);
          await invites(env, '/event', { kind: 'project', by: who.email, byName: inviter?.name, to: String(body.email).trim().toLowerCase(), room: id, project: state.project?.name, role: body.role === 'viewer' ? 'viewer' : 'editor' });
          const link = String(body.link || '').trim();
          const sendable = mailConfigured(env) && ALLOWED_ORIGINS.some((allowed) => link.startsWith(`${allowed}/`));
          if (!sendable) return json({ ...state, mailed: false }, 200, noStore);
          if (await personOverLimit(env, who)) return json({ ...state, mailed: false, mailError: 'too many invitations at once; the link still works' }, 200, noStore);
          // The link carries a tag of the address it is for — never the address — so a page opened by another account can say so.
          const to = String(body.email).trim().toLowerCase();
          const addressed = `${link}${link.includes('?') ? '&' : '?'}for=${await addressTag(to)}`;
          const mail = invitationMail({ to, inviter: inviter?.name, inviterEmail: who.email, project: state.project?.name, question: state.project?.question, role: body.role === 'viewer' ? 'viewer' : 'editor', link: addressed });
          const sent = await sendMail(env, { to, ...mail, replyTo: who.email });
          logMail(env, ctx, { kind: 'project', to, by: who.email, ok: sent.ok, error: sent.error, project: state.project?.name });
          return json({ ...state, mailed: sent.ok, ...(sent.ok ? {} : { mailError: sent.error }) }, 200, noStore);
        }
        if (['join', 'project', 'uninvite', 'role', 'link', 'remove', 'leave', 'close'].includes(action)) {
          if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
          const body = await request.json().catch(() => ({}));
          const answer = await roomOf(id).fetch(`https://room/${action}?email=${encodeURIComponent(who.email)}`, { method: 'POST', body: JSON.stringify(body) });
          const state = await answer.json();
          // The ledger (worker/invites.js): an invitation taken up by joining, or taken back — and who is in which room.
          if (answer.ok && action === 'join') {
            await invites(env, '/converted', { email: who.email, name: text(body.name, 200), how: 'project', room: id });
            await invites(env, '/member', { email: who.email, room: id, role: state.role, project: state.project?.name });
          }
          if (answer.ok && action === 'uninvite') await invites(env, '/withdraw', { room: id, to: String(body.email || '').trim().toLowerCase() });
          if (answer.ok && action === 'leave') await invites(env, '/member', { email: who.email, room: id, gone: true });
          if (answer.ok && action === 'remove') await invites(env, '/member', { email: String(body.email || '').trim().toLowerCase(), room: id, gone: true });
          if (answer.ok && action === 'role') {
            const target = String(body.email || '').trim().toLowerCase();
            await invites(env, '/member', { email: target, room: id, role: body.role === 'owner' ? 'owner' : body.role === 'viewer' ? 'viewer' : 'editor', project: state.project?.name });
            if (body.role === 'owner') await invites(env, '/member', { email: who.email, room: id, role: 'editor', project: state.project?.name });
          }
          if (answer.ok && action === 'close') await invites(env, '/room-closed', { room: id, emails: state.members ?? [] });
          return json(state, answer.status, noStore);
        }
        return json({ error: 'not found' }, 404, headers);
      }

      // The site's look, for everyone: `koios` (the night, the gold, the
      // Titan where a page is empty) or `classic` (the theme before it).
      // Anyone may read it; the owner sets it, from Usage → The site. Kept
      // in the SESSIONS namespace, so a Worker without one keeps the default.
      if (path === '/site/look') {
        if (request.method === 'GET') {
          const kept = env.SESSIONS ? await env.SESSIONS.get('site:look').catch(() => null) : null;
          return json({ look: kept === 'classic' ? 'classic' : 'koios', stored: Boolean(env.SESSIONS) }, 200, { ...headers, 'Cache-Control': 'public, max-age=60' });
        }
        if (request.method === 'POST' || request.method === 'PUT') {
          const who = await ownerAuthorized(request, env);
          if (!who?.owner) return json({ error: 'the look is the owner’s to set: READER_TOKEN, or a Google sign-in named in READER_OWNERS' }, 401, headers);
          if (!env.SESSIONS) return json({ error: 'no SESSIONS namespace is bound here, so the look cannot be kept — see wrangler.toml' }, 501, headers);
          const asked = await request.json().catch(() => ({}));
          const look = asked?.look === 'classic' ? 'classic' : asked?.look === 'koios' ? 'koios' : null;
          if (!look) return json({ error: 'look must be "koios" or "classic"' }, 400, headers);
          await env.SESSIONS.put('site:look', look);
          return json({ look, stored: true }, 200, { ...headers, 'Cache-Control': 'no-store' });
        }
        return json({ error: 'GET or POST' }, 405, headers);
      }

      // A project's files moved by the machines at each end, the archive kept in R2 between them: worker/moves.js.
      if (isMovesPath(path)) return await handleMoves(request, env, ctx, path, { authorized, json, headers, allowedOrigins: ALLOWED_ORIGINS, needsToken });

      // Whether the agent's long answers are written on the Worker, so a
      // page that drops its connection doesn't lose them (worker/agentJobs.js):
      // on for everyone unless the owner turns it off, on Usage → The site.
      if (path === '/site/agent-jobs') {
        if (request.method === 'GET') {
          const kept = env.SESSIONS ? await env.SESSIONS.get('site:agentJobs').catch(() => null) : null;
          return json({ enabled: Boolean(env.AGENT_JOBS) && kept !== 'off', available: Boolean(env.AGENT_JOBS), stored: Boolean(env.SESSIONS) }, 200, { ...headers, 'Cache-Control': 'public, max-age=30' });
        }
        if (request.method === 'POST' || request.method === 'PUT') {
          const who = await ownerAuthorized(request, env);
          if (!who?.owner) return json({ error: 'this is the owner’s to set: READER_TOKEN, or a Google sign-in named in READER_OWNERS' }, 401, headers);
          if (!env.SESSIONS) return json({ error: 'no SESSIONS namespace is bound here, so the choice cannot be kept — see wrangler.toml' }, 501, headers);
          const asked = await request.json().catch(() => ({}));
          if (typeof asked?.enabled !== 'boolean') return json({ error: 'enabled must be true or false' }, 400, headers);
          await env.SESSIONS.put('site:agentJobs', asked.enabled ? 'on' : 'off');
          return json({ enabled: Boolean(env.AGENT_JOBS) && asked.enabled, available: Boolean(env.AGENT_JOBS), stored: true }, 200, { ...headers, 'Cache-Control': 'no-store' });
        }
        return json({ error: 'GET or POST' }, 405, headers);
      }

      // Whether anything at all goes to DeepSeek from this site: off unless the
      // owner turns it on, on Usage → The site (worker/deepseekSwitch.js).
      if (path === '/site/deepseek') return await handleDeepseekSwitch(request, env, { json, headers, ownerAuthorized });

      // A job of the agent's, written on the Worker: started with the request
      // the page would have sent the provider, read as it comes from any page
      // of whoever started it, stopped. The site's key on the relay's terms,
      // or the person's own, sent with the start (X-Provider-Key).
      if (path === '/agent-jobs/start' || path === '/agent-jobs/read' || path === '/agent-jobs/stop') {
        if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'not from this app' }, 403, headers);
        if (!env.AGENT_JOBS) return json({ error: 'no AGENT_JOBS object is bound here — see wrangler.toml', unavailable: true }, 501, headers);
        const who = await authorized(request, env);
        if (!who) return needsToken(env, headers);
        const email = who.email || 'owner';
        const body = request.method === 'POST' ? await request.json().catch(() => null) : null;
        const id = path === '/agent-jobs/read' ? url.searchParams.get('id') : body?.id;
        if (!isJobId(id)) return json({ error: 'which job?' }, 400, headers);
        const object = env.AGENT_JOBS.get(env.AGENT_JOBS.idFromName(`agent-job:${id}`));
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        if (path === '/agent-jobs/read') {
          if (request.method !== 'GET') return json({ error: 'GET' }, 405, headers);
          const answer = await object.fetch(`https://agent-job/read?from=${encodeURIComponent(url.searchParams.get('from') || '0')}&wait=${encodeURIComponent(url.searchParams.get('wait') ?? '')}&email=${encodeURIComponent(email)}`);
          return json(await answer.json(), answer.status, noStore);
        }
        if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
        if (path === '/agent-jobs/stop') {
          const answer = await object.fetch(`https://agent-job/stop?email=${encodeURIComponent(email)}`, { method: 'POST' });
          return json(await answer.json(), answer.status, noStore);
        }
        if (!(await jobsEnabled(env))) return json({ error: 'the owner has turned off answers written on the server', off: true }, 403, headers);
        const provider = body?.provider;
        if (!JOB_PROVIDERS.includes(provider)) return json({ error: 'anthropic, deepseek or gemini' }, 400, headers);
        if (provider === 'deepseek' && !(await deepseekEnabled(env))) return json(DEEPSEEK_OFF, 403, headers);
        const own = (request.headers.get('X-Provider-Key') || '').trim();
        const name = AI_NAMES[provider];
        if (own && provider === 'gemini') return json({ error: 'Gemini runs on the site’s key alone' }, 400, headers);
        if (!own) {
          if (!aiKey(env, provider)) return json({ error: `this proxy has no ${name} key: npx wrangler secret put ${KEY_NAMES[provider]}, then redeploy`, setup: true }, 501, headers);
          if (!who.owner && !aiForEveryone(env, provider)) return json({ error: `${name} on this proxy is for its owner; add a key of your own under Settings, or ask the owner to set AI_FOR to everyone`, owners: true }, 403, headers);
        }
        if (await personOverLimit(env, who)) return json({ error: 'too many questions at once; try again in a minute' }, 429, { ...headers, 'Retry-After': '60' });
        if (Number(request.headers.get('Content-Length') || 0) > MAX_REQUEST_BYTES) return json({ error: 'that request is too large' }, 413, headers);
        let checked;
        try {
          checked = provider === 'gemini' ? checkRequest(body.request) : checkAi(provider, body.request);
        } catch (error) {
          if (error instanceof GeminiRefused || error instanceof AiRefused) return json({ error: error.message }, error.status, headers);
          throw error;
        }
        const answer = await object.fetch('https://agent-job/start', { method: 'POST', body: JSON.stringify({ id, provider, request: checked, email, ...(own ? { key: own } : {}) }) });
        return json(await answer.json(), answer.status, noStore);
      }

      // Who uses this Worker's paid accounts, and how much: worker/usage.js.
      // The owner's alone — READER_TOKEN itself, or the pass of someone named
      // in READER_OWNERS; not anyone else's pass.
      if (path === '/usage') {
        const who = await ownerAuthorized(request, env);
        if (!who?.owner) return json({ error: 'the tally is for the owner: READER_TOKEN, or a Google sign-in named in READER_OWNERS' }, 401, headers);
        if (!env.USAGE) return json({ error: 'no USAGE object is bound here — see wrangler.toml' }, 501, headers);
        const days = Math.max(1, Math.min(90, Number(url.searchParams.get('days')) || 30));
        const answer = await env.USAGE.get(env.USAGE.idFromName('usage')).fetch(`https://usage/report?days=${days}`);
        return json(await answer.json(), 200, { ...headers, 'Cache-Control': 'no-store' });
      }

      // Who invited whom, and whether it took: worker/invites.js. The owner's alone, like /usage.
      if (path === '/usage/invites') {
        const who = await ownerAuthorized(request, env);
        if (!who?.owner) return json({ error: 'the tally is for the owner: READER_TOKEN, or a Google sign-in named in READER_OWNERS' }, 401, headers);
        if (!env.INVITES) return json({ error: 'no INVITES object is bound here — see wrangler.toml' }, 501, headers);
        return json((await invites(env, '/report')) ?? { people: [], totals: { sent: 0, converted: 0 } }, 200, { ...headers, 'Cache-Control': 'no-store' });
      }

      // The owner's DeepSeek account as DeepSeek itself reports it — the
      // balance now, and what it fell by each day — with DEEPSEEK_KEY set:
      // worker/deepseekBalance.js. The owner's alone, like /usage.
      if (path === '/usage/deepseek') {
        const who = await ownerAuthorized(request, env);
        if (!who?.owner) return json({ error: 'the tally is for the owner: READER_TOKEN, or a Google sign-in named in READER_OWNERS' }, 401, headers);
        const days = Math.max(1, Math.min(90, Number(url.searchParams.get('days')) || 30));
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        if (!String(env.DEEPSEEK_KEY || '').trim()) return json({ configured: false }, 200, noStore);
        if (!env.USAGE) return json({ error: 'no USAGE object is bound here — see wrangler.toml' }, 501, headers);
        const error = await snapshotDeepSeek(env);
        const answer = await env.USAGE.get(env.USAGE.idFromName('usage')).fetch(`https://usage/balance/report?days=${days}`);
        return json({ configured: true, ...(await answer.json()), ...(error ? { error } : {}) }, 200, noStore);
      }

      // The owner's Tavily account as Tavily itself reports it — the credits
      // the key and the plan have used this cycle, and what the key used each
      // day — with TAVILY_KEY set: worker/tavilyUsage.js. The owner's alone.
      if (path === '/usage/tavily') {
        const who = await ownerAuthorized(request, env);
        if (!who?.owner) return json({ error: 'the tally is for the owner: READER_TOKEN, or a Google sign-in named in READER_OWNERS' }, 401, headers);
        const days = Math.max(1, Math.min(90, Number(url.searchParams.get('days')) || 30));
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        if (!String(env.TAVILY_KEY || '').trim()) return json({ configured: false }, 200, noStore);
        if (!env.USAGE) return json({ error: 'no USAGE object is bound here — see wrangler.toml' }, 501, headers);
        const error = await snapshotTavily(env, { minAge: TAVILY_FRESH_MS });
        const answer = await env.USAGE.get(env.USAGE.idFromName('usage')).fetch(`https://usage/tavily/report?days=${days}`);
        return json({ configured: true, ...(await answer.json()), ...(error ? { error } : {}) }, 200, noStore);
      }

      // The LaTeX compiler this month, as GitHub has it: its runs, their minutes
      // against the monthly allowance when the repository is private, what is
      // running now (worker/latex.js). The owner's alone, like /usage.
      if (path === '/usage/latex') {
        const who = await ownerAuthorized(request, env);
        if (!who?.owner) return json({ error: 'the tally is for the owner: READER_TOKEN, or a Google sign-in named in READER_OWNERS' }, 401, headers);
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        if (!latexAvailable(env)) return json({ configured: false }, 200, noStore);
        // Cloud Run: what it is given and its free tier; the compiles are in the Worker's own tally.
        if (latexCompiler(env) === 'cloudrun') return json({ configured: true, ...cloudRunPlan(env) }, 200, noStore);
        try {
          return json({ configured: true, ...(await latexMonth(env)) }, 200, noStore);
        } catch (error) {
          return json({ configured: true, error: error.message }, 200, noStore);
        }
      }

      // The owner's Google Cloud project, for the Usage page's Google Cloud
      // tab: its billing account, each Cloud Run service and VM and whether it
      // is up, and what it cost (worker/gcloud.js); and POSTed, a service
      // started or stopped. The owner's alone, like /usage.
      if (path === '/usage/gcloud' || path === '/usage/gcloud/service') {
        const who = await ownerAuthorized(request, env);
        if (!who?.owner) return json({ error: 'the tally is for the owner: READER_TOKEN, or a Google sign-in named in READER_OWNERS' }, 401, headers);
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        if (!gcloudConfigured(env)) return json({ configured: false }, 200, noStore);
        if (path === '/usage/gcloud') return json(await gcloudOverview(env), 200, noStore);
        if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
        try {
          return json(await gcloudAction(env, await request.json().catch(() => ({}))), 200, noStore);
        } catch (error) {
          return json({ error: String(error?.message || error) }, 400, noStore);
        }
      }

      // The owner's Cloudflare account, for the Usage page's Cloudflare tab:
      // today's Workers, Durable Objects, KV and browser time against the Free
      // plan's allowances, and the days before (worker/cloudflare.js). The
      // owner's alone, like /usage.
      if (path === '/usage/cloudflare') {
        const who = await ownerAuthorized(request, env);
        if (!who?.owner) return json({ error: 'the tally is for the owner: READER_TOKEN, or a Google sign-in named in READER_OWNERS' }, 401, headers);
        return json(await cloudflareOverview(env), 200, { ...headers, 'Cache-Control': 'no-store' });
      }

      // The owner's mail account, for the Usage page's Email tab: the plan's
      // sends used today and this month, delivered, bounced and blocked, and
      // every send the site tried (worker/mailUsage.js); POSTed, a test mail
      // to the owner, or an address taken off Brevo's blocked list. The
      // owner's alone, like /usage.
      if (path === '/usage/mail' || path.startsWith('/usage/mail/')) {
        const who = await ownerAuthorized(request, env);
        if (!who?.owner) return json({ error: 'the tally is for the owner: READER_TOKEN, or a Google sign-in named in READER_OWNERS' }, 401, headers);
        const noStore = { ...headers, 'Cache-Control': 'no-store' };
        if (path === '/usage/mail') {
          const log = env.INVITES ? (await invites(env, '/mail-log'))?.entries ?? null : null;
          return json(await mailOverview(env, { log }), 200, noStore);
        }
        if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
        const body = await request.json().catch(() => ({}));
        if (path === '/usage/mail/test') {
          if (!mailConfigured(env)) return json({ error: 'this site cannot send mail: MAIL_API_KEY and MAIL_FROM are not set (wrangler.toml)' }, 501, noStore);
          const to = String(body.email || who.email || '').trim().toLowerCase();
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(to)) return json({ error: 'an address to send the test to' }, 400, noStore);
          const sent = await sendMail(env, {
            to,
            subject: 'Koios: a test of the site’s mail',
            text: `This is a test from Koios's Usage page, sent at ${new Date().toISOString()}. If it arrived, invitations by email reach people.`,
          });
          logMail(env, ctx, { kind: 'test', to, by: who.email || to, ok: sent.ok, error: sent.error });
          return json(sent.ok ? { ok: true, to } : { ok: false, error: sent.error }, sent.ok ? 200 : 502, noStore);
        }
        if (path === '/usage/mail/unblock') {
          try {
            return json(await unblockAddress(env, body.email), 200, noStore);
          } catch (error) {
            return json({ error: String(error?.message || error) }, 400, noStore);
          }
        }
        return json({ error: 'not found' }, 404, headers);
      }

      // An answer from Ask AI or Explain, reported by the app once it is in:
      // which provider, which model, and the tokens it took. The answer went
      // from the browser to Anthropic or DeepSeek on the visitor's own key, so
      // this is the only way the tally hears of it. POST, from this app, by
      // someone signed in; nothing is asked of anyone, only counted.
      if (path === '/usage/ai') {
        if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
        if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'not from this app' }, 403, headers);
        const who = await authorized(request, env);
        if (!who) return needsToken(env, headers);
        const counts = aiCounts(await request.json().catch(() => ({})));
        if (!counts) return json({ error: 'an answer from claude, deepseek or gemini' }, 400, headers);
        tally(env, ctx, who, counts);
        return json({ ok: true }, 200, headers);
      }

      // Claude, DeepSeek and Gemini for Ask AI and Explain, on this Worker's
      // keys — ANTHROPIC_KEY, DEEPSEEK_KEY and GEMINI_KEY, secrets — so none
      // is typed into the site: server/aiRelay.js and server/geminiRelay.js.
      // Someone with a key of their own goes straight to the provider and
      // never comes here. POST, from this app, by someone signed in; the
      // owner alone unless AI_FOR is "everyone". The tokens go on the tally
      // from here.
      if (AI_ROUTES[path]) {
        const provider = AI_ROUTES[path];
        const name = AI_NAMES[provider];
        if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
        if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'not from this app' }, 403, headers);
        const who = await authorized(request, env);
        if (!who) return needsToken(env, headers);
        if (provider === 'deepseek' && !(await deepseekEnabled(env))) return json(DEEPSEEK_OFF, 403, headers);
        const key = aiKey(env, provider);
        if (!key) return json({ error: `this proxy has no ${name} key: npx wrangler secret put ${KEY_NAMES[provider]}, then redeploy`, setup: true }, 501, headers);
        if (!who.owner && !aiForEveryone(env, provider)) {
          return json({ error: `${name} on this proxy is for its owner; add a key of your own under Settings, or ask the owner to set AI_FOR to everyone`, owners: true }, 403, headers);
        }
        if (await personOverLimit(env, who)) {
          return json({ error: 'too many questions at once; try again in a minute' }, 429, { ...headers, 'Retry-After': '60' });
        }
        if (Number(request.headers.get('Content-Length') || 0) > MAX_REQUEST_BYTES) return json({ error: 'that request is too large' }, 413, headers);
        const body = await request.json().catch(() => null);
        let response, counted;
        try {
          if (provider === 'gemini') {
            const checked = checkRequest(body);
            const relayed = await relayGemini(checked, key);
            response = relayed.response;
            counted = relayed.usage.then((used) => {
              if (used) tally(env, ctx, who, aiCounts({ provider: 'gemini', model: checked.model, ...geminiTokens(used) }));
            });
          } else {
            const checked = checkAi(provider, body);
            const relayed = await relayAi(provider, checked, key);
            response = relayed.response;
            counted = relayed.usage.then((used) => {
              if (used) tally(env, ctx, who, aiCounts(relayedUsage(provider, checked, used)));
            });
          }
        } catch (error) {
          if (error instanceof GeminiRefused || error instanceof AiRefused) return json({ error: error.message }, error.status, headers);
          throw error;
        }
        if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(counted);
        return new Response(response.body, {
          status: response.status,
          headers: { ...headers, 'Content-Type': response.headers.get('Content-Type') || 'application/json', 'Cache-Control': 'no-store' },
        });
      }

      // Google Cloud's Vertex AI Model Garden — Claude, and the open models
      // Google hosts as a service — asked as the owner's service account
      // (GCP_SERVICE_ACCOUNT_KEY), in the owner's project, so nothing of the
      // reader's leaves Google's cloud: server/vertexRelay.js. The same door
      // as the AI routes above: POST, from this app, by someone signed in, the
      // owner alone unless AI_FOR is "everyone". The tokens go on the tally
      // under the model's own maker.
      if (VERTEX_ROUTES[path]) {
        const family = VERTEX_ROUTES[path];
        if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
        if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'not from this app' }, 403, headers);
        const who = await authorized(request, env);
        if (!who) return needsToken(env, headers);
        const project = projectOf(env);
        if (!gcloudConfigured(env) || !project) return json({ error: 'this proxy has no Google Cloud service account: npx wrangler secret put GCP_SERVICE_ACCOUNT_KEY (and GCP_PROJECT if the key’s project is not the one), then redeploy', setup: true }, 501, headers);
        if (!who.owner && !aiForEveryone(env, 'vertex')) {
          return json({ error: 'Vertex AI on this proxy is for its owner; ask the owner to set AI_FOR to everyone', owners: true }, 403, headers);
        }
        if (await personOverLimit(env, who)) {
          return json({ error: 'too many questions at once; try again in a minute' }, 429, { ...headers, 'Retry-After': '60' });
        }
        if (Number(request.headers.get('Content-Length') || 0) > MAX_REQUEST_BYTES) return json({ error: 'that request is too large' }, 413, headers);
        const body = await request.json().catch(() => null);
        let checked;
        try {
          checked = checkVertex(family, body, vertexCatalogue(env));
        } catch (error) {
          if (error instanceof VertexRefused) return json({ error: error.message }, error.status, headers);
          throw error;
        }
        let token;
        try {
          token = await accessToken(env);
        } catch (error) {
          return json({ error: error.message }, 502, headers);
        }
        const relayed = await relayVertex(checked, { token, project, env }, { usageIn, geminiUsageIn });
        const counted = relayed.usage.then((used) => {
          if (!used) return;
          const { entry } = checked;
          // Gemini's tokens count as Gemini's, Claude's as Claude's; an open model's as DeepSeek's where it is one. Another publisher's are not priced here.
          const counts =
            entry.family === 'gemini'
              ? aiCounts({ provider: 'gemini', model: entry.model, ...geminiTokens(used) })
              : entry.family === 'anthropic'
                ? aiCounts({ provider: 'claude', model: entry.model, ...anthropicTokens(used) })
                : entry.publisher === 'deepseek-ai'
                  ? aiCounts({ provider: 'deepseek', model: entry.model, ...deepseekTokens(used) })
                  : null;
          if (counts) tally(env, ctx, who, counts);
        });
        if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(counted);
        return new Response(relayed.response.body, {
          status: relayed.response.status,
          headers: { ...headers, 'Content-Type': relayed.response.headers.get('Content-Type') || 'application/json', 'Cache-Control': 'no-store' },
        });
      }

      // The pages' Python cells, run in the signed-in person's own Google
      // Colab: the calls to Colab's session backend the page cannot make
      // cross-origin, made with their Google token (X-Google-Token) and
      // nothing of this Worker's — see server/colab.js. Gated like the
      // rest of what acts for a person; a POST from this app only.
      if (isColabPath(path)) {
        // The kernel's socket, when the page's own was refused: let in by a
        // ticket this Worker signed a minute ago (worker/colabSocket.js).
        if (path === '/colab/socket') {
          if (!ALLOWED_ORIGINS.includes(origin)) return json({ error: 'not from this app' }, 403, headers);
          if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return json({ error: 'a WebSocket upgrade' }, 426, headers);
          const ticket = await readSocketTicket(String(env.READER_TOKEN || '').trim(), url.searchParams.get('ticket'));
          if (!ticket) return json({ error: 'a ticket from /colab/socket/ticket, still fresh' }, 401, headers);
          return bridgeSocket(ticket);
        }
        if (request.method !== 'GET' && request.method !== 'POST') return json({ error: 'GET or POST' }, 405, headers);
        if (request.method === 'POST' && !ALLOWED_ORIGINS.includes(origin)) return json({ error: 'not from this app' }, 403, headers);
        const who = await authorized(request, env);
        if (!who) return needsToken(env, headers);
        if (await personOverLimit(env, who)) return json({ error: 'too many requests at once; try again in a minute' }, 429, { ...headers, 'Retry-After': '60' });
        const body = request.method === 'POST' ? await request.json().catch(() => null) : null;
        const answer = await handleColab(path, request.method, request.headers.get('X-Google-Token'), body, { secret: String(env.READER_TOKEN || '').trim() });
        return json(answer.body, answer.status, { ...headers, 'Cache-Control': 'no-store' });
      }

      // A Worker has no disk and no GPU: the local workspace is the Node proxy's alone.
      if (path === '/workspace/status') {
        return json({ available: false, reason: 'The local workspace needs the proxy in server/ running on your own machine, with READER_WORKSPACE set.' }, 200, headers);
      }
      if (path.startsWith('/workspace/')) return json({ error: 'the local workspace is not available on a Worker' }, 404, headers);

      // The browser inside the reader, on Cloudflare's Browser Rendering
      // rather than a Chromium of this Worker's own — see worker/browse.js.
      // Opening one takes a POST from the site; everything after takes the
      // session id that opening handed out, which nobody else has.
      if (path.startsWith('/browse/')) {
        const session = url.searchParams.get('session') || '';
        const fromThisApp = ALLOWED_ORIGINS.includes(origin);
        const changes = ['/browse/open', '/browse/input', '/browse/grab', '/browse/close'].includes(path);
        if (changes && request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
        if (changes && !fromThisApp) return json({ error: 'not from this app' }, 403, headers);
        // Driving a browser takes the token; looking at whether there is one
        // to drive does not. The session object's own `/note-check` is the
        // Worker's to call from `/pdf`, never the internet's.
        const withToken = await authorized(request, env);
        if (changes && !withToken) return needsToken(env, headers);
        if (path === '/browse/open') tally(env, ctx, withToken, { browser: 1 });
        if (path === '/browse/note-check' || path === '/browse/erase') return json({ error: 'not found' }, 404, headers);
        const client = clientOf(request, url);
        if (!client && path !== '/browse/status') return json({ error: 'no client id — this site is older than this Worker; reload it' }, 400, headers);
        const scoped = browse.forClient(env, client);
        const forClient = (search) => {
          const params = new URLSearchParams(search);
          if (client) params.set('client', client);
          const string = params.toString();
          return string ? `?${string}` : '';
        };

        // The stream: a WebSocket the session object answers with frames
        // and takes input on, handed through as it came, upgrade and all.
        // Only from this app — a browser sends its Origin on the handshake
        // — since what goes over it drives a signed-in browser.
        if (path === '/browse/stream') {
          if (!fromThisApp) return json({ error: 'not from this app' }, 403, headers);
          if ((request.headers.get('Upgrade') || '').toLowerCase() !== 'websocket') return json({ error: 'a WebSocket upgrade' }, 426, headers);
          if (!env.BROWSER_SESSION) return json({ error: 'no session object holds the browser here; poll /browse/frame instead' }, 404, headers);
          return sessionStub(env, client).fetch(new URL(`https://browser-session/stream${forClient(url.search)}`), { headers: request.headers });
        }

        // Held open in a Durable Object where one is bound (the fast way,
        // and what wrangler.toml ships); reconnected per request otherwise.
        // The status too: the object knows whether it holds a browser, whether
        // an open is in flight and for how long, and what last went wrong.
        if (env.BROWSER_SESSION) {
          // The status of nobody's object in particular is the availability.
          if (path === '/browse/status' && !client) {
            return json({ ...browse.idle(env), browsers: await browse.limitsOf(env) }, 200, { ...headers, 'Cache-Control': 'no-store' });
          }
          const stub = sessionStub(env, client);
          const inner = new URL(`https://browser-session${path.replace(/^\/browse/, '')}${forClient(url.search)}`);
          const answer = await stub.fetch(inner, {
            method: request.method,
            headers: { 'Content-Type': request.headers.get('Content-Type') || 'application/json' },
            body: request.method === 'POST' ? await request.text() : undefined,
          });
          // The status says where the page is and what it is called, and
          // hands the session back to whoever holds this client id — which
          // is a name anyone could send. Without the token it says only
          // whether a browser is held and what Cloudflare allows.
          if (path === '/browse/status' && !withToken) {
            const full = await answer.json().catch(() => ({}));
            const { session: _session, url: _url, title: _title, log: _log, lastError, frame: _frame, pdf: _pdf, ...rest } = full;
            return json(
              { ...rest, ...(lastError?.message ? { lastError: { message: lastError.message, at: lastError.at } } : {}) },
              answer.status,
              { ...headers, 'Cache-Control': 'no-store' },
            );
          }
          const type = answer.headers.get('Content-Type') || 'application/json; charset=utf-8';
          const extra = type.startsWith('application/pdf')
            ? { 'Content-Disposition': disposition(url.searchParams), 'X-Content-Type-Options': 'nosniff' }
            : {};
          return new Response(answer.body, {
            status: answer.status,
            headers: { ...headers, 'Content-Type': type, 'Cache-Control': 'no-store', ...extra },
          });
        }

        try {
          // With what Cloudflare will allow just now on it — how many browsers
          // are alive against how many may be, and whether another may be
          // started — which is the one place to look when it refuses.
          if (path === '/browse/status') {
            return json({ ...browse.idle(env), browsers: await browse.limitsOf(env) }, 200, { ...headers, 'Cache-Control': 'no-store' });
          }
          if (path === '/browse/open') {
            if (request.method !== 'POST') return json({ error: 'POST to open the browser' }, 405, headers);
            if (!fromThisApp) return json({ error: 'not from this app' }, 403, headers);
            try {
              return json({ ok: true, ...(await browse.open(scoped, url.searchParams.get('url') || '')) }, 200, { ...headers, 'Cache-Control': 'no-store' });
            } catch (error) {
              if (rateLimited(error)) throw error; // worded below, with the wait
              return json({ error: String(error?.message || error) }, 400, headers);
            }
          }
          if (path === '/browse/frame') {
            try {
              return json(await browse.frame(scoped, session), 200, { ...headers, 'Cache-Control': 'no-store' });
            } catch (error) {
              if (error?.code !== 'closed') throw error;
              return json(browse.idle(env), 200, { ...headers, 'Cache-Control': 'no-store' });
            }
          }
          if (path === '/browse/input') {
            if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
            if (!fromThisApp) return json({ error: 'not from this app' }, 403, headers);
            let events;
            try {
              const body = await request.json();
              events = Array.isArray(body) ? body : Array.isArray(body?.events) ? body.events : [body];
            } catch {
              return json({ error: 'that request body is not JSON' }, 400, headers);
            }
            if (events.length > 64) return json({ error: 'too many events at once' }, 400, headers);
            return json(await browse.input(scoped, session, events), 200, { ...headers, 'Cache-Control': 'no-store' });
          }
          if (path === '/browse/grab' || path === '/browse/pdf') {
            if (path === '/browse/grab' && request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
            if (path === '/browse/grab' && !fromThisApp) return json({ error: 'not from this app' }, 403, headers);
            let bytes;
            try {
              bytes = await browse.grab(scoped, session);
            } catch (error) {
              if (error?.code === 'closed') throw error;
              return json({ error: String(error?.message || error) }, 404, headers);
            }
            return new Response(bytes, {
              headers: {
                ...headers,
                'Content-Type': 'application/pdf',
                'Content-Length': String(bytes.length),
                'Content-Disposition': disposition(url.searchParams),
                'Cache-Control': 'no-store',
                'X-Content-Type-Options': 'nosniff',
              },
            });
          }
          if (path === '/browse/close') {
            if (request.method !== 'POST') return json({ error: 'POST' }, 405, headers);
            if (!fromThisApp) return json({ error: 'not from this app' }, 403, headers);
            return json({ ok: true, ...(await browse.close(scoped, session)) }, 200, { ...headers, 'Cache-Control': 'no-store' });
          }
          return json({ error: 'not found' }, 404, headers);
        } catch (error) {
          if (error?.code === 'closed') return json({ error: 'no browser is open' }, 409, headers);
          if (String(error?.message || '').includes('browser binding')) return json({ error: String(error.message) }, 400, headers);
          // Cloudflare's own refusal, worded for the person, with which limit
          // it met and how long to wait (see the Durable Object, which also
          // waits it out; this fallback does not).
          if (rateLimited(error)) {
            const refused = refusal(error, await browse.limitsOf(env));
            return json({ error: refused.message, retryAfter: refused.retryAfter, browsers: refused.browsers }, 429, {
              ...headers,
              'Retry-After': String(refused.retryAfter),
            });
          }
          throw error;
        }
      }

      // Signing in with an institution needs a browser window on a screen,
      // and a Worker has neither. The app asks here before offering it, and
      // this is the answer that tells it to explain instead.
      if (path.startsWith('/access/')) {
        // "Forget sign-ins" has something to forget here only where the
        // cookies of a browser session were kept.
        const scoped = browse.forClient(env, clientOf(request, url));
        if (path === '/access/forget' && request.method === 'POST' && ALLOWED_ORIGINS.includes(origin)) {
          if (!(await authorized(request, env))) return needsToken(env, headers);
          return json({ ok: true, forgotten: await browse.forgetCookies(scoped) }, 200, headers);
        }
        const kept = env.SESSIONS && (await authorized(request, env)) ? (await browse.storedCookies(scoped)).length > 0 : false;
        return json(
          {
            available: false,
            window: 'closed',
            everSignedIn: kept,
            reason:
              'This proxy is a Cloudflare Worker, which has no screen to open a window on — but it can open a browser inside the reader instead, from the offer under a walled paper.',
            browse: browse.availability(env),
          },
          path === '/access/status' ? 200 : 501,
          headers,
        );
      }

      // Google Scholar, which publishes no API — see server/scholar.js. Expect
      // this to be refused often from here: Workers run in datacentres, and a
      // datacentre is what Scholar's captcha is for. It comes back as a 503
      // saying so, and the app falls back to the sources that have APIs.
      //
      // Showing the captcha to a person takes a browser window on a screen,
      // which a Worker has no more of than a sign-in does. Said so, the same
      // way, so the app explains instead of offering.
      if (path.startsWith('/scholar/captcha')) {
        return json(
          {
            available: false,
            window: 'closed',
            solved: false,
            browser: false,
            reason:
              'This proxy is a Cloudflare Worker, which has no browser to show the captcha in. Run the proxy on your own machine (`npm start` in the reader repository) and point Settings → Paper proxy at http://localhost:8080.',
          },
          path === '/scholar/captcha/status' ? 200 : 501,
          headers,
        );
      }
      if (path.startsWith('/scholar/')) {
        const scholarUrl =
          path === '/scholar/search'
            ? (url.searchParams.get('q') || '').trim() &&
              searchUrl((url.searchParams.get('q') || '').trim(), {
                start: Math.max(0, Math.min(90, Number(url.searchParams.get('start')) || 0)),
              })
            : path === '/scholar/authors'
              ? (url.searchParams.get('name') || '').trim() && authorSearchUrl((url.searchParams.get('name') || '').trim())
              : path === '/scholar/profile'
                ? /^[\w-]{6,32}$/.test(url.searchParams.get('user') || '') &&
                  profileUrl(url.searchParams.get('user'), {
                    start: Math.max(0, Number(url.searchParams.get('start')) || 0),
                    sort: profileSort(url.searchParams.get('sort')),
                  })
                : path === '/scholar/person'
                ? /^[\w-]{6,32}$/.test(url.searchParams.get('user') || '') && profileUrl(url.searchParams.get('user'), { sort: 'citations' })
                : path === '/scholar/versions'
                  ? /^\d{1,25}$/.test(url.searchParams.get('cluster') || '') && versionsUrl(url.searchParams.get('cluster'))
                  : path === '/scholar/work'
                    ? /^[\w-]{6,32}$/.test(url.searchParams.get('user') || '') &&
                      /^[\w-]{6,32}:[\w-]{6,32}$/.test(url.searchParams.get('citation') || '') &&
                      workUrl(url.searchParams.get('user'), url.searchParams.get('citation'))
                    : null;
        if (scholarUrl === null) return json({ error: 'not found' }, 404, headers);
        if (!scholarUrl) return json({ error: 'missing or bad parameter' }, 400, headers);
        const parse =
          path === '/scholar/authors'
            ? parseAuthors
            : path === '/scholar/profile'
              ? parseProfileWorks
              : path === '/scholar/person'
              ? (html) => [parseProfile(html, url.searchParams.get('user'))].filter(Boolean)
              : path === '/scholar/work'
                ? parseCitationView
                : parseResults;
        const kind = path.replace('/scholar/', '');
        const query = (url.searchParams.get('q') || '').trim();
        const name = (url.searchParams.get('name') || '').trim();
        const user = (url.searchParams.get('user') || '').trim();
        const cluster = (url.searchParams.get('cluster') || '').trim();
        const citation = (url.searchParams.get('citation') || '').trim();
        const start = Math.max(0, Number(url.searchParams.get('start')) || 0);
        const sort = profileSort(url.searchParams.get('sort'));
        // The person's name, where the app knows it: Serply finds works by name.
        const who = (url.searchParams.get('name') || '').trim().slice(0, 200) || undefined;
        const params =
          kind === 'search'
            ? query && { query, start: Math.min(90, start) }
            : kind === 'authors'
              ? name && { name }
              : kind === 'profile'
                ? /^[\w-]{6,32}$/.test(user) && { user, start, sort, name: who }
                : kind === 'person'
                ? /^[\w-]{6,32}$/.test(user) && { user, name: who }
                : kind === 'versions'
                  ? /^\d{1,25}$/.test(cluster) && { cluster, title: (url.searchParams.get('title') || '').trim().slice(0, 300) || undefined }
                  : kind === 'work'
                    ? /^[\w-]{6,32}$/.test(user) && /^[\w-]{6,32}:[\w-]{6,32}$/.test(citation) && { user, citation }
                    : null;
        // Serply or SerpApi, whichever answers this ask better first and the
        // other when it refuses — see server/scholarServices.js.
        if (serplyKey || serpKey) {
          // Both are metered on the account whose key it is.
          const who = await authorized(request, env);
          if (!who) return needsToken(env, headers);
          if (await personOverLimit(env, who)) {
            return json({ error: 'too many Scholar searches at once; try again in a minute' }, 429, { ...headers, 'Retry-After': '60' });
          }
          try {
            const { results, via, spent, ai } = await askServices(
              kind,
              params,
              // DeepSeek reads Serply's profile snippets for where a person is now — while the site's switch is on.
              { serply: serplyKey, serpapi: serpKey, deepseek: (await deepseekEnabled(env)) ? String(env.DEEPSEEK_KEY || '').trim() : '' },
              { first: env.SCHOLAR_FIRST },
            );
            tally(env, ctx, who, { scholar: 1, ...spent });
            if (ai) tally(env, ctx, who, aiCounts(ai));
            return json({ results, source: 'scholar', via }, 200, { ...headers, 'Cache-Control': 'private, max-age=300' });
          } catch (error) {
            tally(env, ctx, who, { scholar: 1, ...(error?.spent || {}) });
            if (error && error.serply) return json({ error: error.message, serply: true, reason: error.reason }, 503, headers);
            if (error && error.serpapi) return json({ error: error.message, serpapi: true, reason: error.reason }, 503, headers);
            return json({ error: String(error?.message || error) }, 502, headers);
          }
        }
        try {
          return json({ results: parse(await getScholar(scholarUrl)), source: 'scholar', via: 'direct' }, 200, {
            ...headers,
            'Cache-Control': 'private, max-age=300',
          });
        } catch (error) {
          if (error && error.blocked) {
            return json({ error: error.message, blocked: true, reason: error.reason, url: error.url }, 503, headers);
          }
          return json({ error: String(error?.message || error) }, 502, headers);
        }
      }

      // The web for Ask AI, with its Web button on: a search on this Worker's
      // key — TAVILY_KEY, BRAVE_KEY, SERPLY_KEY or SERPAPI_KEY, the first set — and a page
      // read as text, for the model to cite (server/webSearch.js). Both for
      // whoever may use this Worker's paid accounts, and both on the tally.
      if (path === '/web/search' || path === '/web/page' || path === '/web/images' || path === '/web/picture') {
        const who = await authorized(request, env);
        if (!who) return needsToken(env, headers);
        if (await personOverLimit(env, who)) {
          return json({ error: 'too many web searches at once; try again in a minute' }, 429, { ...headers, 'Retry-After': '60' });
        }
        try {
          if (path === '/web/search') {
            const found = await searchWeb(url.searchParams.get('q'), webKeys);
            tally(env, ctx, who, { web: 1, ...(found.via === 'serply' ? { serply: 1 } : found.via === 'serpapi' ? { serpapi: 1 } : {}) });
            return json(found, 200, { ...headers, 'Cache-Control': 'private, max-age=300' });
          }
          if (path === '/web/picture') {
            // A picture's bytes, for the page to show a model; no search is spent on it.
            const { type, bytes } = await fetchPicture(url.searchParams.get('url'), { userAgent: UA });
            return new Response(bytes, { headers: { ...headers, 'Content-Type': type, 'Cache-Control': 'private, max-age=86400' } });
          }
          if (path === '/web/images') {
            // Pictures for a Learn page: Google Images through SerpApi, else Brave's, else Tavily's.
            const found = await searchImages(url.searchParams.get('q'), webKeys);
            tally(env, ctx, who, { web: 1, ...(found.via === 'serpapi' ? { serpapi: 1 } : {}) });
            return json(found, 200, { ...headers, 'Cache-Control': 'private, max-age=3600' });
          }
          return json(await readPage(url.searchParams.get('url')), 200, { ...headers, 'Cache-Control': 'private, max-age=300' });
        } catch (error) {
          if (error instanceof WebRefused) return json({ error: error.message, ...(error.status === 501 ? { setup: true } : {}) }, error.status, headers);
          return json({ error: String(error?.message || error) }, 502, headers);
        }
      }

      // A paper's statement of who did what, read by DeepSeek for each
      // author's part: server/contributionReader.js. On DEEPSEEK_KEY, which
      // is metered, so for whoever may use this Worker's paid accounts.
      if (path === '/contributions') {
        const key = (await deepseekEnabled(env)) ? String(env.DEEPSEEK_KEY || '').trim() : '';
        if (!key) return json({ configured: false }, 200, { ...headers, 'Cache-Control': 'no-store' });
        const who = await authorized(request, env);
        if (!who) return needsToken(env, headers);
        if (await personOverLimit(env, who)) {
          return json({ error: 'too many requests at once; try again in a minute' }, 429, { ...headers, 'Retry-After': '60' });
        }
        const asked = contributionsAsked(url.searchParams);
        if (!asked) return json({ error: 'authors (a JSON list) and statement are required' }, 400, headers);
        const { people, usage } = await readContributions(asked, key);
        const spent = usage && aiCounts({ provider: 'deepseek', model: PROFILE_MODEL, variant: `${PROFILE_MODEL}-fast`, ...usage });
        if (spent) tally(env, ctx, who, spent);
        return json({ configured: true, people, via: 'deepseek' }, 200, { ...headers, 'Cache-Control': 'private, max-age=86400' });
      }

      // A paper's BibTeX entry from the source that publishes it (server/citeSources.js lists them).
      if (path === '/cite') {
        const target = citeSourceUrl(url.searchParams.get('url'));
        if (!target) return json({ error: 'not a citation source' }, 400, headers);
        const upstream = await fetch(target, { headers: { 'User-Agent': UA, Accept: CITE_ACCEPT }, redirect: 'follow' });
        return new Response(await upstream.text(), {
          status: upstream.ok ? 200 : upstream.status,
          headers: { ...headers, 'Content-Type': citeContentType(upstream.headers.get('content-type')), 'Cache-Control': upstream.ok ? 'public, max-age=86400' : 'no-store', 'X-Content-Type-Options': 'nosniff' },
        });
      }

      if (path === '/arxiv/query') {
        const params = new URLSearchParams();
        for (const key of ['search_query', 'id_list', 'start', 'max_results', 'sortBy', 'sortOrder']) {
          const value = url.searchParams.get(key);
          if (value) params.set(key, value);
        }
        if (!params.has('search_query') && !params.has('id_list')) {
          return json({ error: 'search_query or id_list is required' }, 400, headers);
        }
        const upstream = await fetch(`https://export.arxiv.org/api/query?${params}`, {
          headers: { 'User-Agent': UA },
        });
        return new Response(await upstream.text(), {
          status: upstream.ok ? 200 : upstream.status,
          headers: { ...headers, 'Content-Type': 'application/atom+xml; charset=utf-8', 'Cache-Control': 'public, max-age=300' },
        });
      }

      if (path === '/arxiv/html') {
        const id = url.searchParams.get('id') || '';
        if (!ARXIV_ID.test(id)) return json({ error: 'bad arXiv id' }, 400, headers);
        const bare = id.replace(/v[0-9]+$/, '');
        for (const candidate of [
          { url: `https://arxiv.org/html/${id}`, source: 'arxiv' },
          { url: `https://ar5iv.labs.arxiv.org/html/${bare}`, source: 'ar5iv' },
        ]) {
          const upstream = await fetch(candidate.url, { headers: { 'User-Agent': UA }, redirect: 'follow' });
          // Followed wherever arXiv sent it, which had better still be arXiv.
          if (!upstream.ok || !ASSET_HOSTS.has(new URL(upstream.url).hostname)) continue;
          const html = await upstream.text();
          if (html.length < 2000 || /No HTML for/i.test(html)) continue;
          return json({ html, source: candidate.source, base: upstream.url }, 200, {
            ...headers,
            'Cache-Control': 'public, max-age=3600',
          });
        }
        return json({ error: 'no HTML rendering available for this paper' }, 404, headers);
      }

      if (path === '/arxiv/pdf') {
        const id = url.searchParams.get('id') || '';
        if (!ARXIV_ID.test(id)) return json({ error: 'bad arXiv id' }, 400, headers);
        const upstream = await fetch(`https://arxiv.org/pdf/${id}`, {
          headers: { 'User-Agent': UA },
          redirect: 'follow',
        });
        if (!upstream.ok) return json({ error: 'could not fetch PDF' }, upstream.status, headers);
        return new Response(upstream.body, {
          headers: {
            ...headers,
            'Content-Type': 'application/pdf',
            'Content-Disposition': disposition(url.searchParams),
            'Cache-Control': 'public, max-age=86400',
            'X-Content-Type-Options': 'nosniff',
          },
        });
      }

      // Any other open-access PDF, from whichever publisher or repository
      // OpenAlex and Semantic Scholar point at. See server/fetchPdf.js for
      // what this refuses and why.
      if (path === '/pdf') {
        const target = url.searchParams.get('url') || '';
        const reason = rejectUrl(target);
        if (reason) return json({ error: reason }, 400, headers);
        // Whose request: with the token, the sign-in kept for this client is
        // tried on a login wall and a browser at Browserless on a check for
        // a person; without it the file is fetched plainly or not at all.
        const withToken = await authorized(request, env);
        tally(env, ctx, withToken, { pdf: 1 });
        const scoped = browse.forClient(env, withToken ? clientOf(request, url) : '');
        if (!withToken && (await overLimit(env, request))) {
          return json({ error: 'too many files at once from this address; try again in a minute' }, 429, { ...headers, 'Retry-After': '60' });
        }

        const servePdfBytes = (bytes) =>
          new Response(bytes, {
            headers: {
              ...headers,
              'Content-Type': 'application/pdf',
              'Content-Length': String(bytes.length),
              'Content-Disposition': disposition(url.searchParams),
              'Cache-Control': 'public, max-age=86400',
              'X-Content-Type-Options': 'nosniff',
            },
          });
        // A paper on OpenReview is asked for from its API, never the site,
        // which answers every fetch with a check Cloudflare's browser never
        // passes; signed in with the account the Worker is given, since the
        // check now stands in front of the API too (server/openreview.js).
        if (openReviewFiles(target).length) {
          const { response: answer, said } = await fetchOpenReview(target, { env, userAgent: UA });
          if (answer) {
            try {
              return servePdfBytes(await readPdf(answer, answer.headers.get('content-type')));
            } catch (error) {
              said.push(String(error?.message || error));
            }
          }
          // The site itself answers every fetch from here with its check, so
          // there is no use asking it: say what the API said instead, and
          // what would get past it.
          const fix = openReviewAccount(env)
            ? ''
            : saidChallenge(said)
              ? ' — give the Worker an OpenReview account (the OPENREVIEW_USERNAME and OPENREVIEW_PASSWORD secrets) and it signs in, which skips the check'
              : '';
          return json(
            {
              error: `OpenReview's API would not hand over the file (${said.join('; ') || 'no answer'})${fix}`,
              botCheck: true,
              loginWall: true,
              where: 'cloudflare',
              host: 'openreview.net',
            },
            502,
            headers,
          );
        }

        let response;
        try {
          ({ response } = await fetchChecked(target, { userAgent: UA }));
        } catch (error) {
          return json({ error: String(error?.message || error) }, 400, headers);
        }
        const host = new URL(target).hostname;
        // A login wall, which a person can sign in through in the browser
        // inside the reader (see /browse/ above). Where that sign-in's
        // cookies were kept, the file is asked for again with them first,
        // which is what makes one sign-in last for the next paper.
        const loginWall = async (status, error) => {
          const pmc = await fromPmc();
          if (pmc) return servePdf(pmc);
          const cookie = withToken ? browse.cookieHeaderFor(await browse.storedCookies(scoped), target) : '';
          if (cookie) {
            try {
              const retry = await fetchChecked(target, { userAgent: UA, headers: { Cookie: cookie } });
              if (retry.response.ok) {
                const bytes = await readPdf(retry.response, retry.response.headers.get('content-type'));
                return servePdf(bytes, { private: true });
              }
            } catch {
              // Signed in, but not to this; say what the first attempt said.
            }
          }
          return json({ error, loginWall: true, host }, status, headers);
        };
        // A file that came through someone's sign-in, or a browser passing
        // a check on their behalf, is theirs: nothing on the way may keep it.
        const servePdf = (bytes, { private: mine = false } = {}) =>
          new Response(bytes, {
            headers: {
              ...headers,
              'Content-Type': 'application/pdf',
              'Content-Length': String(bytes.length),
              'Content-Disposition': disposition(url.searchParams),
              'Cache-Control': mine ? 'private, no-store' : 'public, max-age=86400',
              'X-Content-Type-Options': 'nosniff',
            },
          });
        // A paper in PubMed Central whose page would not hand over the file
        // is asked for the way PubMed Central means programs to (server/pmc.js).
        const fromPmc = async () => {
          for (const file of await pmcFiles(target, { userAgent: UA })) {
            try {
              const { response: answer } = await fetchChecked(file, { userAgent: UA });
              if (answer.ok) return await readPdf(answer, answer.headers.get('content-type'));
            } catch {
              // The next file, or none.
            }
          }
          return null;
        };

        // A site's check for a person, served in place of the file: Cloudflare
        // marks it with this header whatever the status code. A Worker cannot
        // answer it, and its browser cannot pass it either — Cloudflare
        // identifies its own rendering browsers as bots to every site it
        // protects — so this is said plainly, for the app to point elsewhere,
        // rather than as a login wall that a sign-in here would get past.
        //
        // Unless there is a browser elsewhere (worker/browserless.js): then
        // the file is asked for from a Browserless page, which passes the
        // checks that need no box and hands the file back; one that needs a
        // person is said so, with the host remembered by the session object,
        // so that the pane the app then offers opens at Browserless straight
        // away — and the offer stands, as it does from the Node proxy.
        if ((response.headers.get('cf-mitigated') || '').trim().toLowerCase() === 'challenge') {
          const pmc = await fromPmc();
          if (pmc) return servePdf(pmc);
          // Browserless is metered on the account whose token this is, and
          // the browser there carries this person's sign-in: with the token only.
          if (browserless.configured(env) && withToken) {
            const got = await browserless.fetchFile(scoped, target, { restoreCookies: browse.restoreCookies, saveCookies: browse.saveCookies });
            if (got?.bytes) return servePdf(got.bytes, { private: true });
            const client = clientOf(request, url);
            if (env.BROWSER_SESSION && client) {
              await sessionStub(env, client)
                .fetch(`https://browser-session/note-check?host=${encodeURIComponent(host)}&client=${encodeURIComponent(client)}`, { method: 'POST' })
                .catch(() => undefined);
            }
            return json(
              {
                error: `${host} checks for a person before it hands out the file, and the browser at Browserless met a box to tick — open a browser here and tick it`,
                botCheck: true,
                loginWall: true,
                where: 'browserless',
                host,
              },
              502,
              headers,
            );
          }
          return json(
            {
              error: `${host} checks for a person before it hands out the file, and Cloudflare refuses the Worker's requests to such a check`,
              botCheck: true,
              where: 'cloudflare',
              host,
            },
            502,
            headers,
          );
        }
        if (!response.ok) {
          const error = `the publisher answered ${response.status} for that PDF`;
          if (response.status === 401 || response.status === 403) return loginWall(502, error);
          const pmc = await fromPmc();
          if (pmc) return servePdf(pmc);
          return json({ error }, response.status === 404 ? 404 : 502, headers);
        }

        let bytes;
        try {
          bytes = await readPdf(response, response.headers.get('content-type'));
        } catch (error) {
          const message = String(error?.message || error);
          if (/web page/.test(message)) return loginWall(415, message);
          return json({ error: message }, 415, headers);
        }
        return new Response(bytes, {
          headers: {
            ...headers,
            'Content-Type': 'application/pdf',
            'Content-Length': String(bytes.length),
            'Content-Disposition': disposition(url.searchParams),
            'Cache-Control': 'public, max-age=86400',
            'X-Content-Type-Options': 'nosniff',
          },
        });
      }

      if (path === '/asset') {
        const target = url.searchParams.get('url') || '';
        let parsed;
        try {
          parsed = new URL(target);
        } catch {
          return json({ error: 'bad url' }, 400, headers);
        }
        if (parsed.protocol !== 'https:' || !ASSET_HOSTS.has(parsed.hostname)) {
          return json({ error: 'host not allowed' }, 403, headers);
        }
        const upstream = await fetch(parsed, { headers: { 'User-Agent': UA }, redirect: 'follow' });
        if (!upstream.ok) return json({ error: 'upstream error' }, upstream.status, headers);
        if (!ASSET_HOSTS.has(new URL(upstream.url).hostname)) return json({ error: 'host not allowed' }, 403, headers);
        return new Response(upstream.body, {
          headers: {
            ...headers,
            'Content-Type': upstream.headers.get('content-type') || 'application/octet-stream',
            'Cache-Control': 'public, max-age=86400',
          },
        });
      }

      return json({ error: 'not found' }, 404, headers);
    } catch (error) {
      return json({ error: String(error?.message || error) }, 502, headers);
    }
  },

  // Once an hour (wrangler.toml's cron): a snapshot of the DeepSeek balance,
  // so each day's spend is there even when nobody opens the Usage page.
  async scheduled(event, env = {}, ctx = undefined) {
    const done = Promise.all([snapshotDeepSeek(env), snapshotTavily(env)]);
    if (ctx && typeof ctx.waitUntil === 'function') ctx.waitUntil(done);
    await done;
  },
};

import { linkCells, showNotebookCell } from '../lib/notebookNav';
import { t } from '../lib/language';
import DOMPurify from 'dompurify';
import { createPortal } from 'react-dom';
import { useCallback, useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore } from 'react';
import type { FormEvent } from 'react';
import {
  ASSISTANT_NAME,
  CONTEXT_ROWS,
  PROVIDERS,
  PROVIDER_IDS,
  looksLikeKey,
  modelSpec,
  clearHistory,
  deleteChat,
  forgetKey,
  siteNote,
  getState,
  newChat,
  openChat,
  saveKey,
  send,
  setContext,
  setModel,
  setQuote,
  setShot,
  setWeb,
  webUsable,
  paperKey,
  readingList,
  splitPassages,
  asksWhere,
  stop,
  subscribe,
  queueQuestion,
  dropQueued,
} from '../lib/assistant';
import type { Passage, Provider, Recommendation, Screen, Turn } from '../lib/assistant';
import { FLASH_EVENT, showPassage, type LocateResult } from '../lib/locate';
import { typesetMath } from '../lib/typesetMath';
import { STYLES, clamp, clearOf, styleAt } from '../lib/floatWindow';
import { stacked, useFloatingWindow, viewport } from './FloatingWindow';
import { markdown } from '../lib/markdown';
import { placeFigures } from '../lib/figures';
import ModelChip from './ModelChip';
import QueuedMessages from './QueuedMessages';
import { CameraIcon, CheckIcon, CloseIcon, FileIcon, GlobeIcon, PlusIcon, SearchIcon, SparkleIcon } from './icons';
import { webNote } from '../lib/webTools';
import { useStore } from '../lib/store';
import { resolvePaper } from '../lib/recommend';
import { PAPER_LAYOUTS, markAdds, placeCards, setLayout, useLayout } from './paperCards';
import type { PaperLayout } from './paperCards';
import type { ChatMarks, PassageLook } from '../types';
import { discover } from './HoverCard';
import { canCapture, captureTab } from '../lib/screen';

/** "just now" / "14 mins ago" / "3 days ago" — enough to find a chat by. */
function ago(ts: number): string {
  const secs = Math.max(0, (Date.now() - ts) / 1000);
  if (secs < 90) return 'just now';
  const units: [number, string][] = [[60, 'min'], [60, 'hour'], [24, 'day'], [7, 'week']];
  let n = secs;
  let label = 'sec';
  for (const [size, name] of units) {
    if (n < size) break;
    n /= size;
    label = name;
  }
  const whole = Math.floor(n);
  return `${whole} ${label}${whole === 1 ? '' : 's'} ago`;
}

/** Where adding a recommended paper to the Reading list has got to. */
type AddState = 'adding' | 'added' | 'missing';

/** What the papers an answer brings up can do: be looked at, found in Discover, added. */
interface PaperActions {
  layout: PaperLayout;
  find: (title: string) => void;
  peek: (turn: number, key: string, anchor: HTMLElement, pinned: boolean) => void;
  adds: Record<string, AddState>;
  add: (papers: Recommendation[]) => void;
}

const ADD_LABEL: Record<AddState, string> = { adding: 'Adding…', added: 'In Reading list', missing: 'Not found — try again' };

function AddButton({ paper, actions, compact }: { paper: Recommendation; actions: PaperActions; compact?: boolean }) {
  const state = actions.adds[paperKey(paper.title)];
  const label = state ? ADD_LABEL[state] : 'Add to Reading list';
  return (
    <button
      type="button"
      className={`btn sm chat-add ${state ? `is-${state}` : ''}`}
      disabled={state === 'adding' || state === 'added'}
      title={label}
      aria-label={compact ? `${label}: ${paper.title}` : undefined}
      onClick={() => actions.add([paper])}
    >
      {state === 'added' ? <CheckIcon size={12} /> : <PlusIcon size={12} />}
      {compact ? null : label}
    </button>
  );
}

/** A paper's card: what the answer said of it, and the two things to do with it. */
function PaperCard({ paper, n, actions }: { paper: Recommendation; n: number; actions: PaperActions }) {
  return (
    <>
      <p className="chat-peek-head">
        <span className="chat-num">{n}</span>
        {[paper.authors ?? paper.label, paper.year].filter(Boolean).join(' · ')}
      </p>
      <h3>{paper.title}</h3>
      {paper.why ? <p className="chat-peek-why">{paper.why}</p> : null}
      <div className="chat-peek-actions">
        <button type="button" className="btn primary sm" onClick={() => actions.find(paper.title)}>
          <SearchIcon size={12} />
          Find in Discover
        </button>
        <AddButton paper={paper} actions={actions} />
      </div>
    </>
  );
}

/**
 * Every paper the answer brought up, folded to one line under it until
 * opened: numbered as the names in the text are, each a row with what it
 * contributes. A row's title goes back to where the answer named the paper.
 */
function ReadingList({ papers, actions, onShow }: { papers: Recommendation[]; actions: PaperActions; onShow: (key: string) => void }) {
  const stateOf = (paper: Recommendation) => actions.adds[paperKey(paper.title)];
  const waiting = papers.filter((paper) => !stateOf(paper));
  const added = papers.filter((paper) => stateOf(paper) === 'added').length;
  const busy = papers.some((paper) => stateOf(paper) === 'adding');
  return (
    <details className="chat-reading">
      <summary>
        <span className="chat-reading-count">
          {papers.length} {papers.length === 1 ? 'paper' : 'papers'} mentioned
        </span>
        <span className="segmented sm chat-layout" role="group" aria-label="Where the papers' cards go">
          {PAPER_LAYOUTS.map(({ value, short, note }) => (
            <button
              key={value}
              type="button"
              aria-pressed={actions.layout === value}
              title={note}
              onClick={(event) => {
                event.preventDefault();
                setLayout(value);
              }}
            >
              {short}
            </button>
          ))}
        </span>
        {waiting.length ? (
          <button
            type="button"
            className="btn sm"
            onClick={(event) => {
              event.preventDefault();
              actions.add(waiting);
            }}
          >
            <PlusIcon size={12} />
            {waiting.length === papers.length ? 'Add all to Reading list' : `Add the other ${waiting.length}`}
          </button>
        ) : (
          <span className={`chat-reading-status ${added === papers.length ? 'is-done' : ''}`} aria-live="polite">
            {busy ? 'Adding…' : added === papers.length ? <><CheckIcon size={12} /> All in Reading list</> : `${added} of ${papers.length} in Reading list`}
          </span>
        )}
      </summary>
      <ol>
        {papers.map((paper, index) => {
          const key = paperKey(paper.title);
          return (
            <li key={key}>
              <span className="chat-num">{index + 1}</span>
              <div className="chat-reading-paper">
                <button type="button" className="chat-reading-title" onClick={() => onShow(key)} title="Show where the answer names it">
                  {paper.title}
                </button>
                <p className="chat-reading-meta">{[paper.authors ?? paper.label, paper.year].filter(Boolean).join(' · ')}</p>
                {paper.why ? <p className="chat-reading-why">{paper.why}</p> : null}
                {stateOf(paper) === 'missing' ? (
                  <p className="chat-reading-missing">Not found in the indexes by its title — Find searches Google Scholar too.</p>
                ) : null}
              </div>
              <div className="chat-reading-actions">
                <button type="button" className="btn sm" onClick={() => actions.find(paper.title)} aria-label={`Find in Discover: ${paper.title}`} title="Find in Discover">
                  <SearchIcon size={12} />
                </button>
                <AddButton paper={paper} actions={actions} compact />
              </div>
            </li>
          );
        })}
      </ol>
    </details>
  );
}


// ---------------------------------------------------------------------------
// The window's settings: what Claude sees, how answers mark words, how the
// page marks a passage, where paper cards go, and the key
// ---------------------------------------------------------------------------

const CHAT_MARKS: { id: ChatMarks; label: string; note: string }[] = [
  { id: 'auto', label: 'Auto', note: 'Marker fill on paper, a glow in the dark' },
  { id: 'fill', label: 'Fill', note: 'A marker behind the words' },
  { id: 'glow', label: 'Glow', note: 'The words themselves in amber' },
  { id: 'underline', label: 'Underline', note: 'A thick marker stroke beneath' },
  { id: 'tint', label: 'Tint', note: 'The app’s own green' },
  { id: 'outline', label: 'Outline', note: 'A framed chip' },
];

const PAGE_LOOKS: { id: PassageLook; label: string; note: string }[] = [
  { id: 'marker', label: 'Marker', note: 'Swept over the words' },
  { id: 'spotlight', label: 'Spotlight', note: 'The rest of the page dims' },
  { id: 'outline', label: 'Outline', note: 'Framed, with a bar' },
];

function SetSection({ icon, title, note, children }: { icon: string; title: string; note?: string; children: React.ReactNode }) {
  return (
    <section className="set-card">
      <header>
        <span className="set-icon" aria-hidden="true">
          {icon}
        </span>
        <span>
          <b>{title}</b>
          {note ? <small>{note}</small> : null}
        </span>
      </header>
      {children}
    </section>
  );
}

function ChatSettings({
  context,
  paperLayout,
  marks,
  look,
  onMarks,
  onLook,
}: {
  context: Record<string, boolean>;
  paperLayout: PaperLayout;
  marks: ChatMarks;
  look: PassageLook;
  onMarks: (marks: ChatMarks) => void;
  onLook: (look: PassageLook) => void;
}) {
  const on = CONTEXT_ROWS.filter(([key]) => context[key]).length;
  return (
    <div className="chat-drawer chat-settings">
      <SetSection icon="✦" title="Highlights in answers" note="How bold words and links to passages are marked">
        <div className="mark-tiles" role="radiogroup" aria-label="Highlights in answers">
          {CHAT_MARKS.map((option) => (
            <button key={option.id} type="button" role="radio" aria-checked={marks === option.id} className="mark-tile" data-marks={option.id} onClick={() => onMarks(option.id)} title={option.note}>
              <span className="mark-sample chat-claude">
                <span className="chat-text">
                  the <strong>key idea</strong>, and <span className="chat-passage" data-passage="1">where</span>
                </span>
              </span>
              <span className="mark-name">{option.label}</span>
              <span className="mark-note">{option.note}</span>
            </button>
          ))}
        </div>
      </SetSection>

      <SetSection icon="◎" title="Passages on the page" note="When an answer shows you where something is">
        <div className="look-tiles" role="radiogroup" aria-label="Passages on the page">
          {PAGE_LOOKS.map((option) => (
            <button key={option.id} type="button" role="radio" aria-checked={look === option.id} className={`look-tile look-${option.id}`} onClick={() => onLook(option.id)}>
              <span className="look-sample" aria-hidden="true">
                <i />
                <i className="hit" />
                <i className="hit short" />
                <i />
              </span>
              <span className="mark-name">{option.label}</span>
              <span className="mark-note">{option.note}</span>
            </button>
          ))}
        </div>
      </SetSection>

      <SetSection icon="◉" title="What the model sees" note={`${on} of ${CONTEXT_ROWS.length} on · read fresh each time you send`}>
        <div className="set-switches">
          {CONTEXT_ROWS.map(([key, label, note]) => (
            <label key={key} className="set-switch" title={note}>
              <span className="set-switch-text">
                <b>{label}</b>
                <small>{note}</small>
              </span>
              <input type="checkbox" role="switch" checked={context[key]} onChange={(event) => setContext(key, event.target.checked)} />
              <span className="set-toggle" aria-hidden="true" />
            </label>
          ))}
        </div>
      </SetSection>

      <SetSection icon="▤" title="Papers an answer names" note="Where a paper's card goes in the answer">
        <div className="set-choices" role="radiogroup" aria-label="Where paper cards go">
          {PAPER_LAYOUTS.map(({ value, label, note }) => (
            <button key={value} type="button" role="radio" aria-checked={paperLayout === value} onClick={() => setLayout(value)}>
              <b>{label}</b>
              <small>{note}</small>
            </button>
          ))}
        </div>
      </SetSection>

      <SetSection icon="⚿" title="API keys" note="The site’s by default · or your own, kept in this browser and sent straight to its provider">
        {PROVIDER_IDS.map((provider) => (
          <KeyRow key={provider} provider={provider} />
        ))}
      </SetSection>
    </div>
  );
}

/** What pressing Show on a passage came to. */
type Shown = LocateResult | 'looking';

/**
 * The places in the open paper an answer points at, under it: each with its
 * caption, the paper's own words, and Show — which scrolls the paper there
 * and marks the passage for a few seconds.
 */
function PassageList({ passages, shown, onShow, onPage }: { passages: Passage[]; shown: Record<number, Shown>; onShow: (index: number) => void; onPage?: string | null }) {
  return (
    <div className="chat-passages">
      <div className="chat-passages-head">
        <span className="chat-passages-title">
          <SparkleIcon size={12} />{' '}
          {passages.every((p) => p.source === 'explanation') ? 'Found in the explanation' : passages.some((p) => p.source === 'explanation') ? 'Found in the paper and its explanation' : 'Found in the paper'}
        </span>
        <span className="chat-passages-count">{passages.length}</span>
        <span className="chat-passages-hint">Click one to see it on the page</span>
      </div>
      <ol>
        {passages.map((passage, index) => {
          const state = shown[index];
          const live = onPage === passage.quote;
          const missing = state && state !== 'looking' && !state.found;
          return (
            <li key={index} className={`${live ? 'is-live' : ''}${missing ? ' is-missing' : ''}`}>
              <button type="button" className="chat-passage-row" onClick={() => onShow(index)} title={passage.source === 'explanation' ? 'Scroll the explanation to this passage and mark it' : 'Scroll the paper to this passage and mark it'}>
                <span className="chat-passage-n">{index + 1}</span>
                <span className="chat-passage-body">
                  <b>{passage.label}</b>
                  <q>{passage.quote}</q>
                  <span className="chat-passage-meta">
                    {passage.section ? <i>{passage.section}</i> : null}
                    {passage.page ? <i>p. {passage.page}</i> : null}
                    {live && state && state !== 'looking' && state.pageOnly ? (
                      <span className="ok live">
                        <span className="dot" /> Opened at page {state.page}
                      </span>
                    ) : live ? (
                      <span className="ok live">
                        <span className="dot" /> On the page now
                      </span>
                    ) : state === 'looking' ? (
                      <span>Finding it…</span>
                    ) : state?.found && state.pageOnly ? (
                      <span className="ok">Opened at page {state.page}</span>
                    ) : missing ? (
                      <span className="bad">{state.reason ?? 'Not found on the page'}</span>
                    ) : null}
                  </span>
                </span>
                <span className="chat-passage-go">
                  {live ? 'Shown' : 'Show'}
                  <svg viewBox="0 0 16 16" width="12" height="12" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 8h8M8.5 4.5 12 8l-3.5 3.5" />
                  </svg>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

/** The quote of the passage marked on the page right now, if any. */
function usePassageOnPage(): string | null {
  const [quote, setQuote] = useState<string | null>(null);
  useEffect(() => {
    const on = (event: Event) => setQuote((event as CustomEvent<{ quote: string | null }>).detail?.quote ?? null);
    window.addEventListener(FLASH_EVENT, on);
    return () => window.removeEventListener(FLASH_EVENT, on);
  }, []);
  return quote;
}

const PEEK_WIDTH = 320;

/** Under the name when there is room, over it when there is not; always on the page. */
function peekPlace(box: DOMRect): React.CSSProperties {
  const left = clamp(box.left, 8, window.innerWidth - PEEK_WIDTH - 8);
  const below = window.innerHeight - box.bottom > 230;
  return below
    ? { left, top: box.bottom + 6, width: PEEK_WIDTH }
    : { left, bottom: window.innerHeight - box.top + 6, width: PEEK_WIDTH };
}

/** A picture in the chat: a click opens it at full size in the window, another puts it back. */
const togglePicture = (target: HTMLElement): boolean => {
  const picture = target.closest<HTMLImageElement>('img.chat-image, .chat-attachments img');
  if (!picture || !picture.src) return false;
  picture.classList.toggle('is-open');
  return true;
};

/** A page's site, for the line that says it was read. */
function hostOf(url: string): string {
  try {
    return new URL(url).hostname.replace(/^www\./, '');
  } catch {
    return url;
  }
}

function TurnView({ turn, index, actions, question, sent }: { turn: Turn; index: number; actions: PaperActions; question?: string; sent?: Turn['images'] }) {
  const textRef = useRef<HTMLDivElement>(null);
  const isClaude = turn.role !== 'user';
  const pointed = isClaude ? splitPassages(turn.content) : { text: turn.content, passages: [] as Passage[] };
  const passages = pointed.passages;
  const { text, papers } = isClaude ? readingList(pointed.text) : { text: turn.content, papers: [] };
  const [shown, setShown] = useState<Record<number, Shown>>({});
  const onPage = usePassageOnPage();
  const showAt = useCallback(
    (at: number) => {
      const passage = passages[at];
      if (!passage) return;
      setShown((current) => ({ ...current, [at]: 'looking' }));
      void showPassage({ ...passage, n: at + 1 }).then((result) => setShown((current) => ({ ...current, [at]: result })));
    },
    // The passages are re-read from the content on every render; their text is what matters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [JSON.stringify(passages)],
  );
  // The moment an answer finishes, the passage it was asked for is shown —
  // not when an old conversation is reopened, which never streams.
  const wasStreaming = useRef(turn.streaming);
  useEffect(() => {
    if (wasStreaming.current && !turn.streaming && passages.length) {
      const pick = passages.findIndex((passage) => passage.show);
      const at = pick >= 0 ? pick : question && asksWhere(question) ? 0 : -1;
      if (at >= 0) showAt(at);
    }
    wasStreaming.current = turn.streaming;
  }, [turn.streaming, passages, question, showAt]);
  const order = papers.map((paper) => paperKey(paper.title)).join('\n');

  // Each name in the text carries its paper's number, as its row in the list
  // does; once the answer is in, the papers' cards are set into it.
  useLayoutEffect(() => {
    const container = textRef.current;
    if (!container) return;
    const keys = order.split('\n');
    container.querySelectorAll<HTMLElement>('.chat-mention').forEach((mention) => {
      const n = keys.indexOf(paperKey(mention.dataset.paper ?? '')) + 1;
      if (n) mention.dataset.n = String(n);
      mention.dataset.turn = String(index);
    });
    void typesetMath(container);
    if (turn.streaming) return;
    placeFigures(container, sent);
    placeCards(container, papers, actions.layout);
    markAdds(container, (title) => actions.adds[paperKey(title)]);
  });

  if (!isClaude) {
    return (
      <div className="chat-turn chat-user">
        {turn.images?.length ? (
          <div className="chat-attachments" onClick={(event) => togglePicture(event.target as HTMLElement)}>
            {turn.images.map((image, at) => (
              <img key={at} src={`data:image/jpeg;base64,${image.data}`} alt={image.label} title={`${image.label.replace(/:$/, '')} — click to see it at full size`} loading="lazy" decoding="async" />
            ))}
          </div>
        ) : turn.shot ? (
          <span className="chat-shot-tag">Screenshot attached</span>
        ) : null}
        <div
          className="chat-text"
          // The quote that leads a question renders as a quote; the rest is plain text.
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(markdown(turn.content)) }}
        />
      </div>
    );
  }
  // Cell mentions link to the notebook while the Explain page is open, where the Colab tab is a click away.
  const explainOpen = typeof document !== 'undefined' && Boolean(document.querySelector('.explain'));
  const show = (key: string) => {
    const mention = Array.from(textRef.current?.querySelectorAll<HTMLElement>('.chat-mention') ?? []).find(
      (el) => paperKey(el.dataset.paper ?? '') === key,
    );
    if (!mention) return;
    mention.scrollIntoView({ block: 'center', behavior: 'smooth' });
    mention.classList.remove('is-flash');
    void mention.offsetWidth;
    mention.classList.add('is-flash');
    window.setTimeout(() => actions.peek(index, key, mention, true), 380);
  };
  return (
    <div className={`chat-turn chat-claude${turn.streaming ? ' is-streaming' : ''}`}>
      <div className="chat-who" aria-hidden="true">
        <span className="chat-avatar">
          <SparkleIcon size={11} />
        </span>
        {turn.model ? modelSpec(turn.model).label : 'Gemini'}
      </div>
      {turn.steps?.length ? (
        <ul className="chat-steps" aria-label="What the model looked up">
          {turn.steps.map((step, at) => {
            const busy = !step.outcome && turn.streaming;
            const what = step.tool === 'web_search' ? `${busy ? 'Searching' : 'Searched'} for “${step.what}”` : `${busy ? 'Reading' : 'Read'} ${hostOf(step.what)}`;
            return (
              <li key={at} className={busy ? 'is-busy' : undefined} title={step.tool === 'read_page' ? step.what : undefined}>
                {step.tool === 'web_search' ? <SearchIcon size={12} /> : <FileIcon size={12} />}
                <span>{what}</span>
                {step.outcome ? <span className="chat-step-outcome">· {step.outcome}</span> : null}
              </li>
            );
          })}
        </ul>
      ) : null}
      {turn.thinking?.trim() ? (
        <details className="chat-thinking">
          <summary>Reasoning</summary>
          <div>{turn.thinking}</div>
        </details>
      ) : null}
      {text ? (
        <div
          key={actions.layout}
          ref={textRef}
          className="chat-text"
          onClick={(event) => {
            const target = event.target as HTMLElement;
            if (togglePicture(target)) return;
            const cell = target.closest<HTMLElement>('.chat-cell');
            if (cell) {
              // A cell named in the answer: the notebook brings it into view, on the Colab tab.
              event.preventDefault();
              showNotebookCell(Number(cell.dataset.cell));
              return;
            }
            const link = target.closest<HTMLElement>('.chat-passage');
            if (!link) return;
            event.preventDefault();
            showAt(Number(link.dataset.passage) - 1);
          }}
          dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(explainOpen ? linkCells(markdown(text)) : markdown(text), { ADD_ATTR: ['target'] }) }} />
      ) : null}
      {passages.length && !turn.streaming ? <PassageList passages={passages} shown={shown} onShow={showAt} onPage={onPage} /> : null}
      {papers.length && !turn.streaming ? <ReadingList papers={papers} actions={actions} onShow={show} /> : null}
      {text || papers.length || passages.length ? null : turn.streaming ? (
        <p className="chat-wait">
          <span className="chat-dot" />
          <span className="chat-dot" />
          <span className="chat-dot" />
        </p>
      ) : null}
      {turn.error ? <p className="chat-err">{turn.error}</p> : null}
      {turn.truncated ? <p className="chat-note">The answer hit the length cap. Ask for the rest.</p> : null}
    </div>
  );
}

/** Save a key for a provider, after a second look if it does not look like one of theirs. */
function saveChecked(value: string, provider: Provider) {
  const key = value.trim();
  if (!key) return false;
  const info = PROVIDERS[provider];
  if (!looksLikeKey(key, provider) && !confirm(`That does not look like one of ${info.company}’s API keys (they start with "${info.keyPrefix}"). Save it anyway?`)) return false;
  saveKey(key, provider);
  return true;
}

function KeyInput({ provider, onSaved }: { provider: Provider; onSaved?: () => void }) {
  const [value, setValue] = useState('');
  const info = PROVIDERS[provider];
  const save = () => {
    if (saveChecked(value, provider)) {
      setValue('');
      onSaved?.();
    }
  };
  return (
    <div className="chat-key-row">
      <input
        type="password"
        className="chat-key-input"
        placeholder={info.placeholder}
        autoComplete="off"
        spellCheck={false}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onKeyDown={(event) => {
          if (event.key === 'Enter') {
            event.preventDefault();
            save();
          }
        }}
        aria-label={`${info.company} API key`}
      />
      <button type="button" className="btn primary sm" onClick={save}>
        Save
      </button>
    </div>
  );
}

/**
 * A provider's key in the ⚙ menu and Settings. By default a provider runs on
 * the site's key, through the paper proxy; a key of your own, pasted here,
 * goes before it, and forgetting it goes back. Gemini is the site's key only.
 */
export function KeyRow({ provider }: { provider: Provider; connected?: boolean }) {
  const info = PROVIDERS[provider];
  const own = useSyncExternalStore(subscribe, () => getState().own[provider]);
  const site = useSyncExternalStore(subscribe, () => getState().site[provider]);
  const [adding, setAdding] = useState(false);
  const note = siteNote(provider, site);
  if (info.viaProxy) {
    return (
      <div className={site === 'ready' ? 'set-key' : 'set-key-add'}>
        {site === 'ready' ? <span className="set-key-dot" aria-hidden="true" /> : null}
        <span>
          <b>{info.company}</b> · {info.name} · {note.short} — no key is kept in this browser
        </span>
      </div>
    );
  }
  if (own) {
    return (
      <div className="set-key">
        <span className="set-key-dot" aria-hidden="true" />
        <span>
          <b>{info.company}</b> · your own key · usage bills your own account
        </span>
        <button
          type="button"
          className="btn sm danger"
          onClick={() => forgetKey(provider)}
          title={site === 'ready' ? `Forget your key and go back to the site’s ${info.name} key` : 'Forget your key'}
        >
          {site === 'ready' ? 'Use the site’s key' : 'Forget'}
        </button>
      </div>
    );
  }
  if (site === 'ready' && !adding) {
    return (
      <div className="set-key">
        <span className="set-key-dot" aria-hidden="true" />
        <span>
          <b>{info.company}</b> · on the site’s key, through your paper proxy
        </span>
        <button type="button" className="btn sm" onClick={() => setAdding(true)} title={`Use a ${info.company} key of your own instead, sent straight to ${info.host}`}>
          Use my own key
        </button>
      </div>
    );
  }
  return (
    <div className="set-key-add">
      <span>
        <b>{info.company}</b> · {site === 'ready' ? 'your own key, in place of the site’s' : `no key yet (the site’s: ${note.short})`} —{' '}
        <a href={info.consoleUrl} target="_blank" rel="noopener noreferrer">
          get one
        </a>
        {site === 'ready' ? (
          <>
            {' '}
            ·{' '}
            <button type="button" className="link-btn" onClick={() => setAdding(false)}>
              keep the site’s
            </button>
          </>
        ) : null}
      </span>
      <KeyInput provider={provider} onSaved={() => setAdding(false)} />
    </div>
  );
}

function KeyCard({ provider }: { provider: Provider }) {
  const info = PROVIDERS[provider];
  const readiness = useSyncExternalStore(subscribe, () => getState().site[provider]);
  if (info.viaProxy) {
    return (
      <div className="chat-card">
        <h3>{info.name} runs on your paper proxy</h3>
        <p>{siteNote(provider, readiness).long}</p>
        <p className="chat-card-note">Or pick a Claude model above, on a key of your own.</p>
      </div>
    );
  }
  return (
    <div className="chat-card">
      <h3>Connect your {info.company} account</h3>
      <p className="chat-card-note">{siteNote(provider, readiness).long}</p>
      <p>
        {info.company} does not offer a “sign in with {info.name}” for other websites
        {provider === 'anthropic' ? ', and a Claude.ai subscription cannot be spent from a web page' : ''} — so {info.name} models need an{' '}
        <strong>API key</strong> from the developer console. Or pick a model from another provider above.
      </p>
      <ol>
        <li>
          Open{' '}
          <a href={info.consoleUrl} target="_blank" rel="noopener noreferrer">
            {info.consoleUrl.replace(/^https:\/\//, '')}
          </a>{' '}
          and create a key.
        </li>
        <li>Paste it below. It is stored in this browser only and sent straight to {info.host} — nobody else sees it.</li>
      </ol>
      <KeyInput provider={provider} />
      <p className="chat-card-note">Usage bills your own {info.company} account. Forget the key any time from the ⚙ menu.</p>
    </div>
  );
}

interface Props {
  onClose: () => void;
  /** Read the screen at the moment of sending. */
  screen: () => Screen | Promise<Screen>;
  /** Whether a paper is open, for the suggestions on an empty thread. */
  reading: boolean;
}

export default function Assistant({ onClose, screen, reading }: Props) {
  const s = useSyncExternalStore(subscribe, getState);
  const [drawer, setDrawer] = useState<'settings' | 'history' | null>(null);
  const [input, setInput] = useState('');
  const [said, setSaid] = useState('');
  const [shooting, setShooting] = useState(false);
  const [shotError, setShotError] = useState('');

  // The browser asks each time; a refusal is not an error worth more than a line.
  const takeShot = async () => {
    if (shooting) return;
    setShooting(true);
    setShotError('');
    try {
      setShot(await captureTab());
    } catch (error) {
      const name = (error as Error)?.name;
      setShotError(name === 'NotAllowedError' || name === 'AbortError' ? '' : `No screenshot — ${String((error as Error)?.message ?? error).replace(/\.$/, '')}.`);
    } finally {
      setShooting(false);
      inputRef.current?.focus();
    }
  };

  // ---- the frame ------------------------------------------------------------
  const { win, rectRef, floating, persist, place, frame: raise, position, bar, grips } = useFloatingWindow({
    id: 'assistant',
    store: 'reader.assistant.window',
    name: `${ASSISTANT_NAME} window`,
    say: setSaid,
  });

  // A paper named in an answer is searched for in Discover. The pane opens on the
  // right, which is where the window stands by default, so the window steps
  // left of it once it is there — the result it opened is the point.
  const findPaper = (title: string) => {
    discover(title, title);
    if (stacked()) return;
    let tries = 0;
    const step = () => {
      const pane = document.querySelector('.discover-panel');
      if (!pane) {
        if ((tries += 1) < 20) requestAnimationFrame(step);
        return;
      }
      const next = clearOf(rectRef.current, pane.getBoundingClientRect().left, viewport());
      if (next) place(next);
    };
    requestAnimationFrame(step);
  };

  // ---- the papers an answer names ------------------------------------------
  // Pointing at a name shows its paper's card beside it; a press keeps the card
  // until it is closed. The card lives on the page, not in the window, so the
  // window's edge never clips it.
  const { collections, createCollection, addPaper, papers: library, settings, updateSettings } = useStore();
  const [peek, setPeek] = useState<{ turn: number; key: string; anchor: HTMLElement; pinned: boolean } | null>(null);
  const peekTimer = useRef(0);
  const [adds, setAdds] = useState<Record<string, AddState>>({});

  // A paper already in the library is added already.
  const inLibrary = new Set(library.map((paper) => paperKey(paper.title)));
  const addState: Record<string, AddState> = { ...Object.fromEntries([...inLibrary].map((key) => [key, 'added' as const])), ...adds };

  const addPapers = async (wanted: Recommendation[]) => {
    const todo = wanted.filter((paper) => addState[paperKey(paper.title)] !== 'added');
    if (!todo.length) return;
    setAdds((current) => ({ ...current, ...Object.fromEntries(todo.map((paper) => [paperKey(paper.title), 'adding' as const])) }));
    const list = collections.find((collection) => collection.name === 'Reading list') ?? (await createCollection('Reading list'));
    // Two at a time: every one is a search of every source.
    const queue = [...todo];
    const next = async (): Promise<void> => {
      const paper = queue.shift();
      if (!paper) return;
      const key = paperKey(paper.title);
      let state: AddState = 'missing';
      try {
        const found = await resolvePaper(paper.title);
        if (found) {
          await addPaper(found, list.id);
          state = 'added';
        }
      } catch {
        state = 'missing';
      }
      setAdds((current) => ({ ...current, [key]: state }));
      return next();
    };
    await Promise.all([next(), next()]);
  };

  const showPeek = (turn: number, key: string, anchor: HTMLElement, pinned: boolean) => {
    clearTimeout(peekTimer.current);
    setPeek({ turn, key, anchor, pinned });
  };
  const hidePeekSoon = () => {
    clearTimeout(peekTimer.current);
    peekTimer.current = window.setTimeout(() => setPeek((current) => (current?.pinned ? current : null)), 220);
  };

  const paperLayout = useLayout();
  const actions: PaperActions = { layout: paperLayout, find: findPaper, peek: showPeek, adds: addState, add: (wanted) => void addPapers(wanted) };

  useEffect(() => {
    if (!peek?.pinned) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.stopPropagation();
        setPeek(null);
      }
    };
    const onDown = (event: PointerEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest('.chat-peek, .chat-mention')) setPeek(null);
    };
    window.addEventListener('keydown', onKey, true);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('keydown', onKey, true);
      window.removeEventListener('pointerdown', onDown);
    };
  }, [peek?.pinned]);

  // The name whose card is open reads as pressed.
  useEffect(() => {
    const anchor = peek?.anchor;
    anchor?.setAttribute('aria-expanded', 'true');
    return () => anchor?.setAttribute('aria-expanded', 'false');
  }, [peek?.anchor]);

  const peeked = peek ? readingList(s.turns[peek.turn]?.content ?? '').papers : [];
  const peekIndex = peek ? peeked.findIndex((paper) => paperKey(paper.title) === peek.key) : -1;

  const cycleStyle = () => {
    const i = STYLES.findIndex((x) => x.id === win.style);
    const next = STYLES[(i + 1) % STYLES.length];
    persist(rectRef.current, { style: next.id, tint: next.tint });
    setSaid(`Window style: ${next.label}`);
  };

  // ---- the keyboard ---------------------------------------------------------
  // Moving the window by the keys is the frame's (`useFloatingWindow`).
  // Escape from inside the window closes it.
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape' && !(event.metaKey || event.ctrlKey) && frame.current?.contains(document.activeElement)) {
        event.preventDefault();
        if (s.live) halt();
        else onClose();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose, s.live]);

  // ---- the thread -----------------------------------------------------------
  const frame = useRef<HTMLElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const following = useRef(true);

  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // A quote attached from the paper is something to ask about: go to the box.
  useEffect(() => {
    if (s.quote) inputRef.current?.focus();
  }, [s.quote]);

  // Follow a streaming answer down, unless the reader has scrolled up to reread.
  useLayoutEffect(() => {
    const el = body.current;
    if (el && following.current) el.scrollTop = el.scrollHeight;
  }, [s.turns]);

  // Every code block gets a Copy button, once.
  useEffect(() => {
    body.current?.querySelectorAll('.chat-claude pre').forEach((pre) => {
      if (pre.querySelector('.chat-copy')) return;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'btn sm chat-copy';
      button.textContent = 'Copy';
      pre.append(button);
    });
  });

  const grow = () => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  };

  // Stopped by hand: the questions waiting stay until they are sent with Send now.
  const [held, setHeld] = useState(false);
  const halt = () => {
    setHeld(true);
    stop();
  };
  const submit = (event?: FormEvent) => {
    event?.preventDefault();
    const text = input.trim();
    if (!text || !s.hasKey) return;
    setInput('');
    requestAnimationFrame(grow);
    if (s.live) {
      // An answer is still coming: this one is asked next.
      queueQuestion(text);
      return;
    }
    following.current = true;
    setHeld(false);
    void send(text, screen());
  };
  // The questions asked while it answered, one after another, each with the screen as it is then.
  useEffect(() => {
    if (s.live || held || !s.hasKey || !s.queued.length) return;
    const next = dropQueued();
    if (!next) return;
    following.current = true;
    void send(next, screen());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [s.live, held, s.hasKey, s.queued.length]);

  const ideas = reading
    ? ['What is the main contribution, in two sentences?', 'Explain the passage I am looking at.', 'What would I need to know to follow section 3?']
    : ['What can I do on this page?', 'How do I start a project and add papers to it?', 'Which of these papers should I read first?'];

  const model = modelSpec(s.prefs.model);
  const provider = PROVIDERS[model.provider];
  // The Web button: whether this model can use the web from here, and whether it is on.
  const webReady = webUsable(model.id, s.web);
  const webOn = Boolean(s.prefs.web) && webReady;
  const style = styleAt(win.style);

  return (
    <section
      ref={frame}
      className={`assistant-win${floating ? ' is-floating' : ' is-sheet'}`}
      data-win-style={style.id}
      style={position}
      role="dialog"
      aria-modal="false"
      aria-label={ASSISTANT_NAME}
      {...raise}
    >
      <header className="win-bar" {...bar}>
        <SparkleIcon size={15} className="win-mark" />
        <span className="win-name">{ASSISTANT_NAME}</span>
        <span className="win-ctl">
          {floating ? (
            <>
              <label className="win-tint" title="Window transparency">
                <span aria-hidden="true">◐</span>
                <input
                  type="range"
                  min={25}
                  max={100}
                  step={5}
                  value={Math.round(win.tint * 100)}
                  aria-label="Window opacity"
                  onChange={(event) => persist(rectRef.current, { tint: clamp(Number(event.target.value) / 100, 0.25, 1) })}
                />
              </label>
              <button type="button" className="win-btn win-style" onClick={cycleStyle} title="Change the window's look">
                {style.label}
              </button>
            </>
          ) : null}
          <button type="button" className="win-btn" onClick={onClose} aria-label={`Close ${ASSISTANT_NAME}`} title="Close (Esc, or ⌘\)">
            <CloseIcon size={14} />
          </button>
        </span>
      </header>

      <div className="chat-toolbar">
        {/* Which model answers: a setting of the conversation, so it sits with History and New chat, not under the box. */}
        <ModelChip value={model.id} keys={s.keys} disabled={s.live} what="Answers with" align="left" view="list" onChange={setModel} />
        <span style={{ flexGrow: 1 }} />
        <button
          type="button"
          className="btn ghost sm"
          aria-pressed={drawer === 'history'}
          onClick={() => setDrawer(drawer === 'history' ? null : 'history')}
          title="Earlier conversations, kept in this browser"
        >
          History{s.history.length ? <span className="chat-count">{s.history.length}</span> : null}
        </button>
        <button
          type="button"
          className="btn ghost sm"
          disabled={s.live || !s.turns.length}
          onClick={() => {
            newChat();
            setDrawer(null);
          }}
          title="File this conversation in History and start a new one"
        >
          New chat
        </button>
        <button
          type="button"
          className="btn ghost sm"
          aria-pressed={drawer === 'settings'}
          onClick={() => setDrawer(drawer === 'settings' ? null : 'settings')}
          title="What the model sees, where paper cards go, and your keys"
          aria-label="Settings"
        >
          ⚙
        </button>
      </div>

      {drawer === 'settings' ? (
        <ChatSettings
          context={s.prefs.context}
          paperLayout={paperLayout}
          marks={settings.chatMarks ?? 'auto'}
          look={settings.passageLook ?? 'marker'}
          onMarks={(chatMarks) => updateSettings({ chatMarks })}
          onLook={(passageLook) => updateSettings({ passageLook })}
        />
      ) : drawer === 'history' ? (
        <div className="chat-drawer">
          <div className="chat-set-title">Previous chats</div>
          {s.history.length ? (
            <>
              {s.history.map((chat) => {
                const asks = chat.turns.filter((t) => t.role === 'user').length;
                const current = chat.id === s.threadId;
                return (
                  <div key={chat.id} className={`chat-hist-row${current ? ' is-on' : ''}`}>
                    <button
                      type="button"
                      className="chat-hist-open"
                      title={chat.title}
                      aria-current={current || undefined}
                      disabled={s.live}
                      onClick={() => {
                        openChat(chat.id);
                        setDrawer(null);
                      }}
                    >
                      <span className="chat-hist-title">{chat.title}</span>
                      <span className="chat-hist-meta">
                        {asks} question{asks === 1 ? '' : 's'} · {ago(chat.updated)}
                        {current ? ' · open' : ''}
                      </span>
                    </button>
                    <button type="button" className="chat-hist-del" onClick={() => deleteChat(chat.id)} aria-label="Delete this chat" title="Delete this chat">
                      ✕
                    </button>
                  </div>
                );
              })}
              <div className="chat-hist-foot">
                <p className="chat-set-note">Kept in this browser only — no account, nothing uploaded. The screen that went with each question is not stored.</p>
                <button
                  type="button"
                  className="btn sm"
                  onClick={() => {
                    if (confirm(`Delete all ${s.history.length} saved chat${s.history.length === 1 ? '' : 's'} from this browser? This cannot be undone.`)) clearHistory();
                  }}
                >
                  Delete all
                </button>
              </div>
            </>
          ) : (
            <p className="chat-set-note">No chats yet. Every conversation is filed here as soon as it is answered, and stays in this browser until you delete it.</p>
          )}
        </div>
      ) : null}

      <div
        className="chat-body"
        data-marks={settings.chatMarks ?? 'auto'}
        ref={body}
        onScroll={(event) => {
          const el = event.currentTarget;
          following.current = el.scrollHeight - el.scrollTop - el.clientHeight < 40;
          // A kept card follows its name; one that was only pointed at goes.
          if (peek) setPeek(peek.pinned ? { ...peek } : null);
        }}
        onPointerOver={(event) => {
          if (event.pointerType !== 'mouse') return;
          const mention = (event.target as HTMLElement).closest<HTMLElement>('.chat-mention');
          if (!mention || peek?.pinned) return;
          clearTimeout(peekTimer.current);
          peekTimer.current = window.setTimeout(
            () => showPeek(Number(mention.dataset.turn), paperKey(mention.dataset.paper ?? ''), mention, false),
            180,
          );
        }}
        onPointerOut={(event) => {
          if (event.pointerType === 'mouse' && (event.target as HTMLElement).closest('.chat-mention')) hidePeekSoon();
        }}
        onClick={(event) => {
          const mention = (event.target as HTMLElement).closest<HTMLElement>('.chat-mention');
          const cardButton = (event.target as HTMLElement).closest<HTMLElement>('.chat-card-find, .chat-card-add');
          if (cardButton?.dataset.paper) {
            const title = cardButton.dataset.paper;
            return cardButton.classList.contains('chat-card-add') ? void addPapers([{ title }]) : findPaper(title);
          }
          if (mention) {
            const key = paperKey(mention.dataset.paper ?? '');
            if (peek?.pinned && peek.key === key) return setPeek(null);
            return showPeek(Number(mention.dataset.turn), key, mention, true);
          }
          const copy = (event.target as HTMLElement).closest('.chat-copy');
          if (!copy) return;
          const code = copy.parentElement?.querySelector('code')?.textContent ?? '';
          void navigator.clipboard?.writeText(code);
          copy.textContent = 'Copied';
          window.setTimeout(() => (copy.textContent = 'Copy'), 1200);
        }}
      >
        {!s.hasKey ? <KeyCard provider={model.provider} /> : null}
        {s.hasKey && !s.turns.length ? (
          <div className="chat-empty">
            <p>
              Just ask — {model.label} reads your screen first. {reading ? 'The paper, the passage in view, what you have selected, your highlights and the rest of the page' : 'Whatever page you are on — its text, buttons and fields —'}{' '}
              go along with the question, and it can tell you where to click, so there is nothing to paste. The ⚙ menu says exactly what, and lets you hold anything back.
            </p>
            <ul>
              {ideas.map((idea) => (
                <li key={idea}>
                  <button type="button" className="link-btn" onClick={() => setInput(idea)}>
                    {idea}
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
        {s.turns.map((turn, index) => (
          <TurnView key={index} index={index} turn={turn} actions={actions} question={s.turns[index - 1]?.role === 'user' ? s.turns[index - 1].content : undefined} sent={s.turns[index - 1]?.role === 'user' ? s.turns[index - 1].images : undefined} />
        ))}
      </div>

      {s.quote ? (
        <div className="chat-quote">
          <span className="chat-quote-text">“{s.quote.length > 220 ? `${s.quote.slice(0, 219)}…` : s.quote}”</span>
          <button type="button" className="win-btn" onClick={() => setQuote('')} aria-label="Remove the quoted passage" title="Remove">
            <CloseIcon size={12} />
          </button>
        </div>
      ) : null}

      {s.shot ? (
        <div className="chat-quote chat-shot">
          <img src={`data:image/jpeg;base64,${s.shot}`} alt="The screenshot that goes with the next question" />
          <span className="chat-quote-text">A screenshot of this tab goes with your next question.</span>
          <button type="button" className="win-btn" onClick={() => setShot('')} aria-label="Remove the screenshot" title="Remove">
            <CloseIcon size={12} />
          </button>
        </div>
      ) : shotError ? (
        <p className="chat-shot-error">{shotError}</p>
      ) : null}

      <QueuedMessages
        items={s.queued}
        running={s.live}
        when="each in turn, once this answer is done"
        onRemove={(index) => void dropQueued(index)}
        onSendNow={() => {
          setHeld(false);
          if (s.live) stop();
        }}
      />

      <form className="chat-compose" onSubmit={submit}>
        {canCapture() ? (
          <button
            type="button"
            className="btn sm chat-shot-btn"
            onClick={() => void takeShot()}
            disabled={!s.hasKey || s.live || shooting || !model.vision}
            aria-label="Attach a screenshot of this tab"
            title={model.vision ? 'Attach a screenshot of this tab — your browser asks first' : `${model.label} reads text only — pick a Gemini or Claude model to send a screenshot`}
          >
            <CameraIcon size={16} />
          </button>
        ) : null}
        <button
          type="button"
          className={`btn sm chat-web-btn${webOn ? ' is-on' : ''}`}
          aria-pressed={webOn}
          disabled={!s.hasKey || s.live || !webReady}
          onClick={() => setWeb(!s.prefs.web)}
          aria-label="Search the web"
          title={
            !webReady
              ? model.provider === 'gemini'
                ? `${model.label} cannot search the web from here — pick a Claude or DeepSeek model`
                : webNote(s.web)
              : webOn
                ? `Web search is on: ${model.label} may search the web and read pages as it answers — click to turn it off`
                : `Let ${model.label} search the web and read pages as it answers — click to turn it on${model.provider === 'anthropic' ? ' (Anthropic bills each search to your key)' : ''}`
          }
        >
          <GlobeIcon size={16} />
        </button>
        <textarea
          ref={inputRef}
          rows={1}
          value={input}
          disabled={!s.hasKey}
          placeholder={s.hasKey ? t(reading ? 'Ask {model} about this paper…' : 'Ask {model}…', { model: model.label }) : provider.viaProxy ? `${provider.name} is not available yet — see above` : `Add a ${provider.company} API key above to start`}
          aria-label={ASSISTANT_NAME}
          title="↵ sends · ⇧↵ makes a new line"
          onChange={(event) => {
            setInput(event.target.value);
            grow();
          }}
          onKeyDown={(event) => {
            // ↵ sends, ⇧↵ makes a new line — the convention every chat box uses.
            if (event.key === 'Enter' && !event.shiftKey && !event.metaKey && !event.ctrlKey && !event.nativeEvent.isComposing) {
              event.preventDefault();
              submit();
            }
          }}
        />
        {s.live ? (
          <button type="button" className="btn sm" onClick={halt}>
            Stop
          </button>
        ) : null}
        <button type="submit" className="btn primary sm" disabled={!s.hasKey || !input.trim()} title={s.live ? 'Asked next, once this answer is done' : 'Send (↵) — ⇧↵ makes a new line'}>
          {s.live ? 'Queue' : 'Send'}
        </button>
      </form>

      {grips.map(({ key, ...grip }) => (
        <div key={key} {...grip} />
      ))}

      <span className="vh" aria-live="polite">
        {said}
      </span>

      {peek && peekIndex >= 0 && peek.anchor.isConnected
        ? createPortal(
            <div
              className="chat-peek"
              role="dialog"
              aria-label={peeked[peekIndex].title}
              style={peekPlace(peek.anchor.getBoundingClientRect())}
              onPointerEnter={() => clearTimeout(peekTimer.current)}
              onPointerLeave={(event) => {
                if (event.pointerType === 'mouse') hidePeekSoon();
              }}
            >
              {peek.pinned ? (
                <button type="button" className="icon-btn chat-peek-close" aria-label="Close" onClick={() => setPeek(null)}>
                  <CloseIcon size={13} />
                </button>
              ) : null}
              <PaperCard paper={peeked[peekIndex]} n={peekIndex + 1} actions={actions} />
            </div>,
            document.body,
          )
        : null}
    </section>
  );
}

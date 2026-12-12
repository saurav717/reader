# Koios — the handbook

The complete reference for Koios (https://koios.dev), the research-paper
reader: every feature, every setting, how it is deployed and how it is
tested, as of November 2026. It grew with the app and is kept in full here;
the repository's README is the short front door, and points into this
document by section. A PDF of this handbook is beside it as
`docs/handbook.pdf`.

---


A reader for research papers. Search arXiv, OpenAlex, Semantic Scholar, Crossref and
Google Scholar from one box — papers or the people who wrote them — see every place a paper can be
read from and open it from whichever one will part with a file, read it as its PDF or
reflowed as text to highlight it, and keep what you collect: the PDFs in your own
Google Drive, the notes and the bibliography in a Git repository.

![the library on the left, the paper in the middle, the highlights pane on the right, and the lookup box over a selection](reader.png)

The window is in three parts. On the left, the library: your collections, and the
papers in them split into what you are **reading now**, what you have **not started**
and what you have **finished**. In the middle, the paper. On the right, a dock
holding **Discover** and **Highlights** — tabs, so the reading column never has a
panel crowding it on both sides.

![Home on Find papers: a large search box with the sources and the collection to save to, suggestions near the paper being read, your collections, and the papers in progress as small cards](home.png)

A visit starts on **Home**, and the **R** at the top of the rail brings you back
to it. Home is a set of views on tabs beside the greeting, on <kbd>1</kbd>–<kbd>6</kbd>,
and the **⋯** at the end of them chooses which one Home opens on, which are
shown, and whether the library and the dock are put away while you are on Home
(they are, by default, and come back as they were when you open a paper):

- **Find papers** — the default. A large search box (<kbd>/</kbd> from anywhere on
  Home) over the indexes you pick, or an arXiv id, and **Save to**: the
  collection the **+** on each result adds it to (collections only: a project
  takes a paper only from the result's own **+ Project** menu, never because
  it was the last thing saved to). Its **▾** picks another
  (<kbd>1</kbd>–<kbd>9</kbd>) or makes a new one; a result can also be dragged onto
  a collection on the right, and each save says so with **Undo**. A paper
  already in the library says where it is instead. Click a result, or press
  <kbd>↵</kbd> on it, and it opens as it does in Discover: the abstract, every
  place it can be read — which of them are files — and Save, Read and Source.
  Above the results, **Sort by** arranges them as the indexes ranked them
  (relevance), most cited first, newest or oldest first, or by title; the
  choice is kept for the next search.
  A name — "ashish vaswani" — also brings the person: their Google Scholar
  profile (or OpenAlex's record of them) sits above the results, with the
  other people it could be as chips, and a link to everything they wrote
  in Discover.
  Before anything is asked it
  suggests papers near the one you are reading, and more by its first author,
  from OpenAlex; underneath, the papers in progress as small cards, each a
  sliver of the page where you stopped. People, more pages and Scholar's
  captcha are one link away, in Discover.
- **Continue reading** — the paper you were last reading at the page you left
  it on: the PDF page, or the paragraphs in Reflow, with the part you had
  scrolled past dimmed and a line where your screen began. **Resume here**, or
  <kbd>↵</kbd>, opens it there.
- **Today** — a short plan made from your library: carry on, pick up what
  stalled, start the next paper, look over the week's highlights.
- **Projects** — each collection with its papers as not started, reading and
  finished. Off by default: Collections shows the same papers and takes new ones.
- **Inbox** — the papers added since your last visit that you have not
  started, to open, mark read or send to Junk.
- **Collections** — each collection a column, with a box at its foot that finds
  a paper and puts it straight in; drag a card to another column to move it.

**G** goes between Home and the paper you are reading, both ways. On Home the
paper it goes back to is named in a **Back to reading** button beside the
greeting, and under R on the rail; the book under R stays while you read, as
where you are, and in the paper the top bar has **Home**.

While you read, **R** opens your **desk**: the papers in progress side by side,
each at the page and line you left it. <kbd>1</kbd>–<kbd>4</kbd> goes to one there,
<kbd>R</kbd> or <kbd>Esc</kbd> back, <kbd>G</kbd> to Home. Where you stopped is kept
in this browser only, for the last few papers; a reload of the tab stays on
whatever you had open.

Right-click a selection in a paper and a card opens beside it, never over it, with
three tabs: what the word
**means**, where the idea **comes from** — a background paragraph, the earliest
papers to use the phrase, the most cited ones since, and links out — and a
**comment** that highlights the passage as you type it, the way Acrobat does.

Rest the pointer on an author's name, the journal or conference, or a citation
and a card says who they are — their Google Scholar profile, institution,
counts and best-known papers — where the paper was published, and when and
where the conference met, or what was cited — see [Who wrote it, and what it cites](#who-wrote-it-and-what-it-cites).

Press **⌘\\** and a chat window floats over the paper — see
[Ask AI](#ask-ai). Press **E** and the model explains the whole paper, with
figures, runnable code and what has changed since — see [Explain](#explain).
Both run on Gemini, on the site's own key, or on Claude on a key of your own,
whichever you pick — see
[Choosing a model](#choosing-a-model-claude-deepseek-or-gemini).
Press **P** for the [Playground](#playground), a page for code of your own:
a notebook or a project, on your Colab, on this PC, or with the files on this
PC and the GPU somewhere else. Press **L** for [Learn](#learn), a topic
of your own — not a paper — mapped as pages written one at a time as you
reach them, pictures first, and every topic you have learned so far,
searchable. Every page has [its own address](#addresses).

New here? A **guided tour** opens the first time a visit reaches Home: a ring
round one part of the window at a time, the rest shaded, and a card beside it
saying what that part does — the rail, Home's views, Find papers, the palette,
then a paper: its top bar, the highlights, Ask AI, Explain, zen, and the way
back. A few steps ask for the key itself — <kbd>2</kbd>, <kbd>⌘K</kbd>,
<kbd>H</kbd>, <kbd>⌘\\</kbd>, <kbd>Z</kbd>, <kbd>G</kbd> — and the tour watches
for what it opens, says *there it is*, and moves on. <kbd>Esc</kbd> or **Skip
tour** leaves it at any step; **Settings → Guided tour**, or <kbd>⌘K</kbd> and
*Take the tour*, bring it back.

![the tour on the highlights step: the ring round the Notes pane, which H has just opened, and the card saying so](tour.png)

The tour's last card offers a **showcase** — *Show me, with a paper* — and so
do Settings and the palette. A pointer of the app's own finds *Attention Is
All You Need*, saves and opens it, turns it from PDF to Reflow to book, asks
Ask AI where scaled dot-product attention is defined and clicks the passage
the answer points at, presses <kbd>E</kbd> and has the paper explained,
plans its implementation, writes a notebook and runs it on a Colab T4 with
the machine's load beside the cells, then goes between the paper and its
pages on <kbd>E</kbd>. The paper is saved for real; the model's and Colab's
part is a replay from `src/showcase/`, so it costs nothing and needs no key
— the card says so on those scenes. <kbd>→</kbd> skips a scene,
<kbd>Esc</kbd> leaves.

![the showcase on the Colab scene: the notebook the model wrote, its cells run on a T4, the machine's load in the bar](showcase-colab.png)

## Running it

```bash
npm install
npm run dev          # http://localhost:5173
```

`npm install` pulls a Chromium for the browser tests. To skip it —
`PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install` — which is enough for
everything except `scripts/smoke.mjs`, `scripts/versions-drive.mjs` and
`scripts/scholar-flow.mjs`.

For a production build:

```bash
npm run build
npm start            # http://localhost:8080
```

`npm start` runs a small Express server that serves the build **and** the `/api`
routes. Those routes are not optional: arXiv sends no CORS headers, so the browser
cannot fetch its search API, HTML renderings or PDFs directly — and neither do the
publishers and repositories that hold everything else. Everything else — OpenAlex,
Semantic Scholar, Crossref, Unpaywall, GitHub and Google — sends CORS headers and is
called straight from the page.

Out of the box the server listens on `127.0.0.1` only, and every route is open to
whoever is sitting at the machine. Some of those routes are personal — the
institutional sign-in, the browser inside the reader, a PDF fetched with your
sign-in, Scholar through a SerpApi key — so a proxy that other machines can reach
needs a password. Set `READER_TOKEN` to any long random string, and paste the same
string into **Settings → Paper proxy** in the app; the app sends it with every
request, and those routes answer 401 without it. `READER_HOST=0.0.0.0` widens where
the server listens, and is refused unless `READER_TOKEN` is set. Plain PDF fetches,
arXiv and `/health` stay open either way, and `/health` says `"auth": true` when a
token is wanted. The costly routes are also rate-limited per address (the token
exempts you); set `TRUST_PROXY=1` when the server sits behind a reverse proxy so
the address it limits is the client's, from `X-Forwarded-For`, not the reverse
proxy's own. On Vercel there is no loopback to hide behind, so `READER_TOKEN` is
required there for those routes.

## Searching

One box searches every selected source at once and merges the answers
into one list. Sources are merged rather than concatenated: two records of the same
paper — matched on DOI, then arXiv id, then a normalised title — become one entry
that takes the best field from each, so the abstract can come from one index and the
open-access PDF from another. The order is [reciprocal rank
fusion](https://dl.acm.org/doi/10.1145/1571941.1572114): each source votes with
`1/(60 + rank)`, so a paper two indexes both rank highly beats one that only a single
index ranked first, without their scores having to mean the same thing.

Quote a phrase to match it exactly. A query that *is* an arXiv id jumps straight to
that paper; one that merely contains a number does not.

A query that could be a person's name — a few words, no digits, no quotes, none
of them a word a topic is made of — also asks OpenAlex's, Semantic Scholar's and
Scholar's author records who that is, and when someone comes back the panel is laid
out the way Google Scholar lays out a person: their **profile at the top** —
affiliation, paper count, citations, h-index, ORCID, interests — and **everything
they wrote beneath it, newest first**, or most cited first at the flick of a
switch. The order is asked of the source, so the pages follow on from one another,
and applied again to what comes back, since Semantic Scholar lists a person's
papers in an order of its own. A record whose name does not fit the query is left
out, so a topic that merely looks like a name — *graph neural networks* — finds
nobody and its paper results stand on their own; `author:` in front of a query
settles it the other way.

None of the indexes disambiguates people perfectly, so the other records the name
could mean sit under the profile as chips, and "search every paper with that name
on it" falls back to matching the name across every source's author field instead
of on an identifier. A name no index keeps a record for — which is most people who
are not prolific authors — shows the paper results with that fallback and the
person's Google Scholar page offered alongside.

| Source | Needs the proxy | Papers | Authors | On by default |
| --- | --- | --- | --- | --- |
| arXiv | yes | yes | by name | no |
| OpenAlex | no | yes | yes | only without a proxy |
| Semantic Scholar | no | yes | yes | no |
| Crossref | no | yes | by name | only without a proxy |
| Google Scholar | yes | yes | yes | **yes**, with a proxy — see below |

Scholar is what a fresh search asks, on its own, whenever there is a proxy to
ask it through. The other four are chips on the panel: press one and it joins
the search, press Scholar's and it leaves. Without a proxy Scholar is out of
reach, and the search falls back to OpenAlex and Crossref.

### Books, and a PDF by its link

The paper indexes know papers. A book, a library's scan, a report someone
uploaded or a PDF on a course page is in none of them, so the **Books & PDFs**
chip in Discover asks the places that keep them and will hand the file over:
[Open Library](https://openlibrary.org/developers/api), which catalogues books and
knows which ones the Internet Archive has a free scan of; [Google
Books](https://developers.google.com/books/docs/v1/using), whose PDF comes with a
book Google lets anyone download, and whose other books come as their page — to
read in the browser pane — marked *read in Google's viewer only* or *preview
only*; and the [Internet
Archive](https://archive.org/advancedsearch.php) itself, searched for texts with a
PDF among their files. All three answer a browser directly, so the chip works
without a proxy. A book with a free scan comes with its PDF; one that is only lent out comes
with its page, and a file can be dropped onto it by hand. An Archive item's copies
are the PDFs its metadata lists — the text-bearing one first — and the paper
indexes are not asked about it, since asking them by a book's title only finds some
other work of the same name.

Paste the link to any PDF into the search box instead of words and it becomes a
result of its own: its title read from the file name, the link as its PDF, added,
opened and saved to Drive like any other paper. An arXiv or Google Books link is
looked up by its id, which brings the title and authors with it — and, for a book
Google lets anyone download, its PDF; a link that is not a file is kept as a page
to open.

**Google Books in the browser pane.** Google Books' page never holds the file: its
viewer draws the pages as pictures, and its *Download PDF* link carries a signature
only Google's own answer knows, written `http://`. So on a Google Books page — any
of `books.google.*/books?id=…`, `google.com/books/edition/…/<id>`, or Play Books'
store page — *Fetch the PDF from this page* asks the Books API for the volume's
download link, then walks the classic book page, where the signed link is, with the
browser's cookies. Only a book Google lets anyone download (public domain, or free)
has a PDF to fetch: a preview is pictures of some of the pages, and a bought ebook
is Adobe's DRM (`.acsm`), and a book Google lets you read in its viewer still has
no file behind it — the viewer only ever sends the page you are on. For those the
pane says which it is, and points at the paper's other copies and *Books & PDFs*,
where Open Library or the Internet Archive often has a free scan. That answer is
asked of Google from your own browser, not the proxy's: what Google shows and lets
you download depends on the country you are in, and the proxy's browser is in
another.

**Add papers**, at the top of a collection, puts the cursor in Discover's search
box — opening the panel if it is shut — and Discover's **Add to** follows the
collection on screen, so what you add from there lands in it.

### Every copy of a paper, not just the first link

Open a result and it lists **everywhere the paper can be read** — the publisher's
copy, the arXiv preprint, each institutional repository deposit, PubMed Central —
with what each one is and whether it is a file or a page you would have to click
through. This is the same list Google Scholar shows as "All 14 versions", built
from [Unpaywall](https://unpaywall.org/), OpenAlex's full `locations` array,
Semantic Scholar and Crossref — and, when the paper came from Scholar, from
Scholar's own versions page, which is the longest of the lot. They are folded
together on the URL, so one copy that five sources all report appears once.

It matters because a single link is a coin toss. A DOI resolves to a login wall, a
repository link has rotted, a URL ending in `.pdf` turns out to be a landing page —
and none of that is knowable until it is asked. So the reader **tries each copy in
turn**, best first, and takes the first one that returns actual PDF bytes. The proxy
is what makes that answerable rather than a guess: it refuses anything that is not a
PDF, so a landing page counts as a failure and the next copy gets a turn. The order
is files before pages, and preprint servers before repositories before publishers,
which is the order in which they answer an anonymous request without a paywall, a
cookie banner or a captcha in the way.

The line under the title in the reader then says which copy you are looking at.

### Reading a different copy

The first copy to hand over a PDF is not always the paper. A conference's link
is often the **poster** that was shown there, a repository deposit can be the
talk's **slides**, and a workshop copy may be a two-page abstract. They are all
PDFs, so the proxy passes them. What gives them away is their shape: a poster
is one or two enormous pages, slides are landscape, an abstract is a page or
two. So each file a copy hands over is measured with pdf.js before it is
shown (`src/lib/pdfShape.ts`). A file that looks like a poster, slides or an
abstract is held back while the other copies are asked. It is shown only when
none of them has anything better, and then the reader says why it may not be
the paper. Adding a paper from the search pane makes the same check, so the
poster is not the file that goes to Drive.

The bar under the progress line says which copy is on screen — **Reading the
copy at Caltech Repository ▾** — and opens the list of every copy. Each one
says what it answered when it was asked (*looks like a poster — one page of
48×36 in*, *refused: …*), so a copy is never picked blind. Pick one and it is
fetched on its own. The file on screen stays until the new one arrives, and
stays for good if the new copy will not hand its file over. A refusal says
why and offers the way round. A copy behind a sign-in can be opened in the
browser in the pane. A copy behind Cloudflare's check for a person is linked,
so you can open it in a tab of your own (your browser passes the check), then
drop the file on the bar.

The copy you pick is remembered for that paper. The next open asks that copy
first, and alone, so a quicker copy cannot answer in its place, and it is
never second-guessed for its shape. The file replaces the one in Drive
in place, keeping its id and link, so the next open reads the copy you
picked from any browser, not the one saved first. Any other PDF left in the
paper's folder — an earlier copy saved twice — goes to Drive's trash, so the
folder holds the copy you picked and nothing beside it. If the file on record
was deleted in Drive by hand, the pick is uploaded afresh; if it was put in
the trash, it comes back out with the new copy in it. A file you hand over
yourself, from the reader or from Discover, replaces the one in Drive the same
way. **Forget my pick** goes back to the ranked order.

### Google Scholar

Scholar publishes no API, so `server/scholar.js` asks for the same pages a person
would open — the search results, a profile, an "all versions" cluster — and parses
the HTML. It is a real source, with a chip of its own, and it answers three things
nothing else does:

- **Papers no index has a record of.** Theses, technical reports, workshop papers, a
  copy on somebody's own page. This is why a search for a person who is not a
  prolific author finds anything at all.
- **People, by their own profile.** Scholar's profile search gives the affiliation,
  the verified email domain — the one thing that reliably tells two people of the
  same name apart — and a curated list of what they have written. The list itself
  names no files, so opening one of its papers asks for the entry's own page, which
  is where Scholar shows the copy it found — "[PDF] from bu.edu", the one on the
  person's own university's site that no index has a record of — and the cluster
  the paper belongs to, from which every other copy follows. Scholar refuses its
  profile pages more readily than a search, so when that page is refused the paper
  is looked up by its exact title instead, which finds the same record the Papers
  tab shows, file and cluster included.
- **Every version of a paper.** "All 84 versions" is the longest list of copies
  anywhere, and it feeds straight into the versions list above.

**It will often refuse.** Scholar blocks servers far more readily than people, and
the proxy is a server. When it answers with a captcha the panel says so, in those
words, and the other four sources carry on — a refusal is never shown as "no
results". It is on by default anyway, because what it finds is what nothing else
does; the panel says what a refusal means the moment one happens, and the other
sources are one press away.

**When it does, you can be shown the captcha.** A captcha is Scholar asking for a
person, and the panel offers to supply one: press *Show me the captcha* and the
proxy opens the refused page in a real browser window on its own machine, captcha
and all. Solve it there. The moment Scholar accepts the answer it shows the results
in that window; the proxy notices, closes the window, and the search runs again —
this time through that browser, which now carries the cookie the solve earned. The
proxy keeps asking Scholar through that browser from then on, so one solve lasts
(its profile is `~/.reader/scholar-profile`; delete it to go back to plain
requests). The window has to be the proxy's rather than a tab of your own: a
captcha solved in your browser would satisfy Google about your browser, and it is
the proxy Google is asking about. So this needs a proxy with a screen — `npm start`
on your own machine, pointed at from Settings → Paper proxy — and the Cloudflare
Worker says so instead of offering.

Two things make it work more often. `SCHOLAR_BROWSER=1 npm start` drives a real
Chromium for every request instead of sending a plain one, which Google's
fingerprinting minds much less. And running the proxy somewhere that is not a
datacentre — a laptop, a home server — matters more than anything else. From
Cloudflare Workers, expect captchas.

The proxy is polite whatever the mode: one Scholar request at a time, at least a
second and a half apart, with a five-minute cache, so typing in the search box does
not spend the whole budget on the first word. Its terms of service do not permit
automated access; this is here for one person's own reading, not for pointing a
crowd at.

Every result also carries a plain link to its Scholar page, and every person to
their profile, which works whether or not the source is turned on.

#### Through SerpApi instead

[SerpApi](https://serpapi.com) fetches Scholar's pages on its own machines and
answers with JSON, so a proxy that goes through it is never the one Scholar shows
a captcha to. It is the way Scholar works from anywhere that looks like a server,
the Cloudflare Worker above all. It costs money past a free allowance — one
SerpApi search per Scholar page asked for: a search, a profile's works, one of
those works opened, a paper's versions — and it needs a key, so it is opt-in:

```bash
SERPAPI_KEY=… npm start                        # the Node proxy
npx --yes wrangler@4 secret put SERPAPI_KEY    # the Worker, then redeploy it
```

With the key set every Scholar route goes through SerpApi (`server/serpapi.js`),
mapped onto the same shapes as the direct parsing, so nothing downstream knows
which was asked; `/health` says `"scholar": "serpapi"`. Without it the proxy asks
Scholar directly as above. The key never leaves the proxy: not into the page,
which anyone can read, and not into an answer. A refusal from SerpApi — a bad key,
a spent allowance — is reported as SerpApi's, not as a captcha, so the panel does
not offer a window for it. The five-minute cache applies either way, so typing in
the search box does not spend the allowance on the first word twice.

People cost more. SerpApi has discontinued its profile search, so a person is
found the way Scholar's bylines allow: a search for papers by the name, from
which every author with a profile is collected, and then — for the first three
— their profile, for the full name, the affiliation and the verified email. Up
to four searches, then; the profiles are cached, so opening one of those people
afterwards costs nothing more.

`SERPAPI_KEY=… node scripts/scholar-live.mjs` asks SerpApi for real, from any
machine, and prints what came back; it is the check to run once, since the field
names are SerpApi's and not a contract — `scripts/serpapi.test.mjs` pins the
mapping to saved answers in their documented shape.

#### Through Serply instead

[Serply](https://serply.io) is the cheaper way to the same thing, with a free
allowance of 2,500 credits a month. Scholar answers two of its endpoints, and
between them they stand in for every Scholar page the proxy asks for
(`server/serply.js`):

| Scholar page | Through Serply |
|---|---|
| a search | its Scholar endpoint (`/v1/scholar`), the results page as JSON: file, byline, authors' profile ids, citations, cluster |
| a paper's versions | the same endpoint, asked for the paper's title with its cluster beside it — the one way Serply opens a cluster, so the app sends the title along |
| people | its Google endpoint (`/v1/search`) for Scholar's profile pages of the name — full name, affiliation, citations, interests, as Google shows them — then anyone else in the bylines of a search for their papers |
| a profile's works | a Scholar search for the person's papers, kept to those whose byline links this very profile, newest or most cited first; each with its file and cluster, which a profile's own list never had |
| a person | who they are from Google's profile page, and their most cited works as above |
| an entry opened | refused: there is only an id to go on. The app finds the paper by its title instead, as it does whenever that page is refused |

What is not rebuilt: Scholar's two-line snippet under each result, which Serply's
answer does not carry. The h-index and i10-index are printed on the profile page
alone, which Scholar refuses Serply (its page fetch gets the 403 "Sorry…" page), so
for a person they are counted the way the page counts them, from Scholar's own
count for each of their papers — up to sixty, three credits — and the hover card
says how many papers that was, since for a long career it is a floor. The total
citations are the profile's own where Google shows them, the sum otherwise. When
Google's first snippet of the profile leaves out where they are, its other
snippet is asked for too (one more credit). A profile's list holds what
Scholar's search finds by the person's name, which for a long career can be less
than the profile itself. A profile's page costs up to two credits, a person up
to three, people two; the app sends the person's name along, which saves one.

```bash
SERPLY_KEY=… npm start                         # the Node proxy
npx --yes wrangler@4 secret put SERPLY_KEY     # the Worker, then redeploy it
```

`/health` then says `"scholar": "serply"`. A refusal is reported as Serply's, not
as a captcha to open in a window here. The key never leaves the proxy; it goes
only in the header of the request to Serply. Answers are cached for five minutes.

**Both keys.** Set both and each ask goes to one first and to the other when it
refuses (`server/scholarServices.js`); `/health` names them in that order.
`SCHOLAR_FIRST` in `wrangler.toml` (an environment variable for `npm start`)
says which: `serpapi`, the default, asks SerpApi first for everything — a
profile exactly, every work, the citations, the h-index — and Serply only when
SerpApi refuses; `serply` asks Serply first for a search, people and versions,
which it answers as fully and more cheaply, and keeps SerpApi first for a
profile, a person and an entry opened. A service whose allowance is spent, or
whose key is wrong, is asked last for the next ten minutes, so an account out
of credits does not stand in front of every ask; it is still asked when the
other refuses too.

**Where a person is now, when Serply stands in.** SerpApi reads a person's
affiliation off their profile page. Serply cannot open that page, only Google's
search result for it, whose line is as often the profile's list of works as its
top — and a rule that took its first piece once showed a paper's title as where
someone is now. So the rule now keeps an affiliation only where the snippet is
plainly the profile's header (`Affiliation - Cited by N - …`, or the name then
the affiliation) and never one of the person's own titles; anything else is left
out, and the hover card falls back to OpenAlex. With `DEEPSEEK_KEY` on the proxy
too (the same secret the usage page reads the balance with), DeepSeek reads the
snippets Serply already fetched and says where the person is
(`server/profileReader.js`): one request per person, or for the first three of
people, thinking off, JSON back. DeepSeek does not browse — it is handed the
snippet and the person's work titles — and its answer is kept only where the
snippet bears it out: an affiliation or interest that is not in the snippet, or
is one of their titles, is dropped. It takes about 500–800 tokens in and 50–150
out, a few hundredths of a cent, and is tallied on the usage page as a
`deepseek-flash-fast` answer. A person stays SerpApi's first whatever
`SCHOLAR_FIRST` says; Serply and DeepSeek are the stand-in once its credits are
spent.

**Who did what, read by DeepSeek.** A paper's statement of each author's part —
the footnote on the byline of "Attention Is All You Need", an "Author
Contributions" section — names them as it pleases: "Jakob proposed…", "A.V. and
N.S. designed…", "the first two authors". Reflow puts a sentence to an author
itself where it names them in full, or by a first name or surname nobody else on
the byline has; with `DEEPSEEK_KEY` on the proxy, the author card also asks
`/api/contributions` (`server/contributionReader.js`), which hands DeepSeek the
authors in the byline's order and the statement as printed, and asks for each
author's part in the statement's own words. Only words that are in the statement
are kept — what it says someone did that the paper does not is dropped — so the
card shows the paper's words either way, with *picked out for them by DeepSeek*
on the ones it chose. One request a paper, remembered while the page is open;
some 800 tokens in and 300 out, thinking off, tallied like the profile reader's.
Without the key the route answers `{ configured: false }` and the card keeps
Reflow's own reading.

`SERPLY_KEY=… node scripts/scholar-live.mjs --raw` asks Serply for real, shows
its raw answers, and says whether each was read — the check to run once with a
new key; `scripts/serply.test.mjs` pins the mapping to saved answers
(`scripts/fixtures/serply-*.json`).

### Getting a paper from a terminal

`npm run fetch` is the same resolution and download, run from Node rather than
from a page. It is an npm script, so it has to be run **from a clone of this
repository** — `npm run` looks for `package.json` in the directory you are in,
and says `ENOENT … package.json` if it is not there:

```bash
git clone https://github.com/saurav717/reader.git
cd reader
PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1 npm install    # see below
npm run fetch -- "attention is all you need" --email you@example.org
```

Everything after `--` goes to the script; without it, npm keeps the flags for
itself.

`PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD=1` is worth the typing: Playwright is a
devDependency for the browser tests, and installing it otherwise downloads a few
hundred megabytes of Chromium that the fetcher never touches. Drop the variable
when you want to run `scripts/smoke.mjs` and the rest.

```bash
npm run fetch -- 1706.03762 --email you@example.org
npm run fetch -- --doi 10.5555/3295222.3295349 --list
```

It searches, lists every copy it found, tries them in order, and writes the first
one that hands over a PDF — named exactly as the app names it in Drive.

It is worth having for one reason beyond convenience: **it isolates the failure**.
The app needs a proxy because a browser tab may not fetch a cross-origin PDF — that
is the browser's rule, not the network's, and Node has no such rule. So if
`npm run fetch` gets the paper and the app does not, the paper is fine and the proxy
is the problem. If `npm run fetch` cannot get it either, no proxy was ever going to.

With Google Drive for desktop, `--out` is all that "save it to Drive" needs, since
the folder *is* Drive:

```bash
npm run fetch -- "attention is all you need" --out ~/"Google Drive/My Drive/Papers_collection"
```

Without it, add the paper in the app: uploading needs a Google token, the app
has one in the browser, and nothing here holds a refresh token on disk.

### Adding a paper is saving it to Drive and opening it

**Add to collection** on a search result does the whole chain in one press: put the
paper in the collection, find every copy, download from whichever one answers, put
the file in `My Drive/Papers_collection/<paper>/`, and open the paper on **the copy
that was just saved** — read back out of Drive, which the browser can do directly.
The button reports each step as it goes — *Finding a copy…*, *Downloading…*,
*Saving to Drive from arXiv…* — and the reader opens when the file is in Drive.

Every step after the first is best effort, and the result says what did not
happen. A paper none of the indexes has a free copy of is still added and still
opened — on its abstract, with the copies to try by hand — and a line under the
result says the file is not in Drive and which copies were tried. Drive refusing
the upload (the Drive API not enabled on the Cloud project, say) is reported the
same way, with Google's own reason. A paper that went up without its PDF says so
too. None of that is left to the sync log behind Settings, because the result is
where you are looking at the time.

**Read** beside it is the same add without the wait: the paper opens at once and
Drive catches up in the background.

Saving needs Drive connected and a proxy configured. Without either the button
still adds and opens the paper, and a line under the result says the file will
not reach Drive, which half is missing and where to fix it — because that is
exactly where the question gets asked. A result lists every place the paper can
be read and those links open on a click, which makes the file look like something
the page already has. It is not: opening a link is a *navigation*, which the
browser allows across origins, while reading the same URL from script is a
*fetch*, which it refuses. Until something fetches the bytes on the page's behalf
there is nothing to upload, and that something is the proxy. Drive
cannot stand in for it — its API takes bytes, not a URL to go and collect.

## Putting it online

The app needs a server for the `/api` routes, so a pure static host will not do.
Two paths that work as-is:

**Vercel** — `api/[...path].js` and `vercel.json` are committed, so it deploys
unchanged:

```bash
npx vercel            # first run links the project and gives you a preview URL
npx vercel --prod
```

**Any Node host** (Render, Railway, Fly, a VPS) — build command `npm run build`,
start command `npm start`, and it listens on `$PORT`.

**A static host** (GitHub Pages, S3, Netlify without functions) — possible, with a
caveat. `npm run build:pages` produces `dist-pages/` for a `/reader/` sub-path:

```bash
npm run build:pages                                      # this site's Worker compiled in
VITE_API_BASE=https://…workers.dev npm run build:pages   # or another proxy
VITE_API_BASE=none npm run build:pages                   # or no proxy at all
```

`build:pages` compiles in the Worker the deployed site uses
(`api.koios.dev`, the custom domain of `reader-arxiv-proxy`), so a build for
koios.dev keeps its PDFs, its sign-in check and the owner's
usage dashboard without anything to remember.

Without a proxy the app still runs, and says so in the UI: search falls back to
OpenAlex, Crossref and Semantic Scholar (all of which send CORS headers, and all
of which index arXiv), the reader shows abstracts, PDFs become links out rather
than something you can read or save here, and Drive saves metadata without the
PDF. Highlighting, collections, notes and export are unaffected.

To get arXiv and the PDFs back on a static host, put the proxy on Cloudflare's
free tier — `worker/index.js` is the same routes in Workers form:

```bash
# your site's origin goes in ALLOWED_ORIGINS at the top of worker/index.js;
# it ships with https://koios.dev and the two localhost ports.
npm run check:worker    # bundles it without deploying: ~24 KiB, no bindings
npm run deploy:worker   # asks you to log in the first time, then prints the URL
```

The URL it prints is `https://reader-arxiv-proxy.<your-subdomain>.workers.dev`
— `name` in `wrangler.toml` is the first half of it. Check it before depending
on it:

```bash
curl -H 'Origin: https://koios.dev' https://<that>/health
# {"ok":true}, and Access-Control-Allow-Origin echoing that same origin
```

A wide-open proxy is one anyone can point at arXiv on your account's quota, so
`ALLOWED_ORIGINS` is not optional — a site that is not on the list fails CORS,
and from the page that looks exactly like the Worker being down. An origin is a
scheme and a host: `https://koios.dev`, never a path under it.

`ALLOWED_ORIGINS` keeps other *sites* out; it does not keep other *people*
out, since anything but a browser sends whichever Origin header it likes, and
the Worker's address is in this site's JavaScript for anyone to read. So the
routes that could cost you something — driving the browser inside the reader,
keeping and using a sign-in, fetching a file through Browserless, asking
Scholar on your SerpApi account — take a token as well, and are off until one
is set:

```bash
openssl rand -base64 32 | npx --yes wrangler@4 secret put READER_TOKEN   # then npm run deploy:worker
```

**Nobody has to paste it.** Anyone who signs in with Google in the reader gets
a pass instead (`server/passes.js`): the app sends the Worker that person's Google
access token once, to `POST /auth/google`; the Worker asks Google whose it is and
that it was made for this app (`GOOGLE_CLIENT_ID` in `wrangler.toml`), and answers
with a pass — the email and an expiry, signed with `READER_TOKEN` — which the app
keeps where a pasted token would go and fills in by itself. It lasts thirty days
and is renewed on the next sign-in in its last week, so Google's one-hour tokens
never show. Signing out drops it. The Google token goes to the proxy compiled
into the site, or one on this machine, and never to an address typed into
Settings. So a labmate opens the site, signs in with Google, and everything
works, on your accounts:

- **Anyone signed in** may use it, unless you name who: `READER_EMAILS` (a
  secret) takes addresses and `@domain`s, comma-separated — `npx --yes
  wrangler@4 secret put READER_EMAILS`, e.g. `me@gmail.com, @iith.ac.in`. It is
  checked whenever a pass is used, so taking someone off ends their pass.
- **One person** may ask Scholar at most thirty times a minute (`PERSON_LIMIT`
  in `wrangler.toml`) — far past searching by hand, and a stop on a script.
- **Changing `READER_TOKEN`** ends every pass at once. The token itself still
  works as before, unlimited, for you and the scripts; paste it into
  **Settings → Paper proxy → token** where you would rather not sign in.

It goes to the Worker as a header and nowhere else.

**The site is behind a Google sign-in, and bots are kept out of it.** The
site's build (`npm run build:pages`, which sets `VITE_REQUIRE_SIGN_IN=true`)
has no **Not now**: the opening screen stays until someone signs in with
Google, and Google is the only way in. A local or dev build (`npm run dev`,
`npm run build`) is not gated and can still be used signed out; set
`VITE_REQUIRE_SIGN_IN=true` on it to gate it too, or `false` on `build:pages`
to publish without the gate. The gate in the page is a courtesy; what stops
a bot is at the Worker, where the sign-in is swapped for a pass:

- **Five sign-ins a minute per IP address** (`LOGIN_LIMIT` in `wrangler.toml`).
  The sixth gets a 429 with `Retry-After: 60` before Google is asked anything,
  and the app goes back to the sign-in screen and says to wait a minute.
- **A captcha, if you want one** — Cloudflare Turnstile, free. In the
  Cloudflare dashboard, **Turnstile → Add widget**, with the hostnames
  `koios.dev` and `localhost`, mode *Managed*. Put its **site key** in
  `wrangler.toml` as `TURNSTILE_SITE_KEY` (public; `/health` hands it to the
  app) and its **secret key** in a secret, then deploy:

  ```bash
  npx --yes wrangler@4 secret put TURNSTILE_SECRET
  npm run deploy:worker
  ```

  With both set, the sign-in screen draws Turnstile's box and the Google
  button waits until it is ticked; the Worker checks the answer with
  Turnstile, from the address that solved it, and gives no pass without one.
  Renewing a pass that is still good needs no captcha, since that happens
  quietly. With either unset there is no captcha, and the rate limit is the
  only brake. The site needs no rebuild to turn it on or off.

**Who is using it, and how much.** The Worker keeps a tally per person per day,
for ninety days, in a small Durable Object (`worker/usage.js`, the `USAGE`
binding): sign-ins, Scholar asks, the requests Serply and SerpApi were charged
for (answers from the cache cost nothing), the browser opened, and files fetched
with a pass. Someone signed in is tallied under their Google email; READER_TOKEN
itself as `owner`; nobody signed out is tallied, since they use nothing that
costs. The owner reads it back — in the reader itself, from the chart button on the
left rail, which only an owner sees — once the Worker knows your Google email
(one secret, no token to keep):

```bash
npx --yes wrangler@4 secret put READER_OWNERS   # your Google email(s), comma-separated
```

Signed in as one of them, the Worker knows you by that email alone: the page
sends your Google sign-in with the Usage requests, the Worker asks Google whose
it is (for this app's client ID), and an email `READER_OWNERS` names is the
owner, with no pass or captcha first (`ownerAuthorized` in `worker/index.js`).
You see everyone who has signed in, their totals and
each day's — asked again every thirty seconds while the page is open and the
tab in view, never while it is hidden, and at once with **Refresh** — and the
per-person limit does not apply to you; nobody else sees it. Under the table,
**Web searches** charts what Ask AI's Web button searched through the proxy,
per day, and — with `TAVILY_KEY` set — what Tavily itself says the key has
spent this billing cycle against the plan's free thousand, as a meter, so you
can see the month running out before a search fails; and, with pay as you go
turned on at Tavily, what has been bought past them this cycle and what that
cost, at $0.008 a credit, against the cap set there — with a second chart of
Tavily's own count day by day, free and paid apart (`worker/tavilyUsage.js`;
the Worker asks Tavily when the page does, at most every couple of minutes,
and once an hour on its own; the rate is `TAVILY_PAYGO_USD` in
`src/components/WebUsage.tsx`). Then the AI credits. READER_TOKEN reads the
tally too, from a terminal:

```bash
READER_TOKEN=… npm run usage                  # the last 30 days, as a table
READER_TOKEN=… npm run usage -- --days 7
READER_TOKEN=… npm run usage -- --json
``` arXiv, open-access PDFs and Scholar asked directly need no token, so a
visitor without one still gets a working reader. The browser session and the
cookies of a sign-in are kept per browser (an id the site makes up and sends
along), never in one jar for everyone, and a jar unused for thirty days is
dropped. Without the token, `/pdf` is also rate-limited per address (the
`[[ratelimits]]` binding in `wrangler.toml`, sixty a minute).

Then tell the app about it. Either rebuild with `VITE_API_BASE` set to the
Worker's URL, or — and this is the point of it being a setting — paste that URL
into **Settings → Paper proxy** and press **Test it**. The address is kept in
this browser beside the client ID, takes effect immediately, and arXiv appears
in the source list without a reload. A site published once can be pointed at a
proxy, or moved to another one, without being rebuilt or redeployed.

`VITE_API_BASE` remains the default for the build; the setting only overrides
it. A proxy address has to be same-origin or `https` (or `http://localhost`),
since an `https` page cannot call an `http` one.

Whichever you pick, add the resulting origin to **Authorised JavaScript origins**
on your OAuth client before Google sign-in will work there.

## Connecting Google

Sign-in and Drive are two separate consents, and both are optional — without them
the app still works, with your library in this browser only.

There is no backend here, and that shapes everything below: the app talks to
Google from the page itself, with an OAuth client **you** own. Nothing you sign
into is visible to anyone hosting the site.

### 1. A Google Cloud project with the Drive API on

In the [Google Cloud Console](https://console.cloud.google.com/), create a
project (or pick one you already have), then **APIs & Services → Library →
Google Drive API → Enable**. Without this the sign-in works and every Drive call
comes back 403. The [Calendar](#calendar) page reads Google Calendar the same
way, so enable **Google Calendar API** there too, or that page's connect comes
back 403 and says so. Reading a calendar is a *sensitive* scope in Google's
terms (`drive.file` is not), so until the consent screen has been through
Google's verification, connecting the calendar first shows **Google hasn't
verified this app**: **Advanced → Go to Reader** lets you through, for up to a
hundred accounts. To take the screen away for everyone, submit the app for
verification under **APIs & Services → OAuth consent screen**: Google asks for
a homepage and a privacy policy on your own domain (the site serves one at
`/privacy/`, and terms at `/terms/`, from `public/`; the opening screen, Settings → Google
and the Calendar page's connect card link to them) and why the scope is
needed (shown to the person signed in, and written only when they add, change
or answer a meeting themselves; nothing kept on a server),
and answers in days to a couple of weeks. Testing mode is not the way round
it: it would block everyone not on its list from the Drive sign-in too.

### 2. An OAuth client ID

**APIs & Services → Credentials → Create credentials → OAuth client ID → Web
application.**

You will be asked to configure the **OAuth consent screen** first if you have
not before: **External** user type, an app name, your own address for the
support and developer contact fields. Leave it in **Testing** and add every
Google account you will sign in with under **Test users** (newer consoles put
this under **Google Auth Platform → Audience**) — an app in testing can only be
used by the accounts listed there, which for a personal reading tool is exactly
right.

Miss that step and sign-in stops at Google's own page, before the app sees
anything:

> **Access blocked: <app> has not completed the Google verification process.**
> The app is currently being tested and can only be accessed by
> developer-approved testers. Error 403: `access_denied`

The fix is to add *that* account — the one named at the bottom of the block
page, which is not always the one you meant to use — to **Test users**, and to
sign in again. (A testing app's grant also expires after seven days, so you will
be asked to consent again about weekly. **Publish app** stops both: a
`drive.file`-only app asks for no sensitive scope and so is not subject to
Google's verification review, despite what the block page implies.)

Under **Scopes**, nothing needs adding: the app asks for what it needs at the
moment it needs it.

Then, on the client itself, fill in **Authorised JavaScript origins** with every
origin the app is served from — scheme and host, no path, no trailing slash:

| Where you run it | Origin to add |
| --- | --- |
| `npm run dev` | `http://localhost:5173` |
| `npm start` (built server) | `http://localhost:8080` |
| GitHub Pages | `https://yourname.github.io` |
| Vercel | `https://your-project.vercel.app` |

`https://yourname.github.io/reader/` is **not** an origin — the path is not part
of one, and pasting it is the most common reason sign-in fails with
`redirect_uri_mismatch` or a popup that closes instantly. **Authorised redirect
URIs** can be left empty for the site, which uses the token flow and has no
redirect; the [desktop app](desktop-app.md#staying-signed-in) stays
signed in through one, `https://<your worker>/google/desktop/callback`, with
the client's secret on the Worker (`GOOGLE_CLIENT_SECRET`).

Changes to a client can take a few minutes to propagate.

### 3. Give the app the client ID

Copy the client ID — it looks like
`000000000000-xxxxxxxxxxxx.apps.googleusercontent.com` — and put it in one of
three places, in order of how permanent you want it:

| Where | Applies to | Needs a rebuild |
| --- | --- | --- |
| **Settings → Google OAuth client ID** | this browser | no |
| `.env` (`VITE_GOOGLE_CLIENT_ID=…`, see `.env.example`) | your local builds, and it is gitignored | yes |
| `.env.production` | every build of this repo, including the deployed site | yes |

`.env.production` is committed, and holds the client ID this project's own
deployment is built with. That is deliberate: a client ID is **not** a secret.
It is visible in the page source of every browser-side OAuth flow by design,
and it is useless anywhere else, because Google only honours it on the origins
listed under **Authorised JavaScript origins** on the client itself. Someone who
copies it into their own site gets `redirect_uri_mismatch`, not your Drive.

The client **secret** issued alongside it is a different matter — and this app
never uses it. There is no backend to keep one in, and the token flow the page
uses does not send one. Leave it in the Cloud Console; it belongs in none of
these files.

A client ID set in Settings wins over the compiled-in one, so a fork does not
have to rebuild to use its own.

### 4. Connect Drive, which the app asks for first

With a client ID configured, **the connect screen stands in front of the app
until Drive is connected**. One button does both consents at once: your name and
email, and one scope, `drive.file` — *see, edit, create and delete only the
specific Drive files you use with this app*. Google's consent screen will phrase
it roughly that way. The app cannot read anything in your Drive that it did not
create, which is the whole point of using that scope rather than the blanket
one. **Not now** goes straight to the app with everything kept in this browser.

**With the Worker set up to keep sign-ins** (`GOOGLE_CLIENT_SECRET` on it and
its callback among the OAuth client's redirect URIs — the same setup the desktop
app uses, see [docs/desktop-app.md](desktop-app.md) → *Staying signed in*),
the site signs in by the authorization-code flow instead: consent in a popup
that lands on the Worker's callback page, which hands the code back to the page;
the page exchanges it at the Worker and keeps the refresh token in this browser.
From then on a token that has run out is renewed from that grant with no window
and no click — a run on Colab, the explorer reading Drive, an agent at work all
carry on past the hour, for as long as Google honours the grant (months for a
published OAuth client; a week for one still in **Testing**). A new tab signs in
by itself, and the *ends in N min* prompt no longer appears. Sign out, and the
grant is given back to Google. Without that setup, the page's token flow is as
below.

It asks **once an hour at most**, not on every visit. The sign-in is kept in
this browser for as long as the token Google issued lasts — about an hour — so
a reload, or a tab closed and reopened, comes back signed in and connected
with no window at all. **A new tab** is signed in too, while another Reader tab
is open. It asks the open tabs, and a signed-in one hands over its token over a
`BroadcastChannel`, which reaches only this site's open pages. The token is still
never written anywhere that outlasts the tabs. A renewal reaches every tab the
same way, and signing out in one signs out all of them. A page with no backend cannot hold a refresh token,
though, so once that hour is up the visit starts disconnected, and the screen
stands in front again: a paper added before you reconnect is a paper Drive
never hears about. The asking is cheap then: the app remembers *that* you
connected, and reconnecting reuses the grant you already gave — Google's
window opens and closes again without a question. Sign out, and it forgets.

Settings' **Sign in with Google** is the same single window: there is no
sign-in without Drive any more, because the library lives in Drive (below). If
Drive is unticked on Google's screen, the sign-in still stands and Settings
offers **Reconnect Drive**.

Allow the popup if the browser blocks it — every step opens one, and a blocked
popup looks like nothing happening. The app says so when it can; see the table
under **What lands in Drive, and when**.

Settings then reads **Google Drive connected**, with a count of how many papers
are saved, and a **Sync all** button that pushes everything already in your
library.

### 5. Check it

Add a paper, open it, and look for the cloud tick in the reader's top bar —
click it and Drive opens on the file. In Drive itself, **My Drive →
Papers_collection**.

The token is kept in this browser's `localStorage` for the hour it lives, so
a reload does not sign you out; there is no backend to hold a refresh token,
so nothing longer-lived is kept anywhere. After the hour the app asks Google
for a new one using the grant you have already given, with no dialog, and a
token Drive refuses is dropped at once so the next request asks afresh. That
ask names the account you signed in with, so a browser signed in to several
Google accounts is not asked which — and whose a token is is read from Google
every time, never assumed. Should Google still answer as another account, the
app opens that account's library rather than carrying on under the first
one's name: nothing of one account's is read into, or written to, the other's
Drive. **Sign out** revokes the token outright and forgets it.

An earlier version did assume it, and could write one account's library into
the other's Drive under the first one's name. A `library.json` found in your
Drive carrying another account's name is put right on the next sign-in: the
papers whose Drive folders are not yours — with `drive.file`, this account
cannot open another's — go to Junk, where **Restore** brings one back if it was
wanted here after all; the rest stay, and the file is yours again. The sync
line in Settings says what was done.

### Your library is your account's, and lives in its Drive

The library — every paper, its collections, its highlights, and what is in
Junk — is one file in the signed-in account's own Drive,
`Papers_collection/library.json`. Sign in from any browser and that is the
library you get; sign in with another account and you get that account's,
which starts empty. Nothing of one account's is ever shown to, offered to, or
written to the Drive of another: with `drive.file` the app cannot even see
another account's files.

The browser keeps a copy per account (an IndexedDB database named
`reader:<email>`) for a moment offline and for what has not reached Drive
yet; Drive's file is the record, and signed in, the page opens only once it
has been read — never on the copy here, which may be behind it. If Drive
cannot be read, the page opens on the copy here with the error beside it.
Changes are written to Drive a moment after they stop, and when the tab is
left. If another browser wrote in the meantime, the two are put together
before the write rather than one replacing the other. **Sign out** writes
what is waiting, then reloads the page with nobody's library on it.

**Deleting `library.json` does not lose the library.** Three things stand
behind it:

- **A spare copy in the app's hidden folder.** Every write also goes to
  `library.json` in the account's `appDataFolder` — a part of the same Drive
  that never shows in My Drive, so no tidying of folders there can reach it.
  (It is removed only by *Settings → Manage apps → Reader → Delete hidden app
  data* in Drive.) If the file in `Papers_collection/` is gone, the library is
  read from the spare copy and the file is written again. This is the
  `drive.appdata` scope on the consent screen — *see, create and delete its
  own configuration data in your Google Drive* — which Google counts as
  non-sensitive. A sign-in from before it was asked for gets it at the next
  sign-in.
- **The trash.** A `library.json` in Drive's trash — or the whole
  `Papers_collection` folder — is taken back out of it rather than a second
  one being made.
- **A second copy.** Drive can end up with two `library.json` files — a
  second `Papers_collection` made at the top level by a first write from two
  places at once, or the folder named in Settings changed on one device — and
  each device would otherwise open whichever it finds, so one shows an older
  library than the other, projects and all. Every copy the app can see is
  read on sign-in, the newest is the base and the older ones add what it
  lacks, and the result is written back to the folder named in Settings,
  which is the one copy from then on. With no file there at all, the copy
  elsewhere is the library rather than one rebuilt from the sidecars.
- **The sidecars.** Each paper's `.json` in Drive also carries its reading
  progress, when it was last opened, the copy picked by hand, and the colours
  of its collections, so a library rebuilt from the paper folders alone loses
  only Junk and collections with nothing in them.

A browser that already has the library open simply writes it back, too.
Settings says when any of this happened.

An account with no `library.json` yet — anyone who used the app before this
— gets one made on first sign-in from:

- its paper folders: each sidecar (below) is read back into a paper, its
  highlights and the names of its collections;
- the library this browser kept before libraries had owners, but only the
  papers whose Drive folder this account can open — which proves they were
  saved with this account's grant. Their reading progress, collection colours
  and notes come with them.

Papers in that old library that were never saved to any Drive cannot be
proven anyone's. They are offered — **Add to my library** or **Remove from
this browser**, in Settings — to the first account that proves any of the
others its own (or, where none was ever saved to Drive, to the first account
to sign in), and to no other account.

Signed out, on a build that allows it, the app reads a library that belongs to
no account (`reader`), as it always did.

### What lands in Drive

```
My Drive/
  Papers_collection/                                  <- name configurable in Settings
    library.json                                      <- the library itself
    Fourier Neural Operator … (arXiv 2010.08895)/     <- one folder per paper
      Fourier Neural Operator … (arXiv 2010.08895).pdf
      Fourier Neural Operator … (arXiv 2010.08895).json
```

Every paper gets a folder of its own, created the first time it is saved, and
each row in a collection carries a Drive button that opens it. Which collections
a paper belongs to is recorded in the sidecar rather than in the path, because a
paper can be in several at once and a path can only say one thing.

A library synced under the older layout — one folder per collection — is moved
across the first time each paper syncs again: the files are re-parented in place
rather than downloaded and uploaded a second time.

The `.json` sidecar holds the paper's metadata and your highlights, shaped after the
[W3C Web Annotation](https://www.w3.org/TR/annotation-model/) model, so the export
is the storage format rather than a lossy copy of it. It is re-uploaded whenever you
edit a highlight or a note.

Two consequences of using the least-privilege `drive.file` scope, both deliberate:

- The app can only see files it created itself. It cannot read the rest of your Drive.
- For the same reason it cannot write into a pre-existing folder you point it at, so
  it creates its own top-level folder instead. Rename it in Settings; move it in Drive
  and the app will create a new one next time.

PDFs are fetched through the proxy — arXiv, or whichever repository Unpaywall,
OpenAlex or Semantic Scholar points at. A paper with no free copy anywhere any of
them can see saves its metadata sidecar and says so in the sync log.

### The library: list, cards, and doing things to many papers at once

The papers in a view read as a list — each with a tile in its journal's
colour, its kind and year, its authors, journal and collections, and a ring
for how far through it you are — grouped by the day they were added when
sorted that way.

How they are shown is yours to pick, from the **View** button beside the
list (the three icons next to it switch the layout in one click):

- **Layout** — List; Cards, a shelf of tiles; or a Compact table, one line to a
  paper with its authors, journal, year, when it was added and its progress in
  columns.
- **Group by** — the day added, reading status, collection (a paper in two is
  under both), journal or conference, year published, kind (journal, arXiv,
  book…), or not at all.
- **Sort by** — recently added or opened, title, first author, year or progress.
- **Show** — which details each paper carries: authors, journal, collections
  and tags, highlight count, reading progress.

The choice is remembered on the device, and **Reset to default** puts it back.

The tile is also a tick box: tick one, shift-click another to take the run
between them, or press ⌘A / Ctrl+A for the whole list. A bar comes up at the
bottom to **add them to a collection** (or, inside one, **move them** to
another), **take them out** of it, **mark them** not started, being read or
finished, save them to Drive, or **move them to Junk**. Papers can also be
dragged — one, or the whole selection — onto a collection in the side pane to
file them, onto a status to mark them, onto Unsorted to take them out of every
collection, or onto Junk. Escape lets go of the selection.
`scripts/library-smoke.mjs` goes through all of it and screenshots each state.

### Navigation

Two kinds of thing are in the navigation: **pages**, which the main area goes
to — Home, the paper being read, the Library, Projects and each project, the
Playground and the Calendar — and **panels**, which open beside whatever page is showing:
the Library's collections, Discover, Notes and Ask AI. Settings → Navigation
lays them out one of five ways:

- **Labelled** (the default) — a rail of named pages; the panels are switches
  in a bar at the top of the page. The rail's Library goes to the library's
  page with its collections beside it.
- **Two zones** — one narrow rail: pages at the top, panels in a tray at the
  bottom, a lit edge on the side each opens from.
- **Sidebar** — a wide sidebar: pages by name with your projects under
  Projects, the panels as on/off switches. It folds to the narrow rail.
- **Edge tabs** — a rail of pages; the panels are tabs on the page's right
  edge, pulled out like drawers.
- **Classic** — the one rail of icons it had before.

On a phone the wide layouts use the narrow rail with its tray.

How the projects are reached from a rail is a second choice there, **Projects
in the rail**: a **switcher** under the R naming the project you are in, with
the others a click away (the default); a **menu** from Projects with a count
on it; **just the current project**, named under Projects; a row of **colour
dots**; a list that **opens like a folder** in place; or a lettered **mark**
for each, stacked under Projects. The sidebar names every project anyway, and
the classic rail keeps its marks.

### Projects

A project is a piece of research with papers of its own: a question, the
papers it needs — each in a role, **Core**, **Baseline**, **Method** or
**Related** — a to-do list, and code. Each project has a mark on the rail,
under the grid button that opens every project side by side. A switch at the
top of every project page goes between three views:

- **Board** — every project at once: what each is reading, its next steps,
  and the papers it shares with the others.
- **Overview** — one project: the paper to carry on with, its code, its
  to-do list, and its papers grouped by role.
- **Workspace** — the project's code (a playground, linked or started from
  there) with its papers at hand. *Full code* gives the code the whole page:
  the papers opened most recently are a strip above it, with **All N** to
  search every paper in the project — titles, authors, abstracts, and your
  own highlights and notes. A paper's chip opens its card (abstract and
  highlights, readable even when its PDF can't be fetched); from there it
  floats over the code in a window you can move, resize and fade, or goes
  side by side. *Side by side* puts a paper and the code next to each other
  (the line between them can be dragged), and *Paper* shows just the paper.
  Where nothing can run the code yet, the workspace says which of Colab and
  your computer needs what, with a link to set it up.

Beside them, **Logbook** holds the project's logistics — its meetings' notes,
its links, a notepad and a whiteboard — for everyone in it (below).

Settings → Projects chooses which of Overview and Workspace a project's rail
mark opens on. Any search result — in Discover or on Home — has **Project ▾**,
which adds the paper to one or several projects and sets its role there, and
Discover saves to the project open beside it.

Underneath, a project is a collection with a project record on it, so its
papers are the collection's: a paper in two projects is in two collections,
a collection can be turned into a project (and back), and Drive keeps a
project in `library.json` the way it keeps any collection.

### Working on a project together

**Share** on the project bar makes the project one you work on with other
people: see where each of you is, as it happens — the design and its
pictures are [docs/live-collaboration.md](live-collaboration.md).
Invitations are by Google email, since that is how everyone signs in. Where
the Worker can send mail (below), the person is **emailed the project's
link** at once — whether or not they have ever opened Reader: signing in
with Google as that address is all an account is, and the project appears
in their own library, under the same id, so links to it work for everyone.
Without mail, the dialog gives you the link to send. Two roles, *edit* and
*view*. A join link for anyone, off unless switched on, can be kept to a
domain.

The mail goes through a transactional provider — Brevo, SendGrid, Postmark
or Resend, whichever the key is for — from a sender that provider has
verified (a domain, or with Brevo, SendGrid and Postmark one address of your
own, so a personal email does to start with), with the inviter as the
reply-to address:

```bash
npx wrangler secret put MAIL_API_KEY            # the provider's key
# and in wrangler.toml, under [vars]:
# MAIL_FROM = "Koios <noreply@example.org>"
# MAIL_PROVIDER = "brevo"                        # optional; told by the key's shape otherwise
```

Only a link to this site is ever mailed, only to the address invited, and
only as fast as a person invites (the same per-person limit as Scholar). If
`READER_EMAILS` limits who may sign in, add the address there too.

**Invite someone**, under your Google account in Settings and at the foot of
the share dialog, is for a colleague or anyone you know who may never have
opened Reader — not a member for a project, just what Reader is, a note of
your own, and the site's address. Three ways, one message: **a link to
share**, `?invite=<token>`, with a QR code of it for a slide or a lab
meeting — the Worker keeps your name and note under it for thirty days, and
whoever opens it sees them on the welcome page; **an email from the site**,
from its sender with you as the reply-to, where mail is set up; or **from
your own mail app**, a `mailto:` with the message filled in, which needs no
setup at all. An address that could not sign in here (`READER_EMAILS`) is
refused with the reason rather than mailed.

![The Invite someone dialog on the link way: the link, a QR code of it, Download the QR code, Copy the link](live-invite-link.png)

Each project's **overview** has a Collaborators panel — everyone in it with
their role and where they are, the invitations waiting, and Share — and on
the board each project's card stacks the people in it with how many are
here now. The owner has the say there: each person's role is a switch,
**Remove** takes someone out, **Withdraw** takes an invitation back, and
**Stop sharing** takes everyone out and keeps the project to the owner. A
member has **Leave the project**, and the owner can hand the project to
someone (their role → *owner*), staying in it as an editor. Someone taken
out no longer has the project at all — it was the owner's, not theirs — and
is told so once on the board; the papers it brought them stay in their
library, as a deleted project's do. Deleting a shared project from its
settings is the same: a member leaves, the owner stops the sharing.

Once shared, the project's list — its papers and their roles, its question,
to-do and links — is kept by its room on the Worker, and every copy, the
owner's included, is a mirror of it: each takes the room's list as it
changes, with the papers, and the owner or an editor sends a change back
naming the version it was built on, so a page with an older list never
overwrites a newer one. A copy edited by hand in Drive is put right the
next time the project opens, and one deleted there is put back from the
server when the board shows: nothing done to a copy can lose the team's
work. To keep a version of your own, shared or not, **Make a copy**
on the board's card or in the project's settings makes a new project with
the same papers, question, roles and to-dos — not its code, Overleaf
project or sharing.

![A project's overview with its Collaborators row: each person with their role and where they are, an invitation waiting, and Invite someone](live-overview-collaborators.png)

An invitation to a project needs no link in hand either: signed in, the
projects you were invited to are cards on Home — who asked, what it is,
your role — with **Join the project**. The ledger behind all of it
(`worker/invites.js`, bound as `INVITES`) is what the owner's Usage page
shows under **Invitations**: for each person, how many invitations they
sent or made — to a project, by email, by link — how many took, and who.

![Home with a card: Priya Natarajan invited you to Sparse-gated MoE, Not now, Join the project](live-home-invited.png)

![The Usage page's Invitations tab: totals, a row per person with project, email and link counts, and the people who took one person's invitations opened under their row](live-usage-invitations.png)

The people in the project then sit at the right of the project bar, on every
tab: a stack of avatars, a green dot for someone active, dimmed for someone
away, and *3 here*. Hover one and a card says where they are in words —
*Code · train.py · line 42* — with **Jump there**, which opens that tab and
that file at their caret, once, and **Follow**, which keeps the page where
they go until you press Esc or edit something, with a banner in their colour
while it lasts. Click the group for everyone in a list, the people who were
here earlier with when and where they left off. In the Code and Write
editors the others' carets are drawn in their colours, named on a flag,
their selections tinted the same, with a tick on the editor's edge at their
line; the file trees name who is in which file. Someone arriving, or opening
a file or a paper, is a toast with a Jump. **Appear away**, on your own row
in the list, hides your place.

![The project bar with four people in it, the list open: here now with where each is and Jump and Follow on every row, earlier with when and where they left off](live-list.png)

![Following Priya: a banner in Priya's colour across the page, the Code tab opened by itself](live-following.png)

![The share dialog: an invitation field, the members with their roles and where each is, two invitations waiting with a link to copy, and the join link switched off](live-share.png)

What is shared is the project's record — its question, its papers' roles and
its to-do list, kept current by the owner — and where everyone is, to members
only, while the page is open. Reading progress, highlights and notes stay
each person's own, and the files are each person's copy, synced as before
through the Companion, GitHub or Overleaf's Git. Editing one file together,
live, is the next step (the design has it). A place is also a link:
`&at=sections/related.tex:12` on a project's address opens that file at that
line, which is what **Link** on the card copies.

Underneath, each shared project has a room on the Worker: a Durable Object
(`worker/projectRoom.js`, bound as `ROOMS`) holding the members, the
invitations and where each member is, over one WebSocket per open page that
hibernates when nobody is typing. Every call takes the pass the app already
holds; the socket carries it as a subprotocol.

### The logbook: meeting notes, links, a notepad and a whiteboard

**Logbook** on the project bar is the project's logistics rather than its
research — four tabs, each with its own address (`&view=logbook&section=…`):

- **Meetings** — the notes of every meeting for the project, newest first:
  filed by Granola when a meeting tagged with the project ends (see
  [Calendar](#calendar)), or written in by hand. Each opens to its summary,
  who was there, its **action items** — one click puts one on the project's
  to-do list — and the **links mentioned**, to keep. Beside them, the
  project's meetings in the next two weeks with **Join** for each call, and
  the ones that ended without notes yet.
- **Links** — the Overleaf draft, the results sheet, the dataset, last week's
  recording: kept once, named, with a note, pinned or not, each marked by what
  it is (doc, sheet, slides, code, paper, dataset, recording…). Above them,
  **Came up in meetings**: every link in the meetings' notes not kept yet, so
  the one pasted in a call's chat is not lost — **Keep** or wave it away.
- **Notepad** — one page of Markdown the whole project writes in, written and
  read side by side, saved as you type. Two people typing at once both keep
  what they typed: a change made on an older version is merged into the newer
  one (only the stretch each changed moves), never written over it.
- **Whiteboard** — a sheet to draw on with a mouse, a finger or a stylus.
  With a pen the line follows its pressure; **Pen only** ignores a hand
  resting on the screen once a stylus has been seen. Pen, marker and eraser,
  six colours and three widths, **Undo** for your own last stroke (⌘Z),
  **Download** as SVG. Strokes are added and erased whole, so two people
  drawing at once never collide, and the others see a stroke **as it is
  drawn**, with *Priya is drawing* on the bar.

![The logbook's Meetings tab: the project's meetings coming up with Join Zoom, and this morning's Granola notes open with who was there, action items with To-do, and links mentioned with Keep](logbook-meetings.png)

![The Links tab: links that came up in meetings offered to keep, then the kept links pinned first, each marked by kind, with who added it](logbook-links.png)

![The Notepad: Markdown on the left, read on the right, two people's changes merged](logbook-notepad.png)

![The Whiteboard: a hand-drawn diagram of a router and four experts, Priya's tick appearing as she draws it](logbook-board.png)

For a **shared** project the logbook is kept by its room on the Worker
(`worker/logbook.js`), next to the list: every member reads it, the owner and
editors write in it, and each change reaches the others' pages over the
room's socket as it is made. A project of your own keeps its logbook in this
browser; sharing it hands the logbook to the room, and stopping hands it back
to the owner. The tabs show who else is on them.

![The whiteboard in the dark theme: black ink drawn light](logbook-board-dark.png)

### Writing with Overleaf

A project can be linked to the Overleaf project its paper is written in:
**Link an Overleaf project** on the paper card in its overview, with the
project's address from Overleaf's address bar. Overleaf has no API, and its
editor will not open inside another site, so on its own the link is a link:
the card opens it. If the project also uses Overleaf's **GitHub sync**, name
that repository on the card too (with its branch and folder, if not `main` and
the top). The paper's `.tex` and `.bib` files are then read there, with the
token from Settings → Git mirror. The card shows the paper's sections and
their words, in the order `main.tex` pulls them in. It also shows how many of
the project's papers the draft cites, the ones you have read and not cited
yet, and any `\cite` key with no BibTeX entry.

Where you write is a choice in Settings → Projects, **Writing with Overleaf**:

- **A Write tab** (the default): a fourth view on every project, **Board ·
  Overview · Workspace · Write**, that is the paper. The whole page is
  Overleaf's layout: the files (and a drawer of the project's papers to cite)
  on the left, the LaTeX in the middle, wrapped as prose is, and the PDF on
  the right.
  - The PDF compiles a second after you stop typing. Errors and warnings are
    counted at the foot of the page, and each one opens its file at its line.
  - The paper is a folder on this computer. You choose it once per computer:
    a clone of **Overleaf's Git** (recommended: a paid Overleaf feature, with
    a Git token from Overleaf's Account Settings), **Overleaf's Dropbox
    folder**, the project's **GitHub repository**, or any folder.
  - The Companion (0.10.0 or later) compiles it. It uses `latexmk` when TeX
    Live or MacTeX is installed, or else **Tectonic**, which it can fetch.
  - With Git, edits go to Overleaf a few seconds after you stop typing.
    Coauthors' edits come in while you aren't typing, and every 30 seconds.
    Edits on the same lines are left marked for you to settle, never thrown
    away. The token stays in the Companion, on this computer.
  - It compiles as Overleaf does: `latexmk` with the job named `output`,
    SyncTeX, batch mode, and `-f` to keep going past errors (or
    `-halt-on-error`, Overleaf's *Stop on first error*). It uses the
    project's **compiler** (pdfLaTeX, XeLaTeX, LuaLaTeX or LaTeX, as in
    Overleaf's Menu → Compiler) and **main document**, both picked in the PDF
    pane's header and kept on the project. The build goes into a folder of
    the Companion's own, so nothing it makes reaches Overleaf. The pane names
    the TeX Live year; pick the same year in Overleaf's Menu → TeX Live
    version for identical output. Tectonic is always XeLaTeX, and says so.
  - Everything made in the tab is synced like an edit: new files and
    folders, uploads (figures, a `.bib`, a style), renames and deletions.
    Opening the tab takes in what changed in Overleaf, and leaving it saves
    and syncs whatever is left.
  - **Conference templates**: add a kit's `.zip` once (it is kept on this
    computer) and start a paper from it. In Overleaf make a Blank Project and
    put its address on the paper card. The Write tab clones it, puts the
    template's files in (in place of the blank `main.tex`), makes the
    template's paper the main document, and pushes it all to Overleaf.
  - **From the PDF to the source**, as in Overleaf: double-click a word or a
    figure in the compiled PDF and its file opens at the line that made it.
    Every compiler (the Companion, Cloud Run, GitHub Actions) runs with
    SyncTeX and hands its `.synctex.gz` back beside the PDF; the page reads
    it. A Companion before this change compiles without handing it back.
  - **Autocomplete**, as in Overleaf:
    - A backslash and a letter or two bring the commands, the paper's own
      `\newcommand`s among them, with the caret put in the first argument.
    - `\begin{` brings the environments, each with its `\end` filled in and
      a start inside (a figure's `\includegraphics`, `\caption`, `\label`).
      `\end{` offers the one left open.
    - `\cite{` brings the `.bib`'s keys and the project's papers. Taking a
      paper the `.bib` lacks adds its entry.
    - `\ref{` (and `\eqref`, `\cref`…) brings the labels in every file.
    - `\input{`, `\includegraphics{` and `\bibliography{` bring the paper's
      files.
    - ↑↓ move, ↵ or Tab take one, Esc closes, and Ctrl+Space asks.
  - **It sticks.** The link, each computer's folder, the compiler and the
    main document are kept on the project until changed: unlinking asks
    first. The Overleaf Git token is the account's, kept by the Companion on
    each computer for every project of that account, so it is asked for
    once. Settings → The Write tab can forget it.
  - **The Write tab** in Settings has six choices: when it compiles (as you
    type, on save, by hand), which TeX (whichever is here, latexmk,
    Tectonic), where the PDF is (beside the source, under it, a tab of its
    own), when it syncs (as you type, on save, by hand), the citations drawer (on or
    off), and what an error does (keep going, as Overleaf, or stop at the
    first).
- **Overleaf beside** (the default): the card's button opens Overleaf in a
  window on the right half of the screen. In the workspace, the paper you are
  reading has **\cite** and **BibTeX** buttons that copy its key and entry.
  The key is the one the draft already uses for that paper, matched by DOI,
  arXiv id or title. This works on any Overleaf plan and needs no repository.
- **Write in the workspace**: the workspace gets a **Write** layout, the paper
  beside the draft's files in an editor. **\cite**, **\citet** and **Quote
  selection** put the paper you are reading in at the caret, and add its BibTeX
  entry to the bib file if the draft has none. **Save** (⌘S) is one commit to
  the repository. Overleaf takes it in from Menu → GitHub → Pull GitHub changes.
  A file changed in the repository since it was opened here, in Overleaf most
  likely, is never written over: Save says so and writes nothing.
- **Draft in the dock**: the same editor, with the paper's outline, in a
  **Draft** tab beside Discover and Notes, next to whatever paper is open.
- **Just the overview**: the card and nothing else; Overleaf opens in a tab.

Writing anywhere but Overleaf itself needs the repository. Without it, the
Write layout and the Draft tab say so and offer Overleaf beside.

**Overleaf accounts.** Syncing with Overleaf is optional: a paper can be
written entirely here (Write tab → **Start without Overleaf**). To sync, connect
your Overleaf account once in **Settings → Overleaf accounts** with its email
and Git token. It is kept with your Reader account and used for every project
and LaTeX project; **Change** there replaces the email or token, **Disconnect**
removes it. The card's **Open in Overleaf** simply opens the project in this
browser.

### Citations

![The Write tab: a card at the end of a sentence names the project's papers that fit it, the highlighted one first; the drawer says which entry each paper has](citations-write-card.png)

Every paper in the library keeps how it is cited, not just what it is.
Search gives a paper's title, authors and venue; from those the reader
can only make a passable BibTeX entry — `@article` with the venue as its
journal. Venues want more: NeurIPS as `@inproceedings` with the proceedings
named in full, a journal with its volume and pages, ICLR's style an author
and a year on every entry — and each keeps its own form of the entry. So a
paper keeps every entry found for it as a **variant**, by source:

| Source | What it is |
| --- | --- |
| Crossref | the publisher's record by DOI, transformed to BibTeX |
| ACL Anthology | the Anthology's own `.bib`, for an ACL, EMNLP or NAACL paper |
| OpenReview | the venue's own entry, for a paper reviewed there |
| dblp | the CS bibliography's `.bib`, under its own key (`DBLP:conf/nips/…`) |
| arXiv | the preprint's own export, `arxiv.org/bibtex/<id>` |
| DataCite | the DOI registry's record of the preprint (`10.48550/arXiv.<id>`) |
| Semantic Scholar | its index's entry, and where the paper was published |
| pasted | one put in by hand, from a venue's own Cite button |
| made here | from the record: `@inproceedings` for a conference, `@article` for a journal, `@misc` with the eprint for a preprint — never kept as a variant, only what a draft falls back to while no source has answered |

Every variant records the address that answered, shown under it in the
bibliography. Most of those hosts hand the entry to a server only, so the
proxy has a `/cite` route that forwards to the sources in
`server/citeSources.js` and to nothing else; where a host answers the page
directly, the page asks it directly first.

They are all asked at once, as a paper is added (or on **Fetch official
citations**), and every answer is kept with the paper in `library.json` and
the Git mirror.
Which one a draft takes is a choice, never a fetch at the moment of citing:
**Settings → Citations** for every paper, or per paper in the project's
**Bibliography** card on its overview, where each variant can be seen and
one picked, an entry pasted in, and the key renamed. The key is separate
from the entry — a variant is always written out under the paper's own key,
the same in every project — so switching entries never changes a `\cite`.

A preprint whose published version an index knows is flagged, in the Write
tab's drawer and on the bibliography, with **Switch**: the published
version's entry goes in under the same key. Settings can switch as it is
found, or keep the preprint.

![The project's Bibliography card: each paper's key and entry, a preprint's variants with the published version to pick, and Copy citation](citations-bibliography.png)

**Copy citation** is on the paper being read (the top bar's **Cite ▾**), on
the bibliography, and on the card over a cited reference inside a paper: BibTeX
as the draft takes it, BibLaTeX, RIS, APA 7, IEEE, Chicago, a Markdown link,
and the bare `\cite{key}`. One click copies the form Settings picks.

**While you write**, in the Write tab:

- **Cite this sentence.** When the caret rests at the end of a sentence
  (or inside an empty `\cite{}`, or on `\cite{?}`, or on ⌘⇧C), a card names
  the project's papers that fit it — ranked over their titles, abstracts
  and what you highlighted and noted in them, in the browser, no model
  asked. A passage you marked that says what the sentence says is the paper
  you mean, and comes first, with the words that met. ↵ puts `\cite` before
  the full stop and the entry in the .bib; ⇧↵ `\citet`; Tab the entry only.
- **The drawer** says, for each paper, which entry it has (official, from
  where, or made here), whether it is cited and how often, read but not
  cited, or a preprint since published.
- **Claims without a citation**: sentences that lean on somebody's work
  ("has been shown", "prior work", "state of the art", a percentage) and
  cite nothing, counted at the foot of the page; each opens the card there.
- **Fit to the venue**: the .bib checked against the template's style —
  read off its `.bst` and packages: ICLR and ACL author–year, IEEE and
  NeurIPS numeric, biblatex — and each entry that fails it offered as a fix:
  a conference paper as `@article` made `@inproceedings`, an author and a
  year filled in from the paper's record, an eprint dropped from a published
  paper, the preprint switched for its published version, two entries that
  are one paper merged with every `\cite` rewritten. **Fix all** applies
  them in order. See `src/lib/bibFit.ts`, pinned by `scripts/bib-fit.test.mjs`.

![Fit to ICLR: the .bib's entries that fail the template's style, each with its fix, and what the style wants](citations-write-fit.png)

Every choice above is in **Settings → Citations**, the default marked on
each, and can be changed any time ([settings](citations-settings.png),
[the claims](citations-write-claims.png), [Cite ▾ in the
reader](citations-reader-menu.png)). `scripts/citations-smoke.mjs`
walks the whole of it in the built app and takes these screenshots.

The records are in `src/lib/citeRecord.ts` (`scripts/cite-record.test.mjs`)
and the helper in `src/lib/citeSuggest.ts` (`scripts/cite-suggest.test.mjs`).

### Removing a paper

A removed paper waits in **Junk**, at the bottom of the side pane, with its
highlights and collections, until it is restored or deleted for good there.
Restoring it puts it back as it was and, where its Drive folder was moved to
Drive's own Junk folder, moves the folder back out. Deleting it for good only
forgets the entry; its folder in Drive's Junk stays where it is.

The bin on a row does not act at once: a notice names the paper, says that it
leaves every collection with its highlights, and says what happens in Drive
before it happens. With Drive connected, the paper's folder is **moved to
`Papers_collection/Junk`**, PDF and sidecar inside it — not deleted — so getting
it back is dragging the folder up one level in Drive. Saving the same paper again
later makes a fresh folder in the root and leaves the junked one alone.

```
My Drive/
  Papers_collection/
    Junk/
      Fourier Neural Operator … (arXiv 2010.08895)/   <- removed from the library
```

If Drive refuses the move, the paper stays in the library and the notice says
why; it offers to remove the entry anyway and leave the copy in Drive where it
is. If Drive is not connected the notice says the copy stays put and offers to
connect first. A paper that was never saved to Drive says so, and only the entry
goes.

### What happens when you click Read

This is the whole path, because it is the part that has the most ways to go
quiet:

1. **The PDF is located.** arXiv papers already know where theirs is. For
   everything else the reader asks Unpaywall (if you have given a contact
   address), then OpenAlex, then Semantic Scholar — a search result and the
   per-work record often disagree about what is free to read. What it finds is
   kept with the paper, so the next open is immediate. That single link is one
   way in, not the gate: a paper whose copy is already in Drive opens on that
   copy at once, and a paper with no link of its own — one from a Google
   Scholar profile, with no DOI and no arXiv id — opens on whichever of the
   copies under *every copy of a paper* will answer, the ones on the author's
   own university site included. A list of nothing but landing pages does not
   count: a paper behind a login opens on its abstract, with the copies listed
   beside it, rather than on the wall. Only when every one of those has come
   back empty does the reader say there is no PDF.
2. **It is fetched through the proxy**, in full, and handed to the browser's own
   viewer as a blob. In full, because a failure you can explain beats a blank
   grey pane. If Drive already holds a copy, it comes from there instead and the
   line under the title says **PDF from your Drive** — asked for by the id the
   library recorded when it saved the paper, or, with none on record, by name,
   so a copy saved from another browser counts too. Drive is asked before any
   publisher is — and at once, the moment the pane opens, while the indexes
   are still being asked where else the paper is, so a paper already in Drive
   is on screen before that list is back. The copies, when Drive has nothing,
   are asked three at a time, best first, and the first to answer wins:
   one at a time was the sum of every refusal before the one that answered,
   and a refusal is not quick — a publisher's page fetched in full, a login
   wall followed, a check for a person met — so ten copies could be minutes
   before the reader said anything. While they are being asked, the pane
   already offers **Browse to a copy and sign in here**, since a paper behind
   a login is one whose copies all refuse, and waiting for each to say so was
   the slow part.
3. **The same bytes go to Drive** — `Papers_collection/<title>/<title>.pdf`,
   beside the `.json` sidecar of your highlights. The copy uploaded is the one
   on screen, so reading a paper and saving it is one download, not two. The
   line under the title reads *saving to Drive…* while it happens, and a cloud
   tick appears in the top bar when it is done; click it and Drive opens on the
   file.
4. **Afterwards the reader opens that copy**, not the publisher's.

Step 3 is on by default and is **Settings → Save a paper when I open it**. It
exists because adding a paper is not when its PDF is usually within reach:
papers collected before you connected Drive, before you configured a proxy, or
on a day the publisher was down, have nothing in Drive but their metadata.
Opening one is the moment the file is at hand.

If nothing arrives in Drive, it is one of five things, and the app says which:

| What you see | What it is |
| --- | --- |
| No **PDF** switch in the top bar, a *no server* banner in Discover | No proxy configured — see **Settings → Paper proxy** |
| *its PDF will not reach Drive* under **Add to collection** on every search result | The line says which of the two is missing — the Drive consent, the proxy, or both |
| *Added, but the file is not in Drive* or *Added, but Drive would not take it* under the result you just added | The download or the upload failed, and the line carries the reason — which copies were tried, or what Google answered |
| *No open-access PDF could be found* in the sync log | The paper is not free to read anywhere the three indexes can see |
| *Drive request failed (403)* | The Drive API is not enabled on your Cloud project |
| A popup that closes instantly, or `redirect_uri_mismatch` | The origin is not on the OAuth client's **Authorised JavaScript origins** — and a path is not an origin |
| *Access blocked … has not completed the Google verification process*, `access_denied` | The consent screen is in **Testing** and the account shown on that page is not one of its **Test users** |
| *The Google window was closed before sign-in finished* | Either it was closed, or it was the block page above — that page ends the window without telling the app why, so the message carries the same advice |
| *The browser blocked the Google sign-in window* | Pop-ups are blocked for this site; allow them and click again |
| Nothing at all, Settings shows Drive as not connected | Sign-in is only identity; **Connect Drive** is the second consent |

## Mirroring to a Git repository

Drive holds the PDFs. A repository holds everything that is text:

```
collections/<collection>/<paper>.json    the W3C annotation sidecar
collections/<collection>/<paper>.md      the paper and your highlights, readable
library.json                             the index
references.bib                           BibTeX for everything you have added, each paper's chosen entry under its key
```

The split is on purpose, and it is the whole reason both exist. A PDF is a binary
blob: committing it bloats a repository's history permanently, runs into the 100 MB
per-file limit and Git LFS's 1 GB free tier, and gains nothing from being diffed —
and pushing publisher PDFs to a *public* repository is redistribution rather than
personal use. Notes and highlights are the opposite: small, textual, and worth being
able to read back through `git log`.

Point it at a repository in **Settings → Git mirror**. It needs:

- **A repository that already exists**, with at least one commit — an empty
  repository has no branch to write to. A private one, ideally.
- **A fine-grained personal access token**, scoped to that one repository, with
  **Contents: read and write** and nothing else.

Three ways to connect GitHub, each person's choice under Projects → Connections:
**Reader's GitHub App** (recommended — only the repositories you tick, a token that
lasts hours and renews itself), **Sign in with GitHub** (one click, as in VS Code,
reaching all your repositories), or **a pasted token**. The two sign-ins need the
Worker set up for them (docs/deploy.md).

Where the token is kept. Connected (here, or under Projects → Connections) while
signed in, it goes to the Worker, which checks it with GitHub and keeps it sealed
for you alone with its `SECRETS_KEY` (`worker/secrets.js`, docs/deploy.md): it is
never sent back to any page, and nothing of it stays in this browser. GitHub calls
go through the Worker (`worker/github.js`), which makes only the few Reader needs —
commits through the Git Data API, a private repository made, a repository read or
turned private — and refuses any other. A token unused for six months is
forgotten, and one past its expiry or revoked on GitHub at once. Only where there
is no Worker to keep it can it be kept in this browser instead (Reader says so, and
asks); then any script on this origin could read it. Either way: scope it narrowly,
give it an expiry, and revoke it when you stop using the app. The Drive mirror
alone needs no long-lived secret.

Writes are batched. Everything that changes within a few seconds of each other —
adding a paper, three highlights and a note — goes into **one commit** built through
the Git Data API, rather than one commit per file through the Contents API. A flush
whose tree turns out identical to the one already there makes no commit at all, so
re-syncing an unchanged paper does not fill the history with noise. The ref update is
never forced: if something else pushed in between, the write fails and the next flush
rebuilds on top of it rather than throwing that commit away.

### Reading the copy in Drive

Once a paper has been synced, Drive holds the same bytes the proxy fetched — and
Google's API, unlike arXiv and the publishers, answers the browser directly. So
the reader reads a synced paper back out of Drive instead of fetching it again:
one request to Google rather than a round trip through the server to arXiv, and
the line under the title says **PDF from your Drive** when that is where it came
from. A paper already in Drive therefore opens even on a deployment with no
server at all. If the copy has been deleted or the grant has lapsed, the reader
falls back to the proxy without saying anything.

The library records the file's id when it does the saving, and asks by that id.
But the file can be in Drive without this browser's library knowing — saved
from another browser or another machine, saved before the library was cleared,
or saved by a sync whose answer never made it back — so a paper with no id on
record is looked for by name first, `Papers_collection/<paper>/<paper>.pdf`
(one look, straight to the folder, for a paper synced as metadata only; three
for one the library has never synced), and only when Drive has nothing is a
copy asked for through the proxy. A copy found that way is recorded, so the
next open asks by id. It is a look and never a create: a paper Drive does not
have leaves no folder behind. This is what makes a paper behind a login a
one-time sign-in: the copy the sign-in got goes to Drive, and every open after
that reads it from there without going near the publisher.

Drive can only ever be the *second* place a PDF comes from. Putting a file there
means uploading bytes, and getting the bytes in the first place is exactly the
cross-origin fetch the browser refuses — there is no asking Drive to go and
fetch a URL on your behalf. So the proxy is what gets a paper into Drive, and
Drive is what saves you going back to the proxy afterwards.

For the same reason, a PDF you downloaded from arXiv yourself and dropped into
the folder is not picked up: under the `drive.file` scope the app cannot see
files it did not create. Widening that scope would let it read the rest of your
Drive, which is the trade this app deliberately does not make.

## Getting the PDF

arXiv, OpenAlex and Semantic Scholar all answer a search with an abstract. Only
arXiv also hands over something to reflow, so for everything else the PDF *is* the
paper, and the reader goes and gets it:

1. Most open-access results already carry a link — `best_oa_location` from
   OpenAlex, `openAccessPdf` from Semantic Scholar.
2. When a result carries none, the reader asks both APIs again by DOI when it
   opens the paper. A search hit and the per-work record do not always agree
   about what is free to read. What it finds is kept with the paper — and a
   later **Read** on the same result keeps it too, rather than taking the
   result's own empty link over it.
   Nor is that link the only way to a PDF: the copy in Drive and the list of
   every place the paper is published each count on their own, so a paper the
   DOI lookups know nothing about still opens when Drive holds it or one of
   its copies hands over the file.
3. The file is fetched through `/api/pdf`, because a publisher's PDF is
   cross-origin and the browser will not read it from the page.
4. It is fetched **once**. Opening a paper straight from a search result asks
   for the same file twice — the viewer to show it, the Drive sync to upload it
   — so a download in progress is handed to both, and the last one is held for
   a minute afterwards in case the second request is a moment late. The copy
   that goes to Drive is the copy on screen.

A paper opens on its PDF: the paper as it was published, figures, tables,
typesetting and all, handed to the browser's own viewer. The **Reflow / PDF**
switch in the top bar appears whenever there is a PDF to show, and the button
beside it saves the file.

Reflow is the other half of the switch, and the one you can highlight. Choosing
either sets what the *next* paper opens in too — under **Reading** in Settings if
you would rather set it there — so a reader who never wants the text rendering
never sees it, and one who always does never sees a PDF. The reflowed text is
only made once it is being looked at, so reading PDFs costs nothing for a
rendering nobody reads.

Reflow scrolls as one long column, or — with the book button beside the text
size — reads like a book: two pages side by side with a fold between them, or
one tall page when the window is narrow or held upright. Turn the page with
the arrows on either side, the arrow keys, Page Up/Down, the space bar, a
swipe or the wheel; the slider under the pages jumps anywhere, and the paper
reopens on the page it was left at. The choice is remembered on the device.
It is the same text laid out in CSS columns, so highlighting and looking
things up work the same in both. `scripts/book-smoke.mjs` checks both
layouts at desktop and iPad sizes.

The PDF reads as a book too. With the same button in PDF mode, the file's own
pages are drawn by pdf.js two side by side — one on a narrow screen, by the
same rule — and turned the same ways, instead of scrolling in the browser's
viewer. Each page's text is laid over its picture, so it can be selected and
copied; highlighting stays a Reflow thing. `scripts/pdf-book-smoke.mjs` checks
the spread, the turn and the narrow window.

arXiv's HTML rendering comes without its stylesheet, so `src/styles.css`
gives LaTeXML's classes a look of its own — the title block, the abstract,
numbered sections, equations with their numbers, figures, ruled tables,
footnotes and the bibliography. And Safari cannot `for await` over a stream,
which pdf.js does to read a page's text: `src/lib/streamIterator.ts` fills
that in, without which every PDF failed to reflow in Safari.

Wherever there is a PDF, the reflowed text is the PDF, read out in full. The
whole file is opened in the browser with [pdf.js](https://mozilla.github.io/pdf.js/)
— loaded on demand, the first time it is needed — and every page's glyphs and
drawings are handed to `src/lib/pdfLayout.ts`, which makes a document of them:

- **Text.** Glyph runs on one baseline are a line; lines a line-height apart
  are a paragraph — and a paragraph ends where its last line stops short
  with its sentence, as a style that parts paragraphs with space rather
  than an indent sets them, or where the next line is set further under it
  than the text's lines are set apart; a word broken at the line's end is
  mended — a word in small capitals too, *BOOKCOR-* / *PUS*, and *XL-* /
  *Net* where the paper writes XLNet whole, while *end-* / *task* keeps the
  hyphen the paper writes it with, across a column break as well — and a
  sentence closed before its footnote's mark ("…training examples.¹⁰") is
  closed, so the next column's paragraph is its own; a run in a
  bold, italic or monospaced face keeps it, and a run raised or lowered on
  the line is a superscript or subscript. Two columns are read down one and
  then the other (a recursive XY-cut, which also puts a full-width title
  before the columns under it), and a paragraph that runs from the foot of
  one column to the top of the next, or across a page, is one paragraph —
  a list item too, where what runs on is set at its text's indent — but
  never one led by a line in bold ("ACM Reference format:") or by a
  heading run into its text, which is its own however the one before it
  ended. A dash set against its item, "—We provide…", as ACM's itemize
  sets them, is a bullet. An
  item set as a paragraph — its bullet indented, its lines turning over
  to the column's edge — is one item, not a line and a paragraph, and so
  is a paragraph that only opens with its number, "1. Fixed-width
  columns." in bold and its lines turning over flush with the number; a
  numbered list taken up again after a listing between its items goes on
  from the number it was at. A
  structured abstract's parts, each led by a heading run into its text
  ("Recent findings", "Summary"), are a paragraph each, even where the
  abstract is set across both columns of a two-column paper. A byline
  centred across both columns, cut at the gutter, is front matter whole:
  its right half is not read at the head of the right column.
  Headings are the lines set larger or bolder than the body — bold and
  italic read from the font's name, Linux Libertine's and Biolinum's by
  the letter after their "O" (LinBiolinumOB is bold, LinLibertineOI
  italic), as ACM's acmart sets them — a bold
  heading broken over two lines, "4.2 Model Input Format and Next
  Sentence" / "Prediction", the second hung in under the first, is one
  heading, and two set one over the other with space between, an
  appendix's title and its first section's, are two — or in its own
  type, short, with space over them and the text under them, as Nature's
  journals set a subsection, one level under the section it is in — with levels from
  their numbering, and "References" or an appendix lettered "A." set as
  the numbered sections are ranked with them — and, as IEEE sets them, "I. INTRODUCTION" in small
  capitals and "A. Name" in italics, which are neither — so a Roman numeral
  starting a heading is never mistaken for a numbered list; bullets become
  lists; the references become one entry each, numbered or set with a
  hanging indent (APA's), across a column or a page, an address in one
  set in a typewriter face a size larger than the text included; a
  contents page — its entries led by dots to page numbers the reflowed
  paper does not have — is left out; running heads, page numbers
  and the arXiv stamp are left out (the article's number Springer boxes
  beside "Page 2 of 11" with them) — a running head being set in the same
  place on page after page, which a table's heading word at the head of a
  page, *Model* or *MNLI-m* set where each table's columns fall, is not;
  and accents TeX sets apart from their
  letters ("na¨ıve") are put back, as are the spaces pdf.js reports as runs
  of their own, the lines of justified text stretched so wide their spaces
  part them as columns are parted, and an address set a letter at a time
  ("h t t p : / / c r e …"). A subscript or a superscript stays on its
  own line, however near a baseline in the other column falls — and a
  script on two levels, *W* ∈ ℝ<sup>d<sub>hidden</sub>×d<sub>model</sub></sup>,
  stays in the line it is set in rather than breaking it into a display,
  as does a radical or a sum set in a line, √d_model, TeX's large
  operators read as the ∑ and ∏ they are, and Springer's symbol fonts,
  which set "•", "©" and parentheses at the codes of other characters,
  read as what they show. A fraction set in a line, its numerator over its
  denominator either side of the baseline, is read in the line as
  "(a)/(b)". Text a PDF draws outside its
  clip — a plot's title left over the top of the box it was cut to — is
  not on the page, and is not read.
- **The byline.** The title and the authors are the reader's own heading,
  and the byline on the first page is read into it: the marks on each name
  — "Jiabin Qiu∗, Zixuan Chen∗,†" — set by the names, and under them what
  the marks stand for and the institutions named ("Nanjing University ·
  ∗Equal contribution · †Corresponding authors"). An institution named
  without a mark is every author's; one with a mark, "¹", is theirs whose
  names carry it. A byline set as ACM's journals set one — "XINYI HOU and
  YANJIE ZHAO, Huazhong University of Science and Technology, Wuhan,
  China", each line's names in capitals before their institution, which
  may run on to the next line — is read a line at a time, the names cased
  as names and each at the institution named after them, and the abstract
  that follows with no "Abstract" over it is the text's first paragraph.
  A line led by a mark, "§Facebook AI", is what the
  mark stands for and never a name, and an institution run over two lines
  after a comma ("Paul G. Allen School of Computer Science & Engineering,"
  / "University of Washington") one institution. Addresses on the first page — one by one, written once
  for a domain as `{jqiu, zchen}@nju.edu.cn`, or in a footnote — are put to
  the author whose name is in them, or to the one a note's mark is on —
  `sauravm@` is Saurav Muralidharan's, as `sharatht@` is Sharath Turuvekere
  Sreenivas's, and `lsz@` Luke Zettlemoyer's where no one else on the
  byline has those initials. Names set apart by wide spaces rather than commas, as
  NeurIPS sets them, are still one name each, and a note set as a footnote
  on the first page — "∗Equal contribution" — is the byline's, not the
  text's, however many lines it runs to — set however low on the page —
  and a marked institution centred under the last line of names is every
  name's that carries the mark — the only one named, everyone's — and a
  note that the names are in alphabetical order, however large it is set,
  every name's; a byline of scores of names, a collaboration's, is read
  whole; as is the corresponding author
  under an envelope drawn rather than set: a name and an address at the
  foot of the page. A byline set as a grid, as NIPS
  set "Attention Is All You Need" — each name over its institution and its
  address, a column each — is read a column at a time, so each author has
  the institution and the address under their name; a notice set over the
  title (a licence, "Google hereby grants permission…") is kept as it is
  and is nobody's institution. A note that says who did what, sentence by
  sentence, is cut into its sentences: what it says of them all ("Equal
  contribution. Listing order is random") is every marked author's, and
  each sentence naming someone ("Ashish, with Illia, designed…") is theirs
  and theirs alone, on their card as *their part in this paper* and whole
  under *Who did what* by the byline — with an "Author Contributions"
  section's sentences too, and DeepSeek's reading of the rest (below). A
  note that the order means nothing takes away *First author*. A byline
  set as Springer sets one — "Erin L. Meier¹˒² • Jeffrey P. Johnson¹˒³",
  the numbers said nowhere near the names — is read from the first page's
  footnote block, where each number hangs in the margin apart from its
  text: "1 Aphasia Research Laboratory, …, Boston University" is the
  institution of those whose names carry a 1, "2 Present address: …" says
  where the author with a 2 had moved to by the time the paper came out
  (on the card as *then moved to …*, not a role), and "✉ Erin L. Meier"
  with the address under it marks her as the author to write to. The card
  and the byline show an institution without the street, room and postcode
  a footnote prints with it. Nature's journals do the same with raised
  numbers — "¹Department of …. ²Center for …. ⁶These authors contributed
  equally: …. ✉email: …" in one footnote — and set no "Abstract" over the
  abstract, which is then the first paragraph of some length under the
  names; the numbers on the names, set apart from them by an ORCID badge,
  are theirs, and never citations. An Author Contributions statement that
  names the authors by their initials — "Concept and design: S.-C.H.,
  A.P., M.P.L., and I.B." — is read clause by clause, each author given
  the clauses whose initials are theirs.
  Rest the pointer on a name and the card says it too: *First author*,
  *Equal contribution*, *Corresponding author*, and where they are, from
  each source that says, labelled with it —

  | | |
  |---|---|
  | **Now** | their position and department from their Google Scholar profile, and the domain Scholar verified their address at (*✓ Verified email at nju.edu.cn*); OpenAlex's last known institution where there is no profile |
  | **On this paper** | the institution the paper names — *the same as now* where the profile's name or verified domain agrees — and the address the paper prints in full (*✉ jqiu@nju.edu.cn*) |

  Scholar is put first because it is the one the author keeps up; the
  paper, because it is what was true when they wrote it, and because
  Scholar never shows an address, only its domain, so the paper's is the
  one to write to. The paper's institution also helps the card tell their
  Scholar profile from a namesake's.
  Anything else set there, an address or a date, is kept above the
  abstract as it is.
- **Links.** The PDF's own links out — a project page, a repository, an
  email address — are links in the text, opening in a tab of their own; an
  address broken across two lines is one link. An address written out in
  a PDF that never made it a link is made one too. The boxes a PDF draws
  round its links are not drawings, and do not make a figure of the text
  they frame.
- **Figures.** A line that says *Figure 3.* is a caption — or *Fig. 3*
  with the caption straight after it and no stop, where the label is set
  in a face of its own, as Springer sets it in a bold sans (whose font
  names say nothing of weight, so the change of font is what tells), and the figure is
  everything between it and the running text on the far side of it — the
  drawings, the axis labels, the legend, the other panels — in the
  caption's column, and near the drawings: text beside it in the other
  column, a bold abstract say, is never the figure's. That region is
  painted from the page itself, at twice its size, and shown as an image
  under its caption, so a plot looks exactly as it was typeset. The labels
  inside it are in the picture, not the text. A figure is as large as what
  is shown of it: a drawing clipped to a smaller box, or its background
  drawn larger than the figure, reaches no further than the clip, and never
  over the paragraph or the heading above it. A figure captioned in the
  margin beside it is the drawings that start level with the caption's top
  and go on down, panel under panel; one whose caption says, with a "▶",
  that it is over the page is the drawing no caption claimed on the next.
- **Pages set sideways.** A page whose text runs up or down it — a table
  too wide for the page, turned to fit — is read turned the right way, and
  its tables and figures painted from the page turned so.
- **Tables.** *Table 2.* is a caption too — and IEEE's *TABLE IV*, in Roman
  numerals — with the lines it runs on to, and the rows under it are read
  into a real table: cells that overlap horizontally are a column, cells on
  one baseline a row, a heading that spans two columns gets a colspan, and
  a bold cell — the best result in its column — stays bold. A table in
  panels ("A. Component contributions", then "B. …") is read a panel at a
  time, each with columns of its own and its title a row across the table,
  and the note set under a table is kept under it. Cells set closer than
  an em apart are still cells, a header centred over its figures is their
  column, and a table ends where a figure's pictures begin. Cells span as
  the PDF draws them: a heading over several columns — *Candidate
  selection* over CAD, R₃₀ and R̄₃₀ — covers the columns the rule under it
  spans (booktabs's `\cmidrule`), or where none is drawn, the blank
  columns it is set centred over; a label naming a group of rows —
  *Complex* over its *Success* and *Abnormal motion* — covers the rows as
  far as the next rule across the table, rather than leaving blank cells
  that read as the next group's — a label set on two lines between the
  rows it names, "Malicious" over "Developer", being one label, and no row
  to measure the table's pitch by — and so does a label set sideways, turned
  up the side of its rows (*Knowledge*, *Logic*, *Coding*). A caption is
  the table's it is nearest: one set under its table, as NeurIPS sets
  them, takes the table above, not the next one below; and two tables set
  side by side, each over its own caption, are kept apart. A heading cell
  set on two or three lines (*Non-Emb.* over *Params*) is one cell, and so
  is a body cell wrapped under itself; a label running across four columns
  — *Train from scratch (random init)* — spans them. A table in panels is a table a panel,
  each with its own columns. A table with no figures in it — cells of
  O(n · d) — ends its heading at the rule under it. A table captioned in
  the margin beside it is what its rules enclose, with the note set close
  under the last of them; one as wide as the page under a caption as short
  as a column reaches as far as the rules drawn across it; and a line set
  under a table's last rule is its note, not a row. A table of records
  parted by space — a review's table of studies — whose cells run on to
  lines of their own set tight under them keeps each record one row — a
  row with a figure in a column of figures ("5.1.2" in a column of section
  numbers), or with a cell in every column but the labels', being a record
  of its own, never a cell's turnover — and
  so does one whose records are parted by rules, a category over a dozen
  datasets a line — kept a line each; a category and its description cover the rows under
  them. A cell set justified keeps its wide spaces in the cell, not as
  columns, and its broken words mended; and a "-" in a table of words does
  not end its heading. Two tables set one over the other, a caption
  between them, are told apart by the side the paper sets its tables
  on; and a table over a plot drawn in paths ends where the plot begins.
  A heading set centred on two lines beside headings of one ("Context /
  Length" by "Params") is one row, the models' sizes over the rule under it
  included, and a row of the heading with a cell in every column is its
  own. A table that is a box of text between rules — an example prompt,
  "PROMPT", its options under "OPTIONS" — is read as one column, its labels
  heading rows and its lines broken where the box breaks them. A table whose cells cannot be told apart is
  painted instead, like a figure.
  What lies between a table's own rules is the table's, however it is set:
  a label for a group of rows in italics as wide as a line of text (*Our
  reimplementation (without NSP loss):*) is a row, not the text resuming,
  and the rule drawn under the heading ends the heading whatever the rows
  under it hold. A heading set straight under a table, its number an em
  apart from its title — "A.4" / "Compilation Metrics", in a
  bold sans at the text's size — ends the table, and is never read into
  its notes or its last row. A heading cell set level with the gap between two rows of
  the heading (*Model* beside *SQuAD 1.1* over *EM F1*) is the heading's,
  not a panel's title. On a page of nothing but tables — an appendix —
  a table reaches as far as its rules, there being no text to measure by.
  A PDF set with dvips, as the ACL's and many an older arXiv paper's are,
  draws every rule as an image mask a pixel high and wide, stretched to a
  line; those are read as the rules they are, not as pictures.
- **Equations.** A line numbered *(3)* at the column's edge, or set mostly in
  a mathematics font, is display mathematics, and mathematics read glyph by
  glyph out of a PDF is not worth reading — so the equation and the lines a
  fraction or a sum spreads over, in its own column, are painted from the
  page and shown in their place — every line of a display, however much of
  it is set in its scripts ("𝑀 = 72 𝑛layer 𝑑²model"). A year — *(2019)*
  cut from the end of a citation by a justified line's wide spaces — is
  not an equation's number, and the line it was cut from is mended first:
  a justified line stretched until its spaces are wider than an em, in a
  footnote's small type or indented as a paragraph's first line, is one
  line again.
- **Listings.** Lines set in a typewriter face — code, or a prompt; the
  face told by the font's name, Computer Modern's, Latin Modern's,
  newtx's, cm-super's, Courier, Inconsolata and the usual system faces —
  are a listing, kept apart from the text and shown as the paper sets them: a line each, each set in as far as it is on the
  page, its bold labels ("Constraints:") bold, and a line parted by wide
  spaces one line again. One set small at the foot of a page is the
  text's, not a footnote. An algorithm is painted like a figure, under
  its caption, its numbered and indented steps as they are typeset, in
  whichever of the three ways algorithm packages set one: ruled — its
  caption, "Algorithm 1 …", in bold between two rules, its steps under
  them as far as the rule that closes it; boxed — its steps in a frame,
  the caption over or under it or inside it; or plain — no rules at all,
  the caption over or under steps set tight one under another, numbered
  or led by a keyword in bold. And a paragraph that ends a page on a
  colon, "…as the timings show:", goes on over a table at the head of
  the next where it carries on in lower case.
- **Footnotes** also include a line at the very foot of the page led by a
  note's mark, however large it is set; and the bibliography ends at the
  heading after it, so the footnotes of an appendix's first page are its own.
  A note broken off at the foot of one column and carried on at the foot of
  the next, or of the next page — no mark of its own, going on in lower
  case where the one before stopped mid-sentence — is one note.
- **Footnotes** are the small text at the foot of each page, kept small and
  set after the text of that page, one note a mark, a note's own
  mathematics — "q · k = ∑ qᵢkᵢ" — kept in it. Small type at the foot of
  a column under a heading, or with a heading under it — Acknowledgments,
  "Compliance with ethical standards" — is a section set small, and stays
  in the text.

pdf.js parses in a web worker — the worker script is bundled into a `.js`
file of its own, since a static host that does not know `.mjs` is JavaScript
serves it as something else and a worker made from that never starts — and
when the browser will not start the worker at all, the same code is loaded
on the main thread and reads there, slower but the same. When a PDF cannot
be read at all, the notice under the title says why, in pdf.js's words.

`scripts/pdf-reflow.test.mjs` is that layout written down against made-up
pages — among them what an ACL paper set with dvips (RoBERTa, arXiv
1907.11692) taught it: justified footnote lines and indented first lines
cut at their wide spaces, a year taken for an equation's number, a bold
heading broken over two lines, a footnote carried from one column to the
next, small capitals broken at a line's end (*BOOKCOR-* / *PUS*), a
byline whose marks lead its institutions (*§Facebook AI*), a line of text
that begins "Table 7.", a sentence closed before its footnote's mark, and
Computer Modern's ϵ — and what an ACM journal paper set with acmart
taught it: Libertine's faces, a byline of capitals before an institution,
itemize's dashes, a bold line at the head of a page, and a table whose
groups rules part with a label set on two lines; `scripts/pdf-reflow-dvips.test.mjs` writes a
two-page PDF out by hand with its table's rules drawn as dvips draws them,
and reads it back with pdf.js — the rules found, the table's heading and
its italic group label kept, the running head dropped and the heading
words that come round at the head of page after page (*Model*, *MNLI-m*,
each table setting them where its columns fall) kept; `scripts/pdf-reflow-ieee.test.mjs` reads a real IEEE conference paper
(`scripts/fixtures/ieee-two-column.tex`, made up, and the PDF pdflatex made
of it) with pdf.js as the app does — a figure beside the abstract, tables in
Roman numerals and in panels, small-capital headings, links and the byline's
notes; `scripts/pdf-reflow-nips-grid.test.mjs` a byline set as a grid with
a contributions footnote under it, after "Attention Is All You Need"
(`scripts/fixtures/nips-grid-byline.tex`); `scripts/pdf-reflow-nature.test.mjs` a review set as Nature's npj journals
set one (`scripts/fixtures/nature-review.tex`) — no "Abstract", the byline's
places in a footnote, a table set sideways; `scripts/pdf-reflow-springer.test.mjs` a two-column paper set as a Springer
journal sets one (`scripts/fixtures/springer-two-column.tex`) — the byline's
places in a footnote block, captions in the margin, a table across both
columns, a fraction in a line; `scripts/pdf-reflow-neurips.test.mjs` does the same for a
single-column paper set as NeurIPS sets them (`scripts/fixtures/neurips-single-column.tex`,
after MINITRON, arXiv:2407.14679) — captions under their tables, labels set
sideways, tables side by side, boxed links, a clipped figure and a byline
parted by wide spaces; `scripts/pdf-reflow-appendix.test.mjs` an appendix
of tables, listings and an algorithm (`scripts/fixtures/appendix-listings.tex`,
made up) — headings in a bold sans straight under tables,
numbered paragraphs, listings, a prompt at the foot of a page and a ruled
algorithm; `scripts/pdf-reflow-two-column-listings.test.mjs` the same in
the columns of a two-column paper in Times and Inconsolata
(`scripts/fixtures/two-column-listings.tex`) — a ruled, a boxed and a plain
algorithm, and a byline centred across both columns; and `scripts/reflow-smoke.mjs` prints a two-column paper with Chromium
and reads it back through the app — with the worker, and again without it. Inline mathematics stays as the glyphs it
was set in, which is legible for *x* and *n* and not for much more; a scan,
or a PDF whose fonts carry no mapping back to letters, has no text to read,
and the reader says so and shows what it has.

Where there is no PDF to open — no proxy to fetch it through, or no free copy
anywhere OpenAlex or Semantic Scholar can see — or where every copy refused
to hand it over, the reader falls back to the HTML rendering arXiv keeps for
recent papers (ar5iv for older ones), or to the abstract, and says which.

`/api/pdf` is the only route that fetches a URL this app did not choose, so it is
deliberately narrow: https only, never at a private, loopback or link-local
address, every redirect hop checked against the same rules, a size cap, and the
body has to actually be a PDF — which keeps it from being a general-purpose proxy
and catches the publisher who answers a sign-in page instead of the paper.
`scripts/pdf-proxy.test.mjs` is those rules written down (`npm run test:api`).

## Papers behind a login: signing in with your institution

IEEE, ACM, Springer, Elsevier and the rest hand their PDFs to a browser that has
signed in through a university, and a web page to everyone else. The proxy is
everyone else. It asks for the paper anonymously, gets the sign-in page, refuses
it — a page is not a PDF — and the result says so:

> Added, but the file is not in Drive: None of the 2 known copies of this paper
> would hand over a PDF (tried IEEE ×2) — IEEE asks for a sign-in.

Nothing the app's own page can do changes that. It may *open* the publisher in a
new tab, and if you are signed in there the PDF shows — but it may not *read* what
comes back, cookies or no cookies; that is the browser's cross-origin rule, and it
is the same rule that made the proxy necessary in the first place. So the sign-in
has to happen where the fetching happens: on the proxy.

That is what the offer under the result does. **Sign in at ieeexplore.ieee.org
with your institution** opens a real browser window — Chromium, on the machine
the proxy runs on — at the publisher's own page for the paper, where the
*Institutional Sign In* link is. Sign in there the way you would anywhere:
pick your institution, log in with its account, come back to the paper. Then
close the window, or press **I have signed in**, and the reader asks for the
paper again — and this time the proxy asks through that signed-in browser,
which is what turns the page into the file. It is saved to Drive and opened
like any other — the copy fetched after the sign-in, not a second download —
and from then on the paper opens on that copy: Drive is asked before the
publisher is, so the sign-in is for the first open only.

The session is kept in a browser profile of the proxy's own (`~/.reader/browser-profile`,
or `READER_PROFILE_DIR`), so the next paper from the same publisher needs no
sign-in: a copy that comes back as a login wall is retried through the profile
before anyone is asked. **Settings → Institutional access → Forget sign-ins**
deletes the profile and every session in it. Nothing is written anywhere else,
and no cookie ever reaches the page.

**It needs the proxy on your own machine.** A window has to open on a screen, and
the Cloudflare Worker has none — so from the Worker the same result offers the
other way in, the browser inside the reader (next section), which the Worker
can do with Cloudflare's own browser. The site on GitHub Pages does not have to
be rebuilt to use it:

```bash
git clone https://github.com/saurav717/reader.git && cd reader
npm install          # with the Chromium: that is the window
npm run build
npm start            # http://localhost:8080
```

then paste `http://localhost:8080` into **Settings → Paper proxy** on the site
and press **Test it**. The site keeps talking to Google for Drive as before; only
the fetching moves to your machine, and the proxy answers the site's origin by
name (`ALLOWED_ORIGINS`, comma-separated, extends the list). Settings shows
whether the proxy it is talking to can open a window, and why not when it cannot
— Playwright not installed, no Chromium, no display.

Two things worth knowing. If a sign-in page refuses the browser as "not secure"
— Google-backed institutional accounts sometimes do this to a Chromium that is
not Chrome — run the proxy with `READER_BROWSER_CHANNEL=chrome` (or `msedge`) and
it uses the browser you already have, with a profile of its own. And a sign-in
only gets what your institution subscribes to: a publisher that still answers
with a page after you have signed in is one your library does not have, and the
result says that too.

For IEEE specifically the landing page never links the file, so a signed-in
fetch asks IEEE's stamp endpoints for it by article number; for everyone else
the page's `citation_pdf_url` — the tag publishers put there for Google Scholar
— is followed to the file. `scripts/access.test.mjs` pins both.

### A browser inside the reader: sign in without a screen on the proxy

The window above needs the proxy's screen to open on, and the proxy is not
always on a machine with one — a server, a container, a laptop in another
room. The same offer has a second form that needs no screen at all. Under a
result that came back walled, **Browse to ieeexplore.ieee.org and sign in
here** opens **a browser in the PDF pane**, where the paper would be:

![the browser in the PDF pane: a toolbar with the address and a "Fetch the PDF from this page" button, the publisher's page below it, and chips for the other copies underneath](mini-browser.png)

It first asks where to go — every site the paper is published on, the one
that asked for the sign-in first, at its landing page since that is where
the institutional sign-in link is; Google Scholar's page for the paper, for
copies no index lists; or any https address typed in, your library's portal
say. The chosen site opens in the proxy's own Chromium, **headless**, and
what that page shows is streamed into the pane as pictures — Chromium's own
screencast, a JPEG whenever something changes — while what you do to the
picture goes back: clicks, scrolling, keys once the page has been clicked,
text pasted in. Sign in there the way you would in any browser; the
institution's page, the password box, the two-factor prompt all appear where
the paper will. The address bar and the back, forward and reload buttons are
the ones you would expect, and the chips under the page jump to the other
copies.

Then one of two things gets the file:

- **The browser meets the PDF.** Click the publisher's *PDF* link once
  signed in, or open a link that is the file, and the moment the proxy's
  browser meets a PDF it keeps the bytes, closes itself, and the reader opens
  the paper on them — *PDF from the browser here* under the title — and
  saves them to Drive like any other copy. Headless Chromium does not show a
  PDF so much as download it, and this is that download, caught.
- **Fetch the PDF from this page**, for a landing page that only links the
  file. The proxy follows the page to its file the way the signed-in retry
  does — the `citation_pdf_url` tag, IEEE's stamp endpoints, the links the
  page shows once rendered — with this browser's cookies.

And **Signed in — try the copies again** closes the browser and asks every
copy again, which now goes through the sign-in just made: it is the same
profile as the window's (`~/.reader/browser-profile`), so a sign-in made
either way holds for both, and for the next paper from that publisher.
**Settings → Institutional access → Forget sign-ins** deletes it as before.

Whichever of the three gets the file — met by the browser, fetched from the
page, or the copies tried again — it goes to Drive like any other copy, and
the next open of the paper reads it from Drive rather than asking the
publisher again. (It used not to, for the copies tried again: the failure
that came first had already queued the paper's save, with the metadata and
nothing else, and the copy that arrived after the sign-in was shown but never
sent. Now a file that arrives on a later attempt goes up whatever was queued
before it.)

It needs a proxy with a browser to drive, and nothing else — no `DISPLAY`,
no window, no pop-up — which is either of two:

- **The Node proxy with a Chromium**: `npm install` without
  `PLAYWRIGHT_SKIP_BROWSER_DOWNLOAD`, or `READER_BROWSER_CHANNEL=chrome`. On
  your own machine or on a server with no screen, pointed at from Settings.
- **The Cloudflare Worker, with Cloudflare's own browser.** Browser Rendering
  is a headless Chrome that Cloudflare runs and a Worker drives, and it is on
  the free plan (with a daily allowance of browser minutes; the Workers Paid
  plan has more). `wrangler.toml` binds it as `BROWSER`, so `npm run
  deploy:worker` is all it takes — and then the site on GitHub Pages signs in
  to a publisher with nothing running anywhere of yours. A Durable Object
  (`worker/browserSession.js`, bound in `wrangler.toml` too) holds the one
  connection to that browser for the session's life and streams Chrome's
  screencast into memory, so a frame or a click costs a few milliseconds
  rather than a fresh connection each; the app carries a session token on
  each request, and if the object is evicted while idle the next request
  reconnects to the same browser. (`worker/browse.js` is the same thing
  without the object, reconnecting per request: slower, and only the
  fallback.) Cloudflare rations browsers rather than requests — on the free
  plan a few new browsers a minute, three alive at once, and ten minutes of
  browser time a day; the Workers Paid plan has hours a month — so the
  object starts one only when it has none: picking another site points the
  open browser at it, a page the site closed is replaced by a new page in
  the same browser, a session left idle by an eviction is adopted rather
  than replaced, and so is any session of the account's that nothing is
  connected to; and closing the pane keeps the browser for most of a
  minute — blank, for the next open to point at another site, since
  picking another site or trying the copies again is so often what
  follows — before it is closed for good, as it is two minutes after
  anyone last looked at an open pane.
  Before it asks Cloudflare for a browser it asks what Cloudflare will
  allow (`puppeteer.limits()`: how many are alive against how many may be,
  and whether another may be started this minute, and if not, in how
  long). A minute's allowance spent is waited out for exactly the time
  named, with the request held, rather than asked again every few seconds
  — a refused ask may count against the minute the way an answered one
  does, so the old way could keep the minute spent on its own. A full
  house — every browser it allows alive and held by something — is looked
  at again every few seconds for one that has come free. After most of a
  minute of that the refusal is shown: *Cloudflare would not start another
  browser just now*, followed by which limit it was and how long until
  another try, with Cloudflare's own words on the end. The pane counts that
  wait down and tries again on its own, twice, before leaving it to you.
  The connection to a session is made by the Worker itself rather than
  by `puppeteer.connect`, for two things that does not do: an ask over
  the protocol that gets no answer fails in thirty seconds rather than
  Puppeteer's three minutes, on every call on a page and not only the
  connection; and when the first ask over a fresh socket fails, the
  socket is closed. Cloudflare accepts the socket for a session whose
  Chrome has stopped answering, and a session with a socket open is
  alive, held, and spending the day's browser time until Cloudflare's own
  cap ends it ten minutes on — which is how one such session spent a
  whole day's allowance before anyone had pressed a card.
  Every step of opening has a deadline of its own — a look at Cloudflare's
  sessions or limits, a connection to a session, a start, taking the
  browser, the first picture, and the whole open at a minute and a half —
  because Puppeteer waits three minutes for any answer over the protocol
  and Cloudflare will accept a connection to a session whose Chrome has
  stopped answering, so without them a click could leave *Opening the
  proxy's browser…* spinning for minutes with every click after queued
  behind it. A step that runs out is answered with what took too long,
  the session it was on is left alone for a few minutes, the connection
  let go, and the next click starts afresh; the app gives up on its side
  after two minutes with a sentence saying where to look.
  The day's browser time being spent is told apart from a minute's:
  Cloudflare refuses both with the same code, but its words differ, and
  when they say the day is spent the refusal says so at once, with no
  wait to count down, since none short of tomorrow cures it. Its words
  do not always differ — *Rate limit exceeded* has been all it said with
  the day spent — so a refusal that its limits contradict (a start
  allowed, nothing to wait for, room for one more, and refused all the
  same) is looked at once more and then said to be most likely the day's
  time, with no countdown either; the Browser Rendering page of the
  Cloudflare dashboard shows today's use and settles it.
  `/browse/status` on the Worker shows what the object holds and what
  Cloudflare last said its limits were, which is the place to look when
  it keeps refusing or hangs: `held` and `page` say whether a browser is
  held and has a page, `opening` how long an open has been in flight,
  `avoiding` which sessions would not answer lately, `lastError` what
  last went wrong and when, `log` the last twenty things that happened
  (kept in the object's storage, so an instance started after an eviction
  still has them), and `browsers` the limits — three
  alive and none free means something is still connected to each (a pane
  open in another tab, or the last connection not yet let go — each is
  freed a minute and a half after whatever drove it disconnects); no new
  browsers allowed and no time named, for longer than a minute, means the
  day's browser time is spent, and the Node proxy on your own machine —
  which has no such limit — or the Workers Paid plan is the way on. The
  bare *Unable to create new browser: code: 429* is the same refusal from
  a Worker deployed before this reuse, and `npm run deploy:worker` brings
  it up to date. The sign-in outlasts the browser session
  only where the Worker has somewhere to keep its cookies: bind a KV
  namespace as `SESSIONS` (the `[[kv_namespaces]]` block in `wrangler.toml`)
  and they
  are saved when the browser closes or hands over a file, restored when the
  next one opens, and used to retry a login wall on `/pdf` — which is also
  what **Signed in — try the copies again** and **Forget sign-ins** act on
  there. Without it, the button is not shown and a sign-in lasts the session.
  They go back into a fresh browser in one protocol call for the lot
  (`Network.setCookies`), and are read from KV while the browser is being
  got rather than after: a sign-in through an institution leaves a hundred
  cookies and more, and putting them back one `page.setCookie` at a time —
  two round trips to the browser each — was ten seconds gone before the
  page was asked for, and *putting the sign-in back took longer than 10
  seconds* at every open, with no browser ever shown. A restore that fails
  or runs long now costs that sign-in and not the open: the page opens,
  `/browse/status` says the sign-in was not put back, and the person signs
  in again where they need to.

Settings says which of the forms the proxy it is talking to can do.

The pictures come over one WebSocket from the Worker (`/browse/stream`):
its session object pushes each status the moment something is newer than
what the pane last got — a frame as Chrome paints it, the URL, a PDF met
— and takes input off the same socket, so a scroll or a keystroke never
waits behind a frame, and a frame never waits for a round trip. From the
Node proxy, or a Worker deployed before the stream, the pictures are
polled instead: one request the proxy holds until there is a newer frame
or something else has changed, then the next — one frame a round trip,
which is what made the pane from the Worker feel slow. Either way a page
nobody is doing anything to costs one held connection and no traffic.
Input is not waited for either: the Worker's session object used to
apply each event with Puppeteer and wait for the browser to take it before
the next — a click two round trips to the browser, a scroll two more, and
the pane's next batch behind the answer — which, from an object far from
its browser, was most of a second a scroll. Now every event in a batch
goes down the wire at once, in order, over the page's own DevTools session
with the mouse's state kept in the object, and the pane hears back at
once; a scroll waiting to go takes the next scroll's distance onto its
own. The object itself lives where its first request came from, near the
person; with the browser at Browserless that is far from the browser, and
`BROWSER_SESSION_LOCATION` in `wrangler.toml` (`wnam` for San Francisco,
`weur` for London or Amsterdam) makes a new object next to it, leaving
the pane's own hop as the only long one. One page is open at a time, it is
closed when the reader leaves it, and the proxy closes it itself after five
minutes with nobody watching. Only a POST from this app can open, drive or
close it — a page on another site could otherwise steer a signed-in browser
on somebody's proxy — and it opens only https addresses, never a private
one, and refuses to follow a link a page shows into the proxy's own network.
`READER_BROWSER_ARGS` passes extra flags to that Chromium (`--proxy-server=`
on a machine behind one), split the way a shell would.
`scripts/browse.test.mjs` pins what it refuses and how a click on the
picture is read.

#### A site that checks for a person first

Some sites put a check in front of the file — academia.edu's downloads sit
behind Cloudflare's, the page that says *Performing security verification*
and, when it is not sure, shows a box to tick. In the pane that page is the
site's page like any other: the status line under it says so by name, and
the box, if one appears, is yours to click. When the check passes the page
follows on to the file on its own, and the browser meets the PDF as above.

Two things make that work, and both are the browser's own standing. The
browser presents itself as what it is: its user-agent string and the
client-hint headers Chrome sends beside it describe the same browser. (It
used to be given a user-agent string typed in by hand, and a string on its
own is worse than the truth — Chrome answers an override that comes without
client-hint metadata by sending no `Sec-CH-UA` headers at all and an empty
`navigator.userAgentData`, and a browser whose string and hints disagree is
the one thing a check is sure about. Cloudflare's never showed the box; it
looped.) And the file is fetched by the page that was let in: the clearance
a check grants is a cookie bound to the browser that earned it, and a
request from anywhere else carrying that cookie is challenged again and
answered with the check's page, not the file. So *Fetch the PDF from this
page* and the collection of a PDF the browser met both ask the page to
`fetch()` the file itself first, with its own cookies, and fall back to the
proxy's own fetch — with the cookies copied over, following the page's
links — only for a URL the page may not read.

What no proxy can promise is that the check passes. It is the site's call,
made about the browser and the network it comes from — and **from the
Worker, Cloudflare's check never passes, by Cloudflare's own design.** The
browser the Worker drives is Cloudflare's, and Cloudflare tells every site
it protects that requests from its rendering browsers are bots, whatever
the browser looks like and whoever is behind it — its documentation says so
in as many words, and offers a WAF skip rule to a site that wants to let
them in, which academia.edu has no reason to write. So the box ticks,
the widget says it is verifying, the page reloads, and the box is back:
not a failed solve but a refused visitor, and no number of ticks changes
it. The pane says so rather than letting anyone find out by ticking. The
proxy notices the check from the response itself — Cloudflare marks every
challenge page it serves with a `cf-mitigated: challenge` header, which is
surer than the page's title — and counts how many times it has come, and
how many of those after the person did something to the page, which is
what a check coming back after the box was ticked looks like. The status
carries that (`check`) and whose browser it is (`where`), and the line
under the page is worded from both: from the Worker, that the check is
Cloudflare's and so is the browser, and is not expected to pass from
here; from the Node proxy, that the box is theirs to tick, and, if it
comes back after a tick, that the site is refusing this browser. Either
way the line ends with the way out — **Open it in a tab of your own**,
where your own browser passes such a check without noticing, and the
file dropped on the paper — and the two other ways in still stand: the
Node proxy on your own machine, whose Chromium and address are yours, or
the drop-in itself. `scripts/browse.test.mjs` pins the header, the
counting, and the words.

It is not one site's quirk: every site that puts Cloudflare's check in
front of its files — academia.edu, Europe PMC, and more each month —
loops the same way from the Worker's browser, and the proxy's plain
fetch of the file meets the same check first. So `/pdf` looks for the
same header on what comes back, and answers a check as a check
(`botCheck`, with `where` the fetch was made from) rather than as a
login wall a sign-in would get past: from the Worker the reader then
says, under the failure, that the check is Cloudflare's and the Worker's
requests never pass it, and puts the file's own URL on the drop-in for a
tab of your own; from the Node proxy the sign-in offer stands, since a
window on your machine, or the browser in the pane, passes such a check.
`scripts/pdf-proxy.test.mjs` pins both answers.

#### Through Browserless, from the Worker

The way round that needs nothing of your own running anywhere is a browser
that is neither Cloudflare's nor yours. [Browserless](https://www.browserless.io)
runs Chromiums on addresses of its own and speaks the same DevTools protocol
over a WebSocket that Cloudflare's browser does, so the Worker can drive one
of those exactly as it drives Cloudflare's — the same session object, the
same screencast into the pane, the same fetch of the file by the page that
was let in (`worker/browserless.js`). What changes is whose browser it is,
which is the one thing such a check is about: from a browser on an address
of its own the box, when one appears, is yours to tick, and the tick counts.

It is opt-in, and a fallback. Make an account (the free plan has some
thousand units a month; a session is a unit per half minute), take the API
token from its dashboard, and give it to the Worker as a secret:

```bash
npx --yes wrangler@4 secret put BROWSERLESS_TOKEN    # then npm run deploy:worker
```

With the token set, the Worker still opens Cloudflare's free browser first
for every site, and only when a page comes back as Cloudflare's check —
the `cf-mitigated: challenge` header, seen by the session object from the
page's own response — does it hand the session over: a browser at
Browserless is started, given the sign-in's cookies, pointed at the same
page, and Cloudflare's is closed, with the pane's token unchanged so the
pane carries on as it was. The line under the page says what is happening
while it does, and then whose browser it is. The host is remembered for a
week, so the next paper from academia.edu opens at Browserless straight
away rather than meeting the check first. `/pdf` does the same for a file
asked for plainly: a fetch answered with the check is asked for again from
a Browserless page, which passes the checks that need no box on its own
and hands the file back — most do, from a real browser on an ordinary
address — and one that needs a person is reported as met *there*, with
the host remembered, so that **Browse to a copy** opens the pane at
Browserless with the box ready to tick. A Worker with the token and no
`[browser]` binding uses Browserless for everything.

Three optional settings go in `wrangler.toml` as plain vars, beside the
secret: `BROWSERLESS_URL` picks the region (`wss://production-sfo.browserless.io`
is the default; `-lon` and `-ams` exist), `BROWSERLESS_PROXY = "residential"`
makes the browser leave from a home address, which such a check likes
best and which Browserless meters by the megabyte on top of the browser
time — try without it first, and turn it on if the box keeps coming back
after a tick — and `BROWSERLESS_COUNTRY` picks that address's country.
A browser at Browserless is closed the moment the pane closes rather than
kept for the next open, since its time is what is metered and starting
one is not what is rationed there; and a Browserless session cannot be
reconnected to, so a session object evicted mid-page starts afresh. A
session runs **two minutes on the free plan**, which is that plan's cap
on session time and so the default asked for: enough to tick a box and
have the file follow. When it is up the pane closes and says why, and
the site is a click away from opening again — at Browserless straight
away, since the host is remembered, though a check passed in the session
that ended does not carry over. A click split across the hand-over — the
press on Cloudflare's page, the release on Browserless's — is let pass
rather than failing the batch, since Puppeteer keeps the mouse's state
per page; the next click is whole. A paid plan allows longer, and `BROWSERLESS_SESSION_MS`
raises the ask; a session asked for longer than the plan allows is
refused before any browser starts, with the cap in the refusal, and the
Worker asks again at that cap rather than giving up.
Browserless's own refusals — a bad token, say — come back in its words, in
the line under the page and in `lastError` on `/browse/status`. One of them
is a wait rather than a fault, and is treated as one: *429 Too Many
Requests* is its browsers all being in use (the free plan has one), or one
asked for too soon after the last, and a session of the account's is most
likely still running — the last pane's, closed a moment ago and not yet
gone, or a copy `/pdf` is fetching through Browserless, whose session runs
until the file is had or its time is up. The Worker hands that up the way
it hands up Cloudflare's rate limit, and the pane counts twenty seconds down
and tries again on its own, twice, with Browserless's own words (the page's
title, not its markup) under the countdown. Two things in the reader keep
that slot free for the pane: the copies are asked one per site at a time,
so two copies at academia.edu are not two sessions at Browserless; and
opening the pane while the copies are still being asked stops them — the
download nobody is waiting for is cancelled, not merely left — and asks
them again only if the pane closes without a file. To take the Worker out of the picture and ask
Browserless from your own machine, at the same address the Worker uses:

```bash
BROWSERLESS_TOKEN=… node scripts/browserless-live.mjs https://www.academia.edu/download/78156473/10.pdf
```

says whether Browserless gave a browser, whether the page came as the
check, whether the check passed on its own, and what the page is showing,
and leaves a picture in `browserless-live.png`. `scripts/browse.test.mjs`
pins the address it connects at (never with the token in a log), the
hand-over, the memory, and what `/pdf` does with the file; `scripts/pdf-proxy.test.mjs`
pins the answer when Browserless met the box too.

#### PubMed Central, the way it means programs to be asked

One family of such sites has a way round that needs no person at all.
A paper's PubMed Central copy is offered by the indexes as a page on
ncbi.nlm.nih.gov or europepmc.org, and both put a check in front of an
anonymous fetch — Europe PMC Cloudflare's, NCBI its own. But both keep
interfaces meant for programs, with no check on them: NCBI's [OA Web
Service](https://www.ncbi.nlm.nih.gov/pmc/tools/oa-service/) names, for
every article in the open-access subset, the PDF on its FTP host — which
serves the same paths over https to anyone — and Europe PMC's REST API on
ebi.ac.uk turns a PubMed id into a PMC id. So when a PMC or Europe PMC
URL will not hand over its file, `/pdf` asks the OA service for it
(`server/pmc.js`) and serves that instead, on either proxy; an article
outside the open-access subset is answered as before. No checking site
is fetched twice, and every step asks a service that expects to be asked
by a program, so a refusal is an answer rather than a wall.

#### OpenReview, from its API, signed in

OpenReview answers a fetch of a paper's PDF on openreview.net with a 403
and sends a browser to a check of its own: `/challenge?redirect=/pdf?id=…`,
*Verifying your browser*, with Cloudflare's Turnstile box inside. It is not
Cloudflare's challenge page, so it carries no `cf-mitigated` header, and
the pane used to take it for an ordinary page. But the box is Cloudflare's,
and from the Worker's browser it never passes. It ticks, says
*Verification hiccup, retrying…*, and comes back, as often as anyone ticks it.

OpenReview's API is where programs are meant to ask: `api2.openreview.net`
for current venues, `api.openreview.net` for older ones, a note's PDF at
`/pdf?id=…`. Since September 2026 the check stands in front of that too.
An anonymous request answers `403 ChallengeRequiredError`, from a home
address as from the Worker. A signed-in one does not. The check page says
as much (*Have an OpenReview account? Sign in to skip this check*), and the
API signs a program in the way OpenReview's own Python client does: `POST
/login` with an email and a password, and a bearer token back. So give the
proxy an OpenReview account:

```bash
npx --yes wrangler@4 secret put OPENREVIEW_USERNAME   # the account's email
npx --yes wrangler@4 secret put OPENREVIEW_PASSWORD   # then npm run deploy:worker
```

(or the same two names in the environment of the Node proxy). `/pdf` then
signs in to each API once, keeps the token for as long as the Worker
instance lives, signs in again when a request says the token has expired,
and asks the API for any OpenReview URL: the file, the forum, an
attachment, or the check page itself, whose `redirect` names the paper
(`server/openreview.js`). A note the current API does not have is asked
of the old one. The Worker never asks openreview.net itself, which only
ever answers it with the check. When the API will not hand the file over,
the failure says what each host answered, and, when that was the check
and no account is set, which two secrets would get past it. The account
only reads papers, but it is yours, and anyone who can reach the Worker's
`/pdf` fetches OpenReview papers as you: a spare account is the tidy choice.

In the pane, OpenReview's check page is known as a check by where it is
(`challengedHost`). A pane that lands on it, or on an OpenReview file, has
the proxy ask the API, so the paper opens with nobody ticking anything,
and *Fetch the PDF from this page* on a forum does the same.

The check itself is not left running. From Cloudflare's own browser its
box says *Success!*, *Verifying…*, and OpenReview sends the browser back
to the check — round and round for as long as the pane is open, spending
the day's browser time. So the pane stops it (`endlessCheck` in
`src/lib/browse.ts`): in the Worker's browser at once, in any other once
the check has come three times running. It closes the proxy's browser and
says so. Then it waits on the API ask, and if that fails too it offers the
file from a tab of your own, dropped on the pane. Each ask of the API — the
sign-in, and the file, body and all — has thirty seconds to answer. Before
that deadline an API that stopped answering held the request open until the
browser gave up, and Safari says only *Load failed*. A connection that
breaks mid-file is now said as that, too.

`scripts/pdf-proxy.test.mjs` and `scripts/browse.test.mjs` pin the URLs
it reads, the order it asks in, the sign-in and its renewal, and the words.

### With only the Worker: hand the file over yourself

The Worker will never sign in for you, but the page can take a file from you.
Under the same result — and in the reader, when a PDF fails to load — is the
other way through: **open it at ieeexplore.ieee.org** in a tab of your own,
where your institution's sign-in already holds and the PDF simply shows,
download it, and **drop it on the result** or choose the file. It is checked to
be a PDF (a sign-in page saved as `.pdf` is refused), goes up to the paper's
folder in Drive, and the paper opens on it, with *PDF from your file* under the
title. Nothing leaves the browser except to Drive, and no proxy is involved at
all — which makes it the route that works from the site on GitHub Pages as it
is, and from any publisher, IEEE or not.

## How highlighting works

A highlight is stored as the quoted text plus 32 characters either side, not as a
character offset (`src/lib/anchor.ts`). That way it survives a re-render, a switch
between the HTML and abstract views, and a new arXiv version of the same paper. The
numeric offset is kept only to break ties between several identical quotes. When a
quote genuinely cannot be found, the note is kept and flagged rather than dropped.

The same highlights are drawn on the PDF's own pages. There the quote is looked
for in the text of the whole PDF, as letters and digits only — the PDF's text
layer runs lines together, keeps a word's line-break hyphen and writes ligatures
as one character — and a passage running onto the next page is marked on both
(`src/lib/pdfMarks.ts`). A highlight made on the PDF is found in Reflow mode the
same way, so either mode shows what was marked in the other, and both are saved
with the paper to Drive (and GitHub) as one annotation list.

In the reader, in Reflow or PDF mode: select text, then click a colour or press
`1`–`4`; `U` (or the **U** button) underlines it with a plain black line — no colour to pick;
`N` highlights and opens a note. A mark's **U** in the highlights pane turns a
highlight into an underline and back. `H` — or `⌘⇧\`, which works while typing too — opens and
closes the highlights and notes; see
[Notes beside the page, or in a window](#notes-beside-the-page-or-in-a-window).
`⌘K` / `Ctrl-K` opens the palette, which searches your library and arXiv together.

## Who wrote it, and what it cites

Rest the pointer on an author's name under the title and a card opens with
who they are: where they were when they wrote this paper and where they are
now, their citations, h-index, i10-index and paper count, the topics they
work on and their three most cited papers, with links to their **Google
Scholar profile**, ORCID and OpenAlex, and to every paper of theirs in
Discover. The person is found through the paper's own record at OpenAlex,
which names each author by id, so two people with one name are not
confused; only when OpenAlex has no record of the paper is the name looked
up on its own, and the card says so. The Scholar profile is asked of the
proxy — Scholar sends no CORS headers — and among several profiles with the
name, the one at the institution OpenAlex names is taken ("MIT" and
`mit.edu` count as Massachusetts Institute of Technology); its citation
count, verified email and interests go on the card. Without a proxy the
link is Scholar's own search for the name.

OpenAlex's own record of a paper can still name the wrong person: its
disambiguation now and then files a paper under a namesake, or folds two
people into one record — *How to Win Friends and Influence People* (1936)
under an engineer in Wellington publishing since 1999. So a record is
checked before anything from it is shown. One whose papers come in runs
thirty years or more apart, with nothing between, is more than one person;
one with next to none of its work in the fields this paper is in is someone
else. Either way the card shows none of it — not its counts, institution,
topics or papers — says which record it set aside and why, and takes a lone
Scholar profile with the name for a namesake's rather than theirs (among
several, the one at the paper's institution is still taken).

Beside Scholar, the card looks for the person through the paper at **Open
Library**: a book with the paper's title and an author of the name leads to
that author's record there, and from it to their **Wikipedia** page and
**Wikidata** item. Their full name, when they lived, who they were and their
other books go on the card, with a link to each page. Going by the paper
rather than the name is what keeps a namesake out. With no Scholar profile
the card says so, and lists the other pages it found. Found nowhere at all —
not on Scholar, OpenAlex, ORCID, Wikipedia or Open Library — it says that,
and lists the other works published under the name, with a warning that
some may be a namesake's. `scripts/authors.test.mjs` pins these rules.

Rest it on a citation — `[12]`, `[3, 5–7]`, `(Vaswani et al., 2017)`,
`Vaswani et al. (2017)` — and the card shows the entry as the bibliography
prints it at once, then the paper it is: title, authors, venue, year, how
often it is cited and its abstract, with its PDF, arXiv page, DOI and
Scholar a click away, **Add or read** to find it in Discover, and **In the
bibliography** to go to the entry (in the book it turns to the page). A
citation of several papers has a tab for each. The bibliography's own
entries open the same card when the pointer rests on one a little longer.
A tap does what the hover does, where there is no pointer to rest.

The journal or conference over the title opens a card of its own: its name
as the index writes it, the publisher and country, where in it the paper is
(volume, issue, pages, the day it came out), its h-index, two-year mean
citedness, papers and citations at OpenAlex, and whether it is open access.
For a conference it adds the meeting the paper was presented at — where and
when — read off dblp's record of that year's proceedings (`…, NeurIPS 2019,
December 8-14, 2019, Vancouver, BC, Canada`), and failing that from
Wikidata's item for the meeting. Under it are the pages worth opening: the
homepage, that year's site and proceedings, dblp, Wikipedia, the ISSN
record, SCImago's rank of a journal, OpenAlex and Scholar's list of venues.
See `src/lib/venueInfo.ts`, pinned by `scripts/venues.test.mjs`.

Google Scholar's newer layout prints the byline without the dash after the
authors — `S Kiran` in an element of its own, the venue straight after it,
and a bullet before the host — which the proxy used to read as one more
author, `S KiranBrain imaging and behavior`, and `2019•Springer` as another.
The proxy reads both layouts now, and a record saved before is put right
when the library loads (`src/lib/byline.ts`); the proxy's Worker has to be
deployed again (`npm run deploy:worker`) for new searches to come back right
from it, though the reader corrects what an older one sends.

arXiv's HTML rendering links every citation to its entry already. A PDF
has only the text, so `src/lib/citations.ts` finds the citations in it and
marks them, and a bracketed number or a name and year is taken for a
citation only when the bibliography has an entry it names — `[0, 1]` stays
an interval. The marks add elements and no text, so highlights made before
them still land where they were. An entry is found by the DOI or arXiv id it
prints, else by the title read off it, at OpenAlex and then Crossref, and a
search result is taken only when its title is in the entry: a search always
finds something, and a neighbour is worse than nothing. Every answer is kept
for the session, so a card hovered over twice asks once.
`scripts/citations.test.mjs` pins the finding and the reading, and
`scripts/hover-smoke.mjs` hovers over a printed paper's authors and
citations in Chromium.

## The lookup box

Right-click a selection, or use **Look up** on the selection toolbar, which a
trackpad can reach. A card opens with three tabs. Every tab is fetched straight
from the browser from keyless services that send CORS headers, so the card works
on a static host with no proxy at all:

| Tab | Where it comes from | When it has nothing |
| --- | --- | --- |
| Meaning | [Wiktionary](https://en.wiktionary.org), with [dictionaryapi.dev](https://dictionaryapi.dev) as the fallback | says so, and links to Wiktionary |
| Origins | Wikipedia's lede, plus OpenAlex sorted oldest-first and most-cited-first | falls back to the search links below it |
| Comment | your own library | — |

The card never covers the words it is about. When the window leaves a margin
beside the text column that is at least 300px wide, the card sits there, level
with the line, like a note in the margin. Otherwise it opens just below the
selected line, or just above it when the line is near the bottom of the window
(`src/lib/lookupPlace.ts`). A word or a short phrase opens on **Meaning**. A
longer passage opens on **Comment**, since that is what a right-click on a
sentence is usually for. The arrow keys move between tabs.

**Meaning** asks Wiktionary and the Free Dictionary at the same time:

- **Wiktionary's senses win when it has any.** It carries far more terms of art
  than the Free Dictionary. The Free Dictionary still lends its pronunciation
  when it has one.
- **Word forms are followed.** Wiktionary files *models* as "plural of model",
  and the card shows *model*'s entry, saying so. For the Free Dictionary, which
  files a word under one form only, the likely dictionary forms are tried
  (*encoding* → *encode*, *trained* → *train*).
- **A two- or three-word phrase is asked about whole first.** Wiktionary has
  *neural network* and *gradient descent*. The card then falls through to the
  phrase's first word, and chips pick any other word.
- **"No entry" and "no network" read differently.** The card only says no
  dictionary could be reached when both failed.
- **Answers are kept for the session.**

The comment tab writes a real highlight as soon as there is something to attach it
to — a colour you pick, or the first character you type — so the passage is marked
up while you are still writing, and the comment lands in the Highlights pane and in
the Drive sidecar like any other note. **Discard** removes it again.

None of it is a term-of-art oracle: the dictionaries have nothing to say about
"attention head", and OpenAlex's oldest match for a phrase is the oldest thing it
has indexed, which is not always the thing that coined it.

## Ask AI

(It was called *Ask Claude* until DeepSeek joined Claude behind it; the site
now runs on Gemini, and Claude is a key of your own.)

A chat window that floats over whatever you are reading, in the manner of Cluely:
glass rather than a panel, so the paper stays visible through it, and it reads your
screen before it answers, so there is nothing to paste.

![the Ask AI window over a paper, answering a question about a selected sentence](ask-claude.png)

The pill in the row above the conversation — the maker's mark and the model's
name, beside **History** and **New chat** — names the model that answers the
next question. It opens a menu of every model as cards, greyed where a key is
missing, and can be changed between one question and the next; the
conversation so far goes to whichever answers. It is quiet until pointed at,
and nothing sits under the box but the box, which names the model itself —
*Ask DeepSeek Flash about this paper…*; ↵ sends, ⇧↵ makes a new line.

### It sees the page you are on, and knows its way round the app

What goes with a question is not only the paper. Wherever you are — Home, the
Library, a project's Overview, Workspace or Logbook, the Playground, the
Calendar, Settings, the Discover or Notes panel, a dialog — the rest of the
window is read off the page as you would read it, top to bottom: headings,
text, each button, tab and menu with whether it is on, open or disabled, and
each field with what is typed in it (`pageOnScreen` in `src/lib/screen.ts`).
Only what is in view goes, and never the chat window itself. With a paper
open, the paper's column and the Explain page are left out of it, because
they already go in blocks of their own, with the PDF's pages and the figures
as pictures and the Colab notebook cell by cell. Password fields, fields named
for a key or token, and anything in the text shaped like an API key are
withheld.

The model is also given a map of the app — its pages, panels and keys, and
how to find, read, explain, implement and run a paper, and run a project — so
*how do I share this project?* or *what does this setting do?* is answered
with the button to press, named as it is on your screen. **The rest of the
page** under ⚙ switches it off. How it all works, step by step, with the
block as it is sent and what it costs, is in `docs/ask-page.pdf`;
`scripts/ask-page-smoke.mjs` runs the whole thing against the real app.

### Choosing a model: Claude, DeepSeek or Gemini

The picker at the top of the window lists every model, grouped by who runs it:
**Gemini** 3.1 Pro, 3.8 Flash and 3.5 Flash-Lite from Google — the site's own
models, which every picker starts on — then **Claude** Opus 5, Sonnet 5 and
Haiku 4.5 from Anthropic, on a key of your own only, and **DeepSeek V4.1
Flash** — twice, thinking first or answering at once — and **DeepSeek V4 Pro**
from DeepSeek. Explain and Implementation have a
picker of their own, on their start page, so the chat can run on one and the
long pages on the other. **Settings → AI models** holds both choices and every
key in one place.

**DeepSeek is off until the owner turns it on.** DeepSeek's terms let it train
on what it is sent, and Google's Limited Use policy forbids passing anything
that came through Google's APIs to a service which may. So the Worker keeps a
site-wide switch (`worker/deepseekSwitch.js`, `site:deepseek` in `SESSIONS`),
off by default: off, `/health` reports `deepseek: false` and hides the key,
`/ai/deepseek` and a DeepSeek agent job answer 403, the Scholar profile and
contribution readers go without it, and the app takes every DeepSeek model out
of its pickers — a person's own key included — falling back to the default
model. The owner's switch is on **Usage → The site → DeepSeek** (`GET`/`POST
/site/deepseek`, the owner's token to set), but turning it on is locked
(`deepseekAvailable`, 409 on `{"enabled": true}`) until the Worker can run
DeepSeek somewhere Google's data never reaches DeepSeek the company: its open
models as served by Google on Vertex AI, under Google Cloud's terms, which rule
out training. That relay is the planned way to bring DeepSeek back; until it
exists, DeepSeek is simply off. Claude and Gemini are not affected.

**Google Cloud's other models, through Vertex AI.** Beside Gemini, Google
Cloud's Model Garden serves Anthropic's Claude and open models as a service —
DeepSeek, Llama, Qwen and others — and the proxy can offer them on the site's
account too, asked as the owner's service account in the owner's project
(`server/vertexRelay.js`). Nothing of the reader's leaves Google's cloud, which
is also what lets DeepSeek be offered here under Google Cloud's terms, which
rule out training, where DeepSeek's own API is kept off. It takes the
`GCP_SERVICE_ACCOUNT_KEY` the Usage page's Google Cloud tab already uses
(with `roles/aiplatform.user` and the Vertex AI API on) and a list of models
as the Model Garden names them:

```bash
npx --yes wrangler@4 secret put GCP_SERVICE_ACCOUNT_KEY   # the service account's JSON key
# wrangler.toml [vars] — publisher/model[=Label], comma-separated; unset, the current Claude Opus and Sonnet
VERTEX_MODELS = "google/gemini-4-neon=Gemini 4 Neon, anthropic/claude-opus-5-5=Claude Opus 5.5, deepseek-ai/deepseek-v4.1-flash-maas=DeepSeek V4.1 Flash, meta/muse-ember-1.0=Muse Ember|responses"
# |responses marks a model behind Vertex's OpenAI Responses API (Meta's Muse); the Worker turns its stream into chat chunks
VERTEX_ANTHROPIC_LOCATION = "global"   # where Claude is asked; or a region that has it and quota, such as us-east5
VERTEX_LOCATION = "global"             # where the open models are asked; most are global-only
```

`/health` lists them under `vertex`, the pickers show them as **Google Cloud**
with the maker beside each, and the app asks `/ai/vertex/anthropic` for a
Claude (Anthropic's Messages API, read by its SDK) and `/ai/vertex/openai` for
the rest (the OpenAI-compatible endpoint, read as DeepSeek's stream is).

**Gemini on the site's key; Claude on yours.** Gemini runs on the paper
proxy's own key, `GEMINI_KEY`, which never reaches the site. Claude is never
asked on the site's key from the page: its models sit in the pickers marked
*your key*, and come alive when a reader presses **Use my own key** under
Settings → AI models — the key stays in that browser and goes straight to
`api.anthropic.com`. (`ANTHROPIC_KEY` on the proxy is still read for the
owner's own tooling and for `/ai/anthropic`.) Set whichever you have:

```bash
npx --yes wrangler@4 secret put ANTHROPIC_KEY   # the Worker: a key from console.anthropic.com
npx --yes wrangler@4 secret put DEEPSEEK_KEY    # one from platform.deepseek.com (the Usage page's balance reads it too)
npx --yes wrangler@4 secret put GEMINI_KEY      # one from aistudio.google.com/apikey
npm run deploy:worker
ANTHROPIC_KEY=… DEEPSEEK_KEY=… GEMINI_KEY=… npm start   # or the Node proxy
```

The app sends what it would have sent the provider to the proxy's
`POST /ai/anthropic`, `/ai/deepseek` or `/ai/gemini`, with the proxy's token or
the pass from a Google sign-in; the proxy checks who is asking, sends it on with
its key in a header, and streams the answer back (`server/aiRelay.js`,
`server/geminiRelay.js`). Only what Ask AI, Explain and Implementation send is
relayed — the system prompt, the turns, the thinking and output settings, and
the Web button's tools (Anthropic's web search; DeepSeek's two functions) — for
the models the app offers; no other tool can be slipped in to spend the key on
something else. The proxy reads the tokens off the stream as it passes and puts
them on the usage tally itself. On the Worker, `AI_FOR` in `wrangler.toml` says
who may use the keys: `everyone` signed in with Google (what this site ships
with), which spends your accounts on each of them, up to the per-person limit,
or `owners` alone (`READER_TOKEN` and the accounts in `READER_OWNERS`). (`GEMINI_FOR`, the older setting, is still
read for Gemini when `AI_FOR` is unset.) `/health` says which keys it holds —
`"ai": {"anthropic": true, "deepseek": true, "gemini": true}` — and the picker
says what is missing until then: no key on the proxy, or no sign-in.

**Your own key, if you'd rather.** Settings → AI models (and the ⚙ menu in the
window) shows, for Claude and DeepSeek, *on the site's key* with a **Use my own
key** button. Paste a key from
[console.anthropic.com](https://console.anthropic.com/settings/keys) or
[platform.deepseek.com](https://platform.deepseek.com/api_keys) and that
provider's models go straight to its API with it, never through the proxy,
billing your own account. It is kept in this browser's localStorage under its own
name (`reader.anthropic-key`, `reader.deepseek-key`); **Use the site's key**
forgets it and goes back. Someone the proxy keeps its keys from (not an owner,
with `AI_FOR` at `owners`) is told so on their first question and asked for a key
of their own. Gemini is the site's key only.

What to know about DeepSeek:

- **Two models.** The two Flash entries call `deepseek-flash` (V4.1 Flash),
  which reads pictures; **DeepSeek V4 Pro** calls `deepseek-v4-pro`, DeepSeek's
  larger model, which reads text only — no pages or screenshots go to it, and it
  thinks first. DeepSeek retired `deepseek-chat` and `deepseek-reasoner` in July
  2026; a preference or an Explain page saved with either is read as *DeepSeek
  V4.1 Flash, no thinking* or *DeepSeek V4.1 Flash*.
- **Thinking** is `thinking: {"type": "enabled"}` with `reasoning_effort` high
  (low when Explain asks for low), or `{"type": "disabled"}` for the entry that
  answers at once. The reasoning streams as `reasoning_content` and is folded
  under *Reasoning*, the way Claude's thinking is.
- **Pictures.** The pages in view in PDF mode, the figures in view in Reflow
  mode and screenshots go as `image_url` parts holding base64 data URLs. DeepSeek bills each picture at no
  more than 384 tokens, so it sees a page at a lower resolution than Claude:
  small print in an equation can be lost, though the paper's text still goes
  along with every question.
- **No SDK.** The API speaks the OpenAI chat-completions dialect, so
  `src/lib/deepseek.ts` is one `fetch` to `api.deepseek.com`, read as
  server-sent events, with the same `on('text')`, `on('thinking')`, `abort()`
  and `finalMessage()` the rest of the app uses on Anthropic's stream.
  `streamModel` in `src/lib/assistant.ts` picks between the two.
- **Caching** is DeepSeek's own and automatic: the paper leads the system
  prompt, so the second question about it is billed at the cached rate there
  too, without cache breakpoints.

What to know about Gemini:

- **Three models**, by Google's API ids: `gemini-3.1-pro-preview` (Google's Pro,
  which it still files as a preview), `gemini-3.8-flash` and
  `gemini-3.5-flash-lite`. When Google renames one, change it in `MODELS` in
  `src/lib/assistant.ts` and in `PRICES` in `worker/usage.js`.
- **Thinking** is `thinkingConfig.thinkingLevel`: high for Pro and Flash
  (medium for a chat question, low when Explain asks for low) and low for
  Flash-Lite, with `includeThoughts` on, so a summary of the thinking streams
  as parts marked `thought` and is folded under *Reasoning*. Thinking tokens
  are billed as output.
- **Pictures** go as `inlineData` parts, base64, as Claude gets them.
- **No SDK.** `src/lib/gemini.ts` is one `fetch` to the proxy's
  `/ai/gemini`, which asks
  `generativelanguage.googleapis.com/v1beta/models/<model>:streamGenerateContent?alt=sse`
  with the key in the `x-goog-api-key` header (never in the address); the
  answer is read as server-sent events with the same four methods as the
  other two.
- **Caching** is Google's own and implicit: a repeated prefix — the paper, at
  the head of the system instruction — is read from the cache at a tenth of the
  price, and the usage tally counts it as a cached read.
- **No web search.** Gemini's Google Search tool is not switched on, and the
  relay lets no tool through, so the Web button (below) is off for its models.

Each answer is labelled with the model that wrote it, and the History keeps that.

- **Open it** with **⌘\\** (or ⌘J, or the ✦ on the rail), from anywhere. **Esc**
  from inside it, or ⌘\\ again, closes it.
- **Ask about a passage**: select it, and press **Ask** on the selection toolbar.
  The window opens with the passage quoted above the box, waiting for the question.
- **It reads the screen** fresh for every question: the paper's details and
  abstract, the paragraphs in view, the text you last selected, and your
  highlights and notes. The whole text of the paper goes in the system prompt
  behind a cache breakpoint, so the second question about a paper reads it from
  Anthropic's cache at a tenth of the price. The ⚙ menu lists each part and has a
  switch for it. In **PDF** mode the page is a picture, so the text is read from
  the PDF file itself, page by page. When the PDF is set as a book, the pages in
  view also go along as images, so Claude sees the figures and equations you see.
  (The browser's own viewer keeps its page number to itself, so there Claude gets
  the whole text but doesn't know which page you're on.)
- **Papers to read next**: when an answer names another paper worth reading —
  prior work, background, an entry in the reference list — the name is
  underlined and numbered, and the paper gets a compact card: who and when, the
  title, what it is for, **Find** and **+**. Where the card goes is switched
  right under the answer (**In place · Sections · On name**), in the window's ⚙,
  or in **Settings → Papers Ask AI names** — all three are the same choice:
  - **In place** (the default): a list item about one paper *becomes* its card,
    keeping Claude's words about it; several papers in one line keep the line,
    with their cards under it.
  - **After each section**: the answer reads as written, and each section is
    followed by the cards of the papers it named, two to a row when there is room.
  - **Only on the name**: no cards in the text; pointing at a name shows its
    card beside it, and a press keeps it there until Escape.

  **Find** searches Discover for the paper and opens its result, where it can be
  added, read or downloaded; the window steps left so the pane is not under it.
  **+** finds the paper by its title in OpenAlex, Semantic Scholar, Crossref and
  arXiv and puts it in the Reading list. Under the answer, a folded list of every
  paper it named has **Add all to Reading list**, and says which ones no index
  had by that title. Claude is asked to write each name as
  `[Name et al. 2021](paper:The full title)` and to close with a `papers` block,
  one JSON line per paper; the window draws the cards, never the syntax.
- **Show me where**: ask *"show me where the authors talk about oracle
  selection"* and the paper scrolls to the passage by itself. The passage is
  marked with a band of the accent colour, and a caption above it says what it
  is: *Where the authors define "oracle selection" · 3.3 Feature selection*.
  The mark fades after nine seconds (it stays while the pointer is on the
  caption), and **Esc** or the caption's **×** clears it sooner.
  - **Every answer that rests on particular passages** lists them under
    **Found in the paper**. Each has its caption, the paper's own words and
    **Show**. A link in the answer's text does the same.
  - **How Claude points**: it closes such an answer with a `passages` block,
    one line of JSON per passage: the words copied exactly from the paper, a
    caption, the section and page, and `show` on the one to jump to. The app
    never prints the block.
  - **How the passage is found**: the quote is looked for in the page on
    screen as letters and digits only, so spacing, hyphenation, ligatures and
    curly quotes do not matter. If it is not there whole, its longest run of
    words that is gets marked.
  - **Where it works**:
    - **Reflow**: the text is scrolled to, or its page of the book turned to.
    - **PDF as a book**: the page is turned to and the text layer marked.
    - **The browser's own PDF viewer**: nothing can be drawn over it, so the
      viewer is sent to the page with `#page=N` and the caption names the page.
    - **The notebook**: a passage with `"in": "notebook"` and a `cell` number
      quotes a cell's code or output; the notebook scrolls to the cell, lights
      it, and marks the lines. Asked while a page is open, the Explain page
      opens the notebook first.
  - **Pictures in the answer**: an answer can show a figure or table of the
    paper, or a page of the PDF, as `![caption](figure:3)`, `(table:2)` or
    `(page:4)`; the window looks it up on the page — the figure's image in
    Reflow mode or on the Explain page, the page's canvas in PDF mode — or
    among the pictures that went with the question, and draws it under the
    caption, held to the window's width and a modest height. A click opens
    it at full size. Ordinary Markdown images (`![alt](https://…)`) draw the
    same way.

  ![Ask Claude pointing at a passage: the paper scrolled to it, the passage marked, its caption above it, and the list of passages under the answer](locate.png)

  How the passage is marked is chosen under **Settings → Passages Ask AI
  points at**:
  - **Marker** (the default): a highlighter swept over the words, line by line.
  - **Spotlight**: the passage lit, with the rest of the page dimmed for a
    moment.
  - **Outline**: framed, with a bar in the accent colour down its side.

  Each look has a caption card. It carries the passage's number, as in the
  chat, the label, and the section and page as chips, with a notch pointing
  at the passage. A line along its bottom drains as the mark's time runs out,
  and waits while the pointer is on the card. In the chat, the row of the
  passage on the page says **On the page now** until the mark goes.

  | Marker | Spotlight | Outline |
  | --- | --- | --- |
  | ![](locate-marker.png) | ![](locate-spotlight.png) | ![](locate-outline.png) |

  The code: `src/lib/locate.ts` (the finding), `src/components/PassageFlash.tsx`
  (the mark), and the `reader:locate` listener in `Reader.tsx`.
  `scripts/locate-smoke.mjs` tries each mode.
- **How answers read**: the first paragraph (the answer itself) is set a
  size up, and the rest of the answer is styled for reading:
  - bold words and links to passages are marked in the style picked under
    the window's ⚙ → **Highlights in answers**: **Auto** (a marker fill on
    paper, a warm glow in the dark), **Fill**, **Glow**, **Underline**,
    **Tint** or **Outline**. Each has a tile there that previews it in the
    current theme;
  - headings are small accent signposts with a rule;
  - lists have accent dots and numbered discs;
  - text quoted from the paper is set as a serif quotation;
  - code has a pill inline, and a panel naming its language as a block;
  - tables are rounded, with a tinted head.

  Maths Claude writes as `$…$`, `\(…\)`, `$$…$$` or `\[…\]` is typeset
  with KaTeX. KaTeX loads as a chunk of its own the first time an answer has
  any maths; until then, or when it cannot parse something, the TeX shows as
  written. A `$5` is money, not maths. Each answer is signed **Claude**, and
  your questions are bubbles at the right.

  | Light | Dark |
  | --- | --- |
  | ![](chat-1-light-top.png) | ![](chat-4-dark-bottom.png) |
- **Screenshot**: the 📷 beside the box attaches a screenshot of the tab to the
  next question. The browser asks every time, because a page can't capture the
  screen by itself. One frame is taken, then the capture stops.
- **Move it**: drag the title bar, resize from any edge or corner, double-click the
  bar to send it home (and again to fill the workspace). ⌘ + an arrow moves it,
  faster the longer the key is held; ⌘⇧ + an arrow throws it at that edge and
  cycles a half, a third and two thirds. The slider in the bar sets how see-through
  it is, and the button beside it cycles four frames — Frosted, Clear, Terminal and
  Aurora. It keeps its place across reloads. On a phone it is a sheet across the
  bottom. With the notes out in their window too, the keys move whichever of the
  two was pressed or typed in last, and that one is drawn on top.
- **Settings** (⚙) are cards:
  - **Highlights in answers**: preview tiles.
  - **Passages on the page**: the same choice as in Settings, drawn as
    miniature pages.
  - **What Claude sees**: switches, with a count of how many are on.
  - **Papers Claude names**: where their cards go.
  - **Your Anthropic key**: with **Forget my key**.

  ![the window's settings: highlight tiles, the look of a passage on the page, and what Claude sees](chat-settings.png)
- **History**: every conversation is filed in this browser as soon as it is
  answered, named after its first question. There is no account; clearing the
  site's data clears them. What went with each question from the screen is not
  stored.
- **Models**: Opus 5, Sonnet 5 or Haiku 4.5, picked in the window. Opus and Sonnet
  think adaptively at medium effort, and the summary of that thinking folds away
  above the answer.

### Searching the web

Ask AI answers from the paper and what is on your screen. The globe button
beside the box — **Web** — lets the model look things up as well: search the
web, and read a page it found. It is off by default, and stays as you set it.
With it on, the model is told when the web earns a search — later work that
cites the paper, what a cited paper found, a term the paper assumes, a code or
data release, what has happened since — and when it does not: what the paper
itself says is in front of it. Each search and each page the model read is
listed above the answer as it happens — *Searching for “…” · 8 results*, *Read
arxiv.org · Title* — and the answer links its sources.

How it works depends on who answers:

- **DeepSeek** (the usual choice) has no search of its own. The app declares
  two functions, `web_search` and `read_page` (`src/lib/webTools.ts`), and
  runs a loop (`src/lib/deepseek.ts`): the model answers with a tool call,
  the app runs it, sends the result back as a `tool` turn with the reasoning
  that led to the call — which DeepSeek insists on — and asks again, until
  the model answers in text. Eight calls is the most one answer may make;
  past that the next request is sent with `tool_choice: "none"`, so the model
  answers with what it has. The calls themselves go to the paper proxy:
  `GET /web/search?q=` and `GET /web/page?url=` (`server/webSearch.js`),
  because the search key is the proxy's and a page cannot fetch another
  site. So the button wants a paper proxy with a search key, and the
  proxy's token or a Google sign-in; until then the button says what is
  missing when you point at it.
- **Claude** has [Anthropic's own web search](https://platform.claude.com/docs/en/agents-and-tools/tool-use/web-search-tool),
  which runs on Anthropic's side: the app adds the `web_search_20250305`
  tool to the request, capped at eight searches, and Anthropic searches,
  reads and cites. Nothing goes through the proxy, and the button works
  with no proxy at all. Anthropic bills $10 a thousand searches to your
  key, on top of the tokens.
- **Gemini** — not here; see above.

The proxy searches with the first key it has of four, and says on `/health`
(`"web": true`) when it has one:

```bash
npx --yes wrangler@4 secret put TAVILY_KEY    # Tavily, app.tavily.com — made for this; a thousand searches a month free, no card
npx --yes wrangler@4 secret put BRAVE_KEY     # or Brave Search API, api-dashboard.search.brave.com — $5 of credit a month
npx --yes wrangler@4 secret put SERPLY_KEY    # or Serply's Google endpoint, the key Scholar uses
npx --yes wrangler@4 secret put SERPAPI_KEY   # or SerpApi's Google engine, likewise
npm run deploy:worker
TAVILY_KEY=… npm start                        # or the Node proxy, with any of the four
```

Tavily is asked by `POST /search` with the key as a bearer token, a basic
search of eight results and no generated answer, so a search is one credit;
its `content` is a passage of the page, which is a better snippet than a
search engine's. The usage page shows how much of the month's thousand the
key has spent, from Tavily's own `GET /usage`, and what pay as you go has
bought past them. Past the free thousand, a search costs $0.008 on Tavily's
pay-as-you-go plan (nothing, and a failure, while that is off), about as the
others charge — more than the DeepSeek tokens for a typical answer — which is
why the button is off by default. On
the Worker each search goes on the usage tally as *Web searches* (and as a
Serply credit or a SerpApi search when it was one of those), under the
per-person limit like Scholar. A page is fetched by the proxy as a plain
client, reduced to its text and cut at 40,000 characters; only http and
https, by name, on the public web — never an address inside the proxy's own
network, since the address is the model's to choose.

### The key

By default Claude runs on the site's key, through the paper proxy (above). Anthropic
offers no "sign in with Claude" for other websites, and a Claude.ai subscription
cannot be spent from a web page, so to use your own account the window takes an
**API key** from [console.anthropic.com](https://console.anthropic.com/settings/keys)
instead — under ⚙, **Use my own key**. It is kept in this browser's localStorage under its own name and sent straight
to `api.anthropic.com` — the SDK adds the header Anthropic requires for calls made
from a browser. Usage bills your own account. **Use the site's key** under ⚙ forgets it.

The SDK (`@anthropic-ai/sdk`) is loaded the first time a question is sent, as a chunk
of its own, so a visit that never asks anything never downloads it.

The code: `src/components/Assistant.tsx` (the window), `src/lib/assistant.ts` (what is
sent, the history, the SDK), `src/lib/screen.ts` (reading the passage in view and the
selection), `src/lib/floatWindow.ts` (the window's geometry) and `src/lib/markdown.ts`
(drawing the answers).

## The night

The site is named for Koios, the Titan who held the axis the stars turn
around, and whose name the Greeks heard as the question itself. It opens on
him. While the library is read from Drive the page is a night scene: a
picture on the right, two lines in a light serif on the left, a short
introduction to the Titan beneath them, and a gold hairline with a star
going along it for as long as the read takes. There are eleven scenes, in
`public/loading/`, and each visit gets the next one in turn, so the page is
not the same twice running.

![the loading screen: a gold line drawing of an armillary sphere on a navy sky, "What is worth knowing is worth finding", and a hairline with a star on it under "Reading your library from Drive"](night-loading.png)

The opening screen, where Drive is connected, keeps the scene the loading
screen chose: the picture fills the screen from the right, and the words
and the sign-in sit on the left. The rail stays away until someone is in.
While the page waits the scenes go round: each stands for sixteen seconds,
then the next fades in over it across three, its words giving way to the
next's the same way; a step either way at the foot of the words' column
goes to the next or the last scene at once. With motion reduced, the first
scene stands alone and the steps still work. The same screen can
be laid out with the picture framed in the middle instead, by one constant
in `src/components/Welcome.tsx`.

![the opening screen: an engraved marble profile under a gold ring filling the right of the screen, "Ask well. Read slowly. Keep what matters." on the left, and the sign-in under a hairline](night-welcome.png)

The Koios theme is the same night, drawn with three things: slate for the
ground, stone for the ink, and one thread of gold. The gold is spent on the
place you are (a hairline at the left of the rail's current icon), the
section labels, and the progress lines; nothing else is coloured. The
primary button is stone filled with ink, so there is no green anywhere in
the chrome; the highlighters keep their four colours on the paper, muted.
Lines are stone at a tenth, felt rather than seen. Headings are in the light
serif the opening screens use, and the rail is icons alone, 56 px wide. Behind
the pages is the sky from the opening screens, the glow and a field of
stars, thick at the top and thinning smoothly toward the bottom; it steps
back while a paper is open, and it shows under glass too; **Settings → Appearance** has a switch to leave the
ground plain slate instead. Opening a paper puts the library away, so the
page stands alone; it comes back when the paper closes, or at once when
asked for. New visitors start in Koios; the same panel has Light and Dark,
whose paper is unchanged, for reading in daylight.

![Home in the night theme: the glow at the top of the sky, "Find your next paper" in a light serif, gold labels over the suggestions and the collections, the gold mark on the rail](night-home.png)

![the library in the night theme: the month's label in gold, the papers' rings, the Discover pane beside](night-library.png)

Inside the app the Titan shows in one place only: where the ground is
empty. An empty library, a project with no papers yet, the calendar before
Google is connected, a search that found nothing, each gets the armillary
drawn in gold hairlines and one of his lines — "Every paper is a star",
"Ask well", "Take your bearing" — in place of a grey notice. The same
drawing stands at the top of Settings. Pages change by a cross-fade of
300 ms where the browser can do one, and at once where it cannot or motion
is reduced.

![the library with nothing in it yet: the armillary in gold hairlines, "Every paper is a star.", and the Find papers button](night-empty.png)

**Settings → Appearance → Theme** offers Light, Dark and Koios, with a
switch to follow the operating system between the first two. Koios is a
theme of its own, not the dark mode: the night's colours, and the same
pages with less on them at once. The rail's labels, the library's counts
and the reader's lesser buttons appear when the pointer is near; panels
keep a hairline and lose their fills; the paragraph of hints under a PDF
shows once and then waits under a ? at the foot of the page; the notes
pane's empty state is one line.

The night is one of two looks, and the owner chooses which the site wears:
**Usage → The site → Look** switches every visitor between **Koios** and
**Classic**, the theme before it, with the loading screen and the sign-in
the same under both. The choice is kept on the Worker (`/site/look`, in the
SESSIONS namespace) and reaches each visitor on their next page load; the
page applies the last answer it heard before its first paint, so nothing
changes look as it opens.

![Usage → The site → Look: two cards, Koios with the armillary and Classic with the green R, Koios marked "On for everyone"](night-look-switch.png)

The words are in `src/components/NightScene.tsx`, with the scene chosen
for the visit; the pictures' lettering was lifted off the renders in
`docs/koios-studies/loading/` so the app can set its own. The armillary
and the empty states are `src/components/Quiet.tsx`.

## Glass

**Settings → Appearance → Glass** swaps the solid paper for glass, in any
theme. Under Koios the panes are slate with stone rims, and the wallpapers
are the night: the spotlight a blue glow in the dark, the sage a green one.

![Home under Koios with Glass on: navy panes with gold rims over the night](night-glass.png) The window becomes rounded panes floating over a wallpaper, which you
see through the rail, the library and the dock. The page you read is a sheet that
stays nearly solid, because the text is the one thing that must never swim.

![the reader in the glass material: the library, the paper and the highlights as frosted panes over a wash of colour](glass.png)

- **Wallpaper.** Nine to pick from, as swatches below the frost slider, each drawn
  for both themes. They are listed calmest first, ranked by how colourful
  everything round the page is on a reading screen, using Hasler &
  Süsstrunk's colourfulness metric. Colour in the corner of the eye is what
  pulls attention from the text.

  | Wallpaper | What it is | Light | Dark |
  | --- | --- | --- | --- |
  | **Spotlight** (default) | warm paper; the edges dimmed, the page lit | 12.0 | 8.5 |
  | Sage | the accent green, washed out | 9.1 | 10.8 |
  | Paper | cream and tan | 12.1 | 8.9 |
  | Mist | cool blue-grey | 10.0 | 11.8 |
  | Graphite | neutral grey | 6.4 | 9.2 |
  | Lavender | violet and rose | 11.8 | 14.3 |
  | Dusk | peach and amber | 19.2 | 13.5 |
  | Ocean | blue and teal | 18.7 | 18.1 |
  | Spectrum | the accent and the four highlight colours | 18.9 | 17.6 |

  Lower is calmer. Spotlight is the default: it is the calmest in dark, and
  close in light, where its vignette also leaves the page as the brightest
  thing on screen. Graphite scores lowest in light but reads flat. Each
  wallpaper is a pair of CSS tokens (`--wall-<name>`), so a swatch paints
  itself with the gradient it stands for.
- **Frost.** A slider under the switch runs from *Clear* to *Frosted*. It moves
  how much of the wash every pane lets through, and moves the paper sheet
  only a little.
- **A rim and a sheen.** Each pane has a hairline rim, bright where the light
  comes from and faint on the far side. That rim is what makes it read as a
  thickness of glass rather than a tinted rectangle. The light is the pointer:
  a sheen follows it across every pane at once (`src/lib/glassLight.ts`).
  With no pointer (a touch screen), or with reduced motion asked for, the
  sheen rests at the top of the window.
- **What floats is glass too.** The lookup box, the hover cards, the command
  palette, the dialogs and the copy picker blur whatever is under them. The
  selection toolbar is a dark lozenge of glass, and the scrim behind a dialog
  frosts the window instead of only dimming it.
- **It gives way when asked.** With `prefers-reduced-transparency`, or in a
  browser without `backdrop-filter`, frost is pinned at its most opaque. The
  look stays, and legibility wins.

Everything is in the *glass* section at the end of `src/styles.css`. The
section redefines the surface tokens (`--paper`, `--surface`, `--panel`,
`--rail`) as translucent. So every card, field and button inside a pane lets
the pane show through without a rule of its own. Two things are deliberate.
First, the blur is drawn on a layer under each pane's content, not on the pane
itself. A `backdrop-filter` on the pane would make it the containing block of
the `position: fixed` lookup and cards inside it, and put them in the wrong
place. Second, the blur on floating glass is held at 20px. Much more, and some
renderers drop the blur entirely and show the text underneath sharp.

## Zen mode

With a paper open, press **Z** (or the corners button in the top bar) and the
rail, the library, the dock and the top bar step off the screen: the paper, in
Reflow or as a PDF, has the whole window. They are not gone, only waiting at
the edges. Move the pointer to the left edge of the screen and the rail and the
library slide out over the page; to the right edge, and the dock does —
Discover or the highlights, whichever was showing, or the highlights if the
dock was shut; to the top edge, and the top bar comes down, with the progress
line and the copy you are reading under it. Move
back onto the page, press Escape, or tap anywhere off them, and they slide away
again. A pointer resting at the edge that brought a pane out keeps it out, even
in the glass theme, where the panes stand a little in from the edge. A pane with the cursor in its search box stays out until you leave the
box. **Z** again leaves zen mode. It is remembered, so a reload comes back to it.

**F** (or the four-corners button beside zen's) goes further: the paper takes
the whole screen, the browser's own tabs and bars gone as they are for a film,
in Reflow or PDF mode. It turns zen mode on with it, and **F** or Escape
leaves both, putting zen back as it was.

![zen mode over a PDF read as a book: the dock out at the right edge, its shadow falling across the page](zen.png)

### Closer in on the page

**⤢ Fill**, at the end of the page bar, gives the pages the whole frame,
corner to corner: the margins round the spread go, so does the line of hints
under it, and the page bar becomes a **dock** floating over the foot of the
pages — a dark frosted lozenge with light type, the same one the loupe and
the close-up say their keys in, so it reads on a white page and in the dark
alike. It is out while the pointer moves and for a moment after a page
turns, with the new folio on it; still for a couple of seconds, it goes,
and nothing is over the pages; it stays while the pointer or the focus is
on it, so a slider being dragged never has it go from under it. A
**hairline** along the bottom edge stays, and says how far through the
paper you are. On a touch screen a tap on the page brings the dock out.
With **F** that is the whole screen. It is remembered. The design is in
[`docs/fill-dock.md`](fill-dock.md). A PDF page, as a book or
scrolled, in zen mode or out of it, can also be looked at closer in three
ways, each under its own key:

![Fill: the spread corner to corner, and the dock floating over its foot with the folio, the slider, the tools, the zoom and the page count](zoom-fill-dock.png)

![Fill, the pointer still: nothing over the pages but the hairline along the bottom edge](zoom-fill-hairline.png)

- **Zoom.** A pinch on the trackpad, or <kbd>⌘</kbd> (<kbd>Ctrl</kbd>) with the
  wheel, draws the pages larger round the pointer — drawn afresh at the new
  size, so the type stays sharp — and the frame scrolls over them, with the
  minimap in the corner showing which part of the page is on screen; click or
  drag on it to go elsewhere. <kbd>+</kbd> and <kbd>−</kbd> step the zoom, and
  <kbd>0</kbd> fits the pages again. The **−  100%  +** at the end of the
  page bar does the same. As a book, the arrow keys still turn the page while
  it is zoomed.
- **Loupe.** <kbd>L</kbd> (or **🔍 Loupe** in the page bar) is a reading glass
  that follows the pointer over the page, showing what is under it at 2.2× —
  the page itself does not move. A pinch, or <kbd>+</kbd> and <kbd>−</kbd>,
  changes the magnification while it is out; <kbd>L</kbd> or Escape puts it
  away, and it goes away by itself off the page.
- **Close-up.** <kbd>C</kbd> (or **Close-up** in the page bar) takes the first
  figure, table or equation on the pages in view — the same ones ✂ Snip
  outlines — and draws it from the file at the size that fills the screen, its
  caption under it and the rest of the page dimmed behind. <kbd>Tab</kbd> and
  the arrow keys go on to the next one and back, the dots at the top right
  say how many there are, and Escape, or a click beside it, puts the whole
  page back. <kbd>⌥</kbd>-click a figure or table on the page for a close-up
  of that one.

What falls over the page while a side is out is chosen under
**Settings → Zen mode**:

- **Shadow** — the panes cast a long, soft shadow across the page, darkest at
  their edge and gone by the middle of the window.
- **Mist** — the page nearest the panes blurs and pales, clearing towards the
  far side, so what you were reading stays sharp.
- **Glow** — a light in the accent colour spills from the panes onto the page.

A faint line of the accent colour marks each edge, and brightens under the
pointer; the one along the top stops short of the corners, which belong to
the sides. The panes leave the row rather than shrinking it, so the page never
reflows as they come and go. In the glass theme they take the tint of the cards
that float over the paper, since what is behind them is the page rather than
the wallpaper. The styles are the *zen* section at the end of
`src/styles.css`; the edges and the timing are in `src/App.tsx`.

### Notes beside the page, or in a window

Opening the highlights and notes in zen mode — **H**, `⌘⇧\` (beside Ask
Claude's `⌘\`, and it works while you are typing), or the button in the top
bar or the rail — does not lay them over the page. They come out at the right
and stay out, and the page slides left to make room for them, smoothly, at the
pace they slide in. **H** again, or their ✕, puts them away and the page slides
back. Out of zen mode it is the same when the library and the dock are both shut:
the notes slide in from the right edge and the text gives way to them, and closing
them slides them off. With either side open already, the dock opens as it always
has.

![zen mode with the notes out beside the page, the text moved left to make room](notes-beside-zen.png)

A PDF is not moved for them. Over the PDF — as a book or in the browser's viewer —
and over the explanation, the notes open instead in a window of their own that
floats over the page, the same kind as Ask Claude's: dragged by its bar, resized
from any edge, **⌘ + an arrow** to move it (faster the longer the key is held),
**⌘⇧ + an arrow** to throw it at an edge, double-click the bar to send it home.
It keeps its place across reloads. With Ask Claude open too, the keys move
whichever window was pressed or typed in last, and that one comes to the front.

![the PDF as a book in zen mode, the notes in a window over it](notes-window-pdf.png)

#### Keeping pieces of the paper

Whatever way the paper is read, its pieces go into your notes too. The
quickest is **✂ Snip** in the top bar (or **S**), in every view: drag a box over
anything and what it touches is kept.

- **Reflow, or the HTML rendering.** Point at a figure, a table or a display
  equation and **Add to notes** comes up on its corner; select any text and
  the toolbar has **Add to notes** beside *Ask*. A figure's picture is held in
  the note itself — a reflowed figure is drawn from the PDF while the paper is
  open, and would otherwise be gone once it is closed — and a table comes as
  its rows and columns. With ✂ Snip, a box dragged over the page lights every
  paragraph, figure and table it touches, and keeps them whole, as text.
- **The PDF, as a book.** Select text on a page and **Add to notes** is under
  it. **✂ Snip** (or **S**) outlines the figures, tables and equations found on
  the pages in view — the same reading of the page that reflows it: point at
  one to see what it is, click to keep it whole with its caption, a table as a
  table rather than a picture of one. Or drag any box, and it is kept as a
  picture with the words inside it. **Esc** or **S** puts the tool away.
- **The PDF in the browser's viewer** cannot be reached into, so ✂ Snip opens
  it as a book with snipping on, and the line under it offers the same.
- **The Explain page** has ✂ Snip in its bar (and **S** while it covers the
  paper): a box over prose, diagrams, code cells or caveats keeps them as they
  are set.

![Reflow: pointing at a figure puts Add to notes on its corner](paper-notes-figure.png)

![✂ Snip over Reflow: the paragraph and the figure the box touches are lit, to be kept as they are set](paper-notes-box.png)

![the PDF as a book in snip mode: Table 1 outlined and named, 6 rows × 4, click to add](paper-notes-snip.png)

Each piece is labelled with the page and section it came from, *Paper · p. 3 ·
4 Why self-attention*; pressing the label shows it in the paper again, closing
Explain first if it covers the paper, or turning to its page for a snip with no
words to find it by. `scripts/paper-notes-smoke.mjs` keeps one of each.

The button beside the notes' export (⧉) pops them out into that window anywhere,
Reflow included, and they stay popped out until the window's dock button puts
them back beside the page. The window is `src/components/NotesWindow.tsx`; what it
shares with Ask Claude is `src/components/FloatingWindow.tsx`.
`scripts/notes-smoke.mjs` checks that the text glides rather than jumps, that the
PDF stays where it is, and the keys with both windows open.

#### Ways to see them: List, Document, By section, Jots, Board

**View ▾** beside the Notes tab chooses how a paper's notes are shown, in the
pane and in the window alike (the choice is remembered). Every view shows the
same notes, so a piece added in one is in all of them.

- **List:** each piece is a card, in the order you put them, with ↑ ↓ to
  reorder. Writing is drawn as Markdown (headings, lists, checklists, maths);
  click it to edit.
- **Document:** one page of writing, with what you kept from the paper set in
  among it. Typing `/` at the start of a line opens a menu:
  - from the paper: one of your highlights, or a figure or table from the
    reflowed paper;
  - for writing: a heading, a checklist or a `$$` equation;
  - marking the passage as a question, a key point or a summary.
  
  Checklist boxes tick with a click.
- **By section:** Cornell-style notes, one block per section of the paper:
  - questions to test yourself with (cues) down the left;
  - notes on the right;
  - a one-line summary underneath.
  
  The section you're reading is marked *Reading now*. Sections you've
  highlighted but not written about wait at the end, followed by a summary of
  the whole paper.
- **Jots:** quick capture. Type a line and press Enter. Each jot remembers the
  page and section you were on (📍) and can be marked **? question** or
  **★ key**. They're listed in the order written, and a jot's chip takes you
  back to where you wrote it.
- **Board** (⤢ in the pane, or **B**): the notes full screen, each piece a card.
  The header switches between **Board** (full screen), **Beside the paper**
  (the paper stays on the left to read, keep from and snip) and **List** (back
  to the pane).
  - **Select (V):** drag a card by its bar, resize it from its corner, and drag
    the board to pan it; ⌘/Ctrl + the wheel zooms.
  - **Alignment:** a moved card snaps into line with the cards near it. A pink
    guide shows the line, a dashed outline shows where it came from, and ⌥
    moves it freely.
  - **Text (T):** click (or double-click the board, in Select) to write a note.
  - **Sticky (S):** click to put a coloured sticky there. Any card can take one
    of four colours from the dots on its bar.
  - **Frame (F):** drag to draw a named frame. Moving a frame moves the cards
    inside it; double-click the name to rename it.
  - **Arrow (A):** drag from one card to another, or from the ● on a card's
    right edge. Arrows curve from edge to edge and follow the cards.
    Double-click an arrow to label it, or pick it and press Delete to remove it.
  - **Tidy by section:** puts the cards into columns, one frame per section,
    named with its page. **Fit** shows every card, and the minimap shows the
    whole board.
  - **⌘Z** undoes the last change to the board.
  
  Card positions, arrows and frames are saved for each paper (`board:<id>`),
  separately from the notes. So arranging the board never changes the list's
  order, and reordering the list never moves a card. **Esc** or **B** closes it.

![Notes by section](notes-sections.png)

![The notes board](notes-board.png)

#### Stickies on the PDF

On the PDF, as a book or scrolled, **double-click** anywhere on a page (or press **📌 Pin**
or **M**, then click) to pin a sticky there.
- It is numbered in reading order, and its card sits beside the marker.
- Drag the marker to move it, click the marker to fold the card, or pick one of
  four colours.
- **Fold stickies** shrinks them all down to their numbers.
- **1 page / 2 pages** switches between one page at a time and two side by
  side, and the stickies follow either way.

A sticky is one of the paper's notes like any other. It appears in every view
labelled *Sticky · p. 2*, and its chip turns to its page.

The PDF's scroll view (the other layout button) is drawn by the reader too, as
one column of pages, each drawn as it nears the screen. So its text can be
selected and added to your notes, **✂ Snip** outlines its figures and tables,
and stickies can be pinned to it, just as in the book. A link under the pages
still opens the file in the browser's own viewer.

![Stickies pinned to the PDF](notes-stickies.png)

#### Each paper keeps its own notes

Notes belong to one paper. They are stored under that paper's id in the
browser (IndexedDB, `notes:<id>`), and when you open another paper, the pane and
the window both switch to that paper's notes. The top of the pane names the paper
(*Notes on this paper · Attention Is All You Need*).

**All notes** beside the title lists every paper you have notes on, one card per
paper. The most recently changed comes first. Each card shows:

- how much is in them: *3 pieces · 2 written · 1 kept · 1 picture*;
- when you last changed them;
- their first line.

The search box searches titles, authors and those first lines. Clicking a card
opens that paper with its notes, and the ⤓ button exports every paper's notes as
one Markdown file, with a heading per paper.

Opening a paper opens its notes in the dock, from the library, the library
panel or ⌘K. The exception is a paper opened from Discover: Discover stays, so
you keep your search results and whatever it said about saving the paper. If
the notes are popped out, the window switches to the paper instead.

With no paper open, H (or `⌘⇧\`) brings up the same list in the dock, and the
dock's **Notes** tab is always there. Pointing at a paper in the library (a
row, a card, or the library panel) highlights that paper's card in the list and
fades the rest, so its notes are found without searching. The line above the
cards names the paper. If it has no notes, every card fades and the line says
so. Library rows show how many notes each
paper has. A paper moved to Junk keeps its notes, which come back if you restore
it. Deleting it from Junk for good deletes its notes too. The list is
`src/components/NotesIndex.tsx`. `scripts/notes-per-paper-smoke.mjs` switches
between three papers and checks that each shows only its own notes.

![All notes: one card per paper](notes-per-paper.png)

![Pointing at a paper in the library highlights its notes](notes-hover.png)

## Explain

With a paper open, press **E** (or **Explain** in the top bar) and the model —
Gemini, unless you have picked a Claude of your own — writes the whole paper
out as a lesson. It covers the reader the way zen mode
does, but the text is not centred. The sections are listed down the left, the
explanation follows them, and each figure, code cell and caveat sits beside
the paragraph it belongs to.

![the explanation of Attention Is All You Need: the outline on the left, the prose, and beside it a diagram and a code cell with its expected output](explain.png)

What it writes, in this order:

- **At a glance**: the claim, the mechanism, the result and why it matters,
  in a few bullets.
- **How it works, and why it works better**: a section per key idea, with the
  intuition before the formalism.
- **Figures**: small SVG diagrams, drawn by Claude. They colour themselves only
  with a few classes the page themes (`f-accent`, `f-blue`, `s-muted`, …), so
  they follow light and dark like everything else. DOMPurify cleans them first.
- **Code cells**: short, seeded numpy you can run, numbered `In [1]`,
  `In [2]`, … Each one shows the output Claude expects, labelled as not yet
  run. **Run in Colab** runs exactly that code in a Colab runtime of your own
  and puts what it printed under the cell, with a verdict against what Claude
  expected — see [Running the cells in Colab](#running-the-cells-in-colab).
  **Export ▾** in the notebook (**Colab** in the bar opens it) downloads
  every cell and its explanation as a zip with an `.ipynb`, which Colab opens
  under *File → Upload notebook*, or commits the page as `EXPLANATION.md` and
  the notebook under `explanations/<paper>/` in your Git repository and opens
  it in Colab from there; **Local** in the bar writes them onto your own
  machine through the reader's proxy.
- **Caveats**: a paper does not update itself, so each claim that has aged is
  flagged where it is made: *Still holds*, *Refined since*, *Superseded*,
  *Disputed* or *Disproved*. The outline counts them under **How it has
  aged**, and a closing **Since then** section puts them all in one table,
  with what to use today. Claude is told to say when it is unsure whether a
  later result exists, and never to invent a citation.

![a caveat beside the section on positional encoding: sinusoidal encodings, superseded by RoPE and ALiBi](explain-caveat.png)

- **The maths, typeset and taught.** Claude writes formulas as LaTeX —
  `$…$` inline, `$$…$$` on lines of its own — and KaTeX sets them, the same
  way it does in Ask Claude. It is told to teach the maths as far as the paper
  needs it: what each equation that carries the argument says in words, what
  every symbol is, the intuition behind each term, and a derivation one step at
  a time. A page written before this had its maths in code spans; **Rewrite**,
  or *Typeset the maths, and walk through it step by step* from the bar's
  suggestions, fixes it.

![a displayed equation and inline symbols, typeset, with the "where" list under it](explain-maths.png)

- **Scenes, on the stage.** A figure that shows something happening in
  stages — a pass through a model, a loss that compares two things, a
  quantity that changes with a knob — can be animated. Whichever model
  wrote the page marks the two or three figures where motion would help
  with **▶ Animate this figure** under them; the outline shows those
  sections with a hollow play mark. Press it (or ask the bar to *animate
  the key figure in this section*) and the model the bar answers with —
  Claude, DeepSeek or Gemini, picked in its chip like any other request —
  writes a `motion` block right after the figure: not
  SVG and not code, a small JSON scene of nodes (a stack of layers, a
  distribution, a curve, a grid, a slider, a timeline…), edges (packets
  flowing forward or back, a dashed comparison with its label) and steps,
  one per paragraph of the section. A scene is a pipeline: the model puts
  each node in a column (the stage, left to right) and a row (the path,
  the teacher above the student, say), and the page lays the grid out so
  nothing overlaps, runs the edges through the gaps between stages, wraps
  long labels, and shows the stages one by one as the steps advance. It
  draws it in the figure's own colours, with arrowheads on the edges, the
  edges turning corners through the gaps rather than crossing the boxes,
  and whatever a step is not about faded back, and tweens from step to
  step. In the Margin layout the scene is a card at the top of the margin,
  held in place like a figure; in the other layouts it is a card in the
  flow. Either way the scene holds the step you left it on: the dots and
  the slider pick one, and **▶ Play** runs through the steps by itself, a
  step every few seconds. In the Margin layout **Follow** pins the card to
  the top of the margin while you read that section — the rest of the
  margin scrolls under it, and it leaves with the section — and steps it
  with the paragraph under the reading line; **Hold** puts it back where
  it was, on the step it reached. **▶ Stage** in the bar turns
  all of it off, and the page is its figures and nothing moves; scenes
  already written stay in the page and come back when it is switched on.
  Nothing is written until you ask, so a page is no slower to explain than
  before. The design, with what was considered and rejected, is in
  [`docs/explain-stage.md`](explain-stage.md).

![the stage beside a section on the distillation loss: teacher and student stacks with packets flowing up from the input, the two softened outputs joined by a T²·KL link, the caption "2 of 4. Only the two softened outputs are compared", and the figure it animates below it](explain-stage.png)

![the same scene two paragraphs later: the teacher greyed out, the hard label joined by a λ·CE link, packets flowing back down the student](explain-stage-backward.png)

![a figure Claude marked as worth animating, with "Animate this figure" under it, and a scene as a card in the flow](explain-stage-offer.png)

- **Figures, close up.** Click any figure Claude drew — on this page or the
  Implementation page — and it lifts off the page to the middle of the
  window, as large as the window allows, growing from where it sits so the
  eye follows it; the page dims behind it and stays where it was. A figure
  is SVG, so the close-up is the same drawing set larger, not a picture
  scaled up. Its caption is under it, which figure it is and whose section
  over it, and a chip says the keys: <kbd>⇥</kbd> and the arrows go on to
  the next figure on the page, <kbd>⇧⇥</kbd> back, the dots pick one,
  **Add to notes** keeps it, and <kbd>Esc</kbd>, the **×** or a click
  beside it puts it back where it came from. A scene opens the same way,
  as a still of the step it is on. The pointer over a figure is a
  magnifier, with a **⤢ Close-up** mark on its corner; the figure can be
  reached with <kbd>⇥</kbd> and opened with <kbd>↵</kbd> too. The design,
  with the alternatives considered, is in
  [`docs/explain-closeup.md`](explain-closeup.md).

![the pipeline figure close up: the drawing across the middle of the window, its caption under it, the page dimmed behind, and the keys in a chip](explain-closeup.png)

![a scene close up, on its third step, with the step's caption under it](explain-closeup-scene.png)

- **The paper's own figures.** A drawing the model makes is a sketch of an
  idea; the paper's figure is the thing itself — the architecture as the
  authors drew it, the plot a result rests on. When a page is written, the
  paper's figures and tables are read out of what the reader already has:
  the pictures in the Reflow column (the crops cut from the PDF, or the
  files arXiv's HTML links), or in PDF mode the PDF itself, reflowed once
  for them. They go to the model with the paper: their names and captions
  as a list, and — since every model the reader offers can see — the
  pictures themselves, each named, so it describes what is actually in
  them. It places one with a `paper-figure` block right after the paragraph
  that discusses it, with a line on what to look at, and the page draws it
  in the margin beside that paragraph, marked *from the paper*; a click
  opens it close up like any other figure, and **Add to notes** keeps it.
  The pictures are kept in this browser with the paper, so the page still
  shows them in PDF mode, after a reload, or with the paper closed, and a
  request from the bar sees the same figures the page was written with.
  A page written before this has none; **Rewrite** adds them.

![the paper's Figure 1 in the margin beside the paragraph about it, marked Figure 1 · from the paper, with a line on what to look at](explain-paper-figure.png)

- **Copy on every snippet.** Every code cell has **Copy** in its header,
  whatever its language; its expected output has a **Copy output** of its
  own; and a plain code block in the prose — a shape, a command, a config —
  has a **Copy** on its corner that takes the whole block and says
  *Copied ✓*. `scripts/explain-paper-figures-smoke.mjs` checks both in a
  browser: what the model was sent, where the figure lands, and what each
  Copy puts on the clipboard.

![a plain code block in the prose with Copied on its corner, beside a cell whose header has Copy and Run in Colab](explain-prose-copy.png)

Three layouts, switched in the bar and remembered:

- **Margin** (the default): the prose in a reading column, and its figures,
  cells and caveats beside it in a wide margin, the way Tufte sets sidenotes.
- **Notebook**: one column, text and cells in turn, the way a Colab notebook
  reads.
- **Beside the paper**: the explanation over the right of the window, with the
  paper still readable on the left.

![Beside the paper: the library and the paper on the left, the explanation on the right](explain-beside.png)

### Running the cells in Colab

Every Python cell has **▶ Run in Colab**. The first click on a page that has
never connected opens a card that says what will happen before anything
does: a runtime starts *in your own Google Colab* — the same machines
colab.research.google.com hands out, on your tier and your compute units —
on the machine you pick (CPU by default; a T4, L4 or A100 a click away);
Google asks once for Colab permission, on its own, separate from Drive; and
two columns say what the reader can do with it and what it cannot.
**Connect and run** opens Google's window, starts the runtime, and runs the
cell. After that every cell on the page runs on its click.

![the first click: the card under Run in Colab, with the machine, what Google will ask, and what the reader can and cannot do](mockups/colab-2-connect.png)

A cell that is running shows `In [*]`, a **Stop**, and its output as the
kernel prints it. A cell that has run shows what it printed, on which machine
and when, and how that compares with the output Claude wrote: *matches*, or
*differs* with the differing lines tinted and **Ask Claude why it differs**,
which puts the cell and both outputs in the bar as a question. A traceback
gets **Ask Claude to fix this cell**; the fix comes back as a rewritten cell,
not yet run. A cell Claude rewrites is a cell not yet run: runs are kept
under the cell's code. Variables persist between cells, as in a notebook, so
`In [2]` sees what `In [1]` defined.

![a cell after it ran: the real output where the guess was, the lines that differ tinted, and the question a click away](mockups/colab-4-ran.png)

A cell that prints its losses — `loss=0.53`, `train_loss: 0.4 val_loss: 0.5`,
a progress bar redrawing itself — earns a **loss curve** under its output,
drawn as it runs, by step when the log names one. **The machine is watched
while a cell runs**: a few lines of the reader's own — `nvidia-smi` when there
is a GPU, `/proc/stat` and `/proc/meminfo` for the CPUs and memory on Linux
(`host_statistics`, `sysctl` and `vm_stat` on a Mac; `GetSystemTimes` and
`GlobalMemoryStatusEx` on Windows, for a Jupyter server on your own PC), the disk —
shown in full in the runtime menu, run in a second kernel so they never wait
on the cell, every two seconds. Under the cell they are drawn as GPU and CPU
utilisation over the run and as VRAM and RAM in use, and the bar's chip
carries the numbers live (*T4 · GPU 62% · CPU 54%*). The same probe runs once
as the runtime connects, so the runtime menu says what the machine is — the
card by name, the CPUs, the RAM, the disk free — before anything has run. The
switch for it is in the runtime menu. All the charts have a table view.

![the runtime menu: the machine as the probe read it — Tesla T4, 15 GB, 2 CPUs, 13 GB RAM, 71 GB disk free — the watch switch, and the probe shown in full](colab-runtime-machine.png)

Every Python cell's header holds **Copy**, **Run in Colab** and an
**Add to notes** button of its own, side by side, so the button that comes up
on the corner of a diagram or a table never lands on a cell's buttons.

![a cell's header: the index, the title, Add to notes, Copy and Run in Colab in a row](colab-cell-header.png)

The chip in the bar — the Colab mark, a dot, the machine, how long it has
been up — opens to the runtime: what it is, what it has cost, what has run;
**Run all** (every cell at once, stopping at the first error), **Open this
runtime in Colab** (Colab's own page on the same machine, the one route to Drive, on
purpose), **Restart the kernel**, **Change machine**, **Stop the runtime**,
and **Forget Colab in this tab**. When Colab ends an idle runtime the cells
keep what they printed, marked as from a runtime that has ended, and a line
under the bar offers a new one.

The runtime outlives a quiet page. Colab keeps a machine until its own idle
limit — about an hour and a half without a cell on the free tier, and
twelve hours in all — and the reader has no shorter one. What a quiet page
can lose is the socket to the kernel: Colab's tunnel, the Worker's bridge
and the browser are each free to close a connection that has carried
nothing for a while, and an early version took that for the runtime ending.
Now a small frame (a `kernel_info_request`) goes down every kernel socket
every fifteen seconds while nothing else does, and a socket that closes
anyway is opened again to the same kernel — the chip says *reconnecting…*
for the moment it takes, a cell run meanwhile waits for it, and every
variable is where it was. Only when a few tries a growing wait apart all
fail, or Colab says the runtime is gone, does the page say so.

![the runtime menu: the machine, how long it has been up, compute units; run all, open in Colab, restart, change machine, stop](mockups/colab-5-runtime.png)

The rules the page keeps, and why, are in [docs/colab-run.md](colab-run.md):
nothing runs without a click on that cell; exactly the code shown is what
runs; the scope is asked for late and kept the way the Drive token is (this
tab, an hour, never on disk); the reader never mounts Drive or puts
credentials in the kernel; output is text and pictures, never markup; and
every output says where it ran.

Under the hood: Colab's session backend does not take requests from another
site, so the calls that start, list and stop a runtime, and that start,
interrupt or restart its kernel, go through the reader's proxy — the Worker
or `npm start` — with *your* Google token in `X-Google-Token`, the way a
sign-in sends it, and nothing of the proxy's: no key, no cost to its owner.
The proxy refuses any runtime address that is not Colab's own. The kernel
itself is a WebSocket speaking the Jupyter protocol as Colab's page does.
The page opens it straight to the runtime first; Colab's runtime proxy
takes a socket from Colab's own page and from a client that can set
headers, and not from another site's browser, so when that is refused the
proxy carries it: the page asks for a **ticket** — a note the proxy signs,
naming the runtime and the kernel, good for a minute, for someone the gate
let through — opens a WebSocket to `/colab/socket?ticket=…`, says hello
with the runtime's token, and the proxy dials the runtime with that token
in the header and pipes frames both ways without reading them. The
refusal is remembered for the tab, so later sockets go the way that
worked; the runtime menu says which way. The Worker does this with a
`WebSocketPair` (`worker/colabSocket.js`); the Node proxy with the `ws`
package on its http server (`server/colabSocket.js`); Vercel's functions
cannot hold a socket, so there the page's own connection is the only one.
The routes are gated like everything that acts for a person (a token or a
Google sign-in), and are on by default on both proxies: `colab: true` in
`/health`. The
page's side is `src/lib/colab.ts` and `src/components/Colab.tsx`; the
proxies' is `server/colab.js`. The Colab API is in beta and allowlisted per
Google Cloud project; a client ID whose project is not on the list gets a
`403` from Colab, which the page says as much.

### A notebook of your own, on the runtime

**Colab** in the bar, beside **Local** on the right, opens a notebook over
the page: cells of your own, run in the Colab runtime the chip holds — the
same kernel the cells on the Explanation and Implementation pages run in, so
a variable a cell there set is here, and the other way round. Colab's API
gives the reader the runtime and the page speaks the Jupyter protocol to its
kernel, so the notebook needs nothing of Colab's page: it is the reader's,
drawn the way the pages draw their cells, kept in this browser like the
explanation and the plan, one a paper. A second click on **Colab** comes back
to the page that was under it. Explain opens on the Explanation tab every
time; the notebook is not kept open, so it is a click away rather than where
the next paper lands.

![the notebook with the explanation's cells added to it, its first cell run in the T4 runtime with what it printed under it, and a cell typed in and run](colab-notebook.png)

- **Yours, and blank until you say.** It opens as one text cell of its own,
  whatever is written on the Explanation and Implementation pages — writing
  or rewriting a page never puts anything in the notebook. *Add the
  explanation's cells* under it, or **Cells ▾** in the bar, brings in the
  explanation's or the plan's cells and text, the way *Colab → Download the
  notebook* writes them, with the model's expected outputs left out — the
  point is to run them. Their header is signed by the model that wrote the
  page — *Explained by DeepSeek Flash in Reader* when DeepSeek did — not by
  Claude whoever wrote it; into a blank notebook they take the place of its
  one cell, otherwise they go at the end. **Cells ▾** also takes the cells of
  any `.ipynb`. It is the paper's own: kept under the paper's id and stamped
  with it, never shown for another paper, and the tab starts afresh with each
  paper you open.
- **Or written by the model you pick.** Opened before the paper is explained,
  the notebook is one text cell that names no model, and under it the start:
  *Which model writes this notebook?*, every model as a card — the same cards
  as the pages' empty states — and **Write the notebook with …**, which has
  the one picked write the whole notebook from the paper the way Rewrite
  does: the method as a small, runnable implementation, then an experiment
  sized for the runtime, a line of text before each step, every cell marked
  as new and nothing run. Picking a card is enough for the header, the ask
  bar and Rewrite to name that model; a model without a key asks for one
  there. The start stays while the notebook has no code — so Undo brings it
  back — and goes once it has, whoever wrote it.

![the notebook before anything is written: the one cell naming no model, and under it the start — which model writes this notebook, eight model cards, and Write the notebook with Claude Opus 5](colab-notebook-start.png)

![the same tab a moment later: Notebook with DeepSeek Flash in the bar, the ask bar's pill on Flash, and six new cells DeepSeek wrote — a text cell and a code cell for each of three steps, each marked New · from the ask bar, with Run them and Undo under the bar](colab-notebook-start-written.png)
- **Cells to write and run.** `▶` on a cell, or <kbd>Shift</kbd>+<kbd>Enter</kbd>,
  runs it and moves on (a new cell when it was the last); <kbd>Alt</kbd>+<kbd>Enter</kbd>
  runs and adds one; <kbd>Ctrl</kbd>+<kbd>Enter</kbd> runs in place. With a cell
  picked and nothing being typed, the keys Colab and Jupyter share:
  <kbd>A</kbd> and <kbd>B</kbd> add above and below, <kbd>M</kbd> and <kbd>Y</kbd>
  make it text or code, <kbd>D</kbd> <kbd>D</kbd> deletes, <kbd>↑</kbd> <kbd>↓</kbd>
  move. Text cells are Markdown, rendered as the page renders it, maths
  included — `$…$` inline and `$$…$$` on its own lines are typeset with
  KaTeX once the cell is on screen; double-click to edit. **Run all** runs every code cell at once, top to bottom, and stops
  at the first error; **Stop** interrupts the kernel. Nothing runs without a click or a Shift-Enter on
  that cell.
- **A cell rewritten where it is, as the answer comes.** Ask the bar to
  change or fix a cell — or click **Ask … to fix this cell** under a
  traceback — and the cell itself shows the model's answer streaming in, in
  place of its code, coloured as code with a caret at the end, and the view
  moves to that cell and stays there rather than jumping to the top. The
  cell changes only when the answer is whole, so nothing half-written is
  ever a cell; the traceback from the code it replaced goes with that code,
  and **Undo** on the bar puts the old cell back.

![a failing cell far down the notebook, its ValueError traceback replaced in place by the model's fix as it streams: coloured code, a caret at the end, and "Claude Opus 5 is rewriting this cell…" on the cell](colab-notebook-fixing-live.png)

- **What a cell printed stays.** Its output and its loss curve are drawn
  under it as under a page cell, the verdict aside (there is nothing
  expected to compare with); the machine's use while it ran is the Runtime
  pane's to show, not drawn under the cell. The output and the count are
  kept with the notebook, so they are there after a reload and go into the
  file.
- **Files.** The runtime's disk, from its Jupyter contents API through the
  proxy (`/colab/contents`): what the cells wrote, the data they fetched,
  the checkpoints, a folder at a time. It goes when the runtime does.
- **Out, and in.** **Export ▾** downloads it as an `.ipynb`, commits it to
  the Git repository from Settings under `notebooks/` and opens it in Colab
  from there, or opens the runtime in Colab's own page for what only that
  page has — Drive, on purpose. The same menu takes the explanation and the
  plan's scaffold out the same ways — a zip, or a commit opened in Colab —
  under their own headings, off until each page is written. An `.ipynb`
  from elsewhere is added cell by cell; HTML outputs are dropped on the way
  in, as kernel output is everywhere on the page.

The notebook keeps to the left, and the right is a pane that opens on its
own when a runtime connects and folds when it ends, with two tabs:

- **Runtime.** What the machine is — the card by name, the CPUs, the RAM,
  the disk — and how busy it is, **in real time**: the machine is read every
  two seconds whether a cell runs or not, so the numbers are the machine
  now, not the last run. How it is shown is a choice, remembered, in three
  looks:
  - **Tiles** (the default): each of GPU, VRAM, CPU and RAM as its value
    large with its last minute under it as a sparkline, and headroom against
    the plan's need spelled out; then **the last ten minutes** as heat strips,
    one a resource, one hue light to dark with the value, ending in the
    peak, in step with a ruler of which cell ran when — a segment a run, the
    live one in orange, a click on one goes to its cell.
  - **Meters**: five bars for GPU, VRAM, CPU, RAM and disk, the plan's needs
    as ticks, the fill turning amber past three quarters and red past nine
    tenths; the ten minutes as two line charts, use and memory, with the
    ruler between them.
  - **Rings**: dials for the GPU, the CPU and the memory's share; VRAM and
    RAM as a budget — used and free of the total, the plan's need marked
    and said plainly when it is more than the machine has; and the
    hungriest cells of the window by their peaks, each a link to the cell.

  The GPU and its memory are always drawn in the first series colour, the
  CPU and the system's memory in the second, whichever look and wherever
  they appear. Under all three, the **limits**: what is left of the session
  against Colab's cap for the machine, the compute units and how long they
  last at the rate they are going, and a word when nothing has run for a
  while. Then the **watch** while cells run (the probe from the chip's menu,
  every two seconds) and the **pulse** between cells — live every two
  seconds, every thirty seconds, or off. Colab may count the pulse as
  activity: on the free tier that keeps the runtime up; on a machine billed
  in units the runtime is paid for while it is up either way, and the
  reading is a negligible share of it. Last, the runtime's own actions:
  restart the kernel, change machine, open in Colab, stop.
- **Files.** The runtime's disk, as above.

![the notebook on the left and the Runtime pane on the right in Tiles: the machine, the values with their last minute, the heat strips in step with the ruler of runs, the limits, the pulse, the actions](colab-notebook.png)

![a cell running, in Tiles: the GPU tile rising, the strips darkening, the live run in orange on the ruler](colab-notebook-live.png)

![the same run in Meters: the bars, and use and memory as line charts with the ruler between them](colab-notebook-meters.png)

![the same run in Rings: three dials, memory as a budget against the plan, and the hungriest cells](colab-notebook-rings.png)

![the Files tab of the pane: the runtime's disk, folders first](colab-notebook-files.png)

The pane's sums — the timeline, the ruler, the session and the units, the
ticks — are `src/lib/runtime.ts`; the pane is `src/components/RuntimePane.tsx`.

The model and the store are `src/lib/notebook.ts`; the page is
`src/components/Notebook.tsx`. `scripts/colab-notebook-smoke.mjs` drives it
against a stand-in runtime — the tab, a cell run, the typing and the keys,
the ask bar, Rewrite, the files, the download, a reload — and photographs it.

#### The ask bar: cells written, changed and fixed for you

Under the notebook's toolbar is the same bar the Explanation and
Implementation pages have, and on this tab it writes cells. *Write the
paper's core method as a runnable cell*, *rewrite cell 5 in PyTorch, on the
GPU*, *fix the error in cell 7*, *add a cell that plots the loss curve*: the
request goes to the model the pages are written with (the one under
**Rewrite**, or the Ask AI model), with the paper, the explanation, the plan
and the notebook as it stands — every cell numbered, with what it last
printed and any traceback — and the answer comes back as cells. A new cell
goes where the model says (`after=3`, or at the end), a changed cell is
replaced in place, and each is marked **New · from the ask bar** or
**Rewritten at your request** until it is edited or run. Nothing runs on its
own: **Run them** under the bar runs the cells it wrote, in order, and
**Undo** puts the notebook back as it was. Pick a cell and the bar is about
it — a *cell 5* chip, suggestions for that cell, a new cell lands right
after it — and the **Fix this cell** button under a failed cell takes the
traceback to the bar the same way. The bar's suggestions show when it is
focused and empty. The bar is open to begin with; the × at its end puts it
away, **Ask** in the toolbar brings it back, and the choice is remembered.
A request from a cell's own button shows the bar again, so its answer is
seen.

![a cell rewritten in place and a new cell after it, both marked, with Run them and Undo under the bar](colab-notebook-ask.png)

![the bar with a cell picked: suggestions for that cell](colab-notebook-ask-suggestions.png)

**Rewrite** in the page's bar, on this tab, rewrites the notebook rather
than the explanation under it, with the model picked in its menu, and the
menu offers two ways. **Cell by cell** — the default — asks for each code
cell in turn and replaces it in its place: the text cells and the order
stay, each cell lands as its answer comes, marked, the bar counts them
down, Stop keeps the cells done so far, and one Undo puts every cell back.
**Whole notebook** writes the notebook again from scratch — the paper's
method as a small faithful implementation, an experiment sized for the
runtime, a text cell before each step — and every cell is replaced, with
Undo bringing the old ones back. The header on this tab reads *Notebook
with …* after whichever model writes it.

The bar takes the whole notebook too: *rewrite the whole notebook from
scratch in PyTorch*, *regenerate all the code for CIFAR-10*, *start over
with a smaller model* — a request for the notebook, or all of its code,
written again is sent as the rewrite with your words steering it, and the
answer replaces every cell, with Undo bringing the old ones back. A model
may also say so itself, with `notebook=new` on its first fence.

Every cell is yours to edit: click into the code and type, or double-click
a text cell; **Edit** in a cell's tools puts the caret there too. An edited
cell keeps its last output, marked as from before the edit (the amber mark).

When an answer gives the notebook nothing, the bar says why: a model that
reasons first (DeepSeek's thinking models, say) can spend the whole answer
reasoning on a big request and send no cell, or its answer can be cut off
before the cell is whole — in both cases, ask for less at once, one cell or
Rewrite cell by cell. The answer's room is 32,000 tokens, reasoning
included.

![the notebook rewritten: three new cells, every one marked as the model's](colab-notebook-rewritten.png)

#### Metrics: what the cells print as they train

The pane's third tab, **Metrics**, is the notebook's TensorBoard for
scalars: every metric a cell prints as it trains — the loss, but also
accuracy, the learning rate, perplexity, BLEU, F1, a gradient norm, a
reward — read off the cells' outputs and drawn one chart a metric, a line a
cell (and a split: `train_loss`, `val/loss`), by step where the log names
one, live while the cell runs, with the last value beside each line and a
button to the cell. Nothing is installed on the runtime and nothing is
written to it; a cell that prints `step 100 loss=0.42 val_loss=0.51
acc=0.88 lr=3e-4` is all it takes. When several cells print the same
metric, a row of chips narrows the charts to one. For TensorBoard itself,
with its event files, the tab points at the runtime in Colab's own page,
where `%tensorboard` works against the same disk. The reading is
`metricSeries` in `src/lib/telemetry.ts`; the tab is
`src/components/MetricsPane.tsx`.

![the Metrics tab: the loss a cell printed, by step, with its last value](colab-notebook-metrics.png)

#### Whether a cell ran, and running the notebook from the pane

Every code cell carries a mark in its gutter, under its count: green when
it ran, red when it failed, grey when it was stopped, amber when it has
been **edited since it ran** (so the output under it is from other code),
hollow when it never ran, and orange while it runs or waits its turn; the
tools that appear on the cell name the state in words, with the time it
ran. `cellStatus` in `src/lib/notebook.ts` decides it.

The Runtime pane starts with the runs: **Run cell N** for the cell picked,
**Run all** (at once, no question asked), **Pause** and **Stop**. Run all is a queue —
every code cell marked *Queued* at once, then run one after another, as
in Colab. Pause lets the cell running finish and holds the rest for
**Resume**; Stop interrupts the cell running and drops the rest. A single
cell running on its own can be stopped but not paused, and the pane says
so. The toolbar's Run all is the same queue. `runAll`, `pauseRuns`,
`resumeRuns` and `stopRuns` in `src/lib/colab.ts`.

![the pane while Run all is paused: running cell 19, one queued, pauses after this cell, with Resume and Stop](colab-notebook-paused.png)

The same pane sits beside the **Explanation** and **Implementation** pages
too: **Runtime** and **Metrics** in the header open it on every tab, whatever
the page holds — the machine is the same machine — with the runtime's
meters, the metrics the page's cells print and the files on the runtime, and
the text moves left to make room. It opens by itself when a runtime connects
and folds when the runtime goes, unless it was opened or closed by hand; a
cell named in the pane scrolls the page to it.
The header is the same on every page — Runtime, Metrics, Colab, Local and
Rewrite in the same places — so with the notebook open those two buttons
open the notebook's pane (the toolbar keeps **Files**), **Colab** is lit and
closes it again, and **Local** there takes the notebook itself, written onto
your machine.

The Ask AI window sees the notebook too. Whenever the paper has one, a
question there goes with `<colab_notebook>`: the cells numbered, what each
printed, the tracebacks, which cell is running now, the runtime, and
whether the notebook is the one on screen — so *which cell is running?*,
*which cell has the attention code?*, *why does cell 3 fail?* and *does
this output bear out the paper?* are answered from the notebook, from any
tab. It has a switch of its own under **What the model sees** (on by
default). Every cell an answer names — *cell 5*, *cells 3 and 7* — is a
link: a click brings that cell into view in the notebook, picked and lit
for a moment, switching to the tab first when another page is open. It
answers and explains; the tab's own bar is the one that writes cells.

The prompt, the reply's grammar, the parser and the store are
`src/lib/notebookAsk.ts`; the edits are resolved and applied in
`src/lib/notebook.ts` (`resolveEdits`, `applyEdits`, `replaceCells`,
`restoreCells`), with tests in `scripts/colab.test.mjs`.

### Asking about it, or changing it

The bar across the top of the page takes a question or an instruction:
*why divide by √d?*, *explain this more simply*, *use PyTorch instead of
numpy*, *what has changed in the last two years?* Claude does not rewrite
the page to answer it. It changes only the sections it has to, rewriting one
in place or adding a new section after the one the question is about, and
leaves the rest alone. The section being rewritten is marked **Revising**
and fills in on screen as the reply streams. When the reply is done, a line
under the bar says what changed, with **Undo**. The last twelve versions are
kept.

![a question about a selected passage: the section and the passage as chips in the bar](explain-ask.png)

- **What it is about.** **Ask or adjust** on a section's heading puts that
  section in the bar as a chip. Selecting a passage on the page adds the
  passage too. Otherwise the request is about the whole page.
- **Suggestions.** An empty bar offers a few starting points, for the whole
  page or, with a chip, for that section.
- **/** jumps to the bar; **Esc** in it clears the chips, then leaves it.
- A changed section keeps a **Revised at your request** mark.
- **Which model answers.** The pill before **Ask** — the maker's mark and
  the model's name, opening the same cards the Rewrite menu shows — names the
  model that answers the bar: the page's own writer until another is picked, and then
  that one — on the Explanation, Implementation and Colab bars alike — until
  it is changed back. A page DeepSeek wrote can be tweaked by Claude, and the
  other way round. A model without a key is listed but cannot be picked. The
  buttons under a cell's output — *Ask Gemini 3.8 Flash to fix this cell*,
  *Ask … why it differs* — name that model, and *what … expected* names the
  page's writer; the header, the bar and the buttons all say the model's own
  name, never just its maker.
- The header's **◑** sets how see-through the page is; the sun or moon beside
  it switches the whole app between light and dark mode, as Settings does.

Under the hood, the page as written goes back to Claude as its own earlier
turn, behind the same cached system prompt, so the paper is not paid for
again. Claude answers with `<<<replace: Title>>>`, `<<<insert after: Title>>>`
and `<<<delete: Title>>>` operations and a closing `<<<note>>>`, and
`applyEdits` in `src/lib/explain.ts` applies them, including to a reply that
is only half written.

![the section being rewritten, marked Revising, while the rest of the page stays](explain-revising.png)

### Ask Claude over it

The Claude window (**⌘\\**) works on the explanation while it is open. It
reads both: the paper, as ever, and the explanation, each behind its own cache
breakpoint, with the part of the explanation in view in place of the paper
hidden under it. Selecting a passage of the explanation shows **Ask Claude**
under it, which attaches the passage to the next question, as a selection in
the paper does. And the passages Claude points at can be on the explanation:
it marks those with `"in": "explanation"`, and the page scrolls to them and
marks them the way the paper does. A passage of the paper is shown on the
paper when it is **Beside the paper**; when the explanation covers it, the row
says to switch layouts or close Explain rather than mark words no one can see.

![Ask Claude over the explanation: the answer's passage marked on the explanation, captioned with its section](explain-ask-claude.png)

`scripts/explain-ask-smoke.mjs` writes a page with maths
(`scripts/fixtures/explain-maths.md`), checks it is typeset, then asks Claude
over it and checks what was sent, where the mark landed, and the selection
toolbar.

### Keeping it in your notes

What Claude writes is often worth keeping: a worked example, a code cell, a
table, a diagram, a caveat. Any of it goes into your notes:

- **Point at it.** A diagram, a table, an equation or a caveat shows
  **Add to notes** on its corner. A code cell (with its expected output), a
  starter file and the compute budget carry the button in their own header
  instead, beside *Copy*, where a corner button would sit on *Run in Colab*.
- **Select it.** Any selection on the page — a sentence, a list, a paragraph
  with maths in it — has **Add to notes** in its toolbar, beside **Ask Claude**.
- **A whole section.** Its heading has **Add to notes** beside *Ask or adjust*.

![pointing at a diagram on the Explain page: Add to notes on its corner, and the line that says it was kept](explain-notes-keep.png)

A line at the bottom says what was kept, with **Open notes**. What is kept is
a copy of it as it was drawn: the diagram still a drawing that follows the
theme, the code still coloured, the maths still typeset, the page's own
buttons left behind. It is a copy on purpose — Rewrite, or a request from the
bar, changes the page, and your notes stay as they were. Each piece is labelled
with the section it came from; pressing the label opens Explain if it is shut
and marks the passage, or brings the section into view.

![the notes over Explain: a diagram and a code cell kept from it, each labelled with its section](explain-notes-kept.png)

They are in the **Notes** tab beside **Highlights**, in the order they were
kept, among whatever you write there yourself (**+ Write**). Each piece can be
moved up or down, deleted, or given a line of your own (**+ note**). Notes are
kept per paper in IndexedDB, and **Export** puts them in the Markdown with the
highlights. The code is `src/lib/notes.ts` and `src/components/NotesList.tsx`;
`scripts/explain-notes-smoke.mjs` keeps one of everything and checks it.

### Kept in Drive

With Drive connected, the explanation is also saved in the paper's own folder,
beside its PDF and sidecar:

```
Papers_collection/<paper>/<paper> — explained by Claude.md
```

It is a Markdown file you can open and read in Drive. A few lines of front
matter give the paper, the model, when it was written and last changed, and
each request made from the bar since. After that comes the page exactly as
Claude wrote it. It is written after the first page and again after every
change (a request, an Undo, a Rewrite), a moment after the last one, and always
over the same file, so its link stays the same.

When Explain opens, it looks in Drive before offering to write anything. When
Drive's copy is newer than this browser's — written or revised in another
browser, or this one's storage was cleared — it is fetched, and Claude is not
asked. A file that has not changed since this browser last saw it is not
downloaded again. A page written before Drive was connected goes up the next
time it is opened. The line under the outline says which of these happened,
with a link to the file.

![the outline's last line: Fetched from your Drive, with a link to the file](explain-drive-fetched.png)

The check only uses a Drive grant the reader already has, so it never opens a
Google window outside a click. It gives up after ten seconds and offers the
page as usual. The code is in `src/lib/explainDrive.ts`.
`scripts/explain-drive-smoke.mjs` shares an in-memory Drive between two
browsers: one writes and revises, and the other fetches it without asking
Claude.

### The key and the cost

It uses the same API keys and models as Ask AI — Claude or DeepSeek, picked on
the start page or in **Settings → AI models** (see
[Choosing a model](#choosing-a-model-claude-deepseek-or-gemini)). A page remembers the
model that wrote it, and requests from the bar go to that one. The paper's full text goes
in the system prompt behind a cache breakpoint. The explanation is written
once, streamed onto the page as it arrives, and kept in IndexedDB for that
paper; **Rewrite** asks again, and can be undone. On a phone it is one column.
In the glass theme the page frosts the reader behind it rather than covering
it: the wallpaper's colour still comes through, but no sharp text competes
with the explanation.

![the start of Explain in dark glass: the promise cards, the model picker and the Explain this paper button over the frosted reader](explain-start-glass.png)

Claude writes plain Markdown, plus four fenced blocks the page draws itself:
`figure`, `python`, `output` and `caveat verdict="…"`. The prompt and the
parser are in `src/lib/explain.ts`, the page is `src/components/Explain.tsx`,
and the styles are the *Explain* section of `src/styles.css`.
`scripts/explain-smoke.mjs` stands in for `api.anthropic.com`. It streams
`scripts/fixtures/explain-attention.md` back through the real SDK, then two
requests from the bar (`explain-revise-*.md`), one held halfway so the
rewrite can be photographed, and it photographs each layout.
`scripts/explain.test.mjs` tests the parser and `applyEdits`.

## Implementation

Explain has a second page. **Implementation**, the tab beside **Explanation**
in the bar, is the paper as a project: Claude reads it again and plans how to
build it, for the machine you have. It is written, kept, revised and undone the
same way as the explanation — one page per paper, in IndexedDB, with the bar
at the top for questions and changes — and the two pages are separate, so a
paper can have either, or both.

![the Implementation tab before it is planned: what it will cover, and the picker for your machine](implement-start.png)

What it writes, in this order:

- **At a glance**: what will be built, the smallest faithful reproduction, and
  whether your machine is enough for it — and if not, what scaled-down version is.
- **What to build, and what to leave out**: the paper's components in a table
  with *Build it? Yes / Simplify / Skip* and why, then the design decisions,
  each with the alternative considered.
- **Datasets**: what the paper used, what is public, size, licence, where to get
  it, and the shell commands that fetch and prepare it. When the paper's data
  is not released, the substitute, and how much it changes the result.
- **Repository layout**: the directories and files as a tree, each with what it
  holds, and why the code is split that way.
- **Starter files**: the config, the core algorithm with the paper's equations
  written out and cited, the training entry point, a Makefile, a README — each
  a card with its path, real code rather than pseudocode.
- **The pipeline, step by step**: a figure, and the order to build and test
  things in, with what to check before moving on.
- **Compute budget**: see below.
- **Constraints and pitfalls**, **Evaluation** (the paper's numbers to match,
  and a cell that computes the headline metric) and **Milestones**.

![the Implementation page: the outline with the machine and its budget, and the plan](implement.png)

![the repository tree, a row a file, with what each holds](implement-tree.png)

![starter files as cards: the path, the language, the code](implement-files.png)

### The budget, for your machine

Claude is not asked for hours, which depend on the machine. It is asked for
the **work** — floating-point operations a phase, memory a phase, disk, RAM —
in a `compute` block, with the arithmetic shown in the prose so you can check
it. The page turns the work into hours, dollars and *does it fit* for the
machine you pick: a Colab T4 or A100, a desktop's RTX card, rented H100s by
the hour, an Apple laptop, or no GPU at all, times how many, with your RAM,
free disk, hours a day and an assumed utilisation. Change the machine and the
budget follows, phase by phase, with a bar to each; the outline keeps the
total in view. Colab's session limit becomes a count of sessions. A phase
whose memory only fits with offloading or quantisation is marked, charged
for it, and the block's `shrink` line says how to get under.

![the compute budget on one Colab T4: two weeks, free, twenty sessions, needs offloading](implement-budget.png)

![the same budget on two rented H100s: hours, a cost, and it fits — the outline follows](implement-budget-h100.png)

The machine is sent to Claude with every request, after the paper's cache
breakpoint so changing it does not pay for the paper again, and the plan is
written for it: the scale, the micro-batch, the substitutions. The catalogue
and the sums are `src/lib/hardware.ts`.

### Colab

**Colab** in the bar opens the notebook, and the notebook's **Export ▾**
takes the scaffold out of the plan (the same menu takes the explanation and
its cells, and the notebook itself). With a Git repository
connected (Settings → Git repository), one click commits the starter files,
the plan as `PLAN.md` and a notebook under `implementations/<paper>/` and
opens the notebook in Colab straight from GitHub. Without one, a zip of the
scaffold downloads with the notebook in it, and Colab's *File → Upload
notebook* takes the notebook. The notebook's first cells make the directories
and write every starter file into the Colab session's disk, then the page's
own cells follow — so running it top to bottom lays the repository out and
runs it.

### Run it on Colab, from the page

The first item in that menu, **Run it on Colab, from this page**, and the
**Run it on Colab** link under *Your machine* in the outline, go to a panel
under the compute budget that runs the plan in a Colab runtime of your own
without leaving the page — the same runtime the Explain page's cells use, on
the same rules. It has four parts:

- **The machine.** Colab's four machines — CPU, T4, L4, A100 — as cards, each
  with the budget worked out on it (hours, cost, sessions) and whether the plan
  fits; the smallest that fits is marked. Picking one sets the hardware picker
  too, so the budget follows.
- **What it needs, and what the machine has.** Accelerator memory, RAM, disk
  and sessions, each a bar of the plan's need against the machine — from the
  catalogue at first, and **measured** once a runtime is connected: the card's
  memory as `nvidia-smi` reports it, the RAM, the disk free now. A need that
  does not fit says what to do about it: the budget's *shrink* line, a
  high-RAM runtime, checkpoints between sessions.
- **How to run it, in order.** Connect a runtime (the first time, the card
  that says what will happen), then the steps as cells the kernel takes
  exactly as shown: one that lays the starter files out in the runtime's
  disk, the plan's shell cells as `%%bash` cells, the Makefile's targets, and
  the plan's Python cells. Each runs on its click, with its output, its loss
  curve and its verdict under it, as a cell on the page does; **Run all
  steps** asks first and stops at the first that fails.
- **The machine, as it runs.** Tiles for the GPU, VRAM, CPU, RAM and disk,
  filled by the probe every two seconds while a step runs, and the two charts
  under them — utilisation, and memory in use — for the step running now, or
  the last one that ran.

![the panel: the four machines with the budget on each, the needs against the T4 as measured, and the steps with Connect and Run](implement-colab-run.png)

![a step running: the tiles and the GPU, CPU, VRAM and RAM drawn as it runs, with the chip in the bar carrying the numbers](implement-colab-live.png)

The choices, the needs, the scaffold cell and the steps are
`src/lib/colabRun.ts`; the panel is `ColabRunPanel` in
`src/components/Implement.tsx`.

### Your own machine

A paper that wants days of training on a GPU under the desk is the other
case. The reader's own proxy runs on that machine, so **Local** in the bar
asks it three things: what the machine is (its NVIDIA cards, memory, free
disk, Python and torch — **Use this machine** on the picker puts them in the
budget), to write the scaffold into a directory there, and to run a command
in it with the output streamed back into a console at the foot of the page.
Every shell cell on the page gets **▶ Run locally** once the scaffold is
there; the Makefile's targets are offered as one-click commands; and the
console takes anything else. A file you have changed is never overwritten
unless you say so.

None of it is on until the proxy is pointed at a directory:

```bash
READER_WORKSPACE=~/reader-workspace npm start
```

Files only ever go under that directory, one folder a paper, and a path that
climbs out of it is refused. A command runs as whoever started the proxy, in
their shell, so the routes are gated like the browser's: the token when one
is wanted, and only from this app. The Worker has no disk, so the Local menu
on a static deployment says what to run instead. The server side is
`server/workspace.js`; the page's side is `src/lib/workspace.ts`.

![the Local menu: the machine, the scaffold written, the commands to run there](implement-local.png)

![the console at the foot of the page: a command run in the project, its output streamed back; Run locally on a shell cell](implement-console.png)

![the plan in dark, in the Notebook layout](implement-dark.png)

### Tests

`scripts/colab.test.mjs` reads what a kernel sends back and compares it with
what Claude expected, reads loss curves and GPU samples off a cell's output,
and drives the proxy's half of Colab — the assignment, the kernel, the
refusals, the runtime addresses it will not fetch, the socket tickets and
the bridge that carries a kernel's socket, against a stand-in runtime — and
the Node routes, against a stand-in for Colab.
`scripts/implement.test.mjs` reads the plan's blocks, works a budget out on
several machines, and checks the zip, the notebook and the commit's files;
`scripts/workspace.test.mjs` writes and runs in a temporary workspace.
`scripts/implement-smoke.mjs` runs the whole page in a browser against a
stand-in for `api.anthropic.com` (`scripts/fixtures/implement-minitron.md`),
with `READER_WORKSPACE` set on the server, and photographs every state.
`scripts/colab-run-smoke.mjs` does the same for Colab with a stand-in
runtime — a small Jupyter server in the script, and the proxy's Colab routes
answered in the browser — so a cell's run, the probe, the runtime menu and the
*Run it on Colab* panel are photographed live, without a Google account.

## Learn

Not every question is a paper. **Learn**, on the rail (<kbd>L</kbd>, at
`/learn`), is every topic you have set out to learn: a search box over all of
it at the top — a topic, a page's title, a term a page taught, or a sentence
in a page; each match says which track and which page it is in, and opens
it — the tracks down the left as cards with how far each has got and
whether it is in progress, stalled or finished (filters above them), and the
chosen track's map beside them, at its own address. **+ New topic** opens the
box: you name a topic — *diffusion models*, *how the immune system remembers*, *spectral
graph theory* — and, in two lines beside it, where you start (*I know basic
probability and PyTorch*) and where you want to get (*can read the DDPM
paper*). **Map it**, and the model writes a **map** first, not a page: three
to five stages from the ground up, each a column of boxes, each box a page
you get through in ten minutes, with arrows for the pages it assumes you have
read. The map is drawn on the tab. A box is filled once you have read it,
ringed in gold once you are confident, outlined when every page it needs is
read, and grey while one is not; the first open box is marked **▸** as up
next. A dashed box is a **paper** to read when you get there — one the model
is sure exists, opened in the reader from your library, or found in Discover
— so a track can end at the primary source. **Remap** asks for the map again
(the pages already written keep their place where their box survives), and
**Teach me this** on the lookup box, or **Teach me** on a selection in a
paper, opens Learn with the phrase as the topic.

Nothing else is written until you open a box. Then that one page is written,
in the layout [Explain](#explain) uses — the track's pages down the left,
the prose in the middle, its pictures beside it — and the page is told what
the pages before it taught, the **glossary** they built (each page ends with
the terms it introduced, and the outline shows the glossary so far), and what
the last check found wanting, so the pages agree with each other and nothing
is explained twice. The writing is visual by instruction: every idea led by a
drawing, an analogy or an example, with a switch in the bar for how much of
the page shows:

- **Plain** — the pictures and the plain prose; the formal account and the
  code folded away.
- **Formal** — under each idea, a `formal` block opens: the definition or
  the equation, typeset, with a *where* list naming every symbol. On the
  Plain level each sits folded under its title, and a click opens one.
- **With code** — everything, the code cells included, run in Colab as
  Explain's are.

Pictures come from four places, and each says which. The model **draws**
figures as it does for Explain, and they move: as a figure scrolls into
view it **draws itself**, each stroke traced from one end to the other in
the order the model wrote them, the boxes and labels appearing after their
outlines and the arrowheads last — the model is told to write each figure
in the order a hand would draw it, the thing first, then what happens to
it, then the arrows, so the trace reads as the explanation (click a figure
and it draws itself again; off under *prefers reduced motion*). And where
a figure shows something happening in stages — a pass through a model, a
quantity changing with a knob, a procedure with steps — the model writes a
**scene** for it without being asked, one or two a page: the same scenes
Explain plays, a step per paragraph, kept in view while you read the
section (see [Explain](#explain), *Scenes, on the stage*); any other figure
that could move it marks with **▶ Animate this figure**, which asks for its
scene. Where
a real photograph, micrograph, map, portrait or a model's own output would
teach more than a drawing, it **asks for one** — never by an address it
remembers, but by what the picture must show (`image query="…" must="…"`),
and, where the right picture is a figure of a paper it is sure of, which
paper and which figure (`paper="2006.11239" figure="Figure 1"`). The page
then looks, in order, until one is accepted: in **that paper**, fetched
through the proxy and reflowed for its figures (the named figure first,
then the rest by their captions); on **Wikimedia Commons**, straight from the
browser, which knows every picture's author and licence; on **the web**,
through the proxy's image search (Google Images by SerpApi when
`SERPAPI_KEY` is set, else Brave's, else Tavily's, the same keys as Ask AI's
Web button — `/web/images`); in **the track's own papers**, the ones the
map ends at; and, when all of those come up empty and the track allows it
(*Generate a picture if none is found*, on by default), one is **made for
the page** by FLUX through [Pollinations.ai](https://pollinations.ai) —
free, with no key and no account, rate-limited and with no promise of
uptime — from what the page said the picture must show, in a style a
generator does well and with no text in it (`src/lib/generated.ts`). A
generated picture is captioned as exactly that, never as a photograph: a
sketch of what the page describes, which can get details wrong. Diagrams
are never generated this way; mechanism is what the drawn figures and the
scenes are for. When the model that wrote the page can see, it is shown the
first few candidates from each source and asked which one actually shows
what was asked for, and a source it refuses whole is passed over for the
next (`/web/picture` fetches a web picture's bytes for it where the host
would not let the page). The one chosen is captioned with where it came
from — title, author, licence and a link for a Commons picture; the figure,
the paper and its arXiv page for a paper's; the page it was found on, which
search found it, and a note that its licence is not known for a web
picture — and a line under it says it was checked, or taken unchecked.
Nothing found clearly enough is said so, rather than a wrong picture
captioned confidently. **Look again** searches afresh. Claims that rest on a source
are cited `[n]` in the prose and listed under **References**; the model is
told to mark a source it is not sure of *(not verified)* and never to invent
one. The bar at the top takes questions and adjustments — *simpler*, *draw
this in 2-D*, *another example*, *animate the key figure* — answered as
edits to the page's sections, with Undo, as Explain's bar does.

Each page ends with **Check yourself**: three questions, one of each kind —
pick the drawing that shows it, put the steps in order, finish the
sentence — marked on the page. Not a test: a full score marks the page
**confident** on the map; anything less leaves it **read**, and what was
missed is given to the next page, which opens with a short **Bridge**
section on exactly that before its own idea starts. *I'm confident* skips
the check, *Try again* resets it, and *Reread at the Formal level* opens
every formal block and goes back to the top.

A track is kept in this browser (IndexedDB) and comes back on the Learn page. With
Drive connected it is kept in your Drive too, under
`Papers_collection/Learn/<topic> (<id>)/`: `track.json`, the whole track
(its map, its pages, where you are on it, the glossary), which another
browser reads back — the newer copy wins, as with Explain's pages — and one
Markdown file per page written, `01 Gaussian noise.md`, `02 Markov
chains.md`, …, each page as the model wrote it behind a few lines of front
matter, so the course is also a folder of documents you can open in Drive
and read. The map's card says where it is kept, with a link to the folder;
deleting a track puts its folder in Drive's trash. The map's reading — which page is next, what each box's state is, how the
columns and curves are laid out — and the reading of a page's check and
glossary, the marking, and what the next page is told are in
`src/lib/learn.ts`, tested by `scripts/learn.test.mjs`; the search for a
picture, source by source, and the checker's verdict are in
`src/lib/pictures.ts` (the Commons search in `src/lib/wikimedia.ts`); the
Drive folder in `src/lib/learnDrive.ts`.

## Playground

The **Playground** is code of your own that is not tied to a paper. It is a
page of its own at `/playground`, reached by the **</>** button on the rail or
by <kbd>P</kbd> from anywhere. Each playground has its own address,
`/playground/<id>`. A playground is a notebook and a folder of files, bound to
a machine to run on: your Colab, this PC, or a GPU somewhere else.

![the Playground's home: six ways to start, the playgrounds there are with where each runs, and your compute — Colab and two Jupyter servers](playground-home.png)

- **Seven ways to start.** A blank notebook, a blank project (files, an editor
  and a console), a paper from your library (a project laid out as VS Code
  is — the explorer, the editor, the console and the agent beside them — that
  cites the paper, opens on a README with its abstract, and gives the agents
  an `AGENTS.md`, read by Codex and, through `CLAUDE.md`, by Claude Code; the
  page's own agent is given the paper with every request, so *Implement the
  paper's method* is one click, and the notebook is the tab beside the
  files). Before anything is written, the editor's place holds **Which model
  writes this project?** — the same model cards as the notebook's start, with
  the key asked for when the model has none — and **Write the project** has
  that model write every file the implementation needs into the folder: the
  method in modules of its own, a config, `main.py`, `requirements.txt` and
  the README, with the paper's plan from its Implementation page when there is
  one. The files are listed as the answer reaches them, open in the editor once
  they are in, and one Undo in the agent's pane puts them all back.
  The paper itself goes into the folder as the project opens — `paper/paper.md`,
  its full text as the reader reflowed it; `paper/EXPLANATION.md`, the Explain
  page; `paper/paper.pdf` where the folder can hold a binary file; and
  `IMPLEMENTATION_PLAN.md` — and every agent is told to read it there and not
  to go looking for it online: Claude Code and Codex in their briefing, the
  agent by the files in its, the page's own agent with the text in each
  request, `AGENTS.md` for the rest. Claude Code has its web tools turned off
  in such a project, so it cannot fetch the paper even if it wanted to.
  The page's own agent also runs its commands: a command it answers with is
  run in the project's console on the connected machine (Colab's GPU as much
  as a server), what it printed goes back to it, and it goes on — fixes what
  failed, runs again, up to six rounds — before it answers; the pane shows
  each run with its output, and **runs commands** under the box turns that off,
  leaving the commands as buttons. It writes files where the project keeps
  them (Drive, a computer of yours, this browser), and the console copies the
  folder to the machine before each command, as it does for yours.
  The others: a GitHub repository (the clone
  waits in the console for a click), a Hugging Face model or dataset id
  (cells that load it and run it once), **a simulation** (below), or **a file
  or a folder** (below).

#### A simulation

**A simulation** picks one of 31 simulators, by family (classic control,
physics and locomotion, arms and hands, games, multi-agent, driving, engines,
datasets), with a filter for dexterous hands and for what runs on Colab. Each
card says what it needs: any CPU, a GPU, or an RTX GPU (Isaac Lab, never
Colab). Then one of its environments and a place to start: a random agent, PPO
or SAC in one readable file, Stable-Baselines3, a world model written from
scratch, a starter on the simulator's own API, or DreamerV3, TD-MPC2 and Isaac
Lab run from their own repositories. The project comes with `env.py`, the
template, `setup.sh` (install, then a check of the machine), and an
`AGENTS.md` telling the coding agents to log every run through
`koios_telemetry` and to explain each change in `LEARNING.md`. Every formal
evaluation is logged as its own event — the paper's measure, the protocol in
words, the paper's numbers beside ours — and the pane and the logbook show the
gap; the agents are told to read how the paper evaluates in `paper/paper.md`
and measure that, with a stated default protocol when the paper gives none.
A run's data — datasets, checkpoints, videos, the run folders — lives in the
project's **data place**, Google Drive by default (Storage & compute → *Data &
results*), whatever holds the code and wherever it runs: the compute's disk is
only a cache, reached from code as `koios_data.path(...)` and
`koios_data.save(...)`, and runs and checkpoints are pushed there as they go,
so Colab's small disk and its ending runtimes cost nothing. A computer of
yours with room is offered as the place instead, once, when the project
opens; the panel lists every Companion with its free space.

The **Sim** tab on the right (the screen icon in the activity bar) draws the
runs as they go, read on the machine a few seconds apart:

- the run's status (live, finished, crashed, or *stalled* when it has gone
  quiet), its speed and its machine;
- **findings**: what looks wrong or right (no learning, collapse after a peak,
  NaN, entropy collapse, an exploding value loss, a world model that drifts or
  stops improving), each with what to try;
- the episode return with its running mean, the success rate, the numbers
  grouped by prefix, and every note on the timeline as a dashed line, so an
  agent's "lr 3e-4 → 1e-4: approx_kl was 0.2" sits where the curve changed;
- the videos, fetched from the machine byte for byte, and a world model's
  dreams: real, imagined and their difference side by side, with the error
  over the horizon;
- **This machine**: GPUs, off-screen rendering, video encoding, which
  simulators are installed, and whether torch is faster here on one CPU thread;
- **Live 3D**: a MuJoCo scene as it moves, in a [Rerun](https://rerun.io)
  viewer inside the pane — orbit it, scrub its timeline — when the machine is
  a Companion (0.18.0 on), whose port proxy the page reaches it through; on
  Colab or a plain Jupyter server, the run's `scene.rrd` to download and open
  in Rerun on this computer.

`python koios_telemetry.py summary` prints the same in a terminal, for the
agents; `doctor`, `tail`, `note` and `bridge` (another codebase's
`metrics.jsonl` or `.csv`, followed into the pane) are beside it, and
`simulators` and `use <simulator> [env]` wire any project — a paper's
reimplementation included, which carries the toolkit — to one of the 31
simulators from the terminal.

**Experiments.** A run that ends is filed by itself: its record — returns,
success, last values, findings, the agents' notes, config — goes into the
project's **Logbook → Experiments**, and its files — `events.jsonl`, the
videos, `scene.rrd`, `report.md` — into your Google Drive under
`Experiments/<project>/<run>/`, or a computer of yours, chosen on the tab or
moved per experiment. Notes are written by the model Ask AI is set to, or by
Claude Code or Codex on the machine when asked, and kept with the record.
[docs/simulation.md](simulation.md) has the catalogue, the event format,
and what was hard about each part and how it was handled;
[docs/simulation-process.md](simulation-process.md) how it was built,
tested and reviewed; both, with the screenshots, are one PDF,
[docs/simulation-process.pdf](simulation-process.pdf)
(`node scripts/simulation-pdf.mjs` prints it again).

#### Open a file or folder

It asks **where it is** first, and guides by what that place can do:

- **Your computers.** At the top, which computers have the Koios app signed
  in as you, online or not — or that none do, with **Connect this computer** —
  or, signed out, that only the computers paired with this browser are listed.
  Pick a computer and browse it where it is: with Companion 0.8.0 on, the
  whole computer from its home folder (Home, Desktop, Documents, code
  folders, a path typed in, hidden folders on request, and on the computer
  you're at, its own folder chooser); with an older Companion or another
  Jupyter server, the folder it serves. Pick a folder, or a file — an
  `.ipynb` opens as a notebook, any other file opens its folder — then
  **Use it where it is** (the folder is linked into `~/Reader/linked/`, so
  edits change it itself, nothing copied), **Copy it into your Drive**, or
  **Copy it into a new folder** on that computer, and **Run it on** that
  computer, another of yours, or Colab (the folder copied there before each
  run). A computer that doesn't answer says so, and when it was last seen.
- **Upload from this browser.** A copy of a file or folder from the computer
  the browser is on — code and small text files; data, checkpoints, caches
  and files over 200 KB are left out, and the next sheet says which — then
  the usual where-it's-kept and where-it-runs sheet. When this computer has
  the Koios app, it points you to open the folder in place instead.
- **Google Drive** and **Colab** say what they can't do from here — Reader
  sees only the Drive files it made, and a Colab runtime's disk goes when it
  stops — and what to do instead: mount Drive in a Colab notebook, sync it
  to a computer, or keep the code in Drive and run it on Colab.
- **Where it runs.** The sheet that follows offers three modes. **Colab, in
  the browser** is the runtime the Explain pages use, with nothing to
  install, and its files are kept in this browser. **This PC** is a Jupyter
  server on your own machine, with your files, your GPU and no session clock.
  **Code on this PC, GPU in the cloud** keeps the files in a folder on your PC
  and runs the cells and the console on a remote machine: a rented GPU, a
  lab server through an SSH tunnel, or your Colab. The machine can be changed
  later from the chip in the bar, and the code stays where it is.

  With the files on a computer running the Companion (0.19.0 on), the folder can be **mounted** on the
  remote machine instead of copied to it, the way a notebook mounts Google Drive: the **Sync** panel (the circling-arrows
  icon left of the explorer) → *Mount the folder on …*, or `koios mount` in a terminal. The machine keeps one connection open to the
  Companion through its Cloudflare tunnel. A save on your computer is on the machine within a second. What a run
  writes there is written back to your folder. Checkpoints and data (what the sync rules leave out) stay on the
  machine's disk and go to the project's data place. See [docs/compute-mount.md](compute-mount.md).

  From 0.20.0, any folder of one of your computers can be attached on another as a disk of its own — Mac, Windows
  or Linux, either way round: **Settings → Compute & playgrounds → Folders across your computers**, or
  `reader-companion share <folder>` there and `reader-companion attach <code>` here. Files come over as they are
  opened. See [docs/shared-folders.md](shared-folders.md).

![where should it run: the three modes, with the folder on this PC and the code on the GPU box](playground-where.png)

### Code on another computer

A project's folder on a computer of yours is there and nowhere else, so a
browser on another computer may not be able to open it: that computer isn't
connected to this browser, or it is and doesn't answer. **Code on another
computer…**, beside **Show running as…** on the Playground's home, picks what
the Playground shows then — any of four, or none (A, B and D to start with):

- **A · Grouped by computer.** The list of playgrounds is grouped by where
  each one's code is — this computer, your Drive, this browser, each other
  computer with whether it answers and when it was last seen — with a filter
  for the ones that open here and the ones on other computers.
- **B · Where the code is, in the editor's place.** Opening such a project
  shows which computer has it, its folder, whether that computer is
  unknown here or not answering, and what to do: connect it, try again, or
  copy the project's link to open it there. The notebook still opens.
- **C · A read-only snapshot, kept in Drive.** While the project is open on
  the computer that has its code, signed in with Drive, its code and small
  text files are copied to `Playgrounds/Snapshot-<id>` in your Drive every
  few minutes (only the files that changed). On another computer the snapshot
  opens read-only, saying when it was taken and what it left out. Off to
  start with, since it writes copies of your code to Drive.
- **D · Bring the code here.** Copy the project into a new one, in your Drive
  or in a folder on this computer — from its folder when it answers, from its
  snapshot when it doesn't — or move it to Drive so every computer opens it
  (**Open everywhere…** in the project's bar). The old folder stays as it was.

The pieces are `src/lib/away.ts` and `src/components/PlaygroundAway.tsx`; the
mock-ups they started from are `docs/mockups/away-*.png`.

### Connect this computer: the Companion

The quickest way to run on your own computer is the **Reader Companion**.
Under **Your compute**, **Connect this computer** offers it two ways.

**The Koios app: Download for macOS / Windows.** The card's button
downloads a small installer for the system the browser is on: on macOS a zip
holding `Koios Companion.command`, on Windows `Koios-Companion-Setup.cmd`.
Double-click it. On Linux the card gives the same thing as a line to paste,
`curl -LsSf https://koios.dev/companion-setup.sh | sh`. It
installs uv if needed, installs the Companion for good (`uv tool install`), and
runs `reader-companion setup`, which:

- makes a **Koios** app on this computer: `~/Applications/Koios.app` on
  macOS (Launchpad, Spotlight, and drag it to the Dock), shortcuts in the Start
  menu and on the desktop on Windows, an entry in the applications menu on
  Linux. Opening it runs `reader-companion open`. That starts the Companion if
  it isn't running and opens the site in a window of its own: an app window
  of Chrome, Edge or Brave when one is installed, else the default browser.
  It opens with a pairing link, so a browser that knows this computer
  reconnects with no click, even at a new tunnel address;
- puts the **Reader** extension into VS Code (and Cursor or VSCodium) when one
  is installed, from the `.vsix` the site serves;
- starts the Companion **at every login**, in the background: a LaunchAgent on
  macOS, a systemd user service (or an autostart entry) on Linux, a hidden
  launcher in the Startup folder on Windows. It also starts it now. Its output
  goes to `~/.reader-companion/companion.log`;
- opens the site with a pairing link, so one click on **Connect** finishes.

**The desktop app.** Once the *Desktop app* workflow has published a release
(see [docs/desktop-app.md](desktop-app.md)), the card's download is the
Koios desktop app instead: Koios in a window of its own, with no browser
needed. It's a `.dmg` on macOS, a setup wizard on Windows, and a `.deb`, `.rpm`
or AppImage on Linux. It sets the Companion up the first time it opens.
Uninstalling is the system's own way (Settings → Apps on Windows), or
**Uninstall Koios…** in the app, which can delete your files too if you ask.
Unsigned (`…-unsigned`), macOS and Windows each ask once before opening it.

**Without one.** A downloaded app has to be signed and notarized
(Apple's $99 a year) or macOS won't open it without a fight; Windows'
SmartScreen is the same. The Koios app isn't downloaded: the installer
*makes* it on the computer, so it carries no "from the internet" mark and opens
like any other app. Only the installer itself is downloaded, and it asks once.
On macOS it says *"Apple could not verify…"*: click **Done**, then **Open
Anyway** in System Settings → Privacy & Security. Pasting the setup line into
Terminal instead isn't stopped at all. On Windows, choose
**More info** → **Run anyway**. Each installer fetches the setup script from
the site, so an old download still installs the newest Companion, and running
it again updates the Companion and the app.

On a Mac without Chrome, Edge or Brave, the Koios app opens in Safari, which
can't call `127.0.0.1` from an https page. There `setup` turns the Companion's
HTTPS tunnel on (`--no-tunnel` turns it off), and the link the app opens
carries the tunnel's address. Afterwards, `reader-companion pair` opens a new
pairing link for another browser, and `reader-companion uninstall` removes the
app and stops the Companion starting at login. The folder and the settings
stay.

**The app isn't the only way in.** Once installed, the Companion runs in the
background, so the site in any Chrome, Edge or Firefox tab finds it too. A
browser that hasn't paired yet asks for the code. There is no terminal to read
it from, so **Show the code on this computer** has the Companion put it in a
dialog on that computer's screen (`osascript` on macOS, a message box on
Windows, `zenity`, `kdialog` or `notify-send` on Linux). Whoever reads it is at
the computer, as with the terminal. The Koios app and the terminal's link
connect without a code.

**Updating.** Reader has two parts. The website, here and in the Reader
app's window, isn't installed anywhere: a new build reaches every window the
next time it loads, and Settings → **Updates** offers **Reload** to a window
left open when a newer build has been published (each build writes
`build.json` beside the page). The Companion is the one part installed on the
computer. Settings → **Updates** lists the Companions this browser
is paired with, and their versions (and, when it isn't paired with any, pairs
with the one running on this computer in place). When the site serves a newer one, **Update**
asks that Companion to update itself (`/companion/update`, with its token): it
reads `companion/latest.json` from the site, installs that wheel over itself
with `uv tool install` (only a wheel from the site it pairs with), refreshes the
VS Code extension where it is installed, and starts again, through its login
item when it has one. The page waits until the new version answers. Reader.app
from the `.dmg` only sets up again when it carries a newer Companion than the
one installed, so an update from Settings stays. A Companion older than 0.5.0
can't do this: update it once the way it was installed.

**Shut it down, start it when you want it.** The machine chip in a
playground's bar (*Your Mac · idle*) has a menu. **Interrupt the
running cell** stops the cell that is running, as Ctrl-C would; the kernel and
its variables stay. **Shut down the kernel** ends the notebook's Python
process; the Jupyter server stays. **Shut down the Companion** stops the whole
thing: every kernel, the Jupyter server and the process
(`/companion/shutdown`, with its token). It then **stays off**, at the next
login too, until you start it on purpose. Then the same menu (and Settings →
This computer) has **Start the Companion**. A page can't start a program, so
Start opens a `reader-companion://start` link, which `setup` hands to
`reader-companion start` (a small app in `~/.reader-companion` on macOS, an
applications entry on Linux, a URL protocol on Windows; the browser asks once
whether to open it). Opening the Koios app, or `reader-companion start` in a
terminal, starts it too. A Companion from before 0.6.0 gets the link once it is
updated.

The Playground's home page has the same as a switch: on the Companion's row
under **Your compute**, and in **Connect this computer** for a Companion the
page found but this browser hasn't paired with. Unpaired, the page sends no
token, so the Companion (from 0.7.0) takes a shutdown without one only from
this computer itself (`127.0.0.1`), never through its tunnel.

**Your playgrounds follow your Google account too.** Signed in with Drive,
the list of playgrounds is `playgrounds.json` in your Reader folder in Drive
(with a spare copy in the app's hidden folder), not something one browser
keeps (`src/lib/playgroundsDrive.ts`). Each record has what it takes to open
the playground again anywhere:
- its name, settings and console history;
- its notebook's cells as text (no outputs);
- where it runs and where its files are, with the computer named by its
  Companion's id.

A browser that has never seen a playground finds that computer in your
account's list and opens the same folder on it. The files stay on the
computer, or, for a playground whose files are in a browser, in that browser.
Two browsers' changes are merged: the newer record of each playground wins,
and a deletion carries over. Signed out, the list is kept in this browser, as
before.

**Your computers follow your Google account; your files stay on them.** A
browser signed in with Google that pairs with the Companion (the Koios app's
link, or the code) also *claims* it for that account (`/companion/claim`, from
0.7.0). The Companion then:

- changes its token, so a browser that paired before, signed in as anyone
  else, no longer gets in with the one it kept;
- pairs only with a page signed in as that account: it asks the Worker whose
  pass the page sent (`GET /me`), and refuses anyone else's, code or not;
- opens its HTTPS tunnel and keeps the account's list of computers on the
  Worker current (`worker/devices.js`, one Durable Object per account): its
  name, its tunnel address and its token, when it starts, every five minutes,
  and when it is shut down. Nothing else leaves the computer: projects and
  data stay in `~/Reader` on it, and nothing goes to Drive.

Every browser signed in as the account, on this computer or another, reads
that list (`GET /devices`, with its pass) and shows the computer under **Your
compute**: through `127.0.0.1` on the computer itself, through the tunnel
anywhere else. A browser signed in as someone else shows a Companion it finds
as "connected to sa•••@gmail.com" and can't pair with it. To give the computer
to another account, run `reader-companion release` on it (a new token, and no
owner), then connect again signed in as that account. A pairing from before
0.7.0 has **Connect to my account** on its row. The Worker needs the `DEVICES`
Durable Object in `wrangler.toml` (its `v3` migration), which a deploy makes.

**Deleting the app removes it.** On a Mac the Companion runs from a login
item, not from Reader.app, so deleting the app used to leave it running and
starting at every login. Now `setup` records where Reader.app is, and the
running Companion looks for it every minute (where it was, `/Applications`,
`~/Applications`, then Spotlight; the Trash doesn't count). Once it is gone
two looks in a row, the Companion removes its login item and its
`reader-companion://` link and stops. Your folder, settings and the program
stay; opening Reader again sets it all up again. `reader-companion uninstall`
does the same from a terminal, and `uv tool uninstall reader-companion`
removes the program too.

**HTTPS.** The page reaches the Companion at `https://127.0.0.1:47331` when
this computer trusts the Companion's certificate (`setup` asks for that once,
on macOS), in every browser now, not only Safari. Pairings made over plain
`http://127.0.0.1:47321` move to https on their own, and the chip's menu says
which one is in use. Plain http is only the fallback for a browser that doesn't
use the system's certificates (Firefox), and it is still local: `127.0.0.1`
never leaves the computer, only the reader's own site may call it, and every
call needs the Companion's token.

**VS Code from the site.** The extension isn't on the Marketplace, and a page
can't install one. The Companion can, though. Under *Your compute* the
Companion's row says whether VS Code is there and has the Reader extension,
with **Add Reader to VS Code** when it doesn't. A project's bar shows the
same button next to **Open in VS Code** until it's added.
(`/companion/vscode`: the site's origin and the Companion's token, then
`code --install-extension` with the site's `.vsix`.)

The site is also an installable web app (`public/manifest.webmanifest`).
Chrome and Edge offer **Install** in the address bar, and Safari offers
**File → Add to Dock**. That gives it a window and an icon of its own,
without the Companion.

**Run it just for now** with one line pasted into a terminal. It runs until
the terminal closes:

```bash
curl -LsSf https://koios.dev/companion.sh | sh                                  # macOS, Linux
powershell -ExecutionPolicy ByPass -c "irm https://koios.dev/companion.ps1 | iex"  # Windows
```

It installs [uv](https://docs.astral.sh/uv/) once if it isn't there. Then it
runs the Companion, a small Python package (`companion/`), with its own Python.
The Companion starts a Jupyter server on `127.0.0.1:47321` that only this
site may call. It opens the Playground with a pairing link, and one click on
**Connect** saves the computer under *Your compute*. Nothing is pasted, and the
token is kept across restarts, so a browser paired once stays paired. Without
a browser there, type the code it prints into the card instead.

- **The folder** is `~/Reader` (`--root` to change it). A project's files are
  in `~/Reader/playgrounds/<name>`, so they can be opened in any editor.
- **Your code's Python** is `~/Reader/.venv`, made once. The console's `python`
  and `pip install …` mean that environment, and so do the notebooks. To use
  one you already have (a conda env with torch, say), pass
  `--python /path/to/python`.
- **Options** go after `sh -s --`: `--no-browser`, `--root DIR`, `--python PY`,
  `--port N`, `--name NAME`. They are remembered in
  `~/.reader-companion/config.json`, and the Companion started at login uses
  them too. `reader-companion setup` also takes `--no-vscode` and `--no-login`.
- **A real terminal.** A playground on the Companion opens a terminal
  (xterm.js on Jupyter's terminals) in the project's folder. It runs your own
  shell: zsh with oh-my-zsh, bash or fish. Your rc files load first, and the
  project's Python is activated on top, as VS Code's terminal does. The shell
  lives on the Companion, so leaving the tab and coming back finds it as it
  was. **Commands** keeps the old command box, and in split mode it is still
  the one that copies the folder over before a command.
- **Safari** won't let an `https` site call `http://127.0.0.1`. So on a Mac
  the installed Companion also listens on **`https://127.0.0.1:47331`**, and
  hands every connection (websockets too) to its server on 47321. The
  certificate is made on the Mac, for `localhost` and `127.0.0.1` only, and
  isn't a CA, so it can vouch for nothing else. `reader-companion setup` asks
  macOS to trust it, which asks for your password once (`reader-companion
  trust` asks again). From then on Safari finds the Companion on its own,
  through every restart. Without that,
  the card's command adds `--tunnel` (`… | sh -s -- --tunnel`). The Companion then
  also opens a Cloudflare quick tunnel (`https://<words>.trycloudflare.com`,
  no account needed; `cloudflared` is downloaded once), and its link carries
  that address. The page accepts only a `trycloudflare.com` address from a
  link. The tunnel's address changes each start, so the link the Companion
  opens reconnects the computer the browser already knows, with no click.

**Run, agents, and VS Code in the page.** A project's **Files** tab has, for
the open file, **▶ Run** (⌘↵), as VS Code's ▶ does: the command comes from
the file's language and what the machine has (`src/lib/languages.ts`):
`python main.py`, `node`/`bun`/`deno`, `go run`, `gcc`/`g++` into
`.reader/bin/` and run, `rustc`, `java File.java`, Ruby, R, Julia, shell and
more. It saves first and types the command into the terminal below, so
`input()` and Ctrl-C work. The Companion says what is installed
(`/companion/tools`), looked up through your own shell and rc files, since one
started at login has a bare PATH. A language with nothing to run it says what
to install. On Colab or a plain Jupyter server, the machine is taken to be
Linux with Python and a compiler. The editor highlights those languages too.
While a command runs in a terminal, the Companion also says which one
(`/companion/terminals`, from the pty's foreground process group), so it
shows as the playground's run from any page ([Running playgrounds](#running-playgrounds)).

**Agents ▾** in the console lists the coding agents with a command line on the
machine (Claude Code, Codex, Gemini CLI, Copilot CLI, Aider, …) and starts one
in the project's folder, in the terminal. With none, it offers their installs.

**Editor | VS Code** switches a project whose files are on a Companion to
VS Code itself, in the page, on the same folder: `code serve-web`, Microsoft's
VS Code for the browser, from the VS Code installed on that computer
(`companion/reader_companion/tools.py`). It starts on first use (the first time
downloads VS Code's server, a minute or two) on 127.0.0.1 with a connection
token only the Companion knows. The page reaches it through the Companion at
`/companion/vscode/<secret>/`, which adds the token and lets only the site
frame it, so it works through the tunnel too. Your extensions, coding agents
included, are linked in from `~/.vscode/extensions`. Settings and sign-ins
are its own, in `~/.reader-companion/vscode`. Starting it accepts the
[VS Code Server license](https://code.visualstudio.com/license/server). If a
browser keeps the frame blank, **Open in a new tab** opens it on its own.

**VS Code.** A project on the Companion has **Open in VS Code** in its bar.
It is a `vscode://file/…` link to the project's folder, so it works with
nothing else installed. The **Reader Playground** extension (`vscode/`)
adds the rest:
- **Side bar:** the Companion's projects, the papers the open project cites,
  and the Companion itself (running or not, its folder, its Python).
- **Citations:** `¶ FlashAttention-2 §3.1` in a file becomes a link to that
  paper on the site.
- **Python:** in a Reader project, the Python extension uses the Companion's
  environment, so notebooks and the terminal run the same Python as the site.
- **Starting the Companion:** **Reader: Start the Companion** runs the card's
  command in VS Code's terminal.

The extension reads the Companion's settings and the `.reader/playground.json`
the page writes into each project folder. It keeps nothing of its own. To
install it, use the card's **VS Code** tab:
`curl -LsSfo /tmp/reader-playground.vsix https://koios.dev/vscode/reader-playground.vsix && code --install-extension /tmp/reader-playground.vsix`.
`npm run build:pages` builds that `.vsix` (`scripts/build-vscode.mjs`: esbuild,
then the same zip writer as the Companion's wheel). To publish to the
Marketplace instead, run `cd vscode && npx @vscode/vsce publish` with a
publisher of your own.

The extension also brings the site's look to VS Code: **Reader Light** and
**Reader Dark**, colour themes made from `src/styles.css`
(`scripts/vscode-themes.mjs`, checked by the tests).

**The terminal's look** follows the site's theme: the page's paper, ink and
accent, and ANSI colours from its own palette. It switches with the theme,
light, dark or glass, while it's open. Prompt icons (powerlevel10k, starship) draw with Nerd Fonts' symbols, which
the site serves (`src/fonts/`) because Safari won't let a page use a font you
installed yourself. A dropped connection reconnects on its own, to the same
shell with its recent output.

**What's protected, and how.**
- **Who can call it:** everything needs the server's token (32 random bytes,
  kept in `~/.reader-companion/config.json`, mode 600), and only this site's
  origin is let in. The pairing code is single-use, and a new one is made
  after 15 minutes or 10 wrong tries.
- **Page to Companion:** on `127.0.0.1` it never leaves the machine. Through
  the tunnel it is HTTPS to Cloudflare and an encrypted tunnel from there to
  the Companion. Cloudflare can see that traffic, as for any site it fronts.
  Use Chrome, Edge or Firefox without `--tunnel` to keep everything on the
  machine.
- **Server to kernel:** these talk over Unix sockets only your user can open
  (`KernelManager.transport = ipc`), not TCP ports. That is also what
  ipykernel's "running over TCP without encryption" warning asks for.

`npm run build:pages` builds the Companion's wheel, the one-line installers,
the setup scripts and the double-click files (`download/`) into the site (`scripts/build-companion.mjs`, in Node, so no Python is needed
to build). The design, and what comes next (a login service, live updates
from disk, VS Code, GPU machines through a relay), is in
[docs/companion.md](companion.md).

### A Jupyter server of your own

The PC and the GPU machine are each a plain Jupyter server. The page talks
to it the way it talks to a Colab runtime: the same kernel client, the same
probe of the machine, the same contents API. The Companion above starts one
for you. To start one by hand, **Your compute → + Add a server** gives the
command for this site's address:

```bash
pip install jupyter_server ipykernel
jupyter server --ServerApp.allow_origin='https://koios.dev' --ServerApp.root_dir="$HOME/reader-playgrounds"
```

Paste the address Jupyter prints, with its `?token=`. The page tests it
before keeping it, and keeps the address and the token in this browser only.
A GPU elsewhere can be reached in three ways: run the same command there and
tunnel it to this PC with `ssh -N -L 8890:localhost:8888 you@host`, then add
`http://localhost:8890/?token=…`; use the pod's own HTTPS address on RunPod
(`https://<pod>-8888.proxy.runpod.net/?token=…`, with the server on
`--ServerApp.ip=0.0.0.0`); or use any HTTPS Jupyter that allows this origin.
Chrome may ask once to let the site reach your local network: allow it.
Safari will not let an `https` page reach `http://localhost`, so use Chrome,
Edge or Firefox for a server on this PC.

![adding a server: on this PC or a GPU elsewhere, the command to start one, the address with its token, Test and save](playground-server.png)

### The notebook, and the files

A playground's **Notebook** tab is the same notebook as a paper's: cells,
Markdown and maths, Shift-Enter, Run all and its queue, the ask bar that
writes and fixes cells, and the **Runtime** and **Metrics** panes. The only
difference is that it runs on the machine the playground names. On a Jupyter
server the runtime pane reads the machine the same way it reads Colab's
(GPU, CPU, memory, disk), and the session and units are left out because
the server is yours.

![a notebook on this PC: a cell run on the Jupyter server, and the machine read in the Runtime pane](playground-notebook.png)

The **Files** tab is a tree, an editor (<kbd>⌘S</kbd> saves) and a
**console**. A command typed there runs in a real shell on the machine,
in the playground's folder, through the same kernel the cells use. Its
output streams in under it, and a loss it prints is drawn as a curve. When
the files and the machine are apart, the run first **copies the folder onto
the machine** and then **brings back** what it wrote. The **Sync** pane holds
the rules for both: what is not copied (`.git/`, `data/`, weights, like a
`.gitignore`) and what comes back (`runs/`, `results/`, `*.csv` …). Both
directions carry text files up to 2 MB; data and weights stay on the machine
and are fetched there. A second tree shows the folder as it is on the
machine, and its files can be opened and edited there too.

![files on this PC, code on the GPU box: the editor, the console's run on the remote machine with its loss, and results/ brought back](playground-project.png)

![the Metrics pane, dark: the loss a console command printed](playground-metrics-dark.png)

- **On Colab, an idle stop.** A playground on Colab can stop its runtime
  after 10 minutes to 2 hours with nothing running. The default is 30
  minutes, and the stop only happens while the tab is open — on any page of
  it, not only the playground's own.
- **From a paper's notebook.** **Export → Copy into a new playground** takes
  the cells as they are into a playground that cites the paper, and opens it.
- **What is kept.** The playground, its notebook and the files of one that
  lives in this browser are kept in IndexedDB, in this browser. A folder on
  a server is a plain folder there and stays when the playground is
  deleted.

The store, the starts and the sync are `src/lib/playground.ts`. The kernel
client for Colab and for a Jupyter server alike is `src/lib/colab.ts`, through
`chooseBackend`. The pages are `src/components/Playground.tsx` and
`src/components/PlaygroundWorkspace.tsx`. `scripts/playground.test.mjs`
checks the addresses, the parsers and the sync rules.
`scripts/playground-smoke.mjs` drives the whole page in a browser against two
real Jupyter servers, one for this PC and one for the GPU machine, and
photographs it. The design behind it, and what is not built yet, is in
[docs/playground.md](playground.md).

### Turning compute on and off

Every place code can run — **Colab**, each of your computers, each server you
added — has a switch. On, it is offered wherever you choose where code runs.
Off, it is left out of those choices until you turn it on again. Nothing is
removed, and a playground already on it keeps it. Where code is set up,
"Where should it run?" starts on a place that is on. If you pick Colab while
it is off, it says so and offers **Turn it on**. While something runs, there
is also **Stop**:

- **Colab:** every runtime this tab has, which is what spends units. Its
  units per hour show while it runs.
- **A computer's Companion:** its Jupyter server and every kernel on it. It
  stays off until started again, and on this computer **Start** brings it back.

All of it is in **Settings → Compute**. Where else it shows is the choice
just under it, **Where to turn it on and off**:

- **Everywhere** (the default): Settings; a switch on each place to run
  where a project's code is set up, with **Manage compute** linking to
  Settings; and a **Compute** chip in the rail. The chip lights while a Colab
  runtime runs and opens the same list.
- **Only in Settings**.
- **Settings and the cards**: no chip.
- **Settings and the rail**: no switches on the cards.

### Storage & compute

A project's files and its machine are two parts, each replaceable on its own.
**Storage & compute**, in the project's bar, lists every place the files could
be kept that is connected now (Google Drive, each computer with the Companion,
the Colab machine's own disk) with its free space, and every machine the code
could run on, with whether it is on. **Move files here** has the machines move
the files themselves: the source packs one archive into R2 through the Worker
and the destination unpacks it and checks every file, or a machine fetches from
or sends to Drive directly. So a move is fast, takes checkpoints and data too,
and goes on with the page closed. **Run here** changes the machine and leaves
the files where they are. How it works, the setup it needs (an R2 bucket) and
its limits are in [docs/storage-moves.md](storage-moves.md).
The whole process, from moving the files to working from one terminal, is
written up with flowcharts and screenshots in
[docs/files-here-compute-there.pdf](files-here-compute-there.pdf).

![The Storage & compute panel: places for the files with their free space and Move files here, machines with Run here](storage-compute-panel.png)

With the files on your computer and the code on Colab or a server, the panel's
first terminal is a shell on your computer, in the project's folder. From it,
`koios run python train.py` copies what changed to the compute, runs the command
there and shows its output live. `koios shell` opens a shell there, and
`koios pull outputs/` brings results back. **+** opens a terminal on the compute
directly. This needs Companion 0.17.0 or later; details in
[docs/compute-link.md](compute-link.md).

### Running playgrounds

Each playground has its own kernel: its own Python, on its own machine. The
kernels run side by side, so two playgrounds run at once, on two machines or on
one, and the paper pages have a kernel of their own besides. A run belongs to
its machine, not to the page. Leave its page, open another playground, or read
a paper, and it goes on; open the playground again and you are back in the same
kernel, its variables and all. A command in a playground's terminal and a coding
agent at work count as runs too.

![two playgrounds running at once, on two machines, in the dock over the library](playground-running-alongside.png)

How what runs, and what can be picked back up, is shown around the app is yours
to choose: **Show running as…** on the Playground's home, or
**Settings → Running playgrounds**. There are five ways, each on or off. The
first two are on to begin with.

- **A · Running now, on the Playground's home.** A shelf at the top with each
  playground running now. Each card shows what it is on (*cell 9 of 14*,
  *$ python train.py*, *terminal · python train.py*), the last line it printed,
  how long it has run, a bar when the output or Run all says how far it has got,
  **Stop** and **Open**. Each playground in the list says what coming back to it
  will be like:
  - *Running*.
  - *Idle · variables kept*, with **Shut down** beside **Resume**. A kernel left
    up keeps its variables and, on Colab, uses units.
  - *Finished*.
  - *Failed*, with its error.
  - *Stopped*, with the code kept and the variables gone.

  ![the Playground's home with a playground running: its card on the Running now shelf, and its state in the list](playground-running-shelf.png)
  ![the list after the runs: each kernel kept, idle with its variables; a toast says one finished](playground-running-states.png)

- **B · A dock and a count, on every page.** The rail's **</>** button counts
  what runs. Hover it for each run and where it has got to. A dock in the corner
  of every page shows each run's bar and last line, with **Stop** and **Open**;
  it folds to a pill and goes when nothing runs. A toast says when a run
  finishes, fails or is stopped, with a button to its results or its error.

  ![the library, with a playground running: the count on the rail, its pop-up, and the dock](playground-running-dock.png)

- **C · P opens a switcher.** <kbd>P</kbd> from anywhere lists the playgrounds,
  the running ones first, then the ones that need a look, then the rest. Type to
  narrow it, and use the arrows and Enter. On a paper's page, <kbd>⌘</kbd><kbd>↵</kbd>
  puts the one picked beside the paper (E).

  ![P's switcher over the library: running first, then one idle with its variables kept](playground-running-switcher.png)

- **D · Tabs across the top.** The playgrounds opened in this tab stay as tabs
  above every page, each with a live dot (and how far it has got). Closing a tab
  stops nothing.

  ![tabs for the playgrounds above the library, one of them running](playground-running-tabs.png)

- **E · Beside the paper.** Reading a paper that a playground cites, that
  playground's cells sit at the side of the page, live: the cell running, what
  each printed, **Run** on any cell, **Stop** and **Open**. A cell run there runs
  in the playground's own kernel, on its machine, and you stay on the paper.

  ![a paper's page with the playground that cites it beside it: a cell run from there, its output under it](playground-running-peek.png)

**On Colab, a machine of its own.** A playground on Colab gets a Colab machine
(a runtime) of its own, with its own GPU, memory and disk, of the kind it asks
for: one playground on an A100 and another on a T4 run side by side. Colab
assigns a machine per notebook, and each playground has its own notebook id,
made from the playground's id, so it is the same machine from any browser you
sign in to. Each machine uses compute units of its own. **Shared**, in the
playground's *Where it runs*, puts it on the browser's machine instead, the one
the paper pages use, with the other playgrounds set to share: fewer units, one
GPU between them (each still has its own Python). Shut down, or moving the
playground off Colab or to Shared, stops its own machine and only that one.
When your Colab plan allows no more machines at once, the playground shares the
browser's for now and says so, until one is stopped in Colab.

**Several machines: a pool.** A project can run on more than one machine —
more Colab machines of their own, your own computer through its Companion, a
GPU server, mixed as you like (the machine chip → *Run on more machines…*).
They are separate machines, one job each: a console command goes to one you
pick, or to all at once, each told its place as `KOIOS_RANK` and
`KOIOS_WORLD` so one script can take its own seed, config or slice of the
data; each has its own terminals and its own row in the Runtime pane. What a
pool is not — one big GPU — and why Colab's network rules that out, is in
[docs/compute-pool.md](compute-pool.md); how it is built, with figures,
in [docs/compute-continuity.md](compute-continuity.md).

**From another computer, while it runs.** Start a command in a project on one
computer, sign in on another, open the project, and it is the same kernel
and the same run: the browser that started it keeps, under your account on
the proxy, which machine the project is on, the kernel on it and what is
running there (the request, and where the command logs its output on the
machine) — never the output itself, and no tokens. The browser that opens
the project elsewhere joins that kernel instead of starting a second Python,
shows the command's output so far from its log, follows the rest as the
kernel sends it, and can stop it. The same holds for a reload. A notebook
cell started elsewhere is followed from the moment you join; its earlier
output stays with the browser that ran it. Rows go when the machine stops,
and after two days untouched. The design, with the join and the follow drawn
out: [docs/compute-continuity.md](compute-continuity.md).

**Checkpoints, when a machine goes.** A Companion closed, a laptop shut: the
job on it is gone, not paused. So a project's code can `import koios`, a small
helper the page writes into the project's folder on every machine: it saves a
checkpoint on a cadence and, when the Companion is shut down on purpose, at
once — the Companion asks each running job to stop and gives it a minute
before it goes. Each save shows under the run's output. When a machine goes
away, the project says so with the last checkpoint it reported (step, time,
metrics) and offers **Resume** there or on another machine, which runs the
command again with `KOIOS_RESUME` set for the helper to pick up. Section 6 of
[docs/compute-continuity.md](compute-continuity.md) has the helper's API
and where a checkpoint can be resumed from; section 7 walks the whole thing
through — the app on two computers of yours and a Colab GPU behind one
project, run on all three, picked up from another browser, one machine lost,
and the job resumed.

**Terminals and agents.** A command in a playground's terminal shows like a cell's
run, with its last line, and **Stop** sends it Ctrl-C:
- **On a Companion**, the Companion says exactly what each terminal runs
  (`/companion/terminals`, from each pty's foreground process group).
- **On a shell on Colab's runtime**, the shell's helper says the same.
- **On another Jupyter server**, the page keeps a small connection of its own to
  the terminal after its pane closes. A command entered there runs until the
  shell's prompt comes back.

The coding agents work the same way: the panel's AI agent while it edits the
files, and Claude Code or Codex while a request runs on the machine.

![the library, with a command running in a playground's terminal on the Companion: the dock shows the command and its last line](playground-running-terminal.png)

**What is kept, and where the code is.** How each run ended is kept in this
browser. A notebook cell that finishes while its page is closed has its outputs
saved with the notebook, as if the page had been open. On Colab, a playground's
idle stop works from any page, and stops its machine when nothing else is on it.
- `src/lib/colab.ts` keeps a session per playground: a kernel per scope, and the
  foreground one is what `colabNow()` shows.
- `src/lib/playgroundRuns.ts` follows the runs, and `src/lib/jobWatch.ts` the
  terminals and agents.
- `src/components/PlaygroundRuns.tsx` and `PlaygroundPeek.tsx` draw them.

**Tests.**
- `scripts/playground-runs.test.mjs` checks the reading of a run's output and of
  a terminal's screen, and runs the Colab shell's helper against a real bash.
- `scripts/running-smoke.mjs` drives the five ways, and runs side by side, end to
  end against two real Jupyter servers.
- `scripts/running-jobs-smoke.mjs` drives the terminals, on a Companion and on a
  plain Jupyter server.
- `scripts/colab-machines-smoke.mjs` drives Colab playgrounds against a stand-in
  Colab that assigns a machine per notebook: two on machines of their own (a T4
  and an A100) at once, one shared, Shut down stopping one machine, and the tier
  limit.

## Calendar

The **Calendar** is the signed-in Google account's calendar, in the rail beside
Code: every meeting in the account's calendars, by **day**, **week** or
**month**. It is a page of its own at `/calendar`, and the library and the dock
step aside for it as they do for the Playground.

![the week: seven columns on a time axis, the all-day row above, today marked with the line of now, overlapping meetings side by side](calendar-week.png)

The first time, the page offers to **connect** the calendar. Google asks for
two scopes — `calendar.events`, the events of your calendars to read and
write, and `calendar.calendarlist.readonly`, the list of them — asked for on
their own like Colab's scope, on top of the sign-in's identity and Drive.
Your calendar changes only when you change it here: a meeting added, changed
or deleted, or an invitation answered. The grant is remembered in this tab with the sign-in;
after Google's hour it is renewed quietly, and Settings → Google says whether
the calendar is connected, with **Forget** beside it. Taking the permission
away for good is done at myaccount.google.com/permissions.

- **Week** (the default) — seven columns on a time axis, the week starting on
  the day it does where you are. All-day events and ones that run past
  midnight sit in a row above the hours; meetings that overlap share the
  column side by side; today is marked, with a line at now, and the grid opens
  an hour before it. A meeting you declined is struck through, one you have
  not answered is drawn dashed, a tentative one is hatched.
- **Day** — one column, with the day's meetings as a list beside it: the time
  and length of each, where it is, **Join** for one with a video call, how many
  hours the day has in meetings, and the one on now.
- **Month** — six weeks of seven days, each day's first three events on it and
  the rest behind **+N more**, which opens the day.

![the day: the column beside its list, with Join on the meetings that have a call](calendar-day.png)

![the month, with all-day events as bars and a full day folded behind "+2 more"](calendar-month.png)

Click a meeting anywhere and a card opens beside it: when and for how long,
where, how many guests and how many are going, which calendar it is on and
your answer, the description, **Join**, and **Open in Google Calendar**.
Under those, **Add to a project** tags the meeting with the project it is
for, from the [projects](#projects) you are working on; a tagged meeting
carries the project's mark in every view and names it in the day's list, and
the card's **Open project** goes there. A meeting that repeats is tagged as
its **whole series** by default — every group meeting, say — or **this one
only**. The tag is kept on the project's record (`meetings` in its
`ProjectInfo`), so it goes to Drive with the library and is the same in every
browser; **No project** takes it off.

![a meeting's card with its project picked, Open project beside it, and Whole series chosen](calendar-tag-card.png)

![the month, every group meeting carrying the project's mark](calendar-tag-month.png)
Every calendar the account keeps is a chip under the title; click one to hide
it from the page, and again to bring it back. **Today**, **‹** and **›** step
the view; so do <kbd>T</kbd>, <kbd>←</kbd> and <kbd>→</kbd>, and <kbd>D</kbd>,
<kbd>W</kbd> and <kbd>M</kbd> pick the view. The page reads the calendar again
every five minutes while it is open, and **Refresh** does so now.

![a meeting's card over the week](calendar-card.png)

**Adding and changing.** Click an empty hour on the week or the day and the
editor opens with that half hour as the start, an hour long; **New** at the
top does the same for the next half hour of today, and a double-click on a
day of the month for nine that morning. Title, date and times or **All day**,
the calendar it goes on (your own, or a shared one you may write to), where,
notes, and for a new event **Add a Google Meet call**; **Save** writes it to
Google and it is on the grid. A meeting's card has **Edit** and **Delete**
when its calendar is yours to write, and, for an invitation, **Going? Yes ·
Maybe · No**, which is sent as your answer with the other guests left as they
were. One meeting of a repeating series is changed or deleted on its own; the
rest of the series stays. A calendar you can only read — a subscribed holiday
calendar, a colleague's shared read-only — shows its meetings without any of
this.

![a new event drafted in the editor over the week](calendar-editor.png)

**A call, and its notes.** The editor's **Video call** is *None*, *Google
Meet* (made by Google when you save) or *Zoom*: paste a meeting's link,
**Use my room** for your own (Settings → Account → Meetings), or **Make
one** — a Zoom meeting at the event's time, made by the site's Zoom account
when the Worker has one (below). The Zoom link goes on the event where every
calendar app shows it, as its place and the first line of its description.
**Notes** — *Off*, *Reader* or *Granola* — and the event's **project** sit
under it; the notes are filed in the project's
[logbook](#the-logbook-meeting-notes-links-a-notepad-and-a-whiteboard), where
everyone in the project reads them, and the meeting's card says where:
*Reader will take notes …*, then *Notes filed in … · Open notes*.

- **Reader** takes the notes itself, on your computer, with **no bot in the
  call**: in the [Koios app](desktop-app.md) on macOS or Windows,
  [Recall.ai's Desktop Recording SDK](https://recall.ai/product/desktop-recording-sdk)
  finds the Zoom, Meet, Teams or Slack meeting open on the computer and records
  its sound — the call and your microphone — sending back what is said, and by
  whom, as it is said. Press **Join** on the calendar and the offer is in
  Reader's corner at once, while the call's lobby is up — *Reader will take
  its notes once the meeting opens → the project*, with **Not this time**, or
  **Take notes** with the project to pick for an event not set to notes — and
  a notification says the same over the call's own window. A meeting set to
  Reader notes starts by itself when it opens; any other meeting is offered,
  with the project to file it in; and **Record a meeting now**, on the
  logbook, records one round a table. Settings → Meetings chooses how a meeting joined from the calendar is
  recorded: **Find the meeting app** (Zoom, Meet in Chrome, Teams, Slack —
  who spoke is known; a call not found within half a minute is recorded from
  the computer's sound instead) or **Record the computer's sound** (any app
  or browser — Safari, FaceTime, anything — the computer's sound and the
  microphone from the moment Join is pressed, as Cluely does; speakers are
  numbered, not named). A meeting for a project is recorded by
  its **host** alone — the organizer, or whoever made it on their own
  calendar — so one meeting makes one set of notes; on anyone else's
  computer the card says whose it is, and the notes reach them through the
  project all the same. A card
  in the corner shows it all the while — how long, the last thing said, the
  project, **Stop**. When it ends, the transcript is written up by your Ask AI
  model (summary, decisions, action items, open questions) and filed with the
  transcript. Settings → Account → Meetings turns the starting by itself and
  the offering off, and on a Mac asks for the microphone, screen and
  accessibility permissions the recorder needs.
- **Granola** — the AI notepad, also on your own computer — reads the same
  Google Calendar and takes the meeting's notes; once the meeting has ended,
  Reader reads them back with your Granola API key. Join reads
**Join Zoom**, **Join Meet** or **Join Teams** for the call it is.

![a new event with a Zoom meeting made for it, Granola taking notes, and the project picked](meetings-editor.png)

![this morning's meeting: Join Zoom, and its notes filed in the project from Granola](meetings-card-filed.png)

![Join pressed on the calendar: in the corner, Reader will take its notes once the meeting opens, for the project, with Not this time](notes-join.png)

![a meeting in progress, recorded by Reader on this computer: how long, the last thing said, the project, Stop](notes-recording.png)

![the meeting written up in the logbook, Recorded by Reader, with its transcript](notes-logbook.png)

Recording needs a [Recall.ai](https://www.recall.ai) key on the Worker, which
makes each recording's upload token (`/notes/upload`); the key never reaches
the app or the page:

```bash
npx wrangler secret put RECALL_API_KEY
# and in wrangler.toml, under [vars]:
# RECALL_API_URL = "https://us-west-2.recall.ai"    # the region your Recall workspace is in
# RECALL_TRANSCRIPT = "recallai_streaming"          # the transcription provider set up in Recall
```

Everyone in the call should know it is being recorded: the card says so when
a recording starts by itself, and in some places the law asks for everyone's
consent.

Making Zoom meetings is the Worker's, as a Zoom *Server-to-Server OAuth*
app (scope `meeting:write:meeting:admin`); without it, links are pasted:

```bash
npx wrangler secret put ZOOM_CLIENT_SECRET
# and in wrangler.toml, under [vars]:
# ZOOM_ACCOUNT_ID = "…"
# ZOOM_CLIENT_ID = "…"
# ZOOM_USER = "lab@example.org"                 # whose meetings; "me" when unset
```

Granola's API keys are made in Granola under Settings → API (its Business and
Enterprise plans). The key is kept in the browser and passed through the
Worker (`/granola/…`), which reads only the list of notes and one note, and
keeps nothing. The notes are matched to their meeting by its calendar event,
else by its title at its time, and each meeting is filed once.

![the week in the dark theme, on the two-zone rail](calendar-week-dark.png)

## Addresses

Every page has its own address, so a link can be kept or shared, a reload
stays where it was, and Back and Forward go between pages:

| | |
|---|---|
| `/` | Home |
| `/library`, `/reading`, `/unread`, `/finished`, `/unsorted`, `/junk` | the library's lists |
| `/collection/?id=<id>` | a collection |
| `/paper/?id=<id>` | a paper |
| `/usage` | the usage page, for its owner |
| `/playground`, `/playground/?id=<id>` | the Playground, and one playground |
| `/calendar` | the Calendar: the signed-in account's meetings |

Panels such as the library, the dock and Ask AI open over a page and do not
change its address. The tab's title names the page. `src/lib/route.ts` maps
pages to paths and back. `npm start` and `vite` send every unknown path to
the app, and `vercel.json` does the same with a rewrite. GitHub Pages serves
only the files that exist, so `npm run build:pages` writes a copy of
`index.html` for each fixed address (`scripts/pages-routes.mjs`), and a page
with an id keeps it in the query, so a reload is always answered by one of
those files. Older links with the id in the path, such as `/reader/paper/…`,
reach the site's `404.html`, which sends them on to `/reader/?route=…`; the
app puts that address back, then rewrites it in the new form.

## Layout

```
server/api.js           the /api routes (arXiv and PDF proxy), dev and prod
server/fetchPdf.js      which URLs the PDF route will fetch, and what it accepts
                        back; shared with the Cloudflare Worker
server/index.js         production Express server
src/lib/anchor.ts       text-quote anchoring: resolve, paint, unpaint
src/lib/route.ts        each page's address, and the page an address names
src/lib/calendar.ts     the Calendar page: the days each view shows, where a
                        meeting goes on the grid, and Google Calendar read
src/lib/logbook.ts      a project's logbook: meeting notes, links, notepad,
                        whiteboard strokes, and the links meetings bring up
src/lib/logbookStore.ts where it is kept: the shared project's room, or here
src/lib/granola.ts      Granola's notes read back and matched to meetings
src/lib/recorder.ts     Reader's own notes: a meeting found on the computer
                        matched to its event, the transcript, the write-up
src/lib/notetaker.ts    the recording as the page runs it, and its filing
desktop/app/notes.js    the Koios app's recorder: Recall's Desktop SDK
src/lib/zoom.ts         a Zoom meeting made by the Worker for an event
worker/logbook.js       the room's side of the logbook
worker/meetings.js      Zoom's Server-to-Server app, and Granola passed through
src/lib/playground.ts   the Playground: playgrounds, Jupyter servers, the
                        files and their sync
src/lib/api.ts          where the proxy is: the build's default, the setting
                        that overrides it, and the check behind "Test it"
src/lib/sources.ts      arXiv / OpenAlex / Semantic Scholar / Crossref search,
                        author search and a person's papers in order, the
                        merge, and the OpenAlex lineage query behind the
                        lookup box
src/lib/sidecar.ts      the annotation format both mirrors write
src/lib/github.ts       the Git mirror: notes, index, BibTeX, one commit a flush
src/lib/contact.ts      the address OpenAlex, Crossref and Unpaywall ask for
src/lib/lookup.ts       dictionary and Wikipedia lookups for a selection
src/lib/lookupPlace.ts  where the lookup card goes: the margin, below or above the line
src/lib/glassLight.ts   the pointer as the light the glass theme catches
src/lib/status.ts       reading, not started or finished
src/lib/paperContent.ts fetches and sanitises the full text
src/lib/pdf.ts          finds a paper's PDF, fetches it (Drive first, then each
                        known copy in turn), and saves it
src/lib/locations.ts    every place a paper can be read from, and the Scholar links
src/lib/scholar.ts      the Google Scholar source, through the proxy
server/scholar.js       Scholar's pages, fetched and parsed; also the politeness
                        and the telling apart of a captcha from a network block
server/scholarBrowser.js  the same, through a real Chromium (SCHOLAR_BROWSER=1), and
                        the window a captcha is shown in
server/serpapi.js       Scholar through SerpApi instead, when SERPAPI_KEY is set
server/serply.js        Scholar through Serply instead, when SERPLY_KEY is set
server/webSearch.js     The web for Ask AI's Web button: a search (Tavily, Brave, Serply or SerpApi) and a page as text
worker/tavilyUsage.js   What the Tavily key has spent this cycle, from Tavily's own usage endpoint, for the usage page
server/profileReader.js DeepSeek reading Serply's profile snippets for a person's affiliation
server/contributionReader.js  DeepSeek putting a paper's contributions statement to its authors
src/lib/google.ts       Google Identity Services + Drive REST
src/lib/driveSync.ts    what a synced paper looks like in Drive
src/lib/store.tsx       app state, the library's trips to and from Drive, the sync queue
src/lib/driveLibrary.ts the library as library.json in the account's Drive
src/lib/db.ts           IndexedDB wrapper, one database per account
src/components/         the UI
scripts/smoke.mjs       browser smoke test (see below)
scripts/pdf-proxy.test.mjs  what the PDF proxy serves and what it refuses
scripts/search.test.mjs     query shapes, de-duplication and ranking
scripts/lookup.test.mjs     the dictionaries behind the lookup card, and where it goes
scripts/glass.test.mjs      every glass wallpaper has its gradients and its rule
scripts/locations.test.mjs  which copies of a paper are collected, how duplicates
                            fold together, the order they are tried in, and the
                            fall-through when one will not answer
scripts/versions-drive.mjs  the whole chain in a browser (see below)
scripts/account-library-smoke.mjs  one library per account: two fake Google accounts on one
                            browser, and the library back from Drive on another
scripts/scholar.test.mjs    reading Scholar's HTML, pinned to saved fixtures
scripts/scholar-captcha.test.mjs  the captcha window's routes, and what they refuse to open
scripts/serpapi.test.mjs    Scholar through SerpApi, pinned to its documented answers
scripts/scholar-flow.mjs    Scholar search → versions → download → Drive → viewer
scripts/scholar-live.mjs    asks the real Scholar; run by hand, not in CI
scripts/fetch-paper.mjs     find and download a paper from a terminal, with no
                            browser and no proxy — `npm run fetch`
scripts/fakeGoogle.mjs      Identity Services and Drive, stubbed, for the two
                            browser tests
scripts/github.test.mjs     what the Git mirror writes, and that a flush is
                            one commit
scripts/proxy-setting.test.mjs  which proxy address wins, and what is refused
scripts/bundle.mjs          loads the app's TypeScript into the test runner
```

Your library, collections and highlights live in your Drive
(`Papers_collection/library.json`), with a copy per account in IndexedDB.
Settings and the last view live in `localStorage`.

## Tests

```bash
npm test                       # everything below that needs no network
npm run test:api               # the PDF proxy's rules, and the institutional sign-in around it
npm run test:unit              # query building, merging, citations, the Git mirror, the proxy setting

npm run build && npm start     # in one terminal
node scripts/smoke.mjs         # in another
node scripts/assistant-smoke.mjs  # Ask AI on Claude, with Anthropic's API stubbed
node scripts/deepseek-smoke.mjs   # Ask AI and Explain on DeepSeek, with DeepSeek's API stubbed
node scripts/gemini-smoke.mjs     # Ask AI and Explain on Gemini, with Google's API stubbed
node scripts/notes-smoke.mjs   # the notes beside the page, and in a window over the PDF
node scripts/explain-notes-smoke.mjs # keeping diagrams, code, tables, maths and passages from Explain
node scripts/paper-notes-smoke.mjs   # keeping figures, tables and passages from Reflow and the PDF, and snipping
node scripts/notes-per-paper-smoke.mjs # each paper's own notes, the list of all of them, and the library's counts
node scripts/notes-views-smoke.mjs     # List, Document, By section, Jots and the Board; stickies on the PDF
node scripts/recommend-smoke.mjs  # papers named in an answer: cards, Find, Add, the list
node scripts/copies-smoke.mjs  # a poster passed over, another copy picked by hand
node scripts/hover-smoke.mjs    # the cards over an author's name and a citation
node scripts/pdf-book-smoke.mjs # a Scholar byline read right, the venue's card, the PDF as a book
node scripts/pdf-assistant-smoke.mjs # every author off the PDF's first page; Ask Claude reading a PDF
node scripts/library-smoke.mjs  # the list and cards, selecting, moving, marking, Junk and back
node scripts/live-smoke.mjs     # the people in a shared project's bar, the card, the list, following, the share dialog
node scripts/calendar-smoke.mjs # the Calendar page: connecting, the week, the day, the month, a meeting's card
node scripts/logbook-smoke.mjs  # a meeting with Zoom and Granola, Reader recording one, its notes filed, and a shared project's logbook

npm run build                  # then, needing no server of its own:
node scripts/versions-drive.mjs

npm run build:pages            # and the same checks against the static build,
BUILD=dist-pages SITE_PATH=/reader/ node scripts/versions-drive.mjs   # as Pages serves it

node scripts/scholar-flow.mjs  # the Scholar chain, against saved Scholar pages
npm run test:scholar           # ask the real Scholar — by hand, from a laptop
```

`scripts/bundle.mjs` is how the unit tests reach the app's TypeScript: Node can strip
the types itself but will not resolve the extension-less imports the app is written
with, so the module under test is bundled with esbuild first.

A Playwright script that drives a real Chromium through search → add → read →
highlight → open the PDF → download it → look up → comment → note → reload, checks
the panels are on the sides they should be, that a paper opens on its PDF and that
the browser's viewer really renders it, that the highlights re-anchor, that the note
and the chosen mode survive a reload, that results from several sources merge into
one list, that a person's name puts their profile at the top with their papers under
it in either order, that a paper
which is not on arXiv opens on its PDF too, that a synced paper is read back out of
Drive rather than fetched through the proxy twice, and that a paper collected before
Drive was connected is uploaded when it is opened — the copy on screen, fetched once. It writes screenshots to
`.smoke/`, and stubs arXiv, the PDF routes, the dictionary, Wikipedia, OpenAlex,
Crossref and Semantic Scholar, so it needs no network beyond the local server.

`scripts/versions-drive.mjs` drives the chain this reader exists for, on a paper
that is *not* on arXiv: search every index → list every copy → try them in order →
watch the first two fail (a publisher link that gives back a web page, a repository
link that has rotted) → download from the third → upload it to Drive → read it back
out of Drive and show it. It brings its own server and its own Drive: Google
Identity Services, the Drive REST API and the PDF proxy are all stubbed in the page,
so it needs no network and no Google account. It also checks that a name no index
keeps a record for says so, and offers Scholar. `BUILD` and `SITE_PATH` run the same
checks against `dist-pages` under a sub-path, which is the shape the deployed site
is served in.

`scripts/scholar-flow.mjs` does the same for the Scholar source: search Scholar →
open the paper → ask Scholar for every version → try each until one hands over a
file → save it to Drive → show the saved copy. Everything on this side of Scholar
is the shipped code, including the proxy routes and the HTML parsing; only the one
fetch this repository cannot make is replaced, by the saved pages in
`scripts/fixtures/`. It also checks that a captcha is reported as a captcha rather
than as an empty result.

**`npm run test:scholar` is the one that asks Scholar itself**, and it is meant to
be run by hand from a machine Google trusts. It prints what came back for a paper
and for a person, whether anything parsed, and — when nothing did — whether Scholar
refused or the request never reached it at all. `--save` overwrites the fixtures
with what Scholar returned, which is how to find out what changed when the parsing
tests start failing.

## Known limits

- PDF mode hands the file to the browser's own viewer, so highlighting only works in
  Reflow mode — which is why the switch is there, and why choosing it sticks. Reflow
  reads the text out of the PDF itself, so it is as good as the file: inline
  mathematics comes out as the glyphs it was set in, a figure's text lives in
  the picture rather than the text, and a scan has no text to read at all.
  Without a PDF, Reflow needs an HTML rendering, which arXiv has for recent
  papers and ar5iv has for most older ones; otherwise it falls back to the
  abstract.
- A PDF is only there to be had if the paper is open access, or your institution
  subscribes to it. Behind a paywall, every copy in the versions list is the
  publisher's, none of them will answer an anonymous request, and the reader says
  which ones it tried and offers the sign-in above — which only a proxy on your own
  machine can open a window for, never the Worker.
- Google Scholar is scraped, not queried, because there is no API to query. That
  means two things. It breaks if Google changes its markup — `npm test` pins the
  parsing to saved fixtures, so it fails loudly rather than returning nothing — and
  it is refused outright from datacentre IPs, which is where a proxy usually runs.
  `node scripts/scholar-live.mjs` says which of those is happening from a given
  machine.
- The whole PDF is fetched before the viewer sees it, which is what makes a failure
  explainable rather than a blank pane — but it also means no progressive rendering,
  and a cap (64 MB) on how big a file the proxy will pass. The most recent one is
  also held for a minute after it lands so that the viewer and the Drive upload are
  one download; that is one paper's worth of memory, not a cache of your library.
- A static deployment cannot save PDFs to Drive on its own. Drive will not fetch a
  URL for you, and the browser will not fetch a publisher's PDF from the page, so
  without a proxy the only thing that reaches Drive is the metadata sidecar. The
  Worker in `worker/` is what makes the rest of it work, and Settings → Paper proxy
  is where its address goes.
- The Google token is kept in `localStorage` for the hour it lives, so a reload
  stays signed in; there is no backend to hold a refresh token, so after that
  hour Drive re-authorises on the grant already given, and the connect screen
  asks first if the page is opened fresh.
- The GitHub token is kept by the Worker, sealed (see above); only without one can
  it be kept in `localStorage` instead.
- Semantic Scholar rate-limits unauthenticated search fairly aggressively; its author
  endpoints are the first to say so.
- Author disambiguation is the indexes', not ours. OpenAlex and Semantic Scholar each
  merge and split people imperfectly, so one person can appear as two records with
  different citation counts, and two people who share a name can appear as one.
- Crossref and Unpaywall want a contact address, and Unpaywall refuses without one.
  Setting it in Settings is optional; leaving it empty costs you Unpaywall's PDF
  lookups and the faster "polite pool" on OpenAlex and Crossref.
- The lookup box is English-only: the dictionary endpoint and the Wikipedia it
  queries are both `en`.
- A comment made from the lookup box anchors like any other highlight, so in PDF
  mode — where there is no text layer of ours to anchor to — there is no right-click
  box either.

## Copyright

Copyright © 2025–2026 Saurav Vara Prasad Chennuri. All rights reserved. The source is
published to be read, audited and run by the people who use the site; see
[LICENSE](LICENSE) for what that does and does not allow.

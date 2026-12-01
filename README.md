# Koios

**A one-stop platform for researchers: find a paper, understand it with Gemini,
reproduce it in your own Colab, and write the next one — in one window.**
Live at [koios.dev](https://koios.dev).

![the library on the left, the paper in the middle, the highlights pane on the right, and the lookup box over a selection](docs/reader.png)

## What it does

- **Find.** One search box over arXiv, OpenAlex, Semantic Scholar, Crossref and
  Google Scholar — papers or the people who wrote them. Every place a paper can
  be read is listed, with which of them hand out a file; the one that does is
  opened, and what you keep goes to a folder in **your own Google Drive**, with
  notes and the bibliography mirrored to a Git repository you own.
- **Read.** The PDF as typeset, or reflowed as text you can highlight, with notes
  beside the page. Hover an author, a venue or a citation and a card says who
  or what it is. Right-click a passage for what a term means and where the idea
  came from.
- **Understand.** Press **E** and the model writes the whole paper as a lesson:
  the claim at a glance, the intuition before the maths, diagrams it draws
  itself, and runnable code with the output it expects. **Run in Colab**
  executes those cells in your own Colab and checks them against the model's
  prediction. Ask AI (**⌘\\**) answers about whatever is on screen and points
  at the exact passage.
- **Reproduce.** The **Implementation** tab plans the paper as a project for the
  machine you have — build, simplify or skip, datasets and licences, a scaffold,
  a budget — and runs it on Colab, on your computer through the Companion, or in
  VS Code. **Learn** maps any topic as pages written one at a time.
- **Write, together.** Group papers into a **project** with roles, a bibliography
  fetched for you and the code beside it; write the next paper in LaTeX,
  Overleaf-style, compiled on **Google Cloud Run**, citing from the shared
  bibliography as you type, with your co-authors in the same project. The
  reading plan and the group's meetings sit in **Google Calendar**.

## The models

Koios runs on **Gemini** — 3.1 Pro by default, 3.8 Flash and 3.5 Flash-Lite
beside it — on the site's own key, so nobody pastes one. Through **Vertex AI**
the site also offers Google Cloud's other models in the same pickers: Gemini 4
(Argon, Hydrogen, Neon, Carbon), DeepSeek V4.1 Flash and Meta's Muse, served
inside Google's cloud. **Claude** is there for anyone who adds a key of their
own, kept in that browser and sent straight to Anthropic. Every model answers
in the **language** you choose under Settings → Appearance; the site follows
your browser's language until you do.

## Running it

```bash
npm install
npm run dev          # http://localhost:5173
```

```bash
npm run build
npm start            # http://localhost:8080 — the build and the /api routes
```

The `/api` routes are the paper proxy: arXiv and the publishers send no CORS
headers, so a server fetches on the page's behalf. The deployed site uses a
Cloudflare Worker for them (`worker/`, `wrangler.toml`), with Scholar through
SerpApi or Serply, the LaTeX compiler on Cloud Run (`cloudrun/latex`), and
Gemini, Vertex AI and the rest on secrets the Worker holds. Sign in with
Google and everything that spends on the owner's accounts is yours to use.

Tests: `npm test` for the suites, `npm run typecheck`, and the browser flows
under `scripts/`.

## The handbook

Everything above in full — every feature, keyboard shortcut, setting, deploy
step and test — is in **[docs/handbook.md](docs/handbook.md)**, also as a PDF
at [docs/handbook.pdf](docs/handbook.pdf). Start with:

- [Searching](docs/handbook.md#searching), [Getting the PDF](docs/handbook.md#getting-the-pdf) and
  [Papers behind a login](docs/handbook.md#papers-behind-a-login-signing-in-with-your-institution)
- [Ask AI](docs/handbook.md#ask-ai), [Explain](docs/handbook.md#explain),
  [Implementation](docs/handbook.md#implementation), [Learn](docs/handbook.md#learn)
- [Playground](docs/handbook.md#playground) and the Companion, [Calendar](docs/handbook.md#calendar)
- [Putting it online](docs/handbook.md#putting-it-online), [Connecting Google](docs/handbook.md#connecting-google),
  [Mirroring to a Git repository](docs/handbook.md#mirroring-to-a-git-repository)
- [Tests](docs/handbook.md#tests) and [Known limits](docs/handbook.md#known-limits)

The desktop app is under `desktop/`, the VS Code extension under `vscode/`, the
Companion under `companion/`, and the videos' scripts under `scripts/video/`.

## Copyright

Copyright © 2025–2026 Saurav Vara Prasad Chennuri. All rights reserved. The
source is published to be read, audited and run by the people who use the
site; see [LICENSE](LICENSE) for what that does and does not allow.

// Records the 90-second demo of koios.dev for the Google AI Challenge.
//
// A real Chromium window opens at 1920×1080 with video recording on. You sign
// in with Google once (the profile is kept in ./demo-profile, so the next run
// is already signed in), press Start in the small panel at the bottom, and
// then drive the site yourself, following the caption that appears at the
// bottom of the page: each line is the narration for that moment, in
// Japanese, and it is burned into the recording as a subtitle. After 90
// seconds the panel says Done and the window closes; the .webm is written to
// ./demo-video/ and renamed koios-demo.webm. YouTube takes .webm as it is.
//
//   npm install playwright
//   npx playwright install chromium
//   node docs/submission/record-demo.mjs
//
// Edit CUES to change the words or the timing. Times are seconds from Start.

import { chromium } from 'playwright';
import { mkdirSync, readdirSync, renameSync, statSync } from 'node:fs';
import { join } from 'node:path';

const SITE = process.env.DEMO_SITE || 'https://koios.dev/';
const LENGTH = 90;
const OUT = 'demo-video';

/** What the caption says, and when. Keep each line on screen long enough to read: 4–8 seconds. */
const CUES = [
  { at: 0, text: '論文を読むときの壁は三つ。探す、理解する、動かす。Koios はこれを一つの画面にしました。' },
  { at: 9, text: 'arXiv、OpenAlex、Semantic Scholar、Google Scholar を一度に検索。' },
  { at: 16, text: '読める版を見つけて開き、自分の Google Drive に保存。' },
  { at: 25, text: 'E を押すと、Gemini が論文全体を授業のように書き直します。' },
  { at: 33, text: '直感的な説明、Gemini が描いた図、期待出力つきの実行できるコード。' },
  { at: 43, text: 'モデルは Gemini 3.1 Pro。Google Cloud の Gemini 4 や DeepSeek、Muse も選べます。' },
  { at: 53, text: 'Run in Colab で、そのコードを自分の Colab で実行し、Gemini の予測と照合。' },
  { at: 63, text: '実装タブは、手元のマシンで論文を再現する計画まで書きます。' },
  { at: 72, text: '著者や引用にカーソルを置けば、誰が書き、何を引いたかがわかります。' },
  { at: 80, text: 'わからない一文は Gemini に聞く。Koios ― 読む、理解する、再現する。' },
];

mkdirSync(OUT, { recursive: true });
const context = await chromium.launchPersistentContext(join(process.cwd(), 'demo-profile'), {
  headless: false,
  viewport: { width: 1920, height: 1080 },
  deviceScaleFactor: 1,
  recordVideo: { dir: OUT, size: { width: 1920, height: 1080 } },
  args: ['--window-size=1920,1180', '--hide-scrollbars'],
});
const page = context.pages()[0] ?? (await context.newPage());

// The caption and the control panel, put back on every page the site navigates to.
await context.addInitScript(
  ({ cues, length }) => {
    const start = Number(sessionStorage.getItem('demo-start') || 0);
    const style = document.createElement('style');
    style.textContent = `
      #demo-cap { position: fixed; left: 50%; bottom: 48px; transform: translateX(-50%); max-width: 1500px; padding: 14px 26px;
        background: rgba(0,0,0,.72); color: #fff; font: 600 34px/1.35 -apple-system, "Hiragino Sans", "Noto Sans JP", sans-serif;
        border-radius: 14px; z-index: 2147483647; pointer-events: none; text-align: center; letter-spacing: .01em;
        text-shadow: 0 1px 2px rgba(0,0,0,.6); opacity: 0; transition: opacity .25s; }
      #demo-cap.on { opacity: 1; }
      #demo-panel { position: fixed; right: 16px; bottom: 16px; z-index: 2147483647; font: 500 14px -apple-system, sans-serif;
        background: #111; color: #eee; border-radius: 10px; padding: 8px 12px; display: flex; gap: 10px; align-items: center; }
      #demo-panel button { font: inherit; padding: 6px 12px; border-radius: 8px; border: 0; background: #4f8cff; color: #fff; cursor: pointer; }
      #demo-panel.rec { display: none; }`;
    const mount = () => {
      if (document.getElementById('demo-cap')) return;
      document.documentElement.appendChild(style);
      const cap = document.createElement('div');
      cap.id = 'demo-cap';
      const panel = document.createElement('div');
      panel.id = 'demo-panel';
      panel.innerHTML = `<span>Sign in, open the page you want to start on, then</span><button type="button">Start 90 s</button>`;
      panel.querySelector('button').onclick = () => {
        sessionStorage.setItem('demo-start', String(Date.now()));
        panel.classList.add('rec');
      };
      if (start) panel.classList.add('rec');
      document.documentElement.append(cap, panel);
      setInterval(() => {
        const began = Number(sessionStorage.getItem('demo-start') || 0);
        if (!began) return;
        const t = (Date.now() - began) / 1000;
        const cue = [...cues].reverse().find((c) => t >= c.at);
        if (t >= length) {
          cap.textContent = '';
          cap.classList.remove('on');
          document.title = 'DEMO DONE';
          return;
        }
        if (cue && cap.textContent !== cue.text) cap.textContent = cue.text;
        cap.classList.toggle('on', Boolean(cue));
      }, 200);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
    else mount();
  },
  { cues: CUES, length: LENGTH },
);

await page.goto(SITE);
console.log('Browser is open. Sign in with Google if asked, go to where the demo starts, press "Start 90 s", and drive the demo following the captions.');

// Wait for Start, then for the 90 seconds, then close so the video is flushed.
await page.waitForFunction(() => Boolean(sessionStorage.getItem('demo-start')), null, { timeout: 0 });
console.log('Recording… 90 seconds.');
await page.waitForTimeout((LENGTH + 2) * 1000);
await context.close();

const files = readdirSync(OUT).filter((f) => f.endsWith('.webm')).map((f) => join(OUT, f)).sort((a, b) => statSync(b).mtimeMs - statSync(a).mtimeMs);
if (files[0]) {
  const final = join(OUT, 'koios-demo.webm');
  renameSync(files[0], final);
  console.log(`Saved ${final}. Note: the recording started when the window opened, so trim the lead-in before Start in any video editor, or in QuickTime (Edit → Trim) — or upload as is if the lead-in is short.`);
}

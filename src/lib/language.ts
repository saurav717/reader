/**
 * The language the site answers in. One choice, under Settings → Appearance,
 * kept in this browser: every model the site asks — Ask AI, Explain,
 * Implementation, Learn, the notebook's bar, the citation lookup — is told
 * to write in it, and the page says so to the browser (`<html lang>`), so
 * spell-checkers and screen readers follow. English, the default, adds no
 * instruction at all, so a prompt is what it always was.
 *
 * The app's own chrome follows it where it has been translated — `t()`
 * below, a dictionary of the labels on the rail, the top bar, Home, Settings,
 * Explain's tabs and the search boxes, Japanese first — and stays in English
 * where it has not. A change reloads the page, so every label re-renders.
 */

export interface Language {
  code: string;
  /** The name in the language itself, for the picker. */
  name: string;
  /** The name in English, for the instruction to the model. */
  english: string;
}

export const LANGUAGES: readonly Language[] = [
  { code: 'en', name: 'English', english: 'English' },
  { code: 'ja', name: '日本語', english: 'Japanese' },
  { code: 'zh', name: '中文', english: 'Chinese' },
  { code: 'ko', name: '한국어', english: 'Korean' },
  { code: 'es', name: 'Español', english: 'Spanish' },
  { code: 'fr', name: 'Français', english: 'French' },
  { code: 'de', name: 'Deutsch', english: 'German' },
  { code: 'pt', name: 'Português', english: 'Portuguese' },
  { code: 'it', name: 'Italiano', english: 'Italian' },
  { code: 'hi', name: 'हिन्दी', english: 'Hindi' },
];

const STORE = 'reader.language';
const listeners = new Set<() => void>();
let code = read();

function read(): string {
  try {
    const saved = localStorage.getItem(STORE) || '';
    return LANGUAGES.some((language) => language.code === saved) ? saved : 'en';
  } catch {
    return 'en';
  }
}

/** The chosen language's code: `en` unless set. */
export const languageCode = (): string => code;
/** The chosen language. */
export const language = (): Language => LANGUAGES.find((entry) => entry.code === code) ?? LANGUAGES[0];

export function setLanguage(next: string): void {
  if (!LANGUAGES.some((entry) => entry.code === next) || next === code) return;
  code = next;
  try {
    localStorage.setItem(STORE, next);
  } catch {
    // private mode: the choice lasts for this page load
  }
  mark();
  listeners.forEach((listener) => listener());
  // The chrome is read at render; the simplest way to re-render all of it is to start the page again.
  if (typeof location !== 'undefined' && typeof document !== 'undefined') location.reload();
}

/**
 * The app's chrome in the chosen language, where a translation exists: an
 * English label in, the label in the language out, or the English one when
 * the dictionary has no entry (or the language is English). `{x}` in a label
 * is a slot filled by the caller.
 */
export function t(text: string, slots: Record<string, string> = {}): string {
  const table = DICTIONARY[code];
  let out = (table && table[text]) || text;
  for (const [key, value] of Object.entries(slots)) out = out.split(`{${key}}`).join(value);
  return out;
}

const JA: Record<string, string> = {
  // The rail
  Home: 'ホーム', Reading: '読書中', Library: 'ライブラリ', Projects: 'プロジェクト', Code: 'コード', Learn: '学ぶ',
  Calendar: 'カレンダー', Usage: '利用状況', Compute: '計算資源', Settings: '設定',
  // The top bar
  'Beside the page': 'ページの横に', Discover: '探す', Notes: 'ノート', 'Ask AI': 'AI に聞く',
  // Home
  'Good morning': 'おはようございます', 'Good afternoon': 'こんにちは', 'Good evening': 'こんばんは',
  'Continue reading': '続きを読む', 'Back to reading': '読書に戻る', 'Resume here': 'ここから再開',
  'Find papers': '論文を探す', Today: '今日', Inbox: '受信箱', Collections: 'コレクション', 'Save to': '保存先',
  'Search every source and save to a collection in one step': 'すべての索引を検索し、そのままコレクションに保存',
  'The page you stopped on, and what is in progress': '止めたページと、読みかけの論文',
  'A short plan from your library for this sitting': 'ライブラリから作る、今回の短い計画',
  'Each collection, its papers by how far you are': 'コレクションごとに、進み具合で並べた論文',
  'Papers added since your last visit, not started yet': '前回以降に追加した、まだ読んでいない論文',
  'Each collection as a column you add papers straight into': 'コレクションを列にして、直接論文を入れる',
  'Title, topic, a person, an arXiv id or a PDF link': 'タイトル、テーマ、人名、arXiv ID、PDF のリンク',
  // Settings
  You: 'あなた', Account: 'アカウント', 'Library & Drive': 'ライブラリと Drive', 'Git mirror': 'Git ミラー', 'Proxy & access': 'プロキシとアクセス',
  'Reading & look': '読書と見た目', Appearance: '外観', Navigation: 'ナビゲーション', 'Ask AI & models': 'AI とモデル',
  Writing: '執筆', Citations: '引用', 'Compute & playgrounds': '計算資源とプレイグラウンド', About: 'このアプリについて', Updates: '更新', 'Tour & help': 'ツアーとヘルプ',
  'Find a setting': '設定を検索', 'Saved as you change it': '変更するたびに保存されます', Language: '言語', Theme: 'テーマ', Light: 'ライト', Dark: 'ダーク',
  'Light or dark, solid or glass, and the wallpaper behind the glass.': 'ライトかダークか、不透明かガラスか、ガラスの奥の壁紙。',
  'The Google account your library belongs to, the pass it gives the proxy, its calendar, and the OAuth client the sign-in uses.': 'ライブラリが属する Google アカウント、プロキシへのパス、カレンダー、サインインに使う OAuth クライアント。',
  'Where your papers are kept in Google Drive, and when they are saved there.': '論文を Google Drive のどこに、いつ保存するか。',
  'A repository that keeps the notes and the bibliography under version control beside Drive.': 'Drive と並べて、ノートと文献リストをバージョン管理するリポジトリ。',
  'The proxy that fetches papers, signing in through your institution, and the address the search indexes are given.': '論文を取得するプロキシ、所属機関でのサインイン、検索索引に渡す連絡先。',
  'How the rail or sidebar is laid out, and how projects show in it.': 'レールやサイドバーの配置と、プロジェクトの表示。',
  'What a paper opens in, and what zen mode does to the page.': '論文を開く形式と、禅モードの振る舞い。',
  'Which models answer, whose keys they run on, and how papers and passages Ask AI names are shown.': 'どのモデルが答えるか、誰のキーで動くか、AI が挙げた論文や箇所の表示。',
  'What a project opens on.': 'プロジェクトを開いたときの画面。',
  'Where a project’s paper is written, the Overleaf accounts it syncs with, and how the Write tab behaves.': 'プロジェクトの論文を書く場所、同期する Overleaf アカウント、Write タブの振る舞い。',
  'Which BibTeX entry a draft takes, how cite keys are made, and what the Write tab does while you write.': '草稿が使う BibTeX エントリ、引用キーの作り方、執筆中の Write タブの動作。',
  'Where code runs, where it is turned on and off, and how running playgrounds are shown.': 'コードを実行する場所、オンとオフの切り替え、実行中のプレイグラウンドの表示。',
  'The website’s version, the Koios app’s, and every Companion this browser is paired with.': 'サイトと Koios アプリのバージョン、このブラウザと対になったコンパニオン。',
  'A walk round the app, the app used on a real paper, and what Koios does with your data.': 'アプリの案内、実際の論文での使い方、Koios がデータをどう扱うか。',
  // Explain and Ask AI
  Explanation: '解説', Implementation: '実装', Explain: '解説', Rewrite: '書き直す',
  'Ask {model} about this paper…': 'この論文について {model} に聞く…', 'Ask {model}…': '{model} に聞く…',
};

const DICTIONARY: Record<string, Record<string, string>> = { ja: JA };

export function subscribeLanguage(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** Tell the browser which language the page is in. */
function mark(): void {
  if (typeof document !== 'undefined') document.documentElement.lang = code;
}
mark();

/**
 * The instruction that puts a model's answer in the chosen language, as a
 * system block to add after the prompt — or nothing, for English. Code,
 * identifiers, equations and quoted passages of the paper stay as they are.
 */
export function languageInstruction(which: string = code): string {
  const entry = LANGUAGES.find((item) => item.code === which);
  if (!entry || entry.code === 'en') return '';
  return `Write everything you say in ${entry.english}, whatever language the reader or the paper uses: prose, headings, bullet points, figure captions and the comments in code. Leave as they are the things that have no translation — code and identifiers, equations, URLs, proper names, and passages quoted from the paper, which are quoted in the paper's own language. Technical terms may carry the English term in parentheses the first time they appear.`;
}

/** The system blocks with the language instruction added, when there is one. */
export function withLanguage<T extends { type: 'text'; text: string }>(system: T[]): T[] {
  const instruction = languageInstruction();
  return instruction ? [...system, { type: 'text', text: instruction } as T] : system;
}

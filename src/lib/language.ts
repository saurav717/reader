/**
 * The language the site answers in. One choice, under Settings → Appearance,
 * kept in this browser: every model the site asks — Ask AI, Explain,
 * Implementation, Learn, the notebook's bar, the citation lookup — is told
 * to write in it, and the page says so to the browser (`<html lang>`), so
 * spell-checkers and screen readers follow. English, the default, adds no
 * instruction at all, so a prompt is what it always was.
 *
 * The chrome of the app itself — its buttons and labels — is in English
 * still; this is the language of what the models write.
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
}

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

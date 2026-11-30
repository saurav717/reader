/**
 * The language the site speaks. It follows the browser's language where
 * the site offers it — a reader in Japan whose browser asks for Japanese
 * sees Japanese, and anyone else English — until a language is picked by
 * hand under Settings → Appearance, which is kept in this browser: every model the site asks — Ask AI, Explain,
 * Implementation, Learn, the notebook's bar, the citation lookup — is told
 * to write in it, and the page says so to the browser (`<html lang>`), so
 * spell-checkers and screen readers follow. English, the default, adds no
 * instruction at all, so a prompt is what it always was.
 *
 * The app's own chrome follows it where it has been translated — `t()`
 * below, a dictionary of the labels on the rail, the top bar, Home, Settings,
 * Explain's tabs and the search boxes, in each language offered — and stays in English
 * where it has not. A change reloads the page, so every label re-renders.
 */

import { DICTIONARIES } from './translations';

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
/** The choice that follows the browser: the default, until a language is picked by hand. */
export const AUTO = 'auto';
const listeners = new Set<() => void>();
/** What was chosen: a language's code, or AUTO. */
let choice = read();
let code = resolve(choice);

function read(): string {
  try {
    const saved = localStorage.getItem(STORE) || '';
    return saved === AUTO || LANGUAGES.some((language) => language.code === saved) ? saved : AUTO;
  } catch {
    return AUTO;
  }
}

/**
 * The language the browser asks for, where it is one the site offers: the
 * first of navigator.languages whose language part matches (ja-JP is ja,
 * pt-BR is pt, zh-Hant is zh); English when none does, or without a browser.
 */
export function browserLanguage(): string {
  const asked = typeof navigator !== 'undefined' ? [...(navigator.languages || []), navigator.language].filter(Boolean) : [];
  for (const tag of asked) {
    const base = String(tag).toLowerCase().split(/[-_]/)[0];
    if (LANGUAGES.some((language) => language.code === base)) return base;
  }
  return 'en';
}

function resolve(chosen: string): string {
  return chosen === AUTO ? browserLanguage() : chosen;
}

/** The language in effect: the one chosen, or the browser's when the choice is to follow it; `en` when neither says. */
export const languageCode = (): string => code;
/** What was chosen: a code, or AUTO. */
export const languageChoice = (): string => choice;
/** The chosen language. */
export const language = (): Language => LANGUAGES.find((entry) => entry.code === code) ?? LANGUAGES[0];

export function setLanguage(next: string): void {
  if ((next !== AUTO && !LANGUAGES.some((entry) => entry.code === next)) || next === choice) return;
  choice = next;
  code = resolve(next);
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

const DICTIONARY = DICTIONARIES;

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

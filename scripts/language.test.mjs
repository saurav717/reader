// The language the site answers in (src/lib/language.ts): the choice, kept
// in this browser, and the instruction it adds to every model's prompt.
//
//   node --test scripts/language.test.mjs

import { after, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { cleanup, load } from './bundle.mjs';

const lang = await load('src/lib/language.ts');
after(cleanup);

describe('the language the models answer in', () => {
  it('follows the browser, which here asks for nothing, so is English until chosen — which adds nothing to a prompt', () => {
    assert.equal(lang.languageChoice(), 'auto');
    assert.equal(lang.languageCode(), 'en');
    assert.equal(lang.languageInstruction(), '');
    const system = [{ type: 'text', text: 'Be brief' }];
    assert.equal(lang.withLanguage(system), system);
  });
  it('tells the model to write in the chosen language, and leaves code and quotations alone', () => {
    lang.setLanguage('ja');
    assert.equal(lang.languageCode(), 'ja');
    assert.equal(lang.language().name, '日本語');
    const blocks = lang.withLanguage([{ type: 'text', text: 'Be brief' }]);
    assert.equal(blocks.length, 2);
    assert.match(blocks[1].text, /in Japanese/);
    assert.match(blocks[1].text, /code and identifiers, equations/);
    lang.setLanguage('en');
  });
  it('has every label in every language offered, with the same slots', async () => {
    const { DICTIONARIES } = await load('src/lib/translations.ts');
    const codes = lang.LANGUAGES.map((entry) => entry.code).filter((code) => code !== 'en');
    assert.deepEqual(Object.keys(DICTIONARIES).sort(), codes.sort());
    const keys = Object.keys(DICTIONARIES.ja);
    for (const code of codes) {
      assert.deepEqual(Object.keys(DICTIONARIES[code]), keys, code);
      for (const key of keys) {
        assert.ok(DICTIONARIES[code][key], `${code}: ${key}`);
        for (const slot of key.match(/\{\w+\}/g) || []) assert.ok(DICTIONARIES[code][key].includes(slot), `${code}: ${key} keeps ${slot}`);
      }
    }
    lang.setLanguage('fr');
    assert.equal(lang.t('Ask {model}…', { model: 'Gemini' }), 'Demandez à Gemini…');
    lang.setLanguage('en');
  });
  it('ignores a language it does not offer', () => {
    lang.setLanguage('xx');
    assert.equal(lang.languageCode(), 'en');
  });
  it('reads the browser’s language by its language part, where the site offers it', () => {
    globalThis.navigator = { languages: ['ja-JP', 'en-US'], language: 'ja-JP' };
    assert.equal(lang.browserLanguage(), 'ja');
    globalThis.navigator = { languages: ['pt-BR'], language: 'pt-BR' };
    assert.equal(lang.browserLanguage(), 'pt');
    globalThis.navigator = { languages: ['sv-SE'], language: 'sv-SE' };
    assert.equal(lang.browserLanguage(), 'en');
    delete globalThis.navigator;
  });
});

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
  it('is English until chosen, which adds nothing to a prompt', () => {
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
  it('ignores a language it does not offer', () => {
    lang.setLanguage('xx');
    assert.equal(lang.languageCode(), 'en');
  });
});

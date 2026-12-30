// Missing Breakup Reset text does not fail the build: it silently falls back to English. This compares every
// language's text with English and lists what is missing, what is identical to English, and what differs in shape.
// Run: node tools/check-translations.mjs            (the four newest languages)
//      node tools/check-translations.mjs de pl      (any others)
import { build } from 'esbuild';
import { fileURLToPath } from 'node:url';

const langs = process.argv.slice(2).length ? process.argv.slice(2) : ['ro', 'nl', 'it', 'ko'];

const entry = `
  import strings from './src/config/breakup-strings.json';
  import { getBreakupLandingCopy } from './src/config/breakup-landing';
  import { getBreakupChrome } from './src/config/breakup-chrome';
  import { getFriendsWithExQuizCopy } from './src/config/quizzes/friends-with-ex';
  import { getNoContactQuizCopy } from './src/config/quizzes/no-contact';
  import { getReadyToDateQuizCopy } from './src/config/quizzes/ready-to-date-again';
  import { cookiePolicy } from './src/config/cookie-policy';
  import { consentStrings } from './src/config/consent-strings';
  import { breakupPromo } from './src/config/breakup-promo';
  import { getBlogUi, blogDescription } from './src/utils/blog';

  export const copy = (l) => {
    const chrome = getBreakupChrome(l);
    return {
      strings: Object.fromEntries(Object.entries(strings[l] ?? {}).filter(([k]) => k !== '_meta')),
      landing: getBreakupLandingCopy(l),
      chrome: { download: chrome.downloadLabel, faq: chrome.faqHeading, nav: chrome.nav.map((n) => n.label) },
      friends: getFriendsWithExQuizCopy(l),
      noContact: getNoContactQuizCopy(l),
      readyToDate: getReadyToDateQuizCopy(l),
      cookies: cookiePolicy[l],
      consent: consentStrings[l],
      promo: breakupPromo.copies[l],
      blog: { ...getBlogUi(l), description: blogDescription(l) },
    };
  };
`;

const result = await build({
  stdin: { contents: entry, resolveDir: fileURLToPath(new URL('..', import.meta.url)), loader: 'ts' },
  bundle: true,
  write: false,
  format: 'esm',
  platform: 'node',
  define: { __SHOW_UNRELEASED__: 'true', 'import.meta.env': '{}' },
});
const { copy } = await import(`data:text/javascript;base64,${Buffer.from(result.outputFiles[0].text).toString('base64')}`);

/** Every text value as "path" -> string. Functions are called with sample numbers. */
function flatten(value, path = '', out = new Map()) {
  if (typeof value === 'function') out.set(path, String(value(2, 4)));
  else if (value && typeof value === 'object') for (const [k, v] of Object.entries(value)) flatten(v, path ? `${path}.${k}` : k, out);
  else out.set(path, String(value));
  return out;
}

// Keys that hold no words to translate.
const notText = /(^|\.)(locale|src|width|height|intrinsicWidth|id|href|pagePath|pageUrl|downloadUrl|footerHref|showArticles)$/;
const placeholders = (s) => (s.match(/\{\w+\}|<[a-z0-9]+|<\/[a-z0-9]+>/g) ?? []).sort().join();

const en = flatten(copy('en'));
let problems = 0;
for (const lang of langs) {
  const own = flatten(copy(lang));
  // English quizzes link to more related articles than exist in other languages, so those are not counted.
  const missing = [...en.keys()].filter((k) => !own.has(k) && !/\.related\.items\./.test(k));
  const extra = [...own.keys()].filter((k) => !en.has(k));
  const same = [...en].filter(([k, v]) => !notText.test(k) && own.get(k) === v && v !== '');
  // Link targets and ids must follow English, apart from the language code in the URL.
  const links = [...en].filter(
    ([k, v]) => /(\.id|href)$/i.test(k) && own.has(k) && !k.startsWith('friends.related') && !k.startsWith('noContact.related') &&
      !k.startsWith('readyToDate.related') && own.get(k) !== v.replace('/blog/en/', `/blog/${lang}/`)
  );
  const shape = [...en].filter(([k, v]) => k.startsWith('strings.') && own.has(k) && placeholders(own.get(k)) !== placeholders(v));
  const dashes = [...own].filter(([, v]) => v.includes('—'));

  console.log(`\n== ${lang}: ${own.size} values, ${en.size} in English`);
  const report = (label, rows) => rows.length && console.log(`${label} (${rows.length}):\n  ${rows.join('\n  ')}`);
  report('Missing', missing);
  report('Not in English', extra);
  report('Identical to English', same.map(([k, v]) => `${k} = ${v.slice(0, 80)}`));
  report('Link or id differs', links.map(([k]) => `${k} = ${own.get(k)}`));
  report('Placeholders differ', shape.map(([k]) => k));
  report('Contains an em dash', dashes.map(([k]) => k));
  problems += missing.length + links.length + shape.length + dashes.length;
}
process.exitCode = problems ? 1 : 0;

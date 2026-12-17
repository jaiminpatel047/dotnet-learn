import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'js-map-set-json',
  title: { en: 'Map, Set and JSON', gu: 'Map, Set અને JSON' },
  summary: { en: 'Keep lookups and unique values, and exchange data as text.', gu: 'Lookup અને અનોખી values રાખો, અને data ની text તરીકે આપ-લે કરો.' },
  difficulty: 'Medium',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: '**Map** stores key and value pairs. A key can be of any type.', gu: '**Map** key અને value ની જોડીઓ રાખે છે. Key કોઈ પણ type ની હોઈ શકે.' },
        { en: '**Set** stores values with no duplicates.', gu: '**Set** values રાખે છે, અને કોઈ value બે વાર નથી રહેતી.' },
        { en: '**JSON** is a text format for data, used to send it between programs.', gu: '**JSON** data માટેનું text format છે, જે programs વચ્ચે data મોકલવા વપરાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેમની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A `Map` gives quick lookup by key, a `Set` removes repeats and answers "have I seen this?", and JSON lets a browser and a server understand each other even when they are written in different languages.',
        gu: '`Map` key થી ઝડપી શોધ આપે છે, `Set` પુનરાવર્તન કાઢે છે અને "આ પહેલાં જોયું છે?" નો જવાબ આપે છે, અને JSON થી જુદી ભાષામાં લખાયેલાં browser અને server પણ એકબીજાને સમજે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A Map is a phone contact list: name to number. A Set is a guest list where each name is written once. JSON is a filled-in form sent by post: only the written information travels, not the objects themselves.',
        gu: 'Map એટલે phone ની contact list: નામ પરથી number. Set એટલે મહેમાનોની યાદી, જેમાં દરેક નામ એક જ વાર. JSON એટલે ટપાલથી મોકલેલું ભરેલું form: ફક્ત લખેલી માહિતી જાય છે, વસ્તુઓ પોતે નહીં.',
      },
    },
    { type: 'h', text: { en: 'Map or plain object?', gu: 'Map કે સાદો object?' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Map', gu: 'Map' },
        { en: 'Object', gu: 'Object' },
      ],
      rows: [
        [{ en: 'Key types', gu: 'Key ના type' }, { en: 'Any value', gu: 'કોઈ પણ value' }, { en: 'String or symbol', gu: 'String કે symbol' }],
        [{ en: 'Count entries', gu: 'કેટલી entries' }, { en: '`map.size`', gu: '`map.size`' }, { en: '`Object.keys(o).length`', gu: '`Object.keys(o).length`' }],
        [{ en: 'Best for', gu: 'શેના માટે સારું' }, { en: 'Keys added and removed often', gu: 'Keys વારંવાર ઉમેરાય-કઢાય' }, { en: 'A record with known fields', gu: 'જાણીતા fields વાળો record' }],
        [{ en: 'Goes into JSON', gu: 'JSON માં જાય' }, { en: 'No, convert it first', gu: 'ના, પહેલાં બદલવું પડે' }, { en: 'Yes', gu: 'હા' }],
      ],
    },
    { type: 'h', text: { en: 'JSON rules', gu: 'JSON ના નિયમો' } },
    {
      type: 'list',
      items: [
        { en: 'Keys and strings need **double** quotes. No comments and no trailing commas.', gu: 'Keys અને strings ને **double** quotes જોઈએ. Comments અને છેલ્લે વધારાનો comma ન ચાલે.' },
        { en: '`JSON.stringify` turns a value into text. `JSON.parse` turns text back into a value.', gu: '`JSON.stringify` value ને text બનાવે છે. `JSON.parse` text ને પાછી value બનાવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `map["key"] = 1`. Use `map.set("key", 1)`, otherwise the entry is not in the Map.', gu: '`map["key"] = 1` લખવું. `map.set("key", 1)` વાપરો, નહીં તો entry Map માં ગણાતી નથી.' },
        { en: 'Expecting a `Set` to treat two objects that look alike as one. It compares references.', gu: '`Set` સરખા દેખાતા બે objects ને એક ગણશે એમ માનવું. તે reference સરખાવે છે.' },
        { en: 'Calling `JSON.parse` on text from outside without `try` and `catch`.', gu: 'બહારથી આવેલા text પર `try` અને `catch` વગર `JSON.parse` કરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Set removes duplicates', gu: 'ઉદાહરણ 1: Set duplicates કાઢે છે' } },
    {
      type: 'p',
      text: {
        en: 'Build a Set from an array, then spread it back into an array.',
        gu: 'Array માંથી Set બનાવો, પછી spread કરી પાછો array બનાવો.',
      },
    },
    {
      type: 'code',
      code: `const visits = ['home', 'cart', 'home', 'pay', 'cart'];
const pages = new Set(visits);

console.log(pages.size);
console.log(pages.has('pay'), pages.has('help'));

pages.add('help');
pages.delete('cart');
console.log([...pages]);`,
      output: `3
true false
[ 'home', 'pay', 'help' ]`,
    },
    { type: 'h', text: { en: 'Example 2: Map basics', gu: 'ઉદાહરણ 2: Map ની શરૂઆત' } },
    {
      type: 'p',
      text: {
        en: 'A Map remembers the order in which entries were added.',
        gu: 'Entries જે ક્રમમાં ઉમેરાઈ તે ક્રમ Map યાદ રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `const phone = new Map();
phone.set('Asha', 'ext 101');
phone.set('Ravi', 'ext 102');

console.log(phone.get('Asha'));
console.log(phone.get('Meera'));
console.log(phone.size, phone.has('Ravi'));

for (const [name, number] of phone) {
  console.log(\`\${name}: \${number}\`);
}`,
      output: `ext 101
undefined
2 true
Asha: ext 101
Ravi: ext 102`,
    },
    { type: 'h', text: { en: 'Example 3: Count words', gu: 'ઉદાહરણ 3: શબ્દો ગણો' } },
    {
      type: 'p',
      text: {
        en: 'A very common use of Map: read the old count, add one, store it again.',
        gu: 'Map નો ખૂબ સામાન્ય ઉપયોગ: જૂની ગણતરી વાંચો, એક ઉમેરો, પાછી સાચવો.',
      },
    },
    {
      type: 'code',
      code: `const sentence = 'tea coffee tea milk tea coffee';
const counts = new Map();

for (const word of sentence.split(' ')) {
  counts.set(word, (counts.get(word) ?? 0) + 1);
}

console.log(counts);
console.log(Object.fromEntries(counts));`,
      output: `Map(3) { 'tea' => 3, 'coffee' => 2, 'milk' => 1 }
{ tea: 3, coffee: 2, milk: 1 }`,
    },
    { type: 'h', text: { en: 'Example 4: stringify and parse', gu: 'ઉદાહરણ 4: stringify અને parse' } },
    {
      type: 'p',
      text: {
        en: 'Notice what gets lost: functions and `undefined` are dropped, and a date becomes a string.',
        gu: 'ધ્યાન આપો કે શું ખોવાય છે: functions અને `undefined` નીકળી જાય છે, અને date string બની જાય છે.',
      },
    },
    {
      type: 'code',
      code: `const order = {
  id: 12,
  items: ['pen', 'book'],
  note: undefined,
  print() {},
  date: new Date('2026-12-15T10:00:00Z'),
};

const text = JSON.stringify(order);
console.log(text);

const back = JSON.parse(text);
console.log(back.items[1], typeof back.date);

console.log(JSON.stringify({ a: 1, b: [2, 3] }, null, 2));`,
      output: `{"id":12,"items":["pen","book"],"date":"2026-12-15T10:00:00.000Z"}
book string
{
  "a": 1,
  "b": [
    2,
    3
  ]
}`,
    },
    { type: 'h', text: { en: 'Example 5: Read data safely', gu: 'ઉદાહરણ 5: Data સલામત રીતે વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Text from a server or a file may be broken. Parse inside `try`, check the shape, then use a Set to collect unique cities.',
        gu: 'Server કે file માંથી આવેલું text બગડેલું હોઈ શકે. `try` માં parse કરો, આકાર તપાસો, પછી અનોખાં શહેર ભેગાં કરવા Set વાપરો.',
      },
    },
    {
      type: 'code',
      code: `function uniqueCities(json) {
  try {
    const data = JSON.parse(json);
    if (!Array.isArray(data)) return 'Expected a list';
    return [...new Set(data.map(row => row.city))];
  } catch {
    return 'Invalid JSON';
  }
}

console.log(uniqueCities('[{"city":"Surat"},{"city":"Bhuj"},{"city":"Surat"}]'));
console.log(uniqueCities('{"city":"Surat"}'));
console.log(uniqueCities("[{'city':'Surat'}]"));`,
      output: `[ 'Surat', 'Bhuj' ]
Expected a list
Invalid JSON`,
    },
    {
      type: 'tip',
      text: {
        en: 'Newer runtimes also have `union`, `intersection` and `difference` on sets. Check that your target browsers support them.',
        gu: 'નવાં runtimes માં set પર `union`, `intersection` અને `difference` પણ છે. તમારાં target browsers તેને support કરે છે કે નહીં તે તપાસો.',
      },
    },
  ],
  questions: [],
};

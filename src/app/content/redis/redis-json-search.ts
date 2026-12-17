import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-json-search',
  title: { en: 'JSON and search', gu: 'JSON અને search' },
  summary: { en: 'Store nested documents and find them by their content in Redis 8.', gu: 'Redis 8 માં nested documents સાચવો અને તેમની અંદરની વિગતથી શોધો.' },
  difficulty: 'Hard',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'The **JSON** type stores a whole document with objects inside objects and lists, and lets you read or change just one part of it. **Redis Search** builds an **index** so you can ask questions such as "all books under 300". Both are built into Redis 8 Open Source.',
        gu: '**JSON** type object ની અંદર object અને lists વાળો આખો document સાચવે છે, અને તેનો એક ભાગ જ વાંચવા કે બદલવા દે છે. **Redis Search** એક **index** બનાવે છે જેથી તમે "300 થી સસ્તાં બધાં પુસ્તકો" જેવા સવાલ પૂછી શકો. બંને Redis 8 Open Source માં પહેલેથી છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Normally you must know the key to get a value. You can not ask "which product costs less than 100?" without reading every key. An index answers that directly.',
        gu: 'સામાન્ય રીતે value મેળવવા key ખબર હોવી જોઈએ. બધી keys વાંચ્યા વગર "100 થી સસ્તી product કઈ?" પૂછી શકાતું નથી. Index તેનો સીધો જવાબ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'JSON documents are the books in a library. The search index is the catalogue at the front desk: you look up an author or a word there instead of opening every book.',
        gu: 'JSON documents પુસ્તકાલયનાં પુસ્તકો છે. Search index આગળના table પરનું catalogue છે: દરેક પુસ્તક ખોલવાને બદલે તમે ત્યાં લેખક કે શબ્દ શોધો છો.',
      },
    },
    { type: 'h', text: { en: 'JSON paths and commands', gu: 'JSON paths અને commands' } },
    {
      type: 'p',
      text: {
        en: 'A **JSONPath** points inside a document. `$` is the whole document, `$.price` is a field, `$.tags[0]` is the first item of a list. With a `$` path the reply is wrapped in `[ ]`, because a path may match several places.',
        gu: '**JSONPath** document ની અંદરની જગ્યા બતાવે છે. `$` આખો document, `$.price` એક field, `$.tags[0]` list ની પહેલી item. `$` path સાથે જવાબ `[ ]` માં આવે છે, કારણ કે path અનેક જગ્યાએ match થઈ શકે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`JSON.SET` / `JSON.GET`', gu: '`JSON.SET` / `JSON.GET`' }, { en: 'Write / read a document or a part.', gu: 'Document કે તેનો ભાગ લખો / વાંચો.' }],
        [{ en: '`JSON.NUMINCRBY`', gu: '`JSON.NUMINCRBY`' }, { en: 'Add to a number inside.', gu: 'અંદરની સંખ્યામાં ઉમેરો.' }],
        [{ en: '`JSON.ARRAPPEND`', gu: '`JSON.ARRAPPEND`' }, { en: 'Add to a list inside.', gu: 'અંદરની list માં ઉમેરો.' }],
        [{ en: '`JSON.DEL`', gu: '`JSON.DEL`' }, { en: 'Remove a part or the whole document.', gu: 'ભાગ કે આખો document કાઢો.' }],
        [{ en: '`FT.CREATE`', gu: '`FT.CREATE`' }, { en: 'Create a search index.', gu: 'Search index બનાવો.' }],
        [{ en: '`FT.SEARCH` / `FT.AGGREGATE`', gu: '`FT.SEARCH` / `FT.AGGREGATE`' }, { en: 'Find documents / group and calculate.', gu: 'Documents શોધો / group કરીને ગણતરી કરો.' }],
      ],
    },
    { type: 'h', text: { en: 'Field types in an index', gu: 'Index માંના field types' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Use for', gu: 'શેના માટે' },
        { en: 'Query', gu: 'Query' },
      ],
      rows: [
        [{ en: 'TEXT', gu: 'TEXT' }, { en: 'Words in sentences', gu: 'વાક્યોના શબ્દો' }, { en: '`@title:redis`', gu: '`@title:redis`' }],
        [{ en: 'TAG', gu: 'TAG' }, { en: 'Exact values such as category', gu: 'Category જેવી ચોક્કસ values' }, { en: '`@category:{book}`', gu: '`@category:{book}`' }],
        [{ en: 'NUMERIC', gu: 'NUMERIC' }, { en: 'Numbers and ranges', gu: 'સંખ્યા અને ગાળા' }, { en: '`@price:[100 300]`', gu: '`@price:[100 300]`' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The index watches keys with a given **prefix**. New and changed documents are indexed at once. Documents that existed before `FT.CREATE` are indexed in the background, so they may take a moment to appear. We add `DIALECT 2` to queries to use the modern query syntax.',
        gu: 'Index આપેલા **prefix** વાળી keys પર નજર રાખે છે. નવા અને બદલાયેલા documents તરત index થાય છે. `FT.CREATE` પહેલાંના documents background માં index થાય છે, એટલે દેખાતાં થોડી વાર લાગી શકે. આધુનિક query syntax માટે આપણે queries માં `DIALECT 2` ઉમેરીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Product catalogues, profiles and settings with nested data that you must filter.', gu: 'Filter કરવા પડે તેવા nested data વાળા product catalogues, profiles અને settings.' },
        { en: 'For a flat object read only by id, a **hash** is simpler and smaller.', gu: 'ફક્ત id થી વંચાતા સીધા object માટે **hash** વધુ સરળ અને નાનો છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `GET` on a JSON key. It gives a `WRONGTYPE` error. Use `JSON.GET`.', gu: 'JSON key પર `GET` વાપરવું. `WRONGTYPE` error આવે છે. `JSON.GET` વાપરો.' },
        { en: 'Writing a string without inner quotes: it must be `\'"Pen"\'`, because the value is JSON.', gu: 'String ને અંદરના quotes વગર લખવી: value JSON હોવાથી `\'"Pen"\'` લખવું પડે.' },
        { en: 'Forgetting the `PREFIX` and indexing every key.', gu: '`PREFIX` ભૂલીને બધી keys index કરવી.' },
        { en: 'Declaring a category as `TEXT` and expecting exact matching. Use `TAG`.', gu: 'Category ને `TEXT` રાખીને ચોક્કસ match ની આશા રાખવી. `TAG` વાપરો.' },
        { en: 'Creating indexes in a database other than `0`. Redis Search works only on database 0.', gu: '`0` સિવાયના database માં index બનાવવો. Redis Search ફક્ત database 0 પર ચાલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Save and read a document', gu: 'ઉદાહરણ 1: Document સાચવો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Store one book, then read a single field and the first tag. `TYPE` shows the internal name of the JSON type.',
        gu: 'એક પુસ્તક સાચવો, પછી એક field અને પહેલો tag વાંચો. `TYPE` JSON type નું અંદરનું નામ બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `JSON.SET book:1 $ '{"title":"Learn Redis","price":250,"tags":["database","cache"]}'
JSON.GET book:1 $.title
JSON.GET book:1 $.tags[0]
TYPE book:1`,
      output: `OK
"[\\"Learn Redis\\"]"
"[\\"database\\"]"
ReJSON-RL`,
    },
    { type: 'h', text: { en: 'Example 2: Change only a part', gu: 'ઉદાહરણ 2: ફક્ત એક ભાગ બદલો' } },
    {
      type: 'p',
      text: {
        en: 'Raise a price, add a tag and rename the product, without rewriting the whole document.',
        gu: 'આખો document ફરી લખ્યા વગર ભાવ વધારો, tag ઉમેરો અને નામ બદલો.',
      },
    },
    {
      type: 'code',
      code: `JSON.SET item:1 $ '{"name":"Pen","price":10,"colors":["blue"]}'
JSON.NUMINCRBY item:1 $.price 5
JSON.ARRAPPEND item:1 $.colors '"black"'
JSON.SET item:1 $.name '"Gel Pen"'
JSON.GET item:1`,
      output: `OK
"[15]"
1) (integer) 2
OK
"{\\"name\\":\\"Gel Pen\\",\\"price\\":15,\\"colors\\":[\\"blue\\",\\"black\\"]}"`,
    },
    { type: 'h', text: { en: 'Example 3: Create an index and search', gu: 'ઉદાહરણ 3: Index બનાવો અને શોધો' } },
    {
      type: 'p',
      text: {
        en: 'Index every key that starts with `product:`. Then search by tag, by price range and by a word. `NOCONTENT` returns only the key names.',
        gu: '`product:` થી શરૂ થતી દરેક key ને index કરો. પછી tag, ભાવના ગાળા અને શબ્દથી શોધો. `NOCONTENT` ફક્ત key નાં નામ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `FT.CREATE idx:product ON JSON PREFIX 1 product: SCHEMA $.name AS name TEXT $.category AS category TAG $.price AS price NUMERIC SORTABLE
JSON.SET product:1 $ '{"name":"Blue Pen","category":"stationery","price":10}'
JSON.SET product:2 $ '{"name":"Story Book","category":"book","price":150}'
JSON.SET product:3 $ '{"name":"Maths Book","category":"book","price":280}'
FT.SEARCH idx:product "@category:{book}" SORTBY price ASC NOCONTENT DIALECT 2
FT.SEARCH idx:product "@price:[0 100]" NOCONTENT DIALECT 2
FT.SEARCH idx:product "@name:maths" NOCONTENT DIALECT 2`,
      output: `OK
OK
OK
OK
1) (integer) 2
2) "product:2"
3) "product:3"
1) (integer) 1
2) "product:1"
1) (integer) 1
2) "product:3"`,
    },
    {
      type: 'p',
      text: {
        en: 'The first number of each reply is how many documents matched.',
        gu: 'દરેક જવાબની પહેલી સંખ્યા કેટલા documents match થયા તે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Combine filters and choose fields', gu: 'ઉદાહરણ 4: Filters જોડો અને fields પસંદ કરો' } },
    {
      type: 'p',
      text: {
        en: 'Conditions written side by side mean **AND**. `|` means **OR** and `-` means **NOT**. `RETURN` picks only the fields you need. This uses the index from Example 3.',
        gu: 'બાજુ-બાજુમાં લખેલી શરતો એટલે **AND**. `|` એટલે **OR** અને `-` એટલે **NOT**. `RETURN` ફક્ત જોઈતાં fields આપે છે. આમાં ઉદાહરણ 3 નો index વપરાય છે.',
      },
    },
    {
      type: 'code',
      code: `FT.SEARCH idx:product "@category:{book} @price:[0 200]" RETURN 2 name price DIALECT 2
FT.SEARCH idx:product "-@category:{book}" NOCONTENT DIALECT 2
FT.SEARCH idx:product "@category:{book | stationery}" LIMIT 0 0 DIALECT 2`,
      output: `1) (integer) 1
2) "product:2"
3) 1) "name"
   2) "Story Book"
   3) "price"
   4) "150"
1) (integer) 1
2) "product:1"
1) (integer) 3`,
    },
    {
      type: 'tip',
      text: {
        en: '`LIMIT 0 0` returns only the count. Without `LIMIT`, at most 10 documents come back.',
        gu: '`LIMIT 0 0` ફક્ત ગણતરી આપે છે. `LIMIT` ન લખો તો વધુમાં વધુ 10 documents મળે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A shop report', gu: 'ઉદાહરણ 5: દુકાનનો report' } },
    {
      type: 'p',
      text: {
        en: 'A new product is searchable at once. `FT.AGGREGATE` then groups products by category, counts them and finds the average price. `LOAD` is not needed here because the grouped field is in the index.',
        gu: 'નવી product તરત શોધી શકાય છે. પછી `FT.AGGREGATE` products ને category પ્રમાણે group કરી, ગણે છે અને સરેરાશ ભાવ શોધે છે. Group કરેલું field index માં હોવાથી અહીં `LOAD` ની જરૂર નથી.',
      },
    },
    {
      type: 'code',
      code: `JSON.SET product:4 $ '{"name":"Eraser","category":"stationery","price":5}'
FT.SEARCH idx:product "@category:{stationery}" SORTBY price ASC NOCONTENT DIALECT 2
FT.AGGREGATE idx:product "*" GROUPBY 1 @category REDUCE COUNT 0 AS total REDUCE AVG 1 @price AS avg_price SORTBY 2 @category ASC DIALECT 2
FT.INFO idx:product
FT.DROPINDEX idx:product`,
    },
    {
      type: 'list',
      items: [
        { en: 'The search returns `product:4` then `product:1`. The report has two rows: `book` (2 items, average 215) and `stationery` (2 items, average 7.5).', gu: 'Search પહેલાં `product:4` અને પછી `product:1` આપે છે. Report માં બે rows છે: `book` (2 items, સરેરાશ 215) અને `stationery` (2 items, સરેરાશ 7.5).' },
        { en: '`FT.INFO` shows details of the index. `FT.DROPINDEX` removes the index but **keeps** the documents.', gu: '`FT.INFO` index ની વિગત બતાવે છે. `FT.DROPINDEX` index કાઢે છે પણ documents **રાખે છે**.' },
      ],
    },
  ],
  questions: [],
};

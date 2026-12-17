import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-intro',
  title: { en: 'What is Redis?', gu: 'Redis શું છે?' },
  summary: { en: 'A very fast key-value store that keeps data in memory.', gu: 'Data ને memory માં રાખતું ખૂબ ઝડપી key-value store.' },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Redis** (short for Remote Dictionary Server) is a database that keeps its data in **memory** (RAM). You save a value under a name, called a **key**, and later you ask for it by that name. This is called a **key-value store**.',
        gu: '**Redis** (Remote Dictionary Server નું ટૂંકું નામ) એવો database છે જે data ને **memory** (RAM) માં રાખે છે. તમે કોઈ નામ નીચે value સાચવો છો, તે નામને **key** કહે છે, અને પછી એ જ નામથી value માંગો છો. તેને **key-value store** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A normal database such as SQL Server stores data on disk and may need to join many tables to answer one question. If thousands of people ask the same question every minute, it gets tired. Reading from memory is far faster than reading from disk, so Redis can answer in less than a millisecond.',
        gu: 'SQL Server જેવો સામાન્ય database data ને disk પર રાખે છે અને એક સવાલનો જવાબ આપવા ઘણી tables join કરવી પડે છે. હજારો લોકો દર મિનિટે એ જ સવાલ પૂછે તો તે થાકી જાય. Disk કરતાં memory માંથી વાંચવું ઘણું ઝડપી છે, એટલે Redis એક millisecond થી પણ ઓછા સમયમાં જવાબ આપી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Your cupboard holds everything but takes time to search. Your pocket holds only a few things, yet you reach them at once. SQL Server is the cupboard. Redis is the pocket for the things you need again and again.',
        gu: 'કબાટમાં બધું સમાય છે પણ શોધતાં વાર લાગે છે. ખિસ્સામાં થોડી જ વસ્તુ સમાય, પણ તરત હાથ આવે. SQL Server કબાટ છે. Redis ખિસ્સું છે, જેમાં વારંવાર જોઈતી વસ્તુઓ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A **Redis server** runs and listens on port `6379` by default.', gu: '**Redis server** ચાલુ રહે છે અને default રીતે port `6379` પર સાંભળે છે.' },
        { en: 'A **client** (your app, or the `redis-cli` tool) sends a command, for example `SET` or `GET`.', gu: '**Client** (તમારી app અથવા `redis-cli` tool) command મોકલે છે, જેમ કે `SET` કે `GET`.' },
        { en: 'Redis runs commands **one at a time**, so a single command is never half done by another client.', gu: 'Redis commands ને **એક પછી એક** ચલાવે છે, એટલે એક command ની વચ્ચે બીજો client ઘૂસી શકતો નથી.' },
        { en: 'It can also write the data to disk (**RDB** snapshots or an **AOF** log), so it can load it again after a restart.', gu: 'તે data ને disk પર પણ લખી શકે છે (**RDB** snapshots અથવા **AOF** log), જેથી restart પછી ફરી load કરી શકે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A value is not only plain text. Redis has several **data types**, and picking the right one is most of the skill.',
        gu: 'Value ફક્ત સાદું લખાણ જ નથી. Redis માં અનેક **data types** છે, અને સાચો type પસંદ કરવો એ જ મુખ્ય આવડત છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Good for', gu: 'શેના માટે સારું' },
      ],
      rows: [
        [{ en: 'String', gu: 'String' }, { en: 'Cached text, counters', gu: 'Cache કરેલું લખાણ, counters' }],
        [{ en: 'List', gu: 'List' }, { en: 'Queues, latest items', gu: 'Queues, તાજી items' }],
        [{ en: 'Hash', gu: 'Hash' }, { en: 'One object with fields', gu: 'Fields વાળો એક object' }],
        [{ en: 'Set', gu: 'Set' }, { en: 'Unique items, tags', gu: 'અનોખી items, tags' }],
        [{ en: 'Sorted set', gu: 'Sorted set' }, { en: 'Leaderboards, rankings', gu: 'Leaderboards, ક્રમાંક' }],
        [{ en: 'JSON', gu: 'JSON' }, { en: 'Nested documents', gu: 'Nested documents' }],
        [{ en: 'Stream', gu: 'Stream' }, { en: 'Event logs and messages', gu: 'Event logs અને messages' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: '**Cache**: keep the result of a slow database query for a few minutes.', gu: '**Cache**: ધીમી database query નું પરિણામ થોડી મિનિટ સાચવો.' },
        { en: '**Sessions**: remember who is logged in, shared by many app servers.', gu: '**Sessions**: કોણ login છે તે યાદ રાખો, જે ઘણા app servers વહેંચે.' },
        { en: '**Counters and rate limits**: allow only 100 requests per minute for one user.', gu: '**Counters અને rate limits**: એક user ને મિનિટમાં ફક્ત 100 requests આપો.' },
        { en: '**Queues**: pass jobs from the web app to a background worker.', gu: '**Queues**: web app થી background worker ને કામ સોંપો.' },
        { en: '**Leaderboards**, real-time messages and search.', gu: '**Leaderboards**, real-time messages અને search.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Do **not** use Redis as the only home of important records such as payments unless you have planned persistence and backups carefully. Also remember that all data must fit in memory, and memory costs more than disk.',
        gu: 'Persistence અને backup નું કાળજીપૂર્વક આયોજન કર્યા વગર payment જેવા મહત્વના records ફક્ત Redis માં **ન** રાખો. એ પણ યાદ રાખો કે બધો data memory માં સમાવો પડે છે, અને memory disk કરતાં મોંઘી છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Redis 8 already includes JSON, search, time series and probabilistic types, so you no longer need a separate "Redis Stack" for them.',
        gu: 'Redis 8 માં JSON, search, time series અને probabilistic types પહેલેથી જ છે, એટલે તેના માટે અલગ "Redis Stack" ની જરૂર નથી.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Putting a cache key without an expiry time. Memory fills up with old data.', gu: 'Expiry વગર cache key મૂકવી. જૂના data થી memory ભરાઈ જાય છે.' },
        { en: 'Leaving Redis open to the internet without a password. Attackers search for such servers.', gu: 'Password વગર Redis ને internet પર ખુલ્લું રાખવું. Attackers આવા servers શોધતા જ હોય છે.' },
        { en: 'Expecting SQL: there are no tables or joins. You design keys around the questions you will ask.', gu: 'SQL જેવી અપેક્ષા રાખવી: અહીં tables કે joins નથી. તમે જે સવાલ પૂછવાના છો તે મુજબ keys ગોઠવવાની છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Say hello', gu: 'ઉદાહરણ 1: Hello કહો' } },
    {
      type: 'p',
      text: {
        en: 'Type these in `redis-cli` (the next lesson shows how to start it). `PING` checks that the server is alive.',
        gu: 'આ `redis-cli` માં લખો (તેને કેવી રીતે શરૂ કરવું તે આગળના lesson માં છે). `PING` થી server ચાલુ છે કે નહીં તે ખબર પડે છે.',
      },
    },
    {
      type: 'code',
      code: `PING
ECHO "Namaste Redis"`,
      output: `PONG
"Namaste Redis"`,
    },
    { type: 'h', text: { en: 'Example 2: Save and read a value', gu: 'ઉદાહરણ 2: Value સાચવો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: '`SET` saves, `GET` reads, `DEL` removes. A missing key gives `(nil)`, which means "nothing here".',
        gu: '`SET` સાચવે છે, `GET` વાંચે છે, `DEL` કાઢે છે. Key ન હોય તો `(nil)` મળે છે, એટલે "અહીં કંઈ નથી".',
      },
    },
    {
      type: 'code',
      code: `SET city "Ahmedabad"
GET city
DEL city
GET city`,
      output: `OK
"Ahmedabad"
(integer) 1
(nil)`,
    },
    { type: 'h', text: { en: 'Example 3: A cache that expires', gu: 'ઉદાહરણ 3: આપમેળે પૂરી થતી cache' } },
    {
      type: 'p',
      text: {
        en: 'Keep the weather for 600 seconds (10 minutes). After that Redis removes it by itself, and your app fetches fresh data.',
        gu: 'હવામાનની માહિતી 600 seconds (10 મિનિટ) રાખો. પછી Redis તેને જાતે કાઢી નાખે છે, અને તમારી app નવો data લાવે છે.',
      },
    },
    {
      type: 'code',
      code: `SET weather:surat "31 C, sunny" EX 600
GET weather:surat
TTL weather:surat`,
      output: `OK
"31 C, sunny"
(integer) 600`,
    },
    {
      type: 'p',
      text: {
        en: '`TTL` shows the seconds left. If you run it a few seconds later you will see a smaller number.',
        gu: '`TTL` બાકી રહેલી seconds બતાવે છે. થોડી seconds પછી ચલાવશો તો નાની સંખ્યા દેખાશે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Count page views', gu: 'ઉદાહરણ 4: Page views ગણો' } },
    {
      type: 'p',
      text: {
        en: '`INCR` adds 1 in a single safe step. A key that does not exist starts from 0.',
        gu: '`INCR` એક જ સલામત પગલામાં 1 ઉમેરે છે. Key ન હોય તો 0 થી શરૂ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `INCR views:home
INCR views:home
INCRBY views:home 10
GET views:home`,
      output: `(integer) 1
(integer) 2
(integer) 12
"12"`,
    },
    { type: 'h', text: { en: 'Example 5: A tiny shop', gu: 'ઉદાહરણ 5: નાની દુકાન' } },
    {
      type: 'p',
      text: {
        en: 'A realistic mix: a hash for a product, a list for pending orders and a sorted set for best sellers.',
        gu: 'એક વાસ્તવિક મિશ્રણ: product માટે hash, બાકી orders માટે list અને સૌથી વધુ વેચાતી વસ્તુ માટે sorted set.',
      },
    },
    {
      type: 'code',
      code: `HSET product:1 name "Notebook" price 40 stock 25
HINCRBY product:1 stock -1
RPUSH orders:pending "order-501"
ZINCRBY bestsellers 1 "Notebook"
HGET product:1 stock
LPOP orders:pending`,
      output: `(integer) 3
(integer) 24
(integer) 1
"1"
"24"
"order-501"`,
    },
    {
      type: 'p',
      text: {
        en: 'Each type has its own commands, usually with a first letter that tells the type: `H` for hash, `L` or `R` for list, `S` for set, `Z` for sorted set.',
        gu: 'દરેક type ના પોતાના commands છે, અને ઘણી વાર પહેલો અક્ષર type બતાવે છે: hash માટે `H`, list માટે `L` કે `R`, set માટે `S`, sorted set માટે `Z`.',
      },
    },
  ],
  questions: [],
};

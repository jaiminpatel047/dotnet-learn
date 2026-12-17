import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-keys-expiry',
  title: { en: 'Keys and expiry', gu: 'Keys અને expiry' },
  summary: { en: 'Name keys well, remove them, give them a lifetime and search them safely.', gu: 'Keys ને સારાં નામ આપો, કાઢો, આયુષ્ય આપો અને સલામત રીતે શોધો.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **key** is the name under which Redis keeps a value. Every key is unique inside one database. A key may also have an **expiry**: a lifetime after which Redis deletes it.',
        gu: '**Key** એ નામ છે જેની નીચે Redis value રાખે છે. એક database માં દરેક key અનોખી હોય છે. Key ને **expiry** પણ આપી શકાય: એ સમય પૂરો થાય એટલે Redis તેને કાઢી નાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'There are no tables in Redis, so good names are your only map. Expiry keeps memory clean and makes sure old information, such as a one-time code, does not live forever.',
        gu: 'Redis માં tables નથી, એટલે સારાં નામ જ તમારો નકશો છે. Expiry memory ચોખ્ખી રાખે છે અને one-time code જેવી જૂની માહિતી કાયમ ન રહે તેની ખાતરી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A key is the label on a tiffin box. A clear label like "class5, Asha, lunch" tells you what is inside. Expiry is the date on a milk packet.',
        gu: 'Key ટિફિન પરના label જેવી છે. "class5, Asha, lunch" જેવું સ્પષ્ટ label અંદર શું છે તે કહી દે છે. Expiry દૂધની થેલી પરની તારીખ જેવી છે.',
      },
    },
    { type: 'h', text: { en: 'Naming keys', gu: 'Keys ના નામ' } },
    {
      type: 'list',
      items: [
        { en: 'Use `:` to build levels: `object:id:field`, for example `user:42:cart`.', gu: 'સ્તર બનાવવા `:` વાપરો: `object:id:field`, જેમ કે `user:42:cart`.' },
        { en: 'Keep one style everywhere, usually lowercase. `User:1` and `user:1` are two different keys.', gu: 'બધે એક જ શૈલી રાખો, સામાન્ય રીતે lowercase. `User:1` અને `user:1` બે અલગ keys છે.' },
        { en: 'Keep names short but readable. A key name also takes memory.', gu: 'નામ ટૂંકાં પણ વાંચી શકાય તેવાં રાખો. Key નું નામ પણ memory રોકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Key commands', gu: 'Key ના commands' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`EXISTS`', gu: '`EXISTS`' }, { en: 'Counts how many of the given keys exist.', gu: 'આપેલી keys માંથી કેટલી છે તે ગણે છે.' }],
        [{ en: '`DEL` / `UNLINK`', gu: '`DEL` / `UNLINK`' }, { en: 'Removes keys. `UNLINK` frees the memory in the background.', gu: 'Keys કાઢે છે. `UNLINK` memory ને background માં ખાલી કરે છે.' }],
        [{ en: '`TYPE`', gu: '`TYPE`' }, { en: 'Tells the data type of a key.', gu: 'Key નો data type કહે છે.' }],
        [{ en: '`EXPIRE` / `PEXPIRE`', gu: '`EXPIRE` / `PEXPIRE`' }, { en: 'Sets a lifetime in seconds / milliseconds.', gu: 'Seconds / milliseconds માં આયુષ્ય આપે છે.' }],
        [{ en: '`TTL` / `PTTL`', gu: '`TTL` / `PTTL`' }, { en: 'Time left. `-1` means no expiry, `-2` means no such key.', gu: 'બાકી સમય. `-1` એટલે expiry નથી, `-2` એટલે key જ નથી.' }],
        [{ en: '`PERSIST`', gu: '`PERSIST`' }, { en: 'Removes the expiry.', gu: 'Expiry કાઢી નાખે છે.' }],
        [{ en: '`SCAN`', gu: '`SCAN`' }, { en: 'Walks through keys in small batches.', gu: 'Keys ને નાના ટુકડામાં ફરી વળે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'SCAN or KEYS?', gu: 'SCAN કે KEYS?' } },
    {
      type: 'p',
      text: {
        en: '`KEYS user:*` looks at **every** key in one go. Redis runs one command at a time, so on a big server everyone else waits. `SCAN` returns a **cursor** and a small batch. You call it again with that cursor until the cursor is `0`. A batch may be empty, and the same key may appear twice, so your code must allow for that.',
        gu: '`KEYS user:*` એક જ વારમાં **બધી** keys તપાસે છે. Redis એક વખતે એક command ચલાવે છે, એટલે મોટા server પર બાકી બધાએ રાહ જોવી પડે. `SCAN` એક **cursor** અને નાનો ટુકડો આપે છે. Cursor `0` ન થાય ત્યાં સુધી એ cursor સાથે ફરી બોલાવો. ટુકડો ખાલી પણ હોઈ શકે અને એ જ key બે વાર પણ આવી શકે, એટલે code એ માટે તૈયાર રાખો.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Never run `KEYS` on a production server. Use `SCAN`, or `redis-cli --scan`.',
        gu: 'Production server પર ક્યારેય `KEYS` ન ચલાવો. `SCAN` અથવા `redis-cli --scan` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'How expiry works', gu: 'Expiry કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Redis removes an expired key when someone touches it, and also checks keys with expiry in the background. Changing a value in place (`INCR`, `HSET`, `LPUSH`) keeps the expiry. Overwriting with plain `SET` **removes** it.',
        gu: 'કોઈ expired key ને અડે ત્યારે Redis તેને કાઢે છે, અને background માં પણ expiry વાળી keys તપાસે છે. Value માં ફેરફાર (`INCR`, `HSET`, `LPUSH`) expiry જાળવે છે. સાદા `SET` થી ફરી લખવાથી expiry **નીકળી જાય છે**.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Calling `EXPIRE` before the key exists. It returns `0` and does nothing.', gu: 'Key બને તે પહેલાં `EXPIRE` બોલાવવું. તે `0` આપે છે અને કંઈ કરતું નથી.' },
        { en: 'Losing the expiry by calling `SET` again without `EX` or `KEEPTTL`.', gu: '`EX` કે `KEEPTTL` વગર ફરી `SET` કરીને expiry ગુમાવવી.' },
        { en: 'Giving thousands of cache keys the same lifetime. They all expire together and the database gets a sudden rush. Add a little random time.', gu: 'હજારો cache keys ને એકસરખું આયુષ્ય આપવું. બધી સાથે પૂરી થાય અને database પર અચાનક ભાર આવે. થોડો random સમય ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Exists and delete', gu: 'ઉદાહરણ 1: છે કે નહીં, અને delete' } },
    {
      type: 'p',
      text: {
        en: '`EXISTS` and `DEL` accept many keys and answer with a count.',
        gu: '`EXISTS` અને `DEL` ઘણી keys લે છે અને જવાબમાં ગણતરી આપે છે.',
      },
    },
    {
      type: 'code',
      code: `SET user:1:name "Asha"
SET user:2:name "Ravi"
EXISTS user:1:name
EXISTS user:1:name user:2:name user:3:name
DEL user:1:name user:3:name
EXISTS user:1:name`,
      output: `OK
OK
(integer) 1
(integer) 2
(integer) 1
(integer) 0`,
    },
    { type: 'h', text: { en: 'Example 2: Check the type', gu: 'ઉદાહરણ 2: Type તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'A command made for one type fails on another. `TYPE` helps you find out why.',
        gu: 'એક type માટેનો command બીજા type પર fail થાય છે. કારણ શોધવામાં `TYPE` મદદ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `RPUSH tasks "homework"
TYPE tasks
GET tasks
TYPE nothing`,
      output: `(integer) 1
list
(error) WRONGTYPE Operation against a key holding the wrong kind of value
none`,
    },
    { type: 'h', text: { en: 'Example 3: A one-time code that expires', gu: 'ઉદાહરણ 3: પૂરો થઈ જતો one-time code' } },
    {
      type: 'p',
      text: {
        en: 'Give a login code 120 seconds of life, then see what `TTL` says in each situation.',
        gu: 'Login code ને 120 seconds નું આયુષ્ય આપો, પછી દરેક સ્થિતિમાં `TTL` શું કહે છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `SET otp:user:42 "<one-time-code>"
TTL otp:user:42
EXPIRE otp:user:42 120
TTL otp:user:42
PERSIST otp:user:42
TTL otp:user:42
DEL otp:user:42
TTL otp:user:42`,
      output: `OK
(integer) -1
(integer) 1
(integer) 120
(integer) 1
(integer) -1
(integer) 1
(integer) -2`,
    },
    { type: 'h', text: { en: 'Example 4: Keep or change an expiry', gu: 'ઉદાહરણ 4: Expiry રાખો અથવા બદલો' } },
    {
      type: 'p',
      text: {
        en: '`EXPIRE` has options: `NX` only if there is no expiry, `XX` only if there is one, `GT` only if the new time is longer, `LT` only if it is shorter. `SET` with `KEEPTTL` changes the value but not the lifetime.',
        gu: '`EXPIRE` ના options છે: `NX` expiry ન હોય તો જ, `XX` હોય તો જ, `GT` નવો સમય લાંબો હોય તો જ, `LT` ટૂંકો હોય તો જ. `KEEPTTL` સાથે `SET` value બદલે છે પણ આયુષ્ય નહીં.',
      },
    },
    {
      type: 'code',
      code: `SET offer "10% off" EX 3600
EXPIRE offer 60 GT
SET offer "20% off" KEEPTTL
TTL offer
SET offer "30% off"
TTL offer`,
      output: `OK
(integer) 0
OK
(integer) 3600
OK
(integer) -1`,
    },
    {
      type: 'p',
      text: {
        en: 'If you type slowly, the number `3600` will be a little smaller.',
        gu: 'ધીમે લખશો તો `3600` ને બદલે થોડી નાની સંખ્યા દેખાશે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Find and clean keys safely', gu: 'ઉદાહરણ 5: Keys સલામત રીતે શોધો અને સાફ કરો' } },
    {
      type: 'p',
      text: {
        en: 'Find all cart keys of a shop with `SCAN`. `MATCH` filters by pattern and `COUNT` hints how much work to do per call. The order and the cursor numbers differ from server to server, so no output is shown.',
        gu: '`SCAN` થી દુકાનની બધી cart keys શોધો. `MATCH` pattern થી ગાળે છે અને `COUNT` દરેક વખતે કેટલું કામ કરવું તેનો અંદાજ આપે છે. ક્રમ અને cursor નંબર દરેક server પર જુદા હોય છે, એટલે output બતાવ્યું નથી.',
      },
    },
    {
      type: 'code',
      code: `SET cart:101 "pen,book"
SET cart:102 "bag"
SCAN 0 MATCH cart:* COUNT 100
# repeat with the returned cursor until it is 0

# from a Linux or WSL shell: delete all cart keys in batches
redis-cli --scan --pattern 'cart:*' | xargs -r redis-cli UNLINK`,
    },
    {
      type: 'list',
      items: [
        { en: '`MATCH` is applied after a batch is read, so an empty batch does not mean "finished". Only cursor `0` means finished.', gu: 'ટુકડો વાંચ્યા પછી `MATCH` લાગે છે, એટલે ખાલી ટુકડાનો અર્થ "પૂરું" નથી. ફક્ત cursor `0` નો અર્થ પૂરું.' },
        { en: 'Check the pattern with `--scan` alone before you add the delete part.', gu: 'Delete વાળો ભાગ ઉમેરતા પહેલાં ફક્ત `--scan` થી pattern તપાસી લો.' },
      ],
    },
  ],
  questions: [],
};

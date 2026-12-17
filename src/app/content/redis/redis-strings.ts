import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-strings',
  title: { en: 'Strings and counters', gu: 'Strings અને counters' },
  summary: { en: 'The simplest type: text, numbers, counters and simple locks.', gu: 'સૌથી સાદો type: લખાણ, સંખ્યા, counters અને સાદાં locks.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A Redis **string** is a sequence of bytes. It can hold text, a number, JSON written as text, or even a small image. One string can be up to 512 MB, although you should keep values much smaller.',
        gu: 'Redis **string** એટલે bytes ની હારમાળા. તેમાં લખાણ, સંખ્યા, લખાણ રૂપે JSON કે નાનું ચિત્ર પણ રહી શકે. એક string 512 MB સુધીની હોઈ શકે, જોકે values ઘણી નાની રાખવી જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Most caching is just "save this text, give it back later". Strings also count safely when many users act at the same moment.',
        gu: 'મોટા ભાગની caching એટલે બસ "આ લખાણ સાચવો, પછી પાછું આપો". ઘણા users એક જ પળે કંઈ કરે ત્યારે પણ strings સલામત રીતે ગણતરી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A string is a sticky note with one thing written on it. A counter is the click counter that a guard presses at a temple gate: one press, one person, no matter how big the crowd.',
        gu: 'String એટલે એક વાત લખેલી sticky note. Counter એટલે મંદિરના દરવાજે guard દબાવે તે click counter: ભીડ ગમે તેટલી હોય, એક દબાવ એટલે એક વ્યક્તિ.',
      },
    },
    { type: 'h', text: { en: 'SET options', gu: 'SET ના options' } },
    {
      type: 'table',
      head: [
        { en: 'Option', gu: 'Option' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`EX` / `PX`', gu: '`EX` / `PX`' }, { en: 'Expire after seconds / milliseconds.', gu: 'Seconds / milliseconds પછી expire.' }],
        [{ en: '`EXAT` / `PXAT`', gu: '`EXAT` / `PXAT`' }, { en: 'Expire at a Unix time.', gu: 'નક્કી Unix time પર expire.' }],
        [{ en: '`NX`', gu: '`NX`' }, { en: 'Save only if the key does **not** exist.', gu: 'Key **ન** હોય તો જ સાચવો.' }],
        [{ en: '`XX`', gu: '`XX`' }, { en: 'Save only if the key **already** exists.', gu: 'Key **પહેલેથી** હોય તો જ સાચવો.' }],
        [{ en: '`GET`', gu: '`GET`' }, { en: 'Return the old value while saving the new one.', gu: 'નવી value સાચવતાં જૂની value પાછી આપો.' }],
        [{ en: '`KEEPTTL`', gu: '`KEEPTTL`' }, { en: 'Keep the current expiry.', gu: 'હાલની expiry જાળવો.' }],
        [{ en: '`IFEQ`', gu: '`IFEQ`' }, { en: 'Redis 8.4 and later: save only if the current value equals a given one.', gu: 'Redis 8.4 અને પછી: હાલની value આપેલી value જેટલી હોય તો જ સાચવો.' }],
      ],
    },
    { type: 'h', text: { en: 'How counters work', gu: 'Counters કેવી રીતે ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: '`INCR`, `DECR`, `INCRBY` and `DECRBY` read the number, change it and save it as **one** step. This is called **atomic**. If your app did `GET`, added 1 and did `SET`, two users could read the same old number and one count would be lost.',
        gu: '`INCR`, `DECR`, `INCRBY` અને `DECRBY` સંખ્યા વાંચવી, બદલવી અને સાચવવી **એક જ** પગલામાં કરે છે. તેને **atomic** કહે છે. તમારી app `GET` કરી, 1 ઉમેરી, `SET` કરે તો બે users એક જ જૂની સંખ્યા વાંચી શકે અને એક ગણતરી ખોવાઈ જાય.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Caching a whole page or API response.', gu: 'આખું page કે API response cache કરવા.' },
        { en: 'Counting views, likes or login attempts.', gu: 'Views, likes કે login પ્રયત્નો ગણવા.' },
        { en: 'If you often change one field of an object, a **hash** is usually better than a JSON string.', gu: 'Object નું એક field વારંવાર બદલાતું હોય તો JSON string કરતાં **hash** સામાન્ય રીતે સારો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Doing `GET` then `SET` to add to a counter instead of `INCR`.', gu: 'Counter વધારવા `INCR` ને બદલે `GET` પછી `SET` કરવું.' },
        { en: 'Using `INCR` on text. Redis answers with an error.', gu: 'લખાણ પર `INCR` વાપરવું. Redis error આપે છે.' },
        { en: 'Taking a lock with `NX` but no expiry. If the app crashes, the lock stays forever.', gu: 'Expiry વગર `NX` થી lock લેવું. App crash થાય તો lock કાયમ રહી જાય.' },
        { en: 'Thousands of single `GET` calls in a loop. Use `MGET` to fetch them in one trip.', gu: 'Loop માં હજારો અલગ `GET`. એક જ ફેરામાં લાવવા `MGET` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Save, read and add text', gu: 'ઉદાહરણ 1: સાચવો, વાંચો અને લખાણ ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: '`APPEND` adds to the end and returns the new length. `STRLEN` returns the length in bytes.',
        gu: '`APPEND` છેડે ઉમેરે છે અને નવી લંબાઈ આપે છે. `STRLEN` bytes માં લંબાઈ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `SET greeting "Hello"
APPEND greeting " Asha"
GET greeting
STRLEN greeting`,
      output: `OK
(integer) 10
"Hello Asha"
(integer) 10`,
    },
    { type: 'h', text: { en: 'Example 2: NX, XX and GET', gu: 'ઉદાહરણ 2: NX, XX અને GET' } },
    {
      type: 'p',
      text: {
        en: 'Choose a username only if it is free. When a condition fails, `SET` answers `(nil)`.',
        gu: 'Username ખાલી હોય તો જ લો. Condition fail થાય ત્યારે `SET` જવાબમાં `(nil)` આપે છે.',
      },
    },
    {
      type: 'code',
      code: `SET username:ravi "user-1" NX
SET username:ravi "user-2" NX
SET username:meera "user-3" XX
SET username:ravi "user-9" XX GET
GET username:ravi`,
      output: `OK
(nil)
(nil)
"user-1"
"user-9"`,
    },
    { type: 'h', text: { en: 'Example 3: Several keys at once', gu: 'ઉદાહરણ 3: એક સાથે ઘણી keys' } },
    {
      type: 'p',
      text: {
        en: '`MSET` saves many pairs in one command and `MGET` reads many. A missing key shows as `(nil)` in its place.',
        gu: '`MSET` એક command માં ઘણી જોડી સાચવે છે અને `MGET` ઘણી વાંચે છે. ન હોય તે key ની જગ્યાએ `(nil)` દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `MSET price:pen 10 price:book 45 price:bag 300
MGET price:pen price:book price:eraser price:bag`,
      output: `OK
1) "10"
2) "45"
3) (nil)
4) "300"`,
    },
    { type: 'h', text: { en: 'Example 4: Counters', gu: 'ઉદાહરણ 4: Counters' } },
    {
      type: 'p',
      text: {
        en: 'Count likes up and down, then see what happens with a value that is not a number.',
        gu: 'Likes વધારો અને ઘટાડો, પછી સંખ્યા ન હોય તેવી value સાથે શું થાય છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `INCR likes:post:7
INCRBY likes:post:7 5
DECR likes:post:7
INCRBYFLOAT wallet:points 2.5
SET title "Redis"
INCR title`,
      output: `(integer) 1
(integer) 6
(integer) 5
"2.5"
OK
(error) ERR value is not an integer or out of range`,
    },
    { type: 'h', text: { en: 'Example 5: Rate limit and a simple lock', gu: 'ઉદાહરણ 5: Rate limit અને સાદું lock' } },
    {
      type: 'p',
      text: {
        en: 'Allow a few requests per minute: increase a counter and set its lifetime only the first time with `EXPIRE ... NX`. Then take a lock so that only one worker sends the daily report.',
        gu: 'મિનિટમાં થોડી જ requests ને છૂટ આપો: counter વધારો અને `EXPIRE ... NX` થી તેનું આયુષ્ય ફક્ત પહેલી વાર નક્કી કરો. પછી lock લો જેથી daily report એક જ worker મોકલે.',
      },
    },
    {
      type: 'code',
      code: `MULTI
INCR rate:user:42
EXPIRE rate:user:42 60 NX
EXEC

SET lock:daily-report "worker-A" NX EX 30
SET lock:daily-report "worker-B" NX EX 30
GET lock:daily-report`,
      output: `OK
QUEUED
QUEUED
1) (integer) 1
2) (integer) 1
OK
(nil)
"worker-A"`,
    },
    {
      type: 'list',
      items: [
        { en: '`MULTI` ... `EXEC` runs the two commands together, so the counter can not be left without an expiry.', gu: '`MULTI` ... `EXEC` બંને commands સાથે ચલાવે છે, એટલે counter expiry વગર રહી જતો નથી.' },
        { en: 'If the first number in the `EXEC` reply is bigger than your limit, reject the request.', gu: '`EXEC` ના જવાબની પહેલી સંખ્યા limit કરતાં મોટી હોય તો request નકારો.' },
        { en: 'In real code, store a random value in the lock and delete it only if the value is still yours.', gu: 'સાચા code માં lock માં random value રાખો અને value હજી તમારી હોય તો જ તેને delete કરો.' },
      ],
    },
  ],
  questions: [],
};

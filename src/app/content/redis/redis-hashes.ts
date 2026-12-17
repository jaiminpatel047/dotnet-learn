import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-hashes',
  title: { en: 'Hashes', gu: 'Hashes' },
  summary: { en: 'Store one object as fields and values, even with a lifetime per field.', gu: 'એક object ને fields અને values રૂપે સાચવો, દરેક field ને અલગ આયુષ્ય પણ આપો.' },
  difficulty: 'Medium',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **hash** is one key that holds many **field-value** pairs, like a small dictionary inside Redis. All values are strings, and a hash can not contain another hash.',
        gu: '**Hash** એટલે ઘણી **field-value** જોડી રાખતી એક key, જાણે Redis ની અંદર નાની dictionary. બધી values strings હોય છે, અને hash ની અંદર બીજો hash રાખી શકાતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If you save a user as one JSON string, changing only the city means reading all of it, editing it and writing all of it back. With a hash you change just one field.',
        gu: 'User ને એક JSON string રૂપે સાચવો તો ફક્ત city બદલવા પણ આખું વાંચવું, સુધારવું અને પાછું લખવું પડે. Hash માં ફક્ત એક field બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A hash is a school admission form. The form number is the key. "Name", "class" and "city" are fields. You can correct one box without filling the whole form again.',
        gu: 'Hash શાળાના admission form જેવો છે. Form નંબર key છે. "Name", "class" અને "city" fields છે. આખું form ફરી ભર્યા વગર એક ખાનું સુધારી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Main commands', gu: 'મુખ્ય commands' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`HSET`', gu: '`HSET`' }, { en: 'Sets one or more fields. Returns how many were new.', gu: 'એક કે વધુ fields મૂકે છે. કેટલાં નવાં હતાં તે આપે છે.' }],
        [{ en: '`HGET` / `HMGET`', gu: '`HGET` / `HMGET`' }, { en: 'Reads one / several fields.', gu: 'એક / અનેક fields વાંચે છે.' }],
        [{ en: '`HGETALL`', gu: '`HGETALL`' }, { en: 'Reads all fields and values.', gu: 'બધાં fields અને values વાંચે છે.' }],
        [{ en: '`HINCRBY`', gu: '`HINCRBY`' }, { en: 'Adds to a numeric field.', gu: 'સંખ્યા વાળા field માં ઉમેરે છે.' }],
        [{ en: '`HDEL` / `HEXISTS` / `HLEN`', gu: '`HDEL` / `HEXISTS` / `HLEN`' }, { en: 'Remove, check and count fields.', gu: 'Fields કાઢો, તપાસો અને ગણો.' }],
        [{ en: '`HSCAN`', gu: '`HSCAN`' }, { en: 'Reads a very big hash in batches.', gu: 'ખૂબ મોટા hash ને ટુકડામાં વાંચે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'Field expiry', gu: 'Field expiry' } },
    {
      type: 'p',
      text: {
        en: '`EXPIRE` deletes the **whole** hash. Since Redis 7.4 you can also give a lifetime to **single fields** with `HEXPIRE`, read it with `HTTL` and remove it with `HPERSIST`. Redis 8 added `HSETEX` (set with expiry), `HGETEX` (read and set expiry) and `HGETDEL` (read and delete).',
        gu: '`EXPIRE` **આખો** hash કાઢે છે. Redis 7.4 થી `HEXPIRE` વડે **એક-એક field** ને પણ આયુષ્ય આપી શકાય, `HTTL` થી જોઈ શકાય અને `HPERSIST` થી હટાવી શકાય. Redis 8 માં `HSETEX` (expiry સાથે set), `HGETEX` (વાંચો અને expiry મૂકો) અને `HGETDEL` (વાંચો અને કાઢો) ઉમેરાયા.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'These commands need the word `FIELDS` and then the **number** of fields. The reply is a list with one code per field: `1` expiry set, `0` condition not met, `-2` no such field.',
        gu: 'આ commands માં `FIELDS` શબ્દ અને પછી fields ની **સંખ્યા** લખવી પડે છે. જવાબમાં દરેક field માટે એક code મળે છે: `1` expiry મૂકાઈ, `0` condition પૂરી ન થઈ, `-2` એવું field નથી.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Objects with flat fields: user profile, product, cart (product id to quantity).', gu: 'સીધા fields વાળા objects: user profile, product, cart (product id સામે quantity).' },
        { en: 'For deeply nested data, use the **JSON** type.', gu: 'ઊંડા nested data માટે **JSON** type વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Calling `HGETALL` on a hash with a huge number of fields. It blocks the server. Use `HMGET` or `HSCAN`.', gu: 'અસંખ્ય fields વાળા hash પર `HGETALL` બોલાવવું. તે server ને રોકી રાખે છે. `HMGET` કે `HSCAN` વાપરો.' },
        { en: 'Forgetting that `HSET` on a field **removes** that field expiry, while `HINCRBY` keeps it.', gu: '`HSET` થી field ફરી લખતાં તેની expiry **નીકળી જાય છે** તે ભૂલવું, જ્યારે `HINCRBY` તેને જાળવે છે.' },
        { en: 'Putting all users in one giant hash. Make one hash per user.', gu: 'બધા users ને એક જ મોટા hash માં ભરવા. દરેક user નો અલગ hash બનાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Make a student record', gu: 'ઉદાહરણ 1: વિદ્યાર્થીનો record બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Create three fields in one command, then read one of them.',
        gu: 'એક command માં ત્રણ fields બનાવો, પછી તેમાંથી એક વાંચો.',
      },
    },
    {
      type: 'code',
      code: `HSET student:1 name "Asha" class 8 city "Rajkot"
HGET student:1 name
HGET student:1 age`,
      output: `(integer) 3
"Asha"
(nil)`,
    },
    { type: 'h', text: { en: 'Example 2: Read, change and remove fields', gu: 'ઉદાહરણ 2: Fields વાંચો, બદલો અને કાઢો' } },
    {
      type: 'p',
      text: {
        en: 'Changing an old field returns `0`, because no new field was created.',
        gu: 'જૂનું field બદલો તો `0` મળે છે, કારણ કે નવું field બન્યું નથી.',
      },
    },
    {
      type: 'code',
      code: `HSET student:2 name "Ravi" city "Surat"
HSET student:2 city "Vadodara"
HMGET student:2 name city school
HDEL student:2 city
HEXISTS student:2 city
HGETALL student:2`,
      output: `(integer) 2
(integer) 0
1) "Ravi"
2) "Vadodara"
3) (nil)
(integer) 1
(integer) 0
1) "name"
2) "Ravi"`,
    },
    { type: 'h', text: { en: 'Example 3: A shopping cart', gu: 'ઉદાહરણ 3: Shopping cart' } },
    {
      type: 'p',
      text: {
        en: 'The field is the product and the value is the quantity. `HINCRBY` changes the quantity safely. `EXPIRE` removes an abandoned cart after one day.',
        gu: 'Field એટલે product અને value એટલે quantity. `HINCRBY` quantity સલામત રીતે બદલે છે. `EXPIRE` છોડી દેવાયેલી cart એક દિવસ પછી કાઢે છે.',
      },
    },
    {
      type: 'code',
      code: `HINCRBY cart:42 pen 2
HINCRBY cart:42 book 1
HINCRBY cart:42 pen 3
HLEN cart:42
HGET cart:42 pen
EXPIRE cart:42 86400`,
      output: `(integer) 2
(integer) 1
(integer) 5
(integer) 2
"5"
(integer) 1`,
    },
    { type: 'h', text: { en: 'Example 4: Expire a single field', gu: 'ઉદાહરણ 4: એક જ field ને expire કરો' } },
    {
      type: 'p',
      text: {
        en: 'The user record stays, but the reset code in it disappears after 300 seconds.',
        gu: 'User નો record રહે છે, પણ તેમાંનો reset code 300 seconds પછી ગાયબ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `HSET user:7 name "Meera" resetCode "<one-time-code>"
HEXPIRE user:7 300 FIELDS 1 resetCode
HTTL user:7 FIELDS 3 resetCode name missing
HPERSIST user:7 FIELDS 1 resetCode
HTTL user:7 FIELDS 1 resetCode`,
      output: `(integer) 2
1) (integer) 1
1) (integer) 300
2) (integer) -1
3) (integer) -2
1) (integer) 1
1) (integer) -1`,
    },
    {
      type: 'p',
      text: {
        en: 'In `HTTL`, `-1` means the field has no expiry and `-2` means there is no such field. A slow typist sees a number below `300`.',
        gu: '`HTTL` માં `-1` એટલે field ને expiry નથી અને `-2` એટલે એવું field નથી. ધીમે લખશો તો `300` થી નાની સંખ્યા દેખાશે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Sessions per device with Redis 8', gu: 'ઉદાહરણ 5: Redis 8 માં device મુજબ sessions' } },
    {
      type: 'p',
      text: {
        en: 'One hash per user, one field per device. Each login lives 30 minutes. `HGETEX` reads a session and gives it fresh time, and `HGETDEL` reads and removes it at logout.',
        gu: 'દરેક user નો એક hash, દરેક device નું એક field. દરેક login 30 મિનિટ ટકે છે. `HGETEX` session વાંચે અને નવો સમય આપે છે, અને `HGETDEL` logout વખતે વાંચીને કાઢે છે.',
      },
    },
    {
      type: 'code',
      code: `HSETEX sessions:user:9 EX 1800 FIELDS 1 mobile "<mobile-session-id>"
HSETEX sessions:user:9 EX 1800 FIELDS 1 laptop "<laptop-session-id>"
HLEN sessions:user:9
HGETEX sessions:user:9 EX 1800 FIELDS 1 mobile
HGETDEL sessions:user:9 FIELDS 1 laptop
HLEN sessions:user:9`,
      output: `(integer) 1
(integer) 1
(integer) 2
1) "<mobile-session-id>"
1) "<laptop-session-id>"
(integer) 1`,
    },
    {
      type: 'tip',
      text: {
        en: '`HSETEX` answers `1` when all the given fields were set. It does not return the number of new fields as `HSET` does.',
        gu: 'આપેલાં બધાં fields set થાય ત્યારે `HSETEX` `1` આપે છે. તે `HSET` ની જેમ નવાં fields ની સંખ્યા આપતો નથી.',
      },
    },
  ],
  questions: [],
};

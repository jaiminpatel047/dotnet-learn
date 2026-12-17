import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-lists',
  title: { en: 'Lists: queues and stacks', gu: 'Lists: queues અને stacks' },
  summary: { en: 'Keep items in order and let workers wait for new jobs.', gu: 'Items ને ક્રમમાં રાખો અને workers ને નવા કામની રાહ જોવા દો.' },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A Redis **list** is a row of strings kept in the order you added them. You can add or remove items at both ends, called **left** (head) and **right** (tail). The same item may appear many times.',
        gu: 'Redis **list** એટલે ઉમેર્યાના ક્રમમાં રહેલી strings ની હાર. તમે બંને છેડે item ઉમેરી કે કાઢી શકો, જેને **left** (head) અને **right** (tail) કહે છે. એક જ item ઘણી વાર આવી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Some work takes time, such as sending an email. The web app puts a job in a list and answers the user at once. A **worker** program takes jobs from the list and does them one by one.',
        gu: 'Email મોકલવા જેવાં કેટલાંક કામ સમય લે છે. Web app list માં job મૂકીને user ને તરત જવાબ આપે છે. **Worker** program list માંથી jobs લઈ એક પછી એક પૂરા કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A **queue** is the line at a ticket window: first come, first served. A **stack** is a pile of plates: the plate you put last is the one you take first.',
        gu: '**Queue** એટલે ticket બારીની લાઇન: જે પહેલો આવે તેનો પહેલો વારો. **Stack** એટલે થાળીઓની થપ્પી: છેલ્લે મૂકેલી થાળી પહેલી ઉપડે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'You want', gu: 'તમને જોઈએ' },
        { en: 'Add with', gu: 'ઉમેરવા' },
        { en: 'Take with', gu: 'લેવા' },
      ],
      rows: [
        [{ en: 'Queue (first in, first out)', gu: 'Queue (પહેલું અંદર, પહેલું બહાર)' }, { en: '`RPUSH`', gu: '`RPUSH`' }, { en: '`LPOP`', gu: '`LPOP`' }],
        [{ en: 'Stack (last in, first out)', gu: 'Stack (છેલ્લું અંદર, પહેલું બહાર)' }, { en: '`LPUSH`', gu: '`LPUSH`' }, { en: '`LPOP`', gu: '`LPOP`' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: '`LRANGE key 0 -1` reads all items. `-1` means the last one.', gu: '`LRANGE key 0 -1` બધી items વાંચે છે. `-1` એટલે છેલ્લી.' },
        { en: '`LLEN` gives the length, `LINDEX` reads one position, positions start at 0.', gu: '`LLEN` લંબાઈ આપે છે, `LINDEX` એક સ્થાન વાંચે છે, સ્થાન 0 થી શરૂ થાય છે.' },
        { en: '`LTRIM` keeps only a range and throws away the rest.', gu: '`LTRIM` ફક્ત અમુક ભાગ રાખે છે અને બાકીનું ફેંકી દે છે.' },
        { en: 'Adding and removing at the ends is very fast. Reaching the middle of a long list is slower.', gu: 'છેડે ઉમેરવું-કાઢવું ખૂબ ઝડપી છે. લાંબી list ની વચ્ચે પહોંચવું ધીમું છે.' },
        { en: 'When the last item is removed, the key disappears.', gu: 'છેલ્લી item નીકળે એટલે key પણ ગાયબ થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Blocking pops', gu: 'Blocking pops' } },
    {
      type: 'p',
      text: {
        en: 'A worker could ask `LPOP` again and again, but that wastes effort. `BLPOP` and `BRPOP` **wait** until an item arrives or a timeout in seconds passes. A timeout of `0` means wait forever. Only that client waits; the server keeps serving others.',
        gu: 'Worker વારંવાર `LPOP` પૂછી શકે, પણ તે મહેનતનો બગાડ છે. `BLPOP` અને `BRPOP` item આવે ત્યાં સુધી અથવા seconds નો timeout પૂરો થાય ત્યાં સુધી **રાહ જુએ છે**. Timeout `0` એટલે કાયમ રાહ. ફક્ત એ client રાહ જુએ છે; server બીજાને સેવા આપતો રહે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Simple job queues and "last 10 activities" lists.', gu: 'સાદી job queues અને "છેલ્લી 10 પ્રવૃત્તિઓ" ની list.' },
        { en: 'If you need several groups of readers, replay or acknowledgements, use a **Stream** instead.', gu: 'વાચકોના ઘણા groups, ફરી વાંચવાની સગવડ કે acknowledgement જોઈએ તો **Stream** વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Letting a list grow forever. Trim it with `LTRIM`.', gu: 'List ને કાયમ વધવા દેવી. `LTRIM` થી કાપો.' },
        { en: 'Popping a job and crashing before finishing: the job is lost. Use `LMOVE` or `BLMOVE` to park it in a "processing" list.', gu: 'Job pop કરીને પૂરો થાય તે પહેલાં crash થવું: job ખોવાય છે. તેને "processing" list માં રાખવા `LMOVE` કે `BLMOVE` વાપરો.' },
        { en: 'Using a blocking command on the same shared connection that other requests use. It makes them wait.', gu: 'બીજી requests વાપરે તે જ shared connection પર blocking command ચલાવવો. તેનાથી એ બધી અટકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Add and read', gu: 'ઉદાહરણ 1: ઉમેરો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: '`RPUSH` adds on the right and `LPUSH` on the left. Both return the new length.',
        gu: '`RPUSH` જમણે અને `LPUSH` ડાબે ઉમેરે છે. બંને નવી લંબાઈ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `RPUSH fruits "mango" "banana"
LPUSH fruits "apple"
LRANGE fruits 0 -1
LLEN fruits
LINDEX fruits -1`,
      output: `(integer) 2
(integer) 3
1) "apple"
2) "mango"
3) "banana"
(integer) 3
"banana"`,
    },
    { type: 'h', text: { en: 'Example 2: Queue and stack', gu: 'ઉદાહરણ 2: Queue અને stack' } },
    {
      type: 'p',
      text: {
        en: 'The same three names, taken out in two different orders.',
        gu: 'એ જ ત્રણ નામ, પણ બહાર નીકળવાનો ક્રમ અલગ.',
      },
    },
    {
      type: 'code',
      code: `RPUSH queue "Asha" "Ravi" "Meera"
LPOP queue
LPUSH stack "Asha" "Ravi" "Meera"
LPOP stack
LPOP queue 2
EXISTS queue`,
      output: `(integer) 3
"Asha"
(integer) 3
"Meera"
1) "Ravi"
2) "Meera"
(integer) 0`,
    },
    { type: 'h', text: { en: 'Example 3: Keep only the latest items', gu: 'ઉદાહરણ 3: ફક્ત તાજી items રાખો' } },
    {
      type: 'p',
      text: {
        en: 'A "recently viewed" list: push the new page at the front and trim to 3 items.',
        gu: '"તાજેતરમાં જોયેલાં" ની list: નવું page આગળ મૂકો અને 3 items સુધી કાપો.',
      },
    },
    {
      type: 'code',
      code: `LPUSH recent:user:1 "home"
LPUSH recent:user:1 "shoes"
LPUSH recent:user:1 "bags"
LPUSH recent:user:1 "watches"
LTRIM recent:user:1 0 2
LRANGE recent:user:1 0 -1`,
      output: `(integer) 1
(integer) 2
(integer) 3
(integer) 4
OK
1) "watches"
2) "bags"
3) "shoes"`,
    },
    { type: 'h', text: { en: 'Example 4: A worker that waits', gu: 'ઉદાહરણ 4: રાહ જોતો worker' } },
    {
      type: 'p',
      text: {
        en: 'Open two terminals. In the first, run `BLPOP` on an empty list: it waits. In the second, push a job. The first terminal receives it at once. The reply holds the key name and the item.',
        gu: 'બે terminals ખોલો. પહેલામાં ખાલી list પર `BLPOP` ચલાવો: તે રાહ જુએ છે. બીજામાં job push કરો. પહેલા terminal ને તરત મળે છે. જવાબમાં key નું નામ અને item હોય છે.',
      },
    },
    {
      type: 'code',
      code: `# terminal 1
BLPOP jobs:email 30

# terminal 2
RPUSH jobs:email "welcome:asha"`,
      output: `1) "jobs:email"
2) "welcome:asha"`,
    },
    {
      type: 'p',
      text: {
        en: 'The output above is what terminal 1 shows (it may also show how long it waited). If nothing arrives in 30 seconds, it shows `(nil)`.',
        gu: 'ઉપરનું output terminal 1 માં દેખાય છે (કેટલી વાર રાહ જોઈ તે પણ દેખાઈ શકે). 30 seconds માં કંઈ ન આવે તો `(nil)` દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A safer job queue', gu: 'ઉદાહરણ 5: વધુ સલામત job queue' } },
    {
      type: 'p',
      text: {
        en: 'The worker moves a job to a processing list in one atomic step, does the work, then removes it with `LREM`. If it crashes, the job is still there.',
        gu: 'Worker એક atomic પગલામાં job ને processing list માં ખસેડે છે, કામ કરે છે, પછી `LREM` થી કાઢે છે. Crash થાય તો પણ job ત્યાં જ રહે છે.',
      },
    },
    {
      type: 'code',
      code: `RPUSH jobs:pending "invoice:1" "invoice:2"
BLMOVE jobs:pending jobs:processing LEFT RIGHT 5
LRANGE jobs:processing 0 -1
# ...the worker creates the invoice here...
LREM jobs:processing 1 "invoice:1"
LRANGE jobs:pending 0 -1
LLEN jobs:processing`,
      output: `(integer) 2
"invoice:1"
1) "invoice:1"
(integer) 1
1) "invoice:2"
(integer) 0`,
    },
    {
      type: 'list',
      items: [
        { en: '`LEFT RIGHT` means: take from the left of the first list, put on the right of the second.', gu: '`LEFT RIGHT` એટલે: પહેલી list ની ડાબેથી લો, બીજીની જમણે મૂકો.' },
        { en: 'A second small program can look for old jobs stuck in processing and move them back.', gu: 'બીજો નાનો program processing માં અટકેલા જૂના jobs શોધીને પાછા ખસેડી શકે.' },
        { en: 'A job may then run twice, so make the work safe to repeat.', gu: 'ત્યારે job બે વાર પણ ચાલી શકે, એટલે કામ એવું રાખો કે ફરી કરવાથી નુકસાન ન થાય.' },
      ],
    },
  ],
  questions: [],
};

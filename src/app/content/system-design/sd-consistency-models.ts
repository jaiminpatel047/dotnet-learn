import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-consistency-models',
  title: { en: 'Consistency Models', gu: 'Consistency Models' },
  summary: { en: 'Rules that say how soon and in what order readers see new data in a system with copies.', gu: 'Copies વાળી system માં વાંચનારને નવો data ક્યારે અને કયા ક્રમમાં દેખાશે તે કહેતા નિયમો.' },
  difficulty: 'Hard',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'When data has several copies, a change does not reach all of them at the same moment. A **consistency model** is the promise the system makes about what a reader can see in the meantime.',
        gu: 'Data ની ઘણી copies હોય ત્યારે ફેરફાર બધી પાસે એક જ ક્ષણે પહોંચતો નથી. **Consistency model** એ system નું વચન છે કે વચ્ચેના સમયમાં વાંચનારને શું દેખાઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'The common models', gu: 'સામાન્ય models' } },
    {
      type: 'table',
      head: [
        { en: 'Model', gu: 'Model' },
        { en: 'Promise', gu: 'વચન' },
      ],
      rows: [
        [{ en: 'Strong', gu: 'Strong' }, { en: 'After a write succeeds, every reader sees it.', gu: 'Write સફળ થયા પછી દરેક વાંચનારને તે દેખાય.' }],
        [{ en: 'Causal', gu: 'Causal' }, { en: 'Cause is seen before effect: a reply never appears before its question.', gu: 'કારણ પરિણામ પહેલાં દેખાય: જવાબ કદી પ્રશ્ન પહેલાં ન દેખાય.' }],
        [{ en: 'Read your writes', gu: 'Read your writes' }, { en: 'You always see your own changes.', gu: 'તમને તમારા પોતાના ફેરફાર હંમેશાં દેખાય.' }],
        [{ en: 'Monotonic reads', gu: 'Monotonic reads' }, { en: 'After seeing new data, you never see older data again.', gu: 'નવો data જોયા પછી ફરી જૂનો કદી ન દેખાય.' }],
        [{ en: 'Eventual', gu: 'Eventual' }, { en: 'If writes stop, all copies become the same after some time.', gu: 'Writes બંધ થાય તો થોડા સમય પછી બધી copies સરખી થાય.' }],
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'News in a family: a phone call to everyone before anyone acts is strong. Passing it on from person to person is eventual: all will know, but not at the same time.',
        gu: 'કુટુંબમાં સમાચાર: કોઈ કંઈ કરે તે પહેલાં બધાને phone કરવો એ strong. એકથી બીજાને કહેતા જવું એ eventual: બધાને ખબર પડશે, પણ એકસાથે નહીં.',
      },
    },
    { type: 'h', text: { en: 'Quorum: W + R > N', gu: 'Quorum: W + R > N' } },
    {
      type: 'p',
      text: {
        en: 'With **N** copies, let a write wait for **W** of them and a read ask **R** of them. If `W + R > N`, every read includes at least one copy that has the latest successful write. This alone does not solve every case, such as writes happening at the same time.',
        gu: '**N** copies હોય, write **W** copies ની રાહ જુએ અને read **R** copies ને પૂછે. `W + R > N` હોય તો દરેક read માં ઓછામાં ઓછી એક copy છેલ્લા સફળ write વાળી આવે. ફક્ત આનાથી બધા કિસ્સા ઉકેલાતા નથી, જેમ કે એકસાથે થતા writes.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking eventual consistency means data is lost or random. It means copies are behind for a while.', gu: 'Eventual consistency એટલે data ગુમ કે ગમે તેમ એમ માનવું. તેનો અર્થ copies થોડી વાર પાછળ છે.' },
        { en: 'Using "last write wins" by clock time. Server clocks differ, so a newer change can be thrown away.', gu: 'ઘડિયાળના સમય પ્રમાણે "last write wins" વાપરવું. Servers ની ઘડિયાળ અલગ હોય, એટલે નવો ફેરફાર ફેંકાઈ શકે.' },
        { en: 'Asking for strong consistency everywhere, and paying with slow responses for data that did not need it.', gu: 'બધે strong consistency માગવી, અને જરૂર ન હતી તેવા data માટે ધીમા જવાબ ભોગવવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A timeline of copies', gu: 'ઉદાહરણ 1: Copies નો સમયક્રમ' } },
    {
      type: 'p',
      text: {
        en: 'The price changes from 100 to 120. With eventual consistency, readers can differ for a short time.',
        gu: 'કિંમત 100 થી 120 થાય છે. Eventual consistency માં થોડી વાર વાંચનારને અલગ અલગ દેખાઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `time        t0        t1          t2          t3
write       -         price=120
Copy A      100       120         120         120
Copy B      100       100         120         120
Copy C      100       100         100         120   <- all same now`,
    },
    { type: 'h', text: { en: 'Example 2: Test the quorum rule', gu: 'ઉદાહરણ 2: Quorum નિયમ ચકાસો' } },
    {
      type: 'p',
      text: {
        en: 'Check different settings for 3 copies.',
        gu: '3 copies માટે અલગ અલગ settings તપાસો.',
      },
    },
    {
      type: 'code',
      code: `int n = 3;

foreach (var (w, r) in new[] { (1, 1), (2, 2), (3, 1), (1, 2) })
{
    var result = w + r > n ? "overlap, read sees latest" : "may read old data";
    Console.WriteLine($"N={n} W={w} R={r}: {result}");
}`,
      output: `N=3 W=1 R=1: may read old data
N=3 W=2 R=2: overlap, read sees latest
N=3 W=3 R=1: overlap, read sees latest
N=3 W=1 R=2: may read old data`,
    },
    { type: 'h', text: { en: 'Example 3: Reading by version', gu: 'ઉદાહરણ 3: Version પ્રમાણે વાંચન' } },
    {
      type: 'p',
      text: {
        en: 'Each copy stores a version number. A quorum read keeps the answer with the highest version.',
        gu: 'દરેક copy version number રાખે છે. Quorum read સૌથી ઊંચા version વાળો જવાબ રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `var copies = new (int Version, int Price)[] { (2, 120), (2, 120), (1, 100) };

var answers = new[] { copies[1], copies[2] };
var latest = answers.MaxBy(a => a.Version);

Console.WriteLine($"Asked 2 copies, price = {latest.Price} (version {latest.Version})");`,
      output: `Asked 2 copies, price = 120 (version 2)`,
    },
    { type: 'h', text: { en: 'Example 4: Monotonic reads', gu: 'ઉદાહરણ 4: Monotonic reads' } },
    {
      type: 'p',
      text: {
        en: 'The client remembers the highest version it has seen and refuses an older copy. So the screen never goes back in time.',
        gu: 'Client જોયેલું સૌથી ઊંચું version યાદ રાખે છે અને જૂની copy નકારે છે. એટલે screen કદી સમયમાં પાછી જતી નથી.',
      },
    },
    {
      type: 'code',
      code: `int seenVersion = 0;

void Read(string copy, int version, int comments)
{
    if (version < seenVersion)
    {
        Console.WriteLine($"{copy}: too old, ask another copy");
        return;
    }

    seenVersion = version;
    Console.WriteLine($"{copy}: {comments} comments");
}

Read("Copy A", 5, 12);
Read("Copy B", 4, 11);
Read("Copy C", 6, 13);`,
      output: `Copy A: 12 comments
Copy B: too old, ask another copy
Copy C: 13 comments`,
    },
    { type: 'h', text: { en: 'Example 5: Do not lose an update', gu: 'ઉદાહરણ 5: Update ગુમ ન થવા દો' } },
    {
      type: 'p',
      text: {
        en: 'Two people edit the same record. With an ETag, the server accepts a change only if the version still matches. This is **optimistic concurrency**.',
        gu: 'બે લોકો એક જ record બદલે છે. ETag થી server version હજી મળતું હોય તો જ ફેરફાર સ્વીકારે છે. આ **optimistic concurrency** છે.',
      },
    },
    {
      type: 'code',
      code: `GET /products/7 HTTP/1.1
Host: api.example.com

HTTP/1.1 200 OK
ETag: "v3"

{ "name": "Pen", "price": 20 }

PUT /products/7 HTTP/1.1
Host: api.example.com
If-Match: "v3"
Content-Type: application/json

{ "name": "Pen", "price": 25 }

HTTP/1.1 412 Precondition Failed`,
    },
    {
      type: 'p',
      text: {
        en: 'The `412` says someone else changed the product after our read. The client reads again and then decides what to do.',
        gu: '`412` કહે છે કે આપણા read પછી કોઈ બીજાએ product બદલ્યો. Client ફરી વાંચે અને પછી શું કરવું તે નક્કી કરે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Start from the user: what goes wrong if this data is 5 seconds old? The answer tells you which model you need.',
        gu: 'User થી વિચારો: આ data 5 seconds જૂનો હોય તો શું બગડે? જવાબ કહેશે કે કયું model જોઈએ.',
      },
    },
  ],
  questions: [],
};

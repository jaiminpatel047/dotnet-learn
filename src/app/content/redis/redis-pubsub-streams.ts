import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-pubsub-streams',
  title: { en: 'Pub/Sub and Streams', gu: 'Pub/Sub અને Streams' },
  summary: { en: 'Send messages between programs, live or stored safely for later.', gu: 'Programs વચ્ચે message મોકલો, live અથવા પછી માટે સાચવીને.' },
  difficulty: 'Medium',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Redis can carry messages from one program to another. **Pub/Sub** (publish and subscribe) delivers a message to whoever is listening right now. A **Stream** is a log: every message is stored with an ID and can be read now or later.',
        gu: 'Redis એક program નો message બીજા program સુધી પહોંચાડી શકે છે. **Pub/Sub** (publish અને subscribe) અત્યારે જે સાંભળતા હોય તેમને message આપે છે. **Stream** એક log છે: દરેક message ID સાથે સચવાય છે અને હમણાં કે પછી વાંચી શકાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'When a customer places an order, the website should not wait for the email, the invoice and the kitchen screen. It just sends a message and moves on. Other programs pick up the message and do their part.',
        gu: 'Customer order આપે ત્યારે website એ email, invoice અને kitchen screen ની રાહ જોવી ન જોઈએ. તે ફક્ત message મોકલીને આગળ વધે છે. બીજા programs તે message લઈને પોતાનું કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Pub/Sub is like a radio: if your radio is off, you miss the song forever. A Stream is like a notice register in a school office: every notice is written down with a number, and you can read it when you arrive.',
        gu: 'Pub/Sub radio જેવું છે: radio બંધ હોય તો ગીત કાયમ માટે ગયું. Stream school office ના notice register જેવું છે: દરેક notice નંબર સાથે લખાય છે અને તમે આવો ત્યારે વાંચી શકો.',
      },
    },
    { type: 'h', text: { en: 'Pub/Sub compared with Streams', gu: 'Pub/Sub અને Streams ની સરખામણી' } },
    {
      type: 'table',
      head: [
        { en: 'Question', gu: 'પ્રશ્ન' },
        { en: 'Pub/Sub', gu: 'Pub/Sub' },
        { en: 'Stream', gu: 'Stream' },
      ],
      rows: [
        [{ en: 'Is the message stored?', gu: 'Message સચવાય છે?' }, { en: 'No', gu: 'ના' }, { en: 'Yes, until trimmed or deleted', gu: 'હા, trim કે delete થાય ત્યાં સુધી' }],
        [{ en: 'Listener was offline', gu: 'સાંભળનાર offline હતો' }, { en: 'Message is lost', gu: 'Message ગુમાય છે' }, { en: 'Reads it later', gu: 'પછી વાંચી લે છે' }],
        [{ en: 'Confirmation of work', gu: 'કામ થયાની ખાતરી' }, { en: 'None', gu: 'નથી' }, { en: '`XACK` with consumer groups', gu: 'Consumer group સાથે `XACK`' }],
        [{ en: 'Good for', gu: 'ક્યાં સારું' }, { en: 'Live chat, live notifications, cache clear signals', gu: 'Live chat, live notification, cache clear ના signal' }, { en: 'Orders, jobs, audit events', gu: 'Order, job, audit event' }],
      ],
    },
    { type: 'h', text: { en: 'How consumer groups work', gu: 'Consumer group કેવી રીતે ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: 'A **consumer group** is a team that shares one stream. Each message goes to only **one** consumer inside the group. A second group gets its own copy of every message.',
        gu: '**Consumer group** એક stream વહેંચીને વાંચતી team છે. દરેક message group ના ફક્ત **એક** consumer ને મળે છે. બીજા group ને દરેક message ની પોતાની નકલ મળે છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '`XADD` adds a message to the stream.', gu: '`XADD` stream માં message ઉમેરે છે.' },
        { en: '`XREADGROUP` gives a message to one consumer and notes it in the **pending list** (PEL).', gu: '`XREADGROUP` એક consumer ને message આપે છે અને તેને **pending list** (PEL) માં નોંધે છે.' },
        { en: 'The consumer does the work, then sends `XACK`. The message leaves the pending list.', gu: 'Consumer કામ કરીને `XACK` મોકલે છે. Message pending list માંથી નીકળે છે.' },
        { en: 'If a consumer crashes, another one can take over the pending message with `XAUTOCLAIM`.', gu: 'Consumer crash થાય તો બીજો `XAUTOCLAIM` થી pending message સંભાળી શકે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Streams give **at-least-once** delivery: the same message can be processed twice after a crash. Write your work so that doing it twice does no harm.',
        gu: 'Streams **at-least-once** delivery આપે છે: crash પછી એક જ message બે વાર process થઈ શકે. કામ એવું લખો કે બે વાર થાય તો પણ નુકસાન ન થાય.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using Pub/Sub for important data such as payments. A short network break loses the message.', gu: 'Payment જેવા મહત્વના data માટે Pub/Sub વાપરવું. થોડીવાર network તૂટે તો message ગુમાય.' },
        { en: 'Forgetting `XACK`. The pending list keeps growing.', gu: '`XACK` ભૂલી જવું. Pending list વધતી જ જાય છે.' },
        { en: 'Never trimming a stream. It uses memory until Redis is full.', gu: 'Stream ને કદી trim ન કરવું. Redis ભરાય ત્યાં સુધી memory વપરાય છે.' },
        { en: 'Acknowledging **before** the work is done. A crash then loses the job.', gu: 'કામ પૂરું થાય તે **પહેલાં** ack કરવું. પછી crash થાય તો job ગુમાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A live message with Pub/Sub', gu: 'ઉદાહરણ 1: Pub/Sub થી live message' } },
    {
      type: 'p',
      text: {
        en: 'Open two `redis-cli` windows. The first one subscribes to the channel `news`. Then the second one publishes.',
        gu: 'બે `redis-cli` window ખોલો. પહેલી `news` channel ને subscribe કરે છે. પછી બીજી publish કરે છે.',
      },
    },
    {
      type: 'code',
      code: `# window 1
SUBSCRIBE news

# window 2
PUBLISH news "School closed tomorrow"`,
      output: `# window 1
1) "subscribe"
2) "news"
3) (integer) 1
1) "message"
2) "news"
3) "School closed tomorrow"

# window 2
(integer) 1`,
    },
    {
      type: 'p',
      text: {
        en: 'The `(integer) 1` in window 2 means one subscriber received it. `PSUBSCRIBE news.*` listens to many channels by pattern.',
        gu: 'Window 2 નું `(integer) 1` એટલે એક subscriber ને મળ્યું. `PSUBSCRIBE news.*` pattern થી ઘણી channel સાંભળે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Add and read stream entries', gu: 'ઉદાહરણ 2: Stream માં ઉમેરો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Normally you write `*` and Redis creates the ID from the clock. Here we give IDs ourselves so that your replies match ours.',
        gu: 'સામાન્ય રીતે તમે `*` લખો છો અને Redis ઘડિયાળ પરથી ID બનાવે છે. અહીં આપણે ID જાતે આપીએ છીએ જેથી તમારા જવાબ આપણા જેવા જ આવે.',
      },
    },
    {
      type: 'code',
      code: `DEL orders
XADD orders 1-0 item tea
XADD orders 2-0 item coffee
XLEN orders
XRANGE orders - +`,
      output: `(integer) 0
"1-0"
"2-0"
(integer) 2
1) 1) "1-0"
   2) 1) "item"
      2) "tea"
2) 1) "2-0"
   2) 1) "item"
      2) "coffee"`,
    },
    {
      type: 'p',
      text: {
        en: '`-` means the smallest ID and `+` means the largest. Reading does not remove anything.',
        gu: '`-` એટલે સૌથી નાની ID અને `+` એટલે સૌથી મોટી. વાંચવાથી કંઈ નીકળતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Two workers share the orders', gu: 'ઉદાહરણ 3: બે worker order વહેંચે છે' } },
    {
      type: 'p',
      text: {
        en: 'We create the group `kitchen`. The `0` means "start from the first entry". The `>` means "give me a message nobody in this group has received".',
        gu: 'આપણે `kitchen` group બનાવીએ છીએ. `0` એટલે "પહેલી entry થી શરૂ કરો". `>` એટલે "આ group માં કોઈને ન મળ્યો હોય તેવો message આપો".',
      },
    },
    {
      type: 'code',
      code: `XGROUP CREATE orders kitchen 0
XREADGROUP GROUP kitchen asha COUNT 1 STREAMS orders >
XREADGROUP GROUP kitchen ravi COUNT 1 STREAMS orders >`,
      output: `OK
1) 1) "orders"
   2) 1) 1) "1-0"
         2) 1) "item"
            2) "tea"
1) 1) "orders"
   2) 1) 1) "2-0"
         2) 1) "item"
            2) "coffee"`,
    },
    {
      type: 'p',
      text: {
        en: 'Asha got the tea and Ravi got the coffee. Nobody got the same order.',
        gu: 'Asha ને tea મળી અને Ravi ને coffee. કોઈને એક જ order ન મળ્યો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Finish, check and rescue', gu: 'ઉદાહરણ 4: પૂરું કરો, તપાસો અને બચાવો' } },
    {
      type: 'p',
      text: {
        en: 'Asha finishes her order. Ravi crashes. We look at the pending list and let Asha take over. Here the minimum idle time is `0` so you can try it at once; in a real app use something like `60000` (one minute).',
        gu: 'Asha પોતાનો order પૂરો કરે છે. Ravi crash થાય છે. આપણે pending list જોઈએ છીએ અને Asha ને સંભાળવા દઈએ છીએ. અહીં minimum idle time `0` છે જેથી તરત અજમાવી શકો; સાચી app માં `60000` (એક minute) જેવું રાખો.',
      },
    },
    {
      type: 'code',
      code: `XACK orders kitchen 1-0
XPENDING orders kitchen
XAUTOCLAIM orders kitchen asha 0 0
XACK orders kitchen 2-0
XTRIM orders MAXLEN 1`,
      output: `(integer) 1
1) (integer) 1
2) "2-0"
3) "2-0"
4) 1) 1) "ravi"
      2) "1"
1) "0-0"
2) 1) 1) "2-0"
      2) 1) "item"
         2) "coffee"
3) (empty array)
(integer) 1
(integer) 1`,
    },
    {
      type: 'list',
      items: [
        { en: '`XPENDING` says: 1 message is waiting, and it belongs to `ravi`.', gu: '`XPENDING` કહે છે: 1 message બાકી છે અને તે `ravi` પાસે છે.' },
        { en: '`XTRIM` removed the older entry and kept 1. Redis 8.2+ also has `XACKDEL` to acknowledge and delete in one step.', gu: '`XTRIM` એ જૂની entry કાઢી અને 1 રાખી. Redis 8.2+ માં ack અને delete એક જ પગલે કરવા `XACKDEL` પણ છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: An order worker in .NET', gu: 'ઉદાહરણ 5: .NET માં order worker' } },
    {
      type: 'p',
      text: {
        en: 'A realistic worker using the `StackExchange.Redis` package. It first retries its own unfinished messages, then reads new ones. This library does not block while waiting, so we pause when there is nothing to do.',
        gu: '`StackExchange.Redis` package વાળો વાસ્તવિક worker. તે પહેલાં પોતાના અધૂરા message ફરી લે છે, પછી નવા વાંચે છે. આ library રાહ જોતી વખતે block કરતી નથી, એટલે કામ ન હોય ત્યારે આપણે થોભીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using StackExchange.Redis;

var redis = await ConnectionMultiplexer.ConnectAsync("localhost:6379");
var db = redis.GetDatabase();

try
{
    await db.StreamCreateConsumerGroupAsync("orders", "billing", "0-0", createStream: true);
}
catch (RedisServerException ex) when (ex.Message.StartsWith("BUSYGROUP"))
{
}

var position = (RedisValue)"0";

while (true)
{
    var entries = await db.StreamReadGroupAsync("orders", "billing", "worker-1", position, count: 10);

    if (entries.Length == 0)
    {
        position = ">";
        await Task.Delay(500);
        continue;
    }

    foreach (var entry in entries)
    {
        Console.WriteLine($"Bill for {entry["item"]} ({entry.Id})");
        await db.StreamAcknowledgeAsync("orders", "billing", entry.Id);
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: '`BUSYGROUP` only means the group already exists, so we ignore it.', gu: '`BUSYGROUP` નો અર્થ ફક્ત એટલો કે group પહેલેથી છે, એટલે અવગણીએ છીએ.' },
        { en: 'Position `0` returns this consumer\'s pending messages. When none are left we switch to `>`.', gu: 'Position `0` આ consumer ના pending message આપે છે. કંઈ બાકી ન રહે એટલે `>` પર જઈએ છીએ.' },
        { en: 'In a real app, run this inside a `BackgroundService` and stop it with a `CancellationToken`.', gu: 'સાચી app માં તેને `BackgroundService` માં ચલાવો અને `CancellationToken` થી બંધ કરો.' },
      ],
    },
  ],
  questions: [],
};

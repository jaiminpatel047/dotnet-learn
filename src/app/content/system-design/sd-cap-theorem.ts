import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-cap-theorem',
  title: { en: 'CAP Theorem', gu: 'CAP Theorem' },
  summary: { en: 'When the network between servers breaks, a distributed system must choose between correct data and always answering.', gu: 'Servers વચ્ચેનું network તૂટે ત્યારે distributed system એ સાચો data કે હંમેશાં જવાબ, એ બેમાંથી પસંદ કરવું પડે.' },
  difficulty: 'Medium',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'The **CAP theorem** is about a system that keeps the same data on several machines. It names three wishes: **Consistency**, **Availability** and **Partition tolerance**.',
        gu: '**CAP theorem** એવી system વિશે છે જે એક જ data ઘણાં machines પર રાખે છે. તેમાં ત્રણ ઇચ્છાઓ છે: **Consistency**, **Availability** અને **Partition tolerance**.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Letter', gu: 'અક્ષર' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'C: Consistency', gu: 'C: Consistency' }, { en: 'Every read sees the latest write.', gu: 'દરેક read ને છેલ્લો write દેખાય.' }],
        [{ en: 'A: Availability', gu: 'A: Availability' }, { en: 'Every working node gives an answer, not an error.', gu: 'દરેક ચાલુ node જવાબ આપે, error નહીં.' }],
        [{ en: 'P: Partition tolerance', gu: 'P: Partition tolerance' }, { en: 'The system keeps working when nodes cannot talk to each other.', gu: 'Nodes એકબીજા સાથે વાત ન કરી શકે તો પણ system કામ કરે.' }],
      ],
    },
    { type: 'h', text: { en: 'Why it matters', gu: 'તે કેમ મહત્વનું છે' } },
    {
      type: 'p',
      text: {
        en: 'Networks do break, so you cannot simply refuse to have partitions. The real question is: **during a partition**, do you prefer **C** (refuse some requests) or **A** (answer, maybe with old data)? When the network is healthy you can have both.',
        gu: 'Network તો તૂટે જ છે, એટલે partition નથી થવા દેવું એમ કહી શકાતું નથી. ખરો પ્રશ્ન: **partition વખતે** તમે **C** (અમુક requests નકારો) પસંદ કરશો કે **A** (જવાબ આપો, ભલે data જૂનો હોય)? Network બરાબર હોય ત્યારે બંને મળી શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Two branches of a shop share a stock register over the phone. The phone line goes dead. A careful branch stops selling until the line returns (CP). An eager branch keeps selling and corrects the register later (AP).',
        gu: 'દુકાનની બે શાખાઓ phone પર stock નો હિસાબ મેળવે છે. Phone બંધ પડ્યો. સાવધ શાખા line પાછી આવે ત્યાં સુધી વેચાણ રોકે છે (CP). ઉત્સાહી શાખા વેચતી રહે છે અને હિસાબ પછી સુધારે છે (AP).',
      },
    },
    { type: 'h', text: { en: 'Which to choose', gu: 'કયું પસંદ કરવું' } },
    {
      type: 'list',
      items: [
        { en: '**CP** when a wrong answer is costly: bank transfers, seat booking, unique usernames.', gu: '**CP** જ્યારે ખોટો જવાબ મોંઘો પડે: bank transfer, seat booking, unique username.' },
        { en: '**AP** when no answer is worse than a slightly old one: like counts, product views, a news feed.', gu: '**AP** જ્યારે થોડા જૂના જવાબ કરતાં જવાબ ન મળવો વધુ ખરાબ હોય: like count, product views, news feed.' },
        { en: 'One application can make different choices for different features.', gu: 'એક application અલગ features માટે અલગ પસંદગી કરી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Saying "pick any two of three". In a distributed system you must handle partitions, so the choice is between C and A during one.', gu: '"ત્રણમાંથી કોઈ બે લો" એમ કહેવું. Distributed system માં partition સંભાળવું જ પડે, એટલે પસંદગી તે વખતે C અને A વચ્ચે છે.' },
        { en: 'Thinking the C in CAP is the same as the C in ACID. ACID consistency means database rules are never broken.', gu: 'CAP નો C અને ACID નો C સરખો માનવો. ACID consistency એટલે database ના નિયમો કદી ન તૂટે.' },
        { en: 'Forgetting that even without a partition, stronger consistency usually costs more **latency**.', gu: 'ભૂલી જવું કે partition ન હોય તો પણ વધુ કડક consistency સામાન્ય રીતે વધુ **latency** લે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A partition', gu: 'ઉદાહરણ 1: Partition' } },
    {
      type: 'p',
      text: {
        en: 'Both nodes are alive, but the link between them is broken.',
        gu: 'બંને nodes ચાલુ છે, પણ તેમની વચ્ચેનું જોડાણ તૂટ્યું છે.',
      },
    },
    {
      type: 'code',
      code: `  User A                                   User B
    |                                        |
 [ Node 1 ]  ------------- X -------------  [ Node 2 ]
  stock = 1       network is broken          stock = 1

  A buys the last item on Node 1. What should Node 2 tell B?
    CP answer: "Sorry, try again later."
    AP answer: "Yes, 1 in stock." (it may be wrong)`,
    },
    { type: 'h', text: { en: 'Example 2: CP and AP in code', gu: 'ઉદાહરણ 2: Code માં CP અને AP' } },
    {
      type: 'p',
      text: {
        en: 'The same node behaves differently based on one setting.',
        gu: 'એક setting પ્રમાણે એ જ node અલગ રીતે વર્તે છે.',
      },
    },
    {
      type: 'code',
      code: `int localStock = 1;
bool linkUp = false;

string Read(string mode)
{
    if (!linkUp && mode == "CP")
    {
        return "503 cannot confirm stock";
    }

    return linkUp ? $"200 stock={localStock}" : $"200 stock={localStock} (may be old)";
}

Console.WriteLine($"CP: {Read("CP")}");
Console.WriteLine($"AP: {Read("AP")}");
linkUp = true;
Console.WriteLine($"CP after repair: {Read("CP")}");`,
      output: `CP: 503 cannot confirm stock
AP: 200 stock=1 (may be old)
CP after repair: 200 stock=1`,
    },
    { type: 'h', text: { en: 'Example 3: Majority voting', gu: 'ઉદાહરણ 3: બહુમતી' } },
    {
      type: 'p',
      text: {
        en: 'Many CP systems accept a write only when more than half of the nodes agree. Then only one side of a split can write.',
        gu: 'ઘણી CP systems અડધાથી વધુ nodes સંમત થાય તો જ write સ્વીકારે છે. એટલે ભાગલા પડે ત્યારે ફક્ત એક બાજુ લખી શકે.',
      },
    },
    {
      type: 'code',
      code: `int totalNodes = 5;
int majority = totalNodes / 2 + 1;

foreach (var (side, reachable) in new[] { ("Left", 3), ("Right", 2) })
{
    var result = reachable >= majority ? "accepts writes" : "rejects writes";
    Console.WriteLine($"{side} side has {reachable} of {totalNodes}: {result}");
}`,
      output: `Left side has 3 of 5: accepts writes
Right side has 2 of 5: rejects writes`,
    },
    { type: 'h', text: { en: 'Example 4: Healing after an AP choice', gu: 'ઉદાહરણ 4: AP પસંદગી પછી મેળ કરવો' } },
    {
      type: 'p',
      text: {
        en: 'If both sides accepted writes, they must be merged. Here two carts are combined, so no item is lost.',
        gu: 'બંને બાજુએ writes સ્વીકાર્યા હોય તો તેમને ભેગા કરવા પડે. અહીં બે carts ભેગાં થાય છે, એટલે કોઈ item ગુમ થતી નથી.',
      },
    },
    {
      type: 'code',
      code: `var cartOnNode1 = new[] { "pen", "book" };
var cartOnNode2 = new[] { "book", "bag" };

var merged = cartOnNode1.Union(cartOnNode2).Order();

Console.WriteLine(string.Join(", ", merged));`,
      output: `bag, book, pen`,
    },
    {
      type: 'p',
      text: {
        en: 'This simple merge has a weakness: an item removed on one side can come back. Real merge rules must handle deletes too.',
        gu: 'આ સરળ merge ની એક નબળાઈ છે: એક બાજુ કાઢેલી item પાછી આવી શકે. ખરા merge નિયમોએ delete પણ સંભાળવું પડે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Choosing per feature', gu: 'ઉદાહરણ 5: દરેક feature માટે પસંદગી' } },
    {
      type: 'p',
      text: {
        en: 'This is a design note for an online shop, written as a small config.',
        gu: 'આ online દુકાન માટેની design નોંધ છે, નાના config રૂપે લખેલી.',
      },
    },
    {
      type: 'code',
      code: `{
  "features": {
    "payment":        { "prefer": "consistency",  "onPartition": "reject and retry later" },
    "orderPlacement": { "prefer": "consistency",  "onPartition": "reject and retry later" },
    "productSearch":  { "prefer": "availability", "onPartition": "show last known results" },
    "likeCount":      { "prefer": "availability", "onPartition": "count locally, merge later" }
  }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'Do not label a whole product as CP or AP from its name. Many databases let you tune this with settings.',
        gu: 'ફક્ત નામ પરથી આખા product ને CP કે AP ન ગણો. ઘણા databases માં settings થી આ બદલી શકાય છે.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-fault-tolerance',
  title: { en: 'Fault Tolerance', gu: 'Fault Tolerance' },
  summary: { en: 'Design the system so that it keeps doing its main job correctly even while some part is broken.', gu: 'System એવી design કરો કે કોઈ ભાગ બગડ્યો હોય ત્યારે પણ તે પોતાનું મુખ્ય કામ સાચી રીતે કરતી રહે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Fault tolerance** is the ability to keep working correctly when something inside has failed. A **fault** is the broken thing, such as a dead disk. A **failure** is when the user notices. The goal is to stop faults from becoming failures.',
        gu: '**Fault tolerance** એટલે અંદર કંઈક બગડ્યું હોય ત્યારે પણ સાચી રીતે કામ ચાલુ રાખવાની ક્ષમતા. **Fault** એટલે બગડેલી વસ્તુ, જેમ કે ખરાબ disk. **Failure** એટલે જ્યારે user ને ખબર પડે. ધ્યેય છે fault ને failure બનતાં અટકાવવું.',
      },
    },
    { type: 'h', text: { en: 'Fault tolerance and high availability', gu: 'Fault tolerance અને high availability' } },
    {
      type: 'table',
      head: [
        { en: 'Idea', gu: 'વિચાર' },
        { en: 'Main question', gu: 'મુખ્ય પ્રશ્ન' },
      ],
      rows: [
        [{ en: 'High availability', gu: 'High availability' }, { en: 'Is the system up? A short break during a switch may be fine.', gu: 'System ચાલુ છે? Switch વખતે ટૂંકો વિરામ ચાલી શકે.' }],
        [{ en: 'Fault tolerance', gu: 'Fault tolerance' }, { en: 'Does the work stay correct, with nothing lost?', gu: 'કંઈ ગુમાવ્યા વગર કામ સાચું રહે છે?' }],
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'When the card machine at a shop fails, a good shopkeeper takes cash or notes the amount. The shop does not close. One feature is weaker, but the main job continues.',
        gu: 'દુકાનનું card machine બગડે ત્યારે સારો દુકાનદાર રોકડ લે છે અથવા રકમ નોંધી રાખે છે. દુકાન બંધ થતી નથી. એક સુવિધા નબળી પડે છે, પણ મુખ્ય કામ ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Main tools', gu: 'મુખ્ય સાધનો' } },
    {
      type: 'list',
      items: [
        { en: '**Redundancy**: more than one copy of a part or of the data.', gu: '**Redundancy**: કોઈ ભાગ કે data ની એકથી વધુ copy.' },
        { en: '**Graceful degradation**: turn off the nice extras and keep the core.', gu: '**Graceful degradation**: વધારાની સગવડો બંધ કરો અને મુખ્ય કામ ચાલુ રાખો.' },
        { en: '**Isolation**: a problem in one part must not eat the resources of others.', gu: '**Isolation**: એક ભાગની સમસ્યા બીજાના resources ન ખાઈ જવી જોઈએ.' },
        { en: '**Durable work**: write the task down before doing it, so a crash does not lose it.', gu: '**Durable work**: કામ કરતાં પહેલાં તેને નોંધી લો, જેથી crash થાય તો પણ ખોવાય નહીં.' },
        { en: 'Retry, timeout and circuit breaker are also tools here. The Microservices course covers them in detail.', gu: 'Retry, timeout અને circuit breaker પણ અહીંના સાધનો છે. Microservices course માં તેની વિગત છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Treating every dependency as required, so a broken recommendation box stops checkout.', gu: 'દરેક dependency ને ફરજિયાત ગણવી, જેથી બગડેલું recommendation box checkout અટકાવે.' },
        { en: 'A fallback that hides the error completely, so nobody repairs the fault.', gu: 'Error ને પૂરેપૂરી છુપાવતું fallback, જેથી કોઈ fault સુધારે જ નહીં.' },
        { en: 'Guessing a value where a wrong answer is dangerous, such as a bank balance.', gu: 'ખોટો જવાબ જોખમી હોય ત્યાં, જેમ કે bank balance, અંદાજે value આપવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Sort features by importance', gu: 'ઉદાહરણ 1: Features ને મહત્વ મુજબ વહેંચો' } },
    {
      type: 'p',
      text: {
        en: 'Before writing code, decide for each feature what the user sees when it breaks.',
        gu: 'Code લખતાં પહેલાં દરેક feature માટે નક્કી કરો કે તે બગડે ત્યારે user ને શું દેખાશે.',
      },
    },
    {
      type: 'code',
      code: `Feature            Must work?   When it is broken
-----------------  -----------  --------------------------------
Pay for order      yes          show clear error, keep the cart
Show price         yes          no guess, block the order
Reviews            no           hide the section
Recommendations    no           show a fixed "popular" list
Confirmation mail  later        queue it and send after repair`,
    },
    { type: 'h', text: { en: 'Example 2: A fallback for an extra feature', gu: 'ઉદાહરણ 2: વધારાના feature માટે fallback' } },
    {
      type: 'p',
      text: {
        en: 'The page still loads when recommendations fail. The problem is also logged, so someone can fix it.',
        gu: 'Recommendations નિષ્ફળ જાય તો પણ page ખૂલે છે. સમસ્યા log પણ થાય છે, જેથી કોઈ તેને સુધારી શકે.',
      },
    },
    {
      type: 'code',
      code: `var page1 = await BuildPage(() => Task.FromResult("Because you bought a pen: notebook"));
var page2 = await BuildPage(() => throw new TimeoutException("recommendation service is slow"));

Console.WriteLine(page1);
Console.WriteLine(page2);

async Task<string> BuildPage(Func<Task<string>> recommend)
{
    string extra;
    try
    {
        extra = await recommend();
    }
    catch (TimeoutException ex)
    {
        Console.WriteLine($"warning: {ex.Message}");
        extra = "Popular today: bag, bottle";
    }

    return $"Product: Pen, price 10 | {extra}";
}`,
      output: `warning: recommendation service is slow
Product: Pen, price 10 | Because you bought a pen: notebook
Product: Pen, price 10 | Popular today: bag, bottle`,
    },
    { type: 'h', text: { en: 'Example 3: Set a bad message aside', gu: 'ઉદાહરણ 3: ખરાબ message ને બાજુ પર મૂકો' } },
    {
      type: 'p',
      text: {
        en: 'One broken message must not block the queue forever. After 3 tries it moves to a **dead letter queue**, where a person can look at it.',
        gu: 'એક ખરાબ message એ queue ને હંમેશ માટે રોકવી ન જોઈએ. 3 પ્રયાસ પછી તે **dead letter queue** માં જાય છે, જ્યાં કોઈ વ્યક્તિ તેને તપાસી શકે.',
      },
    },
    {
      type: 'code',
      code: `var queue = new Queue<(string Body, int Tries)>();
var deadLetters = new List<string>();

queue.Enqueue(("100", 0));
queue.Enqueue(("abc", 0));
queue.Enqueue(("250", 0));

while (queue.Count > 0)
{
    var (body, tries) = queue.Dequeue();

    if (int.TryParse(body, out var amount))
    {
        Console.WriteLine($"billed {amount}");
    }
    else if (tries + 1 < 3)
    {
        queue.Enqueue((body, tries + 1));
    }
    else
    {
        deadLetters.Add(body);
        Console.WriteLine($"gave up on '{body}' after {tries + 1} tries");
    }
}

Console.WriteLine($"dead letters: {deadLetters.Count}");`,
      output: `billed 100
billed 250
gave up on 'abc' after 3 tries
dead letters: 1`,
    },
    { type: 'h', text: { en: 'Example 4: Refuse extra load early', gu: 'ઉદાહરણ 4: વધારાનો load વહેલો નકારો' } },
    {
      type: 'p',
      text: {
        en: 'An overloaded server that accepts everything becomes slow for everyone. **Load shedding** drops low priority work first and keeps room for orders. The limits are examples.',
        gu: 'બધું સ્વીકારતો overload થયેલો server બધા માટે ધીમો બને છે. **Load shedding** ઓછી priority નું કામ પહેલાં છોડે છે અને orders માટે જગ્યા રાખે છે. Limits ફક્ત ઉદાહરણ માટે છે.',
      },
    },
    {
      type: 'code',
      code: `int[] loads = { 40, 85, 100 };
string[] requests = { "checkout", "search", "report" };

foreach (var load in loads)
{
    var accepted = requests.Where(r => load < Limit(r));
    Console.WriteLine($"load {load}%: {string.Join(", ", accepted.DefaultIfEmpty("nothing"))}");
}

int Limit(string request) => request switch
{
    "checkout" => 95,
    "search" => 90,
    _ => 70
};`,
      output: `load 40%: checkout, search, report
load 85%: checkout, search
load 100%: nothing`,
    },
    {
      type: 'p',
      text: {
        en: 'In a real API a refused request gets `503` or `429`, often with a `Retry-After` header.',
        gu: 'સાચી API માં નકારેલી request ને `503` કે `429` મળે છે, ઘણી વાર `Retry-After` header સાથે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Survive a crash in the middle', gu: 'ઉદાહરણ 5: વચ્ચે crash થાય તો પણ ટકો' } },
    {
      type: 'p',
      text: {
        en: 'The worker records each finished step. After a crash it starts again and skips what is already done. A real system stores this record in a database, and each step must be safe to repeat, because a crash can happen between the step and its record.',
        gu: 'Worker દરેક પૂરા થયેલા step ની નોંધ રાખે છે. Crash પછી તે ફરી શરૂ થાય છે અને થઈ ગયેલું કામ છોડી દે છે. સાચી system આ નોંધ database માં રાખે છે, અને દરેક step ફરી ચલાવવો સલામત હોવો જોઈએ, કારણ કે step અને તેની નોંધ વચ્ચે પણ crash થઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `var done = new HashSet<string>();
string[] steps = { "reserve stock", "charge payment", "send mail" };

try
{
    Run(crashAt: "send mail");
}
catch (InvalidOperationException ex)
{
    Console.WriteLine($"crash: {ex.Message}");
}

Console.WriteLine("restarting");
Run(crashAt: null);

void Run(string? crashAt)
{
    foreach (var step in steps)
    {
        if (done.Contains(step))
        {
            Console.WriteLine($"skip {step}");
            continue;
        }

        if (step == crashAt)
        {
            throw new InvalidOperationException($"power lost before {step}");
        }

        Console.WriteLine($"do {step}");
        done.Add(step);
    }
}`,
      output: `do reserve stock
do charge payment
crash: power lost before send mail
restarting
skip reserve stock
skip charge payment
do send mail`,
    },
    {
      type: 'tip',
      text: {
        en: 'Break things on purpose in a test environment: stop a service or add delay. A fallback that has never run is only a hope.',
        gu: 'Test environment માં જાણી જોઈને વસ્તુઓ બગાડો: service બંધ કરો કે delay ઉમેરો. કદી ન ચાલેલું fallback ફક્ત આશા છે.',
      },
    },
  ],
  questions: [],
};

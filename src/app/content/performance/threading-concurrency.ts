import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'threading-concurrency',
  title: { en: 'Threading and concurrency', gu: 'Threading અને concurrency' },
  summary: {
    en: 'Do many things at once without mixing up your data.',
    gu: 'Data ગૂંચવ્યા વગર એકસાથે ઘણા કામ કરો.',
  },
  difficulty: 'Hard',
  minutes: 20,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'A **thread** is a worker inside your program. One cook can make one dish at a time. Four cooks can make four dishes together. But if all four grab the same salt box at once, there is trouble.',
        gu: '**Thread** એટલે તમારા program ની અંદરનો એક કામદાર. એક રસોઈયો એક સમયે એક વાનગી બનાવે. ચાર રસોઈયા સાથે ચાર વાનગી બનાવી શકે. પણ ચારેય એક જ મીઠાનો ડબ્બો એકસાથે ખેંચે તો ગરબડ થાય.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [
          { en: 'Concurrency', gu: 'Concurrency' },
          { en: 'Many jobs are in progress together.', gu: 'ઘણા કામ એકસાથે ચાલુ હાલતમાં હોય.' },
        ],
        [
          { en: 'Parallelism', gu: 'Parallelism' },
          { en: 'Many jobs run at the very same moment on many CPU cores.', gu: 'ઘણા CPU core પર બરાબર એક જ ક્ષણે ઘણા કામ ચાલે.' },
        ],
        [
          { en: 'async / await', gu: 'async / await' },
          { en: 'Waiting without blocking a thread.', gu: 'Thread ને રોક્યા વગર રાહ જોવી.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'A web server must serve many users at once. A program with heavy calculation can finish sooner by using all CPU cores. And an app should stay responsive while it downloads something.',
        gu: 'Web server ને એકસાથે ઘણા user ને સેવા આપવી પડે. ભારે ગણતરીવાળો program બધા CPU core વાપરીને વહેલો પૂરો થઈ શકે. અને app કંઈ download કરતી હોય ત્યારે પણ જવાબ આપતી રહેવી જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Which tool to use', gu: 'કયું સાધન વાપરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Situation', gu: 'સ્થિતિ' },
        { en: 'Tool', gu: 'સાધન' },
      ],
      rows: [
        [
          { en: 'Waiting for a database, file or web call', gu: 'Database, file કે web call ની રાહ' },
          { en: '`async` / `await`', gu: '`async` / `await`' },
        ],
        [
          { en: 'One heavy calculation in the background', gu: 'પાછળ એક ભારે ગણતરી' },
          { en: '`Task.Run`', gu: '`Task.Run`' },
        ],
        [
          { en: 'The same calculation on many items', gu: 'ઘણી item પર એક જ ગણતરી' },
          { en: '`Parallel.For` or `Parallel.ForEachAsync`', gu: '`Parallel.For` કે `Parallel.ForEachAsync`' },
        ],
        [
          { en: 'Protect a shared value', gu: 'Shared value સાચવવી' },
          { en: '`lock`, `Interlocked`, concurrent collections', gu: '`lock`, `Interlocked`, concurrent collection' },
        ],
        [
          { en: 'Allow only a few at a time, with `await`', gu: '`await` સાથે થોડાને જ પ્રવેશ' },
          { en: '`SemaphoreSlim`', gu: '`SemaphoreSlim`' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Race condition and lock', gu: 'Race condition અને lock' } },
    {
      type: 'p',
      text: {
        en: 'A **race condition** happens when two threads change the same value at the same time and one change is lost. `total++` looks like one step but is three: read the value, add one, write it back. A `lock` is like a bathroom door lock: only one person goes in at a time.',
        gu: 'બે thread એક જ value એકસાથે બદલે અને એક ફેરફાર ખોવાઈ જાય તેને **race condition** કહે છે. `total++` એક પગલું લાગે છે પણ ત્રણ છે: value વાંચો, એક ઉમેરો, પાછી લખો. `lock` બાથરૂમના દરવાજાની કડી જેવું છે: એક સમયે એક જ જણ અંદર જાય.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'This code is **wrong**. It often prints less than 1000000, and a different number each run.',
        gu: 'આ કોડ **ખોટો** છે. તે ઘણી વાર 1000000 થી ઓછું છાપે છે, અને દર વખતે અલગ number.',
      },
    },
    {
      type: 'code',
      code: `int total = 0;
Parallel.For(0, 1_000_000, i => total++);
Console.WriteLine(total);`,
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Sharing a `List` or `Dictionary` between threads without protection.', gu: 'રક્ષણ વગર `List` કે `Dictionary` ઘણા thread માં વાપરવી.' },
        { en: 'Locking on `this` or on a string. Use a private `Lock` object.', gu: '`this` કે string પર lock કરવું. Private `Lock` object વાપરો.' },
        { en: 'Doing slow work inside a `lock`, so everyone else waits.', gu: '`lock` ની અંદર ધીમું કામ કરવું, જેથી બધા રાહ જુએ.' },
        { en: 'Expecting parallel jobs to finish in a fixed order.', gu: 'Parallel કામ નક્કી ક્રમમાં પૂરા થશે એમ માનવું.' },
        { en: 'Using `.Result` or `.Wait()`. They block the thread and can cause a **deadlock**.', gu: '`.Result` કે `.Wait()` વાપરવું. તે thread રોકે છે અને **deadlock** કરી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Start a thread and wait for it', gu: 'ઉદાહરણ 1: Thread શરૂ કરો અને રાહ જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'We hire one helper. `Start` begins the work and `Join` waits until the helper is done.',
        gu: 'આપણે એક સહાયક રાખીએ છીએ. `Start` કામ શરૂ કરે છે અને `Join` સહાયક પૂરું કરે ત્યાં સુધી રાહ જુએ છે.',
      },
    },
    {
      type: 'code',
      code: `var helper = new Thread(() =>
{
    Console.WriteLine("Helper: washing dishes");
});

helper.Start();
helper.Join();

Console.WriteLine("Main: dishes are done");`,
      output: `Helper: washing dishes
Main: dishes are done`,
    },
    {
      type: 'p',
      text: {
        en: 'Creating a thread by hand is costly. In daily work we use `Task`, which borrows a ready thread from the **thread pool**.',
        gu: 'હાથે thread બનાવવો મોંઘો છે. રોજના કામમાં આપણે `Task` વાપરીએ છીએ, જે **thread pool** માંથી તૈયાર thread ઉછીનો લે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Run several tasks together', gu: 'ઉદાહરણ 2: ઘણા task સાથે ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'Three sums run together. `Task.WhenAll` waits for all and gives the results in the same order as the tasks, whichever finishes first.',
        gu: 'ત્રણ સરવાળા સાથે ચાલે છે. `Task.WhenAll` બધાની રાહ જુએ છે અને કોઈ પણ પહેલું પૂરું થાય, પરિણામ task ના ક્રમમાં જ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `int SumUpTo(int limit)
{
    return Enumerable.Range(1, limit).Sum();
}

Task<int> first = Task.Run(() => SumUpTo(10));
Task<int> second = Task.Run(() => SumUpTo(100));
Task<int> third = Task.Run(() => SumUpTo(1000));

int[] results = await Task.WhenAll(first, second, third);

Console.WriteLine(string.Join(", ", results));`,
      output: '55, 5050, 500500',
    },
    { type: 'h', text: { en: 'Example 3: Fix a race with lock', gu: 'ઉદાહરણ 3: lock થી race સુધારો' } },
    {
      type: 'p',
      text: {
        en: 'A thousand additions run on many threads. The `lock` lets one thread at a time change `total`, so nothing is lost.',
        gu: 'હજાર સરવાળા ઘણા thread પર ચાલે છે. `lock` એક સમયે એક જ thread ને `total` બદલવા દે છે, એટલે કશું ખોવાતું નથી.',
      },
    },
    {
      type: 'code',
      code: `int total = 0;
var gate = new Lock();

Parallel.For(0, 1000, i =>
{
    lock (gate)
    {
        total++;
    }
});

Console.WriteLine(total);`,
      output: '1000',
    },
    { type: 'h', text: { en: 'Example 4: Interlocked and ConcurrentDictionary', gu: 'ઉદાહરણ 4: Interlocked અને ConcurrentDictionary' } },
    {
      type: 'p',
      text: {
        en: 'For simple counting, `Interlocked` is faster than `lock`. For a dictionary used by many threads, use `ConcurrentDictionary`. Here a class votes for fruit.',
        gu: 'સાદી ગણતરી માટે `lock` કરતાં `Interlocked` ઝડપી છે. ઘણા thread વાપરે તેવી dictionary માટે `ConcurrentDictionary` વાપરો. અહીં વર્ગ ફળ માટે મત આપે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Collections.Concurrent;

int voters = 0;
var votes = new ConcurrentDictionary<string, int>();

Parallel.For(0, 100, i =>
{
    string fruit = i % 4 == 0 ? "Banana" : "Mango";

    Interlocked.Increment(ref voters);
    votes.AddOrUpdate(fruit, 1, (key, old) => old + 1);
});

Console.WriteLine($"Voters: {voters}");
Console.WriteLine($"Mango: {votes["Mango"]}");
Console.WriteLine($"Banana: {votes["Banana"]}");`,
      output: `Voters: 100
Mango: 75
Banana: 25`,
    },
    { type: 'h', text: { en: 'Example 5: Limit how many run together', gu: 'ઉદાહરણ 5: એકસાથે કેટલા ચાલે તે નક્કી કરો' } },
    {
      type: 'p',
      text: {
        en: 'We download five reports, but the server allows only 2 at once. You cannot use `await` inside a `lock`, so we use `SemaphoreSlim`. It is like a parking lot with only 2 places: the third car waits.',
        gu: 'આપણે પાંચ report download કરીએ છીએ, પણ server એકસાથે ફક્ત 2 ને મંજૂરી આપે છે. `lock` ની અંદર `await` વાપરી શકાય નહીં, એટલે `SemaphoreSlim` વાપરીએ છીએ. તે ફક્ત 2 જગ્યાવાળા parking જેવું છે: ત્રીજી ગાડી રાહ જુએ.',
      },
    },
    {
      type: 'code',
      code: `var slots = new SemaphoreSlim(2);
var gate = new Lock();
int running = 0;
int highest = 0;

async Task<string> DownloadAsync(int number)
{
    await slots.WaitAsync();
    try
    {
        lock (gate)
        {
            running++;
            highest = Math.Max(highest, running);
        }

        await Task.Delay(100);
        return $"Report {number}";
    }
    finally
    {
        lock (gate)
        {
            running--;
        }

        slots.Release();
    }
}

string[] reports = await Task.WhenAll(Enumerable.Range(1, 5).Select(DownloadAsync));

Console.WriteLine(string.Join(", ", reports));
Console.WriteLine($"Most at one time: {highest}");`,
      output: `Report 1, Report 2, Report 3, Report 4, Report 5
Most at one time: 2`,
    },
    {
      type: 'list',
      items: [
        { en: '`WaitAsync` takes a place, and waits if none is free.', gu: '`WaitAsync` જગ્યા લે છે, ખાલી ન હોય તો રાહ જુએ છે.' },
        { en: '`Release` is in `finally`, so a failed download still frees its place.', gu: '`Release` `finally` માં છે, એટલે download fail થાય તો પણ જગ્યા ખાલી થાય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The safest shared data is data that never changes. Share less, and you need fewer locks.',
        gu: 'સૌથી સુરક્ષિત shared data એ છે જે કદી બદલાતો નથી. જેટલું ઓછું share કરો, એટલા ઓછા lock જોઈએ.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is a deadlock?', gu: 'Deadlock શું છે?' },
      a: {
        en: 'Two threads each hold one lock and wait for the lock held by the other, so neither can move. Taking locks in the same order everywhere prevents it.',
        gu: 'બે thread એક-એક lock પકડીને બીજાના lock ની રાહ જુએ, એટલે કોઈ આગળ વધી શકતું નથી. બધે એક જ ક્રમમાં lock લેવાથી તે અટકે છે.',
      },
    },
    {
      q: { en: 'What is the difference between `Thread` and `Task`?', gu: '`Thread` અને `Task` માં શું ફરક છે?' },
      a: {
        en: 'A `Thread` is a real operating system worker and is costly to create. A `Task` is a unit of work that usually runs on the thread pool, can return a result and works with `await`.',
        gu: '`Thread` operating system નો સાચો worker છે અને બનાવવો મોંઘો છે. `Task` કામનો એક એકમ છે, જે સામાન્ય રીતે thread pool પર ચાલે, result પાછું આપી શકે અને `await` સાથે ચાલે.',
      },
    },
  ],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'performance-diagnostics',
  title: { en: 'Performance and Diagnostics', gu: 'Performance અને Diagnostics' },
  summary: {
    en: 'Find out why an app is slow or eats memory: measure first, then fix.',
    gu: 'App ધીમી કેમ છે કે memory કેમ ખાય છે તે શોધો: પહેલાં માપો, પછી સુધારો.',
  },
  difficulty: 'Hard',
  minutes: 35,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Performance work** is measuring where time and memory really go, changing one thing, and measuring again. **Diagnostics** are the tools that let you look inside a running application.',
        gu: '**Performance નું કામ** એટલે સમય અને memory ખરેખર ક્યાં જાય છે તે માપવું, એક વસ્તુ બદલવી અને ફરી માપવું. **Diagnostics** એવા tools છે જે ચાલતી application ની અંદર જોવા દે છે.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: '"It is slow in production" is a normal ticket. Guessing wastes days and often makes the code harder without making it faster.',
        gu: '"Production માં ધીમું છે" એ સામાન્ય ticket છે. અનુમાન કરવામાં દિવસો બગડે છે અને ઘણી વાર code અઘરો થાય છે પણ ઝડપી નથી થતો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A doctor does not give medicine first. They check temperature and pulse (counters), order a scan if needed (trace or dump), treat one problem, and check again.',
        gu: 'Doctor પહેલાં દવા નથી આપતા. તાપમાન અને નાડી તપાસે છે (counters), જરૂર પડે તો scan કરાવે છે (trace કે dump), એક તકલીફની સારવાર કરે છે અને ફરી તપાસે છે.',
      },
    },
    { type: 'h', text: { en: 'Stack, heap and GC generations in practice', gu: 'વ્યવહારમાં stack, heap અને GC generations' } },
    {
      type: 'table',
      head: [
        { en: 'Area', gu: 'વિસ્તાર' },
        { en: 'What lives there', gu: 'ત્યાં શું રહે' },
        { en: 'Cost', gu: 'ખર્ચ' },
      ],
      rows: [
        [{ en: 'Stack', gu: 'Stack' }, { en: 'Local variables of a method call.', gu: 'Method call ના local variables.' }, { en: 'Freed when the method returns. No GC work.', gu: 'Method પૂરી થતાં ખાલી. GC ને કામ નથી.' }],
        [{ en: 'Gen 0 and Gen 1', gu: 'Gen 0 અને Gen 1' }, { en: 'New and young heap objects.', gu: 'નવા અને યુવાન heap objects.' }, { en: 'Collected often and cheaply.', gu: 'વારંવાર અને સસ્તામાં સાફ થાય.' }],
        [{ en: 'Gen 2', gu: 'Gen 2' }, { en: 'Long-living objects: caches, singletons.', gu: 'લાંબું જીવતા objects: caches, singletons.' }, { en: 'Expensive to collect.', gu: 'સાફ કરવું મોંઘું.' }],
        [{ en: 'LOH (Large Object Heap)', gu: 'LOH (Large Object Heap)' }, { en: 'Objects of 85,000 bytes or more.', gu: '85,000 bytes કે તેથી મોટા objects.' }, { en: 'Collected only with Gen 2.', gu: 'ફક્ત Gen 2 સાથે સાફ થાય.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The worst pattern is the object that lives **just long enough** to reach Gen 2 and then dies, for example data held during a slow request. A **struct** is not "always on the stack": inside a class or array it lives on the heap with it.',
        gu: 'સૌથી ખરાબ pattern એ object છે જે Gen 2 સુધી પહોંચે **એટલું જ** જીવે અને પછી મરે, જેમ કે ધીમી request દરમિયાન પકડી રાખેલો data. **Struct** "હંમેશા stack પર" નથી: class કે array ની અંદર તે તેની સાથે heap પર રહે છે.',
      },
    },
    { type: 'h', text: { en: 'The investigation, step by step', gu: 'તપાસ, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: '1. Write down the goal, for example "95% of requests under 300 ms".', gu: '1. લક્ષ્ય લખો, જેમ કે "95% requests 300 ms થી ઓછા સમયમાં".' },
        { en: '2. Check the usual suspects first: slow SQL, N+1 queries, missing index, blocking with `.Result`.', gu: '2. પહેલાં સામાન્ય કારણો તપાસો: ધીમું SQL, N+1 queries, ખૂટતો index, `.Result` થી blocking.' },
        { en: '3. Watch live numbers with **dotnet-counters**.', gu: '3. **dotnet-counters** થી જીવંત આંકડા જુઓ.' },
        { en: '4. High CPU or slow code: record with **dotnet-trace**. Growing memory: compare two snapshots with **dotnet-gcdump** or **dotnet-dump**.', gu: '4. વધુ CPU કે ધીમો code: **dotnet-trace** થી record કરો. વધતી memory: **dotnet-gcdump** કે **dotnet-dump** ના બે snapshot સરખાવો.' },
        { en: '5. Fix one thing, then load test again.', gu: '5. એક વસ્તુ સુધારો, પછી ફરી load test કરો.' },
      ],
    },
    {
      type: 'code',
      code: `dotnet tool install --global dotnet-counters
dotnet tool install --global dotnet-trace
dotnet tool install --global dotnet-gcdump

dotnet-counters ps
dotnet-counters monitor -p <pid> --counters System.Runtime

dotnet-trace collect -p <pid> --duration 00:00:00:30
dotnet-gcdump collect -p <pid>`,
    },
    {
      type: 'table',
      head: [
        { en: 'What you see', gu: 'શું દેખાય' },
        { en: 'Likely meaning', gu: 'સંભવિત અર્થ' },
      ],
      rows: [
        [{ en: 'Heap size after GC keeps rising', gu: 'GC પછી heap size વધતું જ જાય' }, { en: 'A memory leak.', gu: 'Memory leak.' }],
        [{ en: 'Thread pool queue grows while CPU is low', gu: 'CPU ઓછું પણ thread pool queue વધે' }, { en: 'Threads are blocked (sync over async).', gu: 'Threads અટકેલા છે (sync over async).' }],
        [{ en: 'Very high allocation rate and many GCs', gu: 'ખૂબ વધુ allocation અને ઘણા GC' }, { en: 'Too many short-lived objects on a hot path.', gu: 'વારંવાર ચાલતા code માં ટૂંકા જીવનના ઘણા objects.' }],
        [{ en: 'Many exceptions per second', gu: 'દર second ઘણા exceptions' }, { en: 'Exceptions used for normal control flow.', gu: 'સામાન્ય flow માટે exceptions વપરાય છે.' }],
      ],
    },
    { type: 'h', text: { en: 'Memory leaks in .NET', gu: '.NET માં memory leak' } },
    {
      type: 'list',
      items: [
        { en: 'A static collection or a cache with no size limit or expiry.', gu: 'Size limit કે expiry વગરની static collection કે cache.' },
        { en: 'Subscribing to an event of a long-living object and never unsubscribing.', gu: 'લાંબું જીવતા object ના event પર subscribe કરવું અને કદી unsubscribe ન કરવું.' },
        { en: 'Not disposing timers, `CancellationTokenSource`, token registrations or service scopes.', gu: 'Timers, `CancellationTokenSource`, token registrations કે service scopes dispose ન કરવા.' },
        { en: 'A singleton that captures a scoped service such as a `DbContext`.', gu: '`DbContext` જેવી scoped service પકડી રાખતું singleton.' },
      ],
    },
    { type: 'h', text: { en: 'Load testing', gu: 'Load testing' } },
    {
      type: 'p',
      text: {
        en: 'A **load test** sends many users at the same time. Run it against a test environment that looks like production, never against production or a system you do not own without a plan and permission. Common tools are k6, Apache JMeter and NBomber (check the licence terms before commercial use). A small k6 script:',
        gu: '**Load test** એકસાથે ઘણા users મોકલે છે. તેને production જેવા test environment પર ચલાવો; આયોજન અને પરવાનગી વગર production કે બીજાની system પર કદી નહીં. પ્રચલિત tools: k6, Apache JMeter અને NBomber (વ્યાવસાયિક ઉપયોગ પહેલાં licence ની શરતો તપાસો). એક નાનું k6 script:',
      },
    },
    {
      type: 'code',
      code: `import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '1m', target: 50 },
    { duration: '3m', target: 50 },
    { duration: '1m', target: 0 },
  ],
  thresholds: {
    http_req_duration: ['p(95)<300'],
    http_req_failed: ['rate<0.01'],
  },
};

export default function () {
  const response = http.get('https://test.example.com/api/products');
  check(response, { 'status is 200': (r) => r.status === 200 });
  sleep(1);
}`,
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Measuring a Debug build, or timing one run with `Stopwatch` and calling it a benchmark.', gu: 'Debug build માપવું, કે `Stopwatch` થી એક વાર સમય લઈને તેને benchmark કહેવું.' },
        { en: 'Looking only at the average. Look at p95 and p99.', gu: 'ફક્ત average જોવું. p95 અને p99 જુઓ.' },
        { en: 'Calling `GC.Collect()` in application code to "free memory".', gu: '"Memory ખાલી કરવા" application code માં `GC.Collect()` call કરવું.' },
        { en: 'Taking a dump from production and sharing it freely. It contains real user data and secrets.', gu: 'Production નું dump લઈને છૂટથી વહેંચવું. તેમાં સાચો user data અને secrets હોય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: See who allocates on the heap', gu: 'ઉદાહરણ 1: Heap પર કોણ જગ્યા લે છે તે જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'We ask the runtime how many bytes this thread allocated before and after the work. A struct used as a local variable needs no heap memory. Class objects that we keep do.',
        gu: 'કામ પહેલાં અને પછી આ thread એ કેટલા bytes લીધા તે runtime ને પૂછીએ છીએ. Local variable તરીકે વપરાતા struct ને heap ની જરૂર નથી. આપણે પકડી રાખીએ તેવા class objects ને છે.',
      },
    },
    {
      type: 'code',
      code: `var keep = new PointClass[1000];

long before = GC.GetAllocatedBytesForCurrentThread();
int sum = 0;
for (int i = 0; i < 1000; i++)
{
    var p = new PointStruct(i, i);
    sum += p.X;
}
long structBytes = GC.GetAllocatedBytesForCurrentThread() - before;

before = GC.GetAllocatedBytesForCurrentThread();
for (int i = 0; i < 1000; i++)
{
    keep[i] = new PointClass(i, i);
}
long classBytes = GC.GetAllocatedBytesForCurrentThread() - before;

Console.WriteLine($"Sum: {sum}");
Console.WriteLine($"Struct loop allocated nothing: {structBytes == 0}");
Console.WriteLine($"Class loop allocated over 20,000 bytes: {classBytes > 20_000}");

record struct PointStruct(int X, int Y);
record PointClass(int X, int Y);`,
      output: `Sum: 499500
Struct loop allocated nothing: True
Class loop allocated over 20,000 bytes: True`,
    },
    { type: 'h', text: { en: 'Example 2: Small objects, large objects and generations', gu: 'ઉદાહરણ 2: નાના objects, મોટા objects અને generations' } },
    {
      type: 'p',
      text: {
        en: 'A small array starts in Gen 0 and moves up when it survives a collection. A large array is reported as Gen 2 from the start. `GC.Collect` is used here only to show the movement.',
        gu: 'નાનું array Gen 0 થી શરૂ થાય છે અને collection માં બચે તો ઉપર જાય છે. મોટું array શરૂઆતથી જ Gen 2 બતાવે છે. અહીં `GC.Collect` ફક્ત આ ફેરફાર બતાવવા વાપર્યું છે.',
      },
    },
    {
      type: 'code',
      code: `var small = new byte[1_000];
var large = new byte[100_000];

Console.WriteLine($"small: gen {GC.GetGeneration(small)}");
Console.WriteLine($"large: gen {GC.GetGeneration(large)}");

GC.Collect();
Console.WriteLine($"small after 1 collection: gen {GC.GetGeneration(small)}");

GC.Collect();
Console.WriteLine($"small after 2 collections: gen {GC.GetGeneration(small)}");

GC.KeepAlive(large);`,
      output: `small: gen 0
large: gen 2
small after 1 collection: gen 1
small after 2 collections: gen 2`,
    },
    {
      type: 'p',
      text: {
        en: 'For large temporary buffers, rent them from `ArrayPool<byte>.Shared` instead of creating a new one every time.',
        gu: 'મોટા કામચલાઉ buffer દર વખતે નવા બનાવવાને બદલે `ArrayPool<byte>.Shared` પાસેથી ઉછીના લો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Reuse objects with an object pool', gu: 'ઉદાહરણ 3: Object pool થી objects ફરી વાપરો' } },
    {
      type: 'p',
      text: {
        en: '`Microsoft.Extensions.ObjectPool` comes with ASP.NET Core. You `Get` an object, use it, and `Return` it in `finally`. The StringBuilder pool clears the text for you.',
        gu: '`Microsoft.Extensions.ObjectPool` ASP.NET Core સાથે આવે છે. Object `Get` કરો, વાપરો, અને `finally` માં `Return` કરો. StringBuilder pool લખાણ જાતે સાફ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
using System.Text;
using Microsoft.Extensions.ObjectPool;

ObjectPool<StringBuilder> pool = new DefaultObjectPoolProvider().CreateStringBuilderPool();

StringBuilder first = pool.Get();
try
{
    first.Append("Invoice ").Append(101);
    Console.WriteLine(first.ToString());
}
finally
{
    pool.Return(first);
}

StringBuilder second = pool.Get();

Console.WriteLine($"Same object reused: {ReferenceEquals(first, second)}");
Console.WriteLine($"Length after return: {second.Length}");

pool.Return(second);`,
      output: `Invoice 101
Same object reused: True
Length after return: 0`,
    },
    {
      type: 'p',
      text: {
        en: 'Pool only objects that are costly to create and used very often. Never touch an object after returning it, and clear sensitive data before it goes back.',
        gu: 'ફક્ત બનાવવા મોંઘા અને વારંવાર વપરાતા objects જ pool કરો. Return કર્યા પછી object ને કદી ન અડો, અને પાછો મૂકતાં પહેલાં સંવેદનશીલ data સાફ કરો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Compare two methods with BenchmarkDotNet', gu: 'ઉદાહરણ 4: BenchmarkDotNet થી બે methods સરખાવો' } },
    {
      type: 'p',
      text: {
        en: 'Add the `BenchmarkDotNet` package to a console project and run it with `dotnet run -c Release`. It warms up the code, runs it many times and reports time and allocated memory. The numbers depend on your machine, so no output is shown.',
        gu: 'Console project માં `BenchmarkDotNet` package ઉમેરો અને `dotnet run -c Release` થી ચલાવો. તે code ને warm up કરે છે, ઘણી વાર ચલાવે છે અને સમય તથા લીધેલી memory બતાવે છે. આંકડા તમારા machine પર આધાર રાખે છે, એટલે output બતાવ્યું નથી.',
      },
    },
    {
      type: 'code',
      code: `using System.Text;
using BenchmarkDotNet.Attributes;
using BenchmarkDotNet.Running;

BenchmarkRunner.Run<JoinBenchmarks>();

[MemoryDiagnoser]
public class JoinBenchmarks
{
    [Params(10, 1000)]
    public int Count { get; set; }

    [Benchmark(Baseline = true)]
    public string PlusOperator()
    {
        string text = "";
        for (int i = 0; i < Count; i++)
        {
            text += "x";
        }
        return text; // return it so the work is not removed
    }

    [Benchmark]
    public string Builder()
    {
        var builder = new StringBuilder();
        for (int i = 0; i < Count; i++)
        {
            builder.Append('x');
        }
        return builder.ToString();
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Read the **Mean** column for time and **Allocated** for memory.', gu: 'સમય માટે **Mean** column અને memory માટે **Allocated** વાંચો.' },
        { en: 'Test more than one size. The winner can change.', gu: 'એકથી વધુ size ચકાસો. વિજેતા બદલાઈ શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Why p95 explodes under load', gu: 'ઉદાહરણ 5: Load વધતાં p95 કેમ ઊછળે છે' } },
    {
      type: 'p',
      text: {
        en: 'This is a model, not a real test. A server can work on 10 requests at once and each takes 50 ms. When more arrive together, the extra ones **wait in a queue**. We calculate the average and p95 for different numbers of users.',
        gu: 'આ સાચો test નહીં, એક model છે. Server એકસાથે 10 requests પર કામ કરી શકે છે અને દરેકને 50 ms લાગે છે. વધુ સાથે આવે તો બાકીની **queue માં રાહ જુએ** છે. અલગ અલગ users માટે average અને p95 ગણીએ.',
      },
    },
    {
      type: 'code',
      code: `const int Capacity = 10;
const int ServiceMs = 50;

foreach (int users in new[] { 10, 20, 100, 400 })
{
    // request i waits for all full groups in front of it
    int[] latencies = Enumerable.Range(0, users)
        .Select(i => (i / Capacity + 1) * ServiceMs)
        .ToArray();

    int average = (int)latencies.Average();
    int p95 = Percentile(latencies, 95);
    string verdict = p95 <= 300 ? "OK" : "TOO SLOW";

    Console.WriteLine($"users={users} avg={average}ms p95={p95}ms {verdict}");
}

static int Percentile(int[] values, int percent)
{
    int[] sorted = values.Order().ToArray();
    int rank = (int)Math.Ceiling(percent / 100.0 * sorted.Length);
    return sorted[rank - 1];
}`,
      output: `users=10 avg=50ms p95=50ms OK
users=20 avg=75ms p95=100ms OK
users=100 avg=275ms p95=500ms TOO SLOW
users=400 avg=1025ms p95=1900ms TOO SLOW`,
    },
    {
      type: 'p',
      text: {
        en: 'At 100 users the average still looks fine (275 ms) while many users wait 500 ms. The code did not become slower; the **queue** did. Fix the capacity limit, for example a small connection pool or a slow query holding connections.',
        gu: '100 users પર average હજી ઠીક લાગે છે (275 ms), પણ ઘણા users 500 ms રાહ જુએ છે. Code ધીમો નથી થયો; **queue** લાંબી થઈ છે. ક્ષમતાની મર્યાદા સુધારો, જેમ કે નાનો connection pool કે connection પકડી રાખતી ધીમી query.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'No number, no fix. Record the before and after values in the pull request.',
        gu: 'આંકડો નહીં તો સુધારો નહીં. Pull request માં પહેલાંની અને પછીની values લખો.',
      },
    },
  ],
  questions: [],
};

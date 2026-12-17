import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-latency',
  title: { en: 'Latency', gu: 'Latency (વિલંબ)' },
  summary: { en: 'The delay before data arrives, and how to reduce it.', gu: 'Data પહોંચતા પહેલાં લાગતો સમય, અને તેને કેવી રીતે ઘટાડવો.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Latency** is the time data takes to travel from one point to another, measured in milliseconds (ms). **RTT** (round trip time) is the time to go there and come back.',
        gu: '**Latency** એટલે data ને એક જગ્યાથી બીજી જગ્યાએ પહોંચતાં લાગતો સમય, milliseconds (ms) માં. **RTT** (round trip time) એટલે જઈને પાછા આવવાનો સમય.',
      },
    },
    { type: 'h', text: { en: 'Why it matters', gu: 'તે કેમ મહત્વનું છે' } },
    {
      type: 'p',
      text: {
        en: 'A page may need many round trips before anything shows. A faster connection plan does not fix this, because latency is about **delay**, not about how much fits through.',
        gu: 'Page પર કંઈ દેખાય તે પહેલાં ઘણા round trips લાગી શકે. વધુ ઝડપી internet plan આ સુધારતો નથી, કારણ કે latency **વિલંબ** છે, કેટલું પસાર થાય તે નહીં.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'On a phone call abroad there is a small pause before you hear the answer. Speaking faster does not remove the pause.',
        gu: 'વિદેશ phone કરો ત્યારે જવાબ સંભળાતા પહેલાં થોડો વિરામ આવે છે. ઝડપથી બોલવાથી તે વિરામ જતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Where the time goes', gu: 'સમય ક્યાં જાય છે' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Cause', gu: 'કારણ' },
      ],
      rows: [
        [{ en: 'Propagation', gu: 'Propagation' }, { en: 'Distance. Light in fibre covers about 200 km per ms.', gu: 'અંતર. Fibre માં પ્રકાશ એક ms માં લગભગ 200 km કાપે છે.' }],
        [{ en: 'Transmission', gu: 'Transmission' }, { en: 'Time to push all the bits onto the link.', gu: 'બધા bits link પર ચડાવવાનો સમય.' }],
        [{ en: 'Queueing', gu: 'Queueing' }, { en: 'Waiting in busy routers or Wi-Fi.', gu: 'વ્યસ્ત router કે Wi-Fi માં રાહ.' }],
        [{ en: 'Processing', gu: 'Processing' }, { en: 'Routers, TLS and your server doing work.', gu: 'Routers, TLS અને તમારા server નું કામ.' }],
      ],
    },
    { type: 'h', text: { en: 'How to reduce it', gu: 'તેને કેવી રીતે ઘટાડવું' } },
    {
      type: 'list',
      items: [
        { en: 'Move content closer with a **CDN** or a nearby region.', gu: '**CDN** કે નજીકના region થી content નજીક લાવો.' },
        { en: 'Reuse connections, so TCP and TLS handshakes are not repeated.', gu: 'Connections ફરી વાપરો, જેથી TCP અને TLS handshake ફરી ન થાય.' },
        { en: 'Make fewer round trips: combine calls, or send them in parallel.', gu: 'ઓછા round trips કરો: calls ભેગા કરો, કે એકસાથે (parallel) મોકલો.' },
        { en: '**Cache** results that do not change often.', gu: 'ઓછા બદલાતા results **cache** કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Looking only at the **average**. Check p95 or p99, the slow requests that some users really get.', gu: 'ફક્ત **average** જોવું. p95 કે p99 જુઓ, એટલે અમુક users ને મળતી ધીમી requests.' },
        { en: 'Testing only on your own machine, where latency is almost zero.', gu: 'ફક્ત પોતાના machine પર test કરવું, જ્યાં latency લગભગ શૂન્ય હોય છે.' },
        { en: 'Calling an API or database once per item inside a loop.', gu: 'Loop માં દરેક item માટે API કે database ને અલગ call કરવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Measure with ping and curl', gu: 'ઉદાહરણ 1: ping અને curl થી માપો' } },
    {
      type: 'p',
      text: {
        en: '`ping` shows RTT. The `curl` format shows where the time goes. The numbers in the last lines are a made-up sample.',
        gu: '`ping` RTT બતાવે છે. `curl` નું format સમય ક્યાં ગયો તે બતાવે છે. છેલ્લી lines ના આંકડા બનાવેલો નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `ping -c 4 example.com          # Windows: ping -n 4 example.com

curl -s -o /dev/null -w "dns %{time_namelookup}\\nconnect %{time_connect}\\ntls %{time_appconnect}\\ntotal %{time_total}\\n" https://example.com

# sample result, in seconds from the start
dns 0.012
connect 0.052
tls 0.098
total 0.145`,
    },
    { type: 'h', text: { en: 'Example 2: The limit set by distance', gu: 'ઉદાહરણ 2: અંતરથી નક્કી થતી મર્યાદા' } },
    {
      type: 'p',
      text: {
        en: 'This is the best possible RTT over fibre. Real paths are longer and slower.',
        gu: 'આ fibre પર શક્ય સૌથી ઓછો RTT છે. ખરા રસ્તા લાંબા અને ધીમા હોય છે.',
      },
    },
    {
      type: 'code',
      code: `using System;

var places = new (string Name, int Km)[]
{
    ("Same city", 50),
    ("Same country", 1200),
    ("Another continent", 13000)
};

foreach (var (name, km) in places)
{
    double rttMs = 2 * km / 200.0;
    Console.WriteLine($"{name}: at least {rttMs:0.0} ms");
}`,
      output: `Same city: at least 0.5 ms
Same country: at least 12.0 ms
Another continent: at least 130.0 ms`,
    },
    { type: 'h', text: { en: 'Example 3: New connection or reused', gu: 'ઉદાહરણ 3: નવું connection કે ફરી વાપરેલું' } },
    {
      type: 'p',
      text: {
        en: 'With TCP and TLS 1.3, a new connection needs about 3 round trips for the first response (TCP, TLS, request). A reused one needs 1. DNS is left out.',
        gu: 'TCP અને TLS 1.3 સાથે નવા connection ને પહેલા response માટે લગભગ 3 round trips જોઈએ (TCP, TLS, request). ફરી વાપરેલાને 1. DNS ગણ્યું નથી.',
      },
    },
    {
      type: 'code',
      code: `using System;

int rtt = 130;
int requests = 10;

int newEachTime = requests * 3 * rtt;
int reused = (2 * rtt) + (requests * rtt);

Console.WriteLine($"New connection every time: {newEachTime} ms");
Console.WriteLine($"One reused connection: {reused} ms");`,
      output: `New connection every time: 3900 ms
One reused connection: 1560 ms`,
    },
    {
      type: 'p',
      text: {
        en: 'In .NET, reuse `HttpClient` or use `IHttpClientFactory` to get this benefit.',
        gu: '.NET માં આ ફાયદા માટે `HttpClient` ફરી વાપરો કે `IHttpClientFactory` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: One after another or together', gu: 'ઉદાહરણ 4: એક પછી એક કે એકસાથે' } },
    {
      type: 'p',
      text: {
        en: 'Three independent calls. `Task.Delay` stands in for the network. In parallel, the total is close to the slowest call instead of the sum.',
        gu: 'ત્રણ સ્વતંત્ર calls. `Task.Delay` network ની જગ્યાએ છે. Parallel માં કુલ સમય સરવાળા જેટલો નહીં, સૌથી ધીમા call જેટલો હોય છે.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Diagnostics;
using System.Threading.Tasks;

async Task<string> Call(string name, int ms)
{
    await Task.Delay(ms);
    return name;
}

var watch = Stopwatch.StartNew();
await Call("user", 200);
await Call("orders", 300);
await Call("offers", 250);
Console.WriteLine($"Sequential took at least 700 ms: {watch.ElapsedMilliseconds >= 700}");

watch.Restart();
var results = await Task.WhenAll(Call("user", 200), Call("orders", 300), Call("offers", 250));
Console.WriteLine($"Parallel finished under 700 ms: {watch.ElapsedMilliseconds < 700}");
Console.WriteLine(string.Join(", ", results));`,
      output: `Sequential took at least 700 ms: True
Parallel finished under 700 ms: True
user, orders, offers`,
    },
    { type: 'h', text: { en: 'Example 5: Average hides the slow requests', gu: 'ઉદાહરણ 5: Average ધીમી requests છુપાવે છે' } },
    {
      type: 'p',
      text: {
        en: 'Here p50 and p95 use the nearest rank method on 20 response times.',
        gu: 'અહીં 20 response times પર nearest rank રીતથી p50 અને p95 કાઢ્યા છે.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Linq;

int[] times = { 40, 42, 41, 39, 43, 40, 44, 41, 42, 40,
                39, 43, 41, 40, 42, 44, 41, 43, 900, 1200 };

var sorted = times.OrderBy(t => t).ToArray();

int Percentile(int p) => sorted[(int)Math.Ceiling(p / 100.0 * sorted.Length) - 1];

Console.WriteLine($"Average: {times.Average():0.0} ms");
Console.WriteLine($"p50: {Percentile(50)} ms");
Console.WriteLine($"p95: {Percentile(95)} ms");`,
      output: `Average: 142.3 ms
p50: 41 ms
p95: 900 ms`,
    },
    {
      type: 'tip',
      text: {
        en: 'Measure before you optimise. Find whether the time is in the network, the database or your own code.',
        gu: 'સુધારતાં પહેલાં માપો. સમય network, database કે તમારા કોડમાં જાય છે તે શોધો.',
      },
    },
  ],
  questions: [],
};

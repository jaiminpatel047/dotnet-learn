import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-observability',
  title: { en: 'Observability', gu: 'Observability' },
  summary: { en: 'Understand what a running system is doing from the signals it sends, and set clear targets for how good it must be.', gu: 'ચાલતી system શું કરે છે તે તેના signals પરથી સમજો, અને તે કેટલી સારી હોવી જોઈએ તેનાં સ્પષ્ટ લક્ષ્ય રાખો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Observability** means you can answer new questions about a running system from its outputs, without adding code first. **Monitoring** watches for problems you already expect. Observability also helps with the ones you did not expect.',
        gu: '**Observability** એટલે ચાલતી system વિશેના નવા પ્રશ્નોના જવાબ, નવો code ઉમેર્યા વગર, તેના outputs પરથી મેળવી શકવા. **Monitoring** ધારેલી સમસ્યાઓ પર નજર રાખે છે. Observability ન ધારેલી સમસ્યાઓમાં પણ મદદ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One request may pass through a load balancer, several services, a cache and a database. When a user says "payment is slow", you cannot attach a debugger to production. You need data that was already being recorded.',
        gu: 'એક request load balancer, ઘણી services, cache અને database માંથી પસાર થઈ શકે. User કહે "payment ધીમું છે" ત્યારે production પર debugger લગાવી શકાતું નથી. પહેલેથી નોંધાતો data જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A car dashboard shows speed and engine heat (metrics). The service book says what happened and when (logs). A courier tracking page shows every stop of one parcel (trace).',
        gu: 'Car નું dashboard ઝડપ અને engine ની ગરમી બતાવે છે (metrics). Service book કહે છે કે શું અને ક્યારે થયું (logs). Courier નું tracking page એક parcel નો દરેક મુકામ બતાવે છે (trace).',
      },
    },
    { type: 'h', text: { en: 'Three signals', gu: 'ત્રણ signals' } },
    {
      type: 'table',
      head: [
        { en: 'Signal', gu: 'Signal' },
        { en: 'What it is', gu: 'તે શું છે' },
        { en: 'Good for', gu: 'શેના માટે સારું' },
      ],
      rows: [
        [{ en: 'Metrics', gu: 'Metrics' }, { en: 'Numbers over time.', gu: 'સમય સાથેના આંકડા.' }, { en: 'Dashboards and alerts.', gu: 'Dashboards અને alerts.' }],
        [{ en: 'Logs', gu: 'Logs' }, { en: 'Records of single events.', gu: 'એક એક ઘટનાની નોંધ.' }, { en: 'Exact details of an error.', gu: 'Error ની ચોક્કસ વિગત.' }],
        [{ en: 'Traces', gu: 'Traces' }, { en: 'The path of one request.', gu: 'એક request નો રસ્તો.' }, { en: 'Finding the slow step.', gu: 'ધીમું પગલું શોધવા.' }],
      ],
    },
    { type: 'h', text: { en: 'What to watch and what to promise', gu: 'શું જોવું અને શું વચન આપવું' } },
    {
      type: 'list',
      items: [
        { en: 'Four **golden signals**: latency, traffic, errors and saturation (how full a resource is).', gu: 'ચાર **golden signals**: latency, traffic, errors અને saturation (resource કેટલું ભરાયું છે).' },
        { en: '**SLI** is a measured value. **SLO** is your target for it, such as 99.9% good requests. **Error budget** is the small part allowed to be bad.', gu: '**SLI** એટલે માપેલી value. **SLO** એટલે તેનું લક્ષ્ય, જેમ કે 99.9% સારી requests. **Error budget** એટલે ખરાબ રહેવાની છૂટ વાળો નાનો ભાગ.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Looking only at average latency, which hides the slow users.', gu: 'ફક્ત સરેરાશ latency જોવી, જે ધીમા users ને છુપાવે છે.' },
        { en: 'So many alerts that people start ignoring all of them.', gu: 'એટલા બધા alerts કે લોકો બધાને અવગણવા માંડે.' },
        { en: 'Writing passwords, tokens or personal data into logs.', gu: 'Logs માં passwords, tokens કે અંગત data લખવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One problem, three signals', gu: 'ઉદાહરણ 1: એક સમસ્યા, ત્રણ signals' } },
    {
      type: 'p',
      text: {
        en: 'This is a made-up incident. Each signal narrows the search.',
        gu: 'આ એક કાલ્પનિક ઘટના છે. દરેક signal શોધને વધુ સાંકડી કરે છે.',
      },
    },
    {
      type: 'code',
      code: `METRIC  checkout p95 latency:  300 ms -> 4200 ms at 10:15
          |  something is wrong
          v
TRACE   POST /checkout           4200 ms
          +- orders-api            40 ms
          +- payment-api         4100 ms   <- the time is here
               +- SELECT cards   4050 ms
          |  where it is wrong
          v
LOG     payment-api: query timeout, index rebuild running
             why it is wrong`,
    },
    { type: 'h', text: { en: 'Example 2: Percentiles', gu: 'ઉદાહરણ 2: Percentiles' } },
    {
      type: 'p',
      text: {
        en: '**p95** is the value that 95% of requests stay at or under. This uses the simple nearest-rank method on 20 response times.',
        gu: '**p95** એવી value છે જેની બરાબર કે નીચે 95% requests રહે છે. અહીં 20 response times પર સાદી nearest-rank રીત વાપરી છે.',
      },
    },
    {
      type: 'code',
      code: `int[] ms = { 20, 22, 25, 25, 26, 28, 30, 30, 31, 33,
             35, 36, 38, 40, 42, 45, 50, 60, 900, 2000 };
Array.Sort(ms);

int Percentile(int p) => ms[(int)Math.Ceiling(p * ms.Length / 100.0) - 1];

Console.WriteLine($"average: {ms.Sum() / ms.Length} ms");
Console.WriteLine($"p50: {Percentile(50)} ms");
Console.WriteLine($"p95: {Percentile(95)} ms");
Console.WriteLine($"p99: {Percentile(99)} ms");`,
      output: `average: 175 ms
p50: 33 ms
p95: 900 ms
p99: 2000 ms`,
    },
    { type: 'h', text: { en: 'Example 3: Find one request in the logs', gu: 'ઉદાહરણ 3: Logs માં એક request શોધો' } },
    {
      type: 'p',
      text: {
        en: 'All services write the same **trace id**. Then one filter shows the whole story, in order. In a real system a log tool does this search.',
        gu: 'બધી services એક જ **trace id** લખે છે. પછી એક filter આખી વાત ક્રમમાં બતાવે છે. સાચી system માં log tool આ શોધ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `var logs = new[]
{
    new Log(3, "payment-api", "a1", "Error", "card service timeout"),
    new Log(1, "gateway", "a1", "Info", "POST /checkout"),
    new Log(2, "gateway", "b7", "Info", "GET /products"),
    new Log(2, "orders-api", "a1", "Info", "order 42 created"),
    new Log(4, "gateway", "a1", "Error", "returned 503")
};

foreach (var log in logs.Where(l => l.TraceId == "a1").OrderBy(l => l.Second))
{
    Console.WriteLine($"+{log.Second}s {log.Service,-11} {log.Level,-5} {log.Message}");
}

record Log(int Second, string Service, string TraceId, string Level, string Message);`,
      output: `+1s gateway     Info  POST /checkout
+2s orders-api  Info  order 42 created
+3s payment-api Error card service timeout
+4s gateway     Error returned 503`,
    },
    { type: 'h', text: { en: 'Example 4: Error budget', gu: 'ઉદાહરણ 4: Error budget' } },
    {
      type: 'p',
      text: {
        en: 'With an SLO of 99.9%, one request in a thousand may fail. The budget shows whether you can ship a risky change or should first make the system stable.',
        gu: '99.9% SLO હોય તો હજારમાંથી એક request નિષ્ફળ જઈ શકે. Budget બતાવે છે કે જોખમી ફેરફાર મૂકી શકાય કે પહેલાં system સ્થિર કરવી.',
      },
    },
    {
      type: 'code',
      code: `long requests = 2_000_000;
long failed = 1_500;
int failuresPerThousandAllowed = 1; // SLO 99.9%

var budget = requests * failuresPerThousandAllowed / 1000;
var used = failed * 100 / budget;

Console.WriteLine($"budget: {budget} failed requests");
Console.WriteLine($"used: {used}%");
Console.WriteLine($"left: {budget - failed}");
Console.WriteLine(used < 100 ? "releases can continue" : "stop releases, fix stability");`,
      output: `budget: 2000 failed requests
used: 75%
left: 500
releases can continue`,
    },
    { type: 'h', text: { en: 'Example 5: An alert that matters', gu: 'ઉદાહરણ 5: કામનો alert' } },
    {
      type: 'p',
      text: {
        en: 'This Prometheus rule alerts on what users feel: more than 1% of requests failing for 5 minutes. The metric name `http_requests_total` and its labels depend on your setup.',
        gu: 'આ Prometheus rule users ને અસર કરતી વાત પર alert આપે છે: 5 minute સુધી 1% થી વધુ requests નિષ્ફળ. Metric નું નામ `http_requests_total` અને તેના labels તમારા setup પર આધાર રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `groups:
  - name: checkout
    rules:
      - alert: CheckoutErrorRateHigh
        expr: |
          sum(rate(http_requests_total{service="checkout", code=~"5.."}[5m]))
            /
          sum(rate(http_requests_total{service="checkout"}[5m])) > 0.01
        for: 5m
        labels:
          severity: page
        annotations:
          summary: "More than 1% of checkout requests are failing"
          runbook: "https://wiki.example.com/runbooks/checkout-errors"`,
    },
    {
      type: 'tip',
      text: {
        en: 'Wake a person only for something users feel and that a person can act on. High CPU alone usually belongs on a dashboard.',
        gu: 'Users ને અસર થતી હોય અને માણસ કંઈ કરી શકે ત્યારે જ કોઈને જગાડો. ફક્ત high CPU સામાન્ય રીતે dashboard પર જ રહે.',
      },
    },
  ],
  questions: [],
};

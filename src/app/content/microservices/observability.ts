import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'observability',
  title: { en: 'Observability', gu: 'Observability (system ની અંદર જોવાની ક્ષમતા)' },
  summary: {
    en: 'Find out what a running system is doing with structured logs, metrics, traces and useful alerts.',
    gu: 'Structured logs, metrics, traces અને કામના alerts થી ચાલતી system શું કરે છે તે જાણો.',
  },
  difficulty: 'Medium',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Observability** means being able to answer new questions about a running system from what it sends out, without adding code and deploying again. It rests on three signals: **logs**, **metrics** and **traces**.',
        gu: '**Observability** એટલે ચાલતી system જે બહાર મોકલે છે તેના પરથી નવા પ્રશ્નોના જવાબ મેળવી શકવા, નવો code ઉમેરી ફરી deploy કર્યા વગર. તેના ત્રણ પાયા છે: **logs**, **metrics** અને **traces**.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'In production you cannot attach a debugger. When a customer says "payment failed yesterday at about 4", you must find that one request among millions, across several services.',
        gu: 'Production માં debugger જોડી શકાતું નથી. Customer કહે "ગઈ કાલે લગભગ 4 વાગ્યે payment fail થયું", ત્યારે તમારે લાખો requests માંથી, ઘણી services માં, તે એક request શોધવી પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a car, the **dashboard** needles are metrics, the **service book** entries are logs, and a **GPS route history** is a trace. The red warning lamp is an alert: it should light only when you really need to act.',
        gu: 'Car માં **dashboard** ના કાંટા metrics છે, **service book** ની નોંધ logs છે, અને **GPS route history** trace છે. લાલ ચેતવણી બત્તી alert છે: ખરેખર પગલું લેવું પડે ત્યારે જ તે સળગવી જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'The three signals', gu: 'ત્રણ signals' } },
    {
      type: 'table',
      head: [
        { en: 'Signal', gu: 'Signal' },
        { en: 'What it is', gu: 'તે શું છે' },
        { en: 'Question it answers', gu: 'કયા પ્રશ્નનો જવાબ' },
        { en: '.NET type', gu: '.NET type' },
      ],
      rows: [
        [
          { en: 'Log', gu: 'Log' },
          { en: 'A record of one event', gu: 'એક ઘટનાની નોંધ' },
          { en: 'What exactly happened?', gu: 'બરાબર શું થયું?' },
          { en: '`ILogger`', gu: '`ILogger`' },
        ],
        [
          { en: 'Metric', gu: 'Metric' },
          { en: 'A number measured over time', gu: 'સમય સાથે માપેલી સંખ્યા' },
          { en: 'Is something wrong, and how much?', gu: 'કંઈ ખોટું છે, અને કેટલું?' },
          { en: '`Meter`', gu: '`Meter`' },
        ],
        [
          { en: 'Trace', gu: 'Trace' },
          { en: 'The path of one request, made of **spans**', gu: 'એક request નો રસ્તો, **spans** થી બનેલો' },
          { en: 'Where did the time go?', gu: 'સમય ક્યાં ગયો?' },
          { en: '`ActivitySource`', gu: '`ActivitySource`' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Structured and centralized logging', gu: 'Structured અને centralized logging' } },
    {
      type: 'list',
      items: [
        { en: 'Write `"Order {OrderId} paid"` with the value as a separate argument, not a joined string. Then you can search `OrderId = 42`.', gu: '`"Order {OrderId} paid"` લખો અને value અલગ argument તરીકે આપો, string જોડીને નહીં. પછી `OrderId = 42` શોધી શકાય.' },
        { en: 'Send the logs of all services to **one place** (for example Seq, Elasticsearch, Grafana Loki or Azure Monitor).', gu: 'બધી services ના logs **એક જગ્યાએ** મોકલો (જેમ કે Seq, Elasticsearch, Grafana Loki કે Azure Monitor).' },
        { en: 'Use levels properly: `Information` for business events, `Warning` for something odd that was handled, `Error` for a failed operation.', gu: 'Levels સાચી રીતે વાપરો: business ઘટના માટે `Information`, સંભાળી લીધેલી અજીબ વાત માટે `Warning`, fail થયેલા કામ માટે `Error`.' },
        { en: 'Never log passwords, tokens, card numbers or other private data.', gu: 'Password, token, card નંબર કે બીજો ખાનગી data કદી log ન કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Tracing, correlation and OpenTelemetry', gu: 'Tracing, correlation અને OpenTelemetry' } },
    {
      type: 'p',
      text: {
        en: 'Every request gets a **trace id**. Each piece of work is a **span** that knows its parent. ASP.NET Core and `HttpClient` pass the id to the next service in the W3C `traceparent` header, so logs and spans from all services can be joined. **OpenTelemetry** is the open standard for collecting these signals and sending them (using the **OTLP** protocol) to the tool of your choice.',
        gu: 'દરેક request ને **trace id** મળે છે. કામનો દરેક ટુકડો **span** છે, જેને પોતાનો parent ખબર છે. ASP.NET Core અને `HttpClient` આ id W3C `traceparent` header માં આગળની service ને આપે છે, એટલે બધી services ના logs અને spans જોડી શકાય. **OpenTelemetry** આ signals ભેગા કરીને તમારી પસંદના tool ને (**OTLP** protocol થી) મોકલવાનું ખુલ્લું ધોરણ છે.',
      },
    },
    { type: 'h', text: { en: 'What to measure and when to alert', gu: 'શું માપવું અને ક્યારે alert કરવું' } },
    {
      type: 'list',
      items: [
        { en: 'The four **golden signals**: latency, traffic, errors and saturation (how full you are).', gu: 'ચાર **golden signals**: latency, traffic, errors અને saturation (કેટલા ભરાયેલા છો).' },
        { en: 'Look at **percentiles** such as p95 and p99, not only the average. An average hides the unhappy users.', gu: 'ફક્ત સરેરાશ નહીં, p95 અને p99 જેવા **percentiles** જુઓ. સરેરાશ દુખી users ને છુપાવે છે.' },
        { en: 'Set a target (**SLO**), for example "99.9% of requests succeed in a month". The allowed failure is the **error budget**.', gu: 'લક્ષ્ય (**SLO**) નક્કી કરો, જેમ કે "મહિનામાં 99.9% requests સફળ". જેટલા failure ની છૂટ છે તે **error budget** છે.' },
        { en: 'Alert on what **users feel** (errors, slowness), not on every busy CPU.', gu: '**Users ને જે અનુભવાય** (errors, ધીમાશ) તેના પર alert આપો, દરેક વ્યસ્ત CPU પર નહીં.' },
        { en: 'Every alert should say what to do. An alert that people ignore must be fixed or removed.', gu: 'દરેક alert કહે કે શું કરવું. જે alert ને લોકો અવગણે છે તેને સુધારો કે કાઢો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `$"..."` in log calls, which loses the named values.', gu: 'Log call માં `$"..."` વાપરવું, જેનાથી નામવાળી values ગુમાય છે.' },
        { en: 'Putting a user id or order id as a metric tag. Each new value creates a new series, called **high cardinality**, and the cost explodes.', gu: 'User id કે order id ને metric tag બનાવવો. દરેક નવી value નવી series બનાવે છે, જેને **high cardinality** કહે છે, અને ખર્ચ ફાટી નીકળે છે.' },
        { en: 'Logging the same exception again at every layer.', gu: 'એક જ exception દરેક layer પર ફરી ફરી log કરવું.' },
        { en: 'Forgetting background jobs and queue consumers. They fail silently.', gu: 'Background jobs અને queue consumers ને ભૂલી જવા. તે ચૂપચાપ fail થાય છે.' },
        { en: 'Keeping every trace and log for ever. Use **sampling** and a retention time.', gu: 'દરેક trace અને log કાયમ રાખવા. **Sampling** અને retention સમય વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A structured log', gu: 'ઉદાહરણ 1: Structured log' } },
    {
      type: 'p',
      text: {
        en: 'The JSON console formatter shows what a log tool receives. `OrderId` and `Amount` are separate fields, and the scope adds `Tenant` to every log inside it.',
        gu: 'JSON console formatter બતાવે છે કે log tool ને શું મળે છે. `OrderId` અને `Amount` અલગ fields છે, અને scope તેની અંદરના દરેક log માં `Tenant` ઉમેરે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web

using var factory = LoggerFactory.Create(logging => logging.AddJsonConsole(o => o.IncludeScopes = true));
var logger = factory.CreateLogger("Orders");

using (logger.BeginScope("Tenant {Tenant}", "acme"))
{
    logger.LogInformation("Order {OrderId} paid {Amount}", 42, 500);
}`,
      output: `{"EventId":0,"LogLevel":"Information","Category":"Orders","Message":"Order 42 paid 500","State":{"OrderId":42,"Amount":500,"{OriginalFormat}":"Order {OrderId} paid {Amount}"},"Scopes":[{"Message":"Tenant acme","Tenant":"acme","{OriginalFormat}":"Tenant {Tenant}"}]}`,
    },
    {
      type: 'p',
      text: {
        en: 'For log calls that run very often, the `[LoggerMessage]` source generator avoids extra work.',
        gu: 'બહુ વાર ચાલતા log calls માટે `[LoggerMessage]` source generator વધારાનું કામ ટાળે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Spans of one trace', gu: 'ઉદાહરણ 2: એક trace ના spans' } },
    {
      type: 'p',
      text: {
        en: 'In .NET a span is an `Activity`. A listener must be present, otherwise `StartActivity` returns `null`; OpenTelemetry is such a listener. A child automatically gets the same trace id.',
        gu: '.NET માં span એટલે `Activity`. Listener હોવો જરૂરી છે, નહીં તો `StartActivity` `null` આપે છે; OpenTelemetry આવો જ listener છે. Child ને આપોઆપ એ જ trace id મળે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Diagnostics;

using var listener = new ActivityListener
{
    ShouldListenTo = source => source.Name == "Shop",
    Sample = (ref ActivityCreationOptions<ActivityContext> _) => ActivitySamplingResult.AllData,
    ActivityStopped = a => Console.WriteLine(
        $"{a.OperationName}: parent = {a.Parent?.OperationName ?? "none"}, status = {a.Status}")
};
ActivitySource.AddActivityListener(listener);

var source = new ActivitySource("Shop");

using (var order = source.StartActivity("place order"))
{
    order?.SetTag("order.id", 42);

    using (var db = source.StartActivity("save to database"))
    {
        Console.WriteLine($"same trace: {db?.TraceId == order?.TraceId}");
    }

    using (var pay = source.StartActivity("charge card"))
    {
        pay?.SetStatus(ActivityStatusCode.Error, "card declined");
    }
}`,
      output: `same trace: True
save to database: parent = place order, status = Unset
charge card: parent = place order, status = Error
place order: parent = none, status = Unset`,
    },
    { type: 'h', text: { en: 'Example 3: Your own metrics', gu: 'ઉદાહરણ 3: તમારાં પોતાનાં metrics' } },
    {
      type: 'p',
      text: {
        en: 'A **counter** only goes up and a **histogram** records sizes or durations. The tag `result` has only a few possible values, which is safe.',
        gu: '**Counter** ફક્ત વધે છે અને **histogram** કદ કે સમયગાળો નોંધે છે. `result` tag ની થોડી જ શક્ય values છે, એટલે તે સુરક્ષિત છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Diagnostics.Metrics;

var meter = new Meter("Shop");
var orders = meter.CreateCounter<int>("shop.orders");
var duration = meter.CreateHistogram<int>("shop.payment.duration", unit: "ms");

var totals = new SortedDictionary<string, int>();
var times = new List<int>();

using var listener = new MeterListener();
listener.InstrumentPublished = (instrument, l) =>
{
    if (instrument.Meter.Name == "Shop")
    {
        l.EnableMeasurementEvents(instrument);
    }
};
listener.SetMeasurementEventCallback<int>((instrument, value, tags, _) =>
{
    if (instrument.Name == "shop.orders")
    {
        var result = (string)tags[0].Value!;
        totals[result] = totals.GetValueOrDefault(result) + value;
    }
    else
    {
        times.Add(value);
    }
});
listener.Start();

foreach (var ms in new[] { 40, 45, 50, 55, 60, 60, 65, 70, 80, 900 })
{
    duration.Record(ms);
    orders.Add(1, new KeyValuePair<string, object?>("result", ms < 500 ? "ok" : "slow"));
}

foreach (var (result, count) in totals)
{
    Console.WriteLine($"orders {result}: {count}");
}

times.Sort();
Console.WriteLine($"average: {times.Sum() / times.Count} ms");
Console.WriteLine($"median: {times[times.Count / 2 - 1]} ms");
Console.WriteLine($"slowest: {times[^1]} ms");`,
      output: `orders ok: 9
orders slow: 1
average: 142 ms
median: 60 ms
slowest: 900 ms`,
    },
    {
      type: 'p',
      text: {
        en: 'The average of 142 ms describes nobody: most users waited about 60 ms and one waited 900 ms.',
        gu: '142 ms ની સરેરાશ કોઈનું વર્ણન કરતી નથી: મોટા ભાગના users એ આશરે 60 ms રાહ જોઈ અને એકે 900 ms.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Carry the trace through a queue', gu: 'ઉદાહરણ 4: Queue માં થઈને trace આગળ લઈ જાઓ' } },
    {
      type: 'p',
      text: {
        en: 'HTTP carries the trace id for you, but your own messages may not. Put `traceparent` in the message and give it to the consumer span as its parent. The incoming value is fixed here so that the output is always the same.',
        gu: 'HTTP trace id જાતે લઈ જાય છે, પણ તમારા પોતાના messages કદાચ નહીં. `traceparent` ને message માં મૂકો અને consumer ના span ને parent તરીકે આપો. Output હંમેશા સરખું રહે એટલે અહીં આવતી value નક્કી રાખી છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Diagnostics;

using var listener = new ActivityListener
{
    ShouldListenTo = _ => true,
    Sample = (ref ActivityCreationOptions<ActivityContext> _) => ActivitySamplingResult.AllDataAndRecorded
};
ActivitySource.AddActivityListener(listener);
var source = new ActivitySource("Shop");

var incoming = "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01";
var queue = new Queue<Message>();

// producer
using (var send = source.StartActivity("send order", ActivityKind.Producer, incoming))
{
    queue.Enqueue(new Message("order 42", send!.Id!));
    Console.WriteLine($"producer trace: {send.TraceId}");
}

// consumer, maybe on another server much later
var message = queue.Dequeue();
using (var work = source.StartActivity("handle order", ActivityKind.Consumer, message.TraceParent))
{
    Console.WriteLine($"consumer trace: {work!.TraceId}");
    Console.WriteLine($"has parent: {work.ParentSpanId != default}");
}

public record Message(string Body, string TraceParent);`,
      output: `producer trace: 4bf92f3577b34da6a3ce929d0e0e4736
consumer trace: 4bf92f3577b34da6a3ce929d0e0e4736
has parent: True`,
    },
    { type: 'h', text: { en: 'Example 5: OpenTelemetry in a web API', gu: 'ઉદાહરણ 5: Web API માં OpenTelemetry' } },
    {
      type: 'p',
      text: {
        en: 'This one setup sends traces, metrics and logs. By default OTLP goes to `localhost:4317`; set `OTEL_EXPORTER_OTLP_ENDPOINT` to change it. The app works even if no collector is listening.',
        gu: 'આ એક setup traces, metrics અને logs મોકલે છે. મૂળ રીતે OTLP `localhost:4317` પર જાય છે; બદલવા `OTEL_EXPORTER_OTLP_ENDPOINT` મૂકો. કોઈ collector સાંભળતું ન હોય તો પણ app ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package OpenTelemetry.Extensions.Hosting@1.*
#:package OpenTelemetry.Exporter.OpenTelemetryProtocol@1.*
#:package OpenTelemetry.Instrumentation.AspNetCore@1.*
#:package OpenTelemetry.Instrumentation.Http@1.*

using System.Diagnostics;
using System.Diagnostics.Metrics;
using OpenTelemetry;
using OpenTelemetry.Metrics;
using OpenTelemetry.Resources;
using OpenTelemetry.Trace;

var source = new ActivitySource("Shop");
var meter = new Meter("Shop");
var placed = meter.CreateCounter<int>("shop.orders.placed");

var builder = WebApplication.CreateBuilder(args);

builder.Logging.AddOpenTelemetry(logging =>
{
    logging.IncludeFormattedMessage = true;
    logging.IncludeScopes = true;
});

builder.Services.AddOpenTelemetry()
    .ConfigureResource(resource => resource.AddService("orders-api"))
    .WithTracing(tracing => tracing
        .AddSource("Shop")
        .AddAspNetCoreInstrumentation()
        .AddHttpClientInstrumentation())
    .WithMetrics(metrics => metrics
        .AddMeter("Shop")
        .AddAspNetCoreInstrumentation()
        .AddHttpClientInstrumentation())
    .UseOtlpExporter();

builder.Services.AddHealthChecks();

var app = builder.Build();

app.MapPost("/orders/{id:int}", (int id, ILogger<Program> logger) =>
{
    using var activity = source.StartActivity("save order");
    activity?.SetTag("order.id", id);

    placed.Add(1);
    logger.LogInformation("Order {OrderId} placed", id);

    return Results.Ok(new { id, traceId = Activity.Current?.TraceId.ToString() });
});

app.MapHealthChecks("/health");
app.Run();`,
    },
    {
      type: 'list',
      items: [
        { en: 'The names given to `AddSource` and `AddMeter` must match your own `ActivitySource` and `Meter`, otherwise nothing is collected.', gu: '`AddSource` અને `AddMeter` ને આપેલાં નામ તમારા `ActivitySource` અને `Meter` સાથે મળવાં જોઈએ, નહીં તો કંઈ ભેગું થતું નથી.' },
        { en: 'Showing the trace id in error responses lets support find the exact request.', gu: 'Error response માં trace id બતાવવાથી support બરાબર તે request શોધી શકે.' },
        { en: '`/health` tells the platform whether to send traffic. It is not a replacement for metrics and alerts.', gu: '`/health` platform ને કહે છે કે traffic મોકલવો કે નહીં. તે metrics અને alerts નો વિકલ્પ નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A good habit: metrics tell you **that** something is wrong, traces tell you **where**, and logs tell you **why**.',
        gu: 'સારી ટેવ: metrics કહે છે કે **કંઈ ખોટું છે**, traces કહે છે **ક્યાં**, અને logs કહે છે **શા માટે**.',
      },
    },
  ],
  questions: [],
};

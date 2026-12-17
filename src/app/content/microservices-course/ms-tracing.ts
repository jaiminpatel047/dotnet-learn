import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-tracing',
  title: { en: 'Distributed Tracing', gu: 'Distributed Tracing' },
  summary: { en: 'Follow one request through all the services and see where the time went.', gu: 'એક request ને બધી services માંથી પસાર થતી જુઓ અને સમય ક્યાં ગયો તે જાણો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **trace** is the full story of one request. It is made of **spans**, and each span is one piece of work, such as an HTTP call or a database query. All spans of a request share the same **trace id**.',
        gu: '**Trace** એ એક request ની આખી વાર્તા છે. તે **spans** થી બને છે, અને દરેક span એક કામ છે, જેમ કે HTTP call કે database query. એક request ના બધા spans નો **trace id** એક જ હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One click may pass through six services. If it takes 4 seconds, the logs of each service alone do not show which step was slow. A trace shows the whole chain on one timeline.',
        gu: 'એક click છ services માંથી પસાર થઈ શકે. તેમાં 4 seconds લાગે તો દરેક service ના અલગ logs પરથી કયું પગલું ધીમું હતું તે ખબર પડતી નથી. Trace આખી સાંકળ એક timeline પર બતાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A courier parcel has one tracking number. Every office scans it with a time. With that number you can see exactly where the parcel waited for two days.',
        gu: 'Courier parcel નો એક tracking number હોય છે. દરેક office તેને સમય સાથે scan કરે છે. તે number થી તમે બરાબર જોઈ શકો કે parcel બે દિવસ ક્યાં પડી રહ્યું.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The first service creates a trace id.', gu: 'પહેલી service trace id બનાવે છે.' },
        { en: 'Each call to another service carries it in the `traceparent` header. This is called **context propagation**.', gu: 'બીજી service ના દરેક call માં તે `traceparent` header માં સાથે જાય છે. આને **context propagation** કહે છે.' },
        { en: 'Every service sends its spans to a collector.', gu: 'દરેક service પોતાના spans collector ને મોકલે છે.' },
        { en: 'A tool such as Jaeger, Zipkin or Grafana Tempo joins them into one view.', gu: 'Jaeger, Zipkin કે Grafana Tempo જેવું tool તેમને એક view માં જોડે છે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: '**OpenTelemetry** is the common open standard for this. .NET already has the tracing classes built in: `ActivitySource` creates spans, and an `Activity` is one span.',
        gu: '**OpenTelemetry** આ માટેનું સામાન્ય open standard છે. .NET માં tracing ના classes પહેલેથી છે: `ActivitySource` spans બનાવે છે, અને `Activity` એટલે એક span.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Losing the context in a message queue. Put the trace id in the message headers yourself if the library does not.', gu: 'Message queue માં context ખોવાઈ જવો. Library ન કરતી હોય તો message headers માં trace id જાતે મૂકો.' },
        { en: 'Keeping 100% of traces in heavy production traffic. Use **sampling** to control the cost.', gu: 'ભારે production traffic માં 100% traces સાચવવા. ખર્ચ કાબૂમાં રાખવા **sampling** વાપરો.' },
        { en: 'Putting passwords, tokens or personal data in span tags.', gu: 'Span tags માં passwords, tokens કે personal data મૂકવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Read a trace timeline', gu: 'ઉદાહરણ 1: Trace ની timeline વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'This is a sample picture of what a tracing tool shows. Indented spans are children of the span above.',
        gu: 'Tracing tool શું બતાવે છે તેનું આ નમૂનાનું ચિત્ર છે. અંદર ખસેલા spans ઉપરના span ના બાળકો છે.',
      },
    },
    {
      type: 'code',
      code: `Trace 4bf92f35...  total 920 ms

gateway  GET /checkout        |##############################| 920 ms
  orders   create order         |############################  | 860 ms
    stock    reserve              |###                         |  90 ms
    payment  charge                  |#######################    | 710 ms
      database insert payment                               |#  |  30 ms`,
    },
    {
      type: 'p',
      text: {
        en: 'The problem is easy to see: most of the time is spent inside `payment`.',
        gu: 'સમસ્યા તરત દેખાય છે: મોટા ભાગનો સમય `payment` ની અંદર જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: The traceparent header', gu: 'ઉદાહરણ 2: traceparent header' } },
    {
      type: 'p',
      text: {
        en: 'This W3C standard header has four parts joined with `-`: version, trace id, parent span id and flags.',
        gu: 'આ W3C standard header માં `-` થી જોડેલા ચાર ભાગ છે: version, trace id, parent span id અને flags.',
      },
    },
    {
      type: 'code',
      code: `GET /stock/42 HTTP/1.1
Host: stock.example.com
traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01

version   : 00
trace id  : 4bf92f3577b34da6a3ce929d0e0e4736
parent id : 00f067aa0ba902b7
flags     : 01  (sampled)`,
    },
    { type: 'h', text: { en: 'Example 3: Create spans in C#', gu: 'ઉદાહરણ 3: C# માં spans બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'An `ActivityListener` plays the role of the collector here. A child span prints first because it finishes first.',
        gu: 'અહીં `ActivityListener` collector ની ભૂમિકા ભજવે છે. Child span પહેલાં print થાય છે કારણ કે તે પહેલાં પૂરો થાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Diagnostics;

using var listener = new ActivityListener
{
    ShouldListenTo = source => source.Name == "Shop.Orders",
    Sample = (ref ActivityCreationOptions<ActivityContext> options) => ActivitySamplingResult.AllData,
    ActivityStopped = span => Console.WriteLine($"{span.OperationName} (parent: {span.Parent?.OperationName ?? "none"})")
};
ActivitySource.AddActivityListener(listener);

var source = new ActivitySource("Shop.Orders");

using (var order = source.StartActivity("create order"))
{
    order?.SetTag("order.id", 101);

    using (source.StartActivity("reserve stock"))
    {
    }

    using (source.StartActivity("charge payment"))
    {
    }
}`,
      output: `reserve stock (parent: create order)
charge payment (parent: create order)
create order (parent: none)`,
    },
    { type: 'h', text: { en: 'Example 4: Continue a trace from a message', gu: 'ઉદાહરણ 4: Message પરથી trace આગળ ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'A consumer reads `traceparent` from a queue message and starts its span under the same trace.',
        gu: 'Consumer queue message માંથી `traceparent` વાંચે છે અને એ જ trace હેઠળ પોતાનો span શરૂ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Diagnostics;

using var listener = new ActivityListener
{
    ShouldListenTo = source => true,
    Sample = (ref ActivityCreationOptions<ActivityContext> options) => ActivitySamplingResult.AllData
};
ActivitySource.AddActivityListener(listener);

var headers = new Dictionary<string, string>
{
    ["traceparent"] = "00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01"
};

var parent = ActivityContext.Parse(headers["traceparent"], null);
var source = new ActivitySource("Shop.Email");

using var span = source.StartActivity("send email", ActivityKind.Consumer, parent);

Console.WriteLine($"Trace id: {span?.TraceId}");
Console.WriteLine($"Parent span id: {span?.ParentSpanId}");`,
      output: `Trace id: 4bf92f3577b34da6a3ce929d0e0e4736
Parent span id: 00f067aa0ba902b7`,
    },
    { type: 'h', text: { en: 'Example 5: OpenTelemetry in ASP.NET Core', gu: 'ઉદાહરણ 5: ASP.NET Core માં OpenTelemetry' } },
    {
      type: 'p',
      text: {
        en: 'Add the packages `OpenTelemetry.Extensions.Hosting`, `OpenTelemetry.Instrumentation.AspNetCore`, `OpenTelemetry.Instrumentation.Http` and `OpenTelemetry.Exporter.OpenTelemetryProtocol`. Incoming and outgoing HTTP calls are then traced automatically.',
        gu: '`OpenTelemetry.Extensions.Hosting`, `OpenTelemetry.Instrumentation.AspNetCore`, `OpenTelemetry.Instrumentation.Http` અને `OpenTelemetry.Exporter.OpenTelemetryProtocol` packages ઉમેરો. પછી આવતા અને જતા HTTP calls આપમેળે trace થાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Diagnostics;
using OpenTelemetry.Resources;
using OpenTelemetry.Trace;

var source = new ActivitySource("Shop.Orders");
var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenTelemetry()
    .ConfigureResource(resource => resource.AddService("orders-service"))
    .WithTracing(tracing => tracing
        .SetSampler(new ParentBasedSampler(new TraceIdRatioBasedSampler(0.1)))
        .AddSource("Shop.Orders")
        .AddAspNetCoreInstrumentation()
        .AddHttpClientInstrumentation()
        .AddOtlpExporter(options => options.Endpoint = new Uri("http://otel-collector:4317")));

var app = builder.Build();

app.MapPost("/orders", () =>
{
    using var span = source.StartActivity("validate order");
    span?.SetTag("order.items", 3);
    return Results.Ok(new { traceId = Activity.Current?.TraceId.ToString() });
});

app.Run();`,
    },
    {
      type: 'tip',
      text: {
        en: 'Return or log the trace id when an error happens. Support staff can then find the exact request in seconds.',
        gu: 'Error આવે ત્યારે trace id પાછો આપો કે log કરો. પછી support ટીમ તે જ request seconds માં શોધી શકે.',
      },
    },
  ],
  questions: [],
};

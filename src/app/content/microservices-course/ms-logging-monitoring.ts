import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-logging-monitoring',
  title: { en: 'Logging and Monitoring', gu: 'Logging અને Monitoring' },
  summary: { en: 'Record what each service does and get warned before users complain.', gu: 'દરેક service શું કરે છે તે નોંધો અને users ફરિયાદ કરે તે પહેલાં ચેતવણી મેળવો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **log** is a written record of one event. **Monitoring** is watching numbers, called **metrics**, over time and raising an **alert** when something is wrong. Together with traces they are called **observability**.',
        gu: '**Log** એ એક ઘટનાની લખેલી નોંધ છે. **Monitoring** એટલે **metrics** કહેવાતી સંખ્યાઓ પર સમય સાથે નજર રાખવી અને કંઈ ખોટું થાય ત્યારે **alert** આપવું. Traces સાથે મળીને આ બધાને **observability** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'You cannot attach a debugger to production, and with many services you cannot open a file on each server. All logs and metrics must come to **one central place** where you can search them.',
        gu: 'Production માં debugger જોડી શકાતું નથી, અને ઘણી services હોય ત્યારે દરેક server પર file ખોલી શકાતી નથી. બધા logs અને metrics **એક central જગ્યાએ** આવવા જોઈએ, જ્યાં તમે શોધી શકો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A car dashboard shows speed, fuel and temperature, and a warning light turns on in trouble. That is monitoring. The service book that says what was repaired and when is logging.',
        gu: 'Car નું dashboard speed, fuel અને temperature બતાવે છે, અને મુશ્કેલીમાં warning light ચાલુ થાય છે. તે monitoring છે. ક્યારે શું repair થયું તે લખેલી service book એ logging છે.',
      },
    },
    { type: 'h', text: { en: 'Log levels', gu: 'Log levels' } },
    {
      type: 'table',
      head: [
        { en: 'Level', gu: 'Level' },
        { en: 'Use it for', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: 'Debug', gu: 'Debug' }, { en: 'Details for developers, normally off in production.', gu: 'Developers માટે વિગત, production માં સામાન્ય રીતે બંધ.' }],
        [{ en: 'Information', gu: 'Information' }, { en: 'Normal business events.', gu: 'સામાન્ય business ઘટનાઓ.' }],
        [{ en: 'Warning', gu: 'Warning' }, { en: 'Something odd, but the work continued.', gu: 'કંઈક અજુગતું, પણ કામ ચાલુ રહ્યું.' }],
        [{ en: 'Error', gu: 'Error' }, { en: 'This operation failed.', gu: 'આ કામ નિષ્ફળ ગયું.' }],
        [{ en: 'Critical', gu: 'Critical' }, { en: 'The service itself cannot continue.', gu: 'Service પોતે આગળ ચાલી શકતી નથી.' }],
      ],
    },
    { type: 'h', text: { en: 'What to monitor', gu: 'શેના પર નજર રાખવી' } },
    {
      type: 'list',
      items: [
        { en: '**Latency**: how long requests take.', gu: '**Latency**: requests કેટલો સમય લે છે.' },
        { en: '**Traffic**: how many requests arrive.', gu: '**Traffic**: કેટલી requests આવે છે.' },
        { en: '**Errors**: how many fail.', gu: '**Errors**: કેટલી fail થાય છે.' },
        { en: '**Saturation**: how full CPU, memory, connections and queues are.', gu: '**Saturation**: CPU, memory, connections અને queues કેટલા ભરાયેલા છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Logging passwords, tokens, card numbers or full request bodies.', gu: 'Passwords, tokens, card numbers કે આખી request body log કરવી.' },
        { en: 'Joining text with `+` or `$` in log calls. You lose the named values that make search easy.', gu: 'Log call માં `+` કે `$` થી text જોડવું. તેનાથી શોધ સહેલી બનાવતી નામવાળી values ખોવાય છે.' },
        { en: 'Too many alerts. People start ignoring all of them. Alert on problems the user can feel.', gu: 'બહુ બધા alerts. લોકો બધાને અવગણવા લાગે છે. User અનુભવે તેવી સમસ્યા પર alert આપો.' },
        { en: 'Using a user id as a metric label. It creates millions of separate series.', gu: 'Metric label તરીકે user id વાપરવો. તેનાથી લાખો અલગ series બને છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Structured logging', gu: 'ઉદાહરણ 1: Structured logging' } },
    {
      type: 'p',
      text: {
        en: 'Names inside `{ }` are saved as separate fields, so later you can search for `OrderId = 101`.',
        gu: '`{ }` ની અંદરના નામ અલગ fields તરીકે save થાય છે, એટલે પછી તમે `OrderId = 101` શોધી શકો.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapPost("/orders/{id:int}/pay", (int id, decimal amount, ILogger<Program> logger) =>
{
    logger.LogInformation("Payment started for order {OrderId}, amount {Amount}", id, amount);

    if (amount <= 0)
    {
        logger.LogWarning("Rejected amount {Amount} for order {OrderId}", amount, id);
        return Results.BadRequest();
    }

    return Results.Ok();
});

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 2: JSON logs through configuration', gu: 'ઉદાહરણ 2: Configuration થી JSON logs' } },
    {
      type: 'p',
      text: {
        en: 'In containers, write logs to the console as JSON. A log collector reads them and sends them to the central store. This is `appsettings.json`.',
        gu: 'Containers માં logs console પર JSON તરીકે લખો. Log collector તેમને વાંચીને central store માં મોકલે છે. આ `appsettings.json` છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "Logging": {
    "LogLevel": {
      "Default": "Information",
      "Microsoft.AspNetCore": "Warning",
      "Microsoft.EntityFrameworkCore.Database.Command": "Warning"
    },
    "Console": {
      "FormatterName": "json",
      "FormatterOptions": {
        "IncludeScopes": true,
        "UseUtcTimestamp": true,
        "TimestampFormat": "yyyy-MM-ddTHH:mm:ss.fffZ "
      }
    }
  }
}`,
    },
    { type: 'h', text: { en: 'Example 3: A correlation id for every log', gu: 'ઉદાહરણ 3: દરેક log માટે correlation id' } },
    {
      type: 'p',
      text: {
        en: 'This middleware takes the id sent by the caller, or creates one, and adds it to all logs of the request using a **scope**. Forward the same header when you call other services.',
        gu: 'આ middleware caller એ મોકલેલો id લે છે, અથવા નવો બનાવે છે, અને **scope** થી તે request ના બધા logs માં ઉમેરે છે. બીજી services ને call કરો ત્યારે આ જ header આગળ મોકલો.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.Use(async (context, next) =>
{
    var sent = context.Request.Headers["X-Correlation-Id"].ToString();
    var id = Guid.TryParse(sent, out var parsed) ? parsed.ToString() : Guid.NewGuid().ToString();

    context.Response.Headers["X-Correlation-Id"] = id;

    var logger = context.RequestServices.GetRequiredService<ILogger<Program>>();

    using (logger.BeginScope(new Dictionary<string, object> { ["CorrelationId"] = id }))
    {
        await next(context);
    }
});

app.MapGet("/", (ILogger<Program> logger) =>
{
    logger.LogInformation("Home page requested");
    return "ok";
});

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 4: Health checks', gu: 'ઉદાહરણ 4: Health checks' } },
    {
      type: 'p',
      text: {
        en: '`/health/live` answers "is the process alive?". `/health/ready` answers "can it take traffic?" and runs only the checks tagged `ready`.',
        gu: '`/health/live` જવાબ આપે છે "process ચાલુ છે?". `/health/ready` જવાબ આપે છે "તે traffic લઈ શકે?" અને ફક્ત `ready` tag વાળી checks ચલાવે છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.Extensions.Diagnostics.HealthChecks;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHealthChecks()
    .AddCheck("disk", () =>
    {
        var drive = new DriveInfo(Path.GetPathRoot(AppContext.BaseDirectory)!);
        return drive.AvailableFreeSpace > 500_000_000
            ? HealthCheckResult.Healthy()
            : HealthCheckResult.Degraded("Low disk space");
    }, tags: ["ready"]);

var app = builder.Build();

app.MapHealthChecks("/health/live", new HealthCheckOptions { Predicate = _ => false });
app.MapHealthChecks("/health/ready", new HealthCheckOptions
{
    Predicate = check => check.Tags.Contains("ready")
});

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 5: Count metrics and watch the error rate', gu: 'ઉદાહરણ 5: Metrics ગણો અને error rate પર નજર રાખો' } },
    {
      type: 'p',
      text: {
        en: '.NET has `Meter` and `Counter` built in. Here a `MeterListener` collects the numbers. In production, OpenTelemetry sends them to a tool such as Prometheus or Grafana, where the alert rule lives.',
        gu: '.NET માં `Meter` અને `Counter` પહેલેથી છે. અહીં `MeterListener` સંખ્યાઓ ભેગી કરે છે. Production માં OpenTelemetry તેમને Prometheus કે Grafana જેવા tool માં મોકલે છે, જ્યાં alert rule હોય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Diagnostics.Metrics;

long total = 0;
long failed = 0;

using var listener = new MeterListener();
listener.InstrumentPublished = (instrument, l) =>
{
    if (instrument.Meter.Name == "Shop.Orders")
    {
        l.EnableMeasurementEvents(instrument);
    }
};
listener.SetMeasurementEventCallback<long>((instrument, value, tags, state) =>
{
    total += value;

    foreach (var tag in tags)
    {
        if (tag.Key == "result" && (string?)tag.Value == "failed")
        {
            failed += value;
        }
    }
});
listener.Start();

using var meter = new Meter("Shop.Orders");
var orders = meter.CreateCounter<long>("shop.orders");

for (int i = 1; i <= 20; i++)
{
    string result = i % 5 == 0 ? "failed" : "ok";
    orders.Add(1, new KeyValuePair<string, object?>("result", result));
}

long errorPercent = failed * 100 / total;
Console.WriteLine($"Orders: {total}, failed: {failed}, error rate: {errorPercent}%");
Console.WriteLine(errorPercent > 5 ? "ALERT: error rate is above 5%" : "All good");`,
      output: `Orders: 20, failed: 4, error rate: 20%
ALERT: error rate is above 5%`,
    },
    {
      type: 'tip',
      text: {
        en: 'Every alert should say what is wrong and what to check first. An alert that needs no action should be removed.',
        gu: 'દરેક alert માં શું ખોટું છે અને પહેલાં શું ચકાસવું તે લખો. જે alert માટે કંઈ કરવાનું ન હોય તે કાઢી નાખો.',
      },
    },
  ],
  questions: [],
};

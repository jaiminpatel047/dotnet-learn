import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'background-services',
  title: { en: 'Background services', gu: 'Background services' },
  summary: {
    en: 'Run jobs quietly while your application serves users.',
    gu: 'Application users ને સેવા આપે ત્યારે પાછળ ચૂપચાપ કામ ચલાવો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'In a restaurant, waiters serve customers while someone in the back washes dishes. A **background service** is that helper: it works without any user clicking anything. Examples are sending emails, cleaning old files and making nightly reports.',
        gu: 'Restaurant માં waiter ગ્રાહકને પીરસે ત્યારે પાછળ કોઈ વાસણ ધોતું હોય. **Background service** એ જ સહાયક છે: user કંઈ click કર્યા વગર તે કામ કરે. જેમ કે email મોકલવા, જૂની file સાફ કરવી અને રાત્રે report બનાવવા.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'A user should not wait 10 seconds on a web page while an email is being sent. Put the slow job aside, answer the user at once, and let the helper finish the job. Some jobs have no user at all, for example a cleanup every hour.',
        gu: 'Email મોકલાય ત્યાં સુધી user ને web page પર 10 second રાહ ન જોવડાવાય. ધીમું કામ બાજુ પર મૂકો, user ને તરત જવાબ આપો, અને કામ સહાયકને કરવા દો. કેટલાંક કામમાં user હોતો જ નથી, જેમ કે દર કલાકની સફાઈ.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '`BackgroundService` gives you the `ExecuteAsync` method.', gu: '`BackgroundService` તમને `ExecuteAsync` method આપે છે.' },
        { en: '`AddHostedService` starts it with the application.', gu: '`AddHostedService` તેને application સાથે શરૂ કરે છે.' },
        { en: '`stoppingToken` tells it that the application is shutting down.', gu: '`stoppingToken` જણાવે છે કે application બંધ થઈ રહી છે.' },
        { en: '`PeriodicTimer` waits between rounds without blocking a thread.', gu: '`PeriodicTimer` thread રોક્યા વગર બે ચક્કર વચ્ચે રાહ જુએ છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Kind of job', gu: 'કામનો પ્રકાર' },
        { en: 'Good choice', gu: 'સારી પસંદગી' },
      ],
      rows: [
        [
          { en: 'Repeat every few minutes', gu: 'થોડી થોડી minute એ ફરી' },
          { en: '`BackgroundService` with `PeriodicTimer`', gu: '`PeriodicTimer` સાથે `BackgroundService`' },
        ],
        [
          { en: 'Process items as they arrive', gu: 'Item આવે તેમ process' },
          { en: '`BackgroundService` with a `Channel`', gu: '`Channel` સાથે `BackgroundService`' },
        ],
        [
          { en: 'Must survive restarts, with retries and a dashboard', gu: 'Restart પછી પણ રહે, retry અને dashboard સાથે' },
          { en: 'Hangfire or Quartz.NET', gu: 'Hangfire કે Quartz.NET' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Scoped services inside a background service', gu: 'Background service માં scoped service' } },
    {
      type: 'p',
      text: {
        en: 'A background service lives as long as the application. A `DbContext` is **scoped**, so create a new scope for every round and close it when the round ends.',
        gu: 'Background service application જેટલું લાંબું જીવે છે. `DbContext` **scoped** છે, એટલે દરેક ચક્કર માટે નવો scope બનાવો અને ચક્કર પૂરું થાય ત્યારે બંધ કરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Not catching errors inside the loop. By default an unhandled exception **stops the whole application**.', gu: 'Loop ની અંદર error catch ન કરવો. Default રીતે ન પકડાયેલું exception **આખી application બંધ કરે**.' },
        { en: 'Ignoring `stoppingToken`, so shutdown hangs.', gu: '`stoppingToken` ને અવગણવો, જેથી shutdown અટકી પડે.' },
        { en: 'Using `Thread.Sleep` instead of `await`.', gu: '`await` ને બદલે `Thread.Sleep` વાપરવું.' },
        { en: 'Running on two servers and forgetting that the job then runs twice.', gu: 'બે server પર ચલાવવું અને ભૂલી જવું કે કામ બે વાર થશે.' },
        { en: 'Keeping important jobs only in memory. A restart loses them.', gu: 'અગત્યના કામ ફક્ત memory માં રાખવા. Restart થતાં ખોવાઈ જાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A timer that ticks three times', gu: 'ઉદાહરણ 1: ત્રણ વાર ટકોરા મારતો timer' } },
    {
      type: 'p',
      text: {
        en: 'First learn the timer alone. It waits for each tick, and we leave the loop after three.',
        gu: 'પહેલાં એકલો timer શીખો. તે દરેક tick ની રાહ જુએ છે, અને ત્રણ પછી આપણે loop છોડીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using var timer = new PeriodicTimer(TimeSpan.FromMilliseconds(200));
int count = 0;

while (await timer.WaitForNextTickAsync())
{
    count++;
    Console.WriteLine($"Drink water! ({count})");

    if (count == 3)
    {
        break;
    }
}`,
      output: `Drink water! (1)
Drink water! (2)
Drink water! (3)`,
    },
    { type: 'h', text: { en: 'Example 2: Your first BackgroundService', gu: 'ઉદાહરણ 2: પહેલી BackgroundService' } },
    {
      type: 'p',
      text: {
        en: 'The same timer now lives inside a service that the host starts. To keep the demo short, the service stops the application after two reminders.',
        gu: 'એ જ timer હવે host શરૂ કરે તેવી service ની અંદર છે. Demo ટૂંકો રાખવા service બે reminder પછી application બંધ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.Extensions.Hosting@10.0.0
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

var builder = Host.CreateApplicationBuilder(args);
builder.Logging.ClearProviders();
builder.Services.AddHostedService<ReminderService>();

await builder.Build().RunAsync();
Console.WriteLine("Application stopped");

class ReminderService(IHostApplicationLifetime lifetime) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromMilliseconds(200));

        for (int round = 1; round <= 2; round++)
        {
            await timer.WaitForNextTickAsync(stoppingToken);
            Console.WriteLine($"Reminder {round}");
        }

        lifetime.StopApplication();
    }
}`,
      output: `Reminder 1
Reminder 2
Application stopped`,
    },
    { type: 'h', text: { en: 'Example 3: A new scope for every round', gu: 'ઉદાહરણ 3: દરેક ચક્કરે નવો scope' } },
    {
      type: 'p',
      text: {
        en: '`Notebook` stands for a `DbContext`. Each round gets a fresh one and it is closed when the round ends.',
        gu: '`Notebook` અહીં `DbContext` ની જગ્યાએ છે. દરેક ચક્કરને નવી notebook મળે છે અને ચક્કર પૂરું થતાં બંધ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.Extensions.Hosting@10.0.0
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

var builder = Host.CreateApplicationBuilder(args);
builder.Logging.ClearProviders();
builder.Services.AddScoped<Notebook>();
builder.Services.AddHostedService<RoundService>();

await builder.Build().RunAsync();

class Notebook : IDisposable
{
    public void Write(int round)
    {
        Console.WriteLine($"Round {round}: writing");
    }

    public void Dispose()
    {
        Console.WriteLine("Notebook closed");
    }
}

class RoundService(IServiceScopeFactory scopeFactory, IHostApplicationLifetime lifetime) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        for (int round = 1; round <= 2; round++)
        {
            using (var scope = scopeFactory.CreateScope())
            {
                var notebook = scope.ServiceProvider.GetRequiredService<Notebook>();
                notebook.Write(round);
            }

            await Task.Delay(200, stoppingToken);
        }

        lifetime.StopApplication();
    }
}`,
      output: `Round 1: writing
Notebook closed
Round 2: writing
Notebook closed`,
    },
    { type: 'h', text: { en: 'Example 4: One failure must not stop the service', gu: 'ઉદાહરણ 4: એક નિષ્ફળતા service બંધ ન કરે' } },
    {
      type: 'p',
      text: {
        en: 'The second file is broken. The `try` is inside the loop, so the service reports it and carries on with the third.',
        gu: 'બીજી file ખરાબ છે. `try` loop ની અંદર છે, એટલે service તેની જાણ કરીને ત્રીજી file પર આગળ વધે છે.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.Extensions.Hosting@10.0.0
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;

var builder = Host.CreateApplicationBuilder(args);
builder.Logging.ClearProviders();
builder.Services.AddHostedService<ImportService>();

await builder.Build().RunAsync();

class ImportService(IHostApplicationLifetime lifetime) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        string[] files = ["january", "broken", "march"];

        foreach (string file in files)
        {
            try
            {
                await ImportAsync(file, stoppingToken);
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                Console.WriteLine($"Failed: {ex.Message}");
            }
        }

        lifetime.StopApplication();
    }

    private static async Task ImportAsync(string file, CancellationToken token)
    {
        await Task.Delay(50, token);

        if (file == "broken")
        {
            throw new InvalidDataException("broken file cannot be read");
        }

        Console.WriteLine($"Imported {file}");
    }
}`,
      output: `Imported january
Failed: broken file cannot be read
Imported march`,
    },
    { type: 'h', text: { en: 'Example 5: An email queue in a web app', gu: 'ઉદાહરણ 5: Web app માં email queue' } },
    {
      type: 'p',
      text: {
        en: 'The API only drops the address into a **Channel**, which is a safe queue, and answers at once. The background service takes addresses one by one and sends the email.',
        gu: 'API ફક્ત સરનામું **Channel** (સુરક્ષિત queue) માં નાખીને તરત જવાબ આપે છે. Background service એક પછી એક સરનામું લઈને email મોકલે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
using System.Threading.Channels;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton(Channel.CreateBounded<string>(100));
builder.Services.AddHostedService<EmailWorker>();
var app = builder.Build();

app.MapPost("/signup/{email}", async (string email, Channel<string> queue) =>
{
    await queue.Writer.WriteAsync(email);
    return Results.Accepted();
});

app.Run();

class EmailWorker(Channel<string> queue, ILogger<EmailWorker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        await foreach (var email in queue.Reader.ReadAllAsync(stoppingToken))
        {
            try
            {
                await Task.Delay(2000, stoppingToken);
                logger.LogInformation("Welcome email sent to {Email}", email);
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                logger.LogError(ex, "Could not send email to {Email}", email);
            }
        }
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: '`Results.Accepted()` means "I got your request and will do it soon".', gu: '`Results.Accepted()` એટલે "તમારી request મળી, થોડી વારમાં કામ થશે".' },
        { en: 'The bounded channel holds at most 100 items. Writers wait when it is full.', gu: 'Bounded channel વધુમાં વધુ 100 item રાખે. ભરાય ત્યારે લખનાર રાહ જુએ.' },
        { en: 'The queue is in memory, so waiting emails are lost on restart.', gu: 'Queue memory માં છે, એટલે restart થાય તો બાકી email ખોવાય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Every background loop needs two things: a way to stop, and a `try` that keeps it alive.',
        gu: 'દરેક background loop ને બે વસ્તુ જોઈએ: બંધ થવાની રીત, અને તેને ચાલુ રાખતું `try`.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the difference between `IHostedService` and `BackgroundService`?', gu: '`IHostedService` અને `BackgroundService` માં શું ફરક છે?' },
      a: {
        en: '`IHostedService` has `StartAsync` and `StopAsync`. `BackgroundService` is a base class that implements it, so you only write `ExecuteAsync` for long running work.',
        gu: '`IHostedService` માં `StartAsync` અને `StopAsync` છે. `BackgroundService` તેને implement કરતી base class છે, એટલે લાંબા કામ માટે ફક્ત `ExecuteAsync` લખવું પડે.',
      },
    },
    {
      q: { en: 'Why can you not inject a `DbContext` directly into a hosted service?', gu: 'Hosted service માં `DbContext` સીધું inject કેમ ન કરાય?' },
      a: {
        en: 'The hosted service is a singleton and `DbContext` is scoped. Create a scope with `IServiceScopeFactory` and take the context from it.',
        gu: 'Hosted service singleton છે અને `DbContext` scoped છે. `IServiceScopeFactory` થી scope બનાવીને તેમાંથી context લો.',
      },
    },
  ],
};

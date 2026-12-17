import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'zero-downtime',
  title: { en: 'Zero-Downtime Releases', gu: 'Downtime વગરના Releases' },
  summary: {
    en: 'Release new versions while users keep working, and go back quickly when something is wrong.',
    gu: 'Users કામ કરતા રહે તે દરમિયાન નવું version release કરો, અને કંઈ ખોટું થાય તો ઝડપથી પાછા ફરો.',
  },
  difficulty: 'Hard',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **zero-downtime release** replaces the running version without users seeing errors. The key fact: for some minutes, the **old and new versions run at the same time** and use the same database.',
        gu: '**Zero-downtime release** users ને error દેખાયા વગર ચાલતું version બદલે છે. મુખ્ય હકીકત: થોડી મિનિટો માટે **જૂનું અને નવું version સાથે ચાલે છે** અને એક જ database વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Teams that can release safely in the daytime release often, in small pieces, with less risk. This depends on how the **code and database are designed**, not only on the server tools.',
        gu: 'દિવસે સુરક્ષિત રીતે release કરી શકતી teams વારંવાર, નાના ટુકડામાં અને ઓછા જોખમે release કરે છે. આનો આધાર ફક્ત server tools પર નહીં, **code અને database ની design** પર છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'When a road is repaired, one lane stays open while the other is worked on. A new bridge is built beside the old one, traffic moves over, and only then the old bridge is removed.',
        gu: 'રસ્તાનું સમારકામ થાય ત્યારે એક lane ખુલ્લી રહે છે અને બીજી પર કામ ચાલે છે. નવો પુલ જૂનાની બાજુમાં બને છે, traffic ત્યાં ખસે છે, અને પછી જ જૂનો પુલ તોડાય છે.',
      },
    },
    { type: 'h', text: { en: 'Release strategies', gu: 'Release ની રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Strategy', gu: 'રીત' },
        { en: 'How it works', gu: 'કેવી રીતે ચાલે' },
        { en: 'Good and bad', gu: 'ફાયદો અને ગેરફાયદો' },
      ],
      rows: [
        [{ en: 'Rolling', gu: 'Rolling' }, { en: 'Replace servers one by one.', gu: 'Servers એક પછી એક બદલો.' }, { en: 'Cheap. Both versions serve traffic during the release.', gu: 'સસ્તું. Release દરમિયાન બંને versions traffic લે છે.' }],
        [{ en: 'Blue-green', gu: 'Blue-green' }, { en: 'Prepare a second full environment, then switch all traffic.', gu: 'બીજું આખું environment તૈયાર કરો, પછી બધો traffic ફેરવો.' }, { en: 'Instant switch back. Needs double the servers.', gu: 'તરત પાછા ફરી શકાય. બમણા servers જોઈએ.' }],
        [{ en: 'Canary', gu: 'Canary' }, { en: 'Send a small share, such as 5%, to the new version and watch.', gu: 'નવા version ને નાનો હિસ્સો, જેમ કે 5%, મોકલો અને જુઓ.' }, { en: 'Problems hit few users. Needs good monitoring.', gu: 'સમસ્યા થોડા users ને નડે. સારું monitoring જોઈએ.' }],
        [{ en: 'Feature flag', gu: 'Feature flag' }, { en: 'Deploy the code switched off, turn it on later.', gu: 'Code બંધ સ્થિતિમાં deploy કરો, પછી ચાલુ કરો.' }, { en: 'Separates deploy from release. Old flags must be removed.', gu: 'Deploy અને release અલગ થાય છે. જૂના flags કાઢવા પડે.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A simple canary in Nginx uses weights. Here about 1 of 20 requests goes to the new version:',
        gu: 'Nginx માં સાદો canary weights થી થાય છે. અહીં આશરે 20 માંથી 1 request નવા version પર જાય છે:',
      },
    },
    {
      type: 'code',
      code: `upstream shop {
    server 10.0.0.11:5000 weight=19;  # current version
    server 10.0.0.12:5000 weight=1;   # canary
}`,
    },
    { type: 'h', text: { en: 'Backward compatibility, step by step', gu: 'Backward compatibility, પગલું દર પગલું' } },
    {
      type: 'table',
      head: [
        { en: 'Change', gu: 'ફેરફાર' },
        { en: 'Safe?', gu: 'સુરક્ષિત?' },
      ],
      rows: [
        [{ en: 'Add an optional request field or a new response field', gu: 'Optional request field કે નવું response field ઉમેરવું' }, { en: 'Usually yes', gu: 'સામાન્ય રીતે હા' }],
        [{ en: 'Remove or rename a field, change its type', gu: 'Field કાઢવું, નામ કે type બદલવો' }, { en: 'No. Use a new API version.', gu: 'ના. નવું API version વાપરો.' }],
        [{ en: 'Add a nullable column or a column with a default', gu: 'Nullable column કે default વાળી column ઉમેરવી' }, { en: 'Yes', gu: 'હા' }],
        [{ en: 'Rename or drop a column in one step', gu: 'એક જ પગલામાં column નું નામ બદલવું કે કાઢવી' }, { en: 'No. Old code breaks at once.', gu: 'ના. જૂનો code તરત તૂટે.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'For breaking database changes use **expand and contract**:',
        gu: 'Database ના તોડી નાખે તેવા ફેરફાર માટે **expand and contract** વાપરો:',
      },
    },
    {
      type: 'list',
      items: [
        { en: '1. **Expand**: add the new column or table. Old code ignores it.', gu: '1. **Expand**: નવી column કે table ઉમેરો. જૂનો code તેને અવગણે છે.' },
        { en: '2. Release code that writes to **both** old and new, and still reads the old.', gu: '2. જૂનું અને નવું **બંને** લખતો અને હજી જૂનું વાંચતો code release કરો.' },
        { en: '3. Copy old data across in small batches (**backfill**).', gu: '3. જૂનો data નાના batches માં copy કરો (**backfill**).' },
        { en: '4. Release code that reads the new.', gu: '4. નવું વાંચતો code release કરો.' },
        { en: '5. **Contract**: later, when no old version can come back, stop writing and drop the old column.', gu: '5. **Contract**: પછીથી, જ્યારે જૂનું version પાછું આવવાનું ન હોય, ત્યારે લખવાનું બંધ કરો અને જૂની column કાઢો.' },
      ],
    },
    { type: 'h', text: { en: 'Rollback', gu: 'Rollback' } },
    {
      type: 'list',
      items: [
        { en: 'Fastest first: turn off the **flag**, then switch traffic back, then redeploy the previous package.', gu: 'સૌથી ઝડપી પહેલાં: **flag** બંધ કરો, પછી traffic પાછો ફેરવો, પછી પાછલું package ફરી deploy કરો.' },
        { en: 'Code rolls back easily; **data does not**. Keep database changes compatible so the old code still works without undoing them.', gu: 'Code સહેલાઈથી પાછો વળે; **data નહીં**. Database ના ફેરફાર compatible રાખો, જેથી તેને ઉલટાવ્યા વગર જૂનો code ચાલે.' },
        { en: 'Decide the rollback trigger **before** the release, for example "error rate above 2% for 5 minutes".', gu: 'Rollback ક્યારે કરવો તે release **પહેલાં** નક્કી કરો, જેમ કે "5 મિનિટ સુધી error rate 2% થી વધુ".' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Renaming a column in the same release as the code that uses the new name.', gu: 'નવું નામ વાપરતા code સાથે એ જ release માં column rename કરવી.' },
        { en: 'Stopping a server while requests or background jobs are still running.', gu: 'Requests કે background jobs ચાલુ હોય ત્યારે server બંધ કરવું.' },
        { en: 'Keeping sessions or files in the memory of one server.', gu: 'Sessions કે files એક જ server ની memory માં રાખવી.' },
        { en: 'Changing a message format so old consumers cannot read queued messages.', gu: 'Message નું format એવું બદલવું કે જૂના consumers queue માંના messages વાંચી ન શકે.' },
        { en: 'Hundreds of forgotten feature flags that nobody dares to remove.', gu: 'ભૂલાયેલા સેંકડો feature flags જેને કાઢવાની કોઈ હિંમત ન કરે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A feature flag with percentage rollout', gu: 'ઉદાહરણ 1: Percentage rollout વાળો feature flag' } },
    {
      type: 'p',
      text: {
        en: 'We turn a user id into a stable number from 0 to 99. The same user always gets the same answer, and raising the percentage only **adds** users. Do not use `GetHashCode` for strings here, because it changes every time the app starts.',
        gu: 'User id ને 0 થી 99 ની સ્થિર સંખ્યામાં ફેરવીએ છીએ. એ જ user ને હંમેશા એ જ જવાબ મળે છે, અને percentage વધારવાથી users ફક્ત **ઉમેરાય** છે. અહીં string માટે `GetHashCode` ન વાપરો, કારણ કે app ચાલુ થાય ત્યારે દર વખતે તે બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Buffers.Binary;
using System.Security.Cryptography;
using System.Text;

string[] users = Enumerable.Range(1, 1000).Select(i => $"user-{i}").ToArray();

var at10 = users.Where(u => IsOn("new-checkout", u, 10)).ToHashSet();
var at50 = users.Where(u => IsOn("new-checkout", u, 50)).ToHashSet();

Console.WriteLine($"0% enables nobody: {!users.Any(u => IsOn("new-checkout", u, 0))}");
Console.WriteLine($"100% enables everybody: {users.All(u => IsOn("new-checkout", u, 100))}");
Console.WriteLine($"10% users stay in at 50%: {at10.IsSubsetOf(at50)}");
Console.WriteLine($"Same answer every time: {IsOn("new-checkout", "user-7", 50) == IsOn("new-checkout", "user-7", 50)}");

static bool IsOn(string flag, string userId, int percent)
{
    byte[] hash = SHA256.HashData(Encoding.UTF8.GetBytes($"{flag}:{userId}"));
    uint bucket = BinaryPrimitives.ReadUInt32BigEndian(hash) % 100;
    return bucket < percent;
}`,
      output: `0% enables nobody: True
100% enables everybody: True
10% users stay in at 50%: True
Same answer every time: True`,
    },
    {
      type: 'p',
      text: {
        en: 'In a real app keep the percentage in configuration or a database so you can change it without deploying. Microsoft also offers the `Microsoft.FeatureManagement` library for this.',
        gu: 'સાચી app માં percentage configuration કે database માં રાખો, જેથી deploy વગર બદલી શકાય. આ માટે Microsoft ની `Microsoft.FeatureManagement` library પણ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Old and new clients with one API', gu: 'ઉદાહરણ 2: એક API સાથે જૂના અને નવા clients' } },
    {
      type: 'p',
      text: {
        en: 'We add `Currency` to an order. Old requests do not send it, so it gets a default. Old clients receive the new field and simply ignore it.',
        gu: 'Order માં `Currency` ઉમેરીએ છીએ. જૂની requests તે મોકલતી નથી, એટલે default મળે છે. જૂના clients ને નવું field મળે છે અને તે તેને અવગણે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;

var options = JsonSerializerOptions.Web;

// old client calls the new server
var request = JsonSerializer.Deserialize<NewOrder>("""{"amount":500}""", options)!;
Console.WriteLine($"New server reads: {request.Amount} {request.Currency}");

// new server answers an old client
string response = JsonSerializer.Serialize(new NewOrder { Amount = 500, Currency = "USD" }, options);
Console.WriteLine($"New server sends: {response}");

var old = JsonSerializer.Deserialize<OldOrder>(response, options)!;
Console.WriteLine($"Old client reads: {old.Amount}");

class OldOrder
{
    public decimal Amount { get; set; }
}

class NewOrder
{
    public decimal Amount { get; set; }
    public string Currency { get; set; } = "INR";
}`,
      output: `New server reads: 500 INR
New server sends: {"amount":500,"currency":"USD"}
Old client reads: 500`,
    },
    {
      type: 'p',
      text: {
        en: 'Notice the danger: the old client reads 500 and does not know it is USD. A field that **changes the meaning** of old data is a breaking change even though no code crashes.',
        gu: 'જોખમ પર ધ્યાન આપો: જૂનો client 500 વાંચે છે પણ તેને ખબર નથી કે તે USD છે. જૂના data નો **અર્થ બદલતું** field, code crash ન થાય તો પણ, breaking change છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Rename a column with expand and contract', gu: 'ઉદાહરણ 3: Expand and contract થી column rename કરો' } },
    {
      type: 'p',
      text: {
        en: 'We want `Mobile` instead of `Phone`. This script shows the expand and backfill steps. The old column stays, so the old version keeps working.',
        gu: 'આપણને `Phone` ને બદલે `Mobile` જોઈએ છે. આ script expand અને backfill નાં પગલાં બતાવે છે. જૂની column રહે છે, એટલે જૂનું version ચાલતું રહે છે.',
      },
    },
    {
      type: 'code',
      code: `SET NOCOUNT ON;

CREATE TABLE dbo.Contacts (Id int IDENTITY PRIMARY KEY, Phone varchar(20) NULL);
INSERT INTO dbo.Contacts (Phone) VALUES ('11111'), ('22222'), ('33333'), (NULL);
GO
-- 1. expand
ALTER TABLE dbo.Contacts ADD Mobile varchar(20) NULL;
GO
-- 3. backfill in small batches to keep locks short
DECLARE @rows int = 1, @batch int = 0;

WHILE @rows > 0
BEGIN
    UPDATE TOP (2) dbo.Contacts
    SET Mobile = Phone
    WHERE Mobile IS NULL AND Phone IS NOT NULL;

    SET @rows = @@ROWCOUNT;

    IF @rows > 0
    BEGIN
        SET @batch += 1;
        PRINT CONCAT('Batch ', @batch, ': ', @rows, ' rows');
    END
END
GO
SELECT COUNT(*) AS NotCopied
FROM dbo.Contacts
WHERE Phone IS NOT NULL AND (Mobile IS NULL OR Mobile <> Phone);`,
      output: `Batch 1: 2 rows
Batch 2: 1 rows
NotCopied
0`,
    },
    {
      type: 'p',
      text: {
        en: 'Step 2 happens in code **before** the backfill: every insert and update writes both columns. Without that, rows changed during the copy become different.',
        gu: 'પગલું 2 code માં backfill **પહેલાં** થાય છે: દરેક insert અને update બંને columns લખે છે. તે વગર copy દરમિયાન બદલાયેલી rows અલગ પડી જાય.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Health checks and graceful shutdown', gu: 'ઉદાહરણ 4: Health checks અને graceful shutdown' } },
    {
      type: 'p',
      text: {
        en: 'The load balancer asks "are you **ready**?" before sending traffic. **Liveness** only asks whether the process works. On shutdown we first report not ready, wait for the balancer to notice, then stop.',
        gu: 'Load balancer traffic મોકલતાં પહેલાં પૂછે છે "તમે **ready** છો?". **Liveness** ફક્ત process ચાલે છે કે નહીં તે પૂછે છે. Shutdown વખતે પહેલાં "ready નથી" કહીએ, balancer ને ખબર પડવાની રાહ જોઈએ, પછી બંધ થઈએ.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Diagnostics.HealthChecks;
using Microsoft.Extensions.Diagnostics.HealthChecks;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton<DrainState>();
builder.Services.AddHostedService<DrainService>();
builder.Services.AddHealthChecks()
    .AddCheck<DrainState>("drain", tags: ["ready"]);

// time allowed for running requests to finish
builder.Services.Configure<HostOptions>(o => o.ShutdownTimeout = TimeSpan.FromSeconds(30));

var app = builder.Build();

app.MapHealthChecks("/health/live", new HealthCheckOptions { Predicate = _ => false });
app.MapHealthChecks("/health/ready", new HealthCheckOptions
{
    Predicate = check => check.Tags.Contains("ready")
});

app.Run();

public class DrainState : IHealthCheck
{
    public volatile bool Draining;

    public Task<HealthCheckResult> CheckHealthAsync(
        HealthCheckContext context, CancellationToken cancellationToken = default)
    {
        return Task.FromResult(Draining
            ? HealthCheckResult.Unhealthy("Shutting down")
            : HealthCheckResult.Healthy());
    }
}

public class DrainService(DrainState state) : IHostedLifecycleService
{
    public async Task StoppingAsync(CancellationToken cancellationToken)
    {
        state.Draining = true;
        await Task.Delay(TimeSpan.FromSeconds(10), cancellationToken);
    }

    public Task StartingAsync(CancellationToken cancellationToken) => Task.CompletedTask;
    public Task StartAsync(CancellationToken cancellationToken) => Task.CompletedTask;
    public Task StartedAsync(CancellationToken cancellationToken) => Task.CompletedTask;
    public Task StopAsync(CancellationToken cancellationToken) => Task.CompletedTask;
    public Task StoppedAsync(CancellationToken cancellationToken) => Task.CompletedTask;
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The 10-second wait must be longer than the check interval of your load balancer, and shorter than `ShutdownTimeout`.', gu: '10 second ની રાહ load balancer ના check interval થી લાંબી અને `ShutdownTimeout` થી ટૂંકી હોવી જોઈએ.' },
        { en: 'Be careful about putting the database in the readiness check: if it blinks, every server is removed at once.', gu: 'Readiness check માં database મૂકતાં સાવચેત રહો: તે ક્ષણ માટે અટકે તો બધા servers એકસાથે બહાર થઈ જાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Let the numbers decide a canary', gu: 'ઉદાહરણ 5: Canary નો નિર્ણય આંકડાથી લો' } },
    {
      type: 'p',
      text: {
        en: 'We compare the canary with the current version over the same period. With too few requests we wait. If the error rate is clearly worse we roll back, otherwise we increase the share.',
        gu: 'એક જ સમયગાળા માટે canary ને હાલના version સાથે સરખાવીએ છીએ. Requests બહુ ઓછી હોય તો રાહ જોઈએ. Error rate સ્પષ્ટ ખરાબ હોય તો rollback કરીએ, નહીં તો હિસ્સો વધારીએ.',
      },
    },
    {
      type: 'code',
      code: `var current = new Sample(Requests: 20000, Errors: 100);

(string Step, Sample Canary)[] runs =
[
    ("5%",  new Sample(200, 1)),
    ("5%",  new Sample(1000, 6)),
    ("25%", new Sample(5000, 30)),
    ("50%", new Sample(10000, 420))
];

foreach (var (step, canary) in runs)
{
    string decision = Decide(current, canary);
    Console.WriteLine($"{step}: {canary.Errors}/{canary.Requests} errors -> {decision}");

    if (decision == "ROLLBACK")
    {
        break;
    }
}

static string Decide(Sample current, Sample canary)
{
    if (canary.Requests < 500)
    {
        return "WAIT";
    }

    // allow 0.5 percentage points of normal noise
    return canary.ErrorRate > current.ErrorRate + 0.005 ? "ROLLBACK" : "PROMOTE";
}

record Sample(int Requests, int Errors)
{
    public double ErrorRate => (double)Errors / Requests;
}`,
      output: `5%: 1/200 errors -> WAIT
5%: 6/1000 errors -> PROMOTE
25%: 30/5000 errors -> PROMOTE
50%: 420/10000 errors -> ROLLBACK`,
    },
    {
      type: 'p',
      text: {
        en: 'Also watch response time and business numbers such as completed orders. A release can be error-free and still stop people from buying.',
        gu: 'Response time અને પૂરા થયેલા orders જેવા business આંકડા પણ જુઓ. Release માં કોઈ error ન હોય તો પણ લોકો ખરીદી ન કરી શકે એવું બની શકે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Before every release ask: "Can the previous version still run against this database?" If the answer is no, split the change.',
        gu: 'દરેક release પહેલાં પૂછો: "પાછલું version હજી આ database સાથે ચાલી શકે?" જવાબ ના હોય તો ફેરફારના ભાગ પાડો.',
      },
    },
  ],
  questions: [],
};

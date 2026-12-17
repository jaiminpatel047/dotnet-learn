import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-distributed',
  title: { en: 'Redis and Distributed Caching', gu: 'Redis અને Distributed Caching' },
  summary: {
    en: 'Share a cache between servers, avoid stampedes, use locks carefully and survive when Redis is down.',
    gu: 'Servers વચ્ચે cache વહેંચો, stampede ટાળો, lock સાવચેતીથી વાપરો અને Redis બંધ હોય તો પણ ટકી રહો.',
  },
  difficulty: 'Hard',
  minutes: 32,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Redis** is a very fast server that keeps data mainly in memory as key and value pairs. A **distributed cache** is a cache outside your app, so that all copies of the app see the same cached data.',
        gu: '**Redis** એ ખૂબ ઝડપી server છે, જે data મુખ્યત્વે memory માં key અને value ની જોડી તરીકે રાખે છે. **Distributed cache** એટલે તમારી app ની બહારનું cache, જેથી app ની બધી નકલો એક જ cached data જુએ.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'With 5 copies of an app, each has its own memory cache. A user may see the new price from one copy and the old price from another. A shared cache fixes that, but it also adds a network call and one more thing that can fail.',
        gu: 'App ની 5 નકલો હોય તો દરેકનું પોતાનું memory cache હોય. User ને એક નકલ પાસેથી નવી price અને બીજી પાસેથી જૂની price દેખાઈ શકે. Shared cache તે સુધારે છે, પણ સાથે એક network call અને બગડી શકે તેવી એક વધારાની વસ્તુ ઉમેરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Memory cache is a notepad on each clerk\'s own desk. Redis is the **whiteboard in the middle of the office**: everyone reads the same thing, but you must walk to it, and if the room is locked you go back to the record room (the database).',
        gu: 'Memory cache એટલે દરેક clerk ના પોતાના ટેબલ પરની નોંધપોથી. Redis એટલે **office વચ્ચેનું whiteboard**: બધા એક જ લખાણ વાંચે, પણ ત્યાં સુધી ચાલવું પડે, અને રૂમ બંધ હોય તો record room (database) માં જવું પડે.',
      },
    },
    { type: 'h', text: { en: 'Cache-aside step by step', gu: 'Cache-aside પગલે પગલે' } },
    {
      type: 'list',
      items: [
        { en: 'Read the key from Redis. If it is there, return it.', gu: 'Redis માંથી key વાંચો. મળે તો પાછું આપો.' },
        { en: 'If not, read from the database.', gu: 'ન મળે તો database માંથી વાંચો.' },
        { en: 'Write it to Redis **with an expiry**.', gu: 'તેને **expiry સાથે** Redis માં લખો.' },
        { en: 'On update, change the database first and then **delete** the key. Do not try to patch the cached value.', gu: 'Update વખતે પહેલાં database બદલો, પછી key **delete** કરો. Cached value ને સુધારવાનો પ્રયત્ન ન કરો.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'There is still a small window: a slow reader can write an old value just after you deleted the key. The expiry time is your safety net, so never skip it.',
        gu: 'છતાં એક નાની ખામી રહે છે: ધીમો reader તમે key delete કર્યા પછી તરત જૂની value લખી શકે. Expiry સમય તમારી સલામતી જાળ છે, એટલે તેને કદી ન છોડો.',
      },
    },
    { type: 'h', text: { en: 'Expiry and eviction', gu: 'Expiry અને eviction' } },
    {
      type: 'list',
      items: [
        { en: '**TTL** (time to live) removes a key after a set time.', gu: '**TTL** (time to live) નક્કી સમય પછી key કાઢે છે.' },
        { en: 'Add a little random **jitter** to the TTL, so that thousands of keys do not expire in the same second.', gu: 'TTL માં થોડો random **jitter** ઉમેરો, જેથી હજારો keys એક જ second માં expire ન થાય.' },
        { en: '**Eviction** happens when memory is full. The `maxmemory-policy` setting decides what goes; `allkeys-lru` is a common choice for a pure cache.', gu: 'Memory ભરાય ત્યારે **eviction** થાય છે. શું નીકળશે તે `maxmemory-policy` setting નક્કી કરે છે; ફક્ત cache માટે `allkeys-lru` સામાન્ય પસંદગી છે.' },
      ],
    },
    { type: 'h', text: { en: 'Three cache problems', gu: 'Cache ની ત્રણ સમસ્યા' } },
    {
      type: 'table',
      head: [
        { en: 'Problem', gu: 'સમસ્યા' },
        { en: 'What happens', gu: 'શું થાય' },
        { en: 'Cure', gu: 'ઉપાય' },
      ],
      rows: [
        [
          { en: 'Stampede', gu: 'Stampede' },
          { en: 'A hot key expires and many requests hit the database together.', gu: 'લોકપ્રિય key expire થાય અને ઘણી requests એકસાથે database પર તૂટી પડે.' },
          { en: 'Let one request load it (lock or `HybridCache`).', gu: 'એક જ request ને load કરવા દો (lock કે `HybridCache`).' },
        ],
        [
          { en: 'Penetration', gu: 'Penetration' },
          { en: 'Requests for ids that do not exist always miss.', gu: 'જે id છે જ નહીં તેની requests હંમેશા miss થાય.' },
          { en: 'Cache "not found" for a short time.', gu: '"Not found" ને થોડા સમય માટે cache કરો.' },
        ],
        [
          { en: 'Avalanche', gu: 'Avalanche' },
          { en: 'Very many keys expire at once, or Redis restarts empty.', gu: 'ઘણી બધી keys એકસાથે expire થાય, કે Redis ખાલી restart થાય.' },
          { en: 'TTL jitter, warm-up and a limit on database calls.', gu: 'TTL jitter, પહેલેથી ભરવું (warm-up) અને database calls પર મર્યાદા.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Distributed locks', gu: 'Distributed locks' } },
    {
      type: 'p',
      text: {
        en: 'The C# `lock` keyword protects only one process. A **distributed lock** in Redis is a key written only if it does not exist (`SET key value NX PX time`). The value identifies the owner, and only the owner may delete it. The expiry frees the lock if the owner crashes.',
        gu: 'C# નો `lock` keyword ફક્ત એક process ને સાચવે છે. Redis માં **distributed lock** એટલે એવી key જે ન હોય તો જ લખાય (`SET key value NX PX time`). Value માલિકની ઓળખ છે, અને માલિક જ તેને delete કરી શકે. માલિક crash થાય તો expiry lock છોડાવે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'A Redis lock can expire while the owner is still working, for example after a long pause. Use it to **avoid double work**. Where double work would be harmful, such as money, also protect it in the database with a unique constraint or a version column.',
        gu: 'માલિક હજી કામ કરતો હોય ત્યારે પણ Redis lock expire થઈ શકે, જેમ કે લાંબા pause પછી. તેને **બેવડું કામ ટાળવા** વાપરો. જ્યાં બેવડું કામ નુકસાન કરે, જેમ કે પૈસા, ત્યાં database માં unique constraint કે version column થી પણ રક્ષણ કરો.',
      },
    },
    { type: 'h', text: { en: 'What if Redis is down?', gu: 'Redis બંધ હોય તો?' } },
    {
      type: 'list',
      items: [
        { en: 'A cache is a helper. If it fails, **read from the database** and log a warning.', gu: 'Cache મદદગાર છે. તે fail થાય તો **database માંથી વાંચો** અને warning log કરો.' },
        { en: 'Use **short timeouts**. Waiting 5 seconds for a cache is worse than having no cache.', gu: '**ટૂંકા timeout** રાખો. Cache માટે 5 second રાહ જોવી એ cache ન હોવા કરતાં ખરાબ છે.' },
        { en: 'Check that the database can bear the load without the cache, or limit the traffic.', gu: 'Cache વગર database ભાર સહી શકે છે તે ચકાસો, કે traffic મર્યાદિત કરો.' },
        { en: 'If Redis holds sessions or locks, decide in advance whether to refuse the request or continue.', gu: 'Redis માં sessions કે locks હોય, તો request નકારવી કે ચાલુ રાખવી તે પહેલેથી નક્કી કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Creating a new `ConnectionMultiplexer` for every request. Create one and share it.', gu: 'દરેક request માટે નવો `ConnectionMultiplexer` બનાવવો. એક બનાવો અને વહેંચો.' },
        { en: 'Running `KEYS *` on production. It blocks the server; use `SCAN`.', gu: 'Production પર `KEYS *` ચલાવવું. તે server ને રોકી દે છે; `SCAN` વાપરો.' },
        { en: 'Very large values. Every read must carry them over the network.', gu: 'ખૂબ મોટી values. દરેક read માં તે network પરથી લાવવી પડે.' },
        { en: 'Leaving Redis open to the network without a password and TLS.', gu: 'Password અને TLS વગર Redis ને network પર ખુલ્લું રાખવું.' },
        { en: 'Keys without a tenant or user part, so one customer sees another\'s data.', gu: 'Tenant કે user વગરની keys, એટલે એક customer ને બીજાનો data દેખાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: See and stop a stampede', gu: 'ઉદાહરણ 1: Stampede જુઓ અને રોકો' } },
    {
      type: 'p',
      text: {
        en: 'Ten requests arrive for the same missing key. Without protection the database is called ten times. By sharing one running task per key it is called once.',
        gu: 'એક જ ન મળતી key માટે દસ requests આવે છે. રક્ષણ વગર database ને દસ વાર call થાય છે. દરેક key માટે એક ચાલતું task વહેંચવાથી એક જ વાર થાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Collections.Concurrent;

var databaseCalls = 0;
var gate = new TaskCompletionSource(); // holds the "database" until all requests have arrived

var plain = Enumerable.Range(1, 10).Select(_ => LoadAsync()).ToList();
gate.SetResult();
await Task.WhenAll(plain);
Console.WriteLine($"without protection: {databaseCalls} database calls");

databaseCalls = 0;
gate = new TaskCompletionSource();
var running = new ConcurrentDictionary<string, Lazy<Task<string>>>();

var shared = Enumerable.Range(1, 10)
    .Select(_ => running.GetOrAdd("product:1", _ => new Lazy<Task<string>>(LoadAsync)).Value)
    .ToList();
gate.SetResult();
var results = await Task.WhenAll(shared);
running.TryRemove("product:1", out _);

Console.WriteLine($"with one shared load: {databaseCalls} database call");
Console.WriteLine($"all got: {results.Distinct().Single()}");

async Task<string> LoadAsync()
{
    Interlocked.Increment(ref databaseCalls);
    await gate.Task;
    return "Pen";
}`,
      output: `without protection: 10 database calls
with one shared load: 1 database call
all got: Pen`,
    },
    {
      type: 'p',
      text: {
        en: 'This protects one server only. With 5 servers the database gets at most 5 calls, which is usually fine.',
        gu: 'આ ફક્ત એક server નું રક્ષણ કરે છે. 5 servers હોય તો database ને વધુમાં વધુ 5 calls મળે, જે સામાન્ય રીતે ચાલે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Keep working when the cache fails', gu: 'ઉદાહરણ 2: Cache fail થાય તો પણ કામ ચાલુ રાખો' } },
    {
      type: 'p',
      text: {
        en: 'Wrap the cache so that an error becomes a miss. Here a fake cache can be switched off to show the effect.',
        gu: 'Cache ને એવી રીતે wrap કરો કે error પણ miss ગણાય. અહીં અસર બતાવવા નકલી cache ને બંધ કરી શકાય છે.',
      },
    },
    {
      type: 'code',
      code: `var cache = new FakeCache();

Console.WriteLine(GetPrice("pen"));
Console.WriteLine(GetPrice("pen"));
cache.IsDown = true;
Console.WriteLine(GetPrice("pen"));

string GetPrice(string name)
{
    var key = $"price:{name}";
    try
    {
        var cached = cache.Get(key);
        if (cached is not null)
        {
            return $"{cached} (from cache)";
        }
    }
    catch (TimeoutException)
    {
        return $"{FromDatabase()} (from database, cache is down)";
    }

    var value = FromDatabase();
    cache.Set(key, value);
    return $"{value} (from database)";
}

string FromDatabase()
{
    return "10";
}

public class FakeCache
{
    private readonly Dictionary<string, string> items = new();

    public bool IsDown { get; set; }

    public string? Get(string key)
    {
        if (IsDown)
        {
            throw new TimeoutException();
        }

        return items.GetValueOrDefault(key);
    }

    public void Set(string key, string value)
    {
        items[key] = value;
    }
}`,
      output: `10 (from database)
10 (from cache)
10 (from database, cache is down)`,
    },
    { type: 'h', text: { en: 'Example 3: Cache-aside with Redis', gu: 'ઉદાહરણ 3: Redis સાથે cache-aside' } },
    {
      type: 'p',
      text: {
        en: 'A web API with `StackExchange.Redis`. It needs a Redis server on `localhost:6379`, but the app starts and answers even without one. It uses a short timeout, TTL jitter and deletes the key after an update.',
        gu: '`StackExchange.Redis` સાથેની web API. તેને `localhost:6379` પર Redis server જોઈએ, પણ server વગર પણ app શરૂ થાય છે અને જવાબ આપે છે. તે ટૂંકો timeout અને TTL jitter વાપરે છે, અને update પછી key delete કરે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package StackExchange.Redis@2.*

using StackExchange.Redis;

var builder = WebApplication.CreateBuilder(args);

var options = ConfigurationOptions.Parse("localhost:6379");
options.AbortOnConnectFail = false; // start even if Redis is down, reconnect later
options.ConnectTimeout = 1000;
options.AsyncTimeout = 300;
options.BacklogPolicy = BacklogPolicy.FailFast; // do not queue commands while disconnected

var redis = await ConnectionMultiplexer.ConnectAsync(options);
builder.Services.AddSingleton<IConnectionMultiplexer>(redis);

var app = builder.Build();
var prices = new Dictionary<int, decimal> { [1] = 10 };

app.MapGet("/products/{id:int}/price", async (int id, IConnectionMultiplexer connection, ILogger<Program> logger) =>
{
    var db = connection.GetDatabase();
    var key = $"shop:price:{id}";

    try
    {
        var cached = await db.StringGetAsync(key);
        if (cached.HasValue)
        {
            return cached == "none" ? Results.NotFound() : Results.Text(cached.ToString());
        }
    }
    catch (Exception ex) when (ex is RedisException or RedisTimeoutException)
    {
        logger.LogWarning(ex, "Cache read failed for {Key}", key);
    }

    var found = prices.TryGetValue(id, out var price);

    try
    {
        var seconds = found ? 300 + Random.Shared.Next(60) : 30;
        await db.StringSetAsync(key, found ? price.ToString() : "none", TimeSpan.FromSeconds(seconds));
    }
    catch (Exception ex) when (ex is RedisException or RedisTimeoutException)
    {
        logger.LogWarning(ex, "Cache write failed for {Key}", key);
    }

    return found ? Results.Text(price.ToString()) : Results.NotFound();
});

app.MapPut("/products/{id:int}/price", async (int id, decimal value, IConnectionMultiplexer connection, ILogger<Program> logger) =>
{
    prices[id] = value; // 1. change the real data

    try
    {
        await connection.GetDatabase().KeyDeleteAsync($"shop:price:{id}"); // 2. remove the copy
    }
    catch (Exception ex) when (ex is RedisException or RedisTimeoutException)
    {
        logger.LogWarning(ex, "Cache delete failed for product {Id}", id);
    }

    return Results.NoContent();
});

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'The missing product is cached as `none` for 30 seconds, which stops penetration. If the delete fails, the old price can live until its TTL ends, so choose the TTL by how much old data the business can accept. A `Dictionary` stands in for the database and is not safe for many writers.',
        gu: 'ન મળતી product `none` તરીકે 30 second માટે cache થાય છે, જે penetration રોકે છે. Delete fail થાય તો જૂની price TTL પૂરો થાય ત્યાં સુધી રહી શકે, એટલે business કેટલો જૂનો data ચલાવી શકે તે મુજબ TTL નક્કી કરો. `Dictionary` અહીં database ની જગ્યાએ છે અને ઘણા લખનાર માટે સુરક્ષિત નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A distributed lock', gu: 'ઉદાહરણ 4: Distributed lock' } },
    {
      type: 'p',
      text: {
        en: 'Every server wants to send the nightly report, but only one should. `LockTakeAsync` writes the key only if it is free, and `LockReleaseAsync` removes it only if the value is still ours. This needs a running Redis.',
        gu: 'દરેક server રાત્રિનો report મોકલવા માગે છે, પણ એક જ મોકલવો જોઈએ. `LockTakeAsync` key ખાલી હોય તો જ લખે છે, અને `LockReleaseAsync` value હજી આપણી હોય તો જ કાઢે છે. આના માટે ચાલુ Redis જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `#:package StackExchange.Redis@2.*

using StackExchange.Redis;

await using var redis = await ConnectionMultiplexer.ConnectAsync("localhost:6379");
var db = redis.GetDatabase();

var key = "lock:nightly-report";
var owner = $"{Environment.MachineName}:{Guid.NewGuid()}";

if (!await db.LockTakeAsync(key, owner, TimeSpan.FromSeconds(30)))
{
    Console.WriteLine("another server is doing it");
    return;
}

try
{
    // keep the work shorter than the lock, or extend it with LockExtendAsync
    await Task.Delay(1000);
    Console.WriteLine("report sent");
}
finally
{
    await db.LockReleaseAsync(key, owner);
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The lock stops two servers working **at the same time**. It does not stop a server that starts later from doing the work again, so also record "report for today is sent" in the database.',
        gu: 'Lock બે servers ને **એક જ સમયે** કામ કરતાં રોકે છે. પાછળથી શરૂ થતો server ફરી કામ ન કરે તે lock રોકતો નથી, એટલે database માં "આજનો report મોકલાઈ ગયો" એ પણ નોંધો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: HybridCache, memory plus Redis', gu: 'ઉદાહરણ 5: HybridCache, memory અને Redis સાથે' } },
    {
      type: 'p',
      text: {
        en: '`HybridCache` is the ready solution from Microsoft. It looks in local memory, then in Redis, then calls your function, and lets only one caller per server load a missing key. Tags remove a group of keys together.',
        gu: '`HybridCache` Microsoft નો તૈયાર ઉકેલ છે. તે પહેલાં local memory, પછી Redis, પછી તમારું function તપાસે છે, અને ન મળતી key ને દરેક server પર એક જ caller load કરે છે. Tag થી keys નો આખો સમૂહ એકસાથે કાઢી શકાય.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.Extensions.Caching.Hybrid@10.*
#:package Microsoft.Extensions.Caching.StackExchangeRedis@10.*

using Microsoft.Extensions.Caching.Hybrid;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddStackExchangeRedisCache(options =>
{
    options.Configuration = "localhost:6379,abortConnect=false,connectTimeout=1000,asyncTimeout=300";
    options.InstanceName = "shop:";
});

builder.Services.AddHybridCache(options =>
{
    options.DefaultEntryOptions = new HybridCacheEntryOptions
    {
        Expiration = TimeSpan.FromMinutes(5),            // Redis copy
        LocalCacheExpiration = TimeSpan.FromSeconds(30)  // memory copy
    };
});

var app = builder.Build();

app.MapGet("/tenants/{tenant}/cities", async (string tenant, HybridCache cache, CancellationToken token) =>
{
    return await cache.GetOrCreateAsync(
        $"{tenant}:cities",
        async cancel =>
        {
            await Task.Delay(500, cancel); // pretend this is a slow query
            return new[] { "Surat", "Rajkot" };
        },
        tags: [$"tenant:{tenant}"],
        cancellationToken: token);
});

app.MapDelete("/tenants/{tenant}/cache", async (string tenant, HybridCache cache, CancellationToken token) =>
{
    await cache.RemoveByTagAsync($"tenant:{tenant}", token);
    return Results.NoContent();
});

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'Removing a tag or key does not clear the **local memory of other servers**. They can serve the old value until `LocalCacheExpiration` ends, so keep it short. In a real API the tenant must come from the signed-in user, not from the URL.',
        gu: 'Tag કે key કાઢવાથી **બીજા servers ની local memory** સાફ થતી નથી. `LocalCacheExpiration` પૂરો થાય ત્યાં સુધી તે જૂની value આપી શકે, એટલે તેને ટૂંકો રાખો. સાચી API માં tenant URL માંથી નહીં, પણ sign in થયેલા user પરથી આવવો જોઈએ.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Measure the **hit ratio**. A cache that is rarely hit costs memory and complexity and gives nothing back.',
        gu: '**Hit ratio** માપો. ભાગ્યે જ hit થતું cache memory અને જટિલતા ખાય છે અને બદલામાં કંઈ આપતું નથી.',
      },
    },
  ],
  questions: [],
};

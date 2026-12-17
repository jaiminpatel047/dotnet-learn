import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-with-dotnet',
  title: { en: 'Redis with .NET', gu: '.NET સાથે Redis' },
  summary: { en: 'Use StackExchange.Redis, IDistributedCache and HybridCache the right way.', gu: 'StackExchange.Redis, IDistributedCache અને HybridCache સાચી રીતે વાપરો.' },
  difficulty: 'Medium',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A .NET app talks to Redis through a **client library**. `StackExchange.Redis` gives you every Redis feature. `IDistributedCache` is a simple get and set interface. `HybridCache` combines memory in your app with Redis behind it.',
        gu: '.NET app **client library** દ્વારા Redis સાથે વાત કરે છે. `StackExchange.Redis` Redis ની દરેક સુવિધા આપે છે. `IDistributedCache` સાદું get અને set interface છે. `HybridCache` તમારી app ની memory અને પાછળ Redis બંનેને જોડે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If your site runs on three servers, a cache kept in one server\'s memory is invisible to the other two. Redis is one shared cache for all of them.',
        gu: 'તમારી site ત્રણ server પર ચાલતી હોય તો એક server ની memory નો cache બીજા બેને દેખાતો નથી. Redis બધા માટે એક સહિયારો cache છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Memory cache is the note in your own pocket: fastest, but only you can read it. Redis is the office notice board: a short walk, but everyone sees the same thing. `HybridCache` keeps both.',
        gu: 'Memory cache એટલે તમારા ખિસ્સાની ચિઠ્ઠી: સૌથી ઝડપી, પણ ફક્ત તમે વાંચી શકો. Redis એટલે office નું notice board: થોડું ચાલવું પડે, પણ બધાને એક જ વસ્તુ દેખાય. `HybridCache` બંને રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Which one to choose', gu: 'કયું પસંદ કરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Choice', gu: 'પસંદગી' },
        { en: 'Package', gu: 'Package' },
        { en: 'Use it for', gu: 'શા માટે' },
      ],
      rows: [
        [{ en: '`StackExchange.Redis`', gu: '`StackExchange.Redis`' }, { en: '`StackExchange.Redis`', gu: '`StackExchange.Redis`' }, { en: 'Hashes, sets, streams, locks, counters', gu: 'Hash, set, stream, lock, counter' }],
        [{ en: '`IDistributedCache`', gu: '`IDistributedCache`' }, { en: '`Microsoft.Extensions.Caching.StackExchangeRedis`', gu: '`Microsoft.Extensions.Caching.StackExchangeRedis`' }, { en: 'Simple caching and ASP.NET Core session', gu: 'સાદું caching અને ASP.NET Core session' }],
        [{ en: '`HybridCache`', gu: '`HybridCache`' }, { en: '`Microsoft.Extensions.Caching.Hybrid`', gu: '`Microsoft.Extensions.Caching.Hybrid`' }, { en: 'Most application caching', gu: 'મોટાભાગનું application caching' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: '`ConnectionMultiplexer` holds the connection and is shared by all requests. Create **one** for the whole app and register it as a singleton.', gu: '`ConnectionMultiplexer` connection રાખે છે અને બધી request વહેંચે છે. આખી app માટે **એક** બનાવો અને singleton તરીકે register કરો.' },
        { en: '`GetDatabase()` is cheap, so call it whenever you need it.', gu: '`GetDatabase()` સસ્તું છે, એટલે જોઈએ ત્યારે call કરો.' },
        { en: '`HybridCache` first looks in app memory (**L1**), then in Redis (**L2**), and only then runs your database code.', gu: '`HybridCache` પહેલાં app ની memory (**L1**) માં, પછી Redis (**L2**) માં જુએ છે, અને પછી જ તમારો database code ચલાવે છે.' },
        { en: 'If many requests miss the same key on one server, `HybridCache` runs the database code once.', gu: 'એક server પર ઘણી request એક જ key miss કરે તો `HybridCache` database code એક જ વાર ચલાવે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Keep the connection string in user secrets, an environment variable or a secret store, never in the source code. Example form: `redis.example.internal:6380,ssl=true,user=app,password=<your-password>`.',
        gu: 'Connection string user secrets, environment variable કે secret store માં રાખો, source code માં કદી નહીં. ઉદાહરણ રૂપ: `redis.example.internal:6380,ssl=true,user=app,password=<your-password>`.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Creating a new `ConnectionMultiplexer` in every request. The server soon runs out of connections.', gu: 'દરેક request માં નવું `ConnectionMultiplexer` બનાવવું. Server પર connection ઝડપથી ખૂટી જાય છે.' },
        { en: 'Using `.Result` or `.Wait()` on async Redis calls. This causes timeouts under load.', gu: 'Async Redis call પર `.Result` કે `.Wait()` વાપરવું. Load વખતે timeout આવે છે.' },
        { en: 'Calling `server.Keys()` or `KEYS *` on a busy server to find data.', gu: 'Data શોધવા વ્યસ્ત server પર `server.Keys()` કે `KEYS *` call કરવું.' },
        { en: 'Reading a key written by `IDistributedCache` with `GET`. It is stored as a hash with its own prefix.', gu: '`IDistributedCache` એ લખેલી key `GET` થી વાંચવી. તે પોતાના prefix સાથે hash તરીકે સચવાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Connect, set and get', gu: 'ઉદાહરણ 1: Connect, set અને get' } },
    {
      type: 'p',
      text: {
        en: 'A console app. First run `dotnet add package StackExchange.Redis`. It needs a Redis server on your computer.',
        gu: 'એક console app. પહેલાં `dotnet add package StackExchange.Redis` ચલાવો. તમારા computer પર Redis server જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `using StackExchange.Redis;

await using var redis = await ConnectionMultiplexer.ConnectAsync("localhost:6379");
var db = redis.GetDatabase();

await db.StringSetAsync("greeting", "Namaste", TimeSpan.FromMinutes(5));

var value = await db.StringGetAsync("greeting");
Console.WriteLine(value);`,
      output: `Namaste`,
    },
    { type: 'h', text: { en: 'Example 2: Hashes, counters and a leaderboard', gu: 'ઉદાહરણ 2: Hash, counter અને leaderboard' } },
    {
      type: 'p',
      text: {
        en: 'Each Redis command has a matching method.',
        gu: 'દરેક Redis command માટે તેને મળતી method છે.',
      },
    },
    {
      type: 'code',
      code: `using StackExchange.Redis;

await using var redis = await ConnectionMultiplexer.ConnectAsync("localhost:6379");
var db = redis.GetDatabase();

await db.KeyDeleteAsync(["user:1", "visits", "scores"]);

await db.HashSetAsync("user:1", [new HashEntry("name", "Asha"), new HashEntry("city", "Surat")]);
Console.WriteLine(await db.HashGetAsync("user:1", "name"));

Console.WriteLine(await db.StringIncrementAsync("visits"));
Console.WriteLine(await db.StringIncrementAsync("visits"));

await db.SortedSetAddAsync("scores", [new SortedSetEntry("Ravi", 70), new SortedSetEntry("Meera", 95)]);
var top = await db.SortedSetRangeByRankWithScoresAsync("scores", 0, 0, Order.Descending);
Console.WriteLine($"{top[0].Element}: {top[0].Score}");`,
      output: `Asha
1
2
Meera: 95`,
    },
    { type: 'h', text: { en: 'Example 3: Register once in ASP.NET Core', gu: 'ઉદાહરણ 3: ASP.NET Core માં એક વાર register કરો' } },
    {
      type: 'p',
      text: {
        en: 'In a web app, register the connection as a singleton and inject it. `ConnectionStrings:Redis` comes from configuration.',
        gu: 'Web app માં connection ને singleton તરીકે register કરી inject કરો. `ConnectionStrings:Redis` configuration માંથી આવે છે.',
      },
    },
    {
      type: 'code',
      code: `using StackExchange.Redis;

var builder = WebApplication.CreateBuilder(args);

var options = ConfigurationOptions.Parse(builder.Configuration.GetConnectionString("Redis")!);
options.AbortOnConnectFail = false;

builder.Services.AddSingleton<IConnectionMultiplexer>(ConnectionMultiplexer.Connect(options));

var app = builder.Build();

app.MapPost("/visit/{page}", async (string page, IConnectionMultiplexer redis) =>
{
    var count = await redis.GetDatabase().StringIncrementAsync($"visits:{page}");
    return Results.Ok(new { page, count });
});

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: '`AbortOnConnectFail = false` lets the app start even if Redis is briefly unavailable; the library keeps trying to reconnect.',
        gu: '`AbortOnConnectFail = false` થી Redis થોડીવાર ન મળે તો પણ app શરૂ થાય છે; library ફરી connect થવા પ્રયત્ન કરતી રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: IDistributedCache', gu: 'ઉદાહરણ 4: IDistributedCache' } },
    {
      type: 'p',
      text: {
        en: 'Your code depends on the interface only, so tests can use a memory version. `InstanceName` is a prefix for all keys.',
        gu: 'તમારો code ફક્ત interface પર આધાર રાખે છે, એટલે test માં memory version વાપરી શકાય. `InstanceName` બધી key નું prefix છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.Extensions.Caching.Distributed;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddStackExchangeRedisCache(options =>
{
    options.Configuration = builder.Configuration.GetConnectionString("Redis");
    options.InstanceName = "shop:";
});

var app = builder.Build();

app.MapGet("/motd", async (IDistributedCache cache) =>
{
    var message = await cache.GetStringAsync("motd");

    if (message is null)
    {
        message = $"Welcome! Created at {DateTime.UtcNow:HH:mm:ss}";

        await cache.SetStringAsync("motd", message, new DistributedCacheEntryOptions
        {
            AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(1)
        });
    }

    return message;
});

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 5: HybridCache for a product API', gu: 'ઉદાહરણ 5: Product API માટે HybridCache' } },
    {
      type: 'p',
      text: {
        en: 'The realistic setup: add the `Hybrid` and `StackExchangeRedis` caching packages. One call reads memory, Redis or the database, and updates remove the entry.',
        gu: 'વાસ્તવિક ગોઠવણી: `Hybrid` અને `StackExchangeRedis` caching package ઉમેરો. એક call memory, Redis કે database વાંચે છે, અને update entry કાઢે છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.Extensions.Caching.Hybrid;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddStackExchangeRedisCache(options =>
{
    options.Configuration = builder.Configuration.GetConnectionString("Redis");
});

builder.Services.AddHybridCache(options =>
{
    options.DefaultEntryOptions = new HybridCacheEntryOptions
    {
        Expiration = TimeSpan.FromMinutes(10),
        LocalCacheExpiration = TimeSpan.FromMinutes(1)
    };
});

builder.Services.AddSingleton<ProductStore>();

var app = builder.Build();

app.MapGet("/products/{id:int}", async (int id, HybridCache cache, ProductStore store, CancellationToken ct) =>
{
    return await cache.GetOrCreateAsync(
        $"product:{id}",
        async token => await store.FindAsync(id, token),
        tags: ["products"],
        cancellationToken: ct);
});

app.MapPut("/products/{id:int}", async (int id, Product product, HybridCache cache, ProductStore store, CancellationToken ct) =>
{
    await store.SaveAsync(product with { Id = id }, ct);
    await cache.RemoveAsync($"product:{id}", ct);
    return Results.NoContent();
});

app.Run();

public record Product(int Id, string Name, decimal Price);

public class ProductStore
{
    private readonly Dictionary<int, Product> products = new() { [1] = new Product(1, "Pen", 10) };

    public Task<Product?> FindAsync(int id, CancellationToken ct)
    {
        return Task.FromResult(products.GetValueOrDefault(id));
    }

    public Task SaveAsync(Product product, CancellationToken ct)
    {
        products[product.Id] = product;
        return Task.CompletedTask;
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: '`ProductStore` stands in for your real database.', gu: '`ProductStore` તમારા સાચા database ની જગ્યાએ છે.' },
        { en: '`RemoveAsync` clears Redis and the memory of **this** server. Other servers may keep their copy until `LocalCacheExpiration`, so keep it short.', gu: '`RemoveAsync` Redis અને **આ** server ની memory સાફ કરે છે. બીજા server `LocalCacheExpiration` સુધી પોતાની નકલ રાખી શકે, એટલે તે ટૂંકું રાખો.' },
        { en: '`RemoveByTagAsync("products")` marks all entries with that tag as old.', gu: '`RemoveByTagAsync("products")` તે tag વાળી બધી entry ને જૂની ગણાવે છે.' },
      ],
    },
  ],
  questions: [],
};

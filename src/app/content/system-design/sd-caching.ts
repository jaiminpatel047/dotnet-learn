import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-caching',
  title: { en: 'Caching', gu: 'Caching' },
  summary: { en: 'Keep a copy of often used data in a fast place so that you do not fetch it again every time.', gu: 'વારંવાર વપરાતા data ની copy ઝડપી જગ્યાએ રાખો જેથી દર વખતે ફરી લાવવો ન પડે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **cache** is a small, fast storage that holds copies of data. If the data is found there it is a **cache hit**. If not, it is a **cache miss** and you must go to the slower source, such as a database.',
        gu: '**Cache** એક નાનો, ઝડપી storage છે જેમાં data ની copies રહે છે. Data ત્યાં મળે તો **cache hit**. ન મળે તો **cache miss**, અને database જેવા ધીમા source પાસે જવું પડે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Reading from memory is much faster than running a database query. A cache makes responses quicker and also reduces load on the database.',
        gu: 'Database query ચલાવવા કરતાં memory માંથી વાંચવું ઘણું ઝડપી છે. Cache થી જવાબ ઝડપી મળે છે અને database પરનો ભાર પણ ઘટે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You keep salt on the kitchen shelf, not in the shop down the road. But if the shelf jar is old, you must refill it. A cache has the same two ideas: near and fast, but it can become old.',
        gu: 'તમે મીઠું રસોડાની છાજલી પર રાખો છો, રસ્તાની દુકાને નહીં. પણ ડબ્બો ખાલી કે જૂનો થાય તો ફરી ભરવો પડે. Cache માં પણ આ બે જ વાત છે: નજીક અને ઝડપી, પણ જૂનું થઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Caching patterns', gu: 'Caching ની રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Pattern', gu: 'રીત' },
        { en: 'How it works', gu: 'કેવી રીતે ચાલે' },
      ],
      rows: [
        [{ en: 'Cache-aside', gu: 'Cache-aside' }, { en: 'App checks the cache, on a miss reads the database and fills the cache.', gu: 'App cache તપાસે, miss થાય તો database વાંચીને cache ભરે.' }],
        [{ en: 'Write-through', gu: 'Write-through' }, { en: 'Every write goes to the cache and the database together.', gu: 'દરેક write cache અને database બંનેમાં સાથે જાય.' }],
        [{ en: 'Write-back', gu: 'Write-back' }, { en: 'Write to the cache first, save to the database later. Fast, but data can be lost.', gu: 'પહેલાં cache માં લખો, database માં પછી. ઝડપી, પણ data ગુમ થઈ શકે.' }],
      ],
    },
    { type: 'h', text: { en: 'Expiry and eviction', gu: 'Expiry અને eviction' } },
    {
      type: 'list',
      items: [
        { en: '**TTL** (time to live): the copy is removed after a fixed time.', gu: '**TTL** (time to live): નક્કી સમય પછી copy કાઢી નખાય.' },
        { en: '**Invalidation**: delete the cached copy when the real data changes.', gu: '**Invalidation**: ખરો data બદલાય ત્યારે cache ની copy delete કરો.' },
        { en: '**Eviction**: when the cache is full, something must go. **LRU** removes the item that was used longest ago.', gu: '**Eviction**: cache ભરાઈ જાય ત્યારે કંઈક કાઢવું પડે. **LRU** સૌથી લાંબા સમયથી ન વપરાયેલી item કાઢે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Caching forever without TTL or invalidation, so users see old data.', gu: 'TTL કે invalidation વગર કાયમ cache કરવું, એટલે users ને જૂનો data દેખાય.' },
        { en: 'Forgetting the user or tenant in the cache key. One customer can then see the data of another.', gu: 'Cache key માં user કે tenant ભૂલી જવું. તો એક customer ને બીજાનો data દેખાઈ શકે.' },
        { en: '**Cache stampede**: a popular key expires and thousands of requests hit the database at once.', gu: '**Cache stampede**: લોકપ્રિય key expire થાય અને હજારો requests એકસાથે database પર પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Hit and miss', gu: 'ઉદાહરણ 1: Hit અને miss' } },
    {
      type: 'p',
      text: {
        en: 'A dictionary is the simplest cache. This is the cache-aside pattern.',
        gu: 'Dictionary સૌથી સરળ cache છે. આ cache-aside રીત છે.',
      },
    },
    {
      type: 'code',
      code: `var cache = new Dictionary<int, string>();

string GetProduct(int id)
{
    if (cache.TryGetValue(id, out var name))
    {
        return $"{name} (cache hit)";
    }

    name = $"Product {id}";
    cache[id] = name;
    return $"{name} (cache miss, read database)";
}

Console.WriteLine(GetProduct(1));
Console.WriteLine(GetProduct(1));
Console.WriteLine(GetProduct(2));`,
      output: `Product 1 (cache miss, read database)
Product 1 (cache hit)
Product 2 (cache miss, read database)`,
    },
    { type: 'h', text: { en: 'Example 2: Expiry with TTL', gu: 'ઉદાહરણ 2: TTL થી expiry' } },
    {
      type: 'p',
      text: {
        en: 'Each entry remembers when it dies. We move a pretend clock forward to see it.',
        gu: 'દરેક entry ને યાદ છે કે તે ક્યારે ખતમ થશે. તે જોવા આપણે નકલી ઘડિયાળ આગળ કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `int now = 0;
var cache = new Dictionary<string, (string Value, int ExpiresAt)>();

cache["price:7"] = ("250", now + 60);

string Read(string key) =>
    cache.TryGetValue(key, out var entry) && entry.ExpiresAt > now ? entry.Value : "expired or missing";

Console.WriteLine($"t={now}: {Read("price:7")}");
now = 59;
Console.WriteLine($"t={now}: {Read("price:7")}");
now = 61;
Console.WriteLine($"t={now}: {Read("price:7")}");`,
      output: `t=0: 250
t=59: 250
t=61: expired or missing`,
    },
    { type: 'h', text: { en: 'Example 3: A tiny LRU cache', gu: 'ઉદાહરણ 3: નાનો LRU cache' } },
    {
      type: 'p',
      text: {
        en: 'The cache holds only 2 items. Using an item moves it to the end of the list, so the first one is always the least recently used.',
        gu: 'Cache માં ફક્ત 2 items રહે છે. Item વાપરતાં તે list ના છેડે જાય છે, એટલે પહેલી item હંમેશાં સૌથી જૂની વપરાયેલી હોય.',
      },
    },
    {
      type: 'code',
      code: `var order = new List<string>();
int capacity = 2;

void Use(string key)
{
    order.Remove(key);
    order.Add(key);

    if (order.Count > capacity)
    {
        Console.WriteLine($"Evicted {order[0]}");
        order.RemoveAt(0);
    }

    Console.WriteLine($"Use {key}: [{string.Join(", ", order)}]");
}

Use("A");
Use("B");
Use("A");
Use("C");`,
      output: `Use A: [A]
Use B: [A, B]
Use A: [B, A]
Evicted B
Use C: [A, C]`,
    },
    { type: 'h', text: { en: 'Example 4: IMemoryCache in ASP.NET Core', gu: 'ઉદાહરણ 4: ASP.NET Core માં IMemoryCache' } },
    {
      type: 'p',
      text: {
        en: 'ASP.NET Core has a built-in in-memory cache. When the data changes, we remove the key.',
        gu: 'ASP.NET Core માં તૈયાર in-memory cache છે. Data બદલાય ત્યારે આપણે key કાઢી નાખીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.Extensions.Caching.Memory;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddMemoryCache();
var app = builder.Build();

app.MapGet("/categories", async (IMemoryCache cache) =>
{
    return await cache.GetOrCreateAsync("categories", async entry =>
    {
        entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);
        await Task.Delay(500);
        return new[] { "Books", "Toys", "Food" };
    });
});

app.MapPost("/categories/refresh", (IMemoryCache cache) =>
{
    cache.Remove("categories");
    return Results.NoContent();
});

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: '`IMemoryCache` lives inside one server. With many servers each has its own copy, and `Remove` clears only one of them.',
        gu: '`IMemoryCache` એક server ની અંદર રહે છે. ઘણા servers હોય તો દરેક પાસે પોતાની copy હોય, અને `Remove` ફક્ત એકમાંથી કાઢે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A shared cache in Redis', gu: 'ઉદાહરણ 5: Redis માં shared cache' } },
    {
      type: 'p',
      text: {
        en: 'With Redis all servers see the same copy. These are sample `redis-cli` commands: store with a TTL, read, check the remaining time and delete after an update.',
        gu: 'Redis સાથે બધા servers ને એક જ copy દેખાય છે. આ `redis-cli` ના નમૂના commands છે: TTL સાથે store કરો, વાંચો, બાકી સમય તપાસો અને update પછી delete કરો.',
      },
    },
    {
      type: 'code',
      code: `# the key contains the tenant and the product id
SET shop1:product:7 "{\\"name\\":\\"Pen\\",\\"price\\":20}" EX 300

GET shop1:product:7

TTL shop1:product:7

# after the price changes in the database
DEL shop1:product:7`,
    },
    {
      type: 'tip',
      text: {
        en: 'Cache data that is read often and changes rarely. Measure the **hit ratio**: a cache with few hits only adds work.',
        gu: 'જે data વારંવાર વંચાય અને ભાગ્યે બદલાય તે cache કરો. **Hit ratio** માપો: ઓછા hits વાળો cache ફક્ત કામ વધારે છે.',
      },
    },
  ],
  questions: [],
};

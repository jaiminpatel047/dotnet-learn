import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'caching',
  title: { en: 'Caching', gu: 'Caching' },
  summary: {
    en: 'Keep a ready copy so you do not repeat slow work.',
    gu: 'ધીમું કામ ફરી ન કરવું પડે તે માટે તૈયાર નકલ રાખો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'If your friend asks what 17 x 24 is, you calculate once. If asked again, you just remember the answer. **Caching** means keeping a result close by so the next request is fast.',
        gu: 'મિત્ર પૂછે કે 17 x 24 કેટલા, તો તમે એક વાર ગણો. ફરી પૂછે તો યાદ રાખેલો જવાબ કહી દો. **Caching** એટલે પરિણામ હાથવગું રાખવું, જેથી આગળની request ઝડપી બને.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'Database queries and calls to other services are slow compared to reading memory. If a thousand users ask for the same product list, asking the database a thousand times wastes time and may overload it.',
        gu: 'Memory વાંચવા સામે database query અને બીજી service ની call ધીમી છે. હજાર user એ જ product list માગે તો database ને હજાર વાર પૂછવું સમયનો બગાડ છે અને તે ભાર નીચે દબાઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'How it works: cache aside', gu: 'કેવી રીતે કામ કરે: cache aside' } },
    {
      type: 'list',
      items: [
        { en: 'Look in the cache first.', gu: 'પહેલાં cache માં જુઓ.' },
        { en: 'Found (a **hit**): return it at once.', gu: 'મળ્યું (**hit**): તરત પાછું આપો.' },
        { en: 'Not found (a **miss**): load from the real source.', gu: 'ન મળ્યું (**miss**): સાચી જગ્યાએથી load કરો.' },
        { en: 'Save a copy in the cache with an expiry time, then return it.', gu: 'Expiry time સાથે cache માં નકલ મૂકો, પછી પાછું આપો.' },
        { en: 'When the real data changes, remove the cached copy.', gu: 'સાચો data બદલાય ત્યારે cache ની નકલ કાઢી નાખો.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Cache type', gu: 'Cache નો પ્રકાર' },
        { en: 'Where data lives', gu: 'Data ક્યાં રહે' },
      ],
      rows: [
        [
          { en: 'IMemoryCache', gu: 'IMemoryCache' },
          { en: 'Inside one server. Fastest, but not shared.', gu: 'એક server ની અંદર. સૌથી ઝડપી, પણ shared નહીં.' },
        ],
        [
          { en: 'IDistributedCache (Redis)', gu: 'IDistributedCache (Redis)' },
          { en: 'A separate cache server shared by all app servers.', gu: 'બધા app server વાપરી શકે તેવો અલગ cache server.' },
        ],
        [
          { en: 'HybridCache', gu: 'HybridCache' },
          { en: 'Memory and distributed together, and it stops many requests loading the same item at once.', gu: 'Memory અને distributed બંને સાથે, અને ઘણી request એક જ item એકસાથે load કરતી અટકાવે.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'When to cache', gu: 'ક્યારે cache કરવું' } },
    {
      type: 'p',
      text: {
        en: 'Cache data that is read often, changes rarely and is slow to get, such as a list of cities. Do not cache data that must always be exact, such as a bank balance at payment time.',
        gu: 'જે data વારંવાર વંચાય, ભાગ્યે જ બદલાય અને લાવવામાં ધીમો હોય તે cache કરો, જેમ કે શહેરોની યાદી. જે data હંમેશા ચોક્કસ જોઈએ તે cache ન કરો, જેમ કે payment વખતનું bank balance.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'No expiry time, so old data stays forever and memory keeps growing.', gu: 'Expiry time ન મૂકવો, એટલે જૂનો data કાયમ રહે અને memory વધતી જાય.' },
        { en: 'One key for different users, so one person sees data of another. Put the user or tenant id in the key.', gu: 'જુદા user માટે એક જ key, એટલે એકનો data બીજાને દેખાય. Key માં user કે tenant id ઉમેરો.' },
        { en: 'Changing the object you got from the cache. With `IMemoryCache` you change the cached one too.', gu: 'Cache માંથી મળેલો object બદલવો. `IMemoryCache` માં cache નો object પણ બદલાય.' },
        { en: 'Forgetting to remove the item after an update.', gu: 'Update પછી item કાઢવાનું ભૂલવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A cache made with Dictionary', gu: 'ઉદાહરણ 1: Dictionary થી બનાવેલું cache' } },
    {
      type: 'p',
      text: {
        en: 'The first call calculates. The second call finds the saved answer.',
        gu: 'પહેલી call ગણતરી કરે છે. બીજી call સાચવેલો જવાબ શોધી લે છે.',
      },
    },
    {
      type: 'code',
      code: `var cache = new Dictionary<int, int>();

int Square(int number)
{
    if (cache.TryGetValue(number, out int saved))
    {
        Console.WriteLine("From cache");
        return saved;
    }

    Console.WriteLine("Calculating");
    cache[number] = number * number;
    return cache[number];
}

Console.WriteLine(Square(5));
Console.WriteLine(Square(5));`,
      output: `Calculating
25
From cache
25`,
    },
    { type: 'h', text: { en: 'Example 2: IMemoryCache', gu: 'ઉદાહરણ 2: IMemoryCache' } },
    {
      type: 'p',
      text: {
        en: '.NET has a ready cache. `GetOrCreate` returns the saved item, or runs your function once and saves the result.',
        gu: '.NET માં તૈયાર cache છે. `GetOrCreate` સાચવેલી item આપે, અથવા તમારું function એક વાર ચલાવીને પરિણામ સાચવે.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.Extensions.Caching.Memory@10.0.0
using Microsoft.Extensions.Caching.Memory;

using var cache = new MemoryCache(new MemoryCacheOptions());

string? GetCapital()
{
    return cache.GetOrCreate("capital", entry =>
    {
        Console.WriteLine("Looking in the big book");
        return "Gandhinagar";
    });
}

Console.WriteLine(GetCapital());
Console.WriteLine(GetCapital());`,
      output: `Looking in the big book
Gandhinagar
Gandhinagar`,
    },
    {
      type: 'p',
      text: {
        en: 'The first line `#:package` is needed only when you run this as a single file. In a project, add the package with `dotnet add package`.',
        gu: 'પહેલી line `#:package` ફક્ત એક જ file તરીકે ચલાવો ત્યારે જોઈએ. Project માં `dotnet add package` થી package ઉમેરો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Expiry time', gu: 'ઉદાહરણ 3: Expiry time' } },
    {
      type: 'p',
      text: {
        en: 'Food has a use-by date, and so does cached data. Here the item lives for only half a second, so that we can see it disappear.',
        gu: 'ખાવાની વસ્તુની જેમ cache ના data ની પણ છેલ્લી તારીખ હોય. અહીં item ફક્ત અડધો second રહે છે, જેથી તેને ગાયબ થતી જોઈ શકાય.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.Extensions.Caching.Memory@10.0.0
using Microsoft.Extensions.Caching.Memory;

using var cache = new MemoryCache(new MemoryCacheOptions());

cache.Set("offer", "10% off", TimeSpan.FromMilliseconds(500));
Console.WriteLine(cache.TryGetValue("offer", out string? now));

await Task.Delay(1000);
Console.WriteLine(cache.TryGetValue("offer", out string? later));`,
      output: `True
False`,
    },
    { type: 'h', text: { en: 'Example 4: Remove old data after a change', gu: 'ઉદાહરણ 4: ફેરફાર પછી જૂનો data કાઢો' } },
    {
      type: 'p',
      text: {
        en: 'The price changes in the "database". We remove the cached item, otherwise users would keep seeing the old price.',
        gu: '"Database" માં ભાવ બદલાય છે. આપણે cache ની item કાઢી નાખીએ છીએ, નહીં તો user ને જૂનો ભાવ જ દેખાયા કરે.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.Extensions.Caching.Memory@10.0.0
using Microsoft.Extensions.Caching.Memory;

using var cache = new MemoryCache(new MemoryCacheOptions());
int priceInDatabase = 20;

int GetPrice()
{
    return cache.GetOrCreate("price", entry =>
    {
        entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);
        return priceInDatabase;
    });
}

Console.WriteLine(GetPrice());

priceInDatabase = 25;
Console.WriteLine($"Before Remove: {GetPrice()}");

cache.Remove("price");
Console.WriteLine($"After Remove: {GetPrice()}");`,
      output: `20
Before Remove: 20
After Remove: 25`,
    },
    { type: 'h', text: { en: 'Example 5: Cache in a web API', gu: 'ઉદાહરણ 5: Web API માં cache' } },
    {
      type: 'p',
      text: {
        en: 'A product API loads slowly the first time and fast afterwards. Adding a product removes the cached list, so the next read is fresh.',
        gu: 'Product API પહેલી વાર ધીમે અને પછી ઝડપથી load થાય છે. Product ઉમેરતા cache ની list કાઢી નખાય છે, એટલે આગળનું વાંચન તાજું હોય.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
using Microsoft.Extensions.Caching.Memory;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddMemoryCache();
var app = builder.Build();

var database = new List<string> { "Pen", "Book" };

async Task<string[]> LoadProductsAsync()
{
    await Task.Delay(2000);
    return database.ToArray();
}

app.MapGet("/products", async (IMemoryCache cache) =>
{
    return await cache.GetOrCreateAsync("products", entry =>
    {
        entry.AbsoluteExpirationRelativeToNow = TimeSpan.FromMinutes(5);
        return LoadProductsAsync();
    });
});

app.MapPost("/products/{name}", (string name, IMemoryCache cache) =>
{
    database.Add(name);
    cache.Remove("products");
    return Results.Ok();
});

app.Run();`,
    },
    {
      type: 'list',
      items: [
        { en: 'The first `GET` takes about 2 seconds. For the next 5 minutes the answer comes almost instantly.', gu: 'પહેલી `GET` માં આશરે 2 second લાગે. પછીની 5 minute સુધી જવાબ લગભગ તરત મળે.' },
        { en: 'After a `POST`, the next `GET` is slow once and shows the new product.', gu: '`POST` પછીની પહેલી `GET` એક વાર ધીમી હોય અને નવી product બતાવે.' },
        { en: 'A plain `List` is used only to keep the example short. It is not safe for many writers at once.', gu: 'ઉદાહરણ ટૂંકું રાખવા સાદી `List` વાપરી છે. એકસાથે ઘણા લખનાર માટે તે સુરક્ષિત નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The hard part is **old data**. Always set an expiry time, and remove the cached item when the real data changes.',
        gu: 'અઘરો ભાગ **જૂનો data** છે. હંમેશા expiry time મૂકો, અને સાચો data બદલાય ત્યારે cache ની item કાઢી નાખો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the difference between absolute and sliding expiration?', gu: 'Absolute અને sliding expiration માં શું ફરક છે?' },
      a: {
        en: 'Absolute expiration removes the item after a fixed time. Sliding expiration restarts the timer every time the item is read.',
        gu: 'Absolute expiration નક્કી સમય પછી item કાઢી નાખે. Sliding expiration માં item વંચાય ત્યારે દર વખતે timer ફરી શરૂ થાય.',
      },
    },
    {
      q: { en: 'What is a cache stampede?', gu: 'Cache stampede શું છે?' },
      a: {
        en: 'When a popular item expires and many requests hit the database together to rebuild it. A lock or `HybridCache` prevents it.',
        gu: 'લોકપ્રિય item expire થાય અને ઘણી request તેને ફરી બનાવવા એકસાથે database પર તૂટી પડે. Lock કે `HybridCache` તે અટકાવે છે.',
      },
    },
  ],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-caching-patterns',
  title: { en: 'Caching Patterns', gu: 'Caching Patterns' },
  summary: { en: 'Make slow data fast without showing old or wrong values.', gu: 'જૂની કે ખોટી value બતાવ્યા વગર ધીમો data ઝડપી બનાવો.' },
  difficulty: 'Medium',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **cache** is a fast temporary copy of data that really lives somewhere slower, such as a SQL database. A **caching pattern** is the rule for when to fill that copy, update it and throw it away.',
        gu: '**Cache** એ data ની ઝડપી કામચલાઉ નકલ છે, જે અસલમાં ધીમી જગ્યાએ રહે છે, જેમ કે SQL database. **Caching pattern** એટલે તે નકલ ક્યારે ભરવી, update કરવી અને ફેંકવી તેનો નિયમ.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The home page of a shop may ask for the same product list thousands of times a minute. Asking the database every time is slow and costly. But a cache that is never refreshed shows yesterday\'s price.',
        gu: 'Shop નું home page એક minute માં હજારો વાર એક જ product list માંગી શકે. દર વખતે database ને પૂછવું ધીમું અને મોંઘું છે. પણ કદી refresh ન થતો cache ગઈકાલનો ભાવ બતાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You keep a water bottle on your desk instead of walking to the kitchen for every sip. When it is empty you refill it (cache miss). After a day you throw out the old water (TTL).',
        gu: 'દરેક ઘૂંટડા માટે રસોડે જવાને બદલે તમે table પર પાણીની bottle રાખો છો. ખાલી થાય એટલે ભરો છો (cache miss). એક દિવસ પછી જૂનું પાણી ફેંકો છો (TTL).',
      },
    },
    { type: 'h', text: { en: 'The main patterns', gu: 'મુખ્ય patterns' } },
    {
      type: 'table',
      head: [
        { en: 'Pattern', gu: 'Pattern' },
        { en: 'How it works', gu: 'કેવી રીતે ચાલે' },
        { en: 'Watch out', gu: 'ધ્યાન રાખો' },
      ],
      rows: [
        [{ en: '**Cache-aside**', gu: '**Cache-aside**' }, { en: 'App reads the cache; on a miss reads the database and fills the cache.', gu: 'App cache વાંચે; miss થાય તો database માંથી વાંચી cache ભરે.' }, { en: 'First read is slow. The usual choice.', gu: 'પહેલું read ધીમું. સામાન્ય પસંદગી.' }],
        [{ en: '**Read-through**', gu: '**Read-through**' }, { en: 'A caching library does the database read for you.', gu: 'Caching library તમારા માટે database વાંચે.' }, { en: 'Needs a loader function.', gu: 'Loader function જોઈએ.' }],
        [{ en: '**Write-through**', gu: '**Write-through**' }, { en: 'Every write updates the database and the cache.', gu: 'દરેક write database અને cache બંને update કરે.' }, { en: 'Slower writes; two stores can disagree if one fails.', gu: 'Write ધીમું; એક નિષ્ફળ જાય તો બંને અલગ પડી શકે.' }],
        [{ en: '**Write-behind**', gu: '**Write-behind**' }, { en: 'Write to the cache now, save to the database later.', gu: 'હમણાં cache માં લખો, database માં પછી.' }, { en: 'Data can be lost.', gu: 'Data ગુમાઈ શકે.' }],
      ],
    },
    { type: 'h', text: { en: 'TTL, invalidation and stampede', gu: 'TTL, invalidation અને stampede' } },
    {
      type: 'list',
      items: [
        { en: '**TTL** (time to live) removes a key by itself. Choose it by asking: how old may this data be?', gu: '**TTL** (time to live) key ને આપમેળે કાઢે છે. તે પસંદ કરવા પૂછો: આ data કેટલો જૂનો ચાલે?' },
        { en: '**Invalidation** means removing the cached copy when the real data changes. Update the database first, then **delete** the key.', gu: '**Invalidation** એટલે અસલ data બદલાય ત્યારે cache ની નકલ કાઢવી. પહેલાં database update કરો, પછી key **delete** કરો.' },
        { en: '**Stampede**: a popular key expires and hundreds of requests hit the database together. Let only one rebuild it.', gu: '**Stampede**: લોકપ્રિય key expire થાય અને સેંકડો request એકસાથે database પર પહોંચે. ફક્ત એકને ફરી બનાવવા દો.' },
        { en: '**Jitter**: add a few random seconds to the TTL so that many keys do not expire at the same instant.', gu: '**Jitter**: TTL માં થોડી random second ઉમેરો જેથી ઘણી key એક જ ક્ષણે expire ન થાય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Even with delete-on-write there is a tiny window where a slow reader can put an old value back. Always keep a TTL as a safety net.',
        gu: 'Write પર delete કરો તો પણ એક નાની ક્ષણમાં ધીમો reader જૂની value પાછી મૂકી શકે. સલામતી માટે હંમેશા TTL રાખો.',
      },
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'p',
      text: {
        en: 'Cache data that is read often, changes rarely and costs effort to build. Do not cache something that must be exact at every moment, such as the balance used to approve a payment.',
        gu: 'જે data વારંવાર વંચાય, ઓછો બદલાય અને બનાવવામાં મહેનત લાગે તે cache કરો. દરેક ક્ષણે ચોક્કસ હોવું જરૂરી હોય તે cache ન કરો, જેમ કે payment મંજૂર કરવા વપરાતું balance.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'Keys with no TTL that stay forever.', gu: 'TTL વગરની key જે કાયમ રહે.' },
        { en: 'One key for all users, so one person sees another person\'s data. Put the tenant or user ID in the key.', gu: 'બધા user માટે એક key, જેથી એકને બીજાનો data દેખાય. Key માં tenant કે user ID મૂકો.' },
        { en: 'Letting the app crash when Redis is down. Fall back to the database.', gu: 'Redis બંધ હોય ત્યારે app crash થવા દેવી. Database પર પાછા જાઓ.' },
        { en: 'Not caching "not found", so requests for a missing ID hit the database every time.', gu: '"ન મળ્યું" cache ન કરવું, જેથી ન હોય તેવી ID ની request દર વખતે database પર જાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Cache-aside by hand', gu: 'ઉદાહરણ 1: હાથે cache-aside' } },
    {
      type: 'p',
      text: {
        en: 'First the key is missing (a miss). We "load from the database", store it for 300 seconds, and the next read is a hit.',
        gu: 'પહેલાં key નથી (miss). આપણે "database માંથી load" કરીએ છીએ, 300 second માટે મૂકીએ છીએ, અને પછીનું read hit થાય છે.',
      },
    },
    {
      type: 'code',
      code: `DEL product:7
GET product:7
SET product:7 "Notebook, 40 rupees" EX 300
GET product:7`,
      output: `(integer) 0
(nil)
OK
"Notebook, 40 rupees"`,
    },
    { type: 'h', text: { en: 'Example 2: Update and invalidate', gu: 'ઉદાહરણ 2: Update અને invalidate' } },
    {
      type: 'p',
      text: {
        en: 'The price changes in the database. We delete the cached copy so the next reader loads the new one. We also cache a missing product for a short time.',
        gu: 'Database માં ભાવ બદલાય છે. આપણે cache ની નકલ delete કરીએ છીએ જેથી પછીનો reader નવી load કરે. ન હોય તેવી product પણ થોડા સમય માટે cache કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `# after UPDATE Products ... in the database
DEL product:7
EXISTS product:7

# product 999 does not exist: remember that briefly
SET product:999 "NOT_FOUND" EX 30
GET product:999`,
      output: `(integer) 1
(integer) 0
OK
"NOT_FOUND"`,
    },
    { type: 'h', text: { en: 'Example 3: Versioned keys for a whole group', gu: 'ઉદાહરણ 3: આખા group માટે versioned key' } },
    {
      type: 'p',
      text: {
        en: 'A product change makes many list pages old. Instead of finding and deleting them all, put a version number inside the key and raise it.',
        gu: 'એક product બદલાતાં ઘણા list page જૂના થાય છે. બધા શોધી delete કરવાને બદલે key ની અંદર version નંબર મૂકો અને વધારો.',
      },
    },
    {
      type: 'code',
      code: `SET catalog:version 1
SET catalog:v1:page:1 "old list" EX 600
INCR catalog:version
GET catalog:v2:page:1`,
      output: `OK
OK
(integer) 2
(nil)`,
    },
    {
      type: 'p',
      text: {
        en: 'Readers now build keys with `v2`, so the old pages are simply ignored and expire on their own.',
        gu: 'Reader હવે `v2` વાળી key બનાવે છે, એટલે જૂના page અવગણાય છે અને આપમેળે expire થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Cache-aside with jitter in C#', gu: 'ઉદાહરણ 4: C# માં jitter સાથે cache-aside' } },
    {
      type: 'p',
      text: {
        en: 'The same pattern as a method. `db` is an `IDatabase` from `StackExchange.Redis`, and `load` reads from your real database.',
        gu: 'એ જ pattern method તરીકે. `db` એ `StackExchange.Redis` નું `IDatabase` છે, અને `load` તમારા અસલ database માંથી વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;
using StackExchange.Redis;

public record Product(int Id, string Name, decimal Price);

public static class ProductCache
{
    public static async Task<Product?> GetAsync(IDatabase db, int id, Func<int, Task<Product?>> load)
    {
        var key = $"product:{id}";
        var cached = await db.StringGetAsync(key);

        if (cached.HasValue)
        {
            return JsonSerializer.Deserialize<Product>(cached.ToString());
        }

        var product = await load(id);

        var seconds = product is null ? 30 : 300 + Random.Shared.Next(0, 60);
        await db.StringSetAsync(key, JsonSerializer.Serialize(product), TimeSpan.FromSeconds(seconds));

        return product;
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'A missing product is stored as the JSON text `null` for 30 seconds. Real products live 300 to 359 seconds, so they do not all expire together.',
        gu: 'ન મળેલી product JSON લખાણ `null` તરીકે 30 second રહે છે. સાચી product 300 થી 359 second રહે છે, એટલે બધી સાથે expire થતી નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Stop a stampede with a rebuild lock', gu: 'ઉદાહરણ 5: Rebuild lock થી stampede રોકો' } },
    {
      type: 'p',
      text: {
        en: 'When a busy key is missing, only the request that wins `SET ... NX` rebuilds it. The others wait a moment and read again.',
        gu: 'વ્યસ્ત key ન હોય ત્યારે, જે request `SET ... NX` જીતે તે જ ફરી બનાવે છે. બાકીના થોડી ક્ષણ રાહ જોઈ ફરી વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `using StackExchange.Redis;

public static class HomePageCache
{
    public static async Task<string> GetAsync(IDatabase db, Func<Task<string>> build)
    {
        const string key = "home:page";
        const string lockKey = "lock:home:page";

        for (var attempt = 0; attempt < 50; attempt++)
        {
            var cached = await db.StringGetAsync(key);
            if (cached.HasValue)
            {
                return cached.ToString();
            }

            var token = Guid.NewGuid().ToString("N");
            if (await db.LockTakeAsync(lockKey, token, TimeSpan.FromSeconds(10)))
            {
                try
                {
                    var page = await build();
                    await db.StringSetAsync(key, page, TimeSpan.FromMinutes(5));
                    return page;
                }
                finally
                {
                    await db.LockReleaseAsync(lockKey, token);
                }
            }

            await Task.Delay(100);
        }

        return await build();
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The lock has its own TTL, so a crashed server cannot block the page forever.', gu: 'Lock ને પોતાનું TTL છે, એટલે crash થયેલું server page ને કાયમ રોકી ન શકે.' },
        { en: 'After about 5 seconds a waiting request builds the page itself instead of failing.', gu: 'લગભગ 5 second પછી રાહ જોતી request નિષ્ફળ થવાને બદલે જાતે page બનાવે છે.' },
        { en: 'In .NET, `HybridCache` gives stampede protection inside one app server without this code.', gu: '.NET માં `HybridCache` આ code વગર એક app server ની અંદર stampede સામે રક્ષણ આપે છે.' },
      ],
    },
  ],
  questions: [],
};

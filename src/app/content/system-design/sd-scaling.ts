import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-scaling',
  title: { en: 'Vertical vs Horizontal Scaling', gu: 'Vertical vs Horizontal Scaling' },
  summary: { en: 'Handle more users by making one server bigger or by adding more servers.', gu: 'એક server ને મોટું કરીને કે વધુ servers ઉમેરીને વધારે users સંભાળો.' },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Scaling** means increasing how much work your system can handle. **Vertical scaling** (scale up) gives one machine more CPU, RAM or disk. **Horizontal scaling** (scale out) adds more machines that share the work.',
        gu: '**Scaling** એટલે system કેટલું કામ સંભાળી શકે તે વધારવું. **Vertical scaling** (scale up) માં એક જ machine ને વધુ CPU, RAM કે disk આપીએ છીએ. **Horizontal scaling** (scale out) માં વધુ machines ઉમેરીએ છીએ, જે કામ વહેંચી લે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'An app that is fast with 100 users can become slow or crash with 100,000. When a server is busy all the time, requests wait in a line and users see delays.',
        gu: '100 users સાથે ઝડપી ચાલતી app 100,000 users સાથે ધીમી પડી શકે કે બંધ થઈ શકે. Server સતત વ્યસ્ત હોય ત્યારે requests લાઇનમાં રાહ જુએ છે અને users ને વિલંબ દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A tea stall has a long queue. You can buy a bigger stove for your one stall (vertical), or open more stalls on the same street (horizontal). A stove has a maximum size, but you can keep adding stalls.',
        gu: 'ચાની લારી પર લાંબી લાઇન છે. તમે તમારી એક લારી માટે મોટો ચૂલો લાવી શકો (vertical), અથવા એ જ રસ્તા પર વધુ લારીઓ ખોલી શકો (horizontal). ચૂલાની મોટાઈની હદ હોય છે, પણ લારીઓ ઉમેરતા રહી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Side by side', gu: 'બાજુ બાજુમાં સરખામણી' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Vertical', gu: 'Vertical' },
        { en: 'Horizontal', gu: 'Horizontal' },
      ],
      rows: [
        [{ en: 'Code changes', gu: 'Code માં ફેરફાર' }, { en: 'Usually none', gu: 'સામાન્ય રીતે કોઈ નહીં' }, { en: 'App should be stateless', gu: 'App stateless હોવી જોઈએ' }],
        [{ en: 'Limit', gu: 'હદ' }, { en: 'Biggest machine you can buy', gu: 'ખરીદી શકાય તે સૌથી મોટું machine' }, { en: 'Very high', gu: 'ઘણી ઊંચી' }],
        [{ en: 'If one machine fails', gu: 'એક machine બંધ થાય તો' }, { en: 'Everything stops', gu: 'બધું બંધ' }, { en: 'Others keep working', gu: 'બીજા કામ ચાલુ રાખે' }],
        [{ en: 'Difficulty', gu: 'અઘરાપણું' }, { en: 'Simple', gu: 'સરળ' }, { en: 'Needs a load balancer and shared data', gu: 'Load balancer અને shared data જોઈએ' }],
      ],
    },
    { type: 'h', text: { en: 'How to choose', gu: 'કેવી રીતે પસંદ કરવું' } },
    {
      type: 'list',
      items: [
        { en: 'First **measure**. Find out whether CPU, memory, disk or the database is the slow part.', gu: 'પહેલાં **માપો**. CPU, memory, disk કે database માંથી કયો ભાગ ધીમો છે તે શોધો.' },
        { en: 'Small app or a database that is hard to split: scale **up** first.', gu: 'નાની app કે ભાગ પાડવા અઘરો database: પહેલાં scale **up** કરો.' },
        { en: 'Web and API servers that keep no user data in memory: scale **out**.', gu: 'જે web અને API servers memory માં user data રાખતા નથી: તેમને scale **out** કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Keeping login session or uploaded files on one server, then adding a second server. Users get logged out or files go missing.', gu: 'Login session કે upload કરેલી files એક server પર રાખીને બીજું server ઉમેરવું. Users logout થઈ જાય કે files ન મળે.' },
        { en: 'Adding more web servers when the database is the real bottleneck. It only sends more load to the database.', gu: 'ખરો bottleneck database હોય ત્યારે વધુ web servers ઉમેરવા. તેનાથી database પર ભાર ઊલટો વધે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The two pictures', gu: 'ઉદાહરણ 1: બે ચિત્રો' } },
    {
      type: 'p',
      text: {
        en: 'Start with one server and see both directions of growth.',
        gu: 'એક server થી શરૂ કરો અને વધવાની બંને દિશાઓ જુઓ.',
      },
    },
    {
      type: 'code',
      code: `Start           Vertical (scale up)     Horizontal (scale out)

+---------+     +-----------------+     +---------+ +---------+ +---------+
| 2 CPU   |     | 16 CPU          |     | 2 CPU   | | 2 CPU   | | 2 CPU   |
| 4 GB    |     | 64 GB           |     | 4 GB    | | 4 GB    | | 4 GB    |
+---------+     +-----------------+     +---------+ +---------+ +---------+
 1 server        1 bigger server                 3 small servers`,
    },
    { type: 'h', text: { en: 'Example 2: How many servers are needed', gu: 'ઉદાહરણ 2: કેટલા servers જોઈએ' } },
    {
      type: 'p',
      text: {
        en: 'A quick estimate. We keep some spare room so that servers are not at 100 percent.',
        gu: 'એક ઝડપી અંદાજ. Servers 100 percent પર ન ચાલે તે માટે થોડી જગ્યા ખાલી રાખીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `int peakRequestsPerSecond = 4500;
int oneServerCanDo = 1000;
int targetUsePercent = 70;

int safeCapacity = oneServerCanDo * targetUsePercent / 100;
int servers = (peakRequestsPerSecond + safeCapacity - 1) / safeCapacity;

Console.WriteLine($"Safe capacity per server: {safeCapacity}");
Console.WriteLine($"Servers needed: {servers}");
Console.WriteLine($"With one spare: {servers + 1}");`,
      output: `Safe capacity per server: 700
Servers needed: 7
With one spare: 8`,
    },
    { type: 'h', text: { en: 'Example 3: The stateful problem', gu: 'ઉદાહરણ 3: Stateful ની સમસ્યા' } },
    {
      type: 'p',
      text: {
        en: 'Each server has its own memory. The cart added on server A is not visible on server B. Then a shared store fixes it.',
        gu: 'દરેક server ની પોતાની memory હોય છે. Server A પર ઉમેરેલું cart server B પર દેખાતું નથી. પછી shared store તેને સુધારે છે.',
      },
    },
    {
      type: 'code',
      code: `var memoryA = new Dictionary<string, string>();
var memoryB = new Dictionary<string, string>();

memoryA["asha"] = "2 books";
Console.WriteLine($"Server B sees: {memoryB.GetValueOrDefault("asha", "empty cart")}");

var sharedStore = new Dictionary<string, string>();
sharedStore["asha"] = "2 books";
Console.WriteLine($"Server B with shared store: {sharedStore.GetValueOrDefault("asha", "empty cart")}");`,
      output: `Server B sees: empty cart
Server B with shared store: 2 books`,
    },
    {
      type: 'p',
      text: {
        en: 'In a real system the shared store is usually a cache such as Redis, or a database. A server that keeps no user data of its own is called **stateless**.',
        gu: 'ખરી system માં shared store સામાન્ય રીતે Redis જેવું cache કે database હોય છે. જે server પોતાની પાસે user data રાખતું નથી તેને **stateless** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Make an ASP.NET Core app stateless', gu: 'ઉદાહરણ 4: ASP.NET Core app ને stateless બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Session data goes into Redis instead of the memory of one server. This needs the `Microsoft.Extensions.Caching.StackExchangeRedis` package.',
        gu: 'Session data એક server ની memory ને બદલે Redis માં જાય છે. આ માટે `Microsoft.Extensions.Caching.StackExchangeRedis` package જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddStackExchangeRedisCache(options =>
{
    options.Configuration = builder.Configuration.GetConnectionString("Redis");
});
builder.Services.AddSession();

var app = builder.Build();
app.UseSession();

app.MapGet("/visit", (HttpContext context) =>
{
    var count = (context.Session.GetInt32("count") ?? 0) + 1;
    context.Session.SetInt32("count", count);
    return $"Visit {count} served by {Environment.MachineName}";
});

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'When several servers run this app, they must also share the **Data Protection keys**, otherwise one server cannot read the session cookie made by another.',
        gu: 'ઘણા servers આ app ચલાવે ત્યારે તેમણે **Data Protection keys** પણ share કરવી પડે, નહીં તો એક server બીજાએ બનાવેલી session cookie વાંચી શકતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A growth plan for a shop', gu: 'ઉદાહરણ 5: દુકાનની website નો વૃદ્ધિ પ્લાન' } },
    {
      type: 'p',
      text: {
        en: 'Real systems use both kinds of scaling, one step at a time.',
        gu: 'ખરી systems બંને પ્રકારનું scaling વાપરે છે, એક પછી એક પગલે.',
      },
    },
    {
      type: 'code',
      code: `Stage 1:  [ App + Database on one server ]

Stage 2:  [ App server ] ---> [ Database server ]

Stage 3:  [ App server ] ---> [ BIGGER Database server ]      (scale up)

Stage 4:                  +-> [ App 1 ] -+
          [ Load balancer ]-> [ App 2 ] -+-> [ Redis ] + [ Database ]
                          +-> [ App 3 ] -+                    (scale out)`,
    },
    {
      type: 'tip',
      text: {
        en: 'Do not scale out on day one. Build the app stateless, measure it, and add machines when the numbers say so.',
        gu: 'પહેલા દિવસથી scale out ન કરો. App ને stateless બનાવો, માપો, અને આંકડા કહે ત્યારે machines ઉમેરો.',
      },
    },
  ],
  questions: [],
};

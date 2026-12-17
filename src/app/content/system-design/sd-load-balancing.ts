import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-load-balancing',
  title: { en: 'Load Balancing', gu: 'Load Balancing' },
  summary: { en: 'Share incoming requests between many servers so that no single server is overloaded.', gu: 'આવતી requests ઘણા servers માં વહેંચો જેથી કોઈ એક server પર વધુ ભાર ન આવે.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **load balancer** stands in front of a group of servers. Every request comes to it first, and it forwards the request to one of the servers. The client sees only one address.',
        gu: '**Load balancer** servers ના group ની આગળ ઊભું રહે છે. દરેક request પહેલાં તેની પાસે આવે છે, અને તે કોઈ એક server ને આગળ મોકલે છે. Client ને ફક્ત એક જ address દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'Spread the work, so more users can be served.', gu: 'કામ વહેંચાય, એટલે વધુ users ને સેવા મળે.' },
        { en: 'If one server dies, traffic goes to the healthy ones.', gu: 'એક server બંધ થાય તો traffic સાજા servers પર જાય છે.' },
        { en: 'Update servers one at a time without stopping the website.', gu: 'Website બંધ કર્યા વગર servers ને એક પછી એક update કરી શકાય.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a bank, a person at the door gives you a token and sends you to a free counter. If a counter closes for lunch, nobody is sent there.',
        gu: 'Bank માં દરવાજે ઊભેલો માણસ token આપીને તમને ખાલી counter પર મોકલે છે. કોઈ counter જમવા માટે બંધ હોય તો ત્યાં કોઈને મોકલાતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Common algorithms', gu: 'સામાન્ય algorithms' } },
    {
      type: 'table',
      head: [
        { en: 'Algorithm', gu: 'Algorithm' },
        { en: 'How it picks', gu: 'કેવી રીતે પસંદ કરે' },
      ],
      rows: [
        [{ en: 'Round robin', gu: 'Round robin' }, { en: 'One after another, in turn.', gu: 'વારા પ્રમાણે, એક પછી એક.' }],
        [{ en: 'Weighted round robin', gu: 'Weighted round robin' }, { en: 'Bigger servers get more turns.', gu: 'મોટા servers ને વધુ વારા મળે.' }],
        [{ en: 'Least connections', gu: 'Least connections' }, { en: 'The server with the fewest open requests.', gu: 'સૌથી ઓછી ચાલુ requests વાળું server.' }],
        [{ en: 'IP hash', gu: 'IP hash' }, { en: 'The same client address goes to the same server.', gu: 'એક જ client address એક જ server પર જાય.' }],
      ],
    },
    { type: 'h', text: { en: 'Layer 4 and layer 7', gu: 'Layer 4 અને layer 7' } },
    {
      type: 'p',
      text: {
        en: 'A **layer 4** balancer looks only at IP addresses and ports, so it is simple and fast. A **layer 7** balancer reads the HTTP request, so it can route by path, host or header, for example `/images` to one group and `/api` to another.',
        gu: '**Layer 4** balancer ફક્ત IP address અને port જુએ છે, એટલે સરળ અને ઝડપી છે. **Layer 7** balancer HTTP request વાંચે છે, એટલે path, host કે header પ્રમાણે મોકલી શકે, જેમ કે `/images` એક group પર અને `/api` બીજા પર.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running only **one** load balancer. It becomes the single point of failure. Use a pair or a managed cloud service.', gu: 'ફક્ત **એક** load balancer રાખવું. તે single point of failure બની જાય છે. બે રાખો કે cloud ની managed service વાપરો.' },
        { en: 'No health check, so requests keep going to a dead server.', gu: 'Health check ન રાખવો, એટલે બંધ server પર requests જતી રહે છે.' },
        { en: 'Depending on **sticky sessions** to hide state kept in server memory. When that server fails, the state is lost.', gu: 'Server memory માં રાખેલા state માટે **sticky sessions** પર આધાર રાખવો. તે server બંધ થાય તો state ગુમ થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Where it sits', gu: 'ઉદાહરણ 1: તે ક્યાં ગોઠવાય છે' } },
    {
      type: 'p',
      text: {
        en: 'The client talks to one public address. The servers stay in a private network.',
        gu: 'Client એક public address સાથે વાત કરે છે. Servers private network માં રહે છે.',
      },
    },
    {
      type: 'code',
      code: `                                      +--> App 1  10.0.0.11
Browser --> https://shop.example.com  |
            [ Load balancer ] --------+--> App 2  10.0.0.12
                                      |
                                      +--> App 3  10.0.0.13`,
    },
    { type: 'h', text: { en: 'Example 2: Round robin in C#', gu: 'ઉદાહરણ 2: C# માં round robin' } },
    {
      type: 'p',
      text: {
        en: 'A counter and the `%` (remainder) operator are enough.',
        gu: 'એક counter અને `%` (શેષ) operator પૂરતા છે.',
      },
    },
    {
      type: 'code',
      code: `string[] servers = { "app1", "app2", "app3" };
int next = 0;

for (int request = 1; request <= 5; request++)
{
    var server = servers[next % servers.Length];
    next++;
    Console.WriteLine($"Request {request} -> {server}");
}`,
      output: `Request 1 -> app1
Request 2 -> app2
Request 3 -> app3
Request 4 -> app1
Request 5 -> app2`,
    },
    { type: 'h', text: { en: 'Example 3: Least connections with a health check', gu: 'ઉદાહરણ 3: Health check સાથે least connections' } },
    {
      type: 'p',
      text: {
        en: 'First remove unhealthy servers, then choose the one doing the least work.',
        gu: 'પહેલાં બીમાર servers કાઢો, પછી સૌથી ઓછું કામ કરતું server પસંદ કરો.',
      },
    },
    {
      type: 'code',
      code: `var servers = new List<Server>
{
    new("app1", 12, true),
    new("app2", 3, false),
    new("app3", 7, true),
};

var chosen = servers.Where(s => s.Healthy).MinBy(s => s.OpenRequests)!;
Console.WriteLine($"Send to {chosen.Name}");

record Server(string Name, int OpenRequests, bool Healthy);`,
      output: `Send to app3`,
    },
    {
      type: 'p',
      text: {
        en: '`app2` has the fewest requests, but it is not healthy, so it is skipped.',
        gu: '`app2` પાસે સૌથી ઓછી requests છે, પણ તે healthy નથી, એટલે તેને છોડી દેવાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: An nginx config', gu: 'ઉદાહરણ 4: nginx નું config' } },
    {
      type: 'p',
      text: {
        en: 'This sample sends `app1` twice as much traffic. If a server fails 3 times, nginx leaves it out for 30 seconds. The `backup` server is used only when the others are down.',
        gu: 'આ નમૂનો `app1` ને બમણો traffic મોકલે છે. કોઈ server 3 વાર નિષ્ફળ જાય તો nginx તેને 30 seconds બાજુ પર રાખે છે. `backup` server ત્યારે જ વપરાય જ્યારે બાકીના બંધ હોય.',
      },
    },
    {
      type: 'code',
      code: `upstream shop_api {
    least_conn;
    server 10.0.0.11:8080 weight=2 max_fails=3 fail_timeout=30s;
    server 10.0.0.12:8080 max_fails=3 fail_timeout=30s;
    server 10.0.0.13:8080 backup;
}

server {
    listen 80;
    server_name shop.example.com;

    location / {
        proxy_pass http://shop_api;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`,
    },
    { type: 'h', text: { en: 'Example 5: Health endpoint and real client IP', gu: 'ઉદાહરણ 5: Health endpoint અને ખરો client IP' } },
    {
      type: 'p',
      text: {
        en: 'An app behind a balancer needs two things: an address that says "I am fine", and a way to know the real client, because every request now comes from the balancer.',
        gu: 'Balancer પાછળની app ને બે વસ્તુ જોઈએ: "હું બરાબર છું" એમ કહેતું address, અને ખરો client જાણવાની રીત, કારણ કે હવે દરેક request balancer પાસેથી આવે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using Microsoft.AspNetCore.HttpOverrides;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddHealthChecks();

builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    options.KnownProxies.Add(IPAddress.Parse("10.0.0.5"));
});

var app = builder.Build();
app.UseForwardedHeaders();
app.MapHealthChecks("/health");
app.MapGet("/", (HttpContext context) => $"Your IP: {context.Connection.RemoteIpAddress}");
app.Run();`,
    },
    {
      type: 'tip',
      text: {
        en: 'Trust the `X-Forwarded-For` header only from your own proxy. Anyone else can write any value in it.',
        gu: '`X-Forwarded-For` header પર ફક્ત તમારા પોતાના proxy પાસેથી જ ભરોસો કરો. બીજું કોઈ પણ તેમાં ગમે તે value લખી શકે.',
      },
    },
  ],
  questions: [],
};

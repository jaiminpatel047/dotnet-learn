import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-api-gateway',
  title: { en: 'API Gateway with YARP', gu: 'YARP થી API Gateway' },
  summary: { en: 'Put one front door before your services and configure it with YARP in ASP.NET Core.', gu: 'તમારી services આગળ એક મુખ્ય દરવાજો મૂકો અને ASP.NET Core માં YARP થી configure કરો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'An **API gateway** is the single entry point for clients. It receives each request and forwards it to the correct service. **YARP** (Yet Another Reverse Proxy) is a .NET library that turns an ASP.NET Core app into such a gateway.', gu: '**API gateway** clients માટે એક જ પ્રવેશદ્વાર છે. તે દરેક request લે છે અને સાચી service ને મોકલે છે. **YARP** (Yet Another Reverse Proxy) એક .NET library છે જે ASP.NET Core app ને આવો gateway બનાવે છે.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'Without a gateway, the browser must know the address of every service, and each service repeats CORS, login checks and rate limits. With a gateway the client knows one address and you can move services freely behind it.', gu: 'Gateway વગર browser ને દરેક service નું address ખબર હોવું જોઈએ, અને દરેક service માં CORS, login check અને rate limit ફરી લખવાં પડે. Gateway હોય તો client ને એક જ address ખબર હોય અને પાછળ services સરળતાથી ખસેડી શકાય.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'It is like the reception desk of an office. Visitors do not search every room. Reception checks who they are and sends them to the right person.', gu: 'તે office ના reception desk જેવું છે. મુલાકાતી દરેક room શોધતો નથી. Reception તે કોણ છે તે ચકાસીને સાચી વ્યક્તિ પાસે મોકલે છે.' } },
    { type: 'h', text: { en: 'The parts of YARP', gu: 'YARP ના ભાગ' } },
    {
      type: 'table',
      head: [{ en: 'Part', gu: 'ભાગ' }, { en: 'What it does', gu: 'શું કરે છે' }],
      rows: [
        [{ en: 'Route', gu: 'Route' }, { en: 'Matches an incoming request, for example by path.', gu: 'આવતી request ને match કરે, જેમ કે path થી.' }],
        [{ en: 'Cluster', gu: 'Cluster' }, { en: 'A group of servers that can handle it.', gu: 'તેને સંભાળી શકે તેવા servers નો સમૂહ.' }],
        [{ en: 'Destination', gu: 'Destination' }, { en: 'One server address inside a cluster.', gu: 'Cluster ની અંદર એક server address.' }],
        [{ en: 'Transform', gu: 'Transform' }, { en: 'Changes the request or response on the way.', gu: 'રસ્તામાં request કે response બદલે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    { type: 'p', text: { en: 'Use a gateway when clients talk to more than one service. Keep it thin: routing and cross-cutting work such as authentication, rate limiting and logging belong here. Business rules do not.', gu: 'Clients એક કરતાં વધુ service સાથે વાત કરતા હોય ત્યારે gateway વાપરો. તેને હળવો રાખો: routing અને authentication, rate limiting, logging જેવાં સામાન્ય કામ અહીં હોય. Business rules નહીં.' } },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    { type: 'list', items: [
      { en: 'Putting business logic in the gateway, which makes it a new monolith.', gu: 'Gateway માં business logic મૂકવું, જેથી તે નવો monolith બને.' },
      { en: 'Running only one gateway instance, so it becomes a single point of failure.', gu: 'ફક્ત એક gateway instance ચલાવવો, જેથી તે single point of failure બને.' },
      { en: 'Trusting that the gateway checked everything. Each service should still check permissions.', gu: 'Gateway એ બધું ચકાસી લીધું છે તેમ માનવું. દરેક service એ પણ permissions ચકાસવી જોઈએ.' },
    ] },
    { type: 'h', text: { en: 'Example 1: The picture', gu: 'ઉદાહરણ 1: ચિત્ર' } },
    { type: 'p', text: { en: 'The path decides which service receives the request.', gu: 'Path નક્કી કરે છે કે request કઈ service ને મળશે.' } },
    { type: 'code', code: `Client  GET https://api.example.com/catalog/items
   |
   v
Gateway  path starts with /catalog -> catalog cluster
         path starts with /orders  -> orders cluster
   |
   v
Catalog service  GET /items` },
    { type: 'h', text: { en: 'Example 2: The smallest gateway', gu: 'ઉદાહરણ 2: સૌથી નાનો gateway' } },
    { type: 'p', text: { en: 'Add the package with `dotnet add package Yarp.ReverseProxy`. Then this `Program.cs` reads all routes from configuration.', gu: '`dotnet add package Yarp.ReverseProxy` થી package ઉમેરો. પછી આ `Program.cs` બધા routes configuration માંથી વાંચે છે.' } },
    { type: 'code', code: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddReverseProxy()
    .LoadFromConfig(builder.Configuration.GetSection("ReverseProxy"));

var app = builder.Build();

app.MapReverseProxy();

app.Run();` },
    { type: 'h', text: { en: 'Example 3: Routes and clusters', gu: 'ઉદાહરણ 3: Routes અને clusters' } },
    { type: 'p', text: { en: 'This `appsettings.json` sends `/catalog/...` to one service and `/orders/...` to another. `PathRemovePrefix` cuts the first part before forwarding.', gu: 'આ `appsettings.json` `/catalog/...` ને એક service અને `/orders/...` ને બીજી service પર મોકલે છે. `PathRemovePrefix` આગળ મોકલતા પહેલાં પહેલો ભાગ કાઢે છે.' } },
    { type: 'code', code: `{
  "ReverseProxy": {
    "Routes": {
      "catalog-route": {
        "ClusterId": "catalog",
        "Match": { "Path": "/catalog/{**rest}" },
        "Transforms": [ { "PathRemovePrefix": "/catalog" } ]
      },
      "orders-route": {
        "ClusterId": "orders",
        "Match": { "Path": "/orders/{**rest}" },
        "Transforms": [ { "PathRemovePrefix": "/orders" } ]
      }
    },
    "Clusters": {
      "catalog": {
        "Destinations": { "d1": { "Address": "http://localhost:5001/" } }
      },
      "orders": {
        "Destinations": { "d1": { "Address": "http://localhost:5002/" } }
      }
    }
  }
}` },
    { type: 'h', text: { en: 'Example 4: Load balancing and health checks', gu: 'ઉદાહરણ 4: Load balancing અને health checks' } },
    { type: 'p', text: { en: 'A cluster can have several destinations. YARP shares requests between them and stops using one that fails its health check.', gu: 'Cluster માં ઘણા destinations હોઈ શકે. YARP requests તેમની વચ્ચે વહેંચે છે અને health check માં fail થયેલાને વાપરવાનું બંધ કરે છે.' } },
    { type: 'code', code: `{
  "ReverseProxy": {
    "Clusters": {
      "catalog": {
        "LoadBalancingPolicy": "RoundRobin",
        "HealthCheck": {
          "Active": {
            "Enabled": true,
            "Interval": "00:00:10",
            "Timeout": "00:00:03",
            "Path": "/health"
          }
        },
        "Destinations": {
          "d1": { "Address": "http://localhost:5001/" },
          "d2": { "Address": "http://localhost:5011/" }
        }
      }
    }
  }
}` },
    { type: 'p', text: { en: 'This shows only the `catalog` cluster. The routes from Example 3 stay as they are.', gu: 'અહીં ફક્ત `catalog` cluster બતાવ્યું છે. Example 3 ના routes તેમ જ રહે છે.' } },
    { type: 'h', text: { en: 'Example 5: Login check and rate limit at the front door', gu: 'ઉદાહરણ 5: મુખ્ય દરવાજે login check અને rate limit' } },
    { type: 'p', text: { en: 'The gateway validates the token and limits how often requests may arrive. This also needs the `Microsoft.AspNetCore.Authentication.JwtBearer` package.', gu: 'Gateway token ચકાસે છે અને requests કેટલી વાર આવી શકે તે મર્યાદિત કરે છે. તે માટે `Microsoft.AspNetCore.Authentication.JwtBearer` package પણ જોઈએ.' } },
    { type: 'code', code: `using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = "https://login.example.com";
        options.Audience = "shop-api";
    });

builder.Services.AddAuthorization(options =>
    options.AddPolicy("signed-in", policy => policy.RequireAuthenticatedUser()));

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddPolicy("per-client", context =>
        RateLimitPartition.GetFixedWindowLimiter(
            context.Connection.RemoteIpAddress?.ToString() ?? "unknown",
            _ => new FixedWindowRateLimiterOptions
            {
                PermitLimit = 100,
                Window = TimeSpan.FromMinutes(1)
            }));
});

builder.Services.AddReverseProxy()
    .LoadFromConfig(builder.Configuration.GetSection("ReverseProxy"));

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();
app.UseRateLimiter();

app.MapReverseProxy();

app.Run();` },
    { type: 'p', text: { en: 'Turn the rules on per route in configuration with `"AuthorizationPolicy": "signed-in"` and `"RateLimiterPolicy": "per-client"`.', gu: 'Configuration માં દરેક route પર `"AuthorizationPolicy": "signed-in"` અને `"RateLimiterPolicy": "per-client"` લખીને rules ચાલુ કરો.' } },
    { type: 'tip', text: { en: 'A route without `AuthorizationPolicy` is open to everyone unless you set a fallback policy. Check every route.', gu: 'Fallback policy ન હોય તો `AuthorizationPolicy` વગરનો route બધા માટે ખુલ્લો છે. દરેક route ચકાસો.' } },
  ],
  questions: [],
};

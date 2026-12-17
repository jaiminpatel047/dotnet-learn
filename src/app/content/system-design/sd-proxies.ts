import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-proxies',
  title: { en: 'Forward and Reverse Proxy', gu: 'Forward અને Reverse Proxy' },
  summary: { en: 'A proxy is a middle server: a forward proxy acts for the client and a reverse proxy acts for the server.', gu: 'Proxy એ વચ્ચેનું server છે: forward proxy client વતી કામ કરે છે અને reverse proxy server વતી.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **proxy** receives a request and passes it on for someone else. A **forward proxy** stands in front of clients. A **reverse proxy** stands in front of servers.',
        gu: '**Proxy** request લે છે અને બીજા કોઈ વતી આગળ મોકલે છે. **Forward proxy** clients ની આગળ ઊભું રહે છે. **Reverse proxy** servers ની આગળ ઊભું રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One middle point lets you control, protect, cache and record traffic without changing every client or every server.',
        gu: 'વચ્ચેનું એક સ્થાન હોય તો દરેક client કે દરેક server બદલ્યા વગર traffic ને નિયંત્રિત, સુરક્ષિત, cache અને નોંધી શકાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A forward proxy is an assistant who makes calls on your behalf: the other side sees the assistant. A reverse proxy is the company receptionist: you call one number and do not know which employee will answer.',
        gu: 'Forward proxy એ તમારા વતી ફોન કરનાર સહાયક છે: સામેવાળાને સહાયક દેખાય છે. Reverse proxy એ કંપનીનો receptionist છે: તમે એક number લગાવો છો અને કયો કર્મચારી જવાબ આપશે તે જાણતા નથી.',
      },
    },
    { type: 'h', text: { en: 'The difference', gu: 'ફરક' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Forward proxy', gu: 'Forward proxy' },
        { en: 'Reverse proxy', gu: 'Reverse proxy' },
      ],
      rows: [
        [{ en: 'Works for', gu: 'કોના વતી' }, { en: 'Clients', gu: 'Clients' }, { en: 'Servers', gu: 'Servers' }],
        [{ en: 'Who sets it up', gu: 'કોણ ગોઠવે છે' }, { en: 'The client side, such as a company network.', gu: 'Client બાજુ, જેમ કે કંપનીનું network.' }, { en: 'The owner of the website.', gu: 'Website ના માલિક.' }],
        [{ en: 'What is hidden', gu: 'શું છુપાય છે' }, { en: 'The client address from the website.', gu: 'Website થી client નું address.' }, { en: 'The real servers from the client.', gu: 'Client થી અસલ servers.' }],
        [{ en: 'Common uses', gu: 'સામાન્ય ઉપયોગ' }, { en: 'Filtering, auditing, shared cache.', gu: 'Filtering, audit, સહિયારું cache.' }, { en: 'HTTPS, load balancing, caching.', gu: 'HTTPS, load balancing, caching.' }],
      ],
    },
    { type: 'h', text: { en: 'Related words', gu: 'સંબંધિત શબ્દો' } },
    {
      type: 'list',
      items: [
        { en: 'A **load balancer** is a reverse proxy that shares work between several copies.', gu: '**Load balancer** એ ઘણી copies વચ્ચે કામ વહેંચતું reverse proxy છે.' },
        { en: 'An **API gateway** is a reverse proxy with API features such as authentication and rate limits.', gu: '**API gateway** એ authentication અને rate limit જેવી API સુવિધા વાળું reverse proxy છે.' },
        { en: 'A **CDN** is a set of caching reverse proxies spread around the world.', gu: '**CDN** એ દુનિયાભરમાં ફેલાયેલા cache કરતા reverse proxies નો સમૂહ છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Logging the proxy address as the user address. Read the forwarded headers, but only from a proxy you trust.', gu: 'Proxy ના address ને user નું address ગણીને log કરવું. Forwarded headers વાંચો, પણ ફક્ત ભરોસાપાત્ર proxy ના.' },
        { en: 'Caching private pages in a shared cache, so one user sees another user\'s data.', gu: 'ખાનગી pages સહિયારા cache માં રાખવા, જેથી એક user ને બીજાનો data દેખાય.' },
        { en: 'Forgetting WebSocket settings or timeouts in the proxy, and then blaming the application.', gu: 'Proxy માં WebSocket settings કે timeout ભૂલી જવા અને પછી application ને દોષ દેવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The two directions', gu: 'ઉદાહરણ 1: બે દિશા' } },
    {
      type: 'p',
      text: {
        en: 'Look at which side the proxy belongs to.',
        gu: 'Proxy કઈ બાજુનું છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `FORWARD PROXY (belongs to the client side)

  [PC 1] \\
  [PC 2] ---> [Forward proxy] ---> Internet ---> website
  [PC 3] /
  The website sees only the proxy.

REVERSE PROXY (belongs to the server side)

                                                  / [App server 1]
  client ---> Internet ---> [Reverse proxy] ---> - [App server 2]
                                                  \\ [App server 3]
  The client sees only the proxy.`,
    },
    { type: 'h', text: { en: 'Example 2: Sending a request through a forward proxy', gu: 'ઉદાહરણ 2: Forward proxy મારફતે request' } },
    {
      type: 'p',
      text: {
        en: '`curl` can be told to use a proxy. The proxy name here is a placeholder; use only a proxy that you are allowed to use.',
        gu: '`curl` ને proxy વાપરવાનું કહી શકાય છે. અહીં proxy નું નામ placeholder છે; તમને પરવાનગી હોય તે જ proxy વાપરો.',
      },
    },
    {
      type: 'code',
      code: `# one request through the proxy
curl -x http://proxy.example.com:8080 https://example.com/

# the same setting for every command in this shell
export https_proxy=http://proxy.example.com:8080
curl https://example.com/

# do not use the proxy for local addresses
export no_proxy=localhost,127.0.0.1`,
    },
    { type: 'h', text: { en: 'Example 3: HTTPS through a forward proxy', gu: 'ઉદાહરણ 3: Forward proxy માંથી HTTPS' } },
    {
      type: 'p',
      text: {
        en: 'For HTTPS the client first asks the proxy to open a tunnel with `CONNECT`. After that, the encrypted bytes pass through. This is a sample.',
        gu: 'HTTPS માટે client પહેલાં `CONNECT` થી proxy ને tunnel ખોલવા કહે છે. પછી encrypted bytes તેમાંથી પસાર થાય છે. આ નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `CONNECT example.com:443 HTTP/1.1
Host: example.com:443

HTTP/1.1 200 Connection Established

(now the TLS handshake and encrypted data flow through the tunnel)`,
    },
    {
      type: 'p',
      text: {
        en: 'In a plain tunnel the proxy knows the host name and port, but it cannot read the pages or passwords inside.',
        gu: 'સાદા tunnel માં proxy ને host નું નામ અને port ખબર હોય છે, પણ અંદરના pages કે password વાંચી શકતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: An Nginx reverse proxy with HTTPS', gu: 'ઉદાહરણ 4: HTTPS સાથે Nginx reverse proxy' } },
    {
      type: 'p',
      text: {
        en: 'Nginx handles HTTPS and shares requests between two app servers. The certificate paths are placeholders.',
        gu: 'Nginx HTTPS સંભાળે છે અને બે app servers વચ્ચે requests વહેંચે છે. Certificate ના paths placeholder છે.',
      },
    },
    {
      type: 'code',
      code: `upstream app {
    server 10.0.0.21:8080;
    server 10.0.0.22:8080;
}

server {
    listen 443 ssl;
    server_name shop.example.com;

    ssl_certificate     /etc/nginx/certs/shop.crt;
    ssl_certificate_key /etc/nginx/certs/shop.key;

    location / {
        proxy_pass http://app;
        proxy_set_header Host              $host;
        proxy_set_header X-Forwarded-For   $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`,
    },
    { type: 'h', text: { en: 'Example 5: ASP.NET Core behind a proxy', gu: 'ઉદાહરણ 5: Proxy પાછળ ASP.NET Core' } },
    {
      type: 'p',
      text: {
        en: 'The app must be told to believe the forwarded headers, and only when they come from your own proxy.',
        gu: 'App ને forwarded headers માનવાનું કહેવું પડે છે, અને તે પણ ફક્ત તમારા પોતાના proxy માંથી આવે ત્યારે.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using Microsoft.AspNetCore.HttpOverrides;

var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    options.KnownProxies.Add(IPAddress.Parse("10.0.0.5"));
});

var app = builder.Build();

app.UseForwardedHeaders();

app.MapGet("/whoami", (HttpContext context) =>
    $"{context.Request.Scheme} from {context.Connection.RemoteIpAddress}");

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'Put `UseForwardedHeaders()` first, so that later middleware sees the real client address and `https`.',
        gu: '`UseForwardedHeaders()` ને સૌથી પહેલાં મૂકો, જેથી પછીના middleware ને અસલ client address અને `https` દેખાય.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'To remember the difference, ask: "Whose side is the proxy on?" Client side is forward; server side is reverse.',
        gu: 'ફરક યાદ રાખવા પૂછો: "Proxy કોની બાજુ છે?" Client ની બાજુ એટલે forward; server ની બાજુ એટલે reverse.',
      },
    },
  ],
  questions: [],
};

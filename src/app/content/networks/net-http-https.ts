import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-http-https',
  title: { en: 'HTTP and HTTPS', gu: 'HTTP અને HTTPS' },
  summary: { en: 'The request and response language of the web, and its encrypted form.', gu: 'Web ની request અને response વાળી ભાષા, અને તેનું encrypted રૂપ.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**HTTP** (HyperText Transfer Protocol) is the set of rules a **client** (browser, mobile app) and a **server** use to talk. The client sends a **request** and the server sends back a **response**. **HTTPS** is the same HTTP, but carried inside an encrypted **TLS** connection.',
        gu: '**HTTP** (HyperText Transfer Protocol) એ નિયમો છે જેનાથી **client** (browser, mobile app) અને **server** વાત કરે છે. Client **request** મોકલે છે અને server **response** પાછો આપે છે. **HTTPS** એ જ HTTP છે, પણ encrypted **TLS** connection ની અંદર જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Both sides need an agreed format, so any browser can talk to any server. HTTPS is needed because plain HTTP can be read and changed by anyone on the path, for example on public Wi-Fi.',
        gu: 'બંને બાજુને એક નક્કી format જોઈએ, જેથી કોઈ પણ browser કોઈ પણ server સાથે વાત કરી શકે. HTTPS જરૂરી છે કારણ કે સાદા HTTP ને રસ્તામાં કોઈ પણ વાંચી અને બદલી શકે છે, જેમ કે public Wi-Fi પર.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'HTTP is like a **postcard**: the postman can read it. HTTPS is like a letter in a **sealed, locked box**: the postman still sees the address, but not what is inside.',
        gu: 'HTTP **postcard** જેવું છે: ટપાલી તેને વાંચી શકે. HTTPS **તાળું મારેલા box** માં મૂકેલા પત્ર જેવું છે: ટપાલીને સરનામું દેખાય છે, પણ અંદર શું છે તે નહીં.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Method', gu: 'Method' }, { en: '`GET` read, `POST` create, `PUT` replace, `PATCH` change a part, `DELETE` remove.', gu: '`GET` વાંચો, `POST` બનાવો, `PUT` બદલો, `PATCH` અમુક ભાગ બદલો, `DELETE` કાઢો.' }],
        [{ en: 'Path', gu: 'Path' }, { en: 'Which thing you want, for example `/students/5`.', gu: 'કઈ વસ્તુ જોઈએ છે, જેમ કે `/students/5`.' }],
        [{ en: 'Headers', gu: 'Headers' }, { en: 'Extra information such as `Content-Type`.', gu: '`Content-Type` જેવી વધારાની માહિતી.' }],
        [{ en: 'Body', gu: 'Body' }, { en: 'The data itself, often JSON.', gu: 'મુખ્ય data, ઘણી વાર JSON.' }],
        [{ en: 'Status code', gu: 'Status code' }, { en: '`2xx` success, `3xx` redirect, `4xx` client mistake, `5xx` server mistake.', gu: '`2xx` સફળ, `3xx` redirect, `4xx` client ની ભૂલ, `5xx` server ની ભૂલ.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'HTTP is **stateless**: the server does not remember the earlier request by itself. That is why cookies or tokens are sent again each time. HTTP/1.1 and HTTP/2 run over **TCP**; HTTP/3 runs over **QUIC**, which uses UDP. The default ports are 80 for HTTP and 443 for HTTPS.',
        gu: 'HTTP **stateless** છે: server આગળની request જાતે યાદ રાખતું નથી. એટલે cookies કે tokens દર વખતે ફરી મોકલાય છે. HTTP/1.1 અને HTTP/2 **TCP** પર ચાલે છે; HTTP/3 **QUIC** પર ચાલે છે, જે UDP વાપરે છે. Default ports: HTTP માટે 80 અને HTTPS માટે 443.',
      },
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use **HTTPS everywhere**, also for internal admin pages and APIs.', gu: '**બધે HTTPS** વાપરો, internal admin pages અને APIs માટે પણ.' },
        { en: 'Do not put passwords or tokens in the URL. URLs get saved in browser history and server logs, even with HTTPS.', gu: 'URL માં password કે token ન મૂકો. HTTPS હોય તો પણ URL browser history અને server logs માં save થાય છે.' },
        { en: 'Do not return `200 OK` for a failed request. Use the correct status code.', gu: 'Request fail થાય ત્યારે `200 OK` ન આપો. સાચો status code વાપરો.' },
        { en: 'Do not change data with `GET`. Browsers and caches may repeat it.', gu: '`GET` થી data ન બદલો. Browser અને cache તેને ફરી ચલાવી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A simple GET', gu: 'ઉદાહરણ 1: સાદી GET' } },
    {
      type: 'p',
      text: {
        en: 'This is what travels on the wire in HTTP/1.1. The response below is a sample.',
        gu: 'HTTP/1.1 માં network પર આ જાય છે. નીચેનો response એક નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `GET /hello HTTP/1.1
Host: example.com
Accept: text/plain

HTTP/1.1 200 OK
Content-Type: text/plain
Content-Length: 5

Hello`,
    },
    {
      type: 'p',
      text: {
        en: 'The first line has the method, path and version. An empty line separates headers from the body.',
        gu: 'પહેલી line માં method, path અને version છે. ખાલી line headers અને body ને અલગ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: POST with JSON', gu: 'ઉદાહરણ 2: JSON સાથે POST' } },
    {
      type: 'p',
      text: {
        en: 'Creating a new record. `201 Created` and the `Location` header tell the client where the new record is. This is a sample exchange.',
        gu: 'નવો record બનાવવો. `201 Created` અને `Location` header client ને કહે છે કે નવો record ક્યાં છે. આ નમૂનારૂપ વાતચીત છે.',
      },
    },
    {
      type: 'code',
      code: `POST /students HTTP/1.1
Host: api.example.com
Content-Type: application/json
Content-Length: 26

{"name":"Asha","marks":78}

HTTP/1.1 201 Created
Location: /students/101
Content-Type: application/json

{"id":101,"name":"Asha","marks":78}`,
    },
    { type: 'h', text: { en: 'Example 3: See it with curl', gu: 'ઉદાહરણ 3: curl થી જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`curl` is a command line client. These commands are safe to run against `example.com`. Your output will differ, so none is shown.',
        gu: '`curl` command line client છે. આ commands `example.com` સામે ચલાવવા સલામત છે. તમારું output અલગ હશે, એટલે અહીં બતાવ્યું નથી.',
      },
    },
    {
      type: 'code',
      code: `# only the response headers
curl -I https://example.com

# request and response headers, plus TLS details
curl -v https://example.com

# send JSON with POST (change the URL to your own API)
curl -X POST https://api.example.com/students \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Asha","marks":78}'`,
    },
    { type: 'h', text: { en: 'Example 4: Redirect HTTP to HTTPS', gu: 'ઉદાહરણ 4: HTTP થી HTTPS પર redirect' } },
    {
      type: 'p',
      text: {
        en: 'A server should push visitors to HTTPS. **HSTS** then tells the browser to use only HTTPS next time. This is a sample exchange.',
        gu: 'Server એ મુલાકાતીઓને HTTPS પર મોકલવા જોઈએ. પછી **HSTS** browser ને કહે છે કે હવેથી ફક્ત HTTPS વાપરવું. આ નમૂનારૂપ વાતચીત છે.',
      },
    },
    {
      type: 'code',
      code: `GET /login HTTP/1.1
Host: example.com

HTTP/1.1 308 Permanent Redirect
Location: https://example.com/login

--- the browser now opens a TLS connection on port 443 ---

GET /login HTTP/1.1
Host: example.com

HTTP/1.1 200 OK
Strict-Transport-Security: max-age=31536000
Set-Cookie: session=PLACEHOLDER; Secure; HttpOnly; SameSite=Lax`,
    },
    {
      type: 'p',
      text: {
        en: '`Secure` sends the cookie only over HTTPS. `HttpOnly` hides it from JavaScript.',
        gu: '`Secure` cookie ને ફક્ત HTTPS પર મોકલે છે. `HttpOnly` તેને JavaScript થી છુપાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A client that checks the status code', gu: 'ઉદાહરણ 5: Status code ચકાસતો client' } },
    {
      type: 'p',
      text: {
        en: 'In C# we build a request and then decide what to do from the status code. To keep the example self-contained, the responses are created in code and nothing is sent over the network.',
        gu: 'C# માં આપણે request બનાવીએ છીએ અને status code પરથી શું કરવું તે નક્કી કરીએ છીએ. ઉદાહરણ સ્વતંત્ર રહે તે માટે responses કોડમાં જ બનાવ્યા છે, network પર કંઈ મોકલાતું નથી.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Net;
using System.Net.Http;

var request = new HttpRequestMessage(HttpMethod.Get, "https://api.example.com/students/101");
Console.WriteLine($"{request.Method} {request.RequestUri!.AbsolutePath}");
Console.WriteLine($"Host: {request.RequestUri.Host}, port: {request.RequestUri.Port}");

HttpStatusCode[] codes =
{
    HttpStatusCode.OK,
    HttpStatusCode.NotFound,
    HttpStatusCode.ServiceUnavailable
};

foreach (var code in codes)
{
    var response = new HttpResponseMessage(code);
    string action = (int)response.StatusCode switch
    {
        >= 200 and < 300 => "use the data",
        >= 400 and < 500 => "fix the request",
        >= 500 => "retry later",
        _ => "follow or inspect"
    };
    Console.WriteLine($"{(int)code} {code}: {action}");
}`,
      output: `GET /students/101
Host: api.example.com, port: 443
200 OK: use the data
404 NotFound: fix the request
503 ServiceUnavailable: retry later`,
    },
    {
      type: 'tip',
      text: {
        en: 'HTTPS protects the data **on the way**. It does not prove that the website is honest, and it does not protect data after it reaches the server.',
        gu: 'HTTPS data ને **રસ્તામાં** સુરક્ષિત રાખે છે. તે સાબિત કરતું નથી કે website પ્રામાણિક છે, અને server પર પહોંચ્યા પછી data નું રક્ષણ કરતું નથી.',
      },
    },
  ],
  questions: [],
};

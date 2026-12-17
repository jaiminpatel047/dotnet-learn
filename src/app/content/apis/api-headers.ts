import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-headers',
  title: { en: 'Headers', gu: 'Headers' },
  summary: { en: 'Name and value pairs that carry extra information about a request or response.', gu: 'Request કે response વિશે વધારાની માહિતી લઈ જતી name અને value ની જોડીઓ.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **header** is a line like `Content-Type: application/json`. It describes the message, the sender or how to handle the data. Header names are not case sensitive.',
        gu: '**Header** એટલે `Content-Type: application/json` જેવી line. તે message, મોકલનાર કે data ને કેમ સંભાળવો તેનું વર્ણન કરે છે. Header ના નામમાં capital-small નો ફરક પડતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The body holds the data itself. Things like the format, the login token or caching rules are about the data, so they travel separately in headers.',
        gu: 'Body માં મૂળ data હોય છે. Format, login token કે caching ના નિયમો data વિશેની વાત છે, એટલે તે અલગથી headers માં જાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A parcel has stickers: "fragile", "keep upright", the sender name. Nobody opens the box to read them. Headers are those stickers.',
        gu: 'Parcel પર sticker હોય છે: "fragile", "સીધું રાખો", મોકલનારનું નામ. તે વાંચવા box ખોલવું પડતું નથી. Headers એ sticker છે.',
      },
    },
    { type: 'h', text: { en: 'Common headers', gu: 'સામાન્ય headers' } },
    {
      type: 'table',
      head: [
        { en: 'Header', gu: 'Header' },
        { en: 'What it says', gu: 'તે શું કહે છે' },
      ],
      rows: [
        [{ en: 'Content-Type', gu: 'Content-Type' }, { en: 'Format of the body being sent.', gu: 'મોકલાતી body નો format.' }],
        [{ en: 'Accept', gu: 'Accept' }, { en: 'Formats the client would like back.', gu: 'Client ને કયો format પાછો જોઈએ.' }],
        [{ en: 'Authorization', gu: 'Authorization' }, { en: 'Proof of who you are.', gu: 'તમે કોણ છો તેનો પુરાવો.' }],
        [{ en: 'User-Agent', gu: 'User-Agent' }, { en: 'Which program is calling.', gu: 'કયો program call કરે છે.' }],
        [{ en: 'Cache-Control', gu: 'Cache-Control' }, { en: 'Whether and how long to reuse.', gu: 'ફરી વાપરવું કે નહીં અને કેટલો સમય.' }],
        [{ en: 'ETag', gu: 'ETag' }, { en: 'A version mark of the resource.', gu: 'Resource ના version ની નિશાની.' }],
        [{ en: 'Location', gu: 'Location' }, { en: 'Where the new or moved resource is.', gu: 'નવું કે ખસેડેલું resource ક્યાં છે.' }],
        [{ en: 'Retry-After', gu: 'Retry-After' }, { en: 'How long to wait before trying again.', gu: 'ફરી પ્રયત્ન પહેલાં કેટલું થોભવું.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Confusing `Content-Type` (what I send) with `Accept` (what I want back).', gu: '`Content-Type` (હું શું મોકલું છું) અને `Accept` (મારે શું પાછું જોઈએ) વચ્ચે ગૂંચવાવું.' },
        { en: 'Writing `Authorization` values into logs.', gu: '`Authorization` ની value log માં લખવી.' },
        { en: 'Trusting a header just because it exists. A client can write anything in it.', gu: 'Header છે એટલે તેના પર ભરોસો કરવો. Client તેમાં કંઈ પણ લખી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Headers in both directions', gu: 'ઉદાહરણ 1: બંને તરફ headers' } },
    {
      type: 'p',
      text: {
        en: 'A sample exchange with a placeholder token.',
        gu: 'Placeholder token સાથેનો નમૂનાનો સંવાદ.',
      },
    },
    {
      type: 'code',
      code: `GET /profile HTTP/1.1
Host: api.example.com
Accept: application/json
Authorization: Bearer <your-token>
User-Agent: MyApp/1.0

HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: private, no-store`,
    },
    { type: 'h', text: { en: 'Example 2: Send headers with curl', gu: 'ઉદાહરણ 2: curl થી headers મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'Each `-H` adds one header. `-I` asks for headers only, using the `HEAD` method.',
        gu: 'દરેક `-H` એક header ઉમેરે છે. `-I` `HEAD` method થી ફક્ત headers માંગે છે.',
      },
    },
    {
      type: 'code',
      code: `curl https://api.example.com/profile \\
  -H "Accept: application/json" \\
  -H "Authorization: Bearer $TOKEN" \\
  -H "X-Request-Id: demo-001"

curl -I https://api.example.com/books`,
    },
    { type: 'h', text: { en: 'Example 3: Set default headers in C#', gu: 'ઉદાહરણ 3: C# માં default headers' } },
    {
      type: 'p',
      text: {
        en: 'Headers set on `HttpClient` go with every request. Here we only print them. .NET prints the well-known name as `X-Request-ID`; case does not matter.',
        gu: '`HttpClient` પર મૂકેલા headers દરેક request સાથે જાય છે. અહીં તેને ફક્ત print કરીએ છીએ. .NET આ જાણીતું નામ `X-Request-ID` તરીકે print કરે છે; capital-small નો ફરક પડતો નથી.',
      },
    },
    {
      type: 'code',
      code: `using var client = new HttpClient();

client.DefaultRequestHeaders.Add("Accept", "application/json");
client.DefaultRequestHeaders.Add("User-Agent", "MyApp/1.0");
client.DefaultRequestHeaders.Add("X-Request-Id", "demo-001");

foreach (var header in client.DefaultRequestHeaders)
{
    Console.WriteLine($"{header.Key}: {string.Join(" ", header.Value)}");
}`,
      output: `Accept: application/json
User-Agent: MyApp/1.0
X-Request-ID: demo-001`,
    },
    { type: 'h', text: { en: 'Example 4: A request id in ASP.NET Core', gu: 'ઉદાહરણ 4: ASP.NET Core માં request id' } },
    {
      type: 'p',
      text: {
        en: 'This middleware reuses the caller id or creates one, then returns it. It helps you find one request in the logs.',
        gu: 'આ middleware call કરનારનો id વાપરે છે અથવા નવો બનાવે છે, અને પાછો મોકલે છે. તેનાથી log માં એક request શોધવી સહેલી બને છે.',
      },
    },
    {
      type: 'code',
      code: `var app = WebApplication.CreateBuilder(args).Build();

app.Use(async (context, next) =>
{
    var id = context.Request.Headers["X-Request-Id"].ToString();

    if (id.Length is 0 or > 64)
    {
        id = Guid.NewGuid().ToString("N");
    }

    context.Response.Headers["X-Request-Id"] = id;
    app.Logger.LogInformation("Handling {Path}", context.Request.Path);

    await next(context);
});

app.MapGet("/ping", () => "pong");

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'We limit the length because the value comes from outside and should not be trusted.',
        gu: 'Value બહારથી આવે છે અને ભરોસાપાત્ર નથી, એટલે તેની લંબાઈ મર્યાદિત રાખી છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Save bandwidth with ETag', gu: 'ઉદાહરણ 5: ETag થી data બચાવો' } },
    {
      type: 'p',
      text: {
        en: 'A sample exchange. The second time, the client says which version it has. If nothing changed, the server replies `304` with no body.',
        gu: 'નમૂનાનો સંવાદ. બીજી વાર client કહે છે તેની પાસે કયું version છે. કંઈ ન બદલાયું હોય તો server body વગર `304` આપે છે.',
      },
    },
    {
      type: 'code',
      code: `GET /books/5 HTTP/1.1
Host: api.example.com

HTTP/1.1 200 OK
ETag: "v3"
Content-Type: application/json

{ "id": 5, "title": "Clean Code" }

GET /books/5 HTTP/1.1
Host: api.example.com
If-None-Match: "v3"

HTTP/1.1 304 Not Modified
ETag: "v3"`,
    },
    {
      type: 'tip',
      text: {
        en: 'Prefer standard headers. Create your own only when no standard one fits, and give it a clear name.',
        gu: 'Standard headers ને પસંદ કરો. કોઈ standard header બંધ ન બેસે ત્યારે જ પોતાનું બનાવો, અને સ્પષ્ટ નામ આપો.',
      },
    },
  ],
  questions: [],
};

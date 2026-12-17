import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-request-response',
  title: { en: 'Request and Response', gu: 'Request અને Response' },
  summary: { en: 'The two messages of every API call and the parts inside each one.', gu: 'દરેક API call ના બે messages અને દરેકની અંદરના ભાગો.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'HTTP works as a conversation of two messages. The client sends a **request**, and the server sends back exactly one **response**.',
        gu: 'HTTP બે messages ના સંવાદ તરીકે કામ કરે છે. Client **request** મોકલે છે, અને server બદલામાં એક **response** મોકલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need to know the parts', gu: 'ભાગો જાણવા કેમ જરૂરી' } },
    {
      type: 'p',
      text: {
        en: 'Most API bugs are a part in the wrong place: a missing header, a wrong path, or a badly formed body. Reading the raw messages shows the problem quickly.',
        gu: 'મોટાભાગના API bugs કોઈ ભાગ ખોટી જગ્યાએ હોવાથી થાય છે: ખૂટતું header, ખોટો path, કે ખરાબ body. મૂળ messages વાંચવાથી સમસ્યા ઝડપથી દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A letter has an address line, some notes on the envelope, and the letter inside. A request is the same: the first line, the **headers**, then the **body**.',
        gu: 'ટપાલમાં સરનામાની line, કવર પરની નોંધ, અને અંદર પત્ર હોય છે. Request પણ એવી જ છે: પહેલી line, **headers**, અને પછી **body**.',
      },
    },
    { type: 'h', text: { en: 'The parts', gu: 'ભાગો' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Request', gu: 'Request' },
        { en: 'Response', gu: 'Response' },
      ],
      rows: [
        [{ en: 'First line', gu: 'પહેલી line' }, { en: 'Method, path, version', gu: 'Method, path, version' }, { en: 'Version, status code, reason', gu: 'Version, status code, કારણ' }],
        [{ en: 'Headers', gu: 'Headers' }, { en: 'Host, Accept, Authorization', gu: 'Host, Accept, Authorization' }, { en: 'Content-Type, Cache-Control', gu: 'Content-Type, Cache-Control' }],
        [{ en: 'Empty line', gu: 'ખાલી line' }, { en: 'Ends the headers', gu: 'Headers પૂરા કરે છે' }, { en: 'Ends the headers', gu: 'Headers પૂરા કરે છે' }],
        [{ en: 'Body', gu: 'Body' }, { en: 'Optional data you send', gu: 'મરજિયાત, મોકલાતો data' }, { en: 'Optional data returned', gu: 'મરજિયાત, પાછો આવતો data' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'With `https` these messages are encrypted while travelling, so others on the network cannot read the headers or body. HTTP/2 and HTTP/3 pack them in binary form, but the parts stay the same.',
        gu: '`https` માં આ messages રસ્તામાં encrypt થયેલા હોય છે, એટલે network પરના બીજા લોકો headers કે body વાંચી શકતા નથી. HTTP/2 અને HTTP/3 તેને binary રૂપે મોકલે છે, પણ ભાગો એ જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Sending a JSON body without `Content-Type: application/json`. The server may answer `415`.', gu: '`Content-Type: application/json` વગર JSON body મોકલવી. Server `415` આપી શકે.' },
        { en: 'Putting passwords in the URL. URLs are often written to logs.', gu: 'URL માં password મૂકવો. URL ઘણી વાર log માં લખાય છે.' },
        { en: 'Forgetting to set a timeout, so a client waits far too long.', gu: 'Timeout ન મૂકવો, જેથી client બહુ લાંબી રાહ જુએ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A request, line by line', gu: 'ઉદાહરણ 1: Request, line પ્રમાણે' } },
    {
      type: 'p',
      text: {
        en: 'A sample request that creates an order.',
        gu: 'Order બનાવતી request નો નમૂનો.',
      },
    },
    {
      type: 'code',
      code: `POST /orders HTTP/1.1              <- method, path, version
Host: api.example.com              <- headers start
Content-Type: application/json
Accept: application/json
                                   <- empty line
{ "bookId": 5, "quantity": 2 }     <- body`,
    },
    { type: 'h', text: { en: 'Example 2: The matching response', gu: 'ઉદાહરણ 2: તેનો response' } },
    {
      type: 'p',
      text: {
        en: 'The same structure comes back.',
        gu: 'એ જ રચના પાછી આવે છે.',
      },
    },
    {
      type: 'code',
      code: `HTTP/1.1 201 Created               <- version, status, reason
Content-Type: application/json     <- headers
Location: /orders/101
                                   <- empty line
{ "id": 101, "status": "pending" } <- body`,
    },
    { type: 'h', text: { en: 'Example 3: See the messages with curl', gu: 'ઉદાહરણ 3: curl થી messages જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`-v` shows the whole conversation. Lines starting with `>` are sent and lines starting with `<` are received. Do not paste such output in public if it contains tokens.',
        gu: '`-v` આખો સંવાદ બતાવે છે. `>` થી શરૂ થતી lines મોકલેલી અને `<` થી શરૂ થતી મળેલી છે. તેમાં token હોય તો આવું output જાહેરમાં ન મૂકો.',
      },
    },
    {
      type: 'code',
      code: `curl -v --max-time 10 http://localhost:5000/orders/101`,
    },
    { type: 'h', text: { en: 'Example 4: Read a request on the server', gu: 'ઉદાહરણ 4: Server પર request વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'This endpoint tells you what it received, which is handy while learning. Keep such echo endpoints out of real deployments.',
        gu: 'આ endpoint તેને શું મળ્યું તે કહે છે, જે શીખતી વખતે કામનું છે. આવા echo endpoint ખરેખરા deployment માં ન રાખો.',
      },
    },
    {
      type: 'code',
      code: `var app = WebApplication.CreateBuilder(args).Build();

app.MapPost("/echo", async (HttpRequest request, HttpResponse response) =>
{
    using var reader = new StreamReader(request.Body);
    var body = await reader.ReadToEndAsync();

    response.Headers["X-Demo"] = "echo";

    return Results.Ok(new
    {
        request.Method,
        Path = request.Path.Value,
        request.ContentType,
        Body = body
    });
});

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 5: Build a request in C#', gu: 'ઉદાહરણ 5: C# માં request બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'We build the message and print its parts without sending it, so you can see what `HttpClient` would carry.',
        gu: 'Message મોકલ્યા વગર તેને બનાવી તેના ભાગો print કરીએ છીએ, જેથી `HttpClient` શું લઈ જાય તે દેખાય.',
      },
    },
    {
      type: 'code',
      code: `using System.Text;

var request = new HttpRequestMessage(HttpMethod.Post, "https://api.example.com/orders");
request.Headers.Add("Accept", "application/json");
request.Content = new StringContent(
    """{"bookId":5,"quantity":2}""", Encoding.UTF8, "application/json");

Console.WriteLine($"{request.Method} {request.RequestUri!.AbsolutePath}");
Console.WriteLine($"Host: {request.RequestUri.Host}");
Console.WriteLine($"Accept: {request.Headers.Accept}");
Console.WriteLine($"Content-Type: {request.Content.Headers.ContentType}");
Console.WriteLine();
Console.WriteLine(await request.Content.ReadAsStringAsync());`,
      output: `POST /orders
Host: api.example.com
Accept: application/json
Content-Type: application/json; charset=utf-8

{"bookId":5,"quantity":2}`,
    },
    {
      type: 'p',
      text: {
        en: 'Notice that body headers such as `Content-Type` live on `request.Content`, not on `request.Headers`.',
        gu: 'ધ્યાન આપો કે `Content-Type` જેવાં body ના headers `request.Headers` પર નહીં, `request.Content` પર હોય છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'When an API call fails, compare your raw request with the one in the documentation, part by part.',
        gu: 'API call નિષ્ફળ જાય ત્યારે તમારી request ને documentation ની request સાથે ભાગ પ્રમાણે સરખાવો.',
      },
    },
  ],
  questions: [],
};

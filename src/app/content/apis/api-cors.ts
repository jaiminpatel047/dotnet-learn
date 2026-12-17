import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-cors',
  title: { en: 'CORS', gu: 'CORS' },
  summary: { en: 'The rules a browser follows before a web page may read an API on another origin.', gu: 'Web page બીજા origin ની API વાંચે તે પહેલાં browser જે નિયમો પાળે છે.' },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **origin** is scheme + host + port, such as `https://shop.example.com:443`. By default a browser page cannot read responses from a different origin. **CORS** (Cross-Origin Resource Sharing) is how a server says which origins are allowed.',
        gu: '**Origin** એટલે scheme + host + port, જેમ કે `https://shop.example.com:443`. Default રીતે browser નું page બીજા origin ના response વાંચી શકતું નથી. **CORS** (Cross-Origin Resource Sharing) થી server કહે છે કે કયા origin ને છૂટ છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without this rule, a bad website could run code in your browser that reads data from your bank site using your login cookie. But your own Angular app on another port also needs access, so the server must allow it clearly.',
        gu: 'આ નિયમ વગર કોઈ ખરાબ website તમારા browser માં code ચલાવીને, તમારા login cookie થી bank site નો data વાંચી શકે. પણ બીજા port પરની તમારી પોતાની Angular app ને પણ access જોઈએ, એટલે server એ સ્પષ્ટ છૂટ આપવી પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A society watchman lets residents in. For a visitor he first phones the flat: "Should I allow this person?" The browser is the watchman and your server is the flat owner.',
        gu: 'Society નો watchman રહેવાસીઓને અંદર જવા દે છે. મહેમાન માટે પહેલાં flat માં phone કરે છે: "આમને આવવા દઉં?" Browser watchman છે અને તમારું server flat નો માલિક.',
      },
    },
    { type: 'h', text: { en: 'Simple and preflight requests', gu: 'Simple અને preflight request' } },
    {
      type: 'list',
      items: [
        { en: 'For a **simple** request (for example a plain `GET`), the browser sends it and then checks the `Access-Control-Allow-Origin` header before giving the data to JavaScript.', gu: '**Simple** request (જેમ કે સાદી `GET`) માં browser request મોકલે છે અને JavaScript ને data આપતાં પહેલાં `Access-Control-Allow-Origin` header ચકાસે છે.' },
        { en: 'For others (such as `DELETE`, a JSON content type or an `Authorization` header), it first sends an `OPTIONS` **preflight** to ask permission.', gu: 'બીજી request (જેમ કે `DELETE`, JSON content type કે `Authorization` header) માટે પહેલાં `OPTIONS` **preflight** મોકલીને પરવાનગી માંગે છે.' },
        { en: 'Only browsers enforce CORS. curl, Postman and other servers ignore it.', gu: 'CORS ફક્ત browser લાગુ કરે છે. curl, Postman અને બીજા server તેને ગણકારતા નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking CORS protects the API from attackers. It is **not** authentication. Still check tokens.', gu: 'CORS API ને હુમલાખોરથી બચાવે છે એમ માનવું. તે authentication **નથી**. Token તો ચકાસવા જ.' },
        { en: 'Writing the origin with a trailing slash. `https://app.example.com/` does not match.', gu: 'Origin ના અંતે slash લખવો. `https://app.example.com/` match થતું નથી.' },
        { en: 'Trying to fix a CORS error only in front-end code. The **server** must send the headers.', gu: 'CORS error ફક્ત front-end code માં સુધારવા પ્રયત્ન કરવો. Header **server** એ મોકલવા પડે.' },
        { en: 'Allowing every origin together with cookies.', gu: 'Cookie સાથે દરેક origin ને છૂટ આપવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Same origin or not', gu: 'ઉદાહરણ 1: એક જ origin છે કે નહીં' } },
    {
      type: 'p',
      text: {
        en: 'Compare each address with the page at `https://app.example.com`. The path does not matter.',
        gu: 'દરેક address ને `https://app.example.com` વાળા page સાથે સરખાવો. Path થી ફરક પડતો નથી.',
      },
    },
    {
      type: 'code',
      code: `Page: https://app.example.com

https://app.example.com/api/users   same origin       (only the path differs)
http://app.example.com              different origin  (scheme)
https://api.example.com             different origin  (host)
https://app.example.com:8443        different origin  (port)`,
    },
    { type: 'h', text: { en: 'Example 2: A simple cross-origin request', gu: 'ઉદાહરણ 2: Simple cross-origin request' } },
    {
      type: 'p',
      text: {
        en: 'The browser adds `Origin`. The server answers with the origin it allows.',
        gu: 'Browser `Origin` ઉમેરે છે. Server જવાબમાં છૂટ આપેલું origin લખે છે.',
      },
    },
    {
      type: 'code',
      code: `GET /products HTTP/1.1
Host: api.example.com
Origin: https://app.example.com

HTTP/1.1 200 OK
Access-Control-Allow-Origin: https://app.example.com
Vary: Origin
Content-Type: application/json

[ { "id": 1, "name": "Pen" } ]`,
    },
    { type: 'h', text: { en: 'Example 3: Test a preflight with curl', gu: 'ઉદાહરણ 3: curl થી preflight test કરો' } },
    {
      type: 'p',
      text: {
        en: 'You can act like the browser to see what your own server replies. The reply shown is what the policy in Example 4 produces.',
        gu: 'તમારું server શું જવાબ આપે છે તે જોવા તમે browser ની જેમ વર્તી શકો. બતાવેલો જવાબ Example 4 ની policy આપે તે છે.',
      },
    },
    {
      type: 'code',
      code: `curl -i -X OPTIONS http://localhost:5000/products/1 \\
  -H "Origin: http://localhost:4200" \\
  -H "Access-Control-Request-Method: DELETE" \\
  -H "Access-Control-Request-Headers: authorization"

# Reply (some headers left out)
HTTP/1.1 204 No Content
Access-Control-Allow-Origin: http://localhost:4200
Access-Control-Allow-Methods: GET,POST,DELETE
Access-Control-Allow-Headers: Authorization,Content-Type
Access-Control-Max-Age: 600`,
    },
    { type: 'h', text: { en: 'Example 4: A CORS policy in ASP.NET Core', gu: 'ઉદાહરણ 4: ASP.NET Core માં CORS policy' } },
    {
      type: 'p',
      text: {
        en: 'Allow only what your front end needs. Put `UseCors` before authentication and before the endpoints.',
        gu: 'Front end ને જોઈએ તેટલી જ છૂટ આપો. `UseCors` ને authentication અને endpoints પહેલાં મૂકો.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddCors(options =>
{
    options.AddPolicy("frontend", policy =>
        policy.WithOrigins("http://localhost:4200")
              .WithMethods("GET", "POST", "DELETE")
              .WithHeaders("Authorization", "Content-Type")
              .SetPreflightMaxAge(TimeSpan.FromMinutes(10)));
});

var app = builder.Build();

app.UseCors("frontend");

app.MapGet("/products", () => new[] { "Pen", "Book" });
app.MapDelete("/products/{id:int}", (int id) => Results.NoContent());

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 5: Cookies and origins from configuration', gu: 'ઉદાહરણ 5: Cookie અને configuration માંથી origin' } },
    {
      type: 'p',
      text: {
        en: 'Each environment has its own front-end address, so read the list from settings. Cookies need `AllowCredentials` with named origins; ASP.NET Core refuses it with `AllowAnyOrigin`. The `Cors:Origins` setting is an array such as `["https://app.example.com"]`.',
        gu: 'દરેક environment માં front end નું address અલગ હોય છે, એટલે યાદી settings માંથી વાંચો. Cookie માટે નામવાળા origin સાથે `AllowCredentials` જોઈએ; `AllowAnyOrigin` સાથે ASP.NET Core ના પાડે છે. `Cors:Origins` setting `["https://app.example.com"]` જેવું array છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);

var origins = builder.Configuration
    .GetSection("Cors:Origins")
    .Get<string[]>() ?? [];

builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins(origins)
              .AllowAnyHeader()
              .AllowAnyMethod()
              .AllowCredentials()
              .WithExposedHeaders("X-Total-Count"));
});

var app = builder.Build();

app.UseCors();

app.MapGet("/orders", (HttpContext context) =>
{
    context.Response.Headers["X-Total-Count"] = "2";
    return new[] { "ORD-1", "ORD-2" };
});

app.Run();`,
    },
    {
      type: 'tip',
      text: {
        en: 'JavaScript can read only a few basic response headers. Use `WithExposedHeaders` for your own, such as `X-Total-Count`.',
        gu: 'JavaScript થોડા basic response header જ વાંચી શકે છે. `X-Total-Count` જેવા તમારા header માટે `WithExposedHeaders` વાપરો.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'middleware',
  title: { en: 'Middleware', gu: 'Middleware' },
  summary: {
    en: 'The line of checkpoints every request passes through.',
    gu: 'દરેક request જેમાંથી પસાર થાય તે ચેકપોસ્ટની લાઇન.',
  },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    {
      type: 'p',
      text: {
        en: '**Middleware** is a small piece of code that sees every request and response. Many of them stand in a line called the **pipeline**.',
        gu: '**Middleware** એ કોડનો નાનો ભાગ છે જે દરેક request અને response જુએ છે. આવા ઘણા ભાગ લાઇનમાં ગોઠવાય છે, જેને **pipeline** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'Some jobs are needed for **every** request: catching errors, writing logs, checking who the user is. Writing them again in each endpoint would be slow and easy to forget. In middleware you write them once.',
        gu: 'અમુક કામ **દરેક** request માટે જોઈએ: ભૂલ પકડવી, log લખવો, user કોણ છે તે તપાસવું. દરેક endpoint માં ફરી લખવાથી સમય બગડે અને ભૂલી પણ જવાય. Middleware માં તે એક જ વાર લખાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At an airport you pass the ticket check, then the security check, then you board. Any checkpoint can stop you. Middleware works the same way.',
        gu: 'Airport પર પહેલાં ticket ચેક થાય, પછી security ચેક, પછી તમે વિમાનમાં બેસો. કોઈ પણ ચેકપોસ્ટ તમને રોકી શકે. Middleware પણ આમ જ કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'કેવી રીતે કામ કરે, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: 'The request enters the first middleware.', gu: 'Request પહેલા middleware માં પ્રવેશે છે.' },
        { en: 'The middleware does its **before** work and calls `next`.', gu: 'Middleware પોતાનું **પહેલાંનું** કામ કરી `next` call કરે છે.' },
        { en: 'This repeats until the request reaches the endpoint.', gu: 'Request endpoint સુધી પહોંચે ત્યાં સુધી આમ ચાલે છે.' },
        { en: 'The response travels back through the same middleware in **reverse order**, and each one may do its **after** work.', gu: 'Response એ જ middleware માંથી **ઊલટા ક્રમે** પાછો આવે છે અને દરેક પોતાનું **પછીનું** કામ કરી શકે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Code before `next` runs on the way **in**. Code after `next` runs on the way **out**. If you do not call `next`, the request stops there. This is called **short-circuiting**.',
        gu: '`next` પહેલાંનો કોડ **અંદર જતી** વખતે ચાલે છે. `next` પછીનો કોડ **બહાર આવતી** વખતે ચાલે છે. `next` call ન કરો તો request ત્યાં જ અટકી જાય. તેને **short-circuiting** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'The main tools', gu: 'મુખ્ય સાધનો' } },
    {
      type: 'table',
      head: [
        { en: 'Code', gu: 'Code' },
        { en: 'What it does', gu: 'શું કરે' },
      ],
      rows: [
        [{ en: 'app.Use', gu: 'app.Use' }, { en: 'Adds a step that can call the next one', gu: 'એવું step ઉમેરે જે પછીનાને call કરી શકે' }],
        [{ en: 'app.Run', gu: 'app.Run' }, { en: 'Adds the last step, nothing runs after it', gu: 'છેલ્લું step ઉમેરે, તેના પછી કંઈ ન ચાલે' }],
        [{ en: 'app.Map', gu: 'app.Map' }, { en: 'Makes a separate branch for one path', gu: 'એક path માટે અલગ શાખા બનાવે' }],
        [{ en: 'app.UseMiddleware<T>', gu: 'app.UseMiddleware<T>' }, { en: 'Adds your own middleware class', gu: 'તમારી પોતાની middleware class ઉમેરે' }],
      ],
    },
    { type: 'h', text: { en: 'Order matters', gu: 'ક્રમ મહત્વનો છે' } },
    {
      type: 'p',
      text: {
        en: 'Middleware runs in the order in which you write it. A common order is:',
        gu: 'Middleware તમે જે ક્રમમાં લખો તે ક્રમમાં ચાલે છે. સામાન્ય ક્રમ આ છે:',
      },
    },
    {
      type: 'code',
      code: `app.UseExceptionHandler();
app.UseHttpsRedirection();
app.UseCors();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();`,
    },
    {
      type: 'tip',
      text: {
        en: 'First find out **who** the user is (`UseAuthentication`), then check **what** they may do (`UseAuthorization`).',
        gu: 'પહેલાં જાણો કે user **કોણ** છે (`UseAuthentication`), પછી તપાસો કે તે **શું** કરી શકે (`UseAuthorization`).',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use middleware for work that cuts across the whole app: errors, logs, timing, security headers. For a rule that belongs to one endpoint or one controller, use an **endpoint filter** or an **action filter**, or simply write it in that code.',
        gu: 'આખી app ને લાગુ પડતા કામ માટે middleware વાપરો: errors, logs, timing, security headers. એક endpoint કે એક controller ના નિયમ માટે **endpoint filter** અથવા **action filter** વાપરો, અથવા તે કોડમાં જ લખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `await next(context)`. The request never reaches the endpoint.', gu: '`await next(context)` ભૂલવું. Request endpoint સુધી પહોંચતી જ નથી.' },
        { en: 'Changing headers after the response has started to be sent. This throws an error.', gu: 'Response મોકલાવા લાગ્યા પછી headers બદલવા. તેથી error આવે.' },
        { en: 'Wrong order, for example the exception handler added last. It cannot catch errors from the steps before it.', gu: 'ખોટો ક્રમ, જેમ કે exception handler છેલ્લે ઉમેરવું. તે પોતાની પહેલાંના steps ની ભૂલ પકડી શકતું નથી.' },
        { en: 'Keeping per-request data in a field of a middleware class. There is only one object for all requests.', gu: 'એક request નો data middleware class ના field માં રાખવો. બધી request માટે એક જ object હોય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One step that answers everything', gu: 'ઉદાહરણ 1: બધાનો જવાબ આપતું એક step' } },
    {
      type: 'p',
      text: {
        en: '`app.Run` with a function is a **terminal** middleware. Every URL gets the same answer. The output of these examples shows the request, then what the server printed in its console, then the response.',
        gu: 'Function સાથેનું `app.Run` **terminal** middleware છે. દરેક URL ને એ જ જવાબ મળે. આ ઉદાહરણોના output માં request, પછી server ના console માં છપાયેલું, પછી response બતાવ્યો છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.Run(async context =>
{
    await context.Response.WriteAsync($"You asked for {context.Request.Path}");
});

app.Run();`,
      output: `GET /
200 OK
You asked for /

GET /any/page
200 OK
You asked for /any/page`,
    },
    {
      type: 'p',
      text: {
        en: 'The first `app.Run(...)` adds middleware. The last `app.Run()` without arguments starts the server.',
        gu: 'પહેલું `app.Run(...)` middleware ઉમેરે છે. છેલ્લું argument વગરનું `app.Run()` server શરૂ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: In and out order', gu: 'ઉદાહરણ 2: અંદર અને બહાર જવાનો ક્રમ' } },
    {
      type: 'p',
      text: {
        en: 'Two middleware print a line before and after `next`. Watch how the order turns around.',
        gu: 'બે middleware `next` પહેલાં અને પછી એક line છાપે છે. ક્રમ કેવી રીતે ઊલટાય છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.Use(async (context, next) =>
{
    Console.WriteLine("A: before");
    await next(context);
    Console.WriteLine("A: after");
});

app.Use(async (context, next) =>
{
    Console.WriteLine("B: before");
    await next(context);
    Console.WriteLine("B: after");
});

app.MapGet("/", () =>
{
    Console.WriteLine("Endpoint");
    return "Done";
});

app.Run();`,
      output: `GET /
A: before
B: before
Endpoint
B: after
A: after
200 OK
Done`,
    },
    { type: 'h', text: { en: 'Example 3: Stop a request', gu: 'ઉદાહરણ 3: Request ને રોકો' } },
    {
      type: 'p',
      text: {
        en: 'A visitor without the header `X-Visitor` is stopped at the gate. This is only to show short-circuiting. Real security uses authentication.',
        gu: '`X-Visitor` header વગરના મુલાકાતીને gate પર જ રોકાય છે. આ ફક્ત short-circuiting સમજવા માટે છે. ખરી સુરક્ષા authentication થી થાય.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.Use(async (context, next) =>
{
    if (!context.Request.Headers.ContainsKey("X-Visitor"))
    {
        context.Response.StatusCode = StatusCodes.Status400BadRequest;
        await context.Response.WriteAsync("Tell us your name first");
        return;
    }

    await next(context);
});

app.MapGet("/", () => "Welcome inside");

app.Run();`,
      output: `GET /
400 Bad Request
Tell us your name first

GET /
X-Visitor: Asha
200 OK
Welcome inside`,
    },
    {
      type: 'p',
      text: {
        en: 'The `return` without calling `next` ends the journey. The endpoint never runs for the first request.',
        gu: '`next` call કર્યા વગરનું `return` સફર ત્યાં પૂરી કરે છે. પહેલી request માટે endpoint ચાલતો જ નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A branch and a response header', gu: 'ઉદાહરણ 4: એક શાખા અને response header' } },
    {
      type: 'p',
      text: {
        en: 'Every response gets a header with the school name. Paths under `/status` take a separate branch.',
        gu: 'દરેક response ને શાળાના નામ વાળું header મળે છે. `/status` નીચેના path અલગ શાખામાં જાય છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.Use(async (context, next) =>
{
    context.Response.Headers["X-School"] = "Sunrise";
    await next(context);
});

app.Map("/status", branch =>
{
    branch.Run(async context => await context.Response.WriteAsync("All good"));
});

app.Run(async context => await context.Response.WriteAsync("Main page"));

app.Run();`,
      output: `GET /status
200 OK
X-School: Sunrise
All good

GET /home
200 OK
X-School: Sunrise
Main page`,
    },
    {
      type: 'p',
      text: {
        en: 'The header is set **before** `next`, while the response is not yet sent.',
        gu: 'Header `next` **પહેલાં** ગોઠવ્યું છે, જ્યારે response હજી મોકલાયો નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A request log class', gu: 'ઉદાહરણ 5: Request log કરતી class' } },
    {
      type: 'p',
      text: {
        en: 'A realistic middleware in its own class. It writes one line for every request, with a request number from a scoped service and the final status code.',
        gu: 'પોતાની class વાળું વાસ્તવિક middleware. દરેક request માટે તે એક line લખે છે, જેમાં scoped service માંથી મળેલો request નંબર અને છેલ્લો status code હોય છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<Counter>();
builder.Services.AddScoped<RequestInfo>();

var app = builder.Build();
app.UseMiddleware<RequestLogMiddleware>();

app.MapGet("/students", () => new[] { "Asha", "Ravi" });

app.Run();

public class Counter
{
    private int value;

    public int Next()
    {
        return Interlocked.Increment(ref value);
    }
}

public class RequestInfo(Counter counter)
{
    public int Number { get; } = counter.Next();
}

public class RequestLogMiddleware(RequestDelegate next)
{
    public async Task InvokeAsync(HttpContext context, RequestInfo info)
    {
        await next(context);

        Console.WriteLine(
            $"#{info.Number} {context.Request.Method} {context.Request.Path} -> {context.Response.StatusCode}");
    }
}`,
      output: `GET /students
#1 GET /students -> 200
200 OK
["Asha","Ravi"]

GET /teachers
#2 GET /teachers -> 404
404 Not Found`,
    },
    {
      type: 'list',
      items: [
        { en: '`RequestDelegate next` is received in the constructor, which runs only once.', gu: '`RequestDelegate next` constructor માં મળે છે, જે એક જ વાર ચાલે છે.' },
        { en: '`RequestInfo` is scoped, so it is a parameter of `InvokeAsync`, which runs for every request.', gu: '`RequestInfo` scoped છે, એટલે તે દરેક request પર ચાલતી `InvokeAsync` નો parameter છે.' },
        { en: 'In a real app use `ILogger` instead of `Console.WriteLine`.', gu: 'ખરી app માં `Console.WriteLine` ને બદલે `ILogger` વાપરો.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'Difference between `Use`, `Run` and `Map`?', gu: '`Use`, `Run` અને `Map` માં ફરક?' },
      a: {
        en: '`Use` can pass the request to the next middleware. `Run` ends the pipeline. `Map` creates a separate branch for a path.',
        gu: '`Use` request ને આગળના middleware પાસે મોકલી શકે. `Run` pipeline ત્યાં પૂરી કરે. `Map` કોઈ path માટે અલગ શાખા બનાવે.',
      },
    },
    {
      q: { en: 'Can you inject a scoped service into middleware?', gu: 'Middleware માં scoped service inject કરી શકાય?' },
      a: {
        en: 'Yes, but as a parameter of `InvokeAsync`, not in the constructor, because the middleware object is created only once.',
        gu: 'હા, પણ constructor માં નહીં, `InvokeAsync` ના parameter તરીકે, કારણ કે middleware object એક જ વાર બને છે.',
      },
    },
  ],
};

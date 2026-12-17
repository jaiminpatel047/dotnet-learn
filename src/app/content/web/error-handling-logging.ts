import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'error-handling-logging',
  title: { en: 'Error handling and logging', gu: 'Error handling અને logging' },
  summary: {
    en: 'Handle failures politely and keep a diary of what happened.',
    gu: 'ભૂલને સારી રીતે સંભાળો અને શું થયું તેની નોંધ રાખો.',
  },
  difficulty: 'Medium',
  minutes: 24,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'Things go wrong: a database is down or a file is missing. A good API gives the user a **clean message** and writes the **full details** in a log for the developer.',
        gu: 'ભૂલ તો થાય: database બંધ હોય અથવા file ન મળે. સારી API user ને **સાદો message** આપે છે અને developer માટે **પૂરી વિગત** log માં લખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'A live app runs on a server where you cannot watch it line by line. When a user says "it did not work", the log is often your only clue. Showing the raw error to the user is also risky, because it can reveal table names, file paths and other secrets.',
        gu: 'Live app એવા server પર ચાલે છે જ્યાં તમે line દર line જોઈ શકતા નથી. User કહે કે "કામ ન થયું" ત્યારે ઘણી વાર log જ એકમાત્ર સુરાગ હોય છે. User ને કાચો error બતાવવો જોખમી પણ છે, કારણ કે તેમાં table ના નામ, file path અને બીજી ગુપ્ત વિગત દેખાઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An aeroplane has a **black box**. Passengers hear a calm announcement, while the box records everything for engineers. Your log is that black box.',
        gu: 'વિમાનમાં **black box** હોય છે. મુસાફરોને શાંત જાહેરાત સંભળાય, જ્યારે box engineer માટે બધું નોંધે. તમારો log એ black box છે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'કેવી રીતે કામ કરે, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: 'Code throws an **exception**.', gu: 'કોડ **exception** throw કરે છે.' },
        { en: 'If nobody catches it, it travels up through the pipeline.', gu: 'કોઈ ન પકડે તો તે pipeline માં ઉપર તરફ જાય છે.' },
        { en: 'The **exception handler** middleware catches it at the top.', gu: '**Exception handler** middleware તેને ઉપર પકડે છે.' },
        { en: 'The handler logs the full error and sends a safe response, usually as **Problem Details**, a standard JSON shape for errors.', gu: 'Handler પૂરો error log કરે અને સલામત response મોકલે, સામાન્ય રીતે **Problem Details** રૂપે, જે errors માટેનો standard JSON આકાર છે.' },
      ],
    },
    { type: 'h', text: { en: 'One global exception handler', gu: 'એક global exception handler' } },
    {
      type: 'p',
      text: {
        en: 'Do not write `try catch` in every action. Write one handler for the whole app. Use `try catch` only where you can really do something about the error, such as trying again or giving a default value.',
        gu: 'દરેક action માં `try catch` ન લખો. આખી app માટે એક handler લખો. `try catch` ફક્ત ત્યાં વાપરો જ્યાં error વિશે ખરેખર કંઈ કરી શકો, જેમ કે ફરી પ્રયાસ કરવો અથવા default value આપવી.',
      },
    },
    {
      type: 'code',
      code: `builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();

var app = builder.Build();
app.UseExceptionHandler();`,
    },
    { type: 'h', text: { en: 'Log levels', gu: 'Log levels' } },
    {
      type: 'table',
      head: [
        { en: 'Level', gu: 'Level' },
        { en: 'Use it for', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: 'Trace', gu: 'Trace' }, { en: 'The finest details, normally switched off', gu: 'સૌથી ઝીણી વિગત, સામાન્ય રીતે બંધ' }],
        [{ en: 'Debug', gu: 'Debug' }, { en: 'Details while developing', gu: 'Development વખતની ઝીણી વિગત' }],
        [{ en: 'Information', gu: 'Information' }, { en: 'Normal events', gu: 'સામાન્ય ઘટના' }],
        [{ en: 'Warning', gu: 'Warning' }, { en: 'Something odd, but the app continues', gu: 'કંઈક અજુગતું, પણ app ચાલુ રહે' }],
        [{ en: 'Error', gu: 'Error' }, { en: 'A request or task failed', gu: 'કોઈ request કે કામ fail થયું' }],
        [{ en: 'Critical', gu: 'Critical' }, { en: 'The whole app is in danger', gu: 'આખી app જોખમમાં' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Use `{StudentId}` placeholders, not `$"..."`, so logs can be searched by value. Never log passwords or tokens.',
        gu: '`$"..."` ને બદલે `{StudentId}` જેવા placeholder વાપરો, જેથી value થી log શોધી શકાય. Password કે token ક્યારેય log ન કરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'An empty `catch` block. The error disappears and nobody knows.', gu: 'ખાલી `catch` block. Error ગાયબ થઈ જાય અને કોઈને ખબર ન પડે.' },
        { en: 'Writing `logger.LogError(ex.Message)`. Pass the exception object first, so the stack trace is saved.', gu: '`logger.LogError(ex.Message)` લખવું. Exception object પહેલા argument તરીકે આપો, જેથી stack trace સચવાય.' },
        { en: 'Sending the exception message of a `500` error to the user.', gu: '`500` error નો exception message user ને મોકલવો.' },
        { en: 'Using exceptions for normal results. A missing student can simply return `404`.', gu: 'સામાન્ય પરિણામ માટે exception વાપરવું. વિદ્યાર્થી ન મળે તો સીધું `404` આપી શકાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Write your first log', gu: 'ઉદાહરણ 1: તમારો પહેલો log' } },
    {
      type: 'p',
      text: {
        en: 'We create a logger for a console program and write an information line and a warning.',
        gu: 'Console program માટે logger બનાવી એક information line અને એક warning લખીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using var factory = LoggerFactory.Create(logging =>
    logging.AddSimpleConsole(options => options.SingleLine = true));

var logger = factory.CreateLogger("Fees");

logger.LogInformation("Student {StudentId} paid {Amount}", 7, 500);
logger.LogWarning("Student {StudentId} has fees pending", 9);`,
      output: `info: Fees[0] Student 7 paid 500
warn: Fees[0] Student 9 has fees pending`,
    },
    {
      type: 'p',
      text: {
        en: 'Each line shows the level, the category name (`Fees`), an event id in brackets and the message.',
        gu: 'દરેક line માં level, category નું નામ (`Fees`), કૌંસમાં event id અને message દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Choose how much to log', gu: 'ઉદાહરણ 2: કેટલું log કરવું તે પસંદ કરો' } },
    {
      type: 'p',
      text: {
        en: 'The minimum level is `Warning`, so the quieter lines are thrown away. The code stays the same.',
        gu: 'ઓછામાં ઓછું level `Warning` છે, એટલે તેનાથી હળવી lines છોડી દેવાય છે. કોડ એ જ રહે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using var factory = LoggerFactory.Create(logging =>
{
    logging.SetMinimumLevel(LogLevel.Warning);
    logging.AddSimpleConsole(options => options.SingleLine = true);
});

var logger = factory.CreateLogger("Library");

logger.LogDebug("Searching the shelf");
logger.LogInformation("Book issued");
logger.LogWarning("Book is {Days} days late", 4);
logger.LogError("Could not save the record");`,
      output: `warn: Library[0] Book is 4 days late
fail: Library[0] Could not save the record`,
    },
    {
      type: 'p',
      text: {
        en: 'In an ASP.NET Core app you set the level in `appsettings.json`, under `Logging:LogLevel`, without changing code.',
        gu: 'ASP.NET Core app માં level કોડ બદલ્યા વગર `appsettings.json` માં `Logging:LogLevel` નીચે ગોઠવાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A global exception handler', gu: 'ઉદાહરણ 3: Global exception handler' } },
    {
      type: 'p',
      text: {
        en: 'The endpoint crashes. The user gets a calm message, and the full error goes to the server log.',
        gu: 'Endpoint crash થાય છે. User ને શાંત message મળે અને પૂરો error server ના log માં જાય.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddExceptionHandler<GlobalExceptionHandler>();
builder.Services.AddProblemDetails();

var app = builder.Build();
app.UseExceptionHandler();

app.MapGet("/report", string () => throw new InvalidOperationException("Database is down"));

app.Run();

public class GlobalExceptionHandler(ILogger<GlobalExceptionHandler> logger) : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext context, Exception exception, CancellationToken token)
    {
        logger.LogError(exception, "Request failed for {Path}", context.Request.Path);

        context.Response.StatusCode = StatusCodes.Status500InternalServerError;
        await context.Response.WriteAsJsonAsync(new ProblemDetails
        {
            Status = StatusCodes.Status500InternalServerError,
            Title = "Something went wrong"
        }, token);

        return true;
    }
}`,
      output: `GET /report
500 Internal Server Error
{"title":"Something went wrong","status":500}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The words `Database is down` do not reach the user.', gu: '`Database is down` શબ્દો user સુધી પહોંચતા નથી.' },
        { en: '`return true` means "I handled this error".', gu: '`return true` એટલે "મેં આ error સંભાળી લીધો".' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Different errors, different codes', gu: 'ઉદાહરણ 4: જુદી ભૂલ, જુદો code' } },
    {
      type: 'p',
      text: {
        en: 'Not every error is the fault of the server. The handler picks the status code from the type of the exception.',
        gu: 'દરેક ભૂલ server ની નથી હોતી. Handler exception ના type પરથી status code નક્કી કરે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using Microsoft.AspNetCore.Diagnostics;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddExceptionHandler<ApiExceptionHandler>();
builder.Services.AddProblemDetails();

var app = builder.Build();
app.UseExceptionHandler();

app.MapGet("/books/{id:int}", (int id) =>
{
    if (id <= 0)
    {
        throw new ArgumentException("Id must be more than zero");
    }

    if (id > 100)
    {
        throw new KeyNotFoundException($"Book {id} was not found");
    }

    return $"Book {id}";
});

app.Run();

public class ApiExceptionHandler : IExceptionHandler
{
    public async ValueTask<bool> TryHandleAsync(HttpContext context, Exception exception, CancellationToken token)
    {
        var (status, title) = exception switch
        {
            ArgumentException => (400, exception.Message),
            KeyNotFoundException => (404, exception.Message),
            _ => (500, "Something went wrong")
        };

        context.Response.StatusCode = status;
        await context.Response.WriteAsJsonAsync(new { status, title }, token);
        return true;
    }
}`,
      output: `GET /books/5
200 OK
Book 5

GET /books/0
400 Bad Request
{"status":400,"title":"Id must be more than zero"}

GET /books/500
404 Not Found
{"status":404,"title":"Book 500 was not found"}`,
    },
    {
      type: 'p',
      text: {
        en: 'Messages of `400` and `404` are shown, because we wrote them for the user. In a bigger app use your own exception classes for this, so that a message from a library is never shown by accident.',
        gu: '`400` અને `404` ના message બતાવ્યા છે, કારણ કે તે આપણે user માટે લખ્યા છે. મોટી app માં આ માટે પોતાની exception classes વાપરો, જેથી કોઈ library નો message ભૂલથી ન બતાવાય.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A fee payment API', gu: 'ઉદાહરણ 5: Fee payment API' } },
    {
      type: 'p',
      text: {
        en: 'A realistic service: it logs what it does, warns about a wrong amount, and catches a payment failure to add useful details before answering.',
        gu: 'વાસ્તવિક service: તે પોતાનું કામ log કરે, ખોટી રકમ પર warning આપે અને payment fail થાય તો કામની વિગત ઉમેરીને પછી જવાબ આપે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddScoped<FeeService>();

var app = builder.Build();

app.MapPost("/fees/{studentId:int}", (int studentId, decimal amount, FeeService fees) =>
    fees.Pay(studentId, amount));

app.Run();

public class FeeService(ILogger<FeeService> logger)
{
    public IResult Pay(int studentId, decimal amount)
    {
        if (amount <= 0)
        {
            logger.LogWarning("Invalid amount {Amount} for student {StudentId}", amount, studentId);
            return Results.BadRequest("Amount must be more than zero");
        }

        try
        {
            SendToBank(amount);
        }
        catch (TimeoutException ex)
        {
            logger.LogError(ex, "Bank timeout for student {StudentId}", studentId);
            return Results.Problem("The bank is busy. Please try again.", statusCode: 503);
        }

        logger.LogInformation("Student {StudentId} paid {Amount}", studentId, amount);
        return Results.Ok($"Received {amount}");
    }

    private static void SendToBank(decimal amount)
    {
        if (amount > 100000)
        {
            throw new TimeoutException("No reply from bank");
        }
    }
}`,
      output: `POST /fees/7?amount=500
200 OK
"Received 500"

POST /fees/7?amount=0
400 Bad Request
"Amount must be more than zero"

POST /fees/7?amount=200000
503 Service Unavailable
{"type":"https://tools.ietf.org/html/rfc9110#section-15.6.4","title":"Service Unavailable","status":503,"detail":"The bank is busy. Please try again."}`,
    },
    {
      type: 'list',
      items: [
        { en: 'We catch only `TimeoutException`, the one failure we know how to explain. Other errors go up to the global handler.', gu: 'આપણે ફક્ત `TimeoutException` પકડીએ છીએ, જે સમજાવતાં આવડે છે. બીજા errors ઉપર global handler પાસે જાય છે.' },
        { en: 'The bank here is only pretend: a very large amount acts like a timeout.', gu: 'અહીં bank ફક્ત નકલી છે: બહુ મોટી રકમ timeout જેવું વર્તે છે.' },
        { en: 'Look at the server window while you call it, to see the log lines with the student id.', gu: 'Call કરતી વખતે server ની window જુઓ, ત્યાં student id સાથેની log lines દેખાશે.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'Difference between `throw` and `throw ex`?', gu: '`throw` અને `throw ex` માં ફરક?' },
      a: {
        en: '`throw` keeps the original stack trace. `throw ex` resets it, so you lose where the error really started.',
        gu: '`throw` મૂળ stack trace સાચવે છે. `throw ex` તેને નવેસરથી શરૂ કરે છે, એટલે ભૂલ ખરેખર ક્યાં થઈ તે ખોવાઈ જાય.',
      },
    },
    {
      q: { en: 'What is structured logging?', gu: 'Structured logging શું છે?' },
      a: {
        en: 'Logging where each value is saved as a named field, not just mixed into text, so you can filter and search easily.',
        gu: 'એવું logging જેમાં દરેક value ફક્ત લખાણમાં ભળવાને બદલે નામવાળા field તરીકે સચવાય, જેથી સહેલાઈથી filter અને search થાય.',
      },
    },
  ],
};

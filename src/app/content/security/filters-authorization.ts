import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'filters-authorization',
  title: { en: 'Filters, Middleware and Authorization', gu: 'Filters, Middleware અને Authorization' },
  summary: {
    en: 'Put shared rules in one place: correlation IDs, action and exception filters, claims, roles and policies.',
    gu: 'સહિયારા નિયમો એક જગ્યાએ રાખો: correlation IDs, action અને exception filters, claims, roles અને policies.',
  },
  difficulty: 'Hard',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Some work is needed by almost every request: tracing, validation, error shaping, permission checks. These are **cross-cutting concerns**. ASP.NET Core gives you **middleware**, **filters** and **authorization policies** so you do not repeat them in every action.',
        gu: 'અમુક કામ લગભગ દરેક request ને જોઈએ: tracing, validation, error નો આકાર, permission ની ચકાસણી. આને **cross-cutting concerns** કહે છે. ASP.NET Core **middleware**, **filters** અને **authorization policies** આપે છે, જેથી દરેક action માં તે ફરી ન લખવું પડે.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તે કેમ જોઈએ' } },
    {
      type: 'p',
      text: {
        en: 'When a permission check is copied into 200 actions, one of them will be forgotten. A senior puts the rule in one tested place and makes the safe behaviour the **default**.',
        gu: 'Permission ની ચકાસણી 200 actions માં copy કરો તો એકાદ ભુલાશે જ. Senior નિયમને એક test થયેલી જગ્યાએ મૂકે છે અને સલામત વર્તનને **default** બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At an airport the main gate checks everyone (middleware). Your ID card says who you are (authentication). Your boarding pass says which flight you may board (authorization). The staff at that one gate check your bag size (filter).',
        gu: 'Airport પર મુખ્ય દરવાજો સૌને તપાસે છે (middleware). તમારું ID કહે છે કે તમે કોણ છો (authentication). Boarding pass કહે છે કે કઈ flight માં બેસી શકો (authorization). તે ખાસ gate નો કર્મચારી bag નું કદ તપાસે છે (filter).',
      },
    },
    { type: 'h', text: { en: 'Order of one request', gu: 'એક request નો ક્રમ' } },
    {
      type: 'list',
      items: [
        { en: '**Middleware** in the order you added it, for every request.', gu: '**Middleware**, તમે ઉમેર્યા તે ક્રમમાં, દરેક request માટે.' },
        { en: '`UseAuthentication` builds `HttpContext.User`, then `UseAuthorization` checks the rules of the chosen endpoint.', gu: '`UseAuthentication` `HttpContext.User` બનાવે છે, પછી `UseAuthorization` પસંદ થયેલા endpoint ના નિયમો તપાસે છે.' },
        { en: 'In MVC: authorization filters, resource filters, model binding, **action filters**, the action, then result filters.', gu: 'MVC માં: authorization filters, resource filters, model binding, **action filters**, action, પછી result filters.' },
        { en: '**Exception filters** catch exceptions from model binding, action filters and the action. They do not see errors thrown in middleware.', gu: '**Exception filters** model binding, action filters અને action ના exceptions પકડે છે. Middleware માં આવેલી errors તેમને દેખાતી નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Which one to use', gu: 'કયું વાપરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Need', gu: 'જરૂર' },
        { en: 'Use', gu: 'વાપરો' },
      ],
      rows: [
        [{ en: 'Every request, even unknown URLs: correlation ID, request log', gu: 'દરેક request, અજાણ્યા URL પણ: correlation ID, request log' }, { en: 'Middleware', gu: 'Middleware' }],
        [{ en: 'Needs action arguments or model state', gu: 'Action ના arguments કે model state જોઈએ' }, { en: 'Action filter (controllers) or endpoint filter (minimal APIs)', gu: 'Action filter (controllers) અથવા endpoint filter (minimal APIs)' }],
        [{ en: 'One error shape for the whole application', gu: 'આખી application માટે error નો એક આકાર' }, { en: '`IExceptionHandler` with `UseExceptionHandler`; an exception filter only for MVC-specific cases', gu: '`UseExceptionHandler` સાથે `IExceptionHandler`; exception filter ફક્ત MVC ના ખાસ કિસ્સા માટે' }],
        [{ en: 'Who may do this', gu: 'આ કોણ કરી શકે' }, { en: 'Authorization policies, not a hand-written filter', gu: 'Authorization policies, જાતે લખેલું filter નહીં' }],
      ],
    },
    { type: 'h', text: { en: 'Claims, roles and policies', gu: 'Claims, roles અને policies' } },
    {
      type: 'list',
      items: [
        { en: 'A **claim** is one fact about the user: `tenant = acme`, `permission = invoice.approve`.', gu: '**Claim** એટલે user વિશેની એક હકીકત: `tenant = acme`, `permission = invoice.approve`.' },
        { en: 'A **role** is a claim that names a group, such as `Manager`. **RBAC** (role based access control) gives permissions to roles and roles to users.', gu: '**Role** એ સમૂહનું નામ આપતો claim છે, જેમ કે `Manager`. **RBAC** (role based access control) roles ને permissions અને users ને roles આપે છે.' },
        { en: 'A **policy** is a named rule that can combine roles, claims and your own logic.', gu: '**Policy** નામવાળો નિયમ છે જે roles, claims અને તમારું પોતાનું logic જોડી શકે.' },
        { en: '**401** means "I do not know who you are". **403** means "I know you, and you may not".', gu: '**401** એટલે "તમે કોણ છો તે ખબર નથી". **403** એટલે "તમને ઓળખું છું, પણ તમને છૂટ નથી".' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Check **permissions** in code (`invoice.approve`), not role names. Roles change often; the permission an action needs rarely does.',
        gu: 'Code માં role નાં નામ નહીં, **permissions** (`invoice.approve`) તપાસો. Roles વારંવાર બદલાય છે; action ને જોઈતી permission ભાગ્યે જ બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Protecting actions one by one. Set a **fallback policy** so a forgotten attribute means locked, not open.', gu: 'Actions ને એક એક કરીને protect કરવાં. **Fallback policy** મૂકો, જેથી attribute ભુલાય તો બંધ રહે, ખુલ્લું નહીં.' },
        { en: 'Checking only the permission and not the **data**: user A with `invoice.read` must still not read the invoices of company B.', gu: 'ફક્ત permission તપાસવી અને **data** નહીં: `invoice.read` વાળા user A ને પણ company B ની invoices ન દેખાવી જોઈએ.' },
        { en: 'Hiding a button in the frontend and believing the API is safe.', gu: 'Frontend માં button છુપાવીને માનવું કે API સલામત છે.' },
        { en: 'Returning exception messages and stack traces to the client.', gu: 'Client ને exception message અને stack trace પાછાં આપવાં.' },
        { en: 'Trusting a correlation ID or tenant header from outside without checking it.', gu: 'બહારથી આવેલા correlation ID કે tenant header પર ચકાસ્યા વગર ભરોસો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Claims, identity and roles', gu: 'ઉદાહરણ 1: Claims, identity અને roles' } },
    {
      type: 'p',
      text: {
        en: 'This is what `HttpContext.User` is made of. No web server is needed to see it.',
        gu: '`HttpContext.User` આનાથી બને છે. તે જોવા web server ની જરૂર નથી.',
      },
    },
    {
      type: 'code',
      code: `using System.Security.Claims;

var identity = new ClaimsIdentity(
[
    new Claim(ClaimTypes.Name, "asha"),
    new Claim(ClaimTypes.Role, "Manager"),
    new Claim("tenant", "acme"),
    new Claim("permission", "invoice.read")
], authenticationType: "demo");

var user = new ClaimsPrincipal(identity);

Console.WriteLine($"Logged in: {user.Identity!.IsAuthenticated}");
Console.WriteLine($"Name: {user.Identity.Name}");
Console.WriteLine($"Manager: {user.IsInRole("Manager")}");
Console.WriteLine($"Tenant: {user.FindFirst("tenant")?.Value}");
Console.WriteLine($"Can approve: {user.HasClaim("permission", "invoice.approve")}");`,
      output: `Logged in: True
Name: asha
Manager: True
Tenant: acme
Can approve: False`,
    },
    {
      type: 'p',
      text: {
        en: 'Without the `authenticationType` value, `IsAuthenticated` would be `False`.',
        gu: '`authenticationType` ની value ન આપો તો `IsAuthenticated` `False` રહે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Correlation ID middleware', gu: 'ઉદાહરણ 2: Correlation ID middleware' } },
    {
      type: 'p',
      text: {
        en: 'A **correlation ID** follows one request through all logs and services. We accept the caller\'s ID only if it is short and simple, otherwise we create one. This is a complete web program.',
        gu: '**Correlation ID** એક request ની સાથે બધા logs અને services માં જાય છે. Caller નો ID ટૂંકો અને સાદો હોય તો જ સ્વીકારીએ, નહીં તો નવો બનાવીએ. આ પૂરો web program છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.UseMiddleware<CorrelationIdMiddleware>();
app.MapGet("/ping", (HttpContext http) => $"id = {http.Items["CorrelationId"]}");

app.Run();

class CorrelationIdMiddleware(RequestDelegate next, ILogger<CorrelationIdMiddleware> logger)
{
    private const string Header = "X-Correlation-ID";

    public async Task InvokeAsync(HttpContext context)
    {
        string id = context.Request.Headers[Header].ToString();

        if (id.Length is 0 or > 64 || !id.All(c => char.IsAsciiLetterOrDigit(c) || c == '-'))
        {
            id = Guid.NewGuid().ToString("N");
        }

        context.Items["CorrelationId"] = id;
        context.Response.Headers[Header] = id;

        using (logger.BeginScope(new Dictionary<string, object> { ["CorrelationId"] = id }))
        {
            await next(context);
        }
    }
}`,
      output: `GET /ping with header X-Correlation-ID: order-42
200, header X-Correlation-ID: order-42
id = order-42`,
    },
    {
      type: 'p',
      text: {
        en: 'When this service calls another one, send the same header along. For full distributed tracing, use OpenTelemetry, which does this with a standard trace ID.',
        gu: 'આ service બીજી service ને call કરે ત્યારે એ જ header સાથે મોકલો. પૂરા distributed tracing માટે OpenTelemetry વાપરો, જે standard trace ID થી આ કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Action filter and exception filter', gu: 'ઉદાહરણ 3: Action filter અને exception filter' } },
    {
      type: 'p',
      text: {
        en: 'The action filter writes before and after the action. The exception filter turns one known business error into a clean 409 response; other errors are left for the global handler.',
        gu: 'Action filter action પહેલાં અને પછી લખે છે. Exception filter એક જાણીતી business error ને ચોખ્ખા 409 response માં ફેરવે છે; બાકીની errors global handler માટે છોડે છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers(options =>
{
    options.Filters.Add<AuditFilter>();
    options.Filters.Add<BusinessErrorFilter>();
});

var app = builder.Build();
app.MapControllers();
app.Run();

class BusinessRuleException(string message) : Exception(message);

class AuditFilter(ILogger<AuditFilter> logger) : IAsyncActionFilter
{
    public async Task OnActionExecutionAsync(ActionExecutingContext context, ActionExecutionDelegate next)
    {
        var name = context.ActionDescriptor.DisplayName;
        logger.LogInformation("Starting {Action}", name);
        var executed = await next();
        logger.LogInformation("Finished {Action}, failed: {Failed}", name, executed.Exception is not null);
    }
}

class BusinessErrorFilter : IExceptionFilter
{
    public void OnException(ExceptionContext context)
    {
        if (context.Exception is BusinessRuleException error)
        {
            context.Result = new ConflictObjectResult(new { message = error.Message });
            context.ExceptionHandled = true;
        }
    }
}

[ApiController]
[Route("invoices")]
public class InvoicesController : ControllerBase
{
    [HttpPost("{id:int}/approve")]
    public IActionResult Approve(int id)
    {
        if (id == 7)
        {
            throw new BusinessRuleException("Invoice is already approved");
        }
        return Ok(new { id, status = "Approved" });
    }
}`,
      output: `POST /invoices/5/approve
200 {"id":5,"status":"Approved"}
POST /invoices/7/approve
409 {"message":"Invoice is already approved"}`,
    },
    { type: 'h', text: { en: 'Example 4: Roles and policies', gu: 'ઉદાહરણ 4: Roles અને policies' } },
    {
      type: 'p',
      text: {
        en: 'To keep the sample small we use a **demo-only** authentication handler that trusts a header. Never do that in a real application; there you use JWT or cookies. The policy part stays exactly the same.',
        gu: 'Sample નાનું રાખવા આપણે **ફક્ત demo માટેનો** authentication handler વાપરીએ છીએ જે header પર ભરોસો કરે છે. ખરી application માં આવું કદી ન કરો; ત્યાં JWT કે cookies વાપરો. Policy વાળો ભાગ બિલકુલ એ જ રહે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Security.Claims;
using System.Text.Encodings.Web;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authorization;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthentication("Demo")
    .AddScheme<AuthenticationSchemeOptions, DemoAuthHandler>("Demo", null);

builder.Services.AddAuthorizationBuilder()
    .SetFallbackPolicy(new AuthorizationPolicyBuilder().RequireAuthenticatedUser().Build())
    .AddPolicy("CanApprove", policy => policy.RequireClaim("permission", "invoice.approve"));

var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/health", () => "ok").AllowAnonymous();
app.MapGet("/invoices", () => "list");
app.MapPost("/invoices/approve", () => "approved").RequireAuthorization("CanApprove");
app.MapDelete("/invoices", () => "deleted").RequireAuthorization(p => p.RequireRole("Admin"));

app.Run();

class DemoAuthHandler(
    IOptionsMonitor<AuthenticationSchemeOptions> options,
    ILoggerFactory logger,
    UrlEncoder encoder)
    : AuthenticationHandler<AuthenticationSchemeOptions>(options, logger, encoder)
{
    protected override Task<AuthenticateResult> HandleAuthenticateAsync()
    {
        string role = Request.Headers["X-Demo-Role"].ToString();
        if (role == "")
        {
            return Task.FromResult(AuthenticateResult.NoResult());
        }

        var claims = new List<Claim> { new(ClaimTypes.Role, role) };
        if (role == "Manager")
        {
            claims.Add(new Claim("permission", "invoice.approve"));
        }

        var principal = new ClaimsPrincipal(new ClaimsIdentity(claims, Scheme.Name));
        return Task.FromResult(AuthenticateResult.Success(new AuthenticationTicket(principal, Scheme.Name)));
    }
}`,
      output: `GET /health (no user): 200
GET /invoices (no user): 401
GET /invoices (Clerk): 200
POST /invoices/approve (Clerk): 403
POST /invoices/approve (Manager): 200
DELETE /invoices (Manager): 403`,
    },
    { type: 'h', text: { en: 'Example 5: Authorize against the data', gu: 'ઉદાહરણ 5: Data સામે authorize કરો' } },
    {
      type: 'p',
      text: {
        en: 'Some rules depend on the record itself: same company, not your own invoice, and an amount limit. This is **resource-based authorization**. We call `IAuthorizationService` after loading the record.',
        gu: 'અમુક નિયમો record પર આધારિત હોય છે: એ જ company, પોતાની invoice નહીં, અને રકમની મર્યાદા. આ **resource-based authorization** છે. Record load કર્યા પછી આપણે `IAuthorizationService` call કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddAuthorization();
builder.Services.AddSingleton<IAuthorizationHandler, ApproveInvoiceHandler>();
builder.Logging.SetMinimumLevel(LogLevel.Warning);
var app = builder.Build();

var auth = app.Services.GetRequiredService<IAuthorizationService>();

var asha = new ClaimsPrincipal(new ClaimsIdentity(
[
    new Claim("sub", "asha"),
    new Claim("tenant", "acme"),
    new Claim("limit", "5000")
], "demo"));

Invoice[] invoices =
[
    new("INV-1", "acme", "ravi", 900),
    new("INV-2", "globex", "ravi", 900),
    new("INV-3", "acme", "asha", 900),
    new("INV-4", "acme", "ravi", 9000)
];

foreach (var invoice in invoices)
{
    var result = await auth.AuthorizeAsync(asha, invoice, new ApproveRequirement());
    Console.WriteLine($"{invoice.Number}: {(result.Succeeded ? "allowed" : "denied")}");
}

record Invoice(string Number, string Tenant, string CreatedBy, int Amount);

class ApproveRequirement : IAuthorizationRequirement;

class ApproveInvoiceHandler : AuthorizationHandler<ApproveRequirement, Invoice>
{
    protected override Task HandleRequirementAsync(
        AuthorizationHandlerContext context, ApproveRequirement requirement, Invoice invoice)
    {
        var user = context.User;
        bool sameTenant = user.FindFirstValue("tenant") == invoice.Tenant;
        bool notOwn = user.FindFirstValue("sub") != invoice.CreatedBy;
        bool inLimit = int.TryParse(user.FindFirstValue("limit"), out int limit) && invoice.Amount <= limit;

        if (sameTenant && notOwn && inLimit)
        {
            context.Succeed(requirement);
        }
        return Task.CompletedTask;
    }
}`,
      output: `INV-1: allowed
INV-2: denied
INV-3: denied
INV-4: denied`,
    },
    {
      type: 'list',
      items: [
        { en: 'The rules live in one class that is easy to unit test.', gu: 'નિયમો એક class માં રહે છે જેને unit test કરવું સહેલું છે.' },
        { en: 'For another tenant\'s record, many APIs return **404** instead of 403, so nobody learns that it exists.', gu: 'બીજા tenant ના record માટે ઘણી APIs 403 ને બદલે **404** આપે છે, જેથી તે છે તેવી કોઈને ખબર ન પડે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Safe by default: **everything needs login unless you clearly say `AllowAnonymous`**.',
        gu: 'Default થી સલામત: **તમે સ્પષ્ટ `AllowAnonymous` ન કહો ત્યાં સુધી બધાને login જોઈએ**.',
      },
    },
  ],
  questions: [],
};

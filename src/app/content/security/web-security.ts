import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'web-security',
  title: { en: 'Web Application Security', gu: 'Web Application Security' },
  summary: {
    en: 'Block SQL injection, XSS and CSRF, set up CORS correctly, and protect passwords, data and secrets.',
    gu: 'SQL injection, XSS અને CSRF રોકો, CORS સાચી રીતે ગોઠવો, અને passwords, data તથા secrets સાચવો.',
  },
  difficulty: 'Hard',
  minutes: 35,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Web security means making sure that input from outside can never become a command, that one website cannot act in your user name, and that stolen files or databases do not give away passwords and secrets.',
        gu: 'Web security એટલે બહારથી આવતું input કદી command ન બને, બીજી website તમારા user ના નામે કામ ન કરી શકે, અને ચોરાયેલી files કે database થી passwords અને secrets બહાર ન પડે તેની ખાતરી.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'ASP.NET Core protects you in many places, until someone turns the protection off with one line. A senior developer knows which line that is, and spots it in code review.',
        gu: 'ASP.NET Core ઘણી જગ્યાએ તમને બચાવે છે, જ્યાં સુધી કોઈ એક line થી તે રક્ષણ બંધ ન કરે. Senior developer જાણે છે કે તે line કઈ છે, અને code review માં તેને પકડે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a bank counter. The clerk treats your slip as **data**, never as an instruction to open the vault (injection). A signature proves the request really comes from you (anti-forgery token). Valuables sit in lockers with keys kept elsewhere (encryption and secrets).',
        gu: 'Bank ના counter નો વિચાર કરો. Clerk તમારી slip ને **data** ગણે છે, તિજોરી ખોલવાનો હુકમ કદી નહીં (injection). સહી સાબિત કરે છે કે વિનંતી ખરેખર તમારી છે (anti-forgery token). કીમતી વસ્તુ locker માં રહે છે અને ચાવી બીજે રખાય છે (encryption અને secrets).',
      },
    },
    { type: 'h', text: { en: 'The three classic attacks and their defence', gu: 'ત્રણ જાણીતા હુમલા અને તેનો બચાવ' } },
    {
      type: 'table',
      head: [
        { en: 'Attack', gu: 'હુમલો' },
        { en: 'What goes wrong', gu: 'શું ખોટું થાય' },
        { en: 'Main defence', gu: 'મુખ્ય બચાવ' },
      ],
      rows: [
        [
          { en: 'SQL injection', gu: 'SQL injection' },
          { en: 'User text is glued into SQL and runs as SQL.', gu: 'User નું લખાણ SQL માં જોડાઈને SQL તરીકે ચાલે છે.' },
          { en: 'Parameters. EF Core LINQ and `FromSql` do this for you; `FromSqlRaw` with string joining does not.', gu: 'Parameters. EF Core LINQ અને `FromSql` આ કરી આપે છે; string જોડીને `FromSqlRaw` વાપરો તો નહીં.' },
        ],
        [
          { en: 'XSS (cross-site scripting)', gu: 'XSS (cross-site scripting)' },
          { en: 'User text is shown as HTML and runs script in another user browser.', gu: 'User નું લખાણ HTML તરીકે દેખાય છે અને બીજા user ના browser માં script ચાલે છે.' },
          { en: 'Encode on output. Razor and Angular do it by default. Avoid `Html.Raw` and `bypassSecurityTrust...`.', gu: 'Output વખતે encode કરો. Razor અને Angular આ આપમેળે કરે છે. `Html.Raw` અને `bypassSecurityTrust...` ટાળો.' },
        ],
        [
          { en: 'CSRF (cross-site request forgery)', gu: 'CSRF (cross-site request forgery)' },
          { en: 'Another site makes the browser send a request, and the cookie goes with it.', gu: 'બીજી site browser પાસે request મોકલાવે છે, અને cookie સાથે જાય છે.' },
          { en: 'Anti-forgery token plus `SameSite` cookies.', gu: 'Anti-forgery token અને `SameSite` cookies.' },
        ],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'CSRF is a problem when the browser adds the credential **by itself** (cookies, Windows authentication). An API that reads only an `Authorization` header set by your code is not open to classic CSRF.',
        gu: 'Browser credential **પોતે** ઉમેરે ત્યારે CSRF સમસ્યા છે (cookies, Windows authentication). ફક્ત તમારા code એ મૂકેલો `Authorization` header વાંચતી API પર સામાન્ય CSRF લાગુ પડતું નથી.',
      },
    },
    { type: 'h', text: { en: 'CORS: what it really does', gu: 'CORS: તે ખરેખર શું કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Browsers stop a page of one origin from **reading** responses of another origin. **CORS** is how your server relaxes that rule for chosen origins. It is not a firewall: tools such as curl ignore it, so authentication and authorization are still required.',
        gu: 'Browser એક origin ના page ને બીજા origin ના response **વાંચતાં** રોકે છે. **CORS** થી તમારું server પસંદ કરેલા origins માટે તે નિયમ ઢીલો કરે છે. તે firewall નથી: curl જેવા tools તેને ગણતા નથી, એટલે authentication અને authorization તો જોઈએ જ.',
      },
    },
    { type: 'h', text: { en: 'Hashing, encryption and encoding', gu: 'Hashing, encryption અને encoding' } },
    {
      type: 'table',
      head: [
        { en: 'Technique', gu: 'રીત' },
        { en: 'Can it be reversed?', gu: 'પાછું મેળવી શકાય?' },
        { en: 'Use for', gu: 'શેના માટે' },
      ],
      rows: [
        [
          { en: 'Hashing (slow, salted: PBKDF2, Argon2, bcrypt)', gu: 'Hashing (ધીમું, salt સાથે: PBKDF2, Argon2, bcrypt)' },
          { en: 'No', gu: 'ના' },
          { en: 'Passwords', gu: 'Passwords' },
        ],
        [
          { en: 'Encryption (AES-GCM, Data Protection)', gu: 'Encryption (AES-GCM, Data Protection)' },
          { en: 'Yes, with the key', gu: 'હા, key હોય તો' },
          { en: 'Data you must read again, such as a bank reference', gu: 'ફરી વાંચવો પડે તે data, જેમ કે bank reference' },
        ],
        [
          { en: 'Encoding (Base64, URL, HTML)', gu: 'Encoding (Base64, URL, HTML)' },
          { en: 'Yes, by anyone', gu: 'હા, કોઈ પણ' },
          { en: 'Transport and display. It protects nothing secret.', gu: 'મોકલવા અને બતાવવા. તે કંઈ ગુપ્ત રાખતું નથી.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Data Protection API and secrets', gu: 'Data Protection API અને secrets' } },
    {
      type: 'list',
      items: [
        { en: 'The **Data Protection API** encrypts small payloads for your own app: cookies, anti-forgery tokens, reset links. It manages and rotates keys.', gu: '**Data Protection API** તમારી જ app માટે નાનો data encrypt કરે છે: cookies, anti-forgery tokens, reset links. તે keys સંભાળે અને બદલે છે.' },
        { en: 'With several servers or containers, all of them must **share the key ring** (shared folder, database, Redis, cloud storage) and the same application name. Otherwise cookies fail at random.', gu: 'એકથી વધુ servers કે containers હોય તો બધાએ **key ring વહેંચવી** પડે (shared folder, database, Redis, cloud storage) અને application name સરખું હોવું જોઈએ. નહીં તો cookies અવ્યવસ્થિત રીતે fail થાય.' },
        { en: '**Secrets** (connection strings, API keys) never go in Git. Use `dotnet user-secrets` on your machine, and a secret vault or protected environment variables on servers.', gu: '**Secrets** (connection strings, API keys) કદી Git માં નહીં. તમારા machine પર `dotnet user-secrets` અને server પર secret vault કે સુરક્ષિત environment variables વાપરો.' },
        { en: 'A secret that was committed is **leaked**. Deleting the line is not enough: change (rotate) the secret.', gu: 'Commit થઈ ગયેલું secret **લીક** થયું ગણાય. Line કાઢવી પૂરતી નથી: secret બદલો (rotate).' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Hashing passwords with a plain fast hash such as MD5 or SHA-256 once.', gu: 'Password ને MD5 કે SHA-256 જેવા ઝડપી hash થી એક વાર hash કરવું.' },
        { en: 'Allowing every origin in CORS, or reflecting whatever origin arrives, together with credentials.', gu: 'CORS માં દરેક origin ને છૂટ આપવી, કે આવેલો origin જ પાછો લખવો, અને સાથે credentials પણ.' },
        { en: 'Checking input in the browser only.', gu: 'Input ફક્ત browser માં ચકાસવું.' },
        { en: 'Checking that a user is signed in but not that the record belongs to them (broken access control, the most common serious flaw).', gu: 'User sign in છે તે ચકાસવું પણ record તેનો છે કે નહીં તે નહીં (broken access control, સૌથી વધુ જોવા મળતી ગંભીર ખામી).' },
        { en: 'Showing stack traces and SQL errors to the user.', gu: 'User ને stack trace અને SQL error બતાવવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Make user text harmless in HTML', gu: 'ઉદાહરણ 1: HTML માં user ના લખાણને નિર્દોષ બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Razor encodes for you. When you build HTML yourself, for example an email body, you must encode every outside value.',
        gu: 'Razor આપમેળે encode કરે છે. તમે જાતે HTML બનાવો, જેમ કે email body, ત્યારે બહારથી આવતી દરેક value encode કરવી જ પડે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Encodings.Web;

string comment = "<script>alert('hi')</script>";

string safe = HtmlEncoder.Default.Encode(comment);

Console.WriteLine($"<p>{safe}</p>");`,
      output: `<p>&lt;script&gt;alert(&#x27;hi&#x27;)&lt;/script&gt;</p>`,
    },
    {
      type: 'p',
      text: {
        en: 'The browser now **shows** the text and does not run it. HTML, URL and JavaScript places need different encoders (`HtmlEncoder`, `UrlEncoder`, `JavaScriptEncoder`).',
        gu: 'હવે browser લખાણ **બતાવે** છે, ચલાવતું નથી. HTML, URL અને JavaScript ની જગ્યાએ અલગ encoder જોઈએ (`HtmlEncoder`, `UrlEncoder`, `JavaScriptEncoder`).',
      },
    },
    { type: 'h', text: { en: 'Example 2: Store a password safely', gu: 'ઉદાહરણ 2: Password સુરક્ષિત રીતે સાચવો' } },
    {
      type: 'p',
      text: {
        en: 'A random **salt** makes two equal passwords give different hashes, and many **iterations** make guessing slow. In a real app, ASP.NET Core `PasswordHasher<TUser>` does this for you.',
        gu: 'Random **salt** થી બે સરખા password ના hash અલગ આવે છે, અને ઘણા **iterations** થી અનુમાન કરવું ધીમું થાય છે. સાચી app માં ASP.NET Core નું `PasswordHasher<TUser>` આ કરી આપે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Security.Cryptography;

string a = Hash("correct horse");
string b = Hash("correct horse");

Console.WriteLine($"Same password, same hash text: {a == b}");
Console.WriteLine($"Right password: {Verify("correct horse", a)}");
Console.WriteLine($"Wrong password: {Verify("Correct horse", a)}");

static string Hash(string password)
{
    byte[] salt = RandomNumberGenerator.GetBytes(16);
    byte[] key = Derive(password, salt, 600_000);

    // keep the settings with the hash so you can raise them later
    return $"600000.{Convert.ToBase64String(salt)}.{Convert.ToBase64String(key)}";
}

static bool Verify(string password, string stored)
{
    string[] parts = stored.Split('.');
    byte[] salt = Convert.FromBase64String(parts[1]);
    byte[] expected = Convert.FromBase64String(parts[2]);
    byte[] actual = Derive(password, salt, int.Parse(parts[0]));

    return CryptographicOperations.FixedTimeEquals(actual, expected);
}

static byte[] Derive(string password, byte[] salt, int iterations)
{
    return Rfc2898DeriveBytes.Pbkdf2(password, salt, iterations, HashAlgorithmName.SHA256, 32);
}`,
      output: `Same password, same hash text: False
Right password: True
Wrong password: False`,
    },
    { type: 'h', text: { en: 'Example 3: Stop SQL injection, even in dynamic SQL', gu: 'ઉદાહરણ 3: Dynamic SQL માં પણ SQL injection રોકો' } },
    {
      type: 'p',
      text: {
        en: 'Values go in as **parameters** of `sp_executesql`. A column name cannot be a parameter, so we accept it only if it is on our own list.',
        gu: 'Values `sp_executesql` ના **parameters** તરીકે જાય છે. Column નું નામ parameter ન બની શકે, એટલે તે આપણી પોતાની યાદીમાં હોય તો જ સ્વીકારીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `SET NOCOUNT ON;

CREATE TABLE dbo.Users (Id int, Name nvarchar(50), City nvarchar(50));
INSERT INTO dbo.Users VALUES (1, N'Asha', N'Surat'), (2, N'Ravi', N'Rajkot');
GO
CREATE PROCEDURE dbo.SearchUsers
    @City nvarchar(50),
    @SortBy sysname
AS
BEGIN
    IF @SortBy NOT IN (N'Id', N'Name')
        THROW 50001, 'Sort column is not allowed.', 1;

    DECLARE @sql nvarchar(max) =
        N'SELECT Id, Name FROM dbo.Users WHERE City = @City ORDER BY '
        + QUOTENAME(@SortBy) + N';';

    EXEC sp_executesql @sql, N'@City nvarchar(50)', @City = @City;
END
GO
PRINT 'Normal search';
EXEC dbo.SearchUsers @City = N'Surat', @SortBy = N'Name';

PRINT 'Injection text is only a city name';
EXEC dbo.SearchUsers @City = N'x'' OR 1=1 --', @SortBy = N'Name';
SELECT @@ROWCOUNT AS RowsFound;`,
      output: `Normal search
Id  Name
1   Asha
Injection text is only a city name
Id  Name
(no rows)
RowsFound
0`,
    },
    {
      type: 'p',
      text: {
        en: 'Also give the application database user only the rights it needs. It should not be `sa` or `db_owner`.',
        gu: 'Application ના database user ને ફક્ત જરૂરી હક આપો. તે `sa` કે `db_owner` ન હોવો જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Protect data with the Data Protection API', gu: 'ઉદાહરણ 4: Data Protection API થી data સાચવો' } },
    {
      type: 'p',
      text: {
        en: 'The **purpose** string separates uses: text protected for one purpose cannot be opened by another. This demo uses `EphemeralDataProtectionProvider`, whose keys disappear when the program ends. Real apps call `AddDataProtection()` and persist the keys.',
        gu: '**Purpose** string ઉપયોગને અલગ રાખે છે: એક purpose માટે protect કરેલું લખાણ બીજાથી ખૂલતું નથી. આ demo `EphemeralDataProtectionProvider` વાપરે છે, જેની keys program બંધ થતાં જતી રહે છે. સાચી app `AddDataProtection()` call કરે છે અને keys સાચવે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
using System.Security.Cryptography;
using Microsoft.AspNetCore.DataProtection;

var provider = new EphemeralDataProtectionProvider();
var reset = provider.CreateProtector("PasswordReset.v1");
var invite = provider.CreateProtector("Invite.v1");

string token = reset.Protect("user:42");

Console.WriteLine($"Hidden: {!token.Contains("user:42")}");
Console.WriteLine($"Opened: {reset.Unprotect(token)}");

try
{
    invite.Unprotect(token);
}
catch (CryptographicException)
{
    Console.WriteLine("Wrong purpose: rejected");
}`,
      output: `Hidden: True
Opened: user:42
Wrong purpose: rejected`,
    },
    {
      type: 'p',
      text: {
        en: 'For links that must expire, use `ToTimeLimitedDataProtector()`. Data Protection is not meant for data you must keep readable for many years.',
        gu: 'Expire થવી જોઈએ તેવી links માટે `ToTimeLimitedDataProtector()` વાપરો. વર્ષો સુધી વાંચવો પડે તે data માટે Data Protection બનેલું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A hardened API setup', gu: 'ઉદાહરણ 5: મજબૂત કરેલું API setup' } },
    {
      type: 'p',
      text: {
        en: 'Everything together: a named CORS policy for one known origin, anti-forgery protection for cookie-based calls, rate limiting on login, safe headers, and keys and secrets from outside the code.',
        gu: 'બધું સાથે: એક જાણીતા origin માટે named CORS policy, cookie વાળા calls માટે anti-forgery રક્ષણ, login પર rate limit, સુરક્ષિત headers, અને code ની બહારથી આવતી keys અને secrets.',
      },
    },
    {
      type: 'code',
      code: `using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.RateLimiting;

var builder = WebApplication.CreateBuilder(args);

// from user-secrets, environment variables or a vault, never from Git
string connectionString = builder.Configuration.GetConnectionString("Main")
    ?? throw new InvalidOperationException("ConnectionStrings:Main is missing.");

builder.Services.AddDataProtection()
    .SetApplicationName("shop")
    .PersistKeysToFileSystem(new DirectoryInfo(builder.Configuration["KeyFolder"] ?? "keys"));

builder.Services.AddCors(options => options.AddPolicy("web", policy => policy
    .WithOrigins("https://shop.example.com")
    .WithMethods("GET", "POST")
    .WithHeaders("Content-Type", "X-XSRF-TOKEN")
    .AllowCredentials()));

builder.Services.AddAntiforgery(options => options.HeaderName = "X-XSRF-TOKEN");

builder.Services.AddRateLimiter(options =>
{
    options.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    options.AddPolicy("login", http => RateLimitPartition.GetFixedWindowLimiter(
        http.Connection.RemoteIpAddress?.ToString() ?? "unknown",
        _ => new FixedWindowRateLimiterOptions
        {
            PermitLimit = 5,
            Window = TimeSpan.FromMinutes(1)
        }));
});

var app = builder.Build();

app.UseHsts();
app.UseHttpsRedirection();

app.Use(async (context, next) =>
{
    var headers = context.Response.Headers;
    headers["X-Content-Type-Options"] = "nosniff";
    headers["Content-Security-Policy"] = "default-src 'self'; frame-ancestors 'none'";
    headers["Referrer-Policy"] = "no-referrer";
    await next();
});

app.UseCors("web");
app.UseRateLimiter();

app.MapPost("/login", () => Results.Ok()).RequireRateLimiting("login");

app.MapPost("/transfer-address", async (HttpContext http, IAntiforgery antiforgery) =>
{
    if (!await antiforgery.IsRequestValidAsync(http))
    {
        return Results.BadRequest("Anti-forgery check failed.");
    }

    return Results.Ok();
});

app.Run();`,
    },
    {
      type: 'list',
      items: [
        { en: 'The client first calls an endpoint that uses `antiforgery.GetAndStoreTokens(http)`, then sends the request token in the `X-XSRF-TOKEN` header.', gu: 'Client પહેલાં `antiforgery.GetAndStoreTokens(http)` વાપરતો endpoint call કરે છે, પછી request token `X-XSRF-TOKEN` header માં મોકલે છે.' },
        { en: 'Key files on disk are sensitive. Limit folder access and encrypt them at rest (`ProtectKeysWith...`).', gu: 'Disk પરની key files સંવેદનશીલ છે. Folder ની access મર્યાદિત કરો અને તેને encrypt કરો (`ProtectKeysWith...`).' },
        { en: 'Behind a proxy, configure forwarded headers, or every user appears to have the proxy IP address.', gu: 'Proxy પાછળ હો તો forwarded headers ગોઠવો, નહીં તો દરેક user નો IP address proxy નો જ દેખાય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Search every code review for four words: `FromSqlRaw`, `Html.Raw`, `AllowAnyOrigin` and `password =`. Each one deserves a question.',
        gu: 'દરેક code review માં ચાર શબ્દ શોધો: `FromSqlRaw`, `Html.Raw`, `AllowAnyOrigin` અને `password =`. દરેક પર એક પ્રશ્ન પૂછવા જેવો છે.',
      },
    },
  ],
  questions: [],
};

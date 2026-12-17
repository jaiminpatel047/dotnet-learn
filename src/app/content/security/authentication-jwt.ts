import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'authentication-jwt',
  title: { en: 'Authentication with JWT', gu: 'JWT વડે authentication' },
  summary: {
    en: 'Log users in and protect your API with tokens.',
    gu: 'User ને login કરાવો અને token થી API સુરક્ષિત કરો.',
  },
  difficulty: 'Hard',
  minutes: 30,
  blocks: [
    {
      type: 'p',
      text: {
        en: '**Authentication** asks "Who are you?". **Authorization** asks "What are you allowed to do?".',
        gu: '**Authentication** પૂછે છે "તમે કોણ છો?". **Authorization** પૂછે છે "તમને શું કરવાની છૂટ છે?".',
      },
    },
    { type: 'h', text: { en: 'Why do we need tokens?', gu: 'Tokens ની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'HTTP does not remember you. Each request is new. Sending the password with every request would be dangerous. So the user sends the password **once**, gets a signed **token**, and sends that token with the next requests. The server can check the token without looking up a session.',
        gu: 'HTTP તમને યાદ રાખતું નથી. દરેક request નવી હોય છે. દરેક request સાથે password મોકલવો જોખમી છે. એટલે user password **એક જ વાર** મોકલે, સહી કરેલો **token** મેળવે અને પછીની requests સાથે તે token મોકલે. Server session શોધ્યા વગર token ચકાસી શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a fair you show money once at the gate and get a **wristband**. At every ride you only show the band. A **JWT** (JSON Web Token) is that wristband.',
        gu: 'મેળામાં gate પર એક વાર પૈસા આપીને **પટ્ટો (wristband)** મળે છે. પછી દરેક ride પર ફક્ત પટ્ટો બતાવવાનો. **JWT** (JSON Web Token) એ આ પટ્ટો છે.',
      },
    },
    { type: 'h', text: { en: 'Three parts of a JWT', gu: 'JWT ના ત્રણ ભાગ' } },
    {
      type: 'list',
      items: [
        { en: '**Header**: which signing method was used.', gu: '**Header**: કઈ signing રીત વપરાઈ છે.' },
        { en: '**Payload**: **claims**, which are facts about the user such as id and role.', gu: '**Payload**: **claims**, એટલે user વિશેની વિગત, જેમ કે id અને role.' },
        { en: '**Signature**: proves that nobody changed the token.', gu: '**Signature**: સાબિત કરે છે કે token સાથે કોઈએ છેડછાડ કરી નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The payload is only **encoded, not encrypted**. Anyone can read it, so never put a password inside.',
        gu: 'Payload ફક્ત **encoded છે, encrypted નથી**. કોઈ પણ તે વાંચી શકે, એટલે તેમાં password ક્યારેય ન મૂકો.',
      },
    },
    { type: 'h', text: { en: 'The login flow, step by step', gu: 'Login નો ક્રમ, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: 'The client sends the user name and password to a login endpoint.', gu: 'Client user name અને password login endpoint ને મોકલે છે.' },
        { en: 'The server compares the password with the saved **hash**.', gu: 'Server password ને સાચવેલા **hash** સાથે સરખાવે છે.' },
        { en: 'If correct, the server creates a token and signs it with a secret key.', gu: 'સાચો હોય તો server token બનાવી ગુપ્ત key થી તેના પર સહી કરે છે.' },
        { en: 'The client sends `Authorization: Bearer <token>` with every request.', gu: 'Client દરેક request સાથે `Authorization: Bearer <token>` મોકલે છે.' },
        { en: 'The server checks the signature, issuer, audience and expiry, and then the role.', gu: 'Server signature, issuer, audience અને expiry ચકાસે છે અને પછી role.' },
      ],
    },
    { type: 'h', text: { en: 'Setup in a project', gu: 'Project માં setup' } },
    {
      type: 'code',
      code: `dotnet add package Microsoft.AspNetCore.Authentication.JwtBearer
dotnet user-secrets init
dotnet user-secrets set "Jwt:Key" "<your-random-key-of-at-least-32-characters>"`,
    },
    {
      type: 'code',
      code: `var key = builder.Configuration["Jwt:Key"]
    ?? throw new InvalidOperationException("Jwt:Key is missing");

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidIssuer = builder.Configuration["Jwt:Issuer"],
            ValidAudience = builder.Configuration["Jwt:Audience"],
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(key))
        };
    });`,
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'JWT bearer tokens fit APIs used by mobile apps, other services and separate frontends. For a normal website on one domain, **cookie authentication** is often simpler and safer. Large systems usually let a ready **identity provider** create the tokens instead of writing their own login.',
        gu: 'Mobile app, બીજી services અને અલગ frontend વાપરે તેવી API માટે JWT bearer token બંધબેસે છે. એક domain ની સામાન્ય website માટે **cookie authentication** ઘણી વાર સાદું અને વધુ સલામત છે. મોટી system સામાન્ય રીતે પોતાનું login લખવાને બદલે તૈયાર **identity provider** પાસે token બનાવડાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing the signing key in the code or in Git.', gu: 'Signing key કોડમાં કે Git માં લખવી.' },
        { en: 'Tokens that never expire, or live for months. A stolen token cannot easily be cancelled.', gu: 'ક્યારેય expire ન થતા કે મહિનાઓ ચાલતા token. ચોરાયેલો token સહેલાઈથી રદ થતો નથી.' },
        { en: 'Hiding a button in the screen and not checking the role on the server.', gu: 'Screen પર button છુપાવવું અને server પર role ન ચકાસવો.' },
        { en: '`UseAuthorization` written before `UseAuthentication`.', gu: '`UseAuthentication` પહેલાં `UseAuthorization` લખવું.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Never save plain passwords. Save a **hash**, for example with `PasswordHasher<TUser>` or ASP.NET Core Identity. Keep access tokens short-lived and always use HTTPS.',
        gu: 'Password સીધો ક્યારેય save ન કરો. તેનો **hash** save કરો, જેમ કે `PasswordHasher<TUser>` અથવા ASP.NET Core Identity વડે. Access token ટૂંકા સમયના રાખો અને હંમેશા HTTPS વાપરો.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'The examples make a new **random key** each time they run, so no secret is written in the code. A real app reads one fixed key from a secret store.',
        gu: 'ઉદાહરણો દર વખતે ચાલતાં નવી **random key** બનાવે છે, એટલે કોડમાં કોઈ secret લખાતું નથી. ખરી app એક નક્કી key secret store માંથી વાંચે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Open a token and read it', gu: 'ઉદાહરણ 1: Token ખોલીને વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'We create a token and then decode its first two parts without any key. This proves that anyone can read it.',
        gu: 'Token બનાવી તેના પહેલા બે ભાગ કોઈ key વગર decode કરીએ છીએ. આ સાબિત કરે છે કે કોઈ પણ તે વાંચી શકે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.AspNetCore.Authentication.JwtBearer@10.0.0
#:property PublishAot=false

using System.Security.Cryptography;
using System.Text;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;

var key = new SymmetricSecurityKey(RandomNumberGenerator.GetBytes(32));
var handler = new JsonWebTokenHandler { SetDefaultTimesOnTokenCreation = false };

string token = handler.CreateToken(new SecurityTokenDescriptor
{
    Claims = new Dictionary<string, object> { ["sub"] = "7", ["name"] = "Asha" },
    SigningCredentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
});

string[] parts = token.Split('.');
Console.WriteLine($"Parts: {parts.Length}");
Console.WriteLine(Encoding.UTF8.GetString(Base64UrlEncoder.DecodeBytes(parts[0])));
Console.WriteLine(Encoding.UTF8.GetString(Base64UrlEncoder.DecodeBytes(parts[1])));`,
      output: `Parts: 3
{"alg":"HS256","typ":"JWT"}
{"sub":"7","name":"Asha"}`,
    },
    {
      type: 'p',
      text: {
        en: 'We switched off the automatic times only to keep the output short. Real tokens must have an expiry.',
        gu: 'Output ટૂંકું રાખવા જ આપમેળે ઉમેરાતો સમય બંધ કર્યો છે. ખરા token માં expiry હોવી જ જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Catch a changed token', gu: 'ઉદાહરણ 2: બદલાયેલો token પકડો' } },
    {
      type: 'p',
      text: {
        en: 'Someone changes the role inside the payload from Student to Admin. The signature no longer matches.',
        gu: 'કોઈ payload માં role ને Student માંથી Admin કરે છે. હવે signature મેળ ખાતી નથી.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.AspNetCore.Authentication.JwtBearer@10.0.0
#:property PublishAot=false

using System.Security.Cryptography;
using System.Text;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;

var key = new SymmetricSecurityKey(RandomNumberGenerator.GetBytes(32));
var handler = new JsonWebTokenHandler();

string token = handler.CreateToken(new SecurityTokenDescriptor
{
    Issuer = "school",
    Audience = "school-app",
    Claims = new Dictionary<string, object> { ["role"] = "Student" },
    Expires = DateTime.UtcNow.AddMinutes(30),
    SigningCredentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
});

var rules = new TokenValidationParameters
{
    ValidIssuer = "school",
    ValidAudience = "school-app",
    IssuerSigningKey = key
};

var parts = token.Split('.');
var payload = Encoding.UTF8.GetString(Base64UrlEncoder.DecodeBytes(parts[1]));
var edited = Base64UrlEncoder.Encode(payload.Replace("Student", "Admin"));
var fakeToken = $"{parts[0]}.{edited}.{parts[2]}";

var good = await handler.ValidateTokenAsync(token, rules);
var bad = await handler.ValidateTokenAsync(fakeToken, rules);

Console.WriteLine($"Original: {good.IsValid}");
Console.WriteLine($"Edited: {bad.IsValid}");`,
      output: `Original: True
Edited: False`,
    },
    {
      type: 'p',
      text: {
        en: 'Only someone with the key can make a correct signature. That is why the key must stay secret.',
        gu: 'સાચી signature ફક્ત key ધરાવનાર જ બનાવી શકે. એટલે key ગુપ્ત રહેવી જ જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Hash a password', gu: 'ઉદાહરણ 3: Password નો hash બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Before any token, login must check the password. We save a hash and verify against it.',
        gu: 'Token પહેલાં login માં password ચકાસવો પડે. આપણે hash save કરીને તેની સાથે ચકાસીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using Microsoft.AspNetCore.Identity;

var hasher = new PasswordHasher<string>();

string first = hasher.HashPassword("asha", "mango-tree-demo");
string second = hasher.HashPassword("asha", "mango-tree-demo");

Console.WriteLine(first.Contains("mango"));
Console.WriteLine(first == second);
Console.WriteLine(hasher.VerifyHashedPassword("asha", first, "mango-tree-demo"));
Console.WriteLine(hasher.VerifyHashedPassword("asha", first, "wrong-guess"));`,
      output: `False
False
Success
Failed`,
    },
    {
      type: 'p',
      text: {
        en: 'The hash does not contain the password. The same password gives a different hash each time, because a random **salt** is mixed in. Yet verification still works.',
        gu: 'Hash માં password હોતો નથી. એ જ password નો hash દર વખતે જુદો બને છે, કારણ કે random **salt** ભેળવાય છે. છતાં ચકાસણી બરાબર થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Protect an endpoint', gu: 'ઉદાહરણ 4: Endpoint ને સુરક્ષિત કરો' } },
    {
      type: 'p',
      text: {
        en: 'Without a token the API answers `401`. After login the same URL works. To keep it short, login here does not ask for a password.',
        gu: 'Token વગર API `401` આપે છે. Login પછી એ જ URL ચાલે છે. ટૂંકું રાખવા અહીં login password પૂછતું નથી.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.AspNetCore.Authentication.JwtBearer@10.0.0
#:property PublishAot=false

using System.Security.Cryptography;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);
var key = new SymmetricSecurityKey(RandomNumberGenerator.GetBytes(32));

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidIssuer = "school",
            ValidAudience = "school-app",
            IssuerSigningKey = key
        };
    });
builder.Services.AddAuthorization();

var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();

app.MapPost("/login/{user}", (string user) =>
{
    var token = new JsonWebTokenHandler().CreateToken(new SecurityTokenDescriptor
    {
        Issuer = "school",
        Audience = "school-app",
        Claims = new Dictionary<string, object> { ["name"] = user },
        Expires = DateTime.UtcNow.AddMinutes(30),
        SigningCredentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
    });

    return new { token };
});

app.MapGet("/profile", () => "Only for logged in users").RequireAuthorization();

app.Run();`,
      output: `GET /profile
401 Unauthorized

POST /login/asha
200 OK
{"token":"<token>"}

GET /profile
Authorization: Bearer <token>
200 OK
Only for logged in users`,
    },
    {
      type: 'p',
      text: {
        en: '`<token>` stands for the long text returned by login. Copy it into the header of the next request. `RequireAuthorization` is what locks the endpoint.',
        gu: '`<token>` એટલે login એ પાછું આપેલું લાંબું લખાણ. તે પછીની request ના header માં copy કરો. Endpoint ને તાળું `RequireAuthorization` મારે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Roles with a controller', gu: 'ઉદાહરણ 5: Controller સાથે roles' } },
    {
      type: 'p',
      text: {
        en: 'A realistic school API: every logged in user can see the notice, but only an Admin can delete it. Passwords are checked against hashes.',
        gu: 'વાસ્તવિક school API: login થયેલો દરેક user notice જોઈ શકે, પણ કાઢી ફક્ત Admin શકે. Password hash સાથે ચકાસાય છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.AspNetCore.Authentication.JwtBearer@10.0.0
#:property PublishAot=false

using System.Security.Claims;
using System.Security.Cryptography;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.IdentityModel.JsonWebTokens;
using Microsoft.IdentityModel.Tokens;

var builder = WebApplication.CreateBuilder(args);
var key = new SymmetricSecurityKey(RandomNumberGenerator.GetBytes(32));

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.TokenValidationParameters = new TokenValidationParameters
        {
            ValidIssuer = "school",
            ValidAudience = "school-app",
            IssuerSigningKey = key
        };
    });
builder.Services.AddAuthorization();
builder.Services.AddControllers();

var app = builder.Build();
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

var hasher = new PasswordHasher<string>();
var users = new Dictionary<string, (string Hash, string Role)>
{
    ["asha"] = (hasher.HashPassword("asha", "demo-asha"), "Student"),
    ["meena"] = (hasher.HashPassword("meena", "demo-meena"), "Admin")
};

app.MapPost("/login/{name}", (string name, LoginRequest login) =>
{
    if (!users.TryGetValue(name, out var user) ||
        hasher.VerifyHashedPassword(name, user.Hash, login.Password) == PasswordVerificationResult.Failed)
    {
        return Results.Unauthorized();
    }

    var token = new JsonWebTokenHandler().CreateToken(new SecurityTokenDescriptor
    {
        Issuer = "school",
        Audience = "school-app",
        Subject = new ClaimsIdentity([new Claim("sub", name), new Claim(ClaimTypes.Role, user.Role)]),
        Expires = DateTime.UtcNow.AddMinutes(30),
        SigningCredentials = new SigningCredentials(key, SecurityAlgorithms.HmacSha256)
    });

    return Results.Ok(new { token });
});

app.Run();

public record LoginRequest(string Password);

[ApiController]
[Route("api/notice")]
[Authorize]
public class NoticeController : ControllerBase
{
    [HttpGet]
    public string Get()
    {
        return "School is closed on Sunday";
    }

    [HttpDelete]
    [Authorize(Roles = "Admin")]
    public IActionResult Delete()
    {
        return NoContent();
    }
}`,
      output: `POST /login/asha {"password":"wrong"}
401 Unauthorized

POST /login/asha {"password":"demo-asha"}
200 OK
{"token":"<token>"}

GET /api/notice
Authorization: Bearer <asha-token>
200 OK
School is closed on Sunday

DELETE /api/notice
Authorization: Bearer <asha-token>
403 Forbidden

POST /login/meena {"password":"demo-meena"}
200 OK
{"token":"<token>"}

DELETE /api/notice
Authorization: Bearer <meena-token>
204 No Content`,
    },
    {
      type: 'list',
      items: [
        { en: '`<asha-token>` is the token from the login of Asha, and `<meena-token>` from the login of Meena.', gu: '`<asha-token>` એ Asha ના login નો token છે અને `<meena-token>` Meena ના login નો.' },
        { en: 'Asha is logged in but is not an Admin, so she gets `403`, not `401`.', gu: 'Asha login છે પણ Admin નથી, એટલે તેને `401` નહીં, `403` મળે છે.' },
        { en: 'The two passwords here are made-up demo values. Real users and hashes live in a database.', gu: 'અહીંના બે password બનાવટી demo values છે. ખરા users અને hash database માં રહે છે.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'Difference between authentication and authorization?', gu: 'Authentication અને authorization માં ફરક?' },
      a: {
        en: 'Authentication proves who the user is. Authorization decides what that user may do. A failure gives 401 for the first and 403 for the second.',
        gu: 'Authentication સાબિત કરે કે user કોણ છે. Authorization નક્કી કરે કે તે શું કરી શકે. પહેલામાં fail થાય તો 401 અને બીજામાં 403 મળે.',
      },
    },
    {
      q: { en: 'What is a refresh token?', gu: 'Refresh token શું છે?' },
      a: {
        en: 'A long-lived token, stored safely and cancellable on the server, used to get a new short-lived access token without logging in again.',
        gu: 'લાંબા સમયનો token, જે સલામત સચવાય અને server પરથી રદ કરી શકાય. ફરી login કર્યા વગર નવો ટૂંકા સમયનો access token લેવા વપરાય છે.',
      },
    },
    {
      q: { en: 'Can a JWT be changed by the user?', gu: 'User JWT બદલી શકે?' },
      a: {
        en: 'The user can edit the text, but the signature will no longer match, so the server rejects it.',
        gu: 'User લખાણ બદલી શકે, પણ પછી signature મેળ ખાતી નથી, એટલે server તેને નકારે છે.',
      },
    },
  ],
};

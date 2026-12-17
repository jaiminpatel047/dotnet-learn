import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-oauth-jwt',
  title: { en: 'OAuth 2.0 and JWT', gu: 'OAuth 2.0 અને JWT' },
  summary: { en: 'Let an app call an API safely with a short-lived token instead of a password.', gu: 'Password ને બદલે થોડા સમય માટેના token થી app ને API સુરક્ષિત રીતે call કરવા દો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**OAuth 2.0** is a set of rules for giving an app limited access to an API. **JWT** (JSON Web Token) is a common format for the token the app receives. OAuth says how you **get** a token; JWT says how a token **looks**.',
        gu: '**OAuth 2.0** એ app ને API નો મર્યાદિત access આપવાના નિયમો છે. **JWT** (JSON Web Token) એ app ને મળતા token નું એક સામાન્ય format છે. OAuth કહે છે કે token **કેવી રીતે મેળવવો**; JWT કહે છે કે token **કેવો દેખાય**.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If a photo printing app asked for your email password to read your photos, it could also read your mail and change your password. With OAuth you never give it the password. It gets a token that can only do what you allowed, and only for a short time.',
        gu: 'જો photo print કરતી app તમારા photos વાંચવા email password માંગે, તો તે તમારા mail પણ વાંચી શકે અને password બદલી શકે. OAuth માં તમે password આપતા જ નથી. App ને એવો token મળે છે જે ફક્ત તમે મંજૂરી આપેલું કામ, થોડા સમય માટે જ કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a hotel you show your ID once at the desk and get a key card. The card opens your room and the gym, not other rooms, and stops working at checkout. The door does not call the desk each time; it just reads the card.',
        gu: 'Hotel માં તમે desk પર એક વાર ID બતાવો છો અને key card મળે છે. Card તમારો room અને gym ખોલે છે, બીજા room નહીં, અને checkout પછી બંધ થઈ જાય છે. દરવાજો દર વખતે desk ને પૂછતો નથી; ફક્ત card વાંચે છે.',
      },
    },
    { type: 'h', text: { en: 'Who is who', gu: 'કોણ કોણ છે' } },
    {
      type: 'table',
      head: [
        { en: 'Role', gu: 'Role' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Resource owner', gu: 'Resource owner' }, { en: 'The user who owns the data.', gu: 'Data નો માલિક user.' }],
        [{ en: 'Client', gu: 'Client' }, { en: 'The app that wants access.', gu: 'Access માંગતી app.' }],
        [{ en: 'Authorization server', gu: 'Authorization server' }, { en: 'Signs the user in and issues tokens.', gu: 'User ને sign in કરાવે અને token આપે.' }],
        [{ en: 'Resource server', gu: 'Resource server' }, { en: 'Your API. It checks the token.', gu: 'તમારી API. તે token ચકાસે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'Which flow to use', gu: 'કયો flow વાપરવો' } },
    {
      type: 'list',
      items: [
        { en: '**Authorization Code with PKCE**: a user signs in from a web, mobile or desktop app.', gu: '**Authorization Code with PKCE**: web, mobile કે desktop app માંથી user sign in કરે ત્યારે.' },
        { en: '**Client Credentials**: one server calls another server. No user is involved.', gu: '**Client Credentials**: એક server બીજા server ને call કરે. કોઈ user નથી.' },
        { en: '**Device Code**: devices with no easy keyboard, like a TV.', gu: '**Device Code**: TV જેવા device જેમાં keyboard સહેલું નથી.' },
        { en: 'The old **Implicit** and **Password** flows are not recommended any more.', gu: 'જૂના **Implicit** અને **Password** flow હવે વાપરવાની ભલામણ નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Putting secrets inside a JWT.** The payload is only encoded, not encrypted. Anyone holding the token can read it.', gu: '**JWT માં ગુપ્ત માહિતી મૂકવી.** Payload ફક્ત encode થયેલો છે, encrypt નહીં. Token જેની પાસે હોય તે વાંચી શકે.' },
        { en: '**Not checking** the signature, `iss` (who issued), `aud` (who it is for) and `exp` (expiry).', gu: 'Signature, `iss` (કોણે આપ્યો), `aud` (કોના માટે) અને `exp` (ક્યારે પૂરો) **ન ચકાસવા**.' },
        { en: 'Making tokens that live for months. Use short access tokens and a **refresh token** to get new ones.', gu: 'મહિનાઓ ચાલતા token બનાવવા. ટૂંકા access token રાખો અને નવા મેળવવા **refresh token** વાપરો.' },
        { en: 'OAuth alone is about access. To learn **who** the user is, use **OpenID Connect**, which is built on top of it.', gu: 'OAuth ફક્ત access માટે છે. User **કોણ છે** તે જાણવા તેના પર બનેલું **OpenID Connect** વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The three parts of a JWT', gu: 'ઉદાહરણ 1: JWT ના ત્રણ ભાગ' } },
    {
      type: 'p',
      text: {
        en: 'A JWT is three Base64Url texts joined by dots. This diagram shows what each part holds.',
        gu: 'JWT એ dot થી જોડેલા ત્રણ Base64Url text છે. આ diagram દરેક ભાગમાં શું હોય છે તે બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `HEADER . PAYLOAD . SIGNATURE

HEADER    { "alg": "RS256", "typ": "JWT" }

PAYLOAD   {
            "sub": "user-42",                    <- who
            "iss": "https://login.example.com",  <- who issued it
            "aud": "orders-api",                 <- who it is for
            "scope": "orders.read",              <- what is allowed
            "exp": 1798761600                    <- expiry (Unix time)
          }

SIGNATURE sign(HEADER + "." + PAYLOAD, private key)`,
    },
    {
      type: 'p',
      text: {
        en: 'If someone changes even one letter of the payload, the signature no longer matches and the API rejects the token.',
        gu: 'કોઈ payload નો એક અક્ષર પણ બદલે, તો signature મેળ ખાતું નથી અને API token નકારે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: A server asks for a token', gu: 'ઉદાહરણ 2: Server token માંગે છે' } },
    {
      type: 'p',
      text: {
        en: 'This is the Client Credentials flow. The URL and values are placeholders, and the response is a sample.',
        gu: 'આ Client Credentials flow છે. URL અને values placeholder છે, અને response એક નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `curl -X POST https://login.example.com/oauth2/token \\
  -u "reports-service:<client-secret>" \\
  -d "grant_type=client_credentials" \\
  -d "scope=orders.read"

# Sample response
HTTP/1.1 200 OK
Content-Type: application/json
Cache-Control: no-store

{
  "access_token": "<header>.<payload>.<signature>",
  "token_type": "Bearer",
  "expires_in": 3600,
  "scope": "orders.read"
}`,
    },
    { type: 'h', text: { en: 'Example 3: Call the API with the token', gu: 'ઉદાહરણ 3: Token સાથે API call કરો' } },
    {
      type: 'p',
      text: {
        en: 'The token goes in the `Authorization` header. Notice the difference between `401` and `403`.',
        gu: 'Token `Authorization` header માં જાય છે. `401` અને `403` નો ફરક જુઓ.',
      },
    },
    {
      type: 'code',
      code: `GET /orders HTTP/1.1
Host: api.example.com
Authorization: Bearer <access-token>

HTTP/1.1 200 OK            <- token is valid and has orders.read

HTTP/1.1 401 Unauthorized  <- token is expired or fake (or missing)
WWW-Authenticate: Bearer error="invalid_token"

HTTP/1.1 403 Forbidden     <- token is valid but not allowed to do this`,
    },
    { type: 'h', text: { en: 'Example 4: See how a signature protects the data', gu: 'ઉદાહરણ 4: Signature data ને કેવી રીતે બચાવે છે' } },
    {
      type: 'p',
      text: {
        en: 'This small program signs a payload with a shared key (HMAC), then tampers with it. It is only for learning; in a real API let a library handle tokens.',
        gu: 'આ નાનો program shared key (HMAC) થી payload sign કરે છે, પછી તેમાં ચેડાં કરે છે. આ ફક્ત શીખવા માટે છે; સાચી API માં token નું કામ library ને સોંપો.',
      },
    },
    {
      type: 'code',
      code: `using System.Security.Cryptography;
using System.Text;

byte[] key = Encoding.UTF8.GetBytes("demo-key-for-learning-only-123456");

static string Encode(byte[] bytes) =>
    Convert.ToBase64String(bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_');

string Sign(string data) =>
    Encode(HMACSHA256.HashData(key, Encoding.UTF8.GetBytes(data)));

string header = Encode("""{"alg":"HS256","typ":"JWT"}"""u8.ToArray());
string payload = Encode("""{"sub":"user-42","role":"reader"}"""u8.ToArray());
string signature = Sign($"{header}.{payload}");

Console.WriteLine($"Original valid: {Sign($"{header}.{payload}") == signature}");

string changed = Encode("""{"sub":"user-42","role":"admin"}"""u8.ToArray());
Console.WriteLine($"Changed valid: {Sign($"{header}.{changed}") == signature}");`,
      output: `Original valid: True
Changed valid: False`,
    },
    {
      type: 'p',
      text: {
        en: 'With **HS256** the same key signs and checks. With **RS256** the authorization server signs with a private key and APIs check with a public key, which is safer when many APIs are involved.',
        gu: '**HS256** માં એક જ key sign અને check કરે છે. **RS256** માં authorization server private key થી sign કરે છે અને API public key થી ચકાસે છે. ઘણી API હોય ત્યારે આ વધુ સુરક્ષિત છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Protect an ASP.NET Core API', gu: 'ઉદાહરણ 5: ASP.NET Core API સુરક્ષિત કરો' } },
    {
      type: 'p',
      text: {
        en: 'Install the `Microsoft.AspNetCore.Authentication.JwtBearer` package. The middleware downloads the public keys from the authority and checks every token for you.',
        gu: '`Microsoft.AspNetCore.Authentication.JwtBearer` package install કરો. Middleware authority પાસેથી public key મેળવે છે અને દરેક token તમારા માટે ચકાસે છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Authentication.JwtBearer;

var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(options =>
    {
        options.Authority = "https://login.example.com";
        options.Audience = "orders-api";
    });

builder.Services.AddAuthorization(options =>
{
    options.AddPolicy("ReadOrders", policy =>
        policy.RequireAssertion(context =>
            context.User.FindAll("scope")
                .SelectMany(claim => claim.Value.Split(' '))
                .Contains("orders.read")));
});

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/health", () => "ok");

app.MapGet("/orders", () => new[] { "ORD-1", "ORD-2" })
   .RequireAuthorization("ReadOrders");

app.Run();`,
    },
    {
      type: 'tip',
      text: {
        en: '**Authentication** answers "who are you?". **Authorization** answers "what may you do?". In ASP.NET Core, `UseAuthentication` must come before `UseAuthorization`.',
        gu: '**Authentication** પૂછે છે "તમે કોણ છો?". **Authorization** પૂછે છે "તમે શું કરી શકો?". ASP.NET Core માં `UseAuthentication` હંમેશા `UseAuthorization` પહેલાં આવે.',
      },
    },
  ],
  questions: [],
};

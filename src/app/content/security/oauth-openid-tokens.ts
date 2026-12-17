import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'oauth-openid-tokens',
  title: { en: 'OAuth 2.0, OpenID Connect and Tokens', gu: 'OAuth 2.0, OpenID Connect અને Tokens' },
  summary: {
    en: 'Sign users in safely, protect APIs with short-lived tokens, rotate refresh tokens and add a second factor.',
    gu: 'Users ને સુરક્ષિત રીતે sign in કરાવો, ટૂંકા સમયના tokens થી API બચાવો, refresh token બદલતા રહો અને second factor ઉમેરો.',
  },
  difficulty: 'Hard',
  minutes: 35,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**OAuth 2.0** is about **permission**: an app gets limited access to an API without ever seeing the user password. **OpenID Connect (OIDC)** is a small layer on top of OAuth that adds **identity**: it tells the app who signed in.',
        gu: '**OAuth 2.0** **પરવાનગી** માટે છે: app ને user નો password જોયા વગર API ની મર્યાદિત access મળે છે. **OpenID Connect (OIDC)** OAuth ઉપરનું એક નાનું layer છે જે **ઓળખ** ઉમેરે છે: કોણે sign in કર્યું તે app ને જણાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'You will be asked how long a token should live, what happens when it is stolen, how to log a user out, and why one service must not accept a token made for another. A wrong answer here exposes every account, not just one screen.',
        gu: 'તમને પૂછાશે કે token કેટલો સમય ચાલવો જોઈએ, તે ચોરાય તો શું થાય, user ને logout કેવી રીતે કરવો, અને એક service એ બીજી service માટેનો token કેમ ન સ્વીકારવો. અહીં ખોટો જવાબ એક screen નહીં, દરેક account ખુલ્લું મૂકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a hotel. At reception you show your ID once (sign in). You get a **key card** that opens only your room and stops working at checkout (access token). The booking receipt lets reception make a new card without asking for your ID again (refresh token). Your name badge only says who you are; it does not open doors (ID token).',
        gu: 'Hotel નો વિચાર કરો. Reception પર એક વાર ID બતાવો (sign in). તમને એક **key card** મળે છે જે ફક્ત તમારો room ખોલે અને checkout પર બંધ થાય (access token). Booking receipt થી reception ફરી ID માંગ્યા વગર નવું card બનાવે છે (refresh token). તમારો name badge ફક્ત તમે કોણ છો તે કહે છે; તે દરવાજા ખોલતો નથી (ID token).',
      },
    },
    { type: 'h', text: { en: 'The three tokens', gu: 'ત્રણ tokens' } },
    {
      type: 'table',
      head: [
        { en: 'Token', gu: 'Token' },
        { en: 'Who reads it', gu: 'કોણ વાંચે' },
        { en: 'Typical life and use', gu: 'સામાન્ય આયુષ્ય અને ઉપયોગ' },
      ],
      rows: [
        [
          { en: 'Access token', gu: 'Access token' },
          { en: 'The API', gu: 'API' },
          { en: '5 to 60 minutes. Sent on every API call.', gu: '5 થી 60 minutes. દરેક API call સાથે મોકલાય.' },
        ],
        [
          { en: 'ID token', gu: 'ID token' },
          { en: 'The client app', gu: 'Client app' },
          { en: 'Proof of sign in. Never send it to an API as permission.', gu: 'Sign in નો પુરાવો. પરવાનગી તરીકે API ને કદી ન મોકલો.' },
        ],
        [
          { en: 'Refresh token', gu: 'Refresh token' },
          { en: 'Only the authorization server', gu: 'ફક્ત authorization server' },
          { en: 'Days or weeks. Used to get new access tokens. Must be revocable.', gu: 'દિવસો કે અઠવાડિયા. નવા access token માટે. રદ કરી શકાય તેવો હોવો જ જોઈએ.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'How it works: authorization code flow with PKCE', gu: 'કેવી રીતે કામ કરે: PKCE સાથે authorization code flow' } },
    {
      type: 'list',
      items: [
        { en: '1. The app creates a random **code verifier** and sends only its hash (the **code challenge**) when it redirects the browser to the sign-in server.', gu: '1. App એક random **code verifier** બનાવે છે અને browser ને sign-in server પર મોકલતી વખતે ફક્ત તેનો hash (**code challenge**) મોકલે છે.' },
        { en: '2. The user signs in there (password, passkey, second factor). The app never sees these.', gu: '2. User ત્યાં sign in કરે છે (password, passkey, second factor). App આ કદી જોતી નથી.' },
        { en: '3. The server redirects back with a short-lived, one-time **authorization code**. The app also checks the `state` value it sent, to block forged redirects.', gu: '3. Server ટૂંકા સમયના, એક વાર વપરાય તેવા **authorization code** સાથે પાછું redirect કરે છે. App પોતે મોકલેલી `state` value પણ ચકાસે છે, જેથી બનાવટી redirect અટકે.' },
        { en: '4. The app sends the code **and** the original verifier to the token endpoint. A thief who only saw the code cannot use it.', gu: '4. App code **અને** મૂળ verifier token endpoint ને મોકલે છે. ફક્ત code જોનાર ચોર તેને વાપરી શકતો નથી.' },
        { en: '5. The app receives the tokens and calls the API with `Authorization: Bearer <access token>`.', gu: '5. App ને tokens મળે છે અને તે `Authorization: Bearer <access token>` સાથે API call કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Which flow when', gu: 'કયો flow ક્યારે' } },
    {
      type: 'table',
      head: [
        { en: 'Situation', gu: 'પરિસ્થિતિ' },
        { en: 'Use', gu: 'વાપરો' },
      ],
      rows: [
        [{ en: 'Web app, SPA or mobile app with a user', gu: 'User વાળી web app, SPA કે mobile app' }, { en: 'Authorization code + PKCE', gu: 'Authorization code + PKCE' }],
        [{ en: 'Service calling a service, no user', gu: 'Service થી service call, user નથી' }, { en: 'Client credentials', gu: 'Client credentials' }],
        [{ en: 'TV or console tool with no easy keyboard', gu: 'Keyboard સહેલાઈથી ન હોય તેવું TV કે tool' }, { en: 'Device authorization flow', gu: 'Device authorization flow' }],
        [{ en: 'Implicit flow or password grant', gu: 'Implicit flow કે password grant' }, { en: 'Do not use. Both are considered unsafe today.', gu: 'ન વાપરો. આજે બંને અસુરક્ષિત ગણાય છે.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'In a browser app, the safest common design is **Backend for Frontend (BFF)**: your server does the OIDC flow, keeps the tokens, and gives the browser only an `HttpOnly`, `Secure` cookie. JavaScript then has no token to steal.',
        gu: 'Browser app માં સૌથી સુરક્ષિત પ્રચલિત design **Backend for Frontend (BFF)** છે: તમારું server OIDC flow કરે છે, tokens પોતાની પાસે રાખે છે, અને browser ને ફક્ત `HttpOnly`, `Secure` cookie આપે છે. એટલે JavaScript પાસે ચોરવા જેવો કોઈ token જ નથી.',
      },
    },
    { type: 'h', text: { en: 'Refresh token rotation', gu: 'Refresh token rotation' } },
    {
      type: 'p',
      text: {
        en: 'With **rotation**, every refresh gives a **new** refresh token and cancels the old one. If an old token appears again, two parties are holding the same chain, so one of them is a thief. The server cannot know which, so it revokes the whole **token family** and the user signs in again.',
        gu: '**Rotation** માં દરેક refresh વખતે **નવો** refresh token મળે છે અને જૂનો રદ થાય છે. જૂનો token ફરી દેખાય તો બે જણ પાસે એક જ સાંકળ છે, એટલે એક ચોર છે. Server જાણી ન શકે કે કયો, તેથી તે આખું **token family** રદ કરે છે અને user ફરી sign in કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Multi-factor authentication (MFA)', gu: 'Multi-factor authentication (MFA)' } },
    {
      type: 'table',
      head: [
        { en: 'Second factor', gu: 'Second factor' },
        { en: 'Strength', gu: 'મજબૂતી' },
      ],
      rows: [
        [{ en: 'Passkey or security key (FIDO2 / WebAuthn)', gu: 'Passkey કે security key (FIDO2 / WebAuthn)' }, { en: 'Best. A fake website cannot use it. ASP.NET Core Identity in .NET 10 supports passkeys.', gu: 'સૌથી સારું. નકલી website તેને વાપરી ન શકે. .NET 10 નું ASP.NET Core Identity passkeys support કરે છે.' }],
        [{ en: 'Authenticator app (TOTP)', gu: 'Authenticator app (TOTP)' }, { en: 'Good and cheap, but a user can be tricked into typing the code.', gu: 'સારું અને સસ્તું, પણ user ને છેતરીને code લખાવી શકાય.' }],
        [{ en: 'SMS or email code', gu: 'SMS કે email code' }, { en: 'Weakest. Better than nothing.', gu: 'સૌથી નબળું. કંઈ ન હોય તેના કરતાં સારું.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Reading a JWT and trusting it without validating signature, **issuer**, **audience** and expiry. A JWT is only encoded, not encrypted.', gu: 'Signature, **issuer**, **audience** અને expiry ચકાસ્યા વગર JWT વાંચીને તેના પર ભરોસો કરવો. JWT ફક્ત encode થયેલો છે, encrypt નહીં.' },
        { en: 'Access tokens that live for days. They usually cannot be cancelled before they expire.', gu: 'દિવસો સુધી ચાલતા access tokens. Expire થાય તે પહેલાં સામાન્ય રીતે તેને રદ કરી શકાતા નથી.' },
        { en: 'Storing refresh tokens as plain text in the database. Store a hash.', gu: 'Database માં refresh token સાદા લખાણમાં રાખવો. Hash રાખો.' },
        { en: 'Putting tokens in URLs or logs.', gu: 'URL કે logs માં token મૂકવો.' },
        { en: 'Building your own sign-in server. Use a proven one, such as Microsoft Entra ID, Auth0, Keycloak or OpenIddict (check the licence and price of any product you pick).', gu: 'પોતાનું sign-in server બનાવવું. સાબિત થયેલું વાપરો, જેમ કે Microsoft Entra ID, Auth0, Keycloak કે OpenIddict (જે પસંદ કરો તેનું licence અને કિંમત તપાસો).' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Create a PKCE pair', gu: 'ઉદાહરણ 1: PKCE ની જોડ બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'The challenge is the SHA-256 hash of the verifier, written in URL-safe Base64. We use the published test value from the PKCE standard (RFC 7636) so the output is always the same. A real app must create a new random verifier for every sign in.',
        gu: 'Challenge એટલે verifier નો SHA-256 hash, URL-safe Base64 માં. Output હંમેશા સરખું આવે તે માટે PKCE standard (RFC 7636) ની જાહેર test value વાપરી છે. સાચી app એ દરેક sign in માટે નવો random verifier બનાવવો જ પડે.',
      },
    },
    {
      type: 'code',
      code: `using System.Buffers.Text;
using System.Security.Cryptography;
using System.Text;

string verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk";

byte[] hash = SHA256.HashData(Encoding.ASCII.GetBytes(verifier));
string challenge = Base64Url.EncodeToString(hash);

Console.WriteLine($"code_challenge = {challenge}");

// A real app creates a fresh verifier each time
string fresh = Base64Url.EncodeToString(RandomNumberGenerator.GetBytes(32));
Console.WriteLine($"fresh verifier length = {fresh.Length}");`,
      output: `code_challenge = E9Melhoa2OwvFrEMTJguCHaoeK1t8URWbuGJSstw-cM
fresh verifier length = 43`,
    },
    { type: 'h', text: { en: 'Example 2: Check an authenticator app code (TOTP)', gu: 'ઉદાહરણ 2: Authenticator app નો code (TOTP) ચકાસો' } },
    {
      type: 'p',
      text: {
        en: 'The server and the phone share a secret. Both calculate a code from the secret and the current 30-second step. This small version follows RFC 6238 and uses its public test secret, so you can see how MFA works inside. In a real project use the TOTP support of your identity library.',
        gu: 'Server અને phone પાસે એક સહિયારું secret છે. બંને secret અને હાલના 30 second ના step પરથી code ગણે છે. આ નાનું version RFC 6238 પ્રમાણે છે અને તેનું જાહેર test secret વાપરે છે, જેથી MFA અંદરથી કેવી રીતે ચાલે છે તે દેખાય. સાચા project માં તમારી identity library નો TOTP support વાપરો.',
      },
    },
    {
      type: 'code',
      code: `using System.Buffers.Binary;
using System.Security.Cryptography;
using System.Text;

byte[] secret = Encoding.ASCII.GetBytes("12345678901234567890"); // public test value
long lastUsedStep = 0;

Console.WriteLine($"Code at second 59: {Totp(secret, 59 / 30)}");
Console.WriteLine($"First try:  {Verify("287082", 59)}");
Console.WriteLine($"Same code again: {Verify("287082", 59)}");
Console.WriteLine($"Wrong code: {Verify("000000", 89)}");

bool Verify(string typed, long unixSeconds)
{
    long now = unixSeconds / 30;

    // allow one step of clock difference on each side
    for (long step = now - 1; step <= now + 1; step++)
    {
        bool same = CryptographicOperations.FixedTimeEquals(
            Encoding.ASCII.GetBytes(Totp(secret, step)),
            Encoding.ASCII.GetBytes(typed));

        if (same && step > lastUsedStep)
        {
            lastUsedStep = step; // a code works only once
            return true;
        }
    }

    return false;
}

static string Totp(byte[] key, long step)
{
    byte[] counter = new byte[8];
    BinaryPrimitives.WriteInt64BigEndian(counter, step);

    byte[] hash = HMACSHA1.HashData(key, counter);
    int offset = hash[^1] & 0x0F;
    int number = BinaryPrimitives.ReadInt32BigEndian(hash.AsSpan(offset, 4)) & 0x7FFFFFFF;

    return (number % 1_000_000).ToString("D6");
}`,
      output: `Code at second 59: 287082
First try:  True
Same code again: False
Wrong code: False`,
    },
    {
      type: 'p',
      text: {
        en: 'Also limit the number of wrong tries. A 6-digit code can be guessed if the server allows unlimited attempts.',
        gu: 'ખોટા પ્રયત્નોની સંખ્યા પણ મર્યાદિત કરો. Server અમર્યાદિત પ્રયત્ન કરવા દે તો 6 અંકનો code અનુમાનથી મળી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Refresh token rotation with theft detection', gu: 'ઉદાહરણ 3: ચોરી પકડે તેવું refresh token rotation' } },
    {
      type: 'p',
      text: {
        en: 'The store keeps only the **hash** of each token. When a used token comes back, the whole family is revoked. In a real database, mark the old token and insert the new one in one transaction, so two requests cannot both succeed.',
        gu: 'Store દરેક token નો ફક્ત **hash** રાખે છે. વપરાઈ ગયેલો token પાછો આવે તો આખું family રદ થાય છે. સાચા database માં જૂના token ને mark કરવું અને નવો ઉમેરવો એક જ transaction માં કરો, જેથી બે requests બંને સફળ ન થાય.',
      },
    },
    {
      type: 'code',
      code: `using System.Buffers.Text;
using System.Security.Cryptography;
using System.Text;

var store = new TokenStore();

string first = store.Issue("family-1");
string? second = store.Rotate(first);
Console.WriteLine($"Normal refresh works: {second is not null}");

// a thief replays the old token
Console.WriteLine($"Old token accepted: {store.Rotate(first) is not null}");

// the real user is also logged out, which is intended
Console.WriteLine($"Newest token accepted: {store.Rotate(second!) is not null}");

class TokenStore
{
    private readonly Dictionary<string, Entry> _tokens = new();
    private readonly HashSet<string> _revokedFamilies = new();

    public string Issue(string family)
    {
        string token = Base64Url.EncodeToString(RandomNumberGenerator.GetBytes(32));
        _tokens[Hash(token)] = new Entry(family);
        return token;
    }

    public string? Rotate(string token)
    {
        if (!_tokens.TryGetValue(Hash(token), out var entry)
            || _revokedFamilies.Contains(entry.Family))
        {
            return null;
        }

        if (entry.Used)
        {
            _revokedFamilies.Add(entry.Family);
            Console.WriteLine($"Reuse detected, {entry.Family} revoked");
            return null;
        }

        entry.Used = true;
        return Issue(entry.Family);
    }

    private static string Hash(string token)
    {
        return Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(token)));
    }

    private class Entry(string family)
    {
        public string Family { get; } = family;
        public bool Used { get; set; }
    }
}`,
      output: `Normal refresh works: True
Reuse detected, family-1 revoked
Old token accepted: False
Newest token accepted: False`,
    },
    {
      type: 'p',
      text: {
        en: 'A real store also needs an **expiry date** for each token, an absolute lifetime for the family, and a way to revoke all families of a user on password change.',
        gu: 'સાચા store ને દરેક token ની **expiry date**, family નું કુલ મહત્તમ આયુષ્ય, અને password બદલાય ત્યારે user ના બધા families રદ કરવાની રીત પણ જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 4: An API that checks audience and scope', gu: 'ઉદાહરણ 4: Audience અને scope ચકાસતી API' } },
    {
      type: 'p',
      text: {
        en: 'The API accepts only tokens from your sign-in server (`Authority`) that were made for this API (`Audience`). The policy then asks for the right scope. Add the package `Microsoft.AspNetCore.Authentication.JwtBearer`.',
        gu: 'API ફક્ત તમારા sign-in server (`Authority`) ના અને આ API (`Audience`) માટે બનેલા tokens સ્વીકારે છે. પછી policy સાચો scope માંગે છે. `Microsoft.AspNetCore.Authentication.JwtBearer` package ઉમેરો.',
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
        options.MapInboundClaims = false;
        options.TokenValidationParameters.ClockSkew = TimeSpan.FromSeconds(30);
    });

builder.Services.AddAuthorizationBuilder()
    .AddPolicy("orders.read", policy => policy
        .RequireAuthenticatedUser()
        .RequireAssertion(context =>
        {
            // "scope" is one string with spaces between the values
            var scope = context.User.FindFirst("scope")?.Value ?? "";
            return scope.Split(' ').Contains("orders.read");
        }));

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/orders", () => new[] { "ORD-1", "ORD-2" })
   .RequireAuthorization("orders.read");

app.Run();`,
    },
    {
      type: 'list',
      items: [
        { en: 'No token or a bad token gives **401**. A good token without the scope gives **403**.', gu: 'Token ન હોય કે ખરાબ હોય તો **401**. Token સાચો પણ scope ન હોય તો **403**.' },
        { en: 'A scope says what the **app** may do. You must still check that this **user** owns the order being read.', gu: 'Scope કહે છે કે **app** શું કરી શકે. વંચાતો order આ **user** નો છે કે નહીં તે તમારે તો પણ ચકાસવું પડે.' },
        { en: 'Some providers use the claim name `scp` instead of `scope`. Check yours.', gu: 'કેટલાક providers `scope` ને બદલે `scp` claim વાપરે છે. તમારા provider નું તપાસો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: A web app that signs in with OpenID Connect', gu: 'ઉદાહરણ 5: OpenID Connect થી sign in કરતી web app' } },
    {
      type: 'p',
      text: {
        en: 'This is the BFF style: tokens stay on the server inside the encrypted authentication session, and the browser holds only a cookie. Add the package `Microsoft.AspNetCore.Authentication.OpenIdConnect`. The client secret comes from configuration, never from source code.',
        gu: 'આ BFF style છે: tokens server બાજુના encrypted authentication session માં રહે છે, અને browser પાસે ફક્ત cookie હોય છે. `Microsoft.AspNetCore.Authentication.OpenIdConnect` package ઉમેરો. Client secret configuration માંથી આવે છે, source code માંથી કદી નહીં.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Cookies;
using Microsoft.AspNetCore.Authentication.OpenIdConnect;

var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddAuthentication(options =>
    {
        options.DefaultScheme = CookieAuthenticationDefaults.AuthenticationScheme;
        options.DefaultChallengeScheme = OpenIdConnectDefaults.AuthenticationScheme;
    })
    .AddCookie(options =>
    {
        options.Cookie.HttpOnly = true;
        options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
        options.Cookie.SameSite = SameSiteMode.Lax;
        options.ExpireTimeSpan = TimeSpan.FromHours(8);
    })
    .AddOpenIdConnect(options =>
    {
        options.Authority = builder.Configuration["Oidc:Authority"];
        options.ClientId = builder.Configuration["Oidc:ClientId"];
        options.ClientSecret = builder.Configuration["Oidc:ClientSecret"];
        options.ResponseType = "code";
        options.UsePkce = true;
        options.SaveTokens = true;
        options.Scope.Add("offline_access"); // ask for a refresh token
    });

builder.Services.AddAuthorization();

var app = builder.Build();

app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/me", (HttpContext http) => http.User.FindFirst("name")?.Value ?? "unknown")
   .RequireAuthorization();

app.MapPost("/logout", () => Results.SignOut(
    new AuthenticationProperties { RedirectUri = "/" },
    [CookieAuthenticationDefaults.AuthenticationScheme,
     OpenIdConnectDefaults.AuthenticationScheme]));

app.Run();`,
    },
    {
      type: 'list',
      items: [
        { en: 'Logout signs out of **both**: your cookie and the sign-in server. Clearing only the cookie logs the user straight back in.', gu: 'Logout **બંને** માંથી sign out કરે છે: તમારી cookie અને sign-in server. ફક્ત cookie કાઢવાથી user તરત પાછો login થઈ જાય.' },
        { en: 'With `SaveTokens`, the tokens travel inside the cookie in encrypted form. For large tokens or stronger control, keep the session on the server with an `ITicketStore`.', gu: '`SaveTokens` થી tokens encrypted સ્વરૂપે cookie ની અંદર જ જાય છે. મોટા tokens કે વધુ control માટે `ITicketStore` થી session server પર રાખો.' },
        { en: 'The handler does not refresh an expired access token for you. Add that logic or use a token management library.', gu: 'Expire થયેલો access token handler આપમેળે refresh કરતું નથી. તે logic ઉમેરો કે token management library વાપરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'In design reviews ask three questions: how long does each token live, how do we revoke it, and what can a thief do with it before then.',
        gu: 'Design review માં ત્રણ પ્રશ્ન પૂછો: દરેક token કેટલો સમય ચાલે, તેને રદ કેવી રીતે કરીએ, અને ત્યાં સુધી ચોર તેનાથી શું કરી શકે.',
      },
    },
  ],
  questions: [],
};

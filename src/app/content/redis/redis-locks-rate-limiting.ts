import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-locks-rate-limiting',
  title: { en: 'Locks, Rate Limiting and Sessions', gu: 'Locks, Rate Limiting અને Sessions' },
  summary: { en: 'Three everyday jobs that many servers must share.', gu: 'ત્રણ રોજના કામ જે ઘણા server એ વહેંચવા પડે છે.' },
  difficulty: 'Hard',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: 'A **distributed lock** lets only one server do a job at a time.', gu: '**Distributed lock** એક સમયે ફક્ત એક server ને કામ કરવા દે છે.' },
        { en: '**Rate limiting** allows only a set number of requests in a period.', gu: '**Rate limiting** નક્કી સમયમાં નક્કી સંખ્યાની જ request ને મંજૂરી આપે છે.' },
        { en: 'A **session** is the data remembered about one visitor between page requests.', gu: '**Session** એટલે એક મુલાકાતી વિશે page request વચ્ચે યાદ રખાતો data.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'With several app servers, a C# `lock` protects only one process. The month-end report may be sent three times, one user may try 10000 passwords, and a logged-in user may look logged out on the next server. A shared place like Redis solves all three.',
        gu: 'ઘણા app server હોય ત્યારે C# નું `lock` ફક્ત એક process ને સાચવે છે. મહિનાના અંતનો report ત્રણ વાર મોકલાઈ શકે, કોઈ user 10000 password અજમાવી શકે, અને login કરેલો user બીજા server પર logout દેખાઈ શકે. Redis જેવી સહિયારી જગ્યા ત્રણેય ઉકેલે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A lock is the single key of a shared washroom, with a timer so nobody keeps it forever. Rate limiting is a ticket counter that gives only 5 tickets per person per hour. A session is the token at a cloakroom that finds your bag again.',
        gu: 'Lock એટલે સહિયારા washroom ની એક જ ચાવી, timer સાથે જેથી કોઈ કાયમ ન રાખે. Rate limiting એટલે એક વ્યક્તિને કલાકમાં 5 જ ticket આપતું counter. Session એટલે cloakroom નું token જેનાથી તમારી bag ફરી મળે.',
      },
    },
    { type: 'h', text: { en: 'How a safe lock works', gu: 'સલામત lock કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Take it with `SET key token NX PX 30000`: only if free, with an automatic expiry.', gu: '`SET key token NX PX 30000` થી લો: ખાલી હોય તો જ, આપમેળે expiry સાથે.' },
        { en: 'The **token** is a random value that proves who owns the lock.', gu: '**Token** random value છે જે બતાવે છે કે lock કોનું છે.' },
        { en: 'Release only if the token still matches: `DELEX key IFEQ token` (Redis 8.4+) or a small Lua script on older versions. Never a plain `DEL`.', gu: 'Token હજી મળતું હોય તો જ છોડો: `DELEX key IFEQ token` (Redis 8.4+) અથવા જૂના version માં નાની Lua script. સાદું `DEL` કદી નહીં.' },
        { en: 'The job must finish before the expiry, or extend the lock while working.', gu: 'કામ expiry પહેલાં પૂરું થવું જોઈએ, અથવા કામ દરમિયાન lock લંબાવો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A Redis lock is good for avoiding duplicate work. It is **not** a perfect guarantee: a long pause or a failover can let two owners exist. For money or stock, also protect the database with a unique constraint or a version column.',
        gu: 'Redis lock બેવડું કામ ટાળવા સારું છે. તે **સંપૂર્ણ ખાતરી નથી**: લાંબો વિરામ કે failover થી બે માલિક થઈ શકે. પૈસા કે stock માટે database ને પણ unique constraint કે version column થી સાચવો.',
      },
    },
    { type: 'h', text: { en: 'Rate limiting styles', gu: 'Rate limiting ની રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Style', gu: 'રીત' },
        { en: 'Idea', gu: 'વિચાર' },
        { en: 'Trade-off', gu: 'ફાયદો અને ખામી' },
      ],
      rows: [
        [{ en: 'Fixed window', gu: 'Fixed window' }, { en: 'Count requests per minute.', gu: 'દરેક minute ની request ગણો.' }, { en: 'Very simple; allows a burst at the window edge.', gu: 'ખૂબ સરળ; window ની ધાર પર burst થવા દે.' }],
        [{ en: 'Sliding window', gu: 'Sliding window' }, { en: 'Count the last 60 seconds from now.', gu: 'અત્યારથી છેલ્લી 60 second ગણો.' }, { en: 'Accurate; stores one item per request.', gu: 'ચોક્કસ; દરેક request ની એક item સાચવે.' }],
        [{ en: 'Token bucket', gu: 'Token bucket' }, { en: 'Tokens refill at a steady rate.', gu: 'Token સ્થિર ઝડપે ફરી ભરાય.' }, { en: 'Allows short bursts; needs a script.', gu: 'ટૂંકા burst ચાલે; script જોઈએ.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A lock without expiry. One crash blocks the job forever.', gu: 'Expiry વગરનું lock. એક crash કામને કાયમ રોકે.' },
        { en: 'Running `INCR` and then `EXPIRE` as two unrelated steps. A crash between them leaves a counter that never resets.', gu: '`INCR` અને પછી `EXPIRE` ને બે અલગ પગલાં તરીકે ચલાવવા. વચ્ચે crash થાય તો counter કદી reset ન થાય.' },
        { en: 'Rate limiting only by IP address. Many people can share one address.', gu: 'ફક્ત IP address પર rate limit. ઘણા લોકો એક address વહેંચી શકે.' },
        { en: 'Putting large objects or secrets in the session.', gu: 'Session માં મોટા object કે secret મૂકવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Take and release a lock', gu: 'ઉદાહરણ 1: Lock લો અને છોડો' } },
    {
      type: 'p',
      text: {
        en: 'Server A takes the lock. Server B cannot. B also cannot release it, because its token is different.',
        gu: 'Server A lock લે છે. Server B લઈ શકતું નથી. B તેને છોડી પણ શકતું નથી, કારણ કે તેનું token અલગ છે.',
      },
    },
    {
      type: 'code',
      code: `DEL lock:report
SET lock:report token-A NX PX 30000
SET lock:report token-B NX PX 30000
DELEX lock:report IFEQ token-B
DELEX lock:report IFEQ token-A`,
      output: `(integer) 0
OK
(nil)
(integer) 0
(integer) 1`,
    },
    {
      type: 'p',
      text: {
        en: 'Short tokens are used here to make it readable. In code, use a new random value such as a GUID every time.',
        gu: 'વાંચવા સરળ રહે માટે અહીં ટૂંકા token છે. Code માં દર વખતે GUID જેવી નવી random value વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 2: A fixed window limit', gu: 'ઉદાહરણ 2: Fixed window limit' } },
    {
      type: 'p',
      text: {
        en: 'Count login attempts. `EXPIRE ... NX` sets the 60 second timer only the first time. `MULTI` keeps both steps together. If the count is above your limit, reject the request.',
        gu: 'Login ના પ્રયત્ન ગણો. `EXPIRE ... NX` 60 second નું timer ફક્ત પહેલી વાર મૂકે છે. `MULTI` બંને પગલાં સાથે રાખે છે. ગણતરી limit થી વધે તો request નકારો.',
      },
    },
    {
      type: 'code',
      code: `DEL rate:login:asha
MULTI
INCR rate:login:asha
EXPIRE rate:login:asha 60 NX
EXEC
MULTI
INCR rate:login:asha
EXPIRE rate:login:asha 60 NX
EXEC`,
      output: `(integer) 0
OK
QUEUED
QUEUED
1) (integer) 1
2) (integer) 1
OK
QUEUED
QUEUED
1) (integer) 2
2) (integer) 0`,
    },
    {
      type: 'p',
      text: {
        en: 'The final `0` shows that the timer was not restarted.',
        gu: 'છેલ્લો `0` બતાવે છે કે timer ફરી શરૂ થયું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A sliding window with a sorted set', gu: 'ઉદાહરણ 3: Sorted set થી sliding window' } },
    {
      type: 'p',
      text: {
        en: 'The limit is 2 requests in any 10000 milliseconds. The script removes old entries, counts the rest and adds the new one if allowed. We pass the time in by hand so the replies are predictable.',
        gu: 'Limit કોઈ પણ 10000 millisecond માં 2 request છે. Script જૂની entry કાઢે છે, બાકીની ગણે છે અને મંજૂરી હોય તો નવી ઉમેરે છે. જવાબ નક્કી આવે માટે સમય હાથે આપીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `DEL rate:api:7
EVAL "redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, ARGV[1] - ARGV[2]) if redis.call('ZCARD', KEYS[1]) >= tonumber(ARGV[3]) then return 0 end redis.call('ZADD', KEYS[1], ARGV[1], ARGV[4]) redis.call('PEXPIRE', KEYS[1], ARGV[2]) return 1" 1 rate:api:7 1000 10000 2 req1
EVAL "redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, ARGV[1] - ARGV[2]) if redis.call('ZCARD', KEYS[1]) >= tonumber(ARGV[3]) then return 0 end redis.call('ZADD', KEYS[1], ARGV[1], ARGV[4]) redis.call('PEXPIRE', KEYS[1], ARGV[2]) return 1" 1 rate:api:7 2000 10000 2 req2
EVAL "redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, ARGV[1] - ARGV[2]) if redis.call('ZCARD', KEYS[1]) >= tonumber(ARGV[3]) then return 0 end redis.call('ZADD', KEYS[1], ARGV[1], ARGV[4]) redis.call('PEXPIRE', KEYS[1], ARGV[2]) return 1" 1 rate:api:7 3000 10000 2 req3
EVAL "redis.call('ZREMRANGEBYSCORE', KEYS[1], 0, ARGV[1] - ARGV[2]) if redis.call('ZCARD', KEYS[1]) >= tonumber(ARGV[3]) then return 0 end redis.call('ZADD', KEYS[1], ARGV[1], ARGV[4]) redis.call('PEXPIRE', KEYS[1], ARGV[2]) return 1" 1 rate:api:7 12000 10000 2 req4`,
      output: `(integer) 0
(integer) 1
(integer) 1
(integer) 0
(integer) 1`,
    },
    {
      type: 'p',
      text: {
        en: 'The third request is refused. By time 12000 the first two are older than the window, so the fourth is allowed.',
        gu: 'ત્રીજી request નકારાય છે. 12000 સમયે પહેલી બે window કરતાં જૂની થઈ, એટલે ચોથીને મંજૂરી મળે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: One server sends the report (.NET)', gu: 'ઉદાહરણ 4: એક જ server report મોકલે (.NET)' } },
    {
      type: 'p',
      text: {
        en: '`LockTakeAsync` and `LockReleaseAsync` from `StackExchange.Redis` handle the token check for you.',
        gu: '`StackExchange.Redis` નાં `LockTakeAsync` અને `LockReleaseAsync` token ની તપાસ તમારા માટે કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using StackExchange.Redis;

public static class MonthlyReport
{
    public static async Task RunAsync(IDatabase db, Func<Task> send)
    {
        var token = Guid.NewGuid().ToString("N");

        if (!await db.LockTakeAsync("lock:report", token, TimeSpan.FromMinutes(2)))
        {
            Console.WriteLine("Another server is already sending it.");
            return;
        }

        try
        {
            await send();
        }
        finally
        {
            await db.LockReleaseAsync("lock:report", token);
        }
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'If sending may take longer than 2 minutes, call `LockExtendAsync` from time to time. Also record "report sent for this month" in the database so it cannot go twice.',
        gu: 'મોકલવામાં 2 minute થી વધુ લાગી શકે તો વચ્ચે વચ્ચે `LockExtendAsync` call કરો. વળી "આ મહિનાનો report મોકલાયો" database માં નોંધો જેથી બે વાર ન જાય.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Shared sessions and a login limit', gu: 'ઉદાહરણ 5: સહિયારા session અને login limit' } },
    {
      type: 'p',
      text: {
        en: 'A realistic web app: sessions live in Redis, so any server can serve the user, and each account name gets only 5 login tries per minute.',
        gu: 'વાસ્તવિક web app: session Redis માં રહે છે, એટલે કોઈ પણ server user ને સેવા આપી શકે, અને દરેક account નામને minute માં 5 જ login પ્રયત્ન મળે.',
      },
    },
    {
      type: 'code',
      code: `using StackExchange.Redis;

var builder = WebApplication.CreateBuilder(args);
var connection = builder.Configuration.GetConnectionString("Redis")!;

builder.Services.AddSingleton<IConnectionMultiplexer>(ConnectionMultiplexer.Connect(connection));
builder.Services.AddStackExchangeRedisCache(options => options.Configuration = connection);
builder.Services.AddSession(options =>
{
    options.IdleTimeout = TimeSpan.FromMinutes(20);
    options.Cookie.HttpOnly = true;
    options.Cookie.SecurePolicy = CookieSecurePolicy.Always;
});

var app = builder.Build();
app.UseSession();

app.MapPost("/login/{user}", async (string user, HttpContext http, IConnectionMultiplexer redis) =>
{
    var script = "local n = redis.call('INCR', KEYS[1]) if n == 1 then redis.call('EXPIRE', KEYS[1], 60) end return n";
    var attempts = (long)await redis.GetDatabase().ScriptEvaluateAsync(script, [$"rate:login:{user}"]);

    if (attempts > 5)
    {
        return Results.StatusCode(StatusCodes.Status429TooManyRequests);
    }

    http.Session.SetString("user", user);
    return Results.Ok();
});

app.MapGet("/me", (HttpContext http) => http.Session.GetString("user") ?? "guest");

app.Run();`,
    },
    {
      type: 'list',
      items: [
        { en: 'The password check is left out to keep the sample short. Add it before storing the user.', gu: 'Sample ટૂંકું રાખવા password ની તપાસ છોડી છે. User સાચવતા પહેલાં તે ઉમેરો.' },
        { en: 'With several servers, also share the ASP.NET Core **Data Protection** keys, or one server cannot read the session cookie made by another.', gu: 'ઘણા server હોય ત્યારે ASP.NET Core ની **Data Protection** key પણ વહેંચો, નહીં તો એક server ની બનાવેલી session cookie બીજું વાંચી ન શકે.' },
        { en: 'ASP.NET Core also has a built-in rate limiter, but its counters are per server.', gu: 'ASP.NET Core માં built-in rate limiter પણ છે, પણ તેના counter દરેક server ના અલગ હોય છે.' },
      ],
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-keys',
  title: { en: 'API Keys', gu: 'API Keys' },
  summary: { en: 'A secret string that tells an API which application is calling.', gu: 'API ને કઈ application call કરે છે તે જણાવતી secret string.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **API key** is a long random string that a service gives to a developer. The application sends it with each request so the service knows who is calling.',
        gu: '**API key** એ service developer ને આપે છે તે લાંબી random string છે. Application દરેક request સાથે તે મોકલે છે, જેથી service ને ખબર પડે કોણ call કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'Refuse unknown callers.', gu: 'અજાણ્યા callers ને ના પાડવી.' },
        { en: 'Count usage for limits or billing.', gu: 'Limit કે billing માટે વપરાશ ગણવો.' },
        { en: 'Switch off one caller without affecting the others.', gu: 'બીજાને અસર કર્યા વગર એક caller બંધ કરવો.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A gym membership card opens the door and records your visit. Whoever holds the card gets in. So you do not lend it, and you block it if it is lost.',
        gu: 'Gym નું membership card દરવાજો ખોલે છે અને હાજરી નોંધે છે. જેની પાસે card તે અંદર. એટલે તે કોઈને ન અપાય, અને ખોવાય તો બંધ કરાવાય.',
      },
    },
    { type: 'h', text: { en: 'Key or user login?', gu: 'Key કે user login?' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'રીત' },
        { en: 'Identifies', gu: 'કોને ઓળખે' },
        { en: 'Good for', gu: 'શેના માટે સારું' },
      ],
      rows: [
        [{ en: 'API key', gu: 'API key' }, { en: 'An application', gu: 'Application ને' }, { en: 'Server to server calls', gu: 'Server થી server call' }],
        [{ en: 'OAuth / JWT token', gu: 'OAuth / JWT token' }, { en: 'A user and their permissions', gu: 'User અને તેની છૂટ' }, { en: 'Apps where people log in', gu: 'લોકો login કરે તેવી apps' }],
      ],
    },
    { type: 'h', text: { en: 'Keeping keys safe', gu: 'Key સલામત રાખવી' } },
    {
      type: 'list',
      items: [
        { en: 'Keep keys out of source code and Git. Use environment variables or a secret store.', gu: 'Key ને source code અને Git થી દૂર રાખો. Environment variables કે secret store વાપરો.' },
        { en: 'Never place a secret key in browser or mobile code. Anyone can extract it.', gu: 'Secret key ક્યારેય browser કે mobile code માં ન મૂકો. કોઈ પણ તેને કાઢી શકે.' },
        { en: 'Always use HTTPS, send the key in a header and keep it out of logs.', gu: 'હંમેશા HTTPS વાપરો, key header માં મોકલો અને log થી દૂર રાખો.' },
        { en: 'Give each client its own key, and replace a leaked key at once. Deleting it from the file is not enough.', gu: 'દરેક client ને અલગ key આપો, અને leak થયેલી key તરત બદલો. File માંથી કાઢવી પૂરતી નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Sending a key', gu: 'ઉદાહરણ 1: Key મોકલવી' } },
    {
      type: 'p',
      text: {
        en: 'A sample exchange. Header names differ between services, so read their documentation.',
        gu: 'નમૂનાનો સંવાદ. દરેક service માં header નું નામ અલગ હોય છે, એટલે તેનું documentation વાંચો.',
      },
    },
    {
      type: 'code',
      code: `GET /v1/weather?city=Surat HTTP/1.1
Host: api.example.com
X-Api-Key: <your-api-key>

HTTP/1.1 401 Unauthorized        (when the key is missing or wrong)`,
    },
    { type: 'h', text: { en: 'Example 2: Keep the key in a variable', gu: 'ઉદાહરણ 2: Key ને variable માં રાખો' } },
    {
      type: 'p',
      text: {
        en: 'In bash, `read -s` accepts the key without showing it or saving it in command history.',
        gu: 'bash માં `read -s` key બતાવ્યા વગર અને command history માં સાચવ્યા વગર લે છે.',
      },
    },
    {
      type: 'code',
      code: `read -rs WEATHER_API_KEY
export WEATHER_API_KEY

curl "https://api.example.com/v1/weather?city=Surat" \\
  -H "X-Api-Key: $WEATHER_API_KEY"`,
    },
    { type: 'h', text: { en: 'Example 3: Read the key in a .NET client', gu: 'ઉદાહરણ 3: .NET client માં key વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'The code holds only the variable name. If the variable is missing, it says so clearly. The output shown is for a terminal where it is not set.',
        gu: 'Code માં ફક્ત variable નું નામ છે. Variable ન હોય તો તે સ્પષ્ટ કહે છે. બતાવેલું output variable set ન કરેલા terminal નું છે.',
      },
    },
    {
      type: 'code',
      code: `var key = Environment.GetEnvironmentVariable("WEATHER_API_KEY");

if (string.IsNullOrEmpty(key))
{
    Console.WriteLine("Set WEATHER_API_KEY first.");
    return;
}

using var client = new HttpClient { BaseAddress = new Uri("https://api.example.com") };
client.DefaultRequestHeaders.Add("X-Api-Key", key);

Console.WriteLine(await client.GetStringAsync("/v1/weather?city=Surat"));`,
      output: `Set WEATHER_API_KEY first.`,
    },
    { type: 'h', text: { en: 'Example 4: Check the key in ASP.NET Core', gu: 'ઉદાહરણ 4: ASP.NET Core માં key તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'For local development run `dotnet user-secrets init`, then `dotnet user-secrets set "ApiKey" "<your-api-key>"`. The comparison takes the same time for any wrong key, so timing does not leak hints.',
        gu: 'Local development માટે `dotnet user-secrets init` અને પછી `dotnet user-secrets set "ApiKey" "<your-api-key>"` ચલાવો. સરખામણી કોઈ પણ ખોટી key માટે એક સરખો સમય લે છે, એટલે સમય પરથી સંકેત leak થતો નથી.',
      },
    },
    {
      type: 'code',
      code: `using System.Security.Cryptography;
using System.Text;

var app = WebApplication.CreateBuilder(args).Build();

var expected = app.Configuration["ApiKey"]
    ?? throw new InvalidOperationException("ApiKey is not configured");
var expectedHash = SHA256.HashData(Encoding.UTF8.GetBytes(expected));

app.Use(async (context, next) =>
{
    var given = context.Request.Headers["X-Api-Key"].ToString();
    var givenHash = SHA256.HashData(Encoding.UTF8.GetBytes(given));

    if (!CryptographicOperations.FixedTimeEquals(givenHash, expectedHash))
    {
        context.Response.StatusCode = StatusCodes.Status401Unauthorized;
        return;
    }

    await next(context);
});

app.MapGet("/v1/weather", (string city) => new { city, temperature = 31 });

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 5: Issue keys and store only the hash', gu: 'ઉદાહરણ 5: Key આપો અને ફક્ત hash સાચવો' } },
    {
      type: 'p',
      text: {
        en: 'When you give out keys, show the key once and save only its hash. If the database leaks, the real keys are not in it.',
        gu: 'Key આપો ત્યારે તે એક જ વાર બતાવો અને ફક્ત તેનો hash સાચવો. Database leak થાય તો પણ તેમાં ખરી key નથી.',
      },
    },
    {
      type: 'code',
      code: `using System.Security.Cryptography;
using System.Text;

string key = Convert.ToHexString(RandomNumberGenerator.GetBytes(32));
string stored = Hash(key);

Console.WriteLine($"Key length: {key.Length}");
Console.WriteLine($"Stored hash length: {stored.Length}");
Console.WriteLine($"Correct key accepted: {Hash(key) == stored}");
Console.WriteLine($"Wrong key accepted: {Hash("wrong-key") == stored}");

static string Hash(string value) =>
    Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(value)));`,
      output: `Key length: 64
Stored hash length: 64
Correct key accepted: True
Wrong key accepted: False`,
    },
    {
      type: 'p',
      text: {
        en: 'A fast hash is fine here because the key is long and random. Passwords chosen by people need a slow password hash instead.',
        gu: 'Key લાંબી અને random છે એટલે અહીં ઝડપી hash ચાલે. માણસે પસંદ કરેલા password માટે ધીમો password hash જોઈએ.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Treat an API key like a house key: do not leave it lying around, and change the lock if it is lost.',
        gu: 'API key ને ઘરની ચાવી જેવી ગણો: ગમે ત્યાં ન મૂકો, અને ખોવાય તો તાળું બદલો.',
      },
    },
  ],
  questions: [],
};

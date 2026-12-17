import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-versioning',
  title: { en: 'Versioning', gu: 'Versioning' },
  summary: { en: 'Change your API without breaking the apps that already use it.', gu: 'API પહેલેથી વાપરતી apps ને તોડ્યા વગર તેમાં ફેરફાર કરો.' },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**API versioning** means keeping more than one version of an API at the same time, such as `v1` and `v2`, so old clients keep working while new clients use the new shape.',
        gu: '**API versioning** એટલે API ના એકથી વધુ version સાથે રાખવા, જેમ કે `v1` અને `v2`, જેથી જૂના client ચાલતા રહે અને નવા client નવું format વાપરે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'You can update your server today, but you cannot force every user to update a mobile app today. A renamed field can crash an old app that is still installed on thousands of phones.',
        gu: 'તમે server આજે update કરી શકો, પણ દરેક user પાસે mobile app આજે update કરાવી શકતા નથી. Field નું નામ બદલવાથી હજારો phone માં રહેલી જૂની app crash થઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'When a town builds a new road, the old road stays open for some time, with a signboard saying when it will close. People move over at their own pace.',
        gu: 'શહેર નવો રસ્તો બનાવે ત્યારે જૂનો રસ્તો થોડો સમય ખુલ્લો રહે છે, અને ક્યારે બંધ થશે તેનું board હોય છે. લોકો પોતાની ગતિએ નવા રસ્તે જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Breaking or not', gu: 'Breaking છે કે નહીં' } },
    {
      type: 'table',
      head: [
        { en: 'Usually safe', gu: 'સામાન્ય રીતે સુરક્ષિત' },
        { en: 'Breaking (needs a new version)', gu: 'Breaking (નવું version જોઈએ)' },
      ],
      rows: [
        [{ en: 'Add a new endpoint', gu: 'નવું endpoint ઉમેરવું' }, { en: 'Remove or rename a field', gu: 'Field કાઢવું કે નામ બદલવું' }],
        [{ en: 'Add an optional request field', gu: 'Optional request field ઉમેરવું' }, { en: 'Add a required request field', gu: 'Required request field ઉમેરવું' }],
        [{ en: 'Add a field to a response', gu: 'Response માં field ઉમેરવું' }, { en: 'Change a type, such as number to text', gu: 'Type બદલવો, જેમ કે number માંથી text' }],
      ],
    },
    { type: 'h', text: { en: 'Where to put the version', gu: 'Version ક્યાં લખવું' } },
    {
      type: 'list',
      items: [
        { en: '**URL path** `/v1/users`: easy to see, test and cache. The most common choice.', gu: '**URL path** `/v1/users`: જોવા, test કરવા અને cache કરવા સહેલું. સૌથી સામાન્ય પસંદગી.' },
        { en: '**Query string** `?api-version=2.0`: easy to add.', gu: '**Query string** `?api-version=2.0`: ઉમેરવું સહેલું.' },
        { en: '**Header** `X-Api-Version: 2`: keeps URLs clean, but is harder to try in a browser.', gu: '**Header** `X-Api-Version: 2`: URL સાફ રહે, પણ browser માં try કરવું અઘરું.' },
        { en: '**Media type** `Accept: application/vnd.example.v2+json`: precise, but more work.', gu: '**Media type** `Accept: application/vnd.example.v2+json`: ચોક્કસ, પણ વધુ મહેનત.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Making a new version for every small addition. Each version is extra code to maintain.', gu: 'દરેક નાના ઉમેરા માટે નવું version બનાવવું. દરેક version સંભાળવા માટે વધારાનો code છે.' },
        { en: 'Copying the whole business logic into v2. Share the logic and change only the request and response shapes.', gu: 'આખું business logic v2 માં copy કરવું. Logic share કરો અને ફક્ત request અને response નું format બદલો.' },
        { en: 'Removing the old version without warning or without checking who still calls it.', gu: 'ચેતવણી વગર, કે હજી કોણ call કરે છે તે જોયા વગર, જૂનું version કાઢી નાખવું.' },
        { en: 'For bigger projects the `Asp.Versioning.Http` package handles version selection for you.', gu: 'મોટા project માં `Asp.Versioning.Http` package version પસંદગી તમારા માટે સંભાળે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A breaking change', gu: 'ઉદાહરણ 1: Breaking change' } },
    {
      type: 'p',
      text: {
        en: 'The team wants to split `name` into two fields. An old client that reads `name` would get nothing.',
        gu: 'Team `name` ને બે field માં વહેંચવા માંગે છે. `name` વાંચતા જૂના client ને કંઈ નહીં મળે.',
      },
    },
    {
      type: 'code',
      code: `v1 response                      v2 response
{                                {
  "id": 7,                         "id": 7,
  "name": "Asha Patel"             "firstName": "Asha",
}                                  "lastName": "Patel"
                                 }

Old app reads "name"  ->  v1 works,  v2 breaks  ->  keep both versions`,
    },
    { type: 'h', text: { en: 'Example 2: Four ways to ask for version 2', gu: 'ઉદાહરણ 2: Version 2 માંગવાની ચાર રીત' } },
    {
      type: 'p',
      text: {
        en: 'All four ask for the same thing. Pick one style and use it everywhere.',
        gu: 'ચારેય એક જ વસ્તુ માંગે છે. એક રીત પસંદ કરો અને બધે એ જ વાપરો.',
      },
    },
    {
      type: 'code',
      code: `# 1. URL path
curl https://api.example.com/v2/users/7

# 2. Query string
curl "https://api.example.com/users/7?api-version=2"

# 3. Custom header
curl -H "X-Api-Version: 2" https://api.example.com/users/7

# 4. Media type
curl -H "Accept: application/vnd.example.v2+json" https://api.example.com/users/7`,
    },
    { type: 'h', text: { en: 'Example 3: URL versions with route groups', gu: 'ઉદાહરણ 3: Route group થી URL version' } },
    {
      type: 'p',
      text: {
        en: '`MapGroup` gives each version its own prefix. Both versions read the same data.',
        gu: '`MapGroup` દરેક version ને પોતાનું prefix આપે છે. બંને version એક જ data વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var user = new User(7, "Asha", "Patel");

var v1 = app.MapGroup("/v1");
var v2 = app.MapGroup("/v2");

v1.MapGet("/users/{id:int}", (int id) =>
    id == user.Id
        ? Results.Ok(new { user.Id, Name = $"{user.FirstName} {user.LastName}" })
        : Results.NotFound());

v2.MapGet("/users/{id:int}", (int id) =>
    id == user.Id
        ? Results.Ok(user)
        : Results.NotFound());

app.Run();

record User(int Id, string FirstName, string LastName);`,
    },
    { type: 'h', text: { en: 'Example 4: Choose the version from a header', gu: 'ઉદાહરણ 4: Header પરથી version પસંદ કરો' } },
    {
      type: 'p',
      text: {
        en: 'A missing header means version 1, so clients written before versioning still work. An unknown version gets a clear error.',
        gu: 'Header ન હોય તો version 1, એટલે versioning પહેલાં લખાયેલા client પણ ચાલે. અજાણ્યા version માટે સ્પષ્ટ error મળે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/users/{id:int}", (int id, [FromHeader(Name = "X-Api-Version")] string? version) =>
    (version ?? "1") switch
    {
        "1" => Results.Ok(new { Id = id, Name = "Asha Patel" }),
        "2" => Results.Ok(new { Id = id, FirstName = "Asha", LastName = "Patel" }),
        _ => Results.Problem(
            title: "Unsupported API version",
            detail: "Use version 1 or 2.",
            statusCode: StatusCodes.Status400BadRequest)
    });

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 5: Retire an old version politely', gu: 'ઉદાહરણ 5: જૂનું version વિવેકથી બંધ કરો' } },
    {
      type: 'p',
      text: {
        en: 'Every v1 response warns the caller. `Deprecation` holds the date as `@` plus Unix seconds, `Sunset` says when v1 stops, and `Link` points to the new one.',
        gu: 'દરેક v1 response caller ને ચેતવે છે. `Deprecation` માં તારીખ `@` અને Unix seconds તરીકે હોય છે, `Sunset` કહે છે કે v1 ક્યારે બંધ થશે, અને `Link` નવું version બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var v1 = app.MapGroup("/v1");

v1.AddEndpointFilter(async (context, next) =>
{
    var headers = context.HttpContext.Response.Headers;
    headers["Deprecation"] = "@1798761600";
    headers["Sunset"] = "Wed, 30 Jun 2027 23:59:59 GMT";
    headers["Link"] = "</v2/users>; rel=\\"successor-version\\"";

    app.Logger.LogInformation("v1 called by {Client}",
        context.HttpContext.Request.Headers.UserAgent.ToString());

    return await next(context);
});

v1.MapGet("/users", () => new[] { new { Name = "Asha Patel" } });

app.MapGroup("/v2")
   .MapGet("/users", () => new[] { new { FirstName = "Asha", LastName = "Patel" } });

app.Run();`,
    },
    {
      type: 'tip',
      text: {
        en: 'Read the logs before switching v1 off. They tell you who has not moved yet.',
        gu: 'v1 બંધ કરતાં પહેલાં logs વાંચો. કોણ હજી ગયું નથી તે તેમાંથી ખબર પડે છે.',
      },
    },
  ],
  questions: [],
};

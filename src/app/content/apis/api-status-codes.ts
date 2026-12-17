import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-status-codes',
  title: { en: 'Status Codes', gu: 'Status Codes' },
  summary: { en: 'A three-digit number in every response that says how the request went.', gu: 'દરેક response માં ત્રણ આંકડાનો number, જે કહે છે request નું શું થયું.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **status code** is the number on the first line of a response, such as `200` or `404`. The first digit gives the family.',
        gu: '**Status code** એ response ની પહેલી line નો number છે, જેમ કે `200` કે `404`. પહેલો આંકડો તેનો વર્ગ કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The client program must decide what to do next without reading human text: show data, ask the user to log in, fix the input, or try again later.',
        gu: 'Client program એ માણસ માટેનું લખાણ વાંચ્યા વગર આગળ શું કરવું તે નક્કી કરવાનું છે: data બતાવવો, login કરાવવું, input સુધારવું, કે પછી ફરી પ્રયત્ન કરવો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A courier status does the same job: "delivered", "moved to a new address", "address wrong" or "our truck broke down". The last two differ in who must fix the problem. That is exactly the difference between 4xx and 5xx.',
        gu: 'Courier નું status પણ આ જ કામ કરે છે: "પહોંચી ગયું", "નવા સરનામે ખસેડ્યું", "સરનામું ખોટું" કે "અમારી ગાડી બગડી". છેલ્લા બેમાં ફરક એ છે કે ભૂલ કોણે સુધારવી. 4xx અને 5xx નો ફરક બરાબર આ જ છે.',
      },
    },
    { type: 'h', text: { en: 'The families and common codes', gu: 'વર્ગો અને સામાન્ય codes' } },
    {
      type: 'table',
      head: [
        { en: 'Code', gu: 'Code' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '200 OK', gu: '200 OK' }, { en: 'Success, with data.', gu: 'સફળ, data સાથે.' }],
        [{ en: '201 Created', gu: '201 Created' }, { en: 'A new resource was made.', gu: 'નવું resource બન્યું.' }],
        [{ en: '204 No Content', gu: '204 No Content' }, { en: 'Success, nothing to send back.', gu: 'સફળ, પાછું મોકલવા કંઈ નથી.' }],
        [{ en: '301 / 302 / 304', gu: '301 / 302 / 304' }, { en: 'Moved for good, moved for now, not modified.', gu: 'કાયમ ખસેડ્યું, હમણાં પૂરતું ખસેડ્યું, બદલાયું નથી.' }],
        [{ en: '400 Bad Request', gu: '400 Bad Request' }, { en: 'The request is wrong.', gu: 'Request ખોટી છે.' }],
        [{ en: '401 / 403', gu: '401 / 403' }, { en: 'Who are you? / You are known but not allowed.', gu: 'તમે કોણ? / ઓળખ છે પણ છૂટ નથી.' }],
        [{ en: '404 / 409', gu: '404 / 409' }, { en: 'Not found / conflicts with current data.', gu: 'મળ્યું નહીં / હાલના data સાથે ટકરાવ.' }],
        [{ en: '429 Too Many Requests', gu: '429 Too Many Requests' }, { en: 'Slow down.', gu: 'ધીમા પડો.' }],
        [{ en: '500 / 503', gu: '500 / 503' }, { en: 'Server crashed / server not available right now.', gu: 'Server માં ભૂલ / server હાલ ઉપલબ્ધ નથી.' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: '**2xx** success.', gu: '**2xx** સફળતા.' },
        { en: '**3xx** look somewhere else, or use your saved copy.', gu: '**3xx** બીજે જુઓ, કે તમારી સાચવેલી નકલ વાપરો.' },
        { en: '**4xx** the client must change something.', gu: '**4xx** client એ કંઈક બદલવું પડશે.' },
        { en: '**5xx** the server failed.', gu: '**5xx** server નિષ્ફળ ગયું.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Returning `200` with `"success": false` in the body. Monitoring tools think all is well.', gu: 'Body માં `"success": false` સાથે `200` આપવું. Monitoring tools ને બધું બરાબર લાગે છે.' },
        { en: 'Using `500` for bad input. That is a `400`.', gu: 'ખોટા input માટે `500` વાપરવું. તે `400` છે.' },
        { en: 'Sending stack traces or SQL errors in the response. Log them on the server instead.', gu: 'Response માં stack trace કે SQL error મોકલવા. તેને server પર log કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Found and not found', gu: 'ઉદાહરણ 1: મળ્યું અને ન મળ્યું' } },
    {
      type: 'p',
      text: {
        en: 'Sample responses for the same URL pattern with two different ids.',
        gu: 'એક જ URL ના ઢાંચા માટે બે અલગ id ના નમૂના responses.',
      },
    },
    {
      type: 'code',
      code: `HTTP/1.1 200 OK
Content-Type: application/json

{ "id": 5, "title": "Clean Code" }

HTTP/1.1 404 Not Found
Content-Length: 0`,
    },
    { type: 'h', text: { en: 'Example 2: Print only the code with curl', gu: 'ઉદાહરણ 2: curl થી ફક્ત code print કરો' } },
    {
      type: 'p',
      text: {
        en: '`-s` hides progress, `-o /dev/null` throws the body away and `-w` prints what you ask for. On Windows `cmd` use `NUL` instead of `/dev/null`.',
        gu: '`-s` progress છુપાવે છે, `-o /dev/null` body ફેંકી દે છે અને `-w` તમે માંગો તે print કરે છે. Windows `cmd` માં `/dev/null` ને બદલે `NUL` વાપરો.',
      },
    },
    {
      type: 'code',
      code: `curl -s -o /dev/null -w "%{http_code}\\n" http://localhost:5000/books/5
curl -i http://localhost:5000/books/999`,
    },
    { type: 'h', text: { en: 'Example 3: Choose the code in your API', gu: 'ઉદાહરણ 3: તમારા API માં code પસંદ કરો' } },
    {
      type: 'p',
      text: {
        en: 'Each `Results` helper sets the status code for you.',
        gu: 'દરેક `Results` helper તમારા માટે status code મૂકે છે.',
      },
    },
    {
      type: 'code',
      code: `var app = WebApplication.CreateBuilder(args).Build();
var titles = new List<string> { "Clean Code" };

app.MapGet("/books/{id:int}", (int id) =>
    id >= 1 && id <= titles.Count ? Results.Ok(titles[id - 1]) : Results.NotFound());

app.MapPost("/books", (NewBook book) =>
{
    if (string.IsNullOrWhiteSpace(book.Title))
        return Results.BadRequest("Title is required");

    if (titles.Contains(book.Title))
        return Results.Conflict("Title already exists");

    titles.Add(book.Title);
    return Results.Created($"/books/{titles.Count}", book);
});

app.Run();

record NewBook(string Title);`,
    },
    { type: 'h', text: { en: 'Example 4: A helpful error body', gu: 'ઉદાહરણ 4: ઉપયોગી error body' } },
    {
      type: 'p',
      text: {
        en: '**Problem Details** is a standard shape for errors. The code gives the family and the body says what to fix.',
        gu: '**Problem Details** એ error માટેનો standard આકાર છે. Code વર્ગ કહે છે અને body કહે છે શું સુધારવું.',
      },
    },
    {
      type: 'code',
      code: `app.MapPost("/signup", (string? email) =>
    string.IsNullOrWhiteSpace(email)
        ? Results.ValidationProblem(new Dictionary<string, string[]>
        {
            ["email"] = ["Email is required."]
        })
        : Results.Ok());`,
    },
    {
      type: 'p',
      text: {
        en: 'Add that endpoint before `app.Run()`. The response looks like this sample:',
        gu: 'આ endpoint `app.Run()` પહેલાં ઉમેરો. Response આ નમૂના જેવો દેખાય છે:',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'Status `400` with content type `application/problem+json`.', gu: 'Status `400` અને content type `application/problem+json`.' },
        { en: 'Fields such as `title`, `status` and `errors`.', gu: '`title`, `status` અને `errors` જેવાં fields.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: A client that reacts to codes', gu: 'ઉદાહરણ 5: Code પ્રમાણે વર્તતો client' } },
    {
      type: 'p',
      text: {
        en: 'No network here: we pass codes in directly to see the decision logic.',
        gu: 'અહીં network નથી: નિર્ણયનું logic જોવા codes સીધા આપીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;

int[] codes = { 200, 401, 404, 429, 503 };

foreach (var number in codes)
{
    var status = (HttpStatusCode)number;

    string action = status switch
    {
        HttpStatusCode.OK => "show the data",
        HttpStatusCode.Unauthorized => "ask the user to log in",
        HttpStatusCode.TooManyRequests => "wait, then retry",
        _ when number >= 500 => "retry later",
        _ => "fix the request"
    };

    Console.WriteLine($"{number} {status}: {action}");
}`,
      output: `200 OK: show the data
401 Unauthorized: ask the user to log in
404 NotFound: fix the request
429 TooManyRequests: wait, then retry
503 ServiceUnavailable: retry later`,
    },
    {
      type: 'tip',
      text: {
        en: 'Ask "who must fix this?" If the caller, use 4xx. If you, use 5xx.',
        gu: 'પૂછો "આ કોણે સુધારવું પડશે?" Call કરનારે, તો 4xx. તમારે, તો 5xx.',
      },
    },
  ],
  questions: [],
};

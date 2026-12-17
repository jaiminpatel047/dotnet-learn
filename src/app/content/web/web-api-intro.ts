import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'web-api-intro',
  title: { en: 'What is a Web API?', gu: 'Web API શું છે?' },
  summary: {
    en: 'Learn how apps talk to a server and build your first API.',
    gu: 'App server સાથે કેવી રીતે વાત કરે તે શીખો અને પહેલી API બનાવો.',
  },
  difficulty: 'Easy',
  minutes: 20,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'A **Web API** is a program on a server that other apps can ask for data. **ASP.NET Core** is the part of .NET used to build it.',
        gu: '**Web API** એ server પર ચાલતો program છે, જેની પાસે બીજી app data માંગી શકે. તેને બનાવવા માટે .NET નો **ASP.NET Core** ભાગ વપરાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'A school may have a website, a mobile app and a computer in the office. All three need the same student data. We do not give each of them the database. We write the rules **once** in an API, and all of them ask the API.',
        gu: 'એક શાળા પાસે website, mobile app અને office નું computer હોઈ શકે. ત્રણેયને એ જ વિદ્યાર્થીઓનો data જોઈએ. આપણે દરેકને database સોંપતા નથી. નિયમ API માં **એક જ વાર** લખીએ અને બધા API પાસે માંગે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'The database stays **hidden and safe** behind the API.', gu: 'Database API ની પાછળ **છુપાયેલો અને સલામત** રહે છે.' },
        { en: 'One rule change in the API changes it for every app.', gu: 'API માં એક નિયમ બદલો એટલે બધી app માટે બદલાઈ જાય.' },
        { en: 'The apps can be written in any language, because they all speak **HTTP**.', gu: 'App કોઈ પણ ભાષામાં લખી શકાય, કારણ કે બધી **HTTP** બોલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a restaurant. You (the **client**) give an order to the **waiter** (the API). The waiter takes it to the **kitchen** (the server and database) and brings the food back. You never enter the kitchen.',
        gu: 'Restaurant નું ઉદાહરણ લો. તમે (**client**) **waiter** (API) ને order આપો છો. Waiter તે **રસોડા** (server અને database) માં લઈ જાય છે અને જમવાનું લાવી આપે છે. તમારે રસોડામાં જવું પડતું નથી.',
      },
    },
    { type: 'h', text: { en: 'How one call works, step by step', gu: 'એક call કેવી રીતે થાય, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: 'The client sends a **request**: a method (like `GET`), a URL (like `/students/5`), some headers and sometimes a body.', gu: 'Client **request** મોકલે છે: method (જેમ કે `GET`), URL (જેમ કે `/students/5`), થોડા headers અને ક્યારેક body.' },
        { en: 'The server looks for the **endpoint** that matches the method and the URL.', gu: 'Server એ method અને URL સાથે મેળ ખાતો **endpoint** શોધે છે.' },
        { en: 'The code of that endpoint runs. It may read or save data.', gu: 'તે endpoint નો કોડ ચાલે છે. તે data વાંચે અથવા save કરે.' },
        { en: 'The server sends a **response**: a status code, headers and usually a JSON body.', gu: 'Server **response** મોકલે છે: status code, headers અને મોટે ભાગે JSON body.' },
      ],
    },
    { type: 'h', text: { en: 'HTTP methods', gu: 'HTTP methods' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'Method' },
        { en: 'Work', gu: 'કામ' },
      ],
      rows: [
        [{ en: 'GET', gu: 'GET' }, { en: 'Read data', gu: 'Data વાંચવો' }],
        [{ en: 'POST', gu: 'POST' }, { en: 'Create new data', gu: 'નવો data બનાવવો' }],
        [{ en: 'PUT', gu: 'PUT' }, { en: 'Replace existing data', gu: 'હાલનો data આખો બદલવો' }],
        [{ en: 'PATCH', gu: 'PATCH' }, { en: 'Change a part of the data', gu: 'Data નો થોડો ભાગ બદલવો' }],
        [{ en: 'DELETE', gu: 'DELETE' }, { en: 'Remove data', gu: 'Data કાઢી નાખવો' }],
      ],
    },
    { type: 'h', text: { en: 'Status codes', gu: 'Status codes' } },
    {
      type: 'list',
      items: [
        { en: '`200 OK` and `201 Created`: the work was done.', gu: '`200 OK` અને `201 Created`: કામ થઈ ગયું.' },
        { en: '`204 No Content`: done, and there is nothing to send back.', gu: '`204 No Content`: કામ થઈ ગયું અને પાછું મોકલવા જેવું કંઈ નથી.' },
        { en: '`400 Bad Request`: you sent wrong data.', gu: '`400 Bad Request`: તમે ખોટો data મોકલ્યો.' },
        { en: '`401` means not logged in. `403` means logged in but not allowed.', gu: '`401` એટલે login નથી. `403` એટલે login છે પણ પરવાનગી નથી.' },
        { en: '`404 Not Found`: the thing does not exist.', gu: '`404 Not Found`: માંગેલી વસ્તુ છે જ નહીં.' },
        { en: '`500`: something broke on the server.', gu: '`500`: server પર કંઈક બગડ્યું.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવી' } },
    {
      type: 'p',
      text: {
        en: 'Build a Web API when a **mobile app**, a **frontend** like Angular or React, or **another system** needs your data. If you only need a small tool that one person runs on one computer, a console app is enough.',
        gu: 'જ્યારે **mobile app**, Angular કે React જેવું **frontend** અથવા **બીજી કોઈ system** ને તમારો data જોઈએ ત્યારે Web API બનાવો. એક જ વ્યક્તિ એક computer પર ચલાવે એવા નાના tool માટે console app પૂરતી છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `GET` to change data. A `GET` should only read, because browsers and tools may repeat it.', gu: 'Data બદલવા `GET` વાપરવું. `GET` થી ફક્ત વાંચવું જોઈએ, કારણ કે browser અને tools તેને ફરી ચલાવી શકે.' },
        { en: 'Sending `200 OK` with an error message inside. Use the correct status code.', gu: 'અંદર error message હોય છતાં `200 OK` મોકલવું. સાચો status code વાપરો.' },
        { en: 'Putting verbs in URLs, like `/getStudents`. Write `GET /students`.', gu: 'URL માં ક્રિયાપદ લખવું, જેમ કે `/getStudents`. `GET /students` લખો.' },
        { en: 'Sending secret fields like a password hash in the response.', gu: 'Response માં password hash જેવા ગુપ્ત fields મોકલવા.' },
      ],
    },
    { type: 'h', text: { en: 'Create and run a project', gu: 'Project બનાવો અને ચલાવો' } },
    {
      type: 'code',
      code: `dotnet new webapi -n SchoolApi
cd SchoolApi
dotnet run`,
    },
    {
      type: 'p',
      text: {
        en: 'The examples below use the **Minimal API** style. Each one is a full program. Save it as `app.cs` and run `dotnet run app.cs`. The two lines that start with `#:` are only for running a single file. In a project, leave them out and paste the rest into `Program.cs`. The output shows a request and then the answer of the server. Use the address that `dotnet run` prints, for example in a browser.',
        gu: 'નીચેનાં ઉદાહરણો **Minimal API** રીતનાં છે. દરેક પૂરો program છે. તેને `app.cs` નામે save કરો અને `dotnet run app.cs` ચલાવો. `#:` થી શરૂ થતી બે line ફક્ત એક file ચલાવવા માટે છે. Project માં તે છોડીને બાકીનું `Program.cs` માં મૂકો. Output માં પહેલાં request અને પછી server નો જવાબ બતાવ્યો છે. `dotnet run` જે સરનામું બતાવે તે વાપરો, જેમ કે browser માં.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Your first endpoint', gu: 'ઉદાહરણ 1: તમારો પહેલો endpoint' } },
    {
      type: 'p',
      text: {
        en: 'The smallest API. One URL returns one line of text.',
        gu: 'સૌથી નાની API. એક URL એક line નું લખાણ પાછું આપે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/", () => "Hello from my API");

app.Run();`,
      output: `GET /
200 OK
Hello from my API`,
    },
    {
      type: 'list',
      items: [
        { en: '`CreateBuilder` prepares the app. `Build` creates it. `Run` starts listening.', gu: '`CreateBuilder` app ની તૈયારી કરે. `Build` તેને બનાવે. `Run` request સાંભળવાનું શરૂ કરે.' },
        { en: '`MapGet` says: for a `GET` on this URL, run this code.', gu: '`MapGet` કહે છે: આ URL પર `GET` આવે તો આ કોડ ચલાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 2: A value inside the URL', gu: 'ઉદાહરણ 2: URL ની અંદરની value' } },
    {
      type: 'p',
      text: {
        en: '`{name}` is a blank space in the URL. Whatever is written there reaches your code, and the answer comes back as JSON.',
        gu: '`{name}` એ URL માં ખાલી જગ્યા છે. ત્યાં જે લખાય તે તમારા કોડ સુધી પહોંચે છે અને જવાબ JSON રૂપે પાછો આવે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/hello/{name}", (string name) => new { message = $"Hello {name}" });

app.Run();`,
      output: `GET /hello/Asha
200 OK
{"message":"Hello Asha"}`,
    },
    {
      type: 'tip',
      text: {
        en: 'APIs usually send data as **JSON**. ASP.NET Core converts your C# object to JSON by itself.',
        gu: 'API સામાન્ય રીતે **JSON** રૂપે data મોકલે છે. ASP.NET Core તમારા C# object ને જાતે JSON માં ફેરવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Values after the question mark', gu: 'ઉદાહરણ 3: પ્રશ્નચિહ્ન પછીની values' } },
    {
      type: 'p',
      text: {
        en: 'The part after `?` is the **query string**. It is good for options such as search words or page numbers.',
        gu: '`?` પછીનો ભાગ **query string** કહેવાય છે. શોધવાના શબ્દ કે page number જેવા વિકલ્પ માટે તે સારો છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/add", (int a, int b) => new { a, b, sum = a + b });

app.Run();`,
      output: `GET /add?a=5&b=7
200 OK
{"a":5,"b":7,"sum":12}

GET /add?a=five&b=7
400 Bad Request`,
    },
    {
      type: 'p',
      text: {
        en: 'ASP.NET Core turns the text `5` into an `int`. When the text is not a number, it answers `400` and your code does not run.',
        gu: 'ASP.NET Core `5` લખાણને `int` માં ફેરવે છે. લખાણ સંખ્યા ન હોય તો તે `400` આપે છે અને તમારો કોડ ચાલતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: The right status code', gu: 'ઉદાહરણ 4: સાચો status code' } },
    {
      type: 'p',
      text: {
        en: 'A student may exist or may not exist. The API answers `200` with data or `404` when there is nothing.',
        gu: 'વિદ્યાર્થી હોય પણ ખરો અને ન પણ હોય. API data સાથે `200` આપે અથવા કંઈ ન મળે તો `404` આપે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var students = new Dictionary<int, string> { [1] = "Asha", [2] = "Ravi" };

app.MapGet("/students/{id:int}", (int id) =>
{
    if (students.TryGetValue(id, out var name))
    {
        return Results.Ok(new { id, name });
    }

    return Results.NotFound(new { message = $"No student {id}" });
});

app.Run();`,
      output: `GET /students/2
200 OK
{"id":2,"name":"Ravi"}

GET /students/9
404 Not Found
{"message":"No student 9"}`,
    },
    {
      type: 'p',
      text: {
        en: '`Results.Ok` and `Results.NotFound` set the status code and the body together.',
        gu: '`Results.Ok` અને `Results.NotFound` status code અને body બંને સાથે ગોઠવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A small to-do API', gu: 'ઉદાહરણ 5: નાની to-do API' } },
    {
      type: 'p',
      text: {
        en: 'A realistic API with the four main jobs: read, create, replace and delete. The data stays in memory, so it is lost when the app stops.',
        gu: 'ચાર મુખ્ય કામ વાળી વાસ્તવિક API: વાંચવું, બનાવવું, બદલવું અને કાઢવું. Data memory માં રહે છે, એટલે app બંધ થાય ત્યારે જતો રહે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var todos = new List<Todo> { new(1, "Read a book", false) };

app.MapGet("/todos", () => todos);

app.MapPost("/todos", (NewTodo input) =>
{
    var todo = new Todo(todos.Count + 1, input.Title, false);
    todos.Add(todo);
    return Results.Created($"/todos/{todo.Id}", todo);
});

app.MapPut("/todos/{id:int}", (int id, Todo input) =>
{
    var index = todos.FindIndex(t => t.Id == id);

    if (index < 0)
    {
        return Results.NotFound();
    }

    todos[index] = input with { Id = id };
    return Results.NoContent();
});

app.MapDelete("/todos/{id:int}", (int id) =>
    todos.RemoveAll(t => t.Id == id) > 0 ? Results.NoContent() : Results.NotFound());

app.Run();

record Todo(int Id, string Title, bool Done);
record NewTodo(string Title);`,
      output: `POST /todos {"title":"Water the plants"}
201 Created
{"id":2,"title":"Water the plants","done":false}

PUT /todos/1 {"title":"Read a book","done":true}
204 No Content

DELETE /todos/2
204 No Content

DELETE /todos/2
404 Not Found

GET /todos
200 OK
[{"id":1,"title":"Read a book","done":true}]`,
    },
    {
      type: 'list',
      items: [
        { en: '`NewTodo` has no `Id`, because the server chooses the id and not the client.', gu: '`NewTodo` માં `Id` નથી, કારણ કે id client નહીં પણ server નક્કી કરે છે.' },
        { en: 'To try `POST`, `PUT` and `DELETE`, use a tool such as Postman or a `.http` file. The address bar of a browser only sends `GET`.', gu: '`POST`, `PUT` અને `DELETE` અજમાવવા Postman જેવું tool અથવા `.http` file વાપરો. Browser નું address bar ફક્ત `GET` મોકલે છે.' },
        { en: 'This simple list is not safe for many requests at the same moment, and ids can repeat after a delete. A real app uses a database.', gu: 'આ સાદી list એક સાથે ઘણી request માટે સલામત નથી અને delete પછી id ફરી આવી શકે. ખરી app database વાપરે છે.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'What is the difference between PUT and PATCH?', gu: 'PUT અને PATCH માં શું ફરક છે?' },
      a: {
        en: 'PUT replaces the whole resource. PATCH changes only the fields that are sent.',
        gu: 'PUT આખો resource બદલી નાખે છે. PATCH ફક્ત મોકલેલા fields બદલે છે.',
      },
    },
    {
      q: { en: 'What does REST mean in simple words?', gu: 'સાદા શબ્દોમાં REST એટલે શું?' },
      a: {
        en: 'A style of API design where each thing has its own URL, HTTP methods say what to do, and every request carries all the information it needs.',
        gu: 'API design ની એવી રીત જેમાં દરેક વસ્તુનું પોતાનું URL હોય, HTTP method કહે કે શું કરવું, અને દરેક request માં જરૂરી બધી માહિતી સાથે હોય.',
      },
    },
  ],
};

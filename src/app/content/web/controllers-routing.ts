import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'controllers-routing',
  title: { en: 'Controllers and routing', gu: 'Controllers અને routing' },
  summary: {
    en: 'Group your endpoints and send each URL to the right method.',
    gu: 'Endpoints ને જૂથમાં ગોઠવો અને દરેક URL ને સાચી method સુધી પહોંચાડો.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'A **controller** is a class that holds related API methods. These methods are called **actions**. **Routing** decides which action runs for which URL.',
        gu: '**Controller** એ એવી class છે જેમાં એકબીજા સાથે જોડાયેલી API methods રહે છે. આ methods ને **actions** કહે છે. **Routing** નક્કી કરે છે કે કયા URL માટે કઈ action ચાલશે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need controllers?', gu: 'Controllers ની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'A real API has many endpoints. If all of them sit in `Program.cs`, the file becomes very long and hard to read. With controllers, student work goes in `StudentsController`, fee work in `FeesController`, and so on.',
        gu: 'ખરી API માં ઘણા endpoint હોય છે. બધા `Program.cs` માં હોય તો file બહુ લાંબી અને વાંચવામાં અઘરી બને. Controllers થી વિદ્યાર્થીનું કામ `StudentsController` માં, fee નું કામ `FeesController` માં, એમ ગોઠવાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a hospital reception. You say what you need, and the receptionist sends you to the correct room. Routing is that receptionist. Each department is a controller, and each doctor in it is an action.',
        gu: 'Hospital ના reception નો વિચાર કરો. તમે જરૂર કહો એટલે receptionist તમને સાચા રૂમમાં મોકલે. Routing એ આ receptionist છે. દરેક વિભાગ controller છે અને તેમાંનો દરેક doctor એક action છે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'કેવી રીતે કામ કરે, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: '`AddControllers` registers what controllers need.', gu: '`AddControllers` controllers ને જોઈતી બધી વસ્તુ register કરે છે.' },
        { en: '`MapControllers` reads the route attributes of every controller.', gu: '`MapControllers` દરેક controller ના route attributes વાંચે છે.' },
        { en: 'A request arrives. The method and the URL are matched with one action.', gu: 'Request આવે છે. Method અને URL એક action સાથે match થાય છે.' },
        { en: 'A new controller object is created, the parameters are filled from the request, and the action runs.', gu: 'નવો controller object બને છે, parameters request માંથી ભરાય છે અને action ચાલે છે.' },
        { en: 'The result of the action becomes the response.', gu: 'Action નો result response બને છે.' },
      ],
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();

var app = builder.Build();
app.MapControllers();
app.Run();`,
    },
    {
      type: 'list',
      items: [
        { en: '`[Route("api/[controller]")]` gives the start of the URL. `[controller]` becomes the class name without the word Controller, so `StudentsController` becomes `api/students`.', gu: '`[Route("api/[controller]")]` URL ની શરૂઆત આપે છે. `[controller]` ની જગ્યાએ Controller શબ્દ વગરનું class નામ આવે, એટલે `StudentsController` માંથી `api/students` બને.' },
        { en: '`[HttpGet]`, `[HttpPost]`, `[HttpPut]` and `[HttpDelete]` choose the method.', gu: '`[HttpGet]`, `[HttpPost]`, `[HttpPut]` અને `[HttpDelete]` method નક્કી કરે છે.' },
        { en: '`{id:int}` is a **route constraint**. It matches only numbers.', gu: '`{id:int}` એ **route constraint** છે. તે ફક્ત સંખ્યા સાથે જ match થાય છે.' },
        { en: '`ControllerBase` gives helpers like `Ok()`, `NotFound()` and `BadRequest()`.', gu: '`ControllerBase` માંથી `Ok()`, `NotFound()` અને `BadRequest()` જેવી helper methods મળે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Where does the data come from?', gu: 'Data ક્યાંથી આવે છે?' } },
    {
      type: 'table',
      head: [
        { en: 'Attribute', gu: 'Attribute' },
        { en: 'Reads from', gu: 'ક્યાંથી વાંચે' },
      ],
      rows: [
        [{ en: '[FromRoute]', gu: '[FromRoute]' }, { en: 'The URL path: `/students/5`', gu: 'URL ના path માંથી: `/students/5`' }],
        [{ en: '[FromQuery]', gu: '[FromQuery]' }, { en: 'After the question mark: `?page=2`', gu: 'પ્રશ્નચિહ્ન પછીથી: `?page=2`' }],
        [{ en: '[FromBody]', gu: '[FromBody]' }, { en: 'The JSON sent with the request', gu: 'Request સાથે મોકલેલા JSON માંથી' }],
        [{ en: '[FromHeader]', gu: '[FromHeader]' }, { en: 'The request headers', gu: 'Request ના headers માંથી' }],
      ],
    },
    { type: 'h', text: { en: 'Controllers or Minimal APIs?', gu: 'Controllers કે Minimal APIs?' } },
    {
      type: 'p',
      text: {
        en: 'Use **controllers** for a big API with many related endpoints, or when your team already uses them. Use **Minimal APIs** for a small service with a few endpoints. Both are fully supported, and one app can use both.',
        gu: 'ઘણા જોડાયેલા endpoint વાળી મોટી API હોય, અથવા team પહેલેથી વાપરતી હોય, તો **controllers** વાપરો. થોડા endpoint વાળી નાની service માટે **Minimal APIs** વાપરો. બંનેને પૂરો support છે અને એક app માં બંને વાપરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `MapControllers`. Then every controller URL gives `404`.', gu: '`MapControllers` ભૂલી જવું. પછી દરેક controller URL `404` આપે.' },
        { en: 'Two actions with the same method and route. ASP.NET Core cannot choose and the request fails.', gu: 'બે action નું method અને route સરખું હોવું. ASP.NET Core પસંદ કરી શકતું નથી અને request fail થાય.' },
        { en: 'Keeping data in a normal field of the controller. A new controller is made for each request, so the field is empty again.', gu: 'Data controller ના સાદા field માં રાખવો. દરેક request માટે નવો controller બને છે, એટલે field ફરી ખાલી થાય.' },
        { en: 'Writing all business rules inside actions. Move them to a service class.', gu: 'બધા business rules action ની અંદર લખવા. તેમને service class માં ખસેડો.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Each example below is a full program. Save it as `app.cs` and run `dotnet run app.cs`. The lines starting with `#:` are only for a single file. In a project, each controller usually has its own file in a `Controllers` folder.',
        gu: 'નીચેનું દરેક ઉદાહરણ પૂરો program છે. `app.cs` નામે save કરી `dotnet run app.cs` ચલાવો. `#:` વાળી line ફક્ત એક file માટે છે. Project માં સામાન્ય રીતે દરેક controller `Controllers` folder માં પોતાની file માં હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: One controller, one action', gu: 'ઉદાહરણ 1: એક controller, એક action' } },
    {
      type: 'p',
      text: {
        en: 'The smallest controller. `GET /api/hello` returns a greeting.',
        gu: 'સૌથી નાનો controller. `GET /api/hello` એક અભિવાદન પાછું આપે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();

var app = builder.Build();
app.MapControllers();
app.Run();

[ApiController]
[Route("api/[controller]")]
public class HelloController : ControllerBase
{
    [HttpGet]
    public string Get()
    {
        return "Hello from a controller";
    }
}`,
      output: `GET /api/hello
200 OK
Hello from a controller`,
    },
    {
      type: 'p',
      text: {
        en: 'The class name `HelloController` gave the URL `api/hello`. URLs are not case sensitive.',
        gu: 'Class નામ `HelloController` પરથી URL `api/hello` બન્યું. URL માં નાના મોટા અક્ષરનો ફરક પડતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Route values and constraints', gu: 'ઉદાહરણ 2: Route values અને constraints' } },
    {
      type: 'p',
      text: {
        en: 'The number in the URL becomes the `id` parameter. A word does not match `{id:int}` at all.',
        gu: 'URL માંની સંખ્યા `id` parameter બને છે. શબ્દ `{id:int}` સાથે match જ થતો નથી.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();

var app = builder.Build();
app.MapControllers();
app.Run();

[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private static readonly List<string> Students = ["Asha", "Ravi"];

    [HttpGet]
    public ActionResult<List<string>> GetAll()
    {
        return Ok(Students);
    }

    [HttpGet("{id:int}")]
    public ActionResult<string> GetById(int id)
    {
        if (id < 0 || id >= Students.Count)
        {
            return NotFound(\$"No student {id}");
        }

        return Ok(Students[id]);
    }
}`,
      output: `GET /api/students
200 OK
["Asha","Ravi"]

GET /api/students/1
200 OK
Ravi

GET /api/students/9
404 Not Found
No student 9

GET /api/students/abc
404 Not Found`,
    },
    {
      type: 'p',
      text: {
        en: '`ActionResult<T>` means the action returns either the data of type `T` or a status result like `NotFound`.',
        gu: '`ActionResult<T>` એટલે action `T` type નો data અથવા `NotFound` જેવો status result પાછો આપી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Search with a query string', gu: 'ઉદાહરણ 3: Query string વડે search' } },
    {
      type: 'p',
      text: {
        en: 'An extra route `search` reads the text and the limit from after the question mark.',
        gu: 'વધારાનો route `search` પ્રશ્નચિહ્ન પછીથી લખાણ અને limit વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();

var app = builder.Build();
app.MapControllers();
app.Run();

[ApiController]
[Route("api/books")]
public class BooksController : ControllerBase
{
    private static readonly string[] Books =
        ["C# Basics", "C# in Depth", "Cooking at Home", "Learning SQL"];

    [HttpGet("search")]
    public ActionResult<IEnumerable<string>> Search([FromQuery] string text, [FromQuery] int take = 10)
    {
        var found = Books
            .Where(b => b.Contains(text, StringComparison.OrdinalIgnoreCase))
            .Take(take);

        return Ok(found);
    }
}`,
      output: `GET /api/books/search?text=c%23
200 OK
["C# Basics","C# in Depth"]

GET /api/books/search?text=ing&take=1
200 OK
["Cooking at Home"]`,
    },
    {
      type: 'list',
      items: [
        { en: 'Here the route is written as fixed text, `api/books`.', gu: 'અહીં route સીધા લખાણ તરીકે `api/books` લખ્યો છે.' },
        { en: '`take` has a default value, so the client may leave it out.', gu: '`take` ની default value છે, એટલે client તે છોડી શકે.' },
        { en: '`#` has a special meaning in a URL, so it is sent as `%23`.', gu: 'URL માં `#` નો ખાસ અર્થ છે, એટલે તે `%23` તરીકે મોકલાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Create with POST', gu: 'ઉદાહરણ 4: POST વડે નવું બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'The client sends JSON in the body. The API saves it and answers `201 Created`.',
        gu: 'Client body માં JSON મોકલે છે. API તેને save કરે છે અને `201 Created` આપે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();

var app = builder.Build();
app.MapControllers();
app.Run();

[ApiController]
[Route("api/[controller]")]
public class StudentsController : ControllerBase
{
    private static readonly List<string> Students = ["Asha", "Ravi"];

    [HttpGet("{id:int}")]
    public ActionResult<string> GetById(int id)
    {
        if (id < 0 || id >= Students.Count)
        {
            return NotFound();
        }

        return Ok(Students[id]);
    }

    [HttpPost]
    public IActionResult Create([FromBody] string name)
    {
        Students.Add(name);
        return CreatedAtAction(nameof(GetById), new { id = Students.Count - 1 }, name);
    }
}`,
      output: `POST /api/students "Meena"
201 Created
Meena

GET /api/students/2
200 OK
Meena`,
    },
    {
      type: 'p',
      text: {
        en: '`CreatedAtAction` also adds a `Location` header. It tells the client the URL of the new item, here the one for id 2.',
        gu: '`CreatedAtAction` `Location` header પણ ઉમેરે છે. તે client ને નવી વસ્તુનું URL કહે છે, અહીં id 2 વાળું.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A product API with a service', gu: 'ઉદાહરણ 5: Service વાળી product API' } },
    {
      type: 'p',
      text: {
        en: 'A realistic shape: the controller only handles HTTP, and a `ProductStore` class holds the data. The delete action also reads a header.',
        gu: 'વાસ્તવિક ગોઠવણી: controller ફક્ત HTTP સંભાળે છે અને data `ProductStore` class માં રહે છે. Delete action એક header પણ વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddSingleton<ProductStore>();

var app = builder.Build();
app.MapControllers();
app.Run();

public record Product(int Id, string Name, decimal Price);

public class ProductStore
{
    public List<Product> Items { get; } = [new(1, "Pen", 10), new(2, "Notebook", 40)];
}

[ApiController]
[Route("api/[controller]")]
public class ProductsController(ProductStore store) : ControllerBase
{
    [HttpGet]
    public ActionResult<List<Product>> GetAll()
    {
        return store.Items;
    }

    [HttpPut("{id:int}")]
    public IActionResult Update(int id, Product product)
    {
        var index = store.Items.FindIndex(p => p.Id == id);

        if (index < 0)
        {
            return NotFound();
        }

        store.Items[index] = product with { Id = id };
        return NoContent();
    }

    [HttpDelete("{id:int}")]
    public IActionResult Delete(int id, [FromHeader(Name = "X-Confirm")] string? confirm)
    {
        if (confirm != "yes")
        {
            return BadRequest("Send the header X-Confirm: yes");
        }

        return store.Items.RemoveAll(p => p.Id == id) > 0 ? NoContent() : NotFound();
    }
}`,
      output: `PUT /api/products/1 {"name":"Blue pen","price":12}
204 No Content

DELETE /api/products/2
400 Bad Request
Send the header X-Confirm: yes

DELETE /api/products/2
X-Confirm: yes
204 No Content

GET /api/products
200 OK
[{"id":1,"name":"Blue pen","price":12}]`,
    },
    {
      type: 'list',
      items: [
        { en: '`ProductStore` arrives through the constructor. This is **Dependency Injection**, the topic of the next lesson.', gu: '`ProductStore` constructor મારફતે આવે છે. આ **Dependency Injection** છે, જે પછીના પાઠનો વિષય છે.' },
        { en: '`id` comes from the route and `product` from the body. `[ApiController]` works this out by itself.', gu: '`id` route માંથી અને `product` body માંથી આવે છે. `[ApiController]` આ જાતે સમજી લે છે.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'What does the `[ApiController]` attribute do?', gu: '`[ApiController]` attribute શું કરે છે?' },
      a: {
        en: 'It returns 400 automatically when validation fails, guesses where parameters come from, and requires attribute routing.',
        gu: 'Validation fail થાય તો આપમેળે 400 આપે, parameter ક્યાંથી આવશે તે જાતે સમજે અને attribute routing ફરજિયાત બનાવે.',
      },
    },
    {
      q: { en: 'Difference between `Controller` and `ControllerBase`?', gu: '`Controller` અને `ControllerBase` માં ફરક?' },
      a: {
        en: '`ControllerBase` is for APIs. `Controller` adds support for HTML views on top of it.',
        gu: '`ControllerBase` API માટે છે. `Controller` તેમાં HTML view નો support ઉમેરે છે.',
      },
    },
  ],
};

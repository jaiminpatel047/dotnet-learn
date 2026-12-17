import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-openapi',
  title: { en: 'OpenAPI Docs', gu: 'OpenAPI Docs' },
  summary: { en: 'Describe your API in one standard file that people and tools can read.', gu: 'તમારી API નું વર્ણન એક standard file માં કરો, જે માણસો અને tools બંને વાંચી શકે.' },
  difficulty: 'Easy',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**OpenAPI** is a standard way to describe an HTTP API in JSON or YAML: the paths, methods, parameters, request and response shapes, and security. **Swagger UI** and similar tools turn that file into a web page you can try. (The specification was earlier called Swagger.)',
        gu: '**OpenAPI** એ HTTP API નું JSON કે YAML માં વર્ણન કરવાની standard રીત છે: path, method, parameter, request અને response નું format, અને security. **Swagger UI** જેવા tool એ file પરથી try કરી શકાય તેવું web page બનાવે છે. (આ specification પહેલાં Swagger કહેવાતું.)',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A front-end developer should not have to read your C# code or ask you about each field. Hand-written documents go out of date; a document generated from the code stays correct. Tools can also generate client code from it.',
        gu: 'Front-end developer ને તમારો C# code વાંચવો કે દરેક field વિશે પૂછવું ન પડવું જોઈએ. હાથે લખેલા document જૂના થઈ જાય છે; code પરથી બનેલો document સાચો રહે છે. Tool તેમાંથી client code પણ બનાવી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like a restaurant menu: it lists what you can order, what you must say (spicy or not), what comes back and the price. You need not enter the kitchen.',
        gu: 'તે restaurant ના menu જેવું છે: શું order કરી શકાય, શું કહેવું પડે (તીખું કે નહીં), શું મળશે અને ભાવ. રસોડામાં જવાની જરૂર નથી.',
      },
    },
    { type: 'h', text: { en: 'Parts of the document', gu: 'Document ના ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Holds', gu: 'શું હોય' },
      ],
      rows: [
        [{ en: 'info', gu: 'info' }, { en: 'Title and version of the API.', gu: 'API નું title અને version.' }],
        [{ en: 'paths', gu: 'paths' }, { en: 'Each URL with its methods.', gu: 'દરેક URL અને તેની method.' }],
        [{ en: 'components', gu: 'components' }, { en: 'Reusable schemas and security schemes.', gu: 'ફરી વાપરી શકાય તેવા schema અને security scheme.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Documenting only the success case. Show `400`, `404` and other errors too.', gu: 'ફક્ત success નું document કરવું. `400`, `404` અને બીજા error પણ બતાવો.' },
        { en: 'Leaving the documentation page open to everyone on a private production API.', gu: 'Private production API માં documentation page બધા માટે ખુલ્લું રાખવું.' },
        { en: 'Putting real tokens or personal data in examples.', gu: 'Example માં સાચા token કે અંગત data મૂકવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A small OpenAPI file', gu: 'ઉદાહરણ 1: નાની OpenAPI file' } },
    {
      type: 'p',
      text: {
        en: 'This YAML describes one operation. `$ref` points to a shape defined once and reused.',
        gu: 'આ YAML એક operation નું વર્ણન કરે છે. `$ref` એક વાર લખેલા અને ફરી વપરાતા format તરફ આંગળી ચીંધે છે.',
      },
    },
    {
      type: 'code',
      code: `openapi: 3.1.0
info:
  title: Books API
  version: "1.0"
paths:
  /books/{id}:
    get:
      summary: Get one book
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: integer
      responses:
        "200":
          description: The book
          content:
            application/json:
              schema:
                $ref: "#/components/schemas/Book"
        "404":
          description: Not found
components:
  schemas:
    Book:
      type: object
      required: [id, title]
      properties:
        id:
          type: integer
        title:
          type: string`,
    },
    { type: 'h', text: { en: 'Example 2: Generate it in ASP.NET Core', gu: 'ઉદાહરણ 2: ASP.NET Core માં તે generate કરો' } },
    {
      type: 'p',
      text: {
        en: 'From .NET 9, add the `Microsoft.AspNetCore.OpenApi` package. The document is then served at `/openapi/v1.json`.',
        gu: '.NET 9 થી `Microsoft.AspNetCore.OpenApi` package ઉમેરો. પછી document `/openapi/v1.json` પર મળે છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddOpenApi();

var app = builder.Build();

app.MapOpenApi();

app.MapGet("/books", () => new[] { new Book(1, "Learning APIs") });

app.Run();

record Book(int Id, string Title);`,
    },
    { type: 'h', text: { en: 'Example 3: Describe an endpoint well', gu: 'ઉદાહરણ 3: Endpoint નું સારું વર્ણન' } },
    {
      type: 'p',
      text: {
        en: '`TypedResults` with `Results<...>` tells the generator every possible reply. A summary and a tag make the page readable.',
        gu: '`Results<...>` સાથેના `TypedResults` generator ને બધા શક્ય જવાબ જણાવે છે. Summary અને tag થી page વાંચવા સહેલું બને છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Http.HttpResults;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOpenApi();

var app = builder.Build();
app.MapOpenApi();

app.MapGet("/books/{id:int}", Results<Ok<Book>, NotFound> (int id) =>
        id == 1
            ? TypedResults.Ok(new Book(1, "Learning APIs"))
            : TypedResults.NotFound())
    .WithName("GetBook")
    .WithSummary("Get one book")
    .WithDescription("Returns 404 when the id does not exist.")
    .WithTags("Books");

app.Run();

record Book(int Id, string Title);`,
    },
    { type: 'h', text: { en: 'Example 4: Read the generated file', gu: 'ઉદાહરણ 4: Generate થયેલી file વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Start your app and download the document. The output is shortened to the important lines; your port may differ.',
        gu: 'તમારી app ચાલુ કરો અને document download કરો. Output માં ફક્ત મહત્વની lines રાખી છે; તમારો port અલગ હોઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `curl http://localhost:5000/openapi/v1.json`,
      output: `{
  "paths": {
    "/books/{id}": {
      "get": {
        "tags": ["Books"],
        "summary": "Get one book",
        "operationId": "GetBook",
        "responses": {
          "200": { "description": "OK" },
          "404": { "description": "Not Found" }
        }
      }
    }
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: '`operationId` comes from `WithName`. Client generators use it as the method name.',
        gu: '`operationId` `WithName` પરથી આવે છે. Client generator તેને method ના નામ તરીકે વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Errors, validation and safe publishing', gu: 'ઉદાહરણ 5: Error, validation અને સુરક્ષિત publish' } },
    {
      type: 'p',
      text: {
        en: 'This endpoint documents both the created result and the validation error, and shows the document only in Development.',
        gu: 'આ endpoint created પરિણામ અને validation error બંનેનું document કરે છે, અને document ફક્ત Development માં બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddOpenApi();

var app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

var books = new List<Book>();
var api = app.MapGroup("/books").WithTags("Books");

api.MapPost("/", (NewBook input) =>
    {
        if (string.IsNullOrWhiteSpace(input.Title))
        {
            return Results.ValidationProblem(new Dictionary<string, string[]>
            {
                ["title"] = ["Title is required."]
            });
        }

        var book = new Book(books.Count + 1, input.Title);
        books.Add(book);
        return Results.Created($"/books/{book.Id}", book);
    })
    .WithSummary("Add a book")
    .Produces<Book>(StatusCodes.Status201Created)
    .ProducesValidationProblem();

app.Run();

record NewBook(string Title);
record Book(int Id, string Title);`,
    },
    {
      type: 'tip',
      text: {
        en: 'The built-in package creates only the document. For a try-it page, add a UI tool such as **Swagger UI** or **Scalar** and point it at the JSON.',
        gu: 'Built-in package ફક્ત document બનાવે છે. Try કરવાના page માટે **Swagger UI** કે **Scalar** જેવું UI tool ઉમેરો અને તેને JSON બતાવો.',
      },
    },
  ],
  questions: [],
};

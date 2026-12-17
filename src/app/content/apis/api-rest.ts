import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-rest',
  title: { en: 'REST', gu: 'REST' },
  summary: { en: 'REST is a popular style for designing web APIs around things, using normal HTTP.', gu: 'REST એ સામાન્ય HTTP વાપરીને, વસ્તુઓને કેન્દ્રમાં રાખી web API બનાવવાની લોકપ્રિય શૈલી છે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**REST** stands for Representational State Transfer. It is not a library or a protocol but a set of design ideas. Your API exposes **resources** (books, orders, users), each has its own URL, and HTTP methods say what to do with them.',
        gu: '**REST** એટલે Representational State Transfer. તે library કે protocol નથી, પણ design ના વિચારોનો સમૂહ છે. તમારું API **resources** (books, orders, users) બતાવે છે, દરેકનો પોતાનો URL હોય છે, અને HTTP method કહે છે કે તેની સાથે શું કરવું.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If every team invents its own style, every API must be learned from zero. With REST, a developer who sees `GET /books/5` can guess what it does and also guess how to delete that book.',
        gu: 'દરેક team પોતાની રીત શોધે તો દરેક API શરૂઆતથી શીખવું પડે. REST માં `GET /books/5` જોનાર developer સમજી જાય કે તે શું કરે છે, અને book delete કેવી રીતે કરવી તે પણ ધારી લે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a library every book has a shelf number. You use the same few actions for every book: look at it, add one, replace it, remove it. You do not need a new rule for each book.',
        gu: 'Library માં દરેક પુસ્તકનો shelf number હોય છે. દરેક પુસ્તક માટે એ જ થોડાં કામ: જોવું, નવું ઉમેરવું, બદલવું, કાઢવું. દરેક પુસ્તક માટે નવો નિયમ નથી જોઈતો.',
      },
    },
    { type: 'h', text: { en: 'The main ideas', gu: 'મુખ્ય વિચારો' } },
    {
      type: 'table',
      head: [
        { en: 'Idea', gu: 'વિચાર' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Client and server', gu: 'Client અને server' }, { en: 'They are separate and can change independently.', gu: 'બંને અલગ છે અને સ્વતંત્ર રીતે બદલાઈ શકે.' }],
        [{ en: 'Stateless', gu: 'Stateless' }, { en: 'Each request carries everything the server needs to handle it.', gu: 'દરેક request માં server ને જોઈતી બધી માહિતી હોય છે.' }],
        [{ en: 'Uniform interface', gu: 'Uniform interface' }, { en: 'Same style of URLs and methods everywhere.', gu: 'બધે એક સરખી શૈલીના URL અને methods.' }],
        [{ en: 'Cacheable', gu: 'Cacheable' }, { en: 'Responses can say whether they may be reused.', gu: 'Response કહી શકે કે તે ફરી વાપરી શકાય કે નહીં.' }],
        [{ en: 'Representation', gu: 'Representation' }, { en: 'You send and receive a copy of the resource, usually JSON.', gu: 'Resource ની નકલ મોકલાય અને મળે છે, સામાન્ય રીતે JSON.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'REST is a good default for public APIs and for create, read, update, delete work. For live two-way messages use WebSockets or SignalR, and for very fast calls between your own services gRPC is an option.',
        gu: 'Public API અને create, read, update, delete ના કામ માટે REST સારી default પસંદગી છે. Live બંને તરફના messages માટે WebSockets કે SignalR, અને પોતાની services વચ્ચેના બહુ ઝડપી call માટે gRPC વિકલ્પ છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Putting verbs in URLs, such as `/getBooks` or `/deleteBook`.', gu: 'URL માં ક્રિયાપદ મૂકવા, જેમ કે `/getBooks` કે `/deleteBook`.' },
        { en: 'Always answering `200 OK`, even when something failed.', gu: 'કંઈક નિષ્ફળ જાય તો પણ હંમેશા `200 OK` આપવું.' },
        { en: 'Keeping the logged-in user only in server memory. It breaks when you run two servers.', gu: 'Login થયેલો user ફક્ત server ની memory માં રાખવો. બે server ચલાવો ત્યારે તે તૂટે છે.' },
        { en: 'Calling any JSON over HTTP "REST" without using resources and methods properly.', gu: 'Resources અને methods બરાબર વાપર્યા વગર HTTP પરના કોઈ પણ JSON ને "REST" કહેવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Action URLs and resource URLs', gu: 'ઉદાહરણ 1: Action URL અને resource URL' } },
    {
      type: 'p',
      text: {
        en: 'The method already says the action, so the URL only needs to name the thing.',
        gu: 'Method પહેલેથી કામ કહી દે છે, એટલે URL માં ફક્ત વસ્તુનું નામ પૂરતું છે.',
      },
    },
    {
      type: 'code',
      code: `Action style (avoid)          REST style
POST /getAllBooks             GET    /books
POST /getBookById?id=5        GET    /books/5
POST /createBook              POST   /books
POST /updateBook?id=5         PUT    /books/5
POST /deleteBook?id=5         DELETE /books/5`,
    },
    { type: 'h', text: { en: 'Example 2: Stateless requests', gu: 'ઉદાહરણ 2: Stateless requests' } },
    {
      type: 'p',
      text: {
        en: 'Both requests carry their own identity, so any server can answer either one. The token is only a placeholder.',
        gu: 'બંને request પોતાની ઓળખ સાથે લાવે છે, એટલે કોઈ પણ server જવાબ આપી શકે. Token ફક્ત placeholder છે.',
      },
    },
    {
      type: 'code',
      code: `GET /orders/101 HTTP/1.1
Host: api.example.com
Authorization: Bearer <your-token>

GET /orders/102 HTTP/1.1
Host: api.example.com
Authorization: Bearer <your-token>`,
    },
    { type: 'h', text: { en: 'Example 3: CRUD with curl', gu: 'ઉદાહરણ 3: curl થી CRUD' } },
    {
      type: 'p',
      text: {
        en: '**CRUD** means Create, Read, Update, Delete. These commands match the API in Example 4; replace the port with yours. The quoting is for bash or Git Bash.',
        gu: '**CRUD** એટલે Create, Read, Update, Delete. આ commands Example 4 ના API માટે છે; port તમારો મૂકો. Quoting bash કે Git Bash માટે છે.',
      },
    },
    {
      type: 'code',
      code: `curl http://localhost:5000/books

curl -X POST http://localhost:5000/books \\
  -H "Content-Type: application/json" \\
  -d '{"id":0,"title":"Clean Code"}'

curl -X PUT http://localhost:5000/books/1 \\
  -H "Content-Type: application/json" \\
  -d '{"id":1,"title":"Clean Code, 2nd copy"}'

curl -X DELETE http://localhost:5000/books/1`,
    },
    { type: 'h', text: { en: 'Example 4: A small REST API', gu: 'ઉદાહરણ 4: નાનું REST API' } },
    {
      type: 'p',
      text: {
        en: 'One resource, four operations. The data lives in memory only to keep the sample short.',
        gu: 'એક resource, ચાર કામ. Sample ટૂંકો રાખવા data ફક્ત memory માં છે.',
      },
    },
    {
      type: 'code',
      code: `var app = WebApplication.CreateBuilder(args).Build();
var books = new List<Book>();

app.MapGet("/books", () => books);

app.MapPost("/books", (Book input) =>
{
    var book = input with { Id = books.Count == 0 ? 1 : books.Max(b => b.Id) + 1 };
    books.Add(book);
    return Results.Created($"/books/{book.Id}", book);
});

app.MapPut("/books/{id:int}", (int id, Book input) =>
{
    var index = books.FindIndex(b => b.Id == id);
    if (index < 0) return Results.NotFound();
    books[index] = input with { Id = id };
    return Results.NoContent();
});

app.MapDelete("/books/{id:int}", (int id) =>
    books.RemoveAll(b => b.Id == id) > 0 ? Results.NoContent() : Results.NotFound());

app.Run();

record Book(int Id, string Title);`,
    },
    {
      type: 'p',
      text: {
        en: 'A real app would use a database and must handle two requests changing the list at the same time.',
        gu: 'ખરેખરી app database વાપરે, અને બે request એક સાથે list બદલે તે પણ સંભાળવું પડે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Responses that guide the client', gu: 'ઉદાહરણ 5: Client ને રસ્તો બતાવતા responses' } },
    {
      type: 'p',
      text: {
        en: 'A sample exchange. `Location` tells where the new resource is, and links show what can be done next. Such links are called **HATEOAS**; many APIs skip them.',
        gu: 'નમૂનાનો સંવાદ. `Location` નવું resource ક્યાં છે તે કહે છે, અને links આગળ શું થઈ શકે તે બતાવે છે. આવી links ને **HATEOAS** કહે છે; ઘણાં API તે રાખતાં નથી.',
      },
    },
    {
      type: 'code',
      code: `POST /orders HTTP/1.1
Host: api.example.com
Content-Type: application/json

{ "bookId": 5, "quantity": 2 }

HTTP/1.1 201 Created
Location: /orders/101
Content-Type: application/json

{
  "id": 101,
  "status": "pending",
  "links": {
    "self": "/orders/101",
    "cancel": "/orders/101/cancellation"
  }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'Name resources with plural nouns and stay consistent. Consistency helps users more than perfect theory.',
        gu: 'Resources ને બહુવચન નામ આપો અને એકસરખું રાખો. સંપૂર્ણ theory કરતાં એકરૂપતા users ને વધુ મદદ કરે છે.',
      },
    },
  ],
  questions: [],
};

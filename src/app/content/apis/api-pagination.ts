import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-pagination',
  title: { en: 'Pagination', gu: 'Pagination' },
  summary: { en: 'Send a big list in small pages instead of all at once.', gu: 'મોટી યાદી એકસાથે મોકલવાને બદલે નાના pages માં મોકલો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Pagination** means returning a long list in small parts called **pages**. The client asks for one page at a time.',
        gu: '**Pagination** એટલે લાંબી યાદીને **page** કહેવાતા નાના ભાગોમાં આપવી. Client એક સમયે એક page માંગે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Returning 5 lakh orders in one response uses a lot of database time, server memory and mobile data, and the screen can only show about 20 anyway.',
        gu: 'એક response માં 5 લાખ orders આપવાથી database નો સમય, server ની memory અને mobile data ખૂબ વપરાય છે, અને screen પર તો આશરે 20 જ દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A book is read page by page. **Offset** paging is like saying "open page 40". **Cursor** paging is like a bookmark: "continue after this line". If someone adds pages at the front, the bookmark is still in the right place.',
        gu: 'પુસ્તક page પ્રમાણે વંચાય છે. **Offset** paging એટલે "page 40 ખોલો". **Cursor** paging bookmark જેવું છે: "આ line પછી આગળ વાંચો". કોઈ આગળ pages ઉમેરે તો પણ bookmark સાચી જગ્યાએ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Offset or cursor', gu: 'Offset કે cursor' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Offset (page number)', gu: 'Offset (page નંબર)' },
        { en: 'Cursor (keyset)', gu: 'Cursor (keyset)' },
      ],
      rows: [
        [{ en: 'Request', gu: 'Request' }, { en: '`?page=3&pageSize=20`', gu: '`?page=3&pageSize=20`' }, { en: '`?after=abc&limit=20`', gu: '`?after=abc&limit=20`' }],
        [{ en: 'Jump to any page', gu: 'કોઈ પણ page પર જવું' }, { en: 'Yes', gu: 'હા' }, { en: 'No, only next or previous', gu: 'ના, ફક્ત આગળ કે પાછળ' }],
        [{ en: 'Speed for deep pages', gu: 'દૂરના page ની ઝડપ' }, { en: 'Gets slower', gu: 'ધીમી થતી જાય' }, { en: 'Stays fast with an index', gu: 'Index હોય તો ઝડપી રહે' }],
        [{ en: 'When new rows arrive', gu: 'નવી rows આવે ત્યારે' }, { en: 'Items may repeat or be skipped', gu: 'Items ફરી દેખાય કે છૂટી જાય' }, { en: 'Stable', gu: 'સ્થિર રહે' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Use offset for admin tables with page numbers. Use cursors for feeds, "load more" buttons and very large data.',
        gu: 'Page નંબરવાળા admin table માટે offset વાપરો. Feed, "load more" button અને ખૂબ મોટા data માટે cursor વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'No maximum page size, so `pageSize=1000000` is accepted.', gu: 'Page size ની કોઈ મહત્તમ હદ ન રાખવી, એટલે `pageSize=1000000` પણ ચાલે.' },
        { en: 'Paging without a fixed **order**. The database may return rows in any order.', gu: 'નક્કી **order** વગર paging કરવું. Database કોઈ પણ ક્રમમાં rows આપી શકે.' },
        { en: 'Sorting only by a value that repeats, like date. Add `Id` as a second sort key.', gu: 'Date જેવી repeat થતી value પર જ sort કરવું. બીજી sort key તરીકે `Id` ઉમેરો.' },
        { en: 'Loading everything with `ToList()` first and paging in memory.', gu: 'પહેલાં `ToList()` થી બધું load કરીને પછી memory માં page પાડવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A page over HTTP', gu: 'ઉદાહરણ 1: HTTP પર એક page' } },
    {
      type: 'p',
      text: {
        en: 'The response holds the items and also information that helps the client move on.',
        gu: 'Response માં items ઉપરાંત client ને આગળ જવામાં મદદ કરતી માહિતી પણ હોય છે.',
      },
    },
    {
      type: 'code',
      code: `GET /products?page=2&pageSize=3 HTTP/1.1
Host: api.example.com

HTTP/1.1 200 OK
Content-Type: application/json

{
  "items": [
    { "id": 4, "name": "Pencil" },
    { "id": 5, "name": "Eraser" },
    { "id": 6, "name": "Ruler" }
  ],
  "page": 2,
  "pageSize": 3,
  "totalCount": 8,
  "totalPages": 3
}`,
    },
    { type: 'h', text: { en: 'Example 2: Offset paging with Skip and Take', gu: 'ઉદાહરણ 2: Skip અને Take થી offset paging' } },
    {
      type: 'p',
      text: {
        en: '`Skip` jumps over earlier pages and `Take` picks one page.',
        gu: '`Skip` પહેલાંના pages કૂદી જાય છે અને `Take` એક page લે છે.',
      },
    },
    {
      type: 'code',
      code: `int[] ids = Enumerable.Range(1, 8).ToArray();
int pageSize = 3;
int totalPages = (int)Math.Ceiling(ids.Length / (double)pageSize);

for (int page = 1; page <= totalPages; page++)
{
    var items = ids.Skip((page - 1) * pageSize).Take(pageSize);
    Console.WriteLine($"Page {page}/{totalPages}: {string.Join(", ", items)}");
}`,
      output: `Page 1/3: 1, 2, 3
Page 2/3: 4, 5, 6
Page 3/3: 7, 8`,
    },
    { type: 'h', text: { en: 'Example 3: Why a cursor is safer', gu: 'ઉદાહરણ 3: Cursor કેમ વધુ સુરક્ષિત છે' } },
    {
      type: 'p',
      text: {
        en: 'A newest-first feed gets a new post between two requests. Watch what each method returns for the second page.',
        gu: 'નવી post પહેલાં બતાવતી feed માં બે request વચ્ચે એક નવી post આવે છે. બીજા page માટે દરેક રીત શું આપે છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `var posts = new List<int> { 5, 4, 3, 2, 1 };

var first = posts.OrderByDescending(id => id).Take(2).ToList();
Console.WriteLine($"First page: {string.Join(", ", first)}");

posts.Add(6);

var byOffset = posts.OrderByDescending(id => id).Skip(2).Take(2);
Console.WriteLine($"Offset next: {string.Join(", ", byOffset)}");

int cursor = first[^1];
var byCursor = posts.Where(id => id < cursor).OrderByDescending(id => id).Take(2);
Console.WriteLine($"Cursor next: {string.Join(", ", byCursor)}");`,
      output: `First page: 5, 4
Offset next: 4, 3
Cursor next: 3, 2`,
    },
    {
      type: 'p',
      text: {
        en: 'Offset showed post 4 twice. The cursor remembered "after 4" and did not repeat it.',
        gu: 'Offset એ post 4 બે વાર બતાવી. Cursor એ "4 પછી" યાદ રાખ્યું અને repeat ન કર્યું.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A safe page endpoint', gu: 'ઉદાહરણ 4: સુરક્ષિત page endpoint' } },
    {
      type: 'p',
      text: {
        en: 'The endpoint fixes bad input and limits the page size to 100. With EF Core, the same `Skip` and `Take` become SQL.',
        gu: 'Endpoint ખોટો input સુધારે છે અને page size 100 સુધી મર્યાદિત રાખે છે. EF Core માં આ જ `Skip` અને `Take` SQL બને છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var products = Enumerable.Range(1, 500)
    .Select(i => new Product(i, $"Product {i}"))
    .ToList();

app.MapGet("/products", (int? page, int? pageSize) =>
{
    int number = Math.Clamp(page ?? 1, 1, 100_000);
    int size = Math.Clamp(pageSize ?? 20, 1, 100);

    var items = products
        .OrderBy(p => p.Id)
        .Skip((number - 1) * size)
        .Take(size)
        .ToList();

    return Results.Ok(new PagedResult<Product>(items, number, size, products.Count));
});

app.Run();

record Product(int Id, string Name);

record PagedResult<T>(List<T> Items, int Page, int PageSize, int TotalCount)
{
    public int TotalPages => (int)Math.Ceiling(TotalCount / (double)PageSize);
}`,
    },
    { type: 'h', text: { en: 'Example 5: Cursor paging with an opaque cursor', gu: 'ઉદાહરણ 5: Opaque cursor સાથે cursor paging' } },
    {
      type: 'p',
      text: {
        en: 'The cursor is encoded so clients treat it as a black box. We ask for one extra row to know whether another page exists, so no `COUNT` is needed.',
        gu: 'Cursor ને encode કર્યું છે જેથી client તેને બંધ ડબ્બો ગણે. બીજું page છે કે નહીં તે જાણવા એક વધારાની row માંગીએ છીએ, એટલે `COUNT` ની જરૂર નથી.',
      },
    },
    {
      type: 'code',
      code: `using System.Buffers.Text;
using System.Text;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var orders = Enumerable.Range(1, 100).Select(i => new Order(i, i * 10)).ToList();

app.MapGet("/orders", (string? after, int? limit) =>
{
    int size = Math.Clamp(limit ?? 20, 1, 100);
    int lastId = 0;

    if (after is not null)
    {
        if (!Base64Url.IsValid(after) ||
            !int.TryParse(Encoding.UTF8.GetString(Base64Url.DecodeFromChars(after)), out lastId))
        {
            return Results.BadRequest("Invalid cursor");
        }
    }

    var rows = orders
        .Where(o => o.Id > lastId)
        .OrderBy(o => o.Id)
        .Take(size + 1)
        .ToList();

    bool hasMore = rows.Count > size;
    var items = rows.Take(size).ToList();
    string? next = hasMore
        ? Base64Url.EncodeToString(Encoding.UTF8.GetBytes(items[^1].Id.ToString()))
        : null;

    return Results.Ok(new { items, next });
});

app.Run();

record Order(int Id, int Amount);`,
    },
    {
      type: 'tip',
      text: {
        en: 'Encoding a cursor is not security. Still check that the user is allowed to see every row you return.',
        gu: 'Cursor encode કરવું એ security નથી. તમે આપો છો તે દરેક row જોવાની user ને છૂટ છે તે તો ચકાસવું જ.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-params',
  title: { en: 'Query and Path Parameters', gu: 'Query અને Path Parameters' },
  summary: { en: 'Two ways to pass values in a URL: one picks a resource, the other shapes the result.', gu: 'URL માં values આપવાની બે રીત: એક resource પસંદ કરે છે, બીજી પરિણામ ઘડે છે.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **path parameter** is part of the path: in `/books/5` the `5` is the value. A **query parameter** comes after `?`: in `/books?author=meera&page=2` there are two, joined by `&`.',
        gu: '**Path parameter** path નો ભાગ છે: `/books/5` માં `5` value છે. **Query parameter** `?` પછી આવે છે: `/books?author=meera&page=2` માં બે છે, જે `&` થી જોડાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need both', gu: 'બંનેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'One says **which** thing you want. The other says **how** you want the list: filtered, sorted or split into pages.',
        gu: 'એક કહે છે **કઈ** વસ્તુ જોઈએ. બીજી કહે છે યાદી **કેવી** જોઈએ: filter કરેલી, ગોઠવેલી કે pages માં વહેંચેલી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A house number is the path parameter: it points to one house. "Show me blue houses, cheapest first" is the query: it only narrows and orders the choices.',
        gu: 'ઘર નંબર path parameter છે: તે એક ઘર બતાવે છે. "વાદળી ઘર બતાવો, સસ્તાં પહેલાં" એ query છે: તે ફક્ત પસંદગી ગાળે અને ગોઠવે છે.',
      },
    },
    { type: 'h', text: { en: 'Which one to use', gu: 'કયું વાપરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Need', gu: 'જરૂર' },
        { en: 'Use', gu: 'વાપરો' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'Identify one item', gu: 'એક item ઓળખવી' }, { en: 'Path', gu: 'Path' }, { en: '/books/5', gu: '/books/5' }],
        [{ en: 'Filter a list', gu: 'List filter કરવી' }, { en: 'Query', gu: 'Query' }, { en: '/books?author=meera', gu: '/books?author=meera' }],
        [{ en: 'Sort', gu: 'ગોઠવવું' }, { en: 'Query', gu: 'Query' }, { en: '/books?sort=price', gu: '/books?sort=price' }],
        [{ en: 'Pagination', gu: 'Pagination' }, { en: 'Query', gu: 'Query' }, { en: '/books?page=2&size=20', gu: '/books?page=2&size=20' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Spaces and symbols such as `&` have special meaning in a URL, so values must be **URL encoded**. A space becomes `%20` and `&` becomes `%26`.',
        gu: 'URL માં space અને `&` જેવાં ચિહ્નોનો ખાસ અર્થ છે, એટલે values ને **URL encode** કરવી પડે. Space `%20` અને `&` `%26` બને છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Joining user text into a URL without encoding it.', gu: 'User નું text encode કર્યા વગર URL માં જોડવું.' },
        { en: 'Putting passwords or tokens in the query. It gets saved in logs and browser history.', gu: 'Query માં password કે token મૂકવો. તે log અને browser history માં સચવાય છે.' },
        { en: 'Allowing any page size. One request for a million rows can slow the server.', gu: 'ગમે તે page size ચલાવવી. દસ લાખ rows ની એક request server ધીમું કરી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Read a URL', gu: 'ઉદાહરણ 1: URL વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Mark each part of one address.',
        gu: 'એક address ના દરેક ભાગને ઓળખો.',
      },
    },
    {
      type: 'code',
      code: `https://api.example.com/authors/12/books?sort=price&page=2
                        \\________________/ \\_______________/
                              path              query

path parameter:    12
query parameters:  sort = price
                   page = 2`,
    },
    { type: 'h', text: { en: 'Example 2: Parameters with curl', gu: 'ઉદાહરણ 2: curl સાથે parameters' } },
    {
      type: 'p',
      text: {
        en: 'Quote the URL, because `&` has its own meaning in the shell. With `-G`, curl puts the data into the query and encodes it for you.',
        gu: 'URL ને quotes માં રાખો, કારણ કે shell માં `&` નો પોતાનો અર્થ છે. `-G` સાથે curl data ને query માં મૂકે છે અને encode પણ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `curl "http://localhost:5000/books/5"

curl "http://localhost:5000/books?author=meera&page=2"

curl -G "http://localhost:5000/books" \\
  --data-urlencode "author=Meera Shah" \\
  --data-urlencode "page=1"`,
    },
    { type: 'h', text: { en: 'Example 3: Encode values in C#', gu: 'ઉદાહરણ 3: C# માં values encode કરો' } },
    {
      type: 'p',
      text: {
        en: 'Without encoding, the `&` inside the name would start a new parameter.',
        gu: 'Encode ન કરો તો નામની અંદરનો `&` નવો parameter શરૂ કરી દે.',
      },
    },
    {
      type: 'code',
      code: `string publisher = "Ram & Sons";

Console.WriteLine($"/books?publisher={publisher}");
Console.WriteLine($"/books?publisher={Uri.EscapeDataString(publisher)}");`,
      output: `/books?publisher=Ram & Sons
/books?publisher=Ram%20%26%20Sons`,
    },
    { type: 'h', text: { en: 'Example 4: Receive parameters in ASP.NET Core', gu: 'ઉદાહરણ 4: ASP.NET Core માં parameters મેળવો' } },
    {
      type: 'p',
      text: {
        en: 'A name found in the route is read from the path. Other simple arguments are read from the query. A `?` makes them optional.',
        gu: 'Route માં હોય તે નામ path માંથી વંચાય છે. બાકીના સાદા arguments query માંથી વંચાય છે. `?` તેને મરજિયાત બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `var app = WebApplication.CreateBuilder(args).Build();

app.MapGet("/authors/{authorId:int}/books", (int authorId, string? sort, int? page) =>
    new
    {
        authorId,
        sort = sort ?? "title",
        page = page ?? 1
    });

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'For `/authors/12/books?page=2` the values are `authorId` 12, `sort` title and `page` 2. If `page=abc` is sent, the framework answers `400`.',
        gu: '`/authors/12/books?page=2` માટે `authorId` 12, `sort` title અને `page` 2 મળે. `page=abc` મોકલો તો framework `400` આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Filter, sort and page safely', gu: 'ઉદાહરણ 5: સલામત filter, sort અને pagination' } },
    {
      type: 'p',
      text: {
        en: 'This is the logic behind a list endpoint. It limits the page size and accepts only known sort names.',
        gu: 'List endpoint ની પાછળનું logic આ છે. તે page size મર્યાદિત રાખે છે અને જાણીતા sort નામ જ સ્વીકારે છે.',
      },
    },
    {
      type: 'code',
      code: `var books = new List<Book>
{
    new("Sea", "Meera", 250),
    new("Hills", "Meera", 180),
    new("Rivers", "Kiran", 120),
    new("Deserts", "Meera", 300)
};

var result = Search(books, author: "meera", sort: "price", page: 1, size: 2);

foreach (var book in result)
{
    Console.WriteLine($"{book.Title} {book.Price}");
}

static List<Book> Search(List<Book> books, string? author, string? sort, int page, int size)
{
    page = Math.Max(page, 1);
    size = Math.Clamp(size, 1, 50);

    var query = books.Where(b =>
        author is null || b.Author.Equals(author, StringComparison.OrdinalIgnoreCase));

    query = sort == "price" ? query.OrderBy(b => b.Price) : query.OrderBy(b => b.Title);

    return query.Skip((page - 1) * size).Take(size).ToList();
}

record Book(string Title, string Author, int Price);`,
      output: `Hills 180
Sea 250`,
    },
    {
      type: 'tip',
      text: {
        en: 'If removing a value still leaves a meaningful URL, it probably belongs in the query.',
        gu: 'કોઈ value કાઢ્યા પછી પણ URL અર્થપૂર્ણ રહે, તો તે સંભવતઃ query માં હોવી જોઈએ.',
      },
    },
  ],
  questions: [],
};

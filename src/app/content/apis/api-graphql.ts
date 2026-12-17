import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-graphql',
  title: { en: 'GraphQL', gu: 'GraphQL' },
  summary: { en: 'The client asks for exactly the fields it needs, from a single endpoint.', gu: 'Client એક જ endpoint પાસેથી પોતાને જોઈતા જ field માંગે છે.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**GraphQL** is a query language for APIs. There is usually one URL, `/graphql`. A typed **schema** lists what can be asked, and the client writes a query for the exact fields it wants.',
        gu: '**GraphQL** એ API માટેની query language છે. સામાન્ય રીતે એક જ URL હોય છે, `/graphql`. Type વાળો **schema** બતાવે છે કે શું માંગી શકાય, અને client જોઈતા field ની query લખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'With REST a mobile screen may get far more data than it shows (**over-fetching**), or need three calls to fill one screen (**under-fetching**). GraphQL fixes both with one query.',
        gu: 'REST માં mobile screen ને બતાવવા કરતાં ઘણો વધુ data મળે (**over-fetching**), અથવા એક screen ભરવા ત્રણ call કરવા પડે (**under-fetching**). GraphQL એક query થી બંને ઉકેલે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A fixed thali gives you everything, wanted or not. An à la carte order brings exactly the dishes you name, all to one table. GraphQL is the second.',
        gu: 'Fixed thali માં જોઈએ કે ન જોઈએ, બધું આવે. À la carte order માં તમે કહો તે જ વાનગી, એક જ table પર આવે. GraphQL બીજા જેવું છે.',
      },
    },
    { type: 'h', text: { en: 'The three operations', gu: 'ત્રણ operation' } },
    {
      type: 'table',
      head: [
        { en: 'Operation', gu: 'Operation' },
        { en: 'Purpose', gu: 'હેતુ' },
      ],
      rows: [
        [{ en: 'query', gu: 'query' }, { en: 'Read data.', gu: 'Data વાંચવો.' }],
        [{ en: 'mutation', gu: 'mutation' }, { en: 'Create, change or delete data.', gu: 'Data બનાવવો, બદલવો કે delete કરવો.' }],
        [{ en: 'subscription', gu: 'subscription' }, { en: 'Get live updates.', gu: 'Live update મેળવવા.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'It fits when many different clients need different shapes of connected data. For a small CRUD API, file uploads or simple public caching, REST is usually simpler.',
        gu: 'ઘણા અલગ client ને જોડાયેલા data ના અલગ અલગ format જોઈએ ત્યારે તે બંધબેસે છે. નાની CRUD API, file upload કે સાદા public caching માટે સામાન્ય રીતે REST સહેલું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'The **N+1 problem**: one query for 50 orders, then one more for each customer. Batch them with a **DataLoader**.', gu: '**N+1 સમસ્યા**: 50 orders માટે એક query, પછી દરેક customer માટે એક વધુ. **DataLoader** થી તેને batch કરો.' },
        { en: 'No limits, so one deeply nested query overloads the server. Limit depth, cost and page size.', gu: 'કોઈ limit ન રાખવી, જેથી એક ઊંડી nested query server પર ભાર નાખે. Depth, cost અને page size મર્યાદિત કરો.' },
        { en: 'Checking only the HTTP status. GraphQL often returns `200` with an `errors` list.', gu: 'ફક્ત HTTP status ચકાસવું. GraphQL ઘણી વાર `errors` યાદી સાથે `200` આપે છે.' },
        { en: 'Forgetting authorization on individual fields.', gu: 'દરેક field પર authorization ભૂલી જવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Ask for exactly what you need', gu: 'ઉદાહરણ 1: જોઈએ તેટલું જ માંગો' } },
    {
      type: 'p',
      text: {
        en: 'The response has the same shape as the query.',
        gu: 'Response નો આકાર query જેવો જ હોય છે.',
      },
    },
    {
      type: 'code',
      code: `# Query
query {
  book(id: 1) {
    title
    author {
      name
    }
  }
}

# Response
{
  "data": {
    "book": {
      "title": "Learning APIs",
      "author": { "name": "Meera Shah" }
    }
  }
}`,
    },
    { type: 'h', text: { en: 'Example 2: Send a query with curl', gu: 'ઉદાહરણ 2: curl થી query મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'Over HTTP it is a `POST` with JSON. Pass values in `variables` instead of gluing them into the query text.',
        gu: 'HTTP પર તે JSON વાળી `POST` છે. Value ને query text માં જોડવાને બદલે `variables` માં આપો.',
      },
    },
    {
      type: 'code',
      code: `curl -X POST http://localhost:5000/graphql \\
  -H "Content-Type: application/json" \\
  -d '{
    "query": "query GetBook($id: Int!) { book(id: $id) { title } }",
    "variables": { "id": 1 }
  }'

# Sample reply
{ "data": { "book": { "title": "Learning APIs" } } }`,
    },
    {
      type: 'p',
      text: {
        en: '`Int!` means a whole number that must be given.',
        gu: '`Int!` એટલે પૂર્ણ સંખ્યા, જે આપવી ફરજિયાત છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Schema and mutation', gu: 'ઉદાહરણ 3: Schema અને mutation' } },
    {
      type: 'p',
      text: {
        en: 'The schema is the contract. A mutation changes data and can return fields of the new record.',
        gu: 'Schema એ કરાર છે. Mutation data બદલે છે અને નવા record ના field પાછા આપી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `# Schema
type Book {
  id: Int!
  title: String!
}

type Query {
  book(id: Int!): Book
}

type Mutation {
  addBook(title: String!): Book!
}

# Request
mutation {
  addBook(title: "HTTP Basics") {
    id
    title
  }
}

# Sample response
{ "data": { "addBook": { "id": 2, "title": "HTTP Basics" } } }`,
    },
    { type: 'h', text: { en: 'Example 4: Errors and partial data', gu: 'ઉદાહરણ 4: Error અને અધૂરો data' } },
    {
      type: 'p',
      text: {
        en: 'One field can fail while the others succeed. Here the title arrives but the price does not.',
        gu: 'એક field fail થાય અને બાકીના સફળ થાય એવું બને. અહીં title આવે છે પણ price નથી આવતી.',
      },
    },
    {
      type: 'code',
      code: `HTTP/1.1 200 OK
Content-Type: application/json

{
  "data": {
    "book": { "title": "Learning APIs", "price": null }
  },
  "errors": [
    {
      "message": "Price service is not available.",
      "path": ["book", "price"]
    }
  ]
}`,
    },
    { type: 'h', text: { en: 'Example 5: A GraphQL server in ASP.NET Core', gu: 'ઉદાહરણ 5: ASP.NET Core માં GraphQL server' } },
    {
      type: 'p',
      text: {
        en: '**Hot Chocolate** is a popular library. Add the `HotChocolate.AspNetCore` package. Your C# classes become the schema, and `GetBook` appears as the field `book`.',
        gu: '**Hot Chocolate** એક લોકપ્રિય library છે. `HotChocolate.AspNetCore` package ઉમેરો. તમારી C# class થી schema બને છે, અને `GetBook` `book` field તરીકે દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddSingleton<BookStore>();

builder.Services
    .AddGraphQLServer()
    .AddQueryType<Query>()
    .AddMutationType<Mutation>();

var app = builder.Build();

app.MapGraphQL();

app.Run();

public record Book(int Id, string Title);

public class BookStore
{
    public List<Book> Books { get; } = [new Book(1, "Learning APIs")];
}

public class Query
{
    public Book? GetBook(int id, BookStore store) =>
        store.Books.FirstOrDefault(b => b.Id == id);
}

public class Mutation
{
    public Book AddBook(string title, BookStore store)
    {
        var book = new Book(store.Books.Count + 1, title);
        store.Books.Add(book);
        return book;
    }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'The in-memory list here is for learning only; it is not safe for many requests at once.',
        gu: 'અહીંની memory વાળી list ફક્ત શીખવા માટે છે; એકસાથે ઘણી request માટે સુરક્ષિત નથી.',
      },
    },
  ],
  questions: [],
};

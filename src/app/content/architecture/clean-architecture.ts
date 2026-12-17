import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'clean-architecture',
  title: { en: 'Clean architecture', gu: 'Clean architecture' },
  summary: {
    en: 'Arrange a big project so that business rules stay safe.',
    gu: 'મોટો project એવી રીતે ગોઠવો કે business ના નિયમ સુરક્ષિત રહે.',
  },
  difficulty: 'Hard',
  minutes: 22,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'In a house, the strong foundation does not change when you repaint the walls. **Clean architecture** keeps business rules in the centre and keeps tools like the database and web framework outside.',
        gu: 'ઘરની દીવાલ નવી રંગો તો પાયો બદલાતો નથી. **Clean architecture** business ના નિયમ વચ્ચે રાખે છે, અને database તથા web framework જેવા સાધન બહાર રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'In a messy project, a rule such as "one student can borrow two books" is hidden inside controllers and SQL. To test it you need a web server and a database, and changing the database risks breaking the rule. When the rule sits alone in the centre, you can read it, test it and keep it for years.',
        gu: 'અવ્યવસ્થિત project માં "વિદ્યાર્થી બે પુસ્તક લઈ શકે" જેવો નિયમ controller અને SQL ની અંદર છુપાયેલો હોય. તેને test કરવા web server અને database જોઈએ, અને database બદલતા નિયમ તૂટવાનો ડર રહે. નિયમ વચ્ચે એકલો હોય તો વાંચી, ચકાસી અને વર્ષો સુધી સાચવી શકાય.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Layer', gu: 'Layer' },
        { en: 'Contains', gu: 'શું હોય' },
        { en: 'Depends on', gu: 'કોના પર આધાર' },
      ],
      rows: [
        [
          { en: 'Domain', gu: 'Domain' },
          { en: 'Entities and business rules', gu: 'Entities અને business ના નિયમ' },
          { en: 'Nothing', gu: 'કોઈ પર નહીં' },
        ],
        [
          { en: 'Application', gu: 'Application' },
          { en: 'Use cases and interfaces', gu: 'Use cases અને interfaces' },
          { en: 'Domain', gu: 'Domain' },
        ],
        [
          { en: 'Infrastructure', gu: 'Infrastructure' },
          { en: 'Database, email, files', gu: 'Database, email, files' },
          { en: 'Application and Domain', gu: 'Application અને Domain' },
        ],
        [
          { en: 'API', gu: 'API' },
          { en: 'Endpoints and DI setup', gu: 'Endpoints અને DI setup' },
          { en: 'Application and Infrastructure', gu: 'Application અને Infrastructure' },
        ],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The golden rule: dependencies point **inward**. The Domain never knows that a database exists.',
        gu: 'સોનેરી નિયમ: dependency હંમેશા **અંદરની તરફ** જાય. Domain ને ખબર જ ન હોય કે database છે.',
      },
    },
    { type: 'h', text: { en: 'How one request travels', gu: 'એક request ની સફર' } },
    {
      type: 'list',
      items: [
        { en: 'The API receives "borrow book 1".', gu: 'API ને "પુસ્તક 1 આપો" ની request મળે.' },
        { en: 'It calls a use case in the Application layer.', gu: 'તે Application layer નો use case call કરે.' },
        { en: 'The use case asks a repository **interface** for the book.', gu: 'Use case repository **interface** પાસે પુસ્તક માગે.' },
        { en: 'Infrastructure, which implements the interface, reads the database.', gu: 'Interface implement કરતું Infrastructure database વાંચે.' },
        { en: 'The Domain entity applies the rule, and the result travels back.', gu: 'Domain entity નિયમ લાગુ કરે, અને પરિણામ પાછું ફરે.' },
      ],
    },
    { type: 'h', text: { en: 'Create the projects', gu: 'Project બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Each layer is usually its own project. The references allow only the correct direction.',
        gu: 'સામાન્ય રીતે દરેક layer અલગ project હોય. Reference ફક્ત સાચી દિશાની મંજૂરી આપે છે.',
      },
    },
    {
      type: 'code',
      code: `dotnet new sln -n Library
dotnet new classlib -n Library.Domain
dotnet new classlib -n Library.Application
dotnet new classlib -n Library.Infrastructure
dotnet new webapi -n Library.Api
dotnet sln add Library.Domain Library.Application Library.Infrastructure Library.Api
dotnet add Library.Application reference Library.Domain
dotnet add Library.Infrastructure reference Library.Application
dotnet add Library.Api reference Library.Application Library.Infrastructure`,
    },
    { type: 'h', text: { en: 'When to use it, and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Good for big applications with many rules that live for years. Too heavy for a tiny CRUD app.', gu: 'ઘણા નિયમ અને વર્ષો સુધી ચાલતી મોટી application માટે સારું. નાની CRUD app માટે બહુ ભારે.' },
        { en: 'Putting database attributes and queries in the Domain.', gu: 'Domain માં database ના attribute અને query મૂકવા.' },
        { en: 'Entities with only properties, while all rules live in services.', gu: 'Entity માં ફક્ત property, અને બધા નિયમ service માં.' },
        { en: 'Making an interface and a class for everything, even when nothing needs to be swapped.', gu: 'કશું બદલવાની જરૂર ન હોય તો પણ દરેક માટે interface અને class બનાવવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A rule inside the entity', gu: 'ઉદાહરણ 1: Entity ની અંદર નિયમ' } },
    {
      type: 'p',
      text: {
        en: 'This is the Domain. A library allows a student to borrow a book only if it is free. The book itself guards that rule.',
        gu: 'આ Domain છે. Library માં પુસ્તક ખાલી હોય તો જ વિદ્યાર્થી લઈ શકે. પુસ્તક પોતે જ આ નિયમની રક્ષા કરે છે.',
      },
    },
    {
      type: 'code',
      code: `var book = new Book();

Console.WriteLine(book.Borrow());
Console.WriteLine(book.Borrow());

class Book
{
    public bool IsBorrowed { get; private set; }

    public bool Borrow()
    {
        if (IsBorrowed)
        {
            return false;
        }

        IsBorrowed = true;
        return true;
    }
}`,
      output: `True
False`,
    },
    {
      type: 'p',
      text: {
        en: '`private set` stops outside code from changing `IsBorrowed` and skipping the rule.',
        gu: '`private set` બહારના કોડને `IsBorrowed` બદલીને નિયમ ટાળતા અટકાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: A use case and a repository', gu: 'ઉદાહરણ 2: Use case અને repository' } },
    {
      type: 'p',
      text: {
        en: '`BorrowBook` is the Application layer. It asks for data through an interface, and Infrastructure decides how to store it.',
        gu: '`BorrowBook` એ Application layer છે. તે interface દ્વારા data માગે છે, અને તે કેવી રીતે સાચવવો તે Infrastructure નક્કી કરે છે.',
      },
    },
    {
      type: 'code',
      code: `var repository = new InMemoryBookRepository();
var useCase = new BorrowBook(repository);

Console.WriteLine(useCase.Run(1));
Console.WriteLine(useCase.Run(1));

class Book
{
    public bool IsBorrowed { get; private set; }

    public bool Borrow()
    {
        if (IsBorrowed)
        {
            return false;
        }

        IsBorrowed = true;
        return true;
    }
}

interface IBookRepository
{
    Book Get(int id);
}

class BorrowBook(IBookRepository repository)
{
    public string Run(int id)
    {
        return repository.Get(id).Borrow() ? "Borrowed" : "Not available";
    }
}

class InMemoryBookRepository : IBookRepository
{
    private readonly Dictionary<int, Book> books = new() { [1] = new Book() };

    public Book Get(int id)
    {
        return books[id];
    }
}`,
      output: `Borrowed
Not available`,
    },
    { type: 'h', text: { en: 'Example 3: Swap the outer tool', gu: 'ઉદાહરણ 3: બહારનું સાધન બદલો' } },
    {
      type: 'p',
      text: {
        en: 'The same use case sends its receipt first to the screen and then into a file. `Checkout` does not change at all. Moving from one database to another works the same way.',
        gu: 'એ જ use case receipt પહેલાં screen પર અને પછી file માં મોકલે છે. `Checkout` જરાય બદલાતું નથી. એક database થી બીજા પર જવું પણ આ જ રીતે થાય.',
      },
    },
    {
      type: 'code',
      code: `new Checkout(new ScreenReceipts()).Pay(250);

new Checkout(new FileReceipts("receipt.txt")).Pay(400);
Console.WriteLine($"File says: {File.ReadAllText("receipt.txt")}");

interface IReceiptWriter
{
    void Write(string text);
}

class Checkout(IReceiptWriter receipts)
{
    public void Pay(int amount)
    {
        receipts.Write($"Paid {amount}");
    }
}

class ScreenReceipts : IReceiptWriter
{
    public void Write(string text)
    {
        Console.WriteLine(text);
    }
}

class FileReceipts(string path) : IReceiptWriter
{
    public void Write(string text)
    {
        File.WriteAllText(path, text);
    }
}`,
      output: `Paid 250
File says: Paid 400`,
    },
    { type: 'h', text: { en: 'Example 4: Rules with clear answers', gu: 'ઉદાહરણ 4: સ્પષ્ટ જવાબવાળા નિયમ' } },
    {
      type: 'p',
      text: {
        en: 'A member may hold only two books. The Domain checks the rule, the use case returns a clear answer, and no database or web server is needed to try it.',
        gu: 'સભ્ય ફક્ત બે પુસ્તક રાખી શકે. Domain નિયમ તપાસે છે, use case સ્પષ્ટ જવાબ આપે છે, અને અજમાવવા કોઈ database કે web server જોઈતું નથી.',
      },
    },
    {
      type: 'code',
      code: `var members = new FakeMembers();
var useCase = new LendToMember(members);

string[] wanted = ["Maths", "Science", "History"];

foreach (string book in wanted)
{
    Console.WriteLine(useCase.Run(1, book));
}

class Member(string name)
{
    private const int Limit = 2;
    private readonly List<string> books = [];

    public string Name { get; } = name;

    public bool TryTake(string book)
    {
        if (books.Count >= Limit)
        {
            return false;
        }

        books.Add(book);
        return true;
    }
}

interface IMemberRepository
{
    Member? Find(int id);
}

class LendToMember(IMemberRepository members)
{
    public string Run(int memberId, string book)
    {
        var member = members.Find(memberId);
        if (member is null)
        {
            return "Member not found";
        }

        return member.TryTake(book)
            ? $"{member.Name} took {book}"
            : $"Limit reached, {book} not given";
    }
}

class FakeMembers : IMemberRepository
{
    private readonly Member asha = new("Asha");

    public Member? Find(int id)
    {
        return id == 1 ? asha : null;
    }
}`,
      output: `Asha took Maths
Asha took Science
Limit reached, History not given`,
    },
    { type: 'h', text: { en: 'Example 5: The layers in a web API', gu: 'ઉદાહરણ 5: Web API માં layers' } },
    {
      type: 'p',
      text: {
        en: 'All layers are in one file here only to see them together. In a real solution each comment marks a separate project.',
        gu: 'બધી layer સાથે જોવા માટે જ અહીં એક file માં છે. સાચા solution માં દરેક comment વાળો ભાગ અલગ project હોય.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web

// API layer
var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<IBookRepository, InMemoryBookRepository>();
builder.Services.AddScoped<BorrowBook>();
var app = builder.Build();

app.MapPost("/books/{id:int}/borrow", async (int id, BorrowBook useCase, CancellationToken token) =>
{
    var result = await useCase.RunAsync(id, token);

    return result switch
    {
        BorrowResult.Borrowed => Results.Ok(),
        BorrowResult.NotFound => Results.NotFound(),
        _ => Results.Conflict()
    };
});

app.Run();

// Domain layer
class Book
{
    public bool IsBorrowed { get; private set; }

    public bool Borrow()
    {
        if (IsBorrowed)
        {
            return false;
        }

        IsBorrowed = true;
        return true;
    }
}

// Application layer
enum BorrowResult
{
    Borrowed,
    NotFound,
    NotAvailable
}

interface IBookRepository
{
    Task<Book?> FindAsync(int id, CancellationToken token);
}

class BorrowBook(IBookRepository repository)
{
    public async Task<BorrowResult> RunAsync(int id, CancellationToken token)
    {
        var book = await repository.FindAsync(id, token);
        if (book is null)
        {
            return BorrowResult.NotFound;
        }

        return book.Borrow() ? BorrowResult.Borrowed : BorrowResult.NotAvailable;
    }
}

// Infrastructure layer
class InMemoryBookRepository : IBookRepository
{
    private readonly Dictionary<int, Book> books = new() { [1] = new Book() };

    public Task<Book?> FindAsync(int id, CancellationToken token)
    {
        return Task.FromResult(books.GetValueOrDefault(id));
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The use case does not know about HTTP. The API turns its answer into 200, 404 or 409.', gu: 'Use case ને HTTP ની ખબર નથી. API તેના જવાબને 200, 404 કે 409 માં બદલે છે.' },
        { en: 'To use a real database, only the repository registration and class change.', gu: 'સાચું database વાપરવા ફક્ત repository નું registration અને class બદલાય.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'What is the main benefit of clean architecture?', gu: 'Clean architecture નો મુખ્ય ફાયદો શું છે?' },
      a: {
        en: 'Business rules do not depend on frameworks or databases, so they are easy to test and the outer tools can be replaced.',
        gu: 'Business ના નિયમ framework કે database પર આધારિત નથી, એટલે test કરવા સહેલા અને બહારના સાધન બદલી શકાય.',
      },
    },
    {
      q: { en: 'Where do you put the repository interface and its implementation?', gu: 'Repository interface અને તેનું implementation ક્યાં મૂકાય?' },
      a: {
        en: 'The interface goes in the Application or Domain layer and the implementation goes in Infrastructure. This is Dependency Inversion.',
        gu: 'Interface Application કે Domain layer માં અને implementation Infrastructure માં. આ Dependency Inversion છે.',
      },
    },
  ],
};

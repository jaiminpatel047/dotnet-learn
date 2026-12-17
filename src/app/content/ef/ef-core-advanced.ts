import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ef-core-advanced',
  title: { en: 'EF Core in Depth', gu: 'EF Core ઊંડાણમાં' },
  summary: {
    en: 'Tracking modes, N+1, split and compiled queries, interceptors, query filters, concurrency and bulk operations.',
    gu: 'Tracking modes, N+1, split અને compiled queries, interceptors, query filters, concurrency અને bulk operations.',
  },
  difficulty: 'Hard',
  minutes: 35,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'You already know CRUD and relationships. This lesson is about controlling **what EF Core does for you**: what it remembers, what SQL it sends, and how you can step into that process.',
        gu: 'CRUD અને relationships તમે જાણો છો. આ lesson **EF Core તમારા માટે જે કરે છે** તેના control વિશે છે: તે શું યાદ રાખે છે, કયું SQL મોકલે છે, અને તમે તેમાં વચ્ચે કેવી રીતે આવી શકો.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Feature', gu: 'Feature' },
        { en: 'Use', gu: 'ઉપયોગ' },
      ],
      rows: [
        [{ en: '`AsNoTracking`', gu: '`AsNoTracking`' }, { en: 'Read-only data, less memory and work.', gu: 'ફક્ત વાંચવાનો data, ઓછી memory અને ઓછું કામ.' }],
        [{ en: '`AsNoTrackingWithIdentityResolution`', gu: '`AsNoTrackingWithIdentityResolution`' }, { en: 'No tracking, but one object per database row.', gu: 'Tracking નહીં, પણ database ની એક row માટે એક object.' }],
        [{ en: '`AsSplitQuery`', gu: '`AsSplitQuery`' }, { en: 'Load collections with separate queries.', gu: 'Collections અલગ queries થી load કરો.' }],
        [{ en: '`EF.CompileQuery`', gu: '`EF.CompileQuery`' }, { en: 'Prepare a very frequent query once.', gu: 'ખૂબ વારંવાર ચાલતી query એક વાર તૈયાર કરો.' }],
        [{ en: 'Interceptor', gu: 'Interceptor' }, { en: 'Run your code around commands or `SaveChanges`.', gu: 'Commands કે `SaveChanges` ની આસપાસ તમારો code.' }],
        [{ en: 'Global query filter', gu: 'Global query filter' }, { en: 'A `WHERE` added to every query of an entity.', gu: 'Entity ની દરેક query માં ઉમેરાતું `WHERE`.' }],
        [{ en: 'Value converter', gu: 'Value converter' }, { en: 'Change the type between C# and the column.', gu: 'C# અને column વચ્ચે type બદલવો.' }],
        [{ en: 'Concurrency token', gu: 'Concurrency token' }, { en: 'Detect that someone else changed the row.', gu: 'બીજાએ row બદલી છે તે પકડવું.' }],
        [{ en: '`ExecuteUpdate` / `ExecuteDelete`', gu: '`ExecuteUpdate` / `ExecuteDelete`' }, { en: 'Change many rows with one SQL statement.', gu: 'એક SQL statement થી ઘણી rows બદલો.' }],
      ],
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Most "EF Core is slow" complaints are really too many queries, too many columns or too much tracking. Most "data was overwritten" complaints are a missing concurrency token.',
        gu: '"EF Core ધીમું છે" ની મોટાભાગની ફરિયાદો ખરેખર વધુ પડતી queries, વધુ columns કે વધુ tracking હોય છે. "Data ભૂંસાઈ ગયો" ની મોટાભાગની ફરિયાદો concurrency token ન હોવાથી હોય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'The change tracker is a shop assistant who notes every item you touch, so the bill is correct at the end. If you are only looking, that note-taking is wasted. **N+1** is going to the market once for the shopping list and then once again for every single item on it.',
        gu: 'Change tracker એવો shop assistant છે જે તમે અડો તે દરેક વસ્તુ નોંધે છે, જેથી છેલ્લે bill સાચું બને. તમે ફક્ત જોતા હો તો તે નોંધ નકામી છે. **N+1** એટલે યાદી લેવા એક વાર બજાર જવું અને પછી યાદીની દરેક વસ્તુ માટે ફરી ફરી જવું.',
      },
    },
    { type: 'h', text: { en: 'How change tracking works', gu: 'Change tracking કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A tracking query keeps a copy of the original values of every entity.', gu: 'Tracking query દરેક entity ની મૂળ values ની નકલ રાખે છે.' },
        { en: '`SaveChanges` compares current values with that copy and builds `UPDATE` statements for changed columns only.', gu: '`SaveChanges` હાલની values તે નકલ સાથે સરખાવે છે અને ફક્ત બદલાયેલા columns માટે `UPDATE` બનાવે છે.' },
        { en: 'A projection with `Select` into a DTO is never tracked and fetches only the needed columns.', gu: '`Select` થી DTO માં projection કદી track થતું નથી અને ફક્ત જરૂરી columns લાવે છે.' },
        { en: 'With two collection `Include`s, one SQL join can multiply rows (**cartesian explosion**). `AsSplitQuery` avoids it but uses more round trips, and the data may change between them.', gu: 'બે collection `Include` હોય તો એક SQL join rows ગુણાકાર કરી શકે (**cartesian explosion**). `AsSplitQuery` તે ટાળે છે પણ વધુ round trips લે છે, અને તે વચ્ચે data બદલાઈ શકે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'GET endpoints: project with `Select`, or use `AsNoTracking`.', gu: 'GET endpoints: `Select` થી projection કરો, અથવા `AsNoTracking` વાપરો.' },
        { en: 'Edit endpoints: track, and protect with a concurrency token.', gu: 'Edit endpoints: track કરો, અને concurrency token થી રક્ષણ કરો.' },
        { en: 'Many rows with the same change: `ExecuteUpdate` or `ExecuteDelete`.', gu: 'ઘણી rows માં એક જ ફેરફાર: `ExecuteUpdate` કે `ExecuteDelete`.' },
        { en: 'Compiled queries: only for hot paths, after measuring.', gu: 'Compiled queries: ફક્ત વારંવાર ચાલતા ભાગમાં, માપ્યા પછી.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Calling the database inside a `foreach` over query results (**N+1**), also through lazy loading.', gu: 'Query result પરના `foreach` ની અંદર database call કરવો (**N+1**), lazy loading મારફતે પણ.' },
        { en: 'Expecting `ExecuteUpdate` to update tracked objects or to call `SaveChanges` interceptors. It does neither.', gu: '`ExecuteUpdate` tracked objects update કરશે કે `SaveChanges` interceptors બોલાવશે એમ માનવું. તે બેમાંથી કંઈ કરતું નથી.' },
        { en: 'Using `IgnoreQueryFilters()` to show deleted rows and by mistake also removing the tenant filter.', gu: 'Delete થયેલી rows જોવા `IgnoreQueryFilters()` વાપરવું અને ભૂલથી tenant filter પણ કાઢી નાખવો.' },
        { en: 'One `DbContext` used by two threads at the same time. It is not thread-safe.', gu: 'એક `DbContext` બે threads એ એકસાથે વાપરવો. તે thread-safe નથી.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The examples are single-file programs for `dotnet run app.cs`. They need SQL Server LocalDB, and each one **deletes and recreates its own demo database**, so never put a real database name there.',
        gu: 'ઉદાહરણો `dotnet run app.cs` માટેના single-file programs છે. તેમને SQL Server LocalDB જોઈએ, અને દરેક **પોતાનો demo database delete કરીને ફરી બનાવે છે**, એટલે ત્યાં કદી સાચા database નું નામ ન લખો.',
      },
    },
    { type: 'h', text: { en: 'Example 1: The three tracking modes', gu: 'ઉદાહરણ 1: ત્રણ tracking modes' } },
    {
      type: 'p',
      text: {
        en: 'Two books have the same author. We check how many objects are tracked and whether both books share one author object.',
        gu: 'બે books ના લેખક એક જ છે. કેટલા objects track થયા અને બંને books એક જ author object વાપરે છે કે નહીં તે જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.*
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

using (var db = new Shop())
{
    db.Database.EnsureDeleted();
    db.Database.EnsureCreated();
    var author = new Author { Name = "Narsinh" };
    db.AddRange(new Book { Title = "One", Author = author }, new Book { Title = "Two", Author = author });
    db.SaveChanges();
}

Show("Tracking", q => q);
Show("NoTracking", q => q.AsNoTracking());
Show("Identity", q => q.AsNoTrackingWithIdentityResolution());

static void Show(string name, Func<IQueryable<Book>, IQueryable<Book>> mode)
{
    using var db = new Shop();
    var books = mode(db.Books.Include(b => b.Author)).ToList();
    var shared = ReferenceEquals(books[0].Author, books[1].Author);
    Console.WriteLine($"{name}: tracked={db.ChangeTracker.Entries().Count()}, sameAuthor={shared}");
}

class Author
{
    public int Id { get; set; }
    public required string Name { get; set; }
}

class Book
{
    public int Id { get; set; }
    public required string Title { get; set; }
    public Author Author { get; set; } = null!;
}

class Shop : DbContext
{
    public DbSet<Book> Books => Set<Book>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfTracking;Integrated Security=true;TrustServerCertificate=true");
    }
}`,
      output: `Tracking: tracked=3, sameAuthor=True
NoTracking: tracked=0, sameAuthor=False
Identity: tracked=0, sameAuthor=True`,
    },
    { type: 'h', text: { en: 'Example 2: Catch N+1 with an interceptor', gu: 'ઉદાહરણ 2: Interceptor થી N+1 પકડો' } },
    {
      type: 'p',
      text: {
        en: 'A `DbCommandInterceptor` counts the queries. With 3 teams, the loop sends 1 + 3 queries, `Include` sends 1 and a split query sends 2.',
        gu: '`DbCommandInterceptor` queries ગણે છે. 3 teams માટે loop 1 + 3 queries મોકલે છે, `Include` 1 અને split query 2.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.*
#:property PublishAot=false

using System.Data.Common;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;

var counter = new QueryCounter();

using (var db = new League(counter))
{
    db.Database.EnsureDeleted();
    db.Database.EnsureCreated();
    for (int i = 1; i <= 3; i++)
    {
        db.Add(new Team { Players = { new Player(), new Player() } });
    }
    db.SaveChanges();
}

Measure("N+1", db =>
{
    foreach (var team in db.Teams.ToList())
    {
        db.Entry(team).Collection(t => t.Players).Load();
    }
});
Measure("Include", db => db.Teams.Include(t => t.Players).ToList());
Measure("Split", db => db.Teams.Include(t => t.Players).AsSplitQuery().ToList());

void Measure(string name, Action<League> work)
{
    using var db = new League(counter);
    counter.Count = 0;
    work(db);
    Console.WriteLine($"{name}: {counter.Count} queries");
}

class QueryCounter : DbCommandInterceptor
{
    public int Count { get; set; }

    public override InterceptionResult<DbDataReader> ReaderExecuting(
        DbCommand command, CommandEventData eventData, InterceptionResult<DbDataReader> result)
    {
        Count++;
        return result;
    }
}

class Team
{
    public int Id { get; set; }
    public List<Player> Players { get; } = [];
}

class Player
{
    public int Id { get; set; }
}

class League(QueryCounter counter) : DbContext
{
    public DbSet<Team> Teams => Set<Team>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfQueries;Integrated Security=true;TrustServerCertificate=true")
               .AddInterceptors(counter);
    }
}`,
      output: `N+1: 4 queries
Include: 1 queries
Split: 2 queries`,
    },
    {
      type: 'p',
      text: {
        en: 'This counter only handles synchronous calls. A real interceptor also overrides `ReaderExecutingAsync`.',
        gu: 'આ counter ફક્ત synchronous calls પકડે છે. ખરો interceptor `ReaderExecutingAsync` પણ override કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Named query filters and a value converter', gu: 'ઉદાહરણ 3: નામ વાળા query filters અને value converter' } },
    {
      type: 'p',
      text: {
        en: 'EF Core 10 lets you give each filter a **name** and switch off only one. The converter saves the enum as readable text instead of a number.',
        gu: 'EF Core 10 માં દરેક filter ને **નામ** આપી શકાય અને ફક્ત એક બંધ કરી શકાય. Converter enum ને number ને બદલે વાંચી શકાય તેવા text તરીકે સાચવે છે.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.*
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

using (var db = new Office(tenantId: 1))
{
    db.Database.EnsureDeleted();
    db.Database.EnsureCreated();
    db.AddRange(
        new Ticket { TenantId = 1, Title = "Printer", Priority = Priority.High },
        new Ticket { TenantId = 1, Title = "Old", Priority = Priority.Low, IsDeleted = true },
        new Ticket { TenantId = 2, Title = "Other company", Priority = Priority.Low });
    db.SaveChanges();
}

using var office = new Office(tenantId: 1);

Print("Default", office.Tickets);
Print("With deleted", office.Tickets.IgnoreQueryFilters(["SoftDelete"]));

var stored = office.Database
    .SqlQueryRaw<string>("SELECT Priority AS Value FROM Tickets WHERE Title = 'Printer'")
    .ToList();
Console.WriteLine($"Column value: {stored[0]}");

static void Print(string label, IQueryable<Ticket> query)
{
    Console.WriteLine($"{label}: {string.Join(", ", query.OrderBy(t => t.Id).Select(t => t.Title))}");
}

enum Priority
{
    Low,
    High
}

class Ticket
{
    public int Id { get; set; }
    public int TenantId { get; set; }
    public required string Title { get; set; }
    public Priority Priority { get; set; }
    public bool IsDeleted { get; set; }
}

class Office(int tenantId) : DbContext
{
    private readonly int tenantId = tenantId;

    public DbSet<Ticket> Tickets => Set<Ticket>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfFilters;Integrated Security=true;TrustServerCertificate=true");
    }

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<Ticket>(ticket =>
        {
            ticket.HasQueryFilter("SoftDelete", t => !t.IsDeleted);
            ticket.HasQueryFilter("Tenant", t => t.TenantId == tenantId);
            ticket.Property(t => t.Priority).HasConversion<string>().HasMaxLength(10);
        });
    }
}`,
      output: `Default: Printer
With deleted: Printer, Old
Column value: High`,
    },
    { type: 'h', text: { en: 'Example 4: Concurrency token', gu: 'ઉદાહરણ 4: Concurrency token' } },
    {
      type: 'p',
      text: {
        en: 'Two users open the same product. The second save fails, because the `rowversion` it read is old. Then we reload the database values and try again.',
        gu: 'બે users એક જ product ખોલે છે. બીજો save નિષ્ફળ જાય છે, કારણ કે તેણે વાંચેલું `rowversion` જૂનું છે. પછી database ની values reload કરીને ફરી પ્રયત્ન કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.*
#:property PublishAot=false

using System.ComponentModel.DataAnnotations;
using Microsoft.EntityFrameworkCore;

using (var db = new Store())
{
    db.Database.EnsureDeleted();
    db.Database.EnsureCreated();
    db.Add(new Product { Name = "Fan", Stock = 10 });
    db.SaveChanges();
}

using var first = new Store();
using var second = new Store();

var a = first.Products.Single();
var b = second.Products.Single();

a.Stock -= 3;
first.SaveChanges();

b.Stock -= 5;
try
{
    second.SaveChanges();
}
catch (DbUpdateConcurrencyException ex)
{
    Console.WriteLine("Conflict detected");

    ex.Entries.Single().Reload();
    Console.WriteLine($"Database stock now: {b.Stock}");

    b.Stock -= 5;
    second.SaveChanges();
}

Console.WriteLine($"Final stock: {b.Stock}");

class Product
{
    public int Id { get; set; }
    public required string Name { get; set; }
    public int Stock { get; set; }

    [Timestamp]
    public byte[] Version { get; set; } = [];
}

class Store : DbContext
{
    public DbSet<Product> Products => Set<Product>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfConcurrency;Integrated Security=true;TrustServerCertificate=true");
    }
}`,
      output: `Conflict detected
Database stock now: 7
Final stock: 2`,
    },
    {
      type: 'p',
      text: {
        en: 'In a Web API, send the version to the client, set it back as the original value on update, and answer **409 Conflict** when it does not match.',
        gu: 'Web API માં version client ને મોકલો, update વખતે તેને original value તરીકે પાછું મૂકો, અને મેળ ન ખાય તો **409 Conflict** આપો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Bulk operations and a compiled query', gu: 'ઉદાહરણ 5: Bulk operations અને compiled query' } },
    {
      type: 'p',
      text: {
        en: 'A month-end job: add interest and remove closed accounts without loading them. Notice that an object loaded earlier still shows the old value.',
        gu: 'મહિનાના અંતનું કામ: accounts load કર્યા વગર વ્યાજ ઉમેરો અને બંધ accounts કાઢો. જુઓ કે પહેલાં load કરેલો object હજી જૂની value બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.*
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

var byOwner = EF.CompileQuery((Ledger db, string owner) =>
    db.Accounts.AsNoTracking().Single(x => x.Owner == owner));

using var ledger = new Ledger();
ledger.Database.EnsureDeleted();
ledger.Database.EnsureCreated();
ledger.AddRange(
    new Account { Owner = "Asha", Balance = 1000 },
    new Account { Owner = "Ravi", Balance = 2000 },
    new Account { Owner = "Old", Balance = 0, Closed = true });
ledger.SaveChanges();

var asha = ledger.Accounts.Single(x => x.Owner == "Asha");

int updated = ledger.Accounts
    .Where(x => !x.Closed)
    .ExecuteUpdate(s => s.SetProperty(x => x.Balance, x => x.Balance + 50));

int deleted = ledger.Accounts.Where(x => x.Closed).ExecuteDelete();

Console.WriteLine($"Updated {updated}, deleted {deleted}");
Console.WriteLine($"Tracked object: {asha.Balance:0}");
Console.WriteLine($"Database: {byOwner(ledger, "Asha").Balance:0}");
Console.WriteLine($"Database: {byOwner(ledger, "Ravi").Balance:0}");

class Account
{
    public int Id { get; set; }
    public required string Owner { get; set; }

    [Microsoft.EntityFrameworkCore.Precision(18, 2)]
    public decimal Balance { get; set; }

    public bool Closed { get; set; }
}

class Ledger : DbContext
{
    public DbSet<Account> Accounts => Set<Account>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfBulk;Integrated Security=true;TrustServerCertificate=true");
    }
}`,
      output: `Updated 2, deleted 1
Tracked object: 1000
Database: 1050
Database: 2050`,
    },
    {
      type: 'list',
      items: [
        { en: 'Each `Execute` call runs immediately, in its own transaction. Wrap them in one transaction if they must succeed together.', gu: 'દરેક `Execute` call તરત અને પોતાના transaction માં ચાલે છે. બંને સાથે સફળ થવા જોઈએ તો એક transaction માં મૂકો.' },
        { en: 'For large inserts use `SqlBulkCopy`; EF Core has no bulk insert of this kind.', gu: 'મોટા inserts માટે `SqlBulkCopy` વાપરો; EF Core માં આ પ્રકારનું bulk insert નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Turn on SQL logging while developing and read what EF Core sends. `ToQueryString()` shows the SQL of one query.',
        gu: 'Development વખતે SQL logging ચાલુ કરો અને EF Core શું મોકલે છે તે વાંચો. `ToQueryString()` એક query નું SQL બતાવે છે.',
      },
    },
  ],
  questions: [],
};

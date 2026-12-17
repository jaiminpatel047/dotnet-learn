import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ef-core-intro',
  title: { en: 'Introduction to EF Core', gu: 'EF Core નો પરિચય' },
  summary: {
    en: 'Work with a database using C# classes.',
    gu: 'C# class વાપરીને database સાથે કામ કરો.',
  },
  difficulty: 'Medium',
  minutes: 24,
  blocks: [
    {
      type: 'p',
      text: {
        en: '**Entity Framework Core (EF Core)** is an **ORM** (Object Relational Mapper). You write C#, and it writes the SQL for you.',
        gu: '**Entity Framework Core (EF Core)** એ **ORM** (Object Relational Mapper) છે. તમે C# લખો છો અને SQL તે તમારા વતી લખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'Without an ORM you write SQL as text, send it, and copy every column into your objects by hand. A spelling mistake shows up only when the program runs. With EF Core the compiler checks your property names, and the copying is automatic.',
        gu: 'ORM વગર તમે SQL ને લખાણ તરીકે લખો, મોકલો અને દરેક column હાથથી object માં ભરો. Spelling ની ભૂલ program ચાલે ત્યારે જ દેખાય. EF Core માં compiler property ના નામ તપાસે છે અને ભરવાનું કામ આપમેળે થાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like a **translator**. You speak C#, the database speaks SQL, and EF Core translates between you.',
        gu: 'તે **દુભાષિયા** જેવું છે. તમે C# બોલો, database SQL બોલે અને EF Core બંને વચ્ચે ભાષાંતર કરે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'C#', gu: 'C#' },
        { en: 'Database', gu: 'Database' },
      ],
      rows: [
        [{ en: 'Class (entity)', gu: 'Class (entity)' }, { en: 'Table', gu: 'Table' }],
        [{ en: 'Property', gu: 'Property' }, { en: 'Column', gu: 'Column' }],
        [{ en: 'Object', gu: 'Object' }, { en: 'Row', gu: 'Row' }],
        [{ en: 'DbContext', gu: 'DbContext' }, { en: 'A working session with the database', gu: 'Database સાથેનું કામકાજનું session' }],
      ],
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'કેવી રીતે કામ કરે, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: 'Write a class for each table. A property named `Id` becomes the primary key.', gu: 'દરેક table માટે class લખો. `Id` નામની property primary key બને છે.' },
        { en: 'Write a `DbContext` class with a `DbSet` for each table.', gu: 'દરેક table માટે `DbSet` વાળી `DbContext` class લખો.' },
        { en: 'Tell it which database to use, with a **connection string**.', gu: '**Connection string** વડે તેને કયો database વાપરવો તે કહો.' },
        { en: 'Write a query with LINQ.', gu: 'LINQ વડે query લખો.' },
        { en: 'EF Core turns it into SQL, runs it, and turns the rows back into objects.', gu: 'EF Core તેને SQL માં ફેરવે, ચલાવે અને rows ને પાછી object માં ફેરવે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The query does not go to the database while you are building it. It runs when you call something like `ToListAsync`. This is **deferred execution**.',
        gu: 'Query બનાવતી વખતે તે database પાસે જતી નથી. `ToListAsync` જેવું call કરો ત્યારે ચાલે છે. આને **deferred execution** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Setup in a project', gu: 'Project માં setup' } },
    {
      type: 'code',
      code: `dotnet add package Microsoft.EntityFrameworkCore.SqlServer`,
    },
    {
      type: 'code',
      code: `builder.Services.AddDbContext<SchoolDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("Default")));`,
    },
    {
      type: 'tip',
      text: {
        en: '`AddDbContext` registers the context as **scoped**: one per request. A `DbContext` is not thread safe, so do not run two queries on it at the same time.',
        gu: '`AddDbContext` context ને **scoped** તરીકે register કરે છે: દરેક request દીઠ એક. `DbContext` thread safe નથી, એટલે તેના પર એકસાથે બે query ન ચલાવો.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'EF Core is a good choice for most business apps: saving, reading and updating records. For a very heavy report with special SQL, you can write the SQL yourself with `FromSql` or use a lighter library such as **Dapper**.',
        gu: 'મોટા ભાગની business app માટે EF Core સારી પસંદગી છે: record save કરવા, વાંચવા અને બદલવા. ખાસ SQL વાળા બહુ ભારે report માટે `FromSql` થી પોતે SQL લખી શકો અથવા **Dapper** જેવી હળવી library વાપરી શકો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Calling `ToListAsync` first and filtering afterwards. The whole table comes into memory.', gu: 'પહેલાં `ToListAsync` કરીને પછી filter કરવું. આખું table memory માં આવે છે.' },
        { en: 'Forgetting `await` on an async database call.', gu: 'Async database call પર `await` ભૂલવું.' },
        { en: 'Adding an object and forgetting `SaveChangesAsync`. Nothing is saved.', gu: 'Object ઉમેરીને `SaveChangesAsync` ભૂલવું. કંઈ save થતું નથી.' },
        { en: 'Keeping one `DbContext` alive for a very long time. Make it, use it, throw it away.', gu: 'એક `DbContext` ને લાંબો સમય જીવતો રાખવો. બનાવો, વાપરો અને છોડી દો.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The examples use **LocalDB**, a small SQL Server for development on Windows that comes with Visual Studio. Each example **deletes and creates again** a practice database named `LearnEfIntro`, so use this style only for practice.',
        gu: 'ઉદાહરણો **LocalDB** વાપરે છે, જે Windows પર development માટેનું નાનું SQL Server છે અને Visual Studio સાથે આવે છે. દરેક ઉદાહરણ `LearnEfIntro` નામનો practice database **કાઢીને ફરી બનાવે** છે, એટલે આ રીત ફક્ત practice માટે વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Save your first rows', gu: 'ઉદાહરણ 1: પહેલી rows save કરો' } },
    {
      type: 'p',
      text: {
        en: 'We create the database, add two students and count them.',
        gu: 'Database બનાવી, બે વિદ્યાર્થી ઉમેરી તેમની ગણતરી કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.0
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

using var db = new SchoolDbContext();
await db.Database.EnsureDeletedAsync();
await db.Database.EnsureCreatedAsync();

db.Students.Add(new Student { Name = "Asha", Marks = 85 });
db.Students.Add(new Student { Name = "Ravi", Marks = 62 });
int saved = await db.SaveChangesAsync();

Console.WriteLine($"Rows saved: {saved}");
Console.WriteLine($"Students: {await db.Students.CountAsync()}");

public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Marks { get; set; }
}

public class SchoolDbContext : DbContext
{
    public DbSet<Student> Students => Set<Student>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfIntro;Trusted_Connection=True");
    }
}`,
      output: `Rows saved: 2
Students: 2`,
    },
    {
      type: 'list',
      items: [
        { en: '`Add` only notes that the object is new. `SaveChangesAsync` sends it to the database.', gu: '`Add` ફક્ત નોંધે છે કે object નવો છે. `SaveChangesAsync` તેને database માં મોકલે છે.' },
        { en: '`OnConfiguring` is a simple way to give the connection in a console program.', gu: 'Console program માં connection આપવાની સાદી રીત `OnConfiguring` છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 2: Filter and sort', gu: 'ઉદાહરણ 2: Filter અને sort' } },
    {
      type: 'p',
      text: {
        en: 'We ask only for students with 60 or more marks, highest first.',
        gu: 'ફક્ત 60 કે વધુ ગુણ વાળા વિદ્યાર્થી, સૌથી વધુ ગુણ પહેલા, માંગીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.0
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

using var db = new SchoolDbContext();
await db.Database.EnsureDeletedAsync();
await db.Database.EnsureCreatedAsync();

db.Students.AddRange(
    new Student { Name = "Asha", Marks = 85 },
    new Student { Name = "Ravi", Marks = 42 },
    new Student { Name = "Meena", Marks = 91 });
await db.SaveChangesAsync();

var passed = await db.Students
    .Where(s => s.Marks >= 60)
    .OrderByDescending(s => s.Marks)
    .ToListAsync();

foreach (var student in passed)
{
    Console.WriteLine($"{student.Name}: {student.Marks}");
}

public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Marks { get; set; }
}

public class SchoolDbContext : DbContext
{
    public DbSet<Student> Students => Set<Student>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfIntro;Trusted_Connection=True");
    }
}`,
      output: `Meena: 91
Asha: 85`,
    },
    {
      type: 'p',
      text: {
        en: 'The filter and the sort happen inside the database. Only the two matching rows travel to your program.',
        gu: 'Filter અને sort database ની અંદર થાય છે. ફક્ત મળતી બે rows તમારા program સુધી આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Ask for one answer', gu: 'ઉદાહરણ 3: એક જ જવાબ માંગો' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes you need one row or one number, not a list.',
        gu: 'ક્યારેક list નહીં, પણ એક row કે એક સંખ્યા જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.0
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

using var db = new SchoolDbContext();
await db.Database.EnsureDeletedAsync();
await db.Database.EnsureCreatedAsync();

db.Students.AddRange(
    new Student { Name = "Asha", Marks = 80 },
    new Student { Name = "Ravi", Marks = 40 });
await db.SaveChangesAsync();

var ravi = await db.Students.FirstOrDefaultAsync(s => s.Name == "Ravi");
var kiran = await db.Students.FirstOrDefaultAsync(s => s.Name == "Kiran");
bool anyFailed = await db.Students.AnyAsync(s => s.Marks < 35);
double average = await db.Students.AverageAsync(s => s.Marks);
var names = await db.Students.OrderBy(s => s.Name).Select(s => s.Name).ToListAsync();

Console.WriteLine(ravi?.Marks);
Console.WriteLine(kiran is null ? "Kiran not found" : "Kiran found");
Console.WriteLine(anyFailed);
Console.WriteLine(average);
Console.WriteLine(string.Join(", ", names));

public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Marks { get; set; }
}

public class SchoolDbContext : DbContext
{
    public DbSet<Student> Students => Set<Student>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfIntro;Trusted_Connection=True");
    }
}`,
      output: `40
Kiran not found
False
60
Asha, Ravi`,
    },
    {
      type: 'list',
      items: [
        { en: '`FirstOrDefaultAsync` gives `null` when nothing matches, so check before you use it.', gu: 'કંઈ ન મળે તો `FirstOrDefaultAsync` `null` આપે છે, એટલે વાપરતા પહેલાં તપાસો.' },
        { en: '`Select` takes only the column you need.', gu: '`Select` ફક્ત જોઈતું column લે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: See the SQL', gu: 'ઉદાહરણ 4: SQL જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`ToQueryString` shows the SQL that EF Core will send. It does not connect to the database.',
        gu: 'EF Core જે SQL મોકલશે તે `ToQueryString` બતાવે છે. તે database સાથે connect થતું નથી.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.0
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

using var db = new SchoolDbContext();

var query = db.Students.Where(s => s.Marks >= 80);
query = query.OrderBy(s => s.Name);

Console.WriteLine(query.ToQueryString());

public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Marks { get; set; }
}

public class SchoolDbContext : DbContext
{
    public DbSet<Student> Students => Set<Student>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfIntro;Trusted_Connection=True");
    }
}`,
      output: `SELECT [s].[Id], [s].[Marks], [s].[Name]
FROM [Students] AS [s]
WHERE [s].[Marks] >= 80
ORDER BY [s].[Name]`,
    },
    {
      type: 'p',
      text: {
        en: 'The two C# lines became **one** SQL query. This is deferred execution: you build in steps, and it runs once.',
        gu: 'C# ની બે line **એક** SQL query બની. આ deferred execution છે: તમે પગલાંમાં બનાવો અને તે એક જ વાર ચાલે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A toppers API', gu: 'ઉદાહરણ 5: Toppers API' } },
    {
      type: 'p',
      text: {
        en: 'A realistic app: the context comes through DI, sample rows are added at start, and an endpoint returns the toppers.',
        gu: 'વાસ્તવિક app: context DI થી મળે છે, શરૂઆતમાં નમૂનાની rows ઉમેરાય છે અને endpoint toppers પાછા આપે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.0
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddDbContext<SchoolDbContext>(options =>
    options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfIntro;Trusted_Connection=True"));

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<SchoolDbContext>();
    await db.Database.EnsureDeletedAsync();
    await db.Database.EnsureCreatedAsync();
    db.Students.AddRange(
        new Student { Name = "Asha", Marks = 85 },
        new Student { Name = "Ravi", Marks = 62 },
        new Student { Name = "Meena", Marks = 91 });
    await db.SaveChangesAsync();
}

app.MapGet("/toppers", async (SchoolDbContext db) =>
    await db.Students
        .Where(s => s.Marks >= 80)
        .OrderByDescending(s => s.Marks)
        .Select(s => new { s.Name, s.Marks })
        .ToListAsync());

app.Run();

public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int Marks { get; set; }
}

public class SchoolDbContext(DbContextOptions<SchoolDbContext> options) : DbContext(options)
{
    public DbSet<Student> Students => Set<Student>();
}`,
      output: `GET /toppers
200 OK
[{"name":"Meena","marks":91},{"name":"Asha","marks":85}]`,
    },
    {
      type: 'list',
      items: [
        { en: 'At start there is no request, so we make a scope by hand to get the context.', gu: 'શરૂઆતમાં કોઈ request નથી, એટલે context મેળવવા હાથથી scope બનાવીએ છીએ.' },
        { en: 'In a real project the connection string lives in configuration, and tables are made with **migrations**, the topic of the next lesson.', gu: 'ખરા project માં connection string configuration માં રહે છે અને table **migrations** થી બને છે, જે પછીના પાઠનો વિષય છે.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'What is a `DbContext`?', gu: '`DbContext` શું છે?' },
      a: {
        en: 'The main EF Core class for talking to the database. It runs queries, tracks changes and saves them.',
        gu: 'Database સાથે વાત કરવાની EF Core ની મુખ્ય class. તે query ચલાવે, ફેરફાર પર નજર રાખે અને save કરે.',
      },
    },
    {
      q: { en: 'Difference between `IQueryable` and `IEnumerable`?', gu: '`IQueryable` અને `IEnumerable` માં ફરક?' },
      a: {
        en: 'With `IQueryable` the filter becomes SQL and runs in the database. With `IEnumerable` the data is already coming into memory and is filtered there.',
        gu: '`IQueryable` માં filter SQL બનીને database માં ચાલે છે. `IEnumerable` માં data memory માં આવે છે અને ત્યાં filter થાય છે.',
      },
    },
  ],
};

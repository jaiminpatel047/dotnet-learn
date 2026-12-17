import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ef-core-crud-migrations',
  title: { en: 'CRUD and migrations', gu: 'CRUD અને migrations' },
  summary: {
    en: 'Add, read, update and delete data, and grow your tables safely.',
    gu: 'Data ઉમેરો, વાંચો, બદલો, કાઢો અને table સલામત રીતે બદલો.',
  },
  difficulty: 'Medium',
  minutes: 26,
  blocks: [
    {
      type: 'p',
      text: {
        en: '**CRUD** means the four basic jobs with data: **Create, Read, Update, Delete**. A **migration** is a file that records a change in your database design.',
        gu: '**CRUD** એટલે data સાથેનાં ચાર મૂળ કામ: **Create, Read, Update, Delete**. **Migration** એ file છે જેમાં database design નો ફેરફાર નોંધાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need migrations?', gu: 'Migrations ની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'Your classes change as the app grows. Today a `Student` has a name; tomorrow also a phone number. The database must change in the same way, on your computer, on your friend\'s computer and on the live server, **without losing data**. Migrations record each step so that every database can follow the same steps.',
        gu: 'App મોટી થાય તેમ classes બદલાય છે. આજે `Student` માં નામ છે, કાલે phone number પણ. Database પણ એ જ રીતે બદલાવો જોઈએ, તમારા computer પર, મિત્રના computer પર અને live server પર, **data ગુમાવ્યા વગર**. Migrations દરેક પગલું નોંધે છે, જેથી દરેક database એ જ પગલાં અનુસરી શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A migration is like a **diary of building work** on a house: first the foundation, then a new room, in order.',
        gu: 'Migration ઘરના **બાંધકામની ડાયરી** જેવું છે: પહેલાં પાયો, પછી નવો રૂમ, ક્રમ પ્રમાણે.',
      },
    },
    { type: 'h', text: { en: 'Migration steps', gu: 'Migration નાં પગલાં' } },
    {
      type: 'code',
      code: `dotnet tool install --global dotnet-ef
dotnet add package Microsoft.EntityFrameworkCore.Design

dotnet ef migrations add InitialCreate
dotnet ef database update`,
    },
    {
      type: 'p',
      text: {
        en: 'The first command pair installs the tools. `migrations add` writes the migration file, and `database update` applies it to the database. For the next change, edit the class and repeat with a new name:',
        gu: 'પહેલી બે command tools install કરે છે. `migrations add` migration file લખે છે અને `database update` તેને database પર લાગુ કરે છે. બીજા ફેરફાર માટે class બદલો અને નવા નામ સાથે ફરી કરો:',
      },
    },
    {
      type: 'code',
      code: `dotnet ef migrations add AddStudentPhone
dotnet ef database update`,
    },
    {
      type: 'list',
      items: [
        { en: 'Each migration has an `Up` method (make the change) and a `Down` method (undo it).', gu: 'દરેક migration માં `Up` method (ફેરફાર કરે) અને `Down` method (પાછો ફેરવે) હોય છે.' },
        { en: 'The database keeps a list of applied migrations in the table `__EFMigrationsHistory`.', gu: 'લાગુ થયેલી migrations ની list database `__EFMigrationsHistory` table માં રાખે છે.' },
        { en: 'Read the generated file before applying it. A renamed property can appear as drop and add, which loses data.', gu: 'લાગુ કરતા પહેલાં બનેલી file વાંચો. Property નું નામ બદલ્યું હોય તો drop અને add દેખાઈ શકે, જેનાથી data જાય.' },
      ],
    },
    { type: 'h', text: { en: 'How saving works: change tracking', gu: 'Save કેવી રીતે થાય: change tracking' } },
    {
      type: 'p',
      text: {
        en: 'EF Core remembers the objects it loaded. This is **change tracking**. When you call `SaveChangesAsync`, it sends only the changes, inside one transaction. Each object has a **state**:',
        gu: 'EF Core પોતે load કરેલા object યાદ રાખે છે. આને **change tracking** કહે છે. `SaveChangesAsync` call કરો ત્યારે તે ફક્ત ફેરફાર મોકલે છે, અને તે પણ એક transaction માં. દરેક object ની એક **state** હોય છે:',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'State', gu: 'State' },
        { en: 'On save', gu: 'Save વખતે' },
      ],
      rows: [
        [{ en: 'Added', gu: 'Added' }, { en: 'INSERT', gu: 'INSERT' }],
        [{ en: 'Modified', gu: 'Modified' }, { en: 'UPDATE', gu: 'UPDATE' }],
        [{ en: 'Deleted', gu: 'Deleted' }, { en: 'DELETE', gu: 'DELETE' }],
        [{ en: 'Unchanged', gu: 'Unchanged' }, { en: 'Nothing', gu: 'કંઈ નહીં' }],
        [{ en: 'Detached', gu: 'Detached' }, { en: 'Not tracked at all', gu: 'તેના પર નજર જ નથી' }],
      ],
    },
    { type: 'h', text: { en: 'When to use which way', gu: 'કઈ રીત ક્યારે વાપરવી' } },
    {
      type: 'p',
      text: {
        en: 'To change one record that has rules, load it, change it and save. To change **many rows with the same rule**, use `ExecuteUpdateAsync` or `ExecuteDeleteAsync`, which do not load the rows at all.',
        gu: 'નિયમો વાળો એક record બદલવો હોય તો load કરો, બદલો અને save કરો. **ઘણી rows એક જ નિયમથી** બદલવા `ExecuteUpdateAsync` અથવા `ExecuteDeleteAsync` વાપરો, જે rows load જ કરતા નથી.',
      },
    },
    {
      type: 'tip',
      text: {
        en: '`ExecuteUpdateAsync` and `ExecuteDeleteAsync` run directly in the database. They do not need `SaveChangesAsync` and do not update objects already in memory.',
        gu: '`ExecuteUpdateAsync` અને `ExecuteDeleteAsync` સીધા database માં ચાલે છે. તેમને `SaveChangesAsync` ની જરૂર નથી અને memory માં પહેલેથી રહેલા object બદલાતા નથી.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Not checking for `null` after looking for a record.', gu: 'Record શોધ્યા પછી `null` ન તપાસવું.' },
        { en: 'Forgetting the `Where` before `ExecuteDeleteAsync`. Every row is deleted.', gu: '`ExecuteDeleteAsync` પહેલાં `Where` ભૂલવું. બધી rows જતી રહે.' },
        { en: 'Editing a migration file that is already applied on another database. Add a new migration instead.', gu: 'બીજા database પર લાગુ થઈ ગયેલી migration file બદલવી. તેના બદલે નવી migration ઉમેરો.' },
        { en: 'Mixing `EnsureCreated` and migrations on one database. `EnsureCreated` is only for quick practice and tests.', gu: 'એક database પર `EnsureCreated` અને migrations ભેગાં કરવાં. `EnsureCreated` ફક્ત ઝડપી practice અને test માટે છે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The examples use **LocalDB** on Windows. Each one **deletes and creates again** a practice database named `LearnEfCrud`, so it uses `EnsureCreated` instead of migrations.',
        gu: 'ઉદાહરણો Windows પર **LocalDB** વાપરે છે. દરેક `LearnEfCrud` નામનો practice database **કાઢીને ફરી બનાવે** છે, એટલે migrations ને બદલે `EnsureCreated` વપરાયું છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Create', gu: 'ઉદાહરણ 1: Create' } },
    {
      type: 'p',
      text: {
        en: 'We add one student. After saving, the object has the id given by the database.',
        gu: 'એક વિદ્યાર્થી ઉમેરીએ છીએ. Save પછી object માં database એ આપેલો id આવી જાય છે.',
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

var student = new Student { Name = "Asha", Marks = 85 };
Console.WriteLine($"Before save: Id = {student.Id}");

db.Students.Add(student);
await db.SaveChangesAsync();

Console.WriteLine($"After save: Id = {student.Id}");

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
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfCrud;Trusted_Connection=True");
    }
}`,
      output: `Before save: Id = 0
After save: Id = 1`,
    },
    { type: 'h', text: { en: 'Example 2: Read', gu: 'ઉદાહરણ 2: Read' } },
    {
      type: 'p',
      text: {
        en: 'Three ways to read: by primary key, by a condition, and a count.',
        gu: 'વાંચવાની ત્રણ રીત: primary key થી, શરતથી અને ગણતરી.',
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
await db.SaveChangesAsync();
db.Students.Add(new Student { Name = "Ravi", Marks = 30 });
await db.SaveChangesAsync();

var second = await db.Students.FindAsync(2);
var missing = await db.Students.FindAsync(50);
var passed = await db.Students.Where(s => s.Marks >= 35).ToListAsync();

Console.WriteLine(second?.Name);
Console.WriteLine(missing is null);
Console.WriteLine(passed.Count);
Console.WriteLine(await db.Students.CountAsync());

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
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfCrud;Trusted_Connection=True");
    }
}`,
      output: `Ravi
True
1
2`,
    },
    {
      type: 'p',
      text: {
        en: '`FindAsync` first looks at objects already tracked and asks the database only if needed.',
        gu: '`FindAsync` પહેલાં tracked objects માં જુએ છે અને જરૂર પડે તો જ database ને પૂછે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Update and watch the state', gu: 'ઉદાહરણ 3: Update કરો અને state જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'We only change a property. EF Core notices it and writes the UPDATE by itself.',
        gu: 'આપણે ફક્ત property બદલીએ છીએ. EF Core તે નોંધે છે અને UPDATE જાતે લખે છે.',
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

var student = new Student { Name = "Asha", Marks = 85 };
db.Students.Add(student);
Console.WriteLine(db.Entry(student).State);

await db.SaveChangesAsync();
Console.WriteLine(db.Entry(student).State);

student.Marks = 90;
db.ChangeTracker.DetectChanges();
Console.WriteLine(db.Entry(student).State);

int changed = await db.SaveChangesAsync();
Console.WriteLine($"Rows changed: {changed}");
Console.WriteLine($"Rows changed again: {await db.SaveChangesAsync()}");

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
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfCrud;Trusted_Connection=True");
    }
}`,
      output: `Added
Unchanged
Modified
Rows changed: 1
Rows changed again: 0`,
    },
    {
      type: 'p',
      text: {
        en: 'No `Update` call was needed, because the object is tracked. The last save has nothing to do.',
        gu: 'Object tracked હોવાથી `Update` call કરવાની જરૂર ન પડી. છેલ્લા save પાસે કંઈ કામ નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Delete one and change many', gu: 'ઉદાહરણ 4: એક કાઢો અને ઘણી બદલો' } },
    {
      type: 'p',
      text: {
        en: 'First we delete one tracked object. Then we change and delete many rows directly in the database.',
        gu: 'પહેલાં એક tracked object કાઢીએ. પછી ઘણી rows સીધા database માં બદલીએ અને કાઢીએ.',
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

var asha = new Student { Name = "Asha", Marks = 85 };
db.Students.AddRange(
    asha,
    new Student { Name = "Ravi", Marks = 30 },
    new Student { Name = "Meena", Marks = 32 },
    new Student { Name = "Kiran", Marks = 0 });
await db.SaveChangesAsync();

db.Students.Remove(asha);
await db.SaveChangesAsync();

int removed = await db.Students
    .Where(s => s.Marks == 0)
    .ExecuteDeleteAsync();

int updated = await db.Students
    .Where(s => s.Marks < 35)
    .ExecuteUpdateAsync(setters => setters.SetProperty(s => s.Marks, s => s.Marks + 5));

Console.WriteLine($"Removed: {removed}, updated: {updated}");

var rows = await db.Students.AsNoTracking().OrderBy(s => s.Name).ToListAsync();

foreach (var row in rows)
{
    Console.WriteLine($"{row.Name}: {row.Marks}");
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
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfCrud;Trusted_Connection=True");
    }
}`,
      output: `Removed: 1, updated: 2
Meena: 37
Ravi: 35`,
    },
    {
      type: 'p',
      text: {
        en: 'We read with `AsNoTracking` to get fresh values from the database, not the old objects in memory.',
        gu: 'Memory ના જૂના object નહીં, પણ database ની તાજી values મેળવવા `AsNoTracking` થી વાંચીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A student CRUD API', gu: 'ઉદાહરણ 5: Student CRUD API' } },
    {
      type: 'p',
      text: {
        en: 'All four jobs behind HTTP endpoints, with `404` for a student that does not exist.',
        gu: 'ચારેય કામ HTTP endpoints પાછળ, અને ન હોય તેવા વિદ્યાર્થી માટે `404`.',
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
    options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfCrud;Trusted_Connection=True"));

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<SchoolDbContext>();
    await db.Database.EnsureDeletedAsync();
    await db.Database.EnsureCreatedAsync();
}

app.MapPost("/students", async (StudentInput input, SchoolDbContext db) =>
{
    var student = new Student { Name = input.Name, Marks = input.Marks };
    db.Students.Add(student);
    await db.SaveChangesAsync();
    return Results.Created($"/students/{student.Id}", student);
});

app.MapGet("/students/{id:int}", async (int id, SchoolDbContext db) =>
    await db.Students.FindAsync(id) is Student student ? Results.Ok(student) : Results.NotFound());

app.MapPut("/students/{id:int}", async (int id, StudentInput input, SchoolDbContext db) =>
{
    var student = await db.Students.FindAsync(id);

    if (student is null)
    {
        return Results.NotFound();
    }

    student.Name = input.Name;
    student.Marks = input.Marks;
    await db.SaveChangesAsync();
    return Results.NoContent();
});

app.MapDelete("/students/{id:int}", async (int id, SchoolDbContext db) =>
{
    int rows = await db.Students.Where(s => s.Id == id).ExecuteDeleteAsync();
    return rows == 0 ? Results.NotFound() : Results.NoContent();
});

app.Run();

public record StudentInput(string Name, int Marks);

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
      output: `POST /students {"name":"Asha","marks":85}
201 Created
{"id":1,"name":"Asha","marks":85}

PUT /students/1 {"name":"Asha","marks":90}
204 No Content

GET /students/1
200 OK
{"id":1,"name":"Asha","marks":90}

DELETE /students/1
204 No Content

GET /students/1
404 Not Found`,
    },
    {
      type: 'list',
      items: [
        { en: '`StudentInput` has no `Id`, so a client cannot choose or change the key.', gu: '`StudentInput` માં `Id` નથી, એટલે client key પસંદ કે બદલી શકતો નથી.' },
        { en: 'A real app also validates the input, as you saw in the validation lesson.', gu: 'ખરી app input ને validate પણ કરે, જે તમે validation ના પાઠમાં જોયું.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'What are the entity states in EF Core?', gu: 'EF Core માં entity states કયા છે?' },
      a: {
        en: '`Added`, `Unchanged`, `Modified`, `Deleted` and `Detached`. `SaveChangesAsync` uses them to decide which SQL to run.',
        gu: '`Added`, `Unchanged`, `Modified`, `Deleted` અને `Detached`. કયું SQL ચલાવવું તે `SaveChangesAsync` આના પરથી નક્કી કરે છે.',
      },
    },
    {
      q: { en: 'How should migrations be applied in production?', gu: 'Production માં migrations કેવી રીતે લાગુ કરવી?' },
      a: {
        en: 'Generate a SQL script with `dotnet ef migrations script --idempotent`, review it, and run it as a deployment step.',
        gu: '`dotnet ef migrations script --idempotent` થી SQL script બનાવો, તેને તપાસો અને deployment ના એક step તરીકે ચલાવો.',
      },
    },
  ],
};

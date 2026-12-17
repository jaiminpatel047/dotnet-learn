import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ef-core-relationships-performance',
  title: { en: 'EF Core relationships and performance', gu: 'EF Core relationships અને performance' },
  summary: {
    en: 'Connect tables and keep your queries fast.',
    gu: 'Table એકબીજા સાથે જોડો અને query ઝડપી રાખો.',
  },
  difficulty: 'Hard',
  minutes: 30,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'Tables are often connected. One classroom has many students. This is a **one-to-many** relationship.',
        gu: 'Table ઘણી વાર એકબીજા સાથે જોડાયેલા હોય છે. એક classroom માં ઘણા વિદ્યાર્થી હોય. આને **one-to-many** relationship કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need relationships?', gu: 'Relationships ની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'Writing the classroom name in every student row repeats the same text again and again. If the name changes, you must fix many rows. Instead, the classroom is stored once, and each student keeps only its id. That id is called a **foreign key**.',
        gu: 'દરેક વિદ્યાર્થીની row માં classroom નું નામ લખીએ તો એ જ લખાણ વારંવાર આવે. નામ બદલાય તો ઘણી rows સુધારવી પડે. તેના બદલે classroom એક જ વાર સચવાય અને દરેક વિદ્યાર્થી ફક્ત તેનો id રાખે. આ id ને **foreign key** કહે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Relationship', gu: 'Relationship' },
        { en: 'Real-life example', gu: 'રોજિંદું ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'One-to-one', gu: 'One-to-one' }, { en: 'One person, one passport', gu: 'એક વ્યક્તિ, એક passport' }],
        [{ en: 'One-to-many', gu: 'One-to-many' }, { en: 'One mother, many children', gu: 'એક માતા, ઘણા બાળકો' }],
        [{ en: 'Many-to-many', gu: 'Many-to-many' }, { en: 'Students and subjects', gu: 'વિદ્યાર્થીઓ અને વિષયો' }],
      ],
    },
    { type: 'h', text: { en: 'How EF Core sees them', gu: 'EF Core તેને કેવી રીતે સમજે' } },
    {
      type: 'list',
      items: [
        { en: 'A property of another entity type is a **navigation property**, for example `Student.ClassRoom`.', gu: 'બીજા entity type ની property **navigation property** કહેવાય, જેમ કે `Student.ClassRoom`.' },
        { en: '`ClassRoomId` is the foreign key. EF Core finds it by its name.', gu: '`ClassRoomId` foreign key છે. EF Core તેને નામ પરથી ઓળખે છે.' },
        { en: 'A list on both sides makes many-to-many. EF Core creates the middle table by itself.', gu: 'બંને બાજુ list હોય તો many-to-many બને. વચ્ચેનું table EF Core જાતે બનાવે છે.' },
        { en: 'Related data is **not** loaded unless you ask for it.', gu: 'જોડાયેલો data તમે માંગો નહીં ત્યાં સુધી load **થતો નથી**.' },
      ],
    },
    { type: 'h', text: { en: 'The N+1 problem', gu: 'N+1 problem' } },
    {
      type: 'p',
      text: {
        en: 'Imagine going to the shop 20 times to buy 20 items, one at a time. In code this happens when you run one query for the list and then one more query for every row. With 3 classrooms you send 4 queries; with 500 classrooms you send 501.',
        gu: '20 વસ્તુ લેવા માટે એક એક કરીને 20 વાર દુકાને જવાનો વિચાર કરો. કોડમાં આવું ત્યારે થાય જ્યારે list માટે એક query ચાલે અને પછી દરેક row માટે બીજી એક. 3 classroom હોય તો 4 query જાય; 500 હોય તો 501.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'The fix is to ask for everything in **one query**, and take only the columns you need. This is called **projection**.',
        gu: 'ઉપાય એ છે કે બધું **એક જ query** માં માંગો અને જોઈએ તેટલા જ column લો. આને **projection** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Which tool when?', gu: 'કયું સાધન ક્યારે?' } },
    {
      type: 'table',
      head: [
        { en: 'Tool', gu: 'સાધન' },
        { en: 'Use it when', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: 'Select (projection)', gu: 'Select (projection)' }, { en: 'You only show data', gu: 'Data ફક્ત બતાવવાનો હોય' }],
        [{ en: 'Include', gu: 'Include' }, { en: 'You need the full related objects', gu: 'જોડાયેલા આખા object જોઈએ' }],
        [{ en: 'AsNoTracking', gu: 'AsNoTracking' }, { en: 'You read entities and will not save them', gu: 'Entities વાંચવી છે, save નથી કરવી' }],
        [{ en: 'AsSplitQuery', gu: 'AsSplitQuery' }, { en: 'Including lists makes one huge joined result', gu: 'Lists include કરવાથી બહુ મોટો join result બને' }],
        [{ en: 'Skip and Take', gu: 'Skip અને Take' }, { en: 'The list can grow long', gu: 'List લાંબી થઈ શકે' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Add a database **index** on columns you search often. It works like the index page of a book. EF Core already indexes foreign keys.',
        gu: 'જે column પર વારંવાર શોધો તેના પર database **index** બનાવો. તે પુસ્તકની અનુક્રમણિકા જેવું કામ કરે છે. Foreign key પર EF Core પોતે index બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A database call inside a loop. This is almost always N+1.', gu: 'Loop ની અંદર database call. આ લગભગ હંમેશા N+1 હોય છે.' },
        { en: 'Expecting a related list to be filled without `Include` or projection. It stays empty.', gu: '`Include` કે projection વગર જોડાયેલી list ભરાયેલી હોવાની આશા રાખવી. તે ખાલી જ રહે.' },
        { en: 'Paging without `OrderBy`. The pages can mix or repeat rows.', gu: '`OrderBy` વગર paging. Pages માં rows ભળી કે ફરી આવી શકે.' },
        { en: 'Returning entities with links in both directions as JSON. It can loop forever and fail. Return a projection.', gu: 'બંને દિશામાં જોડાયેલી entities ને સીધી JSON તરીકે પાછી આપવી. ચક્ર બની request fail થઈ શકે. Projection પાછું આપો.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The examples use **LocalDB** on Windows. Each one **deletes and creates again** a practice database named `LearnEfPerf`.',
        gu: 'ઉદાહરણો Windows પર **LocalDB** વાપરે છે. દરેક `LearnEfPerf` નામનો practice database **કાઢીને ફરી બનાવે** છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: One classroom, many students', gu: 'ઉદાહરણ 1: એક classroom, ઘણા વિદ્યાર્થી' } },
    {
      type: 'p',
      text: {
        en: 'We save a classroom with its students in one go, and read them back together with `Include`.',
        gu: 'Classroom ને તેના વિદ્યાર્થી સાથે એક જ વારમાં save કરીએ અને `Include` થી સાથે જ પાછા વાંચીએ.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.0
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

using (var db = new SchoolDbContext())
{
    await db.Database.EnsureDeletedAsync();
    await db.Database.EnsureCreatedAsync();

    db.ClassRooms.Add(new ClassRoom
    {
        Name = "Std 1",
        Students = [new Student { Name = "Asha" }, new Student { Name = "Ravi" }]
    });
    await db.SaveChangesAsync();
}

using (var db = new SchoolDbContext())
{
    var room = await db.ClassRooms.Include(r => r.Students).FirstAsync();

    Console.WriteLine(room.Name);

    foreach (var student in room.Students.OrderBy(s => s.Name))
    {
        Console.WriteLine($"- {student.Name} (ClassRoomId {student.ClassRoomId})");
    }
}

public class ClassRoom
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public List<Student> Students { get; set; } = [];
}

public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int ClassRoomId { get; set; }
    public ClassRoom ClassRoom { get; set; } = null!;
}

public class SchoolDbContext : DbContext
{
    public DbSet<ClassRoom> ClassRooms => Set<ClassRoom>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfPerf;Trusted_Connection=True");
    }
}`,
      output: `Std 1
- Asha (ClassRoomId 1)
- Ravi (ClassRoomId 1)`,
    },
    {
      type: 'p',
      text: {
        en: 'We never set `ClassRoomId`. EF Core saved the classroom first and filled the foreign keys.',
        gu: 'આપણે `ClassRoomId` ગોઠવ્યો જ નથી. EF Core એ પહેલાં classroom save કર્યો અને foreign keys ભર્યા.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Many-to-many', gu: 'ઉદાહરણ 2: Many-to-many' } },
    {
      type: 'p',
      text: {
        en: 'A student learns many subjects, and a subject has many students.',
        gu: 'એક વિદ્યાર્થી ઘણા વિષય ભણે અને એક વિષયમાં ઘણા વિદ્યાર્થી હોય.',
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

var maths = new Subject { Name = "Maths" };
var art = new Subject { Name = "Art" };

db.Students.AddRange(
    new Student { Name = "Asha", Subjects = [maths, art] },
    new Student { Name = "Ravi", Subjects = [maths] });
await db.SaveChangesAsync();

var report = await db.Subjects
    .OrderBy(s => s.Name)
    .Select(s => new
    {
        s.Name,
        Students = s.Students.OrderBy(x => x.Name).Select(x => x.Name).ToList()
    })
    .ToListAsync();

foreach (var subject in report)
{
    Console.WriteLine($"{subject.Name}: {string.Join(", ", subject.Students)}");
}

public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public List<Subject> Subjects { get; set; } = [];
}

public class Subject
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public List<Student> Students { get; set; } = [];
}

public class SchoolDbContext : DbContext
{
    public DbSet<Student> Students => Set<Student>();
    public DbSet<Subject> Subjects => Set<Subject>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfPerf;Trusted_Connection=True");
    }
}`,
      output: `Art: Asha
Maths: Asha, Ravi`,
    },
    {
      type: 'p',
      text: {
        en: 'There is no class for the middle table. EF Core created it to keep the pairs of student id and subject id.',
        gu: 'વચ્ચેના table માટે કોઈ class નથી. વિદ્યાર્થી id અને વિષય id ની જોડી રાખવા EF Core એ તે બનાવ્યું.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Count the queries of N+1', gu: 'ઉદાહરણ 3: N+1 ની queries ગણો' } },
    {
      type: 'p',
      text: {
        en: 'The context counts every SQL command. We do the same report in the slow way and in the good way.',
        gu: 'Context દરેક SQL command ગણે છે. આપણે એ જ report ધીમી રીતે અને સારી રીતે બનાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.0
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;

using var db = new SchoolDbContext();
await db.Database.EnsureDeletedAsync();
await db.Database.EnsureCreatedAsync();

db.ClassRooms.AddRange(
    new ClassRoom { Name = "Std 1", Students = [new Student(), new Student()] },
    new ClassRoom { Name = "Std 2", Students = [new Student()] },
    new ClassRoom { Name = "Std 3" });
await db.SaveChangesAsync();

SchoolDbContext.Commands = 0;
var rooms = await db.ClassRooms.AsNoTracking().OrderBy(r => r.Name).ToListAsync();

foreach (var room in rooms)
{
    await db.Students.CountAsync(s => s.ClassRoomId == room.Id);
}

Console.WriteLine($"Loop: {SchoolDbContext.Commands} queries");

SchoolDbContext.Commands = 0;
var summary = await db.ClassRooms
    .OrderBy(r => r.Name)
    .Select(r => new { r.Name, Count = r.Students.Count })
    .ToListAsync();

Console.WriteLine($"Projection: {SchoolDbContext.Commands} query");

foreach (var row in summary)
{
    Console.WriteLine($"{row.Name}: {row.Count}");
}

public class ClassRoom
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public List<Student> Students { get; set; } = [];
}

public class Student
{
    public int Id { get; set; }
    public int ClassRoomId { get; set; }
}

public class SchoolDbContext : DbContext
{
    public static int Commands;

    public DbSet<ClassRoom> ClassRooms => Set<ClassRoom>();
    public DbSet<Student> Students => Set<Student>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfPerf;Trusted_Connection=True");
        options.LogTo(_ => Commands++, [RelationalEventId.CommandExecuted]);
    }
}`,
      output: `Loop: 4 queries
Projection: 1 query
Std 1: 2
Std 2: 1
Std 3: 0`,
    },
    {
      type: 'p',
      text: {
        en: 'The loop sends 1 query for the list and 1 for each of the 3 rooms. The projection needs only one, however many rooms there are.',
        gu: 'Loop list માટે 1 અને 3 rooms દરેક માટે 1 query મોકલે છે. Rooms ગમે તેટલા હોય, projection ને ફક્ત એક જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Include, AsNoTracking and AsSplitQuery', gu: 'ઉદાહરણ 4: Include, AsNoTracking અને AsSplitQuery' } },
    {
      type: 'p',
      text: {
        en: 'The same rooms with their students are read in two ways. We look at the number of tracked objects and of SQL commands.',
        gu: 'એ જ rooms તેમના વિદ્યાર્થી સાથે બે રીતે વાંચીએ છીએ. Tracked objects અને SQL commands ની સંખ્યા જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.0
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;

using var db = new SchoolDbContext();
await db.Database.EnsureDeletedAsync();
await db.Database.EnsureCreatedAsync();

db.ClassRooms.AddRange(
    new ClassRoom { Students = [new Student(), new Student()] },
    new ClassRoom { Students = [new Student()] });
await db.SaveChangesAsync();

db.ChangeTracker.Clear();
SchoolDbContext.Commands = 0;
await db.ClassRooms.Include(r => r.Students).ToListAsync();
Console.WriteLine($"Tracked: {db.ChangeTracker.Entries().Count()}, SQL: {SchoolDbContext.Commands}");

db.ChangeTracker.Clear();
SchoolDbContext.Commands = 0;
var rooms = await db.ClassRooms
    .AsNoTracking()
    .Include(r => r.Students)
    .AsSplitQuery()
    .ToListAsync();
Console.WriteLine($"Tracked: {db.ChangeTracker.Entries().Count()}, SQL: {SchoolDbContext.Commands}");

Console.WriteLine($"Students loaded: {rooms.Sum(r => r.Students.Count)}");

public class ClassRoom
{
    public int Id { get; set; }
    public List<Student> Students { get; set; } = [];
}

public class Student
{
    public int Id { get; set; }
    public int ClassRoomId { get; set; }
}

public class SchoolDbContext : DbContext
{
    public static int Commands;

    public DbSet<ClassRoom> ClassRooms => Set<ClassRoom>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfPerf;Trusted_Connection=True");
        options.LogTo(_ => Commands++, [RelationalEventId.CommandExecuted]);
    }
}`,
      output: `Tracked: 5, SQL: 1
Tracked: 0, SQL: 2
Students loaded: 3`,
    },
    {
      type: 'list',
      items: [
        { en: '`Include` loads related data together. This is **eager loading**.', gu: '`Include` જોડાયેલો data સાથે જ load કરે છે. આને **eager loading** કહે છે.' },
        { en: '`AsNoTracking` skips change tracking, so read-only queries are lighter.', gu: '`AsNoTracking` change tracking છોડી દે છે, એટલે ફક્ત વાંચવાની query હળવી બને.' },
        { en: '`AsSplitQuery` uses separate SQL queries to avoid a very large joined result. Two fixed queries are not N+1.', gu: '`AsSplitQuery` ખૂબ મોટા join વાળા result થી બચવા અલગ અલગ SQL query વાપરે છે. બે નક્કી query એ N+1 નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: A paged student API', gu: 'ઉદાહરણ 5: Paging વાળી student API' } },
    {
      type: 'p',
      text: {
        en: 'A realistic list screen: page by page, with a limit on the page size, an index on the name, and only the needed columns.',
        gu: 'વાસ્તવિક list screen: page પ્રમાણે, page size ની હદ સાથે, નામ પર index અને ફક્ત જોઈતા column.',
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
    options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnEfPerf;Trusted_Connection=True"));

var app = builder.Build();

using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetRequiredService<SchoolDbContext>();
    await db.Database.EnsureDeletedAsync();
    await db.Database.EnsureCreatedAsync();

    var room = new ClassRoom { Name = "Std 1" };
    string[] names = ["Asha", "Bina", "Chirag", "Dev", "Esha"];
    db.Students.AddRange(names.Select(n => new Student { Name = n, ClassRoom = room }));
    await db.SaveChangesAsync();
}

app.MapGet("/students", async (SchoolDbContext db, int page = 1, int size = 2) =>
{
    page = Math.Max(page, 1);
    size = Math.Clamp(size, 1, 50);

    var total = await db.Students.CountAsync();
    var items = await db.Students
        .OrderBy(s => s.Name)
        .ThenBy(s => s.Id)
        .Skip((page - 1) * size)
        .Take(size)
        .Select(s => new { s.Name, Room = s.ClassRoom.Name })
        .ToListAsync();

    return new { page, total, items };
});

app.Run();

public class ClassRoom
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
}

public class Student
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public int ClassRoomId { get; set; }
    public ClassRoom ClassRoom { get; set; } = null!;
}

public class SchoolDbContext(DbContextOptions<SchoolDbContext> options) : DbContext(options)
{
    public DbSet<Student> Students => Set<Student>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Student>().Property(s => s.Name).HasMaxLength(100);
        modelBuilder.Entity<Student>().HasIndex(s => s.Name);
    }
}`,
      output: `GET /students?page=2
200 OK
{"page":2,"total":5,"items":[{"name":"Chirag","room":"Std 1"},{"name":"Dev","room":"Std 1"}]}

GET /students?page=3&size=2
200 OK
{"page":3,"total":5,"items":[{"name":"Esha","room":"Std 1"}]}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Page 2 with size 2 skips 2 rows and takes the next 2.', gu: 'Size 2 નું page 2 એટલે 2 rows છોડો અને પછીની 2 લો.' },
        { en: '`Math.Clamp` stops a client from asking for a million rows at once.', gu: '`Math.Clamp` client ને એક સાથે દસ લાખ rows માંગતા રોકે છે.' },
        { en: '`ThenBy(s => s.Id)` keeps the order fixed when two names are the same.', gu: 'બે નામ સરખાં હોય ત્યારે `ThenBy(s => s.Id)` ક્રમ સ્થિર રાખે છે.' },
        { en: 'The name has a maximum length, because SQL Server cannot index an unlimited text column.', gu: 'નામની વધુમાં વધુ લંબાઈ આપી છે, કારણ કે SQL Server અમર્યાદ લંબાઈના text column પર index બનાવી શકતું નથી.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'What is the N+1 query problem and how do you fix it?', gu: 'N+1 query problem શું છે અને કેવી રીતે સુધારશો?' },
      a: {
        en: 'One query loads a list and then one extra query runs for each item. Fix it with projection or `Include` so the data comes in one go.',
        gu: 'એક query list લાવે અને પછી દરેક item માટે વધારાની query ચાલે. Projection અથવા `Include` થી data એકસાથે લાવીને સુધારાય.',
      },
    },
    {
      q: { en: 'Difference between eager, lazy and explicit loading?', gu: 'Eager, lazy અને explicit loading માં ફરક?' },
      a: {
        en: 'Eager loads related data with the main query using `Include`. Lazy loads it automatically when you first touch the property. Explicit loads it when you ask, using `LoadAsync`.',
        gu: 'Eager માં `Include` થી મુખ્ય query સાથે જ data આવે. Lazy માં property પહેલી વાર વાપરો ત્યારે આપમેળે આવે. Explicit માં તમે `LoadAsync` થી માંગો ત્યારે આવે.',
      },
    },
    {
      q: { en: 'When should you use `AsNoTracking`?', gu: '`AsNoTracking` ક્યારે વાપરવું?' },
      a: {
        en: 'When you only read the data and will not save changes to those objects.',
        gu: 'જ્યારે data ફક્ત વાંચવાનો હોય અને તે object માં ફેરફાર save ન કરવાનો હોય.',
      },
    },
  ],
};

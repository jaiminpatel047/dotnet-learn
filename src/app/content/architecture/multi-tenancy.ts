import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'multi-tenancy',
  title: { en: 'Multi-Tenancy', gu: 'Multi-Tenancy' },
  summary: {
    en: 'Serve many customers from one application without ever showing one customer data of another.',
    gu: 'એક application થી ઘણા customers ને સેવા આપો, અને એક નો data બીજાને કદી ન દેખાય.',
  },
  difficulty: 'Hard',
  minutes: 32,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **tenant** is one customer organisation of your product, for example one company or one school. A **multi-tenant** application serves all of them with the same code, while each sees only its own data.',
        gu: '**Tenant** એટલે તમારા product ની એક customer સંસ્થા, જેમ કે એક company કે એક school. **Multi-tenant** application બધાને એક જ code થી સેવા આપે છે, અને દરેક ફક્ત પોતાનો data જુએ છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Model', gu: 'Model' },
        { en: 'Good', gu: 'ફાયદો' },
        { en: 'Cost', gu: 'ગેરફાયદો' },
      ],
      rows: [
        [{ en: 'Database per tenant', gu: 'Tenant દીઠ database' }, { en: 'Strong isolation, easy per-tenant backup and restore.', gu: 'મજબૂત isolation, tenant દીઠ સહેલું backup અને restore.' }, { en: 'Many databases to migrate and monitor.', gu: 'ઘણા databases migrate અને monitor કરવા પડે.' }],
        [{ en: 'Schema per tenant', gu: 'Tenant દીઠ schema' }, { en: 'One database, tables kept apart.', gu: 'એક database, tables અલગ.' }, { en: 'Migrations and EF Core model caching get complex.', gu: 'Migrations અને EF Core model caching અઘરાં બને.' }],
        [{ en: 'Shared tables with TenantId', gu: 'TenantId વાળાં shared tables' }, { en: 'Cheapest and simplest to run.', gu: 'ચલાવવામાં સૌથી સસ્તું અને સહેલું.' }, { en: 'One forgotten filter leaks data.', gu: 'એક filter ભૂલાય તો data leak.' }],
      ],
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Showing one customer the data of another is among the worst bugs a product can have. It must be prevented by the design, not by hoping every developer remembers a `WHERE`.',
        gu: 'એક customer ને બીજાનો data દેખાવો એ product ના સૌથી ખરાબ bugs માંથી એક છે. તે design થી રોકવો જોઈએ, દરેક developer ને `WHERE` યાદ રહેશે એવી આશાથી નહીં.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Database per tenant is a society of separate bungalows. Shared tables is one apartment building: same walls, lift and water tank, but each family has its own key. **Sharding** is building more towers when one is full, with a board at the gate saying which family lives in which tower.',
        gu: 'Tenant દીઠ database એટલે અલગ અલગ bungalow ની society. Shared tables એટલે એક apartment building: દીવાલ, lift અને પાણીની ટાંકી સહિયારી, પણ દરેક પરિવારની પોતાની ચાવી. **Sharding** એટલે એક tower ભરાય ત્યારે નવા tower બાંધવા, અને gate પર board કે કયો પરિવાર કયા tower માં છે.',
      },
    },
    { type: 'h', text: { en: 'How a request works step by step', gu: 'Request પગલું-દર-પગલું કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: '**Resolve** the tenant from a signed token claim, the subdomain or a header.', gu: 'Signed token claim, subdomain કે header પરથી tenant **ઓળખો**.' },
        { en: '**Verify** that the signed-in user belongs to that tenant. A header or subdomain alone proves nothing.', gu: 'Login થયેલો user તે tenant નો છે તે **ચકાસો**. ફક્ત header કે subdomain કંઈ સાબિત કરતા નથી.' },
        { en: '**Look up** the tenant in a catalog: connection string, shard, plan, status.', gu: 'Catalog માં tenant **શોધો**: connection string, shard, plan, status.' },
        { en: 'Store it in a **scoped** tenant context that lives only for this request.', gu: 'તેને ફક્ત આ request પૂરતા **scoped** tenant context માં રાખો.' },
        { en: 'Create the `DbContext` from that context, and apply filters for shared tables.', gu: 'તે context પરથી `DbContext` બનાવો, અને shared tables માટે filters લગાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Isolation beyond the query', gu: 'Query ઉપરાંતનું isolation' } },
    {
      type: 'list',
      items: [
        { en: 'Put the tenant id in every **cache key**, file path, queue message and log entry.', gu: 'દરેક **cache key**, file path, queue message અને log માં tenant id મૂકો.' },
        { en: 'A **background job** has no HTTP request. Pass the tenant id to it explicitly.', gu: '**Background job** પાસે HTTP request નથી. તેને tenant id સ્પષ્ટ રીતે આપો.' },
        { en: 'SQL Server **Row-Level Security** can enforce the tenant filter inside the database as a second wall.', gu: 'SQL Server **Row-Level Security** database ની અંદર tenant filter લાગુ કરી બીજી દીવાલ બની શકે છે.' },
        { en: 'Raw SQL is not always covered by EF Core filters. Review every raw query.', gu: 'Raw SQL પર EF Core filters હંમેશા લાગતા નથી. દરેક raw query તપાસો.' },
        { en: 'Write an automated test: tenant 2 asks for a record of tenant 1 and gets nothing.', gu: 'Automated test લખો: tenant 2 tenant 1 નો record માંગે અને કંઈ ન મળે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use which model', gu: 'કયું model ક્યારે' } },
    {
      type: 'p',
      text: {
        en: 'Many small tenants usually share tables. Large or regulated customers usually get their own database. Many products mix both, and the catalog records where each tenant lives. Add **sharding** only when one database server can no longer carry the load.',
        gu: 'ઘણા નાના tenants સામાન્ય રીતે tables વહેંચે છે. મોટા કે કડક નિયમો વાળા customers ને સામાન્ય રીતે પોતાનો database મળે છે. ઘણા products બંને ભેળવે છે, અને દરેક tenant ક્યાં છે તે catalog નોંધે છે. **Sharding** ત્યારે જ ઉમેરો જ્યારે એક database server ભાર ન ઉપાડી શકે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Trusting a `TenantId` sent in the request body.', gu: 'Request body માં આવેલા `TenantId` પર ભરોસો કરવો.' },
        { en: 'Keeping the current tenant in a `static` field or singleton, so parallel requests overwrite each other.', gu: 'હાલનો tenant `static` field કે singleton માં રાખવો, જેથી એકસાથેની requests એકબીજાને ભૂંસે.' },
        { en: '**DbContext pooling** with tenant data in the context: a reused instance keeps your own fields from the previous request.', gu: 'Context માં tenant data સાથે **DbContext pooling**: ફરી વપરાતો instance આગલી request ના તમારા fields સાચવી રાખે છે.' },
        { en: 'Falling back to a default tenant when none is found. Reject the request instead.', gu: 'Tenant ન મળે ત્યારે default tenant વાપરવો. તેને બદલે request નકારો.' },
        { en: 'Writing real connection strings with passwords in code or source control.', gu: 'Password વાળી સાચી connection strings code કે source control માં લખવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Resolve the tenant safely', gu: 'ઉદાહરણ 1: Tenant સલામત રીતે ઓળખો' } },
    {
      type: 'p',
      text: {
        en: 'The subdomain says what the user asked for. The token claim says what the user is allowed to use. Both must agree.',
        gu: 'Subdomain કહે છે કે user એ શું માંગ્યું. Token claim કહે છે કે user ને શું છૂટ છે. બંને મળવા જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(Resolve("acme.example.com", "acme"));
Console.WriteLine(Resolve("globex.example.com", "acme"));
Console.WriteLine(Resolve("example.com", "acme"));
Console.WriteLine(Resolve("acme.example.com", null));

static string Resolve(string host, string? tenantClaim)
{
    const string root = ".example.com";

    if (!host.EndsWith(root, StringComparison.OrdinalIgnoreCase))
    {
        return "400 unknown host";
    }

    var requested = host[..^root.Length].ToLowerInvariant();

    if (tenantClaim is null)
    {
        return "401 sign in first";
    }

    return requested == tenantClaim ? $"200 tenant {requested}" : "403 not your tenant";
}`,
      output: `200 tenant acme
403 not your tenant
400 unknown host
401 sign in first`,
    },
    { type: 'h', text: { en: 'Example 2: Catalog and shard map', gu: 'ઉદાહરણ 2: Catalog અને shard map' } },
    {
      type: 'p',
      text: {
        en: 'The catalog records which server holds each tenant. This **lookup based sharding** lets you move one tenant without moving the others. The strings here use Windows authentication, so they contain no password.',
        gu: 'Catalog નોંધે છે કે દરેક tenant કયા server પર છે. આ **lookup based sharding** માં બાકીનાને ખસેડ્યા વગર એક tenant ખસેડી શકાય. અહીંની strings Windows authentication વાપરે છે, એટલે password નથી.',
      },
    },
    {
      type: 'code',
      code: `var shards = new Dictionary<string, string>
{
    ["shard1"] = "sql-one",
    ["shard2"] = "sql-two",
};

var catalog = new Dictionary<string, Tenant>
{
    ["acme"] = new("acme", "shard1"),
    ["globex"] = new("globex", "shard2"),
};

Console.WriteLine(ConnectionFor("acme"));
Console.WriteLine(ConnectionFor("globex"));

catalog["acme"] = catalog["acme"] with { Shard = "shard2" };
Console.WriteLine(ConnectionFor("acme"));

try
{
    ConnectionFor("unknown");
}
catch (KeyNotFoundException ex)
{
    Console.WriteLine(ex.Message);
}

string ConnectionFor(string tenantId)
{
    if (!catalog.TryGetValue(tenantId, out var tenant))
    {
        throw new KeyNotFoundException($"No tenant '{tenantId}'");
    }

    return $"Server={shards[tenant.Shard]};Database=app_{tenant.Id};Integrated Security=true";
}

record Tenant(string Id, string Shard);`,
      output: `Server=sql-one;Database=app_acme;Integrated Security=true
Server=sql-two;Database=app_globex;Integrated Security=true
Server=sql-two;Database=app_acme;Integrated Security=true
No tenant 'unknown'`,
    },
    {
      type: 'p',
      text: {
        en: 'Changing the map is only the last step of a move: copy the data first, and block writes while you switch. If you choose a shard by hashing instead, never use `string.GetHashCode()`: it differs between program runs.',
        gu: 'Map બદલવો એ ખસેડવાનું છેલ્લું પગલું છે: પહેલાં data copy કરો, અને switch વખતે writes રોકો. Hash થી shard પસંદ કરો તો `string.GetHashCode()` કદી ન વાપરો: તે દરેક run માં બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Shared tables that filter and stamp', gu: 'ઉદાહરણ 3: Filter અને stamp કરતાં shared tables' } },
    {
      type: 'p',
      text: {
        en: 'A query filter protects reads. For writes, `SaveChanges` sets the `TenantId` on new rows and refuses to change rows of another tenant. The program recreates its own LocalDB demo database.',
        gu: 'Query filter reads નું રક્ષણ કરે છે. Writes માટે `SaveChanges` નવી rows પર `TenantId` મૂકે છે અને બીજા tenant ની rows બદલવાની ના પાડે છે. Program પોતાનો LocalDB demo database ફરી બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.*
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

using (var setup = new AppDb("acme"))
{
    setup.Database.EnsureDeleted();
    setup.Database.EnsureCreated();
    setup.Add(new Invoice { Number = "A-1" });
    setup.SaveChanges();
}

using var globex = new AppDb("globex");
globex.Add(new Invoice { Number = "G-1" });
globex.SaveChanges();

Console.WriteLine($"Globex sees: {string.Join(",", globex.Invoices.Select(i => i.Number))}");

var stolen = globex.Invoices.IgnoreQueryFilters().Single(i => i.Number == "A-1");
stolen.Number = "HACKED";
try
{
    globex.SaveChanges();
}
catch (InvalidOperationException ex)
{
    Console.WriteLine(ex.Message);
}

class Invoice
{
    public int Id { get; set; }
    public string TenantId { get; set; } = "";
    public required string Number { get; set; }
}

class AppDb(string tenantId) : DbContext
{
    private readonly string tenantId = tenantId;

    public DbSet<Invoice> Invoices => Set<Invoice>();

    protected override void OnConfiguring(DbContextOptionsBuilder options)
    {
        options.UseSqlServer(@"Server=(localdb)\\MSSQLLocalDB;Database=LearnTenantShared;Integrated Security=true;TrustServerCertificate=true");
    }

    protected override void OnModelCreating(ModelBuilder model)
    {
        model.Entity<Invoice>().HasQueryFilter(i => i.TenantId == tenantId);
        model.Entity<Invoice>().HasIndex(i => new { i.TenantId, i.Number }).IsUnique();
        model.Entity<Invoice>().Property(i => i.TenantId).HasMaxLength(50);
        model.Entity<Invoice>().Property(i => i.Number).HasMaxLength(20);
    }

    public override int SaveChanges(bool acceptAllChangesOnSuccess)
    {
        foreach (var entry in ChangeTracker.Entries<Invoice>())
        {
            if (entry.State == EntityState.Added)
            {
                entry.Entity.TenantId = tenantId;
            }
            else if (entry.State != EntityState.Unchanged && entry.Entity.TenantId != tenantId)
            {
                throw new InvalidOperationException("Cross-tenant write blocked");
            }
        }
        return base.SaveChanges(acceptAllChangesOnSuccess);
    }
}`,
      output: `Globex sees: G-1
Cross-tenant write blocked`,
    },
    {
      type: 'list',
      items: [
        { en: 'The filter uses a **field of the context**, so EF Core reads the value of the current instance, even though the model is built only once.', gu: 'Filter **context ના field** નો ઉપયોગ કરે છે, એટલે model એક જ વાર બને તો પણ EF Core હાલના instance ની value વાંચે છે.' },
        { en: 'A real application overrides `SaveChangesAsync` too, and must not forget `ExecuteUpdate`, which skips this method.', gu: 'ખરી application `SaveChangesAsync` પણ override કરે છે, અને `ExecuteUpdate` ભૂલતી નથી, જે આ method ને ટાળે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: The pooling trap', gu: 'ઉદાહરણ 4: Pooling નો ફાંસો' } },
    {
      type: 'p',
      text: {
        en: 'A pool reuses context objects. EF Core resets its own state, but not the properties you added. No database is needed for this demo.',
        gu: 'Pool context objects ફરી વાપરે છે. EF Core પોતાની state reset કરે છે, પણ તમે ઉમેરેલી properties નહીં. આ demo માટે database ની જરૂર નથી.',
      },
    },
    {
      type: 'code',
      code: `#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.*
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;

var options = new DbContextOptionsBuilder<PooledDb>()
    .UseSqlServer("Server=unused;Database=unused")
    .Options;

var pool = new PooledDbContextFactory<PooledDb>(options, poolSize: 1);

using (var first = pool.CreateDbContext())
{
    first.TenantId = "acme";
}

using (var second = pool.CreateDbContext())
{
    Console.WriteLine($"Forgot to set it: {second.TenantId ?? "none"}");
}

var safe = new TenantDbFactory(pool);
using (var third = safe.Create("globex"))
{
    Console.WriteLine($"Safe factory: {third.TenantId}");
}

class PooledDb(DbContextOptions<PooledDb> options) : DbContext(options)
{
    public string? TenantId { get; set; }
}

class TenantDbFactory(IDbContextFactory<PooledDb> pool)
{
    public PooledDb Create(string tenantId)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(tenantId);
        var db = pool.CreateDbContext();
        db.TenantId = tenantId;
        return db;
    }
}`,
      output: `Forgot to set it: acme
Safe factory: globex`,
    },
    {
      type: 'p',
      text: {
        en: 'So with pooling, **always** set the tenant each time a context is taken, in one central place. For the same reason, do not choose a per-tenant connection string inside the options of a pooled context: those options are built only once.',
        gu: 'એટલે pooling સાથે context લેતી **દરેક વખતે**, એક જ કેન્દ્રીય જગ્યાએ tenant મૂકો. આ જ કારણે pooled context ના options ની અંદર tenant દીઠ connection string પસંદ ન કરો: તે options એક જ વાર બને છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Database per tenant in a Web API', gu: 'ઉદાહરણ 5: Web API માં tenant દીઠ database' } },
    {
      type: 'p',
      text: {
        en: 'Middleware resolves the tenant once. `AddDbContext` (not pooled) then builds the options for each request with that tenant connection string. Catalog entries come from configuration, such as `Tenants:acme`.',
        gu: 'Middleware એક વાર tenant ઓળખે છે. પછી `AddDbContext` (pool વગર) દરેક request માટે તે tenant ની connection string થી options બનાવે છે. Catalog ની entries configuration માંથી આવે છે, જેમ કે `Tenants:acme`.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:package Microsoft.EntityFrameworkCore.SqlServer@10.0.*
#:property PublishAot=false

using Microsoft.EntityFrameworkCore;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddAuthentication().AddBearerToken();
builder.Services.AddAuthorization();
builder.Services.AddScoped<TenantContext>();
builder.Services.AddDbContext<AppDb>((services, options) =>
{
    var tenant = services.GetRequiredService<TenantContext>();
    options.UseSqlServer(tenant.ConnectionString);
});

var app = builder.Build();

app.UseAuthentication();
app.UseMiddleware<TenantMiddleware>();
app.UseAuthorization();

app.MapGet("/projects", async (AppDb db) => await db.Projects.AsNoTracking().ToListAsync())
   .RequireAuthorization();

app.Run();

class TenantContext
{
    private string? connectionString;

    public string ConnectionString =>
        connectionString ?? throw new InvalidOperationException("Tenant is not resolved");

    public void Set(string value)
    {
        connectionString = value;
    }
}

class TenantMiddleware(RequestDelegate next, IConfiguration config)
{
    public async Task InvokeAsync(HttpContext http, TenantContext tenant)
    {
        if (http.User.Identity?.IsAuthenticated == true)
        {
            var tenantId = http.User.FindFirst("tenant_id")?.Value;
            var connection = tenantId is null ? null : config.GetSection("Tenants")[tenantId];

            if (connection is null)
            {
                http.Response.StatusCode = StatusCodes.Status403Forbidden;
                return;
            }
            tenant.Set(connection);
        }

        await next(http);
    }
}

class Project
{
    public int Id { get; set; }
    public required string Name { get; set; }
}

class AppDb(DbContextOptions<AppDb> options) : DbContext(options)
{
    public DbSet<Project> Projects => Set<Project>();
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The middleware runs after authentication, because it reads the claims.', gu: 'Middleware claims વાંચે છે, એટલે authentication પછી ચાલે છે.' },
        { en: 'The sample uses the built-in bearer token handler only to stay short; use your real identity provider and the login endpoint that issues the `tenant_id` claim.', gu: 'Sample ટૂંકું રાખવા built-in bearer token handler વાપર્યો છે; તમારો સાચો identity provider અને `tenant_id` claim આપતું login endpoint વાપરો.' },
        { en: 'Migrations must be run for **every** tenant database, usually by a separate deployment step, with a record of which succeeded.', gu: 'Migrations **દરેક** tenant database માટે ચલાવવાં પડે, સામાન્ય રીતે અલગ deployment step થી, અને કયાં સફળ થયાં તે નોંધવું.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Make the safe way the only easy way: one place resolves the tenant and one place creates the `DbContext`.',
        gu: 'સલામત રસ્તાને જ એકમાત્ર સહેલો રસ્તો બનાવો: tenant એક જગ્યાએ ઓળખાય અને `DbContext` એક જગ્યાએ બને.',
      },
    },
  ],
  questions: [],
};

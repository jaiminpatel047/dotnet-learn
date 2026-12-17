import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'integration-testing',
  title: { en: 'Integration Testing and Code Quality', gu: 'Integration Testing અને Code ની ગુણવત્તા' },
  summary: {
    en: 'Test the real pipeline and a real database, check contracts, and keep quality with analyzers and reviews.',
    gu: 'સાચી pipeline અને સાચો database ચકાસો, contracts તપાસો, અને analyzers તથા review થી ગુણવત્તા જાળવો.',
  },
  difficulty: 'Hard',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **unit test** checks one class alone. An **integration test** checks that parts work **together**: routing, model binding, validation, authorization, dependency injection and the database.',
        gu: '**Unit test** એક class ને એકલી ચકાસે છે. **Integration test** ભાગો **સાથે મળીને** કામ કરે છે તે ચકાસે છે: routing, model binding, validation, authorization, dependency injection અને database.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Many production bugs live between classes: a missing DI registration, a wrong route, a query that works in memory but fails on SQL Server. Unit tests with mocks cannot see them. A senior developer also decides **what quality rules** the whole team follows.',
        gu: 'ઘણા production bugs classes ની વચ્ચે હોય છે: ખૂટતું DI registration, ખોટો route, memory માં ચાલે પણ SQL Server પર fail થતી query. Mocks વાળા unit tests તે જોઈ શકતા નથી. આખી team કયા **ગુણવત્તાના નિયમો** પાળે તે પણ senior developer નક્કી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A car maker tests every part on a bench (unit test). Then they drive the assembled car on a track (integration test). They also check that the new tyre still fits the old wheel (contract test).',
        gu: 'Car બનાવનાર દરેક ભાગ અલગ ચકાસે છે (unit test). પછી જોડેલી car track પર ચલાવે છે (integration test). નવું tyre જૂના wheel પર બેસે છે કે નહીં તે પણ તપાસે છે (contract test).',
      },
    },
    { type: 'h', text: { en: 'The tools', gu: 'Tools' } },
    {
      type: 'table',
      head: [
        { en: 'Tool', gu: 'Tool' },
        { en: 'What it gives you', gu: 'તે શું આપે' },
      ],
      rows: [
        [{ en: '`WebApplicationFactory<Program>`', gu: '`WebApplicationFactory<Program>`' }, { en: 'Starts your API in memory and gives an `HttpClient`. No port needed. Package `Microsoft.AspNetCore.Mvc.Testing`.', gu: 'તમારી API ને memory માં ચાલુ કરે છે અને `HttpClient` આપે છે. Port ની જરૂર નથી. Package `Microsoft.AspNetCore.Mvc.Testing`.' }],
        [{ en: 'Testcontainers', gu: 'Testcontainers' }, { en: 'Starts a real database or queue in Docker for the test, then removes it.', gu: 'Test માટે Docker માં સાચો database કે queue ચાલુ કરે છે, પછી કાઢી નાખે છે.' }],
        [{ en: 'Moq', gu: 'Moq' }, { en: 'Creates fake objects from interfaces.', gu: 'Interfaces પરથી fake objects બનાવે છે.' }],
        [{ en: 'coverlet + ReportGenerator', gu: 'coverlet + ReportGenerator' }, { en: 'Show which lines and branches the tests ran.', gu: 'Tests એ કઈ lines અને branches ચલાવી તે બતાવે.' }],
        [{ en: 'Roslyn analyzers', gu: 'Roslyn analyzers' }, { en: '**Static analysis**: find problems without running the code.', gu: '**Static analysis**: code ચલાવ્યા વગર સમસ્યા શોધે.' }],
      ],
    },
    { type: 'h', text: { en: 'How to mix the tests', gu: 'Tests નું મિશ્રણ કેવું રાખવું' } },
    {
      type: 'list',
      items: [
        { en: '**Many** unit tests for business rules. They are fast.', gu: 'Business rules માટે **ઘણા** unit tests. તે ઝડપી છે.' },
        { en: '**Some** integration tests for each important endpoint: the success path, a validation error, and a "not allowed" case.', gu: 'દરેક મહત્વના endpoint માટે **થોડા** integration tests: સફળતા, validation error અને "પરવાનગી નથી" નો કિસ્સો.' },
        { en: '**Few** end-to-end tests through the UI. They are slow and break easily.', gu: 'UI દ્વારા **થોડાક જ** end-to-end tests. તે ધીમા છે અને સહેલાઈથી તૂટે છે.' },
        { en: '**Contract tests** between teams: the consumer writes down what it needs, and the provider checks it in its own build. Pact is a well-known tool for this.', gu: 'Teams વચ્ચે **contract tests**: consumer પોતાને શું જોઈએ તે લખે છે, અને provider પોતાના build માં તે ચકાસે છે. આ માટે Pact જાણીતું tool છે.' },
      ],
    },
    { type: 'h', text: { en: 'Coverage and static analysis', gu: 'Coverage અને static analysis' } },
    {
      type: 'code',
      code: `dotnet test --collect:"XPlat Code Coverage"

dotnet tool install --global dotnet-reportgenerator-globaltool
reportgenerator -reports:"**/coverage.cobertura.xml" -targetdir:coverage

dotnet format --verify-no-changes`,
    },
    {
      type: 'code',
      code: `<Project>
  <PropertyGroup>
    <Nullable>enable</Nullable>
    <AnalysisLevel>latest-recommended</AnalysisLevel>
    <EnforceCodeStyleInBuild>true</EnforceCodeStyleInBuild>
    <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
  </PropertyGroup>
</Project>`,
    },
    {
      type: 'p',
      text: {
        en: 'Put these in `Directory.Build.props` to apply them to every project. In an old codebase, turn on strict rules for new code step by step, or the build fails everywhere. Coverage shows what was **not** tested; a high number does not prove the checks are good.',
        gu: 'બધા projects પર લાગુ કરવા આ `Directory.Build.props` માં મૂકો. જૂના codebase માં કડક નિયમો ધીમે ધીમે ચાલુ કરો, નહીં તો build બધે fail થાય. Coverage બતાવે છે કે શું **નથી** ચકાસાયું; મોટો આંકડો એ સાબિત નથી કરતો કે checks સારા છે.',
      },
    },
    { type: 'h', text: { en: 'Code review', gu: 'Code review' } },
    {
      type: 'list',
      items: [
        { en: 'Check in this order: is it **correct**, is it **safe**, will it be **readable** next year, is it **tested**. Let tools handle spacing and style.', gu: 'આ ક્રમમાં તપાસો: **સાચું** છે, **સુરક્ષિત** છે, આવતા વર્ષે **વંચાશે**, અને **test** થયું છે. Spacing અને style tools પર છોડો.' },
        { en: 'Keep pull requests small. A 2,000-line change gets a weak review.', gu: 'Pull request નાના રાખો. 2,000 lines ના ફેરફારનો review નબળો જ થાય.' },
        { en: 'Comment on the code, not the person. Mark what must change and what is only a suggestion.', gu: 'Comment code પર કરો, વ્યક્તિ પર નહીં. શું બદલવું જ પડે અને શું ફક્ત સૂચન છે તે જણાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using the EF Core in-memory provider to "test SQL". It does not behave like a relational database.', gu: '"SQL test" કરવા EF Core નો in-memory provider વાપરવો. તે relational database જેવું વર્તતો નથી.' },
        { en: 'Tests that share data and pass only in a certain order.', gu: 'Data વહેંચતા tests, જે ચોક્કસ ક્રમમાં જ pass થાય.' },
        { en: 'Mocking everything, including `DbContext`, so the test only repeats the code.', gu: '`DbContext` સહિત બધું mock કરવું, જેથી test ફક્ત code ને ફરી લખે.' },
        { en: 'Pointing tests at a shared or real database.', gu: 'Tests ને સહિયારા કે સાચા database સાથે જોડવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A fake with Moq', gu: 'ઉદાહરણ 1: Moq થી fake' } },
    {
      type: 'p',
      text: {
        en: 'Add the `Moq` package. `Setup` says what the fake returns, and `Verify` checks that a call really happened. Here no real mail is sent.',
        gu: '`Moq` package ઉમેરો. `Setup` કહે છે કે fake શું પાછું આપે, અને `Verify` ચકાસે છે કે call ખરેખર થયો. અહીં કોઈ સાચો mail જતો નથી.',
      },
    },
    {
      type: 'code',
      code: `using Moq;

var mail = new Mock<IMailSender>();
mail.Setup(m => m.Send(It.IsAny<string>())).Returns(true);

var service = new OrderService(mail.Object);

Console.WriteLine(service.Confirm("asha@example.com"));

mail.Verify(m => m.Send("asha@example.com"), Times.Once());
Console.WriteLine("Verified: one mail to Asha");

public interface IMailSender
{
    bool Send(string to);
}

public class OrderService(IMailSender mail)
{
    public string Confirm(string email)
    {
        return mail.Send(email) ? "Confirmed" : "Pending";
    }
}`,
      output: `Confirmed
Verified: one mail to Asha`,
    },
    {
      type: 'p',
      text: {
        en: 'Mock things that are slow or outside your control: mail, SMS, payment, clock. For the clock, .NET already gives you `TimeProvider`.',
        gu: 'ધીમી કે તમારા કાબૂ બહારની વસ્તુઓ mock કરો: mail, SMS, payment, clock. Clock માટે .NET માં `TimeProvider` પહેલેથી છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: A small contract check', gu: 'ઉદાહરણ 2: નાનો contract check' } },
    {
      type: 'p',
      text: {
        en: 'The consumer needs certain fields with certain JSON types. This hand-written check shows the idea behind contract testing: extra fields are fine, but a missing or changed field breaks the contract.',
        gu: 'Consumer ને અમુક fields અમુક JSON type સાથે જોઈએ છે. આ હાથે લખેલો check contract testing નો વિચાર બતાવે છે: વધારાના fields ચાલે, પણ ખૂટતું કે બદલાયેલું field contract તોડે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;

var contract = new Dictionary<string, JsonValueKind>
{
    ["id"] = JsonValueKind.Number,
    ["name"] = JsonValueKind.String
};

Check("v1", """{"id":1,"name":"Pen"}""");
Check("v2", """{"id":1,"name":"Pen","color":"blue"}""");
Check("v3", """{"id":"1","title":"Pen"}""");

void Check(string version, string json)
{
    using var document = JsonDocument.Parse(json);
    var problems = new List<string>();

    foreach (var (field, kind) in contract)
    {
        if (!document.RootElement.TryGetProperty(field, out var value))
        {
            problems.Add($"{field} is missing");
        }
        else if (value.ValueKind != kind)
        {
            problems.Add($"{field} is {value.ValueKind}, expected {kind}");
        }
    }

    string result = problems.Count == 0 ? "OK" : string.Join("; ", problems);
    Console.WriteLine($"{version}: {result}");
}`,
      output: `v1: OK
v2: OK
v3: id is String, expected Number; name is missing`,
    },
    { type: 'h', text: { en: 'Example 3: Test an endpoint with WebApplicationFactory', gu: 'ઉદાહરણ 3: WebApplicationFactory થી endpoint test કરો' } },
    {
      type: 'p',
      text: {
        en: 'In an xUnit project that references your API, this starts the whole application in memory. In .NET 10 the `Program` class is visible to tests without extra code.',
        gu: 'તમારી API ને reference કરતા xUnit project માં આ આખી application memory માં ચાલુ કરે છે. .NET 10 માં વધારાના code વગર `Program` class tests ને દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using Microsoft.AspNetCore.Mvc.Testing;
using Xunit;

public class ProductApiTests(WebApplicationFactory<Program> factory)
    : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client = factory.CreateClient();

    [Fact]
    public async Task Unknown_product_returns_404()
    {
        var response = await _client.GetAsync("/products/999999");

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task Admin_endpoint_needs_sign_in()
    {
        var response = await _client.GetAsync("/admin/report");

        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'These two tests assume your API has those two routes and uses token authentication. The second test protects you from someone removing `[Authorize]` by mistake.',
        gu: 'આ બે tests ધારે છે કે તમારી API માં આ બે routes છે અને token authentication વપરાય છે. બીજો test કોઈ ભૂલથી `[Authorize]` કાઢી નાખે તો તમને બચાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Replace an outside service in the test host', gu: 'ઉદાહરણ 4: Test host માં બહારની service બદલો' } },
    {
      type: 'p',
      text: {
        en: 'Your own `ApiFactory` changes only what must not be real. Everything else runs as in production. `IPaymentGateway` and the `/orders` endpoint stand for your own code.',
        gu: 'તમારી `ApiFactory` ફક્ત તે જ બદલે છે જે સાચું ન હોવું જોઈએ. બાકી બધું production જેવું ચાલે છે. `IPaymentGateway` અને `/orders` endpoint તમારા પોતાના code ની જગ્યાએ છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using System.Net.Http.Json;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.DependencyInjection.Extensions;
using Xunit;

public class FakePayment : IPaymentGateway
{
    public List<decimal> Charged { get; } = [];

    public Task<bool> ChargeAsync(decimal amount)
    {
        Charged.Add(amount);
        return Task.FromResult(true);
    }
}

public class ApiFactory : WebApplicationFactory<Program>
{
    public FakePayment Payment { get; } = new();

    protected override void ConfigureWebHost(IWebHostBuilder builder)
    {
        builder.UseEnvironment("Testing");
        builder.ConfigureTestServices(services =>
        {
            services.RemoveAll<IPaymentGateway>();
            services.AddSingleton<IPaymentGateway>(Payment);
        });
    }
}

public class OrderTests(ApiFactory factory) : IClassFixture<ApiFactory>
{
    [Fact]
    public async Task Placing_an_order_charges_once()
    {
        var client = factory.CreateClient();

        var response = await client.PostAsJsonAsync("/orders", new { amount = 250m });

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        Assert.Equal(250m, Assert.Single(factory.Payment.Charged));
    }
}`,
    },
    { type: 'h', text: { en: 'Example 5: A real SQL Server with Testcontainers', gu: 'ઉદાહરણ 5: Testcontainers થી સાચું SQL Server' } },
    {
      type: 'p',
      text: {
        en: 'Add `Testcontainers.MsSql` and `Microsoft.Data.SqlClient`. Docker must be running. The container starts before the tests and is removed after them, so every run starts clean. Use the image version that matches production.',
        gu: '`Testcontainers.MsSql` અને `Microsoft.Data.SqlClient` ઉમેરો. Docker ચાલુ હોવું જોઈએ. Container tests પહેલાં શરૂ થાય છે અને પછી કાઢી નખાય છે, એટલે દરેક વખતે ચોખ્ખી શરૂઆત. Production સાથે મળતું image version વાપરો.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.Data.SqlClient;
using Testcontainers.MsSql;
using Xunit;

public class DatabaseTests : IAsyncLifetime
{
    private readonly MsSqlContainer _sql =
        new MsSqlBuilder("mcr.microsoft.com/mssql/server:2022-latest").Build();

    public Task InitializeAsync()
    {
        return _sql.StartAsync();
    }

    public Task DisposeAsync()
    {
        return _sql.DisposeAsync().AsTask();
    }

    [Fact]
    public async Task Unique_email_is_enforced()
    {
        await using var connection = new SqlConnection(_sql.GetConnectionString());
        await connection.OpenAsync();

        await Run(connection, "CREATE TABLE Users (Email nvarchar(100) NOT NULL UNIQUE)");
        await Run(connection, "INSERT INTO Users VALUES ('a@example.com')");

        await Assert.ThrowsAsync<SqlException>(
            () => Run(connection, "INSERT INTO Users VALUES ('a@example.com')"));
    }

    private static async Task Run(SqlConnection connection, string sql)
    {
        await using var command = new SqlCommand(sql, connection);
        await command.ExecuteNonQueryAsync();
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'This follows xUnit v2. In xUnit v3, `InitializeAsync` and `DisposeAsync` return `ValueTask`.', gu: 'આ xUnit v2 પ્રમાણે છે. xUnit v3 માં `InitializeAsync` અને `DisposeAsync` `ValueTask` પાછું આપે છે.' },
        { en: 'In a real project, run your migrations instead of `CREATE TABLE`, so the migrations are tested too.', gu: 'સાચા project માં `CREATE TABLE` ને બદલે તમારા migrations ચલાવો, જેથી migrations પણ test થાય.' },
        { en: 'Starting a container takes time. Share one container across test classes with a fixture, and clean the data between tests.', gu: 'Container ચાલુ થતાં સમય લાગે છે. Fixture થી એક જ container ઘણી test classes માં વહેંચો, અને tests વચ્ચે data સાફ કરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'When a bug reaches production, first write the test that fails because of it, then fix it.',
        gu: 'Bug production સુધી પહોંચે ત્યારે પહેલાં તેનાથી fail થતો test લખો, પછી સુધારો.',
      },
    },
  ],
  questions: [],
};

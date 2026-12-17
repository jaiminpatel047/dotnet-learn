import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'configuration',
  title: { en: 'Configuration and settings', gu: 'Configuration અને settings' },
  summary: {
    en: 'Keep settings outside your code and keep secrets safe.',
    gu: 'Settings ને કોડની બહાર રાખો અને secrets સાચવો.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    {
      type: 'p',
      text: {
        en: '**Configuration** means values that can change without changing the code, like a database address or a page size.',
        gu: '**Configuration** એટલે એવી values જે કોડ બદલ્યા વગર બદલી શકાય, જેમ કે database નું સરનામું અથવા page size.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'The same program runs on your computer, on a test server and on the live server. Each place has a different database and different keys. If these values are written inside the code, you must change and build the code for every place. Keep them outside, and one build runs everywhere.',
        gu: 'એ જ program તમારા computer પર, test server પર અને live server પર ચાલે છે. દરેક જગ્યાએ database અને keys જુદા હોય છે. આ values કોડમાં લખી હોય તો દરેક જગ્યા માટે કોડ બદલીને build કરવો પડે. બહાર રાખો તો એક જ build બધે ચાલે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Your mobile has a settings screen. You change the ringtone without making a new phone.',
        gu: 'તમારા mobile માં settings screen હોય છે. Ringtone બદલવા માટે નવો phone બનાવવો પડતો નથી.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'કેવી રીતે કામ કરે' } },
    {
      type: 'p',
      text: {
        en: 'ASP.NET Core collects all settings from several **sources** into one object, `builder.Configuration`. Every setting is a **key** and a **value**. A colon `:` goes one level deeper in the JSON.',
        gu: 'ASP.NET Core ઘણા **sources** માંથી બધી settings ભેગી કરીને એક object, `builder.Configuration`, માં મૂકે છે. દરેક setting એક **key** અને **value** છે. Colon `:` JSON માં એક સ્તર અંદર લઈ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "School": {
    "Name": "Sunrise School",
    "MaxStudents": 40
  }
}`,
    },
    {
      type: 'code',
      code: `string? name = builder.Configuration["School:Name"];
int max = builder.Configuration.GetValue<int>("School:MaxStudents");`,
    },
    { type: 'h', text: { en: 'Which value wins?', gu: 'કઈ value ગણાશે?' } },
    {
      type: 'p',
      text: {
        en: 'Sources are read in order and **the later one wins**.',
        gu: 'Sources ક્રમ પ્રમાણે વંચાય છે અને **પછી વંચાય તે જીતે** છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '`appsettings.json`', gu: '`appsettings.json`' },
        { en: '`appsettings.Development.json` (depends on the environment)', gu: '`appsettings.Development.json` (environment પ્રમાણે)' },
        { en: 'User secrets (only in Development)', gu: 'User secrets (ફક્ત Development માં)' },
        { en: 'Environment variables, for example `School__Name`', gu: 'Environment variables, જેમ કે `School__Name`' },
        { en: 'Command line arguments', gu: 'Command line arguments' },
      ],
    },
    { type: 'h', text: { en: 'The Options pattern', gu: 'Options pattern' } },
    {
      type: 'p',
      text: {
        en: 'Reading text keys everywhere causes spelling mistakes. It is better to bind a section to a class. Then your code uses properties, and the compiler checks the names.',
        gu: 'બધે text key થી વાંચવામાં spelling ની ભૂલ થાય છે. તેના બદલે section ને class સાથે જોડવું વધુ સારું. પછી કોડ properties વાપરે અને compiler નામ તપાસે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Way', gu: 'રીત' },
        { en: 'Use it when', gu: 'ક્યારે વાપરવી' },
      ],
      rows: [
        [{ en: 'Configuration["A:B"]', gu: 'Configuration["A:B"]' }, { en: 'One value, read once in `Program.cs`', gu: 'એક value, `Program.cs` માં એક વાર વાંચવાની' }],
        [{ en: 'GetSection(..).Get<T>()', gu: 'GetSection(..).Get<T>()' }, { en: 'You need the whole section while setting up', gu: 'Setup વખતે આખું section જોઈએ' }],
        [{ en: 'IOptions<T>', gu: 'IOptions<T>' }, { en: 'Services need settings', gu: 'Services ને settings જોઈએ' }],
      ],
    },
    { type: 'h', text: { en: 'Secrets', gu: 'Secrets' } },
    {
      type: 'code',
      code: `dotnet user-secrets init
dotnet user-secrets set "ConnectionStrings:Default" "<your-connection-string>"`,
    },
    {
      type: 'tip',
      text: {
        en: 'Never put passwords or keys in `appsettings.json` that goes to Git. Use user secrets on your computer and a secret store on the server.',
        gu: 'Git માં જતી `appsettings.json` માં password કે key ક્યારેય ન લખો. તમારા computer પર user secrets અને server પર secret store વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A spelling mistake in a key. You get `null` or `0`, not an error.', gu: 'Key માં spelling ની ભૂલ. Error નહીં, પણ `null` કે `0` મળે.' },
        { en: 'Using `:` in an environment variable name. Use two underscores `__`, which work on every system.', gu: 'Environment variable ના નામમાં `:` વાપરવું. બે underscore `__` વાપરો, જે દરેક system પર ચાલે.' },
        { en: 'Properties without `set`. Binding cannot fill them in the normal way.', gu: '`set` વગરની properties. Binding તેમને સામાન્ય રીતે ભરી શકતું નથી.' },
        { en: 'Finding a missing setting only when a user hits that page. Check settings when the app starts.', gu: 'ખૂટતી setting ની ખબર user તે page ખોલે ત્યારે પડવી. App શરૂ થાય ત્યારે જ settings તપાસો.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'In the examples the settings are written inside the program, so that each one runs alone as `app.cs`. In a project they come from `appsettings.json`.',
        gu: 'ઉદાહરણોમાં settings program ની અંદર લખી છે, જેથી દરેક `app.cs` તરીકે એકલું ચાલે. Project માં તે `appsettings.json` માંથી આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Read one value', gu: 'ઉદાહરણ 1: એક value વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'We make a small configuration in memory and read keys from it, including a key that does not exist.',
        gu: 'Memory માં નાની configuration બનાવી તેમાંથી keys વાંચીએ છીએ, જેમાં એક એવી key પણ છે જે નથી.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var config = new ConfigurationBuilder()
    .AddInMemoryCollection(new Dictionary<string, string?>
    {
        ["School:Name"] = "Sunrise School",
        ["School:MaxStudents"] = "40"
    })
    .Build();

Console.WriteLine(config["School:Name"]);
Console.WriteLine(config.GetValue<int>("School:MaxStudents") + 5);
Console.WriteLine(config["School:City"] ?? "(not set)");
Console.WriteLine(config.GetValue("School:PageSize", 10));`,
      output: `Sunrise School
45
(not set)
10`,
    },
    {
      type: 'p',
      text: {
        en: 'All values are stored as text. `GetValue<int>` converts, and the second argument of `GetValue` is a default.',
        gu: 'બધી values text તરીકે સચવાય છે. `GetValue<int>` ફેરવી આપે છે અને `GetValue` નો બીજો argument default value છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Read JSON', gu: 'ઉદાહરણ 2: JSON વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'The same kind of JSON as `appsettings.json`, with a list inside it.',
        gu: '`appsettings.json` જેવું જ JSON, જેની અંદર એક list છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using System.Text;

var json = """
{
  "School": {
    "Name": "Sunrise School",
    "Classes": [ "Nursery", "KG", "Std 1" ]
  }
}
""";

var config = new ConfigurationBuilder()
    .AddJsonStream(new MemoryStream(Encoding.UTF8.GetBytes(json)))
    .Build();

var school = config.GetSection("School");
Console.WriteLine(school["Name"]);
Console.WriteLine(school["Classes:0"]);

var classes = school.GetSection("Classes").Get<string[]>() ?? [];
Console.WriteLine(string.Join(", ", classes));`,
      output: `Sunrise School
Nursery
Nursery, KG, Std 1`,
    },
    {
      type: 'list',
      items: [
        { en: '`GetSection` gives one part of the configuration, so keys become shorter.', gu: '`GetSection` configuration નો એક ભાગ આપે છે, એટલે keys ટૂંકી થાય.' },
        { en: 'List items are reached by number: `Classes:0` is the first one.', gu: 'List ની વસ્તુ નંબરથી મળે: `Classes:0` પહેલી છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 3: The later source wins', gu: 'ઉદાહરણ 3: પછીનો source જીતે' } },
    {
      type: 'p',
      text: {
        en: 'Three sources set the same name. Think of them as the JSON file, then the server setting, then the command line.',
        gu: 'ત્રણ sources એ જ નામ ગોઠવે છે. તેમને JSON file, પછી server ની setting, પછી command line ગણો.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var file = new Dictionary<string, string?>
{
    ["School:Name"] = "Name from file",
    ["School:City"] = "Surat"
};
var server = new Dictionary<string, string?> { ["School:Name"] = "Name from server" };

var config = new ConfigurationBuilder()
    .AddInMemoryCollection(file)
    .AddInMemoryCollection(server)
    .Build();

Console.WriteLine(config["School:Name"]);
Console.WriteLine(config["School:City"]);

var withCommandLine = new ConfigurationBuilder()
    .AddConfiguration(config)
    .AddCommandLine(["--School:Name=Name from command line"])
    .Build();

Console.WriteLine(withCommandLine["School:Name"]);`,
      output: `Name from server
Surat
Name from command line`,
    },
    {
      type: 'p',
      text: {
        en: 'Only the keys that are repeated get replaced. `City` stays, because no later source mentions it.',
        gu: 'ફક્ત ફરી લખાયેલી keys બદલાય છે. `City` રહે છે, કારણ કે પછીના કોઈ source માં તે નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Bind to a class with IOptions', gu: 'ઉદાહરણ 4: IOptions વડે class સાથે જોડો' } },
    {
      type: 'p',
      text: {
        en: 'The `School` section fills a `SchoolOptions` object, and a service receives it through DI.',
        gu: '`School` section `SchoolOptions` object ભરે છે અને service તેને DI મારફતે મેળવે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);
builder.Configuration.AddInMemoryCollection(new Dictionary<string, string?>
{
    ["School:Name"] = "Sunrise School",
    ["School:MaxStudents"] = "40"
});

builder.Services.Configure<SchoolOptions>(builder.Configuration.GetSection("School"));
builder.Services.AddSingleton<SchoolService>();

var app = builder.Build();

var service = app.Services.GetRequiredService<SchoolService>();
Console.WriteLine(service.Welcome());

public class SchoolOptions
{
    public string Name { get; set; } = "";
    public int MaxStudents { get; set; }
}

public class SchoolService(IOptions<SchoolOptions> options)
{
    public string Welcome()
    {
        return $"Welcome to {options.Value.Name} ({options.Value.MaxStudents} seats)";
    }
}`,
      output: 'Welcome to Sunrise School (40 seats)',
    },
    {
      type: 'p',
      text: {
        en: 'The property names must match the keys. Big and small letters do not matter. `options.Value` is the filled object.',
        gu: 'Property ના નામ keys સાથે મળવા જોઈએ. નાના મોટા અક્ષરનો ફરક પડતો નથી. `options.Value` એ ભરાયેલો object છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Checked settings in an API', gu: 'ઉદાહરણ 5: API માં ચકાસેલી settings' } },
    {
      type: 'p',
      text: {
        en: 'A realistic setup. The settings have rules, they are checked when the app starts, and an endpoint uses them to answer.',
        gu: 'વાસ્તવિક ગોઠવણી. Settings ના નિયમ છે, app શરૂ થાય ત્યારે તે ચકાસાય છે અને endpoint જવાબ આપવા તે વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using System.ComponentModel.DataAnnotations;
using Microsoft.Extensions.Options;

var builder = WebApplication.CreateBuilder(args);
builder.Configuration.AddInMemoryCollection(new Dictionary<string, string?>
{
    ["School:Name"] = "Sunrise School",
    ["School:MaxStudents"] = "40"
});

builder.Services
    .AddOptions<SchoolOptions>()
    .BindConfiguration("School")
    .ValidateDataAnnotations()
    .ValidateOnStart();

var app = builder.Build();

app.MapGet("/admission/{current:int}", (int current, IOptions<SchoolOptions> options) =>
{
    var school = options.Value;
    var free = Math.Max(0, school.MaxStudents - current);
    return new { school = school.Name, freeSeats = free, open = free > 0 };
});

app.Run();

public class SchoolOptions
{
    [Required]
    public string Name { get; set; } = "";

    [Range(1, 100)]
    public int MaxStudents { get; set; }
}`,
      output: `GET /admission/35
200 OK
{"school":"Sunrise School","freeSeats":5,"open":true}

GET /admission/40
200 OK
{"school":"Sunrise School","freeSeats":0,"open":false}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Change `MaxStudents` to `500` and the app refuses to start, with a message that names the rule. That is much better than a wrong answer later.', gu: '`MaxStudents` ને `500` કરો તો app શરૂ જ નહીં થાય અને message માં કયો નિયમ તૂટ્યો તે કહેશે. પછી ખોટો જવાબ મળવા કરતાં આ ઘણું સારું.' },
        { en: '`BindConfiguration("School")` joins the class with the section.', gu: '`BindConfiguration("School")` class ને section સાથે જોડે છે.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'Difference between `IOptions`, `IOptionsSnapshot` and `IOptionsMonitor`?', gu: '`IOptions`, `IOptionsSnapshot` અને `IOptionsMonitor` માં ફરક?' },
      a: {
        en: '`IOptions` reads once. `IOptionsSnapshot` reads again for each request. `IOptionsMonitor` is a singleton that gives the latest value and can notify you of changes.',
        gu: '`IOptions` એક જ વાર વાંચે. `IOptionsSnapshot` દરેક request પર ફરી વાંચે. `IOptionsMonitor` singleton છે, તાજી value આપે અને ફેરફારની જાણ પણ કરી શકે.',
      },
    },
  ],
};

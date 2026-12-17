import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dependency-injection',
  title: { en: 'Dependency Injection', gu: 'Dependency Injection' },
  summary: {
    en: 'Let the framework give your classes the objects they need.',
    gu: 'તમારી class ને જોઈતા object framework પાસેથી મેળવો.',
  },
  difficulty: 'Medium',
  minutes: 24,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'A **dependency** is an object your class needs to do its work. With **Dependency Injection (DI)** the class does not create it with `new`. It asks for it in the constructor and ASP.NET Core supplies it.',
        gu: '**Dependency** એટલે તમારી class ને કામ કરવા માટે જોઈતો object. **Dependency Injection (DI)** માં class તેને `new` થી જાતે બનાવતી નથી. તે constructor માં માંગે છે અને ASP.NET Core આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'If a class writes `new EmailSender()` inside itself, it is stuck with email. To send SMS you must open the class and change it. In a test it would send real emails. When the class only asks for **something that can send**, you can give it anything.',
        gu: 'Class પોતાની અંદર `new EmailSender()` લખે તો તે email સાથે બંધાઈ જાય. SMS મોકલવા class ખોલીને બદલવી પડે. Test માં તે સાચા email મોકલી દે. Class ફક્ત **મોકલી શકે એવી કોઈ વસ્તુ** માંગે તો તમે તેને કંઈ પણ આપી શકો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A TV remote needs batteries. The batteries are not glued inside. You can put in any brand of the correct size. The **size** is the interface and the **brand** is the class.',
        gu: 'TV remote ને cell જોઈએ. Cell અંદર ચોંટાડેલા નથી હોતા. સાચી size ના કોઈ પણ brand ના cell નાખી શકાય. અહીં **size** એ interface છે અને **brand** એ class છે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'કેવી રીતે કામ કરે, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: 'Write an **interface** that says what is needed.', gu: 'શું જોઈએ તે કહેતું **interface** લખો.' },
        { en: 'Write a **class** that does it.', gu: 'તે કામ કરતી **class** લખો.' },
        { en: '**Register** the pair in `builder.Services`. This list is called the **DI container**.', gu: 'આ જોડીને `builder.Services` માં **register** કરો. આ list ને **DI container** કહે છે.' },
        { en: 'Ask for the interface in a constructor or an endpoint parameter.', gu: 'Constructor અથવા endpoint ના parameter માં interface માંગો.' },
        { en: 'The container creates the object, and also the objects that this object needs.', gu: 'Container object બનાવે છે, અને તે object ને જોઈતા object પણ.' },
      ],
    },
    {
      type: 'code',
      code: `builder.Services.AddScoped<IMessageSender, EmailSender>();`,
    },
    { type: 'h', text: { en: 'Service lifetimes', gu: 'Service lifetimes' } },
    {
      type: 'p',
      text: {
        en: 'The **lifetime** tells the container how long one object should be used before a new one is made.',
        gu: '**Lifetime** container ને કહે છે કે નવો બનાવતા પહેલાં એક object કેટલો સમય વાપરવો.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Lifetime', gu: 'Lifetime' },
        { en: 'New object', gu: 'નવો object ક્યારે' },
        { en: 'Real-life example', gu: 'રોજિંદું ઉદાહરણ' },
      ],
      rows: [
        [
          { en: 'AddTransient', gu: 'AddTransient' },
          { en: 'Every time it is asked for', gu: 'જેટલી વાર માંગો તેટલી વાર' },
          { en: 'A paper cup', gu: 'કાગળનો cup' },
        ],
        [
          { en: 'AddScoped', gu: 'AddScoped' },
          { en: 'Once per HTTP request', gu: 'દરેક HTTP request માં એક વાર' },
          { en: 'A plate for one customer visit', gu: 'એક ગ્રાહકની મુલાકાત માટે એક થાળી' },
        ],
        [
          { en: 'AddSingleton', gu: 'AddSingleton' },
          { en: 'Once for the whole app', gu: 'આખી app માં એક જ વાર' },
          { en: 'The school bell', gu: 'શાળાનો ઘંટ' },
        ],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use DI for objects that **do work**: services, repositories, database contexts, email senders. You do not need it for simple data objects like a `Student` or a `List`. Create those with `new`.',
        gu: '**કામ કરતા** object માટે DI વાપરો: services, repositories, database contexts, email senders. `Student` કે `List` જેવા સાદા data object માટે તેની જરૂર નથી. તે `new` થી બનાવો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting to register a service. The app then says it is unable to resolve the service.', gu: 'Service register કરવાનું ભૂલવું. પછી app કહે છે કે તે service મેળવી (resolve) શકાતી નથી.' },
        { en: 'Putting changing data of one user in a **singleton**. All users share it.', gu: 'એક user નો બદલાતો data **singleton** માં રાખવો. તે બધા users વચ્ચે વહેંચાય છે.' },
        { en: 'Calling `GetService` all over the code. Ask in the constructor, so everyone can see what the class needs.', gu: 'આખા કોડમાં `GetService` call કરવું. Constructor માં માંગો, જેથી class ને શું જોઈએ તે દેખાય.' },
        { en: 'A constructor with very many services. The class is probably doing too much.', gu: 'Constructor માં ઘણી બધી services. Class કદાચ વધુ પડતું કામ કરે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Never inject a **scoped** service into a **singleton**. The singleton would keep it forever. This mistake is called a **captive dependency**.',
        gu: '**Singleton** ની અંદર **scoped** service ક્યારેય inject ન કરો. Singleton તેને કાયમ માટે પકડી રાખશે. આ ભૂલને **captive dependency** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Injection by hand', gu: 'ઉદાહરણ 1: હાથથી injection' } },
    {
      type: 'p',
      text: {
        en: 'First without any framework. `Notifier` receives the sender from outside through its constructor.',
        gu: 'પહેલાં કોઈ framework વગર. `Notifier` ને sender બહારથી constructor મારફતે મળે છે.',
      },
    },
    {
      type: 'code',
      code: `var notifier = new Notifier(new EmailSender());
Console.WriteLine(notifier.Notify("Ravi"));

public interface IMessageSender
{
    string Send(string to);
}

public class EmailSender : IMessageSender
{
    public string Send(string to)
    {
        return $"Email sent to {to}";
    }
}

public class Notifier(IMessageSender sender)
{
    public string Notify(string name)
    {
        return sender.Send(name);
    }
}`,
      output: 'Email sent to Ravi',
    },
    {
      type: 'p',
      text: {
        en: '`Notifier` does not know the word `EmailSender`. That is the whole idea.',
        gu: '`Notifier` ને `EmailSender` શબ્દની ખબર જ નથી. આ જ મુખ્ય વિચાર છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Let the container create it', gu: 'ઉદાહરણ 2: Container ને બનાવવા દો' } },
    {
      type: 'p',
      text: {
        en: 'Now the container does the `new` work. We register the classes and ask for `Notifier`. The first line only gives this console program the web libraries.',
        gu: 'હવે `new` નું કામ container કરે છે. આપણે classes register કરીને `Notifier` માંગીએ છીએ. પહેલી line આ console program ને ફક્ત web libraries આપે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var services = new ServiceCollection();
services.AddSingleton<IMessageSender, SmsSender>();
services.AddTransient<Notifier>();

using var provider = services.BuildServiceProvider();

var notifier = provider.GetRequiredService<Notifier>();
Console.WriteLine(notifier.Notify("Ravi"));

public interface IMessageSender
{
    string Send(string to);
}

public class SmsSender : IMessageSender
{
    public string Send(string to)
    {
        return $"SMS sent to {to}";
    }
}

public class Notifier(IMessageSender sender)
{
    public string Notify(string name)
    {
        return sender.Send(name);
    }
}`,
      output: 'SMS sent to Ravi',
    },
    {
      type: 'p',
      text: {
        en: 'We never wrote `new Notifier`. The container saw that it needs an `IMessageSender` and gave it an `SmsSender`.',
        gu: 'આપણે `new Notifier` લખ્યું જ નથી. Container એ જોયું કે તેને `IMessageSender` જોઈએ અને `SmsSender` આપ્યો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: See the three lifetimes', gu: 'ઉદાહરણ 3: ત્રણેય lifetime જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Every new object takes the next number. Each **scope** here acts like one HTTP request.',
        gu: 'દરેક નવો object પછીનો નંબર લે છે. અહીં દરેક **scope** એક HTTP request જેવું કામ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var services = new ServiceCollection();
services.AddTransient<Cup>();
services.AddScoped<Plate>();
services.AddSingleton<Bell>();

using var provider = services.BuildServiceProvider();

for (int request = 1; request <= 2; request++)
{
    using var scope = provider.CreateScope();
    var sp = scope.ServiceProvider;

    Console.WriteLine($"Request {request}");
    Console.WriteLine($"  Cup:   {sp.GetRequiredService<Cup>().Id}, {sp.GetRequiredService<Cup>().Id}");
    Console.WriteLine($"  Plate: {sp.GetRequiredService<Plate>().Id}, {sp.GetRequiredService<Plate>().Id}");
    Console.WriteLine($"  Bell:  {sp.GetRequiredService<Bell>().Id}, {sp.GetRequiredService<Bell>().Id}");
}

public class Cup
{
    private static int count;
    public int Id { get; } = ++count;
}

public class Plate
{
    private static int count;
    public int Id { get; } = ++count;
}

public class Bell
{
    private static int count;
    public int Id { get; } = ++count;
}`,
      output: `Request 1
  Cup:   1, 2
  Plate: 1, 1
  Bell:  1, 1
Request 2
  Cup:   3, 4
  Plate: 2, 2
  Bell:  1, 1`,
    },
    {
      type: 'list',
      items: [
        { en: 'The cup (transient) is new every time.', gu: 'Cup (transient) દર વખતે નવો છે.' },
        { en: 'The plate (scoped) is the same inside one request, new in the next one.', gu: 'થાળી (scoped) એક request ની અંદર એ જ રહે, પછીની માં નવી.' },
        { en: 'The bell (singleton) is always number 1.', gu: 'ઘંટ (singleton) હંમેશા નંબર 1 જ છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: A fake service for testing', gu: 'ઉદાહરણ 4: Testing માટે નકલી service' } },
    {
      type: 'p',
      text: {
        en: 'We test the fee reminder without sending anything. A fake sender only remembers the names.',
        gu: 'કંઈ પણ મોકલ્યા વગર fee reminder ચકાસીએ છીએ. નકલી sender ફક્ત નામ યાદ રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `var fake = new FakeSender();
var reminder = new FeeReminder(fake);

reminder.Remind(new Dictionary<string, int> { ["Asha"] = 0, ["Ravi"] = 500, ["Meena"] = 200 });

Console.WriteLine($"Messages: {fake.Sent.Count}");
Console.WriteLine(string.Join(", ", fake.Sent));

public interface IMessageSender
{
    void Send(string to);
}

public class FakeSender : IMessageSender
{
    public List<string> Sent { get; } = [];

    public void Send(string to)
    {
        Sent.Add(to);
    }
}

public class FeeReminder(IMessageSender sender)
{
    public void Remind(Dictionary<string, int> pendingFees)
    {
        foreach (var (name, amount) in pendingFees)
        {
            if (amount > 0)
            {
                sender.Send(name);
            }
        }
    }
}`,
      output: `Messages: 2
Ravi, Meena`,
    },
    {
      type: 'p',
      text: {
        en: '`FeeReminder` is the same class in the test and in the real app. Only the object passed in is different.',
        gu: '`FeeReminder` test માં અને ખરી app માં એ જ class છે. ફક્ત અંદર અપાતો object જુદો છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: DI in a Web API', gu: 'ઉદાહરણ 5: Web API માં DI' } },
    {
      type: 'p',
      text: {
        en: 'A realistic app: the controller needs a service, and that service needs a sender and a log that keeps all messages.',
        gu: 'વાસ્તવિક app: controller ને service જોઈએ, અને તે service ને sender અને બધા message સાચવતો log જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllers();
builder.Services.AddSingleton<MessageLog>();
builder.Services.AddScoped<IMessageSender, EmailSender>();
builder.Services.AddScoped<NotifyService>();

var app = builder.Build();
app.MapControllers();
app.Run();

public interface IMessageSender
{
    string Send(string to);
}

public class EmailSender : IMessageSender
{
    public string Send(string to)
    {
        return $"Email sent to {to}";
    }
}

public class MessageLog
{
    public List<string> Lines { get; } = [];
}

public class NotifyService(IMessageSender sender, MessageLog log)
{
    public string Notify(string name)
    {
        var result = sender.Send(name);
        log.Lines.Add(result);
        return result;
    }
}

[ApiController]
[Route("api/[controller]")]
public class NotifyController(NotifyService service, MessageLog log) : ControllerBase
{
    [HttpPost("{name}")]
    public IActionResult Notify(string name)
    {
        return Ok(service.Notify(name));
    }

    [HttpGet]
    public IActionResult History()
    {
        return Ok(log.Lines);
    }
}`,
      output: `POST /api/notify/Ravi
200 OK
Email sent to Ravi

POST /api/notify/Asha
200 OK
Email sent to Asha

GET /api/notify
200 OK
["Email sent to Ravi","Email sent to Asha"]`,
    },
    {
      type: 'list',
      items: [
        { en: '`MessageLog` is a singleton, so the history stays between requests. A real app would also protect the list from two requests writing together.', gu: '`MessageLog` singleton છે, એટલે history requests વચ્ચે ટકે છે. ખરી app list ને બે request ના એકસાથે લખવાથી પણ બચાવે.' },
        { en: 'To switch to SMS you change **one line**: the registration of `IMessageSender`.', gu: 'SMS પર જવા ફક્ત **એક line** બદલવાની: `IMessageSender` નું registration.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'Difference between Transient, Scoped and Singleton?', gu: 'Transient, Scoped અને Singleton માં ફરક?' },
      a: {
        en: 'Transient creates a new object every time, Scoped one per request, and Singleton one for the life of the app.',
        gu: 'Transient દર વખતે નવો object બનાવે, Scoped દરેક request દીઠ એક, અને Singleton app ચાલે ત્યાં સુધી એક જ.',
      },
    },
    {
      q: { en: 'Why use Dependency Injection?', gu: 'Dependency Injection કેમ વાપરવું?' },
      a: {
        en: 'Classes stay loosely connected, so you can swap an implementation or use a fake one in tests without changing the class.',
        gu: 'Class એકબીજા સાથે ઢીલી રીતે જોડાય છે, એટલે class બદલ્યા વગર implementation બદલી શકાય અથવા test માં નકલી object વાપરી શકાય.',
      },
    },
    {
      q: { en: 'How do you use a scoped service inside a background service?', gu: 'Background service માં scoped service કેવી રીતે વાપરશો?' },
      a: {
        en: 'Inject `IServiceScopeFactory`, create a scope for each piece of work, and resolve the service from that scope.',
        gu: '`IServiceScopeFactory` inject કરો, દરેક કામ માટે નવો scope બનાવો અને તે scope માંથી service મેળવો.',
      },
    },
  ],
};

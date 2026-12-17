import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'reflection-attributes',
  title: { en: 'Reflection and attributes', gu: 'Reflection અને attributes' },
  summary: {
    en: 'Let code look at itself and read the labels you put on it.',
    gu: 'કોડ પોતાને જ તપાસે અને તમે લગાવેલા label વાંચે.',
  },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    {
      type: 'p',
      text: {
        en: '**Reflection** means a program can look at its own classes, properties and methods while running. It is like looking in a mirror and counting what you are wearing.',
        gu: '**Reflection** એટલે program ચાલતી વખતે પોતાની class, property અને method જોઈ શકે. અરીસામાં જોઈને પોતે શું પહેર્યું છે તે ગણવા જેવું.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes you write code before you know which classes it will work on. A tool that turns any object into JSON cannot know your `Student` class in advance. It asks at run time: what properties do you have, and what are their values?',
        gu: 'ક્યારેક કોડ કઈ class પર કામ કરશે તે જાણ્યા પહેલાં જ લખવો પડે. કોઈ પણ object ને JSON બનાવતું સાધન તમારી `Student` class અગાઉથી જાણતું નથી. તે run time પર પૂછે છે: તમારી કઈ property છે અને તેમની value શું છે?',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Get the `Type`, using `typeof(Student)` or `object.GetType()`.', gu: '`typeof(Student)` કે `object.GetType()` થી `Type` મેળવો.' },
        { en: 'Ask the type for its members: `GetProperties`, `GetMethods`, `GetMethod`.', gu: 'Type પાસેથી member માગો: `GetProperties`, `GetMethods`, `GetMethod`.' },
        { en: 'Use a member on a real object: `GetValue`, `SetValue`, `Invoke`.', gu: 'સાચા object પર member વાપરો: `GetValue`, `SetValue`, `Invoke`.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Class', gu: 'Class' },
        { en: 'Describes', gu: 'શેની માહિતી' },
      ],
      rows: [
        [
          { en: '`Type`', gu: '`Type`' },
          { en: 'A class, struct, interface or enum', gu: 'Class, struct, interface કે enum' },
        ],
        [
          { en: '`PropertyInfo`', gu: '`PropertyInfo`' },
          { en: 'One property', gu: 'એક property' },
        ],
        [
          { en: '`MethodInfo`', gu: '`MethodInfo`' },
          { en: 'One method', gu: 'એક method' },
        ],
        [
          { en: '`Assembly`', gu: '`Assembly`' },
          { en: 'A whole compiled dll', gu: 'આખી compile થયેલી dll' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Attributes', gu: 'Attributes' } },
    {
      type: 'p',
      text: {
        en: 'An **attribute** is a sticker you put on code, written in `[ ]`. A "Fragile" sticker on a box does nothing alone. Someone must read it and act. In the same way, code uses reflection to read attributes.',
        gu: '**Attribute** એટલે કોડ પર લગાવેલું sticker, જે `[ ]` માં લખાય. ખોખા પર "Fragile" sticker પોતે કંઈ કરતું નથી. કોઈએ વાંચીને તે પ્રમાણે વર્તવું પડે. તેમ કોડ reflection થી attribute વાંચે છે.',
      },
    },
    { type: 'h', text: { en: 'Where you already see it', gu: 'તમે આ ક્યાં જુઓ છો' } },
    {
      type: 'list',
      items: [
        { en: '`[HttpGet]` and `[Route]` in Web API.', gu: 'Web API માં `[HttpGet]` અને `[Route]`.' },
        { en: '`[Required]` for input validation.', gu: 'Input validation માટે `[Required]`.' },
        { en: '`[Fact]` in unit tests.', gu: 'Unit test માં `[Fact]`.' },
        { en: '`[Obsolete]` to warn that something is old.', gu: 'કંઈક જૂનું છે તેવી ચેતવણી માટે `[Obsolete]`.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for general tools such as validators, mappers and plug-in loaders. For normal business code, call members directly.', gu: 'Validator, mapper અને plug-in loader જેવા સામાન્ય સાધન માટે વાપરો. સાદા business કોડમાં member સીધા call કરો.' },
        { en: 'A name written as a string, such as `"Greet"`, breaks silently when you rename. Prefer `nameof`.', gu: '`"Greet"` જેવું string માં લખેલું નામ rename કરતા ચૂપચાપ તૂટે. `nameof` વાપરો.' },
        { en: '`GetMethod` returns `null` when nothing is found. Always check.', gu: 'કંઈ ન મળે તો `GetMethod` `null` આપે. હંમેશા તપાસો.' },
        { en: 'Reflection is slower than normal code. Cache the result, or use **source generators** which write the code at build time.', gu: 'Reflection સામાન્ય કોડ કરતાં ધીમું છે. પરિણામ cache કરો, અથવા **source generators** વાપરો, જે build વખતે જ કોડ લખી આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Ask an object what it is', gu: 'ઉદાહરણ 1: Object ને પૂછો કે તું કોણ છે' } },
    {
      type: 'p',
      text: {
        en: '`GetType` tells the real type of any value, even when the variable is only an `object`.',
        gu: 'Variable ફક્ત `object` હોય તો પણ `GetType` કોઈ પણ value નો સાચો type કહે છે.',
      },
    },
    {
      type: 'code',
      code: `object[] things = [42, "hello", 3.5, true];

foreach (var thing in things)
{
    Console.WriteLine($"{thing} is {thing.GetType().Name}");
}`,
      output: `42 is Int32
hello is String
3.5 is Double
True is Boolean`,
    },
    { type: 'h', text: { en: 'Example 2: List properties and values', gu: 'ઉદાહરણ 2: Property અને value ની યાદી' } },
    {
      type: 'p',
      text: {
        en: 'This loop prints every property of a student without writing the property names. Add a new property and it is printed too.',
        gu: 'આ loop property ના નામ લખ્યા વગર student ની દરેક property છાપે છે. નવી property ઉમેરો તો તે પણ છપાય.',
      },
    },
    {
      type: 'code',
      code: `var student = new Student { Name = "Asha", Marks = 90 };

foreach (var property in typeof(Student).GetProperties())
{
    Console.WriteLine($"{property.Name} = {property.GetValue(student)}");
}

class Student
{
    public string Name { get; set; } = "";
    public int Marks { get; set; }
}`,
      output: `Name = Asha
Marks = 90`,
    },
    { type: 'h', text: { en: 'Example 3: Call a method by its name', gu: 'ઉદાહરણ 3: નામથી method call કરો' } },
    {
      type: 'p',
      text: {
        en: 'The method name is only text, as if a user typed it. We find the method and run it, and handle a name that does not exist.',
        gu: 'Method નું નામ ફક્ત text છે, જાણે user એ લખ્યું હોય. આપણે method શોધીને ચલાવીએ છીએ, અને ન હોય તેવું નામ પણ સંભાળીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `var robot = new Robot();
string[] commands = ["Dance", "Sing", "Fly"];

foreach (string command in commands)
{
    var method = typeof(Robot).GetMethod(command);

    if (method is null)
    {
        Console.WriteLine($"I cannot {command}");
        continue;
    }

    method.Invoke(robot, null);
}

class Robot
{
    public void Dance()
    {
        Console.WriteLine("Dancing");
    }

    public void Sing()
    {
        Console.WriteLine("Singing");
    }
}`,
      output: `Dancing
Singing
I cannot Fly`,
    },
    {
      type: 'p',
      text: {
        en: 'In real programs, never run a method name that comes from a stranger without an allowed list.',
        gu: 'સાચા program માં, અજાણ્યા પાસેથી આવેલું method નામ મંજૂર યાદી તપાસ્યા વગર કદી ન ચલાવો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Your own attribute', gu: 'ઉદાહરણ 4: પોતાનું attribute' } },
    {
      type: 'p',
      text: {
        en: 'We stick a friendly label on a property and read it while printing. A property without a label shows its normal name.',
        gu: 'આપણે property પર સમજાય તેવું label લગાવીને છાપતી વખતે વાંચીએ છીએ. Label વગરની property પોતાનું સામાન્ય નામ બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Reflection;

var student = new Student { Name = "Ravi", Age = 12 };

foreach (var property in typeof(Student).GetProperties())
{
    var label = property.GetCustomAttribute<LabelAttribute>();
    Console.WriteLine($"{label?.Text ?? property.Name}: {property.GetValue(student)}");
}

[AttributeUsage(AttributeTargets.Property)]
class LabelAttribute(string text) : Attribute
{
    public string Text { get; } = text;
}

class Student
{
    [Label("Student Name")]
    public string Name { get; set; } = "";

    public int Age { get; set; }
}`,
      output: `Student Name: Ravi
Age: 12`,
    },
    { type: 'h', text: { en: 'Example 5: A small form validator', gu: 'ઉદાહરણ 5: નાનો form validator' } },
    {
      type: 'p',
      text: {
        en: 'One `Validate` method checks any form. The rules are stickers on the properties. This is the idea behind validation in ASP.NET Core.',
        gu: 'એક જ `Validate` method કોઈ પણ form તપાસે છે. નિયમ property પર લગાવેલા sticker છે. ASP.NET Core ની validation પાછળ આ જ વિચાર છે.',
      },
    },
    {
      type: 'code',
      code: `#:property PublishAot=false
using System.Reflection;

var form = new SignUpForm { Name = "", City = "Surat", Password = "abc" };

foreach (string error in Validate(form))
{
    Console.WriteLine(error);
}

static List<string> Validate(object model)
{
    var errors = new List<string>();

    foreach (var property in model.GetType().GetProperties())
    {
        var rule = property.GetCustomAttribute<MinLengthRuleAttribute>();
        if (rule is null)
        {
            continue;
        }

        var value = property.GetValue(model) as string ?? "";
        if (value.Length < rule.Length)
        {
            errors.Add($"{property.Name} needs at least {rule.Length} characters");
        }
    }

    return errors;
}

[AttributeUsage(AttributeTargets.Property)]
class MinLengthRuleAttribute(int length) : Attribute
{
    public int Length { get; } = length;
}

class SignUpForm
{
    [MinLengthRule(1)]
    public string Name { get; set; } = "";

    [MinLengthRule(3)]
    public string City { get; set; } = "";

    [MinLengthRule(8)]
    public string Password { get; set; } = "";
}`,
      output: `Name needs at least 1 characters
Password needs at least 8 characters`,
    },
    {
      type: 'p',
      text: {
        en: '`City` passes its rule, so it gives no error. To check a new form you only add attributes, `Validate` does not change. The first line `#:property` only hides a publishing warning when you run this as a single file.',
        gu: 'પહેલી `#:property` line એક file તરીકે ચલાવો ત્યારે આવતી publish ની warning છુપાવે છે. `City` નિયમ પાળે છે, એટલે error નથી. નવું form તપાસવા ફક્ત attribute લગાવો, `Validate` બદલાતી નથી.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'An attribute only describes. Nothing happens until some code reads it.',
        gu: 'Attribute ફક્ત માહિતી આપે છે. કોઈ કોડ તેને વાંચે નહીં ત્યાં સુધી કશું થતું નથી.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is reflection used for?', gu: 'Reflection શા માટે વપરાય છે?' },
      a: {
        en: 'To inspect types and call members at run time. Dependency injection, serializers, ORMs and test frameworks use it.',
        gu: 'Run time પર type તપાસવા અને member call કરવા. Dependency injection, serializer, ORM અને test framework તે વાપરે છે.',
      },
    },
    {
      q: { en: 'How do you create a custom attribute?', gu: 'Custom attribute કેવી રીતે બનાવાય?' },
      a: {
        en: 'Make a class that inherits from `Attribute`, optionally limit it with `[AttributeUsage]`, and read it with `GetCustomAttribute`.',
        gu: '`Attribute` માંથી inherit કરતી class બનાવો, જરૂર હોય તો `[AttributeUsage]` થી મર્યાદા મૂકો, અને `GetCustomAttribute` થી વાંચો.',
      },
    },
  ],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'nullable-types',
  title: { en: 'Nullable types', gu: 'Nullable types' },
  summary: {
    en: 'Handle "no value" safely.',
    gu: '"કોઈ value નથી" ને સલામત રીતે સંભાળો.',
  },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What is null?', gu: 'null એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: '`null` means **no value**. In an exam, 0 marks and "absent" are not the same. `int?` lets you store the "absent" case as `null`.',
        gu: '`null` એટલે **કોઈ value નથી**. પરીક્ષામાં 0 marks અને "ગેરહાજર" એક નથી. `int?` થી "ગેરહાજર" ને `null` તરીકે રાખી શકાય.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'Think of a form with a box for "middle name". Some people leave it empty. Empty does not mean the form is broken; your program just has to expect it.',
        gu: 'Form માં "middle name" નું ખાનું વિચારો. ઘણા તે ખાલી રાખે છે. ખાલી હોવાથી form ખોટું નથી; તમારા program એ તેની તૈયારી રાખવી પડે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'Using something that is `null` is one of the most common crashes: `NullReferenceException`. Nullable types let you say clearly which values may be missing, so the compiler can warn you **before** the program runs.',
        gu: '`null` વસ્તુ વાપરવાથી થતો crash, `NullReferenceException`, સૌથી સામાન્ય છે. Nullable types થી સ્પષ્ટ કહી શકાય કે કઈ value ન પણ હોય, એટલે compiler program ચાલે તે **પહેલાં** ચેતવી શકે.',
      },
    },
    { type: 'h', text: { en: 'Two kinds of nullable', gu: 'Nullable ના બે પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'Example', gu: 'ઉદાહરણ' },
        { en: 'What happens', gu: 'શું થાય' },
      ],
      rows: [
        [
          { en: 'Nullable value type', gu: 'Nullable value type' },
          { en: '`int?`, `bool?`, `DateTime?`', gu: '`int?`, `bool?`, `DateTime?`' },
          { en: 'A real wrapper, `Nullable<T>`, with `HasValue` and `Value`.', gu: '`HasValue` અને `Value` વાળું સાચું આવરણ, `Nullable<T>`.' },
        ],
        [
          { en: 'Nullable reference type', gu: 'Nullable reference type' },
          { en: '`string?`, `Student?`', gu: '`string?`, `Student?`' },
          { en: 'A note for the compiler, used to give warnings.', gu: 'Compiler માટેની નોંધ, જેથી તે warning આપે.' },
        ],
      ],
    },
    {
      type: 'p',
      text: {
        en: '`string` means "should never be null". `string?` means "may be null". The compiler warns you if you forget to check.',
        gu: '`string` એટલે "કદી null ન હોવી જોઈએ". `string?` એટલે "null હોઈ શકે". ચકાસવાનું ભૂલો તો compiler warning આપે છે.',
      },
    },
    { type: 'h', text: { en: 'The null operators', gu: 'Null operators' } },
    {
      type: 'table',
      head: [
        { en: 'Operator', gu: 'Operator' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`?.`', gu: '`?.`' }, { en: 'Continue only if not null.', gu: 'Null ન હોય તો જ આગળ વધો.' }],
        [{ en: '`??`', gu: '`??`' }, { en: 'Use a backup value if null.', gu: 'Null હોય તો બીજી value વાપરો.' }],
        [{ en: '`??=`', gu: '`??=`' }, { en: 'Set a value only if it is null.', gu: 'Null હોય તો જ value મૂકો.' }],
        [{ en: '`!`', gu: '`!`' }, { en: 'Tell the compiler "trust me, not null".', gu: 'Compiler ને કહો "ભરોસો રાખ, null નથી".' }],
      ],
    },
    { type: 'h', text: { en: 'How to handle a nullable value', gu: 'Nullable value કેવી રીતે સંભાળવી?' } },
    {
      type: 'list',
      items: [
        { en: 'Ask: is it really allowed to be missing? If not, do not add `?`.', gu: 'પહેલાં પૂછો: શું તે ખરેખર ન હોય તે ચાલે? ન ચાલે તો `?` ન મૂકો.' },
        { en: 'Before using it, check with `is not null`, or give a backup with `??`.', gu: 'વાપરતાં પહેલાં `is not null` થી તપાસો, અથવા `??` થી બીજી value આપો.' },
        { en: 'After a check, the compiler knows it is not null and stops warning.', gu: 'તપાસ પછી compiler જાણે છે કે તે null નથી અને warning બંધ કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Reading `.Value` of an `int?` that is `null`. It throws `InvalidOperationException`.', gu: '`null` વાળા `int?` નું `.Value` વાંચવું. `InvalidOperationException` આવે.' },
        { en: 'Ignoring compiler warnings about null. They usually point to a real bug.', gu: 'Null વિશેની compiler warning અવગણવી. તે ઘણી વાર સાચી ભૂલ બતાવે છે.' },
        { en: 'Believing `string?` stops a null at run time. It only helps while compiling; data from outside still needs a check.', gu: '`string?` program ચાલતી વખતે null રોકે છે તેમ માનવું. તે ફક્ત compile વખતે મદદ કરે; બહારથી આવતો data તપાસવો જ પડે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The `!` operator only hides the warning. If the value is really `null`, the program can still crash.',
        gu: '`!` operator ફક્ત warning છુપાવે છે. Value ખરેખર `null` હોય તો program crash થઈ શકે.',
      },
    },

    { type: 'h', text: { en: 'Example 1: Absent or marks', gu: 'ઉદાહરણ 1: ગેરહાજર કે marks' } },
    {
      type: 'p',
      text: {
        en: 'An `int?` first holds nothing and later holds a number.',
        gu: '`int?` માં પહેલાં કંઈ નથી અને પછી સંખ્યા આવે છે.',
      },
    },
    {
      type: 'code',
      code: `int? marks = null;

Console.WriteLine(marks.HasValue);
Console.WriteLine(marks ?? 0);

marks = 75;
Console.WriteLine(marks.HasValue);
Console.WriteLine(marks.Value);`,
      output: `False
0
True
75`,
    },

    { type: 'h', text: { en: 'Example 2: A missing nickname', gu: 'ઉદાહરણ 2: ન આપેલું nickname' } },
    {
      type: 'p',
      text: {
        en: 'Use `?.`, `??` and `??=` on a `string?`.',
        gu: '`string?` પર `?.`, `??` અને `??=` વાપરો.',
      },
    },
    {
      type: 'code',
      code: `string? nickName = null;

Console.WriteLine(nickName?.Length ?? 0);

nickName ??= "Guest";
Console.WriteLine(nickName);

if (nickName is not null)
{
    Console.WriteLine(nickName.Length);
}`,
      output: `0
Guest
5`,
    },
    {
      type: 'p',
      text: {
        en: '`nickName?.Length` gives `null` instead of crashing, and `?? 0` turns that into 0.',
        gu: '`nickName?.Length` crash થવાને બદલે `null` આપે છે અને `?? 0` તેને 0 બનાવે છે.',
      },
    },

    { type: 'h', text: { en: 'Example 3: Average with missing marks', gu: 'ઉદાહરણ 3: ખૂટતા marks સાથે average' } },
    {
      type: 'p',
      text: {
        en: 'Absent students must not pull the average down, so we skip them.',
        gu: 'ગેરહાજર વિદ્યાર્થીને લીધે average ઘટવું ન જોઈએ, એટલે તેમને છોડી દઈએ.',
      },
    },
    {
      type: 'code',
      code: `int?[] marks = [80, null, 60, null, 100];

int total = 0;
int present = 0;

foreach (int? mark in marks)
{
    if (mark is int value)
    {
        total += value;
        present++;
    }
}

Console.WriteLine($"Present: {present}");
Console.WriteLine($"Average: {total / present}");
Console.WriteLine($"Absent: {marks.Count(m => m is null)}");`,
      output: `Present: 3
Average: 80
Absent: 2`,
    },
    {
      type: 'p',
      text: {
        en: '`mark is int value` checks for a value and puts it in `value` in one step.',
        gu: '`mark is int value` એક જ step માં value છે કે નહીં તપાસે અને તેને `value` માં મૂકે છે.',
      },
    },

    { type: 'h', text: { en: 'Example 4: Search that may find nothing', gu: 'ઉદાહરણ 4: કંઈ ન મળે તેવી શોધ' } },
    {
      type: 'p',
      text: {
        en: 'A return type of `string?` tells the caller: "you may get nothing back".',
        gu: '`string?` return type call કરનારને કહે છે: "કદાચ કંઈ ન પણ મળે".',
      },
    },
    {
      type: 'code',
      code: `string? FindCapital(string state)
{
    return state switch
    {
        "Gujarat" => "Gandhinagar",
        "Rajasthan" => "Jaipur",
        _ => null
    };
}

string? first = FindCapital("Gujarat");
string second = FindCapital("Atlantis") ?? "Unknown";

Console.WriteLine(first?.ToUpper());
Console.WriteLine(second);

try
{
    int? count = null;
    Console.WriteLine(count!.Value);
}
catch (InvalidOperationException)
{
    Console.WriteLine("Using ! did not create a value");
}`,
      output: `GANDHINAGAR
Unknown
Using ! did not create a value`,
    },

    { type: 'h', text: { en: 'Example 5: A student profile', gu: 'ઉદાહરણ 5: વિદ્યાર્થીની profile' } },
    {
      type: 'p',
      text: {
        en: 'A realistic record where some details are required and some are optional, even nested ones.',
        gu: 'એક વાસ્તવિક record, જેમાં અમુક વિગત ફરજિયાત અને અમુક મરજિયાત છે, અંદરની વિગત પણ.',
      },
    },
    {
      type: 'code',
      code: `var students = new Dictionary<int, Student>
{
    [1] = new Student("Asha", "98250", new Address("Surat", "395003"), 17),
    [2] = new Student("Ravi", null, null, null)
};

void Show(int id)
{
    if (!students.TryGetValue(id, out Student? student))
    {
        Console.WriteLine($"{id}: not found");
        return;
    }

    string phone = student.Phone ?? "no phone";
    string city = student.Address?.City ?? "no city";
    string age = student.Age?.ToString() ?? "not given";

    Console.WriteLine($"{student.Name}: {phone}, {city}, age {age}");
}

Show(1);
Show(2);
Show(3);

record Address(string City, string? PinCode);
record Student(string Name, string? Phone, Address? Address, int? Age);`,
      output: `Asha: 98250, Surat, age 17
Ravi: no phone, no city, age not given
3: not found`,
    },
    {
      type: 'list',
      items: [
        { en: '`Name` has no `?`, so every student must have a name.', gu: '`Name` પર `?` નથી, એટલે દરેક વિદ્યાર્થીનું નામ હોવું જ જોઈએ.' },
        { en: '`student.Address?.City` is safe even when there is no address at all.', gu: 'Address ન હોય તો પણ `student.Address?.City` સલામત છે.' },
        { en: 'Checking "not found" first and returning early keeps the rest of the method simple.', gu: 'પહેલાં "not found" તપાસીને return કરવાથી બાકીની method સરળ રહે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Prefer `??` and `is not null` over `!`. Use `!` only when you truly know more than the compiler.',
        gu: '`!` કરતાં `??` અને `is not null` પસંદ કરો. Compiler કરતાં તમે ખરેખર વધુ જાણતા હો ત્યારે જ `!` વાપરો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is a `NullReferenceException`?', gu: '`NullReferenceException` શું છે?' },
      a: {
        en: 'The error you get when you use a member of an object that is `null`.',
        gu: '`null` હોય તેવા object નું કોઈ member વાપરો ત્યારે આવતી error.',
      },
    },
    {
      q: { en: 'Is `int?` a new type?', gu: 'શું `int?` નવો type છે?' },
      a: {
        en: 'It is a short form of `Nullable<int>`, a struct that holds a value and a flag saying whether the value exists.',
        gu: 'તે `Nullable<int>` નું ટૂંકું રૂપ છે. આ એક struct છે, જે value અને value છે કે નહીં તેની નિશાની રાખે છે.',
      },
    },
  ],
};

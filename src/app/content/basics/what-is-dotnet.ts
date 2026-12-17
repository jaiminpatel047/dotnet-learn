import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'what-is-dotnet',
  title: { en: 'What is .NET and C#?', gu: '.NET અને C# શું છે?' },
  summary: {
    en: 'Understand the platform and the language before writing code.',
    gu: 'કોડ લખતા પહેલાં platform અને language સમજો.',
  },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**.NET** is a free platform made by Microsoft to build applications: websites, APIs, mobile apps, desktop apps and games. **C#** (say "C sharp") is the main language we write on .NET.',
        gu: '**.NET** એ Microsoft નું બનાવેલું મફત platform છે, જેના પર website, API, mobile app, desktop app અને game બને છે. **C#** ("સી શાર્પ") એ .NET પર કોડ લખવાની મુખ્ય language છે.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'A **programming language** is the way we give instructions to a computer. A **platform** is everything that helps those instructions run: a compiler, a runtime and thousands of ready-made pieces of code called **libraries**.',
        gu: '**Programming language** એટલે computer ને સૂચના આપવાની રીત. **Platform** એટલે તે સૂચના ચલાવવામાં મદદ કરતું બધું: compiler, runtime અને **libraries** તરીકે ઓળખાતા હજારો તૈયાર કોડ.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A computer understands only **machine code**, which is long rows of numbers. People cannot write big programs that way. So we write in C#, which looks close to English, and .NET translates it for the computer.',
        gu: 'Computer ફક્ત **machine code** સમજે છે, જે આંકડાની લાંબી હારમાળા છે. માણસ એ રીતે મોટા program લખી ન શકે. એટલે આપણે અંગ્રેજી જેવી લાગતી C# માં લખીએ છીએ, અને .NET તેને computer માટે અનુવાદ કરે છે.',
      },
    },
    {
      type: 'list',
      items: [
        {
          en: 'You do not start from zero. Libraries already know how to print text, read files, call websites and work with dates.',
          gu: 'શૂન્યથી શરૂ કરવું પડતું નથી. Text print કરવો, file વાંચવી, website call કરવી અને તારીખ સાથે કામ કરવું libraries ને પહેલેથી આવડે છે.',
        },
        {
          en: 'You do not clean up memory by hand. .NET does it for you.',
          gu: 'Memory હાથથી સાફ કરવી પડતી નથી. .NET તે કામ કરી દે છે.',
        },
        {
          en: 'The same code can run on Windows, Linux and macOS.',
          gu: 'એ જ કોડ Windows, Linux અને macOS પર ચાલી શકે છે.',
        },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a kitchen. C# is the **recipe you write**. .NET is the **kitchen** that has the stove and tools needed to cook it. The libraries are the ready masala packets: you do not grind every spice yourself.',
        gu: 'રસોડાનું ઉદાહરણ લો. C# એ તમે લખેલી **રેસિપી** છે. .NET એ **રસોડું** છે, જેમાં રાંધવા માટે ગેસ અને સાધનો છે. Libraries એટલે તૈયાર મસાલાના પેકેટ: દરેક મસાલો જાતે દળવો પડતો નથી.',
      },
    },
    { type: 'h', text: { en: 'How your code runs, step by step', gu: 'તમારો કોડ કેવી રીતે ચાલે છે, એક પછી એક પગલું' } },
    {
      type: 'list',
      items: [
        { en: 'You write C# code in a `.cs` file.', gu: 'તમે `.cs` file માં C# કોડ લખો છો.' },
        {
          en: 'The **compiler** checks it for mistakes and turns it into **IL** (Intermediate Language).',
          gu: '**Compiler** તેમાં ભૂલ તપાસે છે અને તેને **IL** (Intermediate Language) માં ફેરવે છે.',
        },
        {
          en: 'The IL is saved in a file called an **assembly**, usually ending in `.dll`.',
          gu: 'તે IL **assembly** નામની file માં save થાય છે, જે સામાન્ય રીતે `.dll` થી પૂરી થાય છે.',
        },
        {
          en: 'The **CLR** (Common Language Runtime) turns IL into machine code while the program runs. This is called **JIT** (Just In Time) compilation.',
          gu: 'Program ચાલે ત્યારે **CLR** (Common Language Runtime) IL ને machine code માં ફેરવે છે. તેને **JIT** (Just In Time) compilation કહે છે.',
        },
        {
          en: 'While the program runs, the **garbage collector** frees memory that is no longer used.',
          gu: 'Program ચાલતો હોય ત્યારે **garbage collector** કામ વગરની memory ખાલી કરે છે.',
        },
      ],
    },
    { type: 'h', text: { en: 'Names you will hear', gu: 'વારંવાર સંભળાતા નામ' } },
    {
      type: 'table',
      head: [
        { en: 'Name', gu: 'નામ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [
          { en: '.NET Framework', gu: '.NET Framework' },
          { en: 'The old version. Runs only on Windows.', gu: 'જૂનું version. ફક્ત Windows પર ચાલે.' },
        ],
        [
          { en: '.NET (Core)', gu: '.NET (Core)' },
          { en: 'The modern version. Runs on Windows, Linux and macOS.', gu: 'નવું version. Windows, Linux અને macOS પર ચાલે.' },
        ],
        [
          { en: 'SDK', gu: 'SDK' },
          { en: 'Tools to build applications.', gu: 'Application બનાવવા માટેના tools.' },
        ],
        [
          { en: 'Runtime', gu: 'Runtime' },
          { en: 'Only what is needed to run an application.', gu: 'Application ચલાવવા પૂરતું જ.' },
        ],
        [
          { en: 'NuGet', gu: 'NuGet' },
          { en: 'The online store of extra libraries.', gu: 'વધારાની libraries નો online ભંડાર.' },
        ],
        [
          { en: 'ASP.NET Core', gu: 'ASP.NET Core' },
          { en: 'The part of .NET for websites and APIs.', gu: 'Website અને API બનાવવા માટેનો .NET નો ભાગ.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: '.NET is a good choice for business software, web APIs, websites, background services, desktop tools and games (the Unity game engine uses C#). For a very tiny chip with almost no memory, people usually pick a lower-level language such as C.',
        gu: 'Business software, web API, website, background service, desktop tool અને game (Unity game engine C# વાપરે છે) માટે .NET સારી પસંદગી છે. લગભગ નહિવત memory વાળી નાની chip માટે લોકો સામાન્ય રીતે C જેવી નીચલા સ્તરની language પસંદ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        {
          en: 'Thinking C# and .NET are the same thing. C# is the language, .NET is the platform.',
          gu: 'C# અને .NET ને એક જ માનવા. C# language છે, .NET platform છે.',
        },
        {
          en: 'Installing only the runtime and then finding that `dotnet new` does not work. To write code you need the **SDK**.',
          gu: 'ફક્ત runtime install કરવો અને પછી `dotnet new` ન ચાલે. કોડ લખવા માટે **SDK** જોઈએ.',
        },
        {
          en: 'Following very old tutorials written for **.NET Framework** while you are using modern .NET.',
          gu: 'તમે નવું .NET વાપરતા હો ત્યારે **.NET Framework** માટેના ઘણા જૂના tutorial follow કરવા.',
        },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The examples below are complete programs. Save one as `app.cs` and run `dotnet run app.cs`. This needs .NET 10 or newer.',
        gu: 'નીચેના ઉદાહરણ પૂરા program છે. કોઈ એકને `app.cs` નામે save કરો અને `dotnet run app.cs` ચલાવો. તે માટે .NET 10 કે તેથી નવું version જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Say hello', gu: 'ઉદાહરણ 1: Hello કહો' } },
    {
      type: 'p',
      text: {
        en: 'The smallest useful C# program. One line prints one message.',
        gu: 'સૌથી નાનો ઉપયોગી C# program. એક line એક message print કરે છે.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine("Hello from C# running on .NET");`,
      output: 'Hello from C# running on .NET',
    },
    {
      type: 'p',
      text: {
        en: '`Console` is a ready-made class from the .NET libraries. `WriteLine` is the work it can do for you.',
        gu: '`Console` એ .NET libraries નો તૈયાર class છે. `WriteLine` એ તે તમારા માટે કરી શકે તેવું કામ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Let the computer calculate', gu: 'ઉદાહરણ 2: Computer પાસે ગણતરી કરાવો' } },
    {
      type: 'p',
      text: {
        en: 'A program runs line by line, from top to bottom. Here it adds the price of two things.',
        gu: 'Program ઉપરથી નીચે એક પછી એક line ચાલે છે. અહીં તે બે વસ્તુની કિંમતનો સરવાળો કરે છે.',
      },
    },
    {
      type: 'code',
      code: `int pen = 10;
int book = 45;
int total = pen + book;

Console.WriteLine($"Pen: {pen}");
Console.WriteLine($"Book: {book}");
Console.WriteLine($"Total: {total}");`,
      output: `Pen: 10
Book: 45
Total: 55`,
    },
    {
      type: 'p',
      text: {
        en: '`int` means a whole number. The `$` before the text lets you place a value inside `{ }`.',
        gu: '`int` એટલે પૂર્ણ સંખ્યા. Text ની આગળનો `$` તમને `{ }` ની અંદર value મૂકવા દે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Use ready-made libraries', gu: 'ઉદાહરણ 3: તૈયાર libraries વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'We find the biggest number, a square root and capital letters without writing that logic ourselves. .NET already has it.',
        gu: 'સૌથી મોટી સંખ્યા, વર્ગમૂળ અને capital અક્ષર આપણે જાતે logic લખ્યા વગર મેળવીએ છીએ. .NET પાસે તે પહેલેથી છે.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(Math.Max(12, 30));
Console.WriteLine(Math.Sqrt(81));
Console.WriteLine("gujarat".ToUpper());
Console.WriteLine(string.Join(" | ", new[] { "C#", "CLR", "SDK" }));`,
      output: `30
9
GUJARAT
C# | CLR | SDK`,
    },
    {
      type: 'list',
      items: [
        { en: '`Math` holds common calculations.', gu: '`Math` માં સામાન્ય ગણતરીઓ છે.' },
        { en: '`ToUpper` is something every string knows how to do.', gu: '`ToUpper` દરેક string ને આવડતું કામ છે.' },
        { en: '`string.Join` glues many words together with a separator.', gu: '`string.Join` ઘણા શબ્દોને વચ્ચે નિશાની મૂકીને જોડે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: See the types .NET uses', gu: 'ઉદાહરણ 4: .NET કયા type વાપરે છે તે જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'C# words like `int` and `string` are short names for .NET types. Every language on .NET shares these same types.',
        gu: '`int` અને `string` જેવા C# શબ્દો .NET type ના ટૂંકા નામ છે. .NET પરની દરેક language આ જ type વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `int count = 5;
string word = "five";
bool ready = true;

Console.WriteLine(count.GetType());
Console.WriteLine(word.GetType());
Console.WriteLine(ready.GetType());
Console.WriteLine(typeof(int) == typeof(System.Int32));`,
      output: `System.Int32
System.String
System.Boolean
True`,
    },
    {
      type: 'p',
      text: {
        en: '`GetType` asks the runtime, while the program is running, what kind of value this is. `System` is the main namespace (a named group) of .NET libraries.',
        gu: '`GetType` program ચાલતો હોય ત્યારે runtime ને પૂછે છે કે આ કયા પ્રકારની value છે. `System` એ .NET libraries નું મુખ્ય namespace (નામવાળું જૂથ) છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A small marks report', gu: 'ઉદાહરણ 5: ગુણનો નાનો report' } },
    {
      type: 'p',
      text: {
        en: 'A realistic little program: it keeps a student\'s marks, then prints the total, the highest and the average using library methods.',
        gu: 'એક વાસ્તવિક નાનો program: તે વિદ્યાર્થીના ગુણ રાખે છે, પછી library methods વાપરીને કુલ, સૌથી વધુ અને સરેરાશ print કરે છે.',
      },
    },
    {
      type: 'code',
      code: `string student = "Meera";
int[] marks = { 80, 90, 70 };

int total = marks.Sum();
int highest = marks.Max();
double average = marks.Average();

Console.WriteLine($"Student: {student}");
Console.WriteLine($"Total: {total}");
Console.WriteLine($"Highest: {highest}");
Console.WriteLine($"Average: {average}");`,
      output: `Student: Meera
Total: 240
Highest: 90
Average: 80`,
    },
    {
      type: 'p',
      text: {
        en: '`int[]` is a list of numbers. `Sum`, `Max` and `Average` come from **LINQ**, a library that is part of .NET. You will learn each of these in later lessons.',
        gu: '`int[]` એ સંખ્યાઓની યાદી છે. `Sum`, `Max` અને `Average` **LINQ** માંથી આવે છે, જે .NET નો જ એક library ભાગ છે. આ બધું તમે આગળના lessons માં શીખશો.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Remember this line: **you write C#, the compiler makes IL, the CLR runs it**.',
        gu: 'આ લીટી યાદ રાખો: **તમે C# લખો છો, compiler IL બનાવે છે, CLR તેને ચલાવે છે**.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the CLR?', gu: 'CLR શું છે?' },
      a: {
        en: 'The Common Language Runtime. It runs .NET programs: it converts IL to machine code, manages memory and handles exceptions.',
        gu: 'Common Language Runtime. તે .NET program ચલાવે છે: IL ને machine code માં ફેરવે, memory સંભાળે અને exception હેન્ડલ કરે.',
      },
    },
    {
      q: { en: 'What is the difference between the SDK and the Runtime?', gu: 'SDK અને Runtime માં શું ફરક છે?' },
      a: {
        en: 'The SDK is for developers to build apps and it includes the runtime. The runtime only runs apps.',
        gu: 'SDK developer માટે છે, app બનાવવા માટે, અને તેમાં runtime પણ આવે. Runtime ફક્ત app ચલાવે છે.',
      },
    },
  ],
};

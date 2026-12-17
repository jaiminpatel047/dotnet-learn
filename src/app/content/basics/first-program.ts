import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'first-program',
  title: { en: 'Your first C# program', gu: 'તમારો પહેલો C# program' },
  summary: {
    en: 'Install the SDK, create a console app and print a message.',
    gu: 'SDK install કરો, console app બનાવો અને message print કરો.',
  },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **program** is a list of instructions that the computer follows. A **console app** is the simplest kind of program: it shows text in a terminal window and reads what you type there.',
        gu: '**Program** એટલે computer પાળે તેવી સૂચનાઓની યાદી. **Console app** સૌથી સરળ પ્રકારનો program છે: તે terminal window માં text બતાવે છે અને તમે ત્યાં જે type કરો તે વાંચે છે.',
      },
    },
    { type: 'h', text: { en: 'Why start with a console app', gu: 'Console app થી શરૂઆત કેમ' } },
    {
      type: 'p',
      text: {
        en: 'There are no buttons, colours or web pages to worry about. You can focus only on C#. Everything you learn here also works later in websites and APIs.',
        gu: 'Button, રંગ કે web page ની ચિંતા નથી. તમે ફક્ત C# પર ધ્યાન આપી શકો. અહીં જે શીખો તે આગળ website અને API માં પણ કામ લાગે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A console app is like a chat with a shopkeeper: he asks a question, you answer, he replies. One message at a time, in order.',
        gu: 'Console app દુકાનદાર સાથેની વાતચીત જેવો છે: તે સવાલ પૂછે, તમે જવાબ આપો, તે સામો જવાબ આપે. એક પછી એક, ક્રમમાં.',
      },
    },
    { type: 'h', text: { en: 'Step by step setup', gu: 'એક પછી એક પગલું' } },
    {
      type: 'list',
      items: [
        {
          en: 'Download the **.NET SDK** from `dot.net` and install it. You can use Visual Studio or VS Code as your editor.',
          gu: '`dot.net` પરથી **.NET SDK** download કરીને install કરો. Editor તરીકે Visual Studio અથવા VS Code વાપરી શકો.',
        },
        {
          en: 'Open a terminal and type `dotnet --version`. A version number means the install worked.',
          gu: 'Terminal ખોલો અને `dotnet --version` type કરો. Version નંબર દેખાય તો install બરાબર થયું છે.',
        },
        {
          en: 'Create a new project, go into its folder and run it with the commands below.',
          gu: 'નીચેના command થી નવો project બનાવો, તેના folder માં જાઓ અને ચલાવો.',
        },
      ],
    },
    {
      type: 'code',
      code: `dotnet new console -n HelloApp
cd HelloApp
dotnet run`,
      output: 'Hello, World!',
    },
    {
      type: 'table',
      head: [
        { en: 'Command or file', gu: 'Command કે file' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [
          { en: '`dotnet new console`', gu: '`dotnet new console`' },
          { en: 'Creates a new console project.', gu: 'નવો console project બનાવે છે.' },
        ],
        [
          { en: '`dotnet run`', gu: '`dotnet run`' },
          { en: 'Builds the code and runs it.', gu: 'કોડ build કરીને ચલાવે છે.' },
        ],
        [
          { en: '`Program.cs`', gu: '`Program.cs`' },
          { en: 'The file where your code lives.', gu: 'જેમાં તમારો કોડ હોય છે તે file.' },
        ],
        [
          { en: '`HelloApp.csproj`', gu: '`HelloApp.csproj`' },
          { en: 'The settings of the project.', gu: 'Project ની settings.' },
        ],
        [
          { en: '`dotnet run app.cs`', gu: '`dotnet run app.cs`' },
          { en: 'Runs a single `.cs` file with no project (.NET 10 or newer).', gu: 'Project વગર એક જ `.cs` file ચલાવે છે (.NET 10 કે તેથી નવું).' },
        ],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Open `Program.cs`. The lines you write there are called **top-level statements**. They run from top to bottom. Behind the scenes the compiler puts them inside a method named `Main`, which is where every C# program starts.',
        gu: '`Program.cs` ખોલો. ત્યાં તમે લખો તે lines ને **top-level statements** કહે છે. તે ઉપરથી નીચે ચાલે છે. પાછળથી compiler તેમને `Main` નામની method ની અંદર મૂકે છે, જ્યાંથી દરેક C# program શરૂ થાય છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '`Console.WriteLine` prints a line on the screen.', gu: '`Console.WriteLine` screen પર એક line print કરે છે.' },
        { en: '`Console.Write` prints without moving to the next line.', gu: '`Console.Write` print કરે છે પણ નવી line પર જતું નથી.' },
        { en: '`Console.ReadLine` reads what the user types.', gu: '`Console.ReadLine` user જે type કરે તે વાંચે છે.' },
        { en: '`$"..."` lets you put a variable inside text using `{ }`.', gu: '`$"..."` થી text ની અંદર `{ }` વાપરીને variable મૂકી શકાય.' },
        { en: 'Every statement ends with a semicolon `;`.', gu: 'દરેક statement semicolon `;` થી પૂરું થાય છે.' },
        { en: 'A line starting with `//` is a **comment**. The computer ignores it.', gu: '`//` થી શરૂ થતી line **comment** છે. Computer તેને અવગણે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use a console app', gu: 'Console app ક્યારે વાપરવો' } },
    {
      type: 'p',
      text: {
        en: 'Use it for learning, for trying a small idea, and for tools that run without a screen, such as a job that renames files or imports data.',
        gu: 'શીખવા માટે, નાનો વિચાર અજમાવવા માટે, અને screen વગર ચાલતા tools માટે વાપરો, જેમ કે file ના નામ બદલવા કે data import કરવાનું કામ.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting the semicolon `;` at the end of a line.', gu: 'Line ના અંતે semicolon `;` ભૂલી જવું.' },
        { en: 'Writing `console` instead of `Console`.', gu: '`Console` ને બદલે `console` લખવું.' },
        { en: 'Using single quotes for text. Text needs `"double quotes"`; single quotes are for one letter.', gu: 'Text માટે single quote વાપરવો. Text માટે `"double quotes"` જોઈએ; single quote એક જ અક્ષર માટે છે.' },
        { en: 'Running `dotnet run` from the wrong folder.', gu: 'ખોટા folder માંથી `dotnet run` ચલાવવું.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'C# is **case sensitive**. `console` and `Console` are not the same.',
        gu: 'C# **case sensitive** છે. `console` અને `Console` અલગ ગણાય.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Print a few lines', gu: 'ઉદાહરણ 1: થોડી lines print કરો' } },
    {
      type: 'p',
      text: {
        en: 'Each `WriteLine` prints one line, in the same order as you wrote them.',
        gu: 'દરેક `WriteLine` એક line print કરે છે, તમે લખી હોય તે જ ક્રમમાં.',
      },
    },
    {
      type: 'code',
      code: `// This line is a comment
Console.WriteLine("Namaste!");
Console.WriteLine("I am learning C#.");
Console.WriteLine("This is my first program.");`,
      output: `Namaste!
I am learning C#.
This is my first program.`,
    },
    { type: 'h', text: { en: 'Example 2: Write and WriteLine', gu: 'ઉદાહરણ 2: Write અને WriteLine' } },
    {
      type: 'p',
      text: {
        en: 'This shows the difference between staying on the same line and moving to the next one.',
        gu: 'એ જ line પર રહેવા અને નવી line પર જવા વચ્ચેનો ફરક આમાં દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `Console.Write("One ");
Console.Write("Two ");
Console.WriteLine("Three");
Console.WriteLine();
Console.WriteLine("Four");`,
      output: `One Two Three

Four`,
    },
    {
      type: 'p',
      text: {
        en: 'An empty `Console.WriteLine()` prints a blank line.',
        gu: 'ખાલી `Console.WriteLine()` એક કોરી line print કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Ask for a name', gu: 'ઉદાહરણ 3: નામ પૂછો' } },
    {
      type: 'p',
      text: {
        en: 'The program asks a question, waits for you to type, and then greets you. Here the user typed `Asha`.',
        gu: 'Program સવાલ પૂછે છે, તમે type કરો તેની રાહ જુએ છે અને પછી આવકાર આપે છે. અહીં user એ `Asha` type કર્યું.',
      },
    },
    {
      type: 'code',
      code: `Console.Write("What is your name? ");
string? name = Console.ReadLine();
Console.WriteLine($"Welcome, {name}!");`,
      output: `What is your name? Asha
Welcome, Asha!`,
    },
    {
      type: 'p',
      text: {
        en: '`string?` means the value is text and may also be empty (`null`), for example when there is no input at all.',
        gu: '`string?` એટલે value text છે અને ખાલી (`null`) પણ હોઈ શકે, જેમ કે કોઈ input જ ન હોય ત્યારે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Read numbers and add them', gu: 'ઉદાહરણ 4: સંખ્યા વાંચીને સરવાળો કરો' } },
    {
      type: 'p',
      text: {
        en: '`ReadLine` always gives text. To do math, convert the text to a number first. Here the user typed `7` and `5`.',
        gu: '`ReadLine` હંમેશા text આપે છે. ગણિત કરવા માટે પહેલાં text ને સંખ્યામાં ફેરવો. અહીં user એ `7` અને `5` type કર્યા.',
      },
    },
    {
      type: 'code',
      code: `Console.Write("First number: ");
int first = int.Parse(Console.ReadLine()!);

Console.Write("Second number: ");
int second = int.Parse(Console.ReadLine()!);

Console.WriteLine($"Sum is {first + second}");`,
      output: `First number: 7
Second number: 5
Sum is 12`,
    },
    {
      type: 'list',
      items: [
        { en: '`int.Parse` turns the text `"7"` into the number `7`.', gu: '`int.Parse` text `"7"` ને સંખ્યા `7` માં ફેરવે છે.' },
        { en: '`!` tells the compiler "I am sure this is not null".', gu: '`!` compiler ને કહે છે કે "મને ખાતરી છે કે આ null નથી".' },
        { en: 'If the user types `abc`, `int.Parse` stops the program with an error. The next example fixes that.', gu: 'User `abc` type કરે તો `int.Parse` error સાથે program અટકાવે છે. આગળનું ઉદાહરણ તે સુધારે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: A safe age calculator', gu: 'ઉદાહરણ 5: સલામત ઉંમર calculator' } },
    {
      type: 'p',
      text: {
        en: 'A realistic program checks the input before using it. `int.TryParse` does not crash; it just answers true or false. Here the user typed `Ravi` and `2000`.',
        gu: 'વાસ્તવિક program input વાપરતા પહેલાં તેને ચકાસે છે. `int.TryParse` crash થતું નથી; ફક્ત true કે false કહે છે. અહીં user એ `Ravi` અને `2000` type કર્યા.',
      },
    },
    {
      type: 'code',
      code: `const int currentYear = 2026;

Console.Write("Your name: ");
string? name = Console.ReadLine();

Console.Write("Year of birth: ");
string? input = Console.ReadLine();

if (int.TryParse(input, out int birthYear))
{
    int age = currentYear - birthYear;
    Console.WriteLine($"{name}, you turn {age} in {currentYear}.");
}
else
{
    Console.WriteLine("Please type the year in numbers.");
}`,
      output: `Your name: Ravi
Year of birth: 2000
Ravi, you turn 26 in 2026.`,
    },
    {
      type: 'p',
      text: {
        en: '`const` is a value that never changes. `if / else` picks one of two paths; you will study it in a later lesson. Try typing `abc` as the year and see the other message.',
        gu: '`const` એટલે કદી ન બદલાતી value. `if / else` બે માંથી એક રસ્તો પસંદ કરે છે; તે આગળના lesson માં શીખશો. વર્ષ તરીકે `abc` type કરીને બીજો message જુઓ.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Type the examples yourself instead of copying. Small typing mistakes teach you how to read error messages.',
        gu: 'Copy કરવાને બદલે ઉદાહરણ જાતે type કરો. Type કરવાની નાની ભૂલો તમને error message વાંચતા શીખવે છે.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the entry point of a C# program?', gu: 'C# program ક્યાંથી શરૂ થાય છે?' },
      a: {
        en: 'The `Main` method. With top-level statements the compiler creates `Main` for you.',
        gu: '`Main` method થી. Top-level statements વાપરો તો compiler `Main` જાતે બનાવી દે છે.',
      },
    },
  ],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'arrays-strings',
  title: { en: 'Arrays and strings', gu: 'Arrays અને strings' },
  summary: { en: 'Store many values and work with text.', gu: 'ઘણી values રાખો અને લખાણ સાથે કામ કરો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **array** keeps many values of the same type. Its size is fixed. Counting starts from **0**. A **string** is text: a row of characters, one after another.',
        gu: '**Array** એક જ type ની ઘણી values રાખે છે. તેની size fix હોય છે. ગણતરી **0** થી શરૂ થાય છે. **String** એટલે લખાણ: એક પછી એક ગોઠવાયેલા અક્ષરો.',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Marks of 40 students would need 40 variables. One array holds them all under one name, and a loop can go through them. Strings are everywhere too: names, emails, messages, addresses.',
        gu: '40 વિદ્યાર્થીના ગુણ માટે 40 variable જોઈએ. એક array તે બધાને એક નામ નીચે રાખે છે, અને loop તેમાંથી પસાર થઈ શકે છે. Strings પણ બધે છે: નામ, email, message, સરનામું.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An array is like a row of numbered lockers. The number of lockers is decided when they are built, and you open one by its number. The first locker is number **0**.',
        gu: 'Array નંબર વાળા locker ની હાર જેવો છે. Locker કેટલા હશે તે બનાવતી વખતે નક્કી થાય છે, અને તમે નંબરથી ખોલો છો. પહેલા locker નો નંબર **0** છે.',
      },
    },
    { type: 'h', text: { en: 'How arrays work', gu: 'Array કેવી રીતે કામ કરે છે' } },
    {
      type: 'code',
      code: `int[] marks = { 55, 90, 70 };
int[] other = [1, 2, 3];
int[] empty = new int[5];`,
    },
    {
      type: 'list',
      items: [
        { en: 'The position number is called the **index**. `marks[0]` is the first item.', gu: 'સ્થાન નંબરને **index** કહે છે. `marks[0]` પહેલી item છે.' },
        { en: '`Length` tells how many items there are. The last index is `Length - 1`.', gu: '`Length` કેટલી items છે તે કહે છે. છેલ્લો index `Length - 1` છે.' },
        { en: '`new int[5]` makes five boxes, all filled with `0`.', gu: '`new int[5]` પાંચ ખાના બનાવે છે, બધામાં `0` ભરેલું.' },
        { en: '`[^1]` means the first item from the end.', gu: '`[^1]` એટલે છેડેથી પહેલી item.' },
      ],
    },
    { type: 'h', text: { en: 'How strings work', gu: 'String કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'A string is **immutable**: it never changes. Every change makes a new string. So `text.ToUpper()` does not change `text`; you must keep the result. When you join text many times in a loop, use `StringBuilder`.',
        gu: 'String **immutable** છે: તે કદી બદલાતી નથી. દરેક ફેરફાર નવી string બનાવે છે. એટલે `text.ToUpper()` `text` ને બદલતું નથી; પરિણામ તમારે સાચવવું પડે. Loop માં વારંવાર text જોડવો હોય તો `StringBuilder` વાપરો.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'Method' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`Trim()`', gu: '`Trim()`' }, { en: 'Removes spaces from both ends.', gu: 'બંને છેડેથી space કાઢે છે.' }],
        [{ en: '`ToUpper()` / `ToLower()`', gu: '`ToUpper()` / `ToLower()`' }, { en: 'Capital or small letters.', gu: 'Capital કે small અક્ષર.' }],
        [{ en: '`Contains()`', gu: '`Contains()`' }, { en: 'Is this text inside?', gu: 'આ text અંદર છે?' }],
        [{ en: '`Replace()`', gu: '`Replace()`' }, { en: 'Swaps one piece of text for another.', gu: 'Text ના એક ટુકડાને બીજાથી બદલે છે.' }],
        [{ en: '`Split()`', gu: '`Split()`' }, { en: 'Cuts one string into an array.', gu: 'એક string ને કાપીને array બનાવે છે.' }],
        [{ en: '`string.Join()`', gu: '`string.Join()`' }, { en: 'Glues an array into one string.', gu: 'Array ને જોડીને એક string બનાવે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use them', gu: 'ક્યારે વાપરવા' } },
    {
      type: 'p',
      text: {
        en: 'Use an array when you know how many items there are, such as the 7 days of a week. When items will be added or removed, use `List<T>`, which you will learn later.',
        gu: 'કેટલી items છે તે ખબર હોય ત્યારે array વાપરો, જેમ કે અઠવાડિયાના 7 દિવસ. Items ઉમેરવાની કે કાઢવાની હોય ત્યારે `List<T>` વાપરો, જે તમે આગળ શીખશો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Reading `marks[3]` when there are only 3 items. You get `IndexOutOfRangeException`.', gu: 'ફક્ત 3 items હોય ત્યારે `marks[3]` વાંચવું. `IndexOutOfRangeException` આવે છે.' },
        { en: 'Writing `text.Trim();` and expecting `text` to change.', gu: '`text.Trim();` લખીને `text` બદલાશે તેવી અપેક્ષા રાખવી.' },
        { en: 'Forgetting that comparing is case sensitive: `"Asha" == "asha"` is `False`.', gu: 'સરખામણી case sensitive છે તે ભૂલી જવું: `"Asha" == "asha"` `False` છે.' },
        { en: '`Array.Sort` changes the original array. Copy it first if you need the old order.', gu: '`Array.Sort` મૂળ array ને જ બદલે છે. જૂનો ક્રમ જોઈતો હોય તો પહેલાં copy કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Make an array and read it', gu: 'ઉદાહરણ 1: Array બનાવો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Read the first item, the last item and the size.',
        gu: 'પહેલી item, છેલ્લી item અને size વાંચો.',
      },
    },
    {
      type: 'code',
      code: `int[] marks = { 55, 90, 70 };

Console.WriteLine(marks[0]);
Console.WriteLine(marks[^1]);
Console.WriteLine(marks.Length);

marks[0] = 60;
Console.WriteLine(marks[0]);`,
      output: `55
70
3
60`,
    },
    {
      type: 'p',
      text: {
        en: 'The size cannot change, but the value in any position can.',
        gu: 'Size બદલી શકાતી નથી, પણ કોઈ પણ સ્થાનની value બદલી શકાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Sort, search and total', gu: 'ઉદાહરણ 2: ગોઠવો, શોધો અને સરવાળો કરો' } },
    {
      type: 'p',
      text: {
        en: '.NET has ready tools for common array work.',
        gu: 'Array ના સામાન્ય કામ માટે .NET પાસે તૈયાર સાધનો છે.',
      },
    },
    {
      type: 'code',
      code: `int[] marks = { 55, 90, 70 };

Array.Sort(marks);
Console.WriteLine(string.Join(", ", marks));

Array.Reverse(marks);
Console.WriteLine(string.Join(", ", marks));

Console.WriteLine(Array.IndexOf(marks, 70));
Console.WriteLine(marks.Sum());`,
      output: `55, 70, 90
90, 70, 55
1
215`,
    },
    {
      type: 'p',
      text: {
        en: '`Array.IndexOf` gives the position of a value, or `-1` when it is not found.',
        gu: '`Array.IndexOf` value નું સ્થાન આપે છે, અથવા ન મળે તો `-1`.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Work with text', gu: 'ઉદાહરણ 3: લખાણ સાથે કામ' } },
    {
      type: 'p',
      text: {
        en: 'Common string methods. The original `text` stays the same.',
        gu: 'સામાન્ય string methods. મૂળ `text` એ જ રહે છે.',
      },
    },
    {
      type: 'code',
      code: `string text = "  Learn DotNet  ";

Console.WriteLine(text.Trim());
Console.WriteLine(text.ToUpper().Trim());
Console.WriteLine(text.Contains("Dot"));
Console.WriteLine(text.Trim().Replace("Learn", "Love"));
Console.WriteLine($"[{text}]");`,
      output: `Learn DotNet
LEARN DOTNET
True
Love DotNet
[  Learn DotNet  ]`,
    },
    {
      type: 'p',
      text: {
        en: 'The last line proves that the spaces are still there: every method returned a **new** string.',
        gu: 'છેલ્લી line સાબિત કરે છે કે space હજુ ત્યાં જ છે: દરેક method એ **નવી** string આપી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Build text with StringBuilder', gu: 'ઉદાહરણ 4: StringBuilder થી text બનાવો' } },
    {
      type: 'p',
      text: {
        en: '`StringBuilder` is like a notebook where you keep writing, instead of taking a new page for every word.',
        gu: '`StringBuilder` એવી નોટબુક છે જેમાં તમે લખતા રહો, દરેક શબ્દ માટે નવું પાનું લેવું ન પડે.',
      },
    },
    {
      type: 'code',
      code: `var builder = new System.Text.StringBuilder();

for (int i = 1; i <= 5; i++)
{
    builder.Append(i);
}

Console.WriteLine(builder.ToString());

builder.Clear();
builder.Append("Hello").Append(' ').Append("World");
Console.WriteLine(builder.ToString());`,
      output: `12345
Hello World`,
    },
    { type: 'h', text: { en: 'Example 5: Clean a list of names', gu: 'ઉદાહરણ 5: નામની યાદી સાફ કરો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: a user typed names in one line with messy spaces and letters. We split them, tidy each one and print a numbered list.',
        gu: 'એક વાસ્તવિક કામ: user એ એક જ line માં આડાઅવળા space અને અક્ષરો સાથે નામ લખ્યા છે. આપણે તેમને છૂટા પાડીએ, દરેકને સુધારીએ અને નંબર સાથે યાદી print કરીએ.',
      },
    },
    {
      type: 'code',
      code: `string input = " asha, RAVI ,meera,, kiran ";

string[] names = input.Split(',',
    StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries);

for (int i = 0; i < names.Length; i++)
{
    names[i] = char.ToUpper(names[i][0]) + names[i][1..].ToLower();
}

Array.Sort(names);

for (int i = 0; i < names.Length; i++)
{
    Console.WriteLine($"{i + 1}. {names[i]}");
}

Console.WriteLine($"Total: {names.Length}");
Console.WriteLine(string.Join(" | ", names));`,
      output: `1. Asha
2. Kiran
3. Meera
4. Ravi
Total: 4
Asha | Kiran | Meera | Ravi`,
    },
    {
      type: 'list',
      items: [
        { en: '`Split` cuts at every comma. The two options drop empty pieces and trim spaces.', gu: '`Split` દરેક comma પર કાપે છે. બે options ખાલી ટુકડા કાઢે છે અને space trim કરે છે.' },
        { en: '`names[i][0]` is the first letter. `names[i][1..]` is everything after it.', gu: '`names[i][0]` પહેલો અક્ષર છે. `names[i][1..]` તેના પછીનું બધું.' },
        { en: 'We use `i + 1` because people count from 1, not 0.', gu: 'માણસ 0 થી નહીં, 1 થી ગણે છે, એટલે `i + 1` વાપર્યું છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'To compare text without caring about capital letters, use `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)`.',
        gu: 'Capital અક્ષરની પરવા વગર text સરખાવવા `string.Equals(a, b, StringComparison.OrdinalIgnoreCase)` વાપરો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Why is `StringBuilder` faster than `+` in a loop?', gu: 'Loop માં `+` કરતાં `StringBuilder` કેમ ઝડપી છે?' },
      a: {
        en: '`+` creates a new string every time. `StringBuilder` changes one internal buffer.',
        gu: '`+` દર વખતે નવી string બનાવે છે. `StringBuilder` અંદરના એક જ buffer માં ફેરફાર કરે છે.',
      },
    },
  ],
};

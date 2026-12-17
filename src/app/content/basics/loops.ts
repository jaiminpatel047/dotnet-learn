import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'loops',
  title: { en: 'Loops', gu: 'Loops (પુનરાવર્તન)' },
  summary: { en: 'Repeat work without writing it again and again.', gu: 'એક જ કામ વારંવાર લખ્યા વગર કરો.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **loop** runs the same block of code again and again, until you tell it to stop. One round of a loop is called an **iteration**.',
        gu: '**Loop** કોડના એક જ ટુકડાને વારંવાર ચલાવે છે, જ્યાં સુધી તમે અટકવા ન કહો. Loop ના એક ચક્કરને **iteration** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Printing 1 to 100 would need 100 lines without a loop. With a loop it needs about 3. And often you do not even know how many items there are, for example the number of students in a list.',
        gu: 'Loop વગર 1 થી 100 print કરવા 100 lines જોઈએ. Loop સાથે લગભગ 3. અને ઘણી વાર કેટલી items છે તે પણ ખબર નથી હોતી, જેમ કે યાદીમાં કેટલા વિદ્યાર્થી છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'When you serve rotli at lunch, you repeat "make one, serve one" while someone is still hungry. When everyone says "enough", you stop. That "while" is the condition of the loop.',
        gu: 'જમવામાં રોટલી પીરસતી વખતે, કોઈ ભૂખ્યું હોય ત્યાં સુધી "એક વણો, એક પીરસો" ચાલે છે. બધા "બસ" કહે એટલે અટકો. આ "ત્યાં સુધી" જ loop ની condition છે.',
      },
    },
    { type: 'h', text: { en: 'The four loops', gu: 'ચાર loops' } },
    {
      type: 'table',
      head: [
        { en: 'Loop', gu: 'Loop' },
        { en: 'Use it when', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: 'for', gu: 'for' }, { en: 'You know how many times.', gu: 'કેટલી વાર ચલાવવું તે ખબર હોય.' }],
        [{ en: 'foreach', gu: 'foreach' }, { en: 'You read every item of a list.', gu: 'List ની દરેક item વાંચવી હોય.' }],
        [{ en: 'while', gu: 'while' }, { en: 'Repeat while a condition is true.', gu: 'Condition true હોય ત્યાં સુધી.' }],
        [{ en: 'do while', gu: 'do while' }, { en: 'Run at least one time.', gu: 'ઓછામાં ઓછું એક વાર ચલાવવું હોય.' }],
      ],
    },
    { type: 'h', text: { en: 'How a for loop works', gu: 'for loop કેવી રીતે ચાલે છે' } },
    {
      type: 'code',
      code: `for (start; condition; step)
{
    // work to repeat
}`,
    },
    {
      type: 'list',
      items: [
        { en: '**Start** runs once, for example `int i = 1`.', gu: '**Start** એક જ વાર ચાલે છે, જેમ કે `int i = 1`.' },
        { en: '**Condition** is checked before every round. If it is `false`, the loop ends.', gu: '**Condition** દરેક ચક્કર પહેલાં ચકાસાય છે. `false` હોય તો loop પૂરી થાય છે.' },
        { en: 'The **body** inside `{ }` runs.', gu: '`{ }` ની અંદરનો **body** ચાલે છે.' },
        { en: '**Step** runs after the body, for example `i++`, and then the condition is checked again.', gu: 'Body પછી **step** ચાલે છે, જેમ કે `i++`, અને ફરી condition ચકાસાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: '`break` stops the loop. `continue` skips to the next round.',
        gu: '`break` loop બંધ કરે છે. `continue` સીધા આગળના ચક્કર પર જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Infinite loop**: the condition never becomes `false` because you forgot to change the counter. Press `Ctrl + C` to stop the program.', gu: '**Infinite loop**: counter બદલવાનું ભૂલી જવાથી condition કદી `false` થતી નથી. Program રોકવા `Ctrl + C` દબાવો.' },
        { en: '**Off by one**: using `<=` where you need `<`. An array of 3 items has positions 0, 1 and 2 only.', gu: '**Off by one**: `<` ની જગ્યાએ `<=` વાપરવું. 3 items વાળા array માં ફક્ત 0, 1 અને 2 સ્થાન હોય છે.' },
        { en: 'Adding or removing items of a list while a `foreach` is reading it. This throws an error.', gu: '`foreach` list વાંચતું હોય ત્યારે તેમાં item ઉમેરવી કે કાઢવી. તેનાથી error આવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Count with for', gu: 'ઉદાહરણ 1: for થી ગણતરી' } },
    {
      type: 'p',
      text: {
        en: 'Print numbers going up and then going down.',
        gu: 'પહેલાં ચડતા ક્રમમાં અને પછી ઊતરતા ક્રમમાં સંખ્યા print કરો.',
      },
    },
    {
      type: 'code',
      code: `for (int i = 1; i <= 3; i++)
{
    Console.WriteLine(i);
}

for (int i = 10; i >= 6; i -= 2)
{
    Console.WriteLine(i);
}`,
      output: `1
2
3
10
8
6`,
    },
    {
      type: 'p',
      text: {
        en: '`i++` adds 1 each round. `i -= 2` takes away 2 each round.',
        gu: '`i++` દરેક ચક્કરમાં 1 ઉમેરે છે. `i -= 2` દરેક ચક્કરમાં 2 ઘટાડે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Read a list with foreach', gu: 'ઉદાહરણ 2: foreach થી યાદી વાંચો' } },
    {
      type: 'p',
      text: {
        en: '`foreach` hands you one item at a time. There is no counter to manage.',
        gu: '`foreach` તમને એક પછી એક item આપે છે. કોઈ counter સંભાળવો પડતો નથી.',
      },
    },
    {
      type: 'code',
      code: `string[] fruits = { "Mango", "Banana", "Apple" };

foreach (var fruit in fruits)
{
    Console.WriteLine($"I like {fruit}");
}`,
      output: `I like Mango
I like Banana
I like Apple`,
    },
    { type: 'h', text: { en: 'Example 3: while and do while', gu: 'ઉદાહરણ 3: while અને do while' } },
    {
      type: 'p',
      text: {
        en: 'The money in a piggy bank grows until it reaches the goal. Then we see that `do while` runs once even when its condition is false.',
        gu: 'ગલ્લામાં પૈસા લક્ષ્ય સુધી પહોંચે ત્યાં સુધી વધે છે. પછી જોઈએ છીએ કે condition false હોય તો પણ `do while` એક વાર ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `int savings = 0;
int weeks = 0;

while (savings < 100)
{
    savings += 30;
    weeks++;
}
Console.WriteLine($"{savings} saved in {weeks} weeks");

int number = 50;
do
{
    Console.WriteLine($"do ran with {number}");
}
while (number < 10);`,
      output: `120 saved in 4 weeks
do ran with 50`,
    },
    { type: 'h', text: { en: 'Example 4: break, continue and a loop inside a loop', gu: 'ઉદાહરણ 4: break, continue અને loop ની અંદર loop' } },
    {
      type: 'p',
      text: {
        en: 'We skip number 2, stop at number 5, and then draw a triangle of stars using two loops.',
        gu: 'આપણે 2 છોડીએ છીએ, 5 પર અટકીએ છીએ, અને પછી બે loops થી તારાનો ત્રિકોણ દોરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `for (int i = 1; i <= 10; i++)
{
    if (i == 2)
    {
        continue;
    }

    if (i == 5)
    {
        break;
    }

    Console.WriteLine(i);
}

for (int row = 1; row <= 3; row++)
{
    for (int star = 1; star <= row; star++)
    {
        Console.Write("*");
    }
    Console.WriteLine();
}`,
      output: `1
3
4
*
**
***`,
    },
    {
      type: 'p',
      text: {
        en: 'For every one round of the outer loop (a row), the inner loop (the stars) runs fully.',
        gu: 'બહારની loop (row) ના દરેક એક ચક્કર માટે અંદરની loop (stars) પૂરી ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Class result summary', gu: 'ઉદાહરણ 5: Class ના પરિણામનો સારાંશ' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: go through all marks, then count the passes, find the total and find the highest mark.',
        gu: 'એક વાસ્તવિક કામ: બધા ગુણ તપાસો, પછી પાસ થયેલા ગણો, કુલ શોધો અને સૌથી વધુ ગુણ શોધો.',
      },
    },
    {
      type: 'code',
      code: `string[] names = { "Asha", "Ravi", "Meera", "Kiran" };
int[] marks = { 78, 30, 91, 45 };

int total = 0;
int passed = 0;
int topIndex = 0;

for (int i = 0; i < names.Length; i++)
{
    string result = marks[i] >= 35 ? "Pass" : "Fail";
    Console.WriteLine($"{names[i]}: {marks[i]} {result}");

    total += marks[i];

    if (marks[i] >= 35)
    {
        passed++;
    }

    if (marks[i] > marks[topIndex])
    {
        topIndex = i;
    }
}

Console.WriteLine($"Passed: {passed} of {names.Length}");
Console.WriteLine($"Total marks: {total}");
Console.WriteLine($"Topper: {names[topIndex]}");`,
      output: `Asha: 78 Pass
Ravi: 30 Fail
Meera: 91 Pass
Kiran: 45 Pass
Passed: 3 of 4
Total marks: 244
Topper: Meera`,
    },
    {
      type: 'list',
      items: [
        { en: 'We use `for` here because the same position `i` is needed in both arrays.', gu: 'અહીં `for` વાપર્યું છે કારણ કે બંને array માં એક જ સ્થાન `i` જોઈએ છે.' },
        { en: '`total`, `passed` and `topIndex` are created **before** the loop, so they keep their values between rounds.', gu: '`total`, `passed` અને `topIndex` loop ની **પહેલાં** બનાવ્યા છે, એટલે ચક્કર વચ્ચે તેમની value જળવાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If you only need the items, use `foreach`. If you need the position number, use `for`.',
        gu: 'ફક્ત items જોઈતી હોય તો `foreach` વાપરો. સ્થાન નંબર જોઈતો હોય તો `for` વાપરો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Difference between `while` and `do while`?', gu: '`while` અને `do while` માં ફરક?' },
      a: {
        en: '`while` checks the condition first. `do while` runs the body first, so it runs at least once.',
        gu: '`while` પહેલાં condition ચકાસે છે. `do while` પહેલાં કોડ ચલાવે છે, એટલે ઓછામાં ઓછું એક વાર ચાલે જ.',
      },
    },
  ],
};

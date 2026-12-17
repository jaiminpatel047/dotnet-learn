import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'operators-conditions',
  title: { en: 'Operators and conditions', gu: 'Operators અને conditions' },
  summary: { en: 'Do calculations and make decisions.', gu: 'ગણતરી કરો અને નિર્ણય લો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **operator** is a symbol that does something with values, such as `+` or `>`. A **condition** is a question with a yes or no answer (`true` or `false`), and the program chooses what to do based on it.',
        gu: '**Operator** એ values સાથે કંઈક કરતી નિશાની છે, જેમ કે `+` કે `>`. **Condition** એ હા કે ના (`true` કે `false`) જવાબ વાળો સવાલ છે, અને program તેના આધારે શું કરવું તે નક્કી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without conditions a program would do exactly the same thing every time. With them it can react: allow login only if the password is right, give a discount only above a certain amount.',
        gu: 'Condition વગર program દર વખતે એકસરખું જ કામ કરત. તેનાથી તે પરિસ્થિતિ મુજબ વર્તે છે: password સાચો હોય તો જ login, અમુક રકમથી ઉપર હોય તો જ discount.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '"If it is raining, take an umbrella, otherwise wear a cap." You check one thing and then do one of two actions. That is exactly `if / else`.',
        gu: '"વરસાદ હોય તો છત્રી લો, નહીંતર ટોપી પહેરો." તમે એક વાત ચકાસો છો અને પછી બે માંથી એક કામ કરો છો. આ જ `if / else` છે.',
      },
    },
    { type: 'h', text: { en: 'The operators', gu: 'Operators' } },
    {
      type: 'list',
      items: [
        { en: 'Math: `+  -  *  /  %`', gu: 'ગણિત: `+  -  *  /  %`' },
        { en: 'Compare: `==  !=  >  <  >=  <=`', gu: 'સરખામણી: `==  !=  >  <  >=  <=`' },
        { en: 'Logic: `&&` (and), `||` (or), `!` (not)', gu: 'Logic: `&&` (અને), `||` (અથવા), `!` (નહીં)' },
        { en: 'Short assignment: `+=  -=  *=  /=`, plus `++` and `--` to add or remove 1.', gu: 'ટૂંકું assignment: `+=  -=  *=  /=`, અને 1 ઉમેરવા કે ઘટાડવા `++` અને `--`.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'A', gu: 'A' },
        { en: 'B', gu: 'B' },
        { en: 'A && B', gu: 'A && B' },
        { en: 'A || B', gu: 'A || B' },
      ],
      rows: [
        [{ en: 'true', gu: 'true' }, { en: 'true', gu: 'true' }, { en: 'true', gu: 'true' }, { en: 'true', gu: 'true' }],
        [{ en: 'true', gu: 'true' }, { en: 'false', gu: 'false' }, { en: 'false', gu: 'false' }, { en: 'true', gu: 'true' }],
        [{ en: 'false', gu: 'false' }, { en: 'true', gu: 'true' }, { en: 'false', gu: 'false' }, { en: 'true', gu: 'true' }],
        [{ en: 'false', gu: 'false' }, { en: 'false', gu: 'false' }, { en: 'false', gu: 'false' }, { en: 'false', gu: 'false' }],
      ],
    },
    { type: 'h', text: { en: 'How a decision works, step by step', gu: 'નિર્ણય કેવી રીતે લેવાય છે' } },
    {
      type: 'list',
      items: [
        { en: 'The program calculates the condition inside `( )` and gets `true` or `false`.', gu: 'Program `( )` ની અંદરની condition ગણે છે અને `true` કે `false` મેળવે છે.' },
        { en: 'If it is `true`, the block inside `{ }` runs and the other branches are skipped.', gu: '`true` હોય તો `{ }` ની અંદરનો કોડ ચાલે છે અને બાકીના રસ્તા છોડી દેવાય છે.' },
        { en: 'If it is `false`, the next `else if` is checked. Order matters.', gu: '`false` હોય તો આગળનું `else if` ચકાસાય છે. ક્રમ મહત્વનો છે.' },
        { en: 'If nothing matched, `else` runs.', gu: 'કંઈ પણ મેળ ન ખાય તો `else` ચાલે છે.' },
        { en: 'With `&&`, if the left side is `false` the right side is not even checked. This is called **short circuit**.', gu: '`&&` માં ડાબી બાજુ `false` હોય તો જમણી બાજુ ચકાસાતી જ નથી. તેને **short circuit** કહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'કયું ક્યારે વાપરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Tool', gu: 'સાધન' },
        { en: 'Best for', gu: 'શેના માટે સારું' },
      ],
      rows: [
        [{ en: '`if / else`', gu: '`if / else`' }, { en: 'Ranges and mixed conditions.', gu: 'Range અને મિશ્ર conditions.' }],
        [{ en: '`switch`', gu: '`switch`' }, { en: 'One value compared with many choices.', gu: 'એક value ને ઘણા વિકલ્પ સાથે સરખાવવી.' }],
        [{ en: '`? :`', gu: '`? :`' }, { en: 'Choosing one of two values in a single line.', gu: 'એક જ line માં બે માંથી એક value પસંદ કરવી.' }],
        [{ en: '`??`', gu: '`??`' }, { en: 'A backup value when something is `null`.', gu: 'કંઈક `null` હોય ત્યારે બદલાની value.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'When you compare one value with many choices, `switch` is cleaner. `_` means "anything else". A `switch` can also test ranges, such as `>= 80 =>`.',
        gu: 'એક value ને ઘણા વિકલ્પ સાથે સરખાવવી હોય ત્યારે `switch` વધુ સ્વચ્છ રહે છે. `_` એટલે "બાકી બધું". `switch` range પણ ચકાસી શકે, જેમ કે `>= 80 =>`.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `=` (store a value) when you mean `==` (compare).', gu: '`==` (સરખાવો) લખવાને બદલે `=` (value મૂકો) લખવું.' },
        { en: 'Putting the wide check first: `marks >= 35` before `marks >= 80` means nobody ever gets Distinction.', gu: 'પહોળી શરત પહેલાં મૂકવી: `marks >= 80` ની પહેલાં `marks >= 35` મૂકો તો કોઈને Distinction મળે જ નહીં.' },
        { en: 'Putting `;` right after `if (...)`. The block then runs always.', gu: '`if (...)` પછી તરત `;` મૂકવું. પછી તે block હંમેશા ચાલે છે.' },
        { en: 'Writing `1 < x < 10`. Use `x > 1 && x < 10`.', gu: '`1 < x < 10` લખવું. `x > 1 && x < 10` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Math and comparing', gu: 'ઉદાહરણ 1: ગણિત અને સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Math operators give numbers. Comparing operators give `True` or `False`.',
        gu: 'ગણિતના operators સંખ્યા આપે છે. સરખામણીના operators `True` કે `False` આપે છે.',
      },
    },
    {
      type: 'code',
      code: `int a = 17;
int b = 5;

Console.WriteLine(a + b);
Console.WriteLine(a - b);
Console.WriteLine(a * b);
Console.WriteLine(a / b);
Console.WriteLine(a % b);
Console.WriteLine(a > b);
Console.WriteLine(a == b);`,
      output: `22
12
85
3
2
True
False`,
    },
    { type: 'h', text: { en: 'Example 2: if / else', gu: 'ઉદાહરણ 2: if / else' } },
    {
      type: 'p',
      text: {
        en: 'The program gives a result based on marks. It checks the highest limit first.',
        gu: 'Program ગુણના આધારે પરિણામ આપે છે. તે સૌથી ઊંચી મર્યાદા પહેલાં ચકાસે છે.',
      },
    },
    {
      type: 'code',
      code: `int marks = 72;

if (marks >= 80)
{
    Console.WriteLine("Distinction");
}
else if (marks >= 35)
{
    Console.WriteLine("Pass");
}
else
{
    Console.WriteLine("Fail");
}`,
      output: 'Pass',
    },
    {
      type: 'p',
      text: {
        en: '`72 >= 80` is false, so the next check runs. `72 >= 35` is true, so it prints `Pass` and stops there.',
        gu: '`72 >= 80` false છે, એટલે આગળની શરત ચકાસાય છે. `72 >= 35` true છે, એટલે `Pass` print થાય છે અને ત્યાં જ અટકે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: switch expression', gu: 'ઉદાહરણ 3: switch expression' } },
    {
      type: 'p',
      text: {
        en: 'One value, many choices. The `switch` gives back a value that we store.',
        gu: 'એક value, ઘણા વિકલ્પ. `switch` એક value પાછી આપે છે, જે આપણે સાચવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `int day = 2;

string name = day switch
{
    1 => "Monday",
    2 => "Tuesday",
    3 => "Wednesday",
    6 or 7 => "Weekend",
    _ => "Other day"
};

Console.WriteLine(name);`,
      output: 'Tuesday',
    },
    {
      type: 'p',
      text: {
        en: '`6 or 7` lets one answer cover two values. Change `day` to `7` and run again.',
        gu: '`6 or 7` થી એક જ જવાબ બે values માટે ચાલે છે. `day` ને `7` કરીને ફરી ચલાવો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Short forms', gu: 'ઉદાહરણ 4: ટૂંકા રૂપ' } },
    {
      type: 'p',
      text: {
        en: 'The `? :` operator picks between two values, and `??` gives a backup for `null`.',
        gu: '`? :` operator બે values માંથી એક પસંદ કરે છે, અને `??` `null` માટે બદલાની value આપે છે.',
      },
    },
    {
      type: 'code',
      code: `int age = 20;
string type = age >= 18 ? "Adult" : "Child";

string? nickName = null;
string display = nickName ?? "Guest";

Console.WriteLine($"{type} {display}");

int points = 100;
points += 50;
points++;
Console.WriteLine(points);`,
      output: `Adult Guest
151`,
    },
    {
      type: 'p',
      text: {
        en: 'Read `age >= 18 ? "Adult" : "Child"` as: is the age 18 or more? If yes "Adult", else "Child".',
        gu: '`age >= 18 ? "Adult" : "Child"` ને આમ વાંચો: ઉંમર 18 કે વધુ છે? હા હોય તો "Adult", નહીંતર "Child".',
      },
    },
    { type: 'h', text: { en: 'Example 5: Cinema ticket price', gu: 'ઉદાહરણ 5: Cinema ticket ની કિંમત' } },
    {
      type: 'p',
      text: {
        en: 'A realistic rule: the price depends on age, members get a discount, and only some people may enter a late show.',
        gu: 'એક વાસ્તવિક નિયમ: કિંમત ઉંમર પર આધારિત છે, member ને discount મળે છે, અને late show માં અમુક લોકો જ જઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `int age = 65;
bool isMember = true;
bool hasParent = false;

int price = age switch
{
    < 5 => 0,
    < 18 => 100,
    >= 60 => 120,
    _ => 200
};

if (isMember && price > 0)
{
    price -= 20;
}

bool canSeeLateShow = age >= 18 || hasParent;

Console.WriteLine($"Ticket price: {price}");
Console.WriteLine($"Late show allowed: {(canSeeLateShow ? "Yes" : "No")}");`,
      output: `Ticket price: 100
Late show allowed: Yes`,
    },
    {
      type: 'list',
      items: [
        { en: 'The `switch` checks the ranges from top to bottom.', gu: '`switch` ઉપરથી નીચે range ચકાસે છે.' },
        { en: '`isMember && price > 0` stops a free ticket from becoming negative.', gu: '`isMember && price > 0` મફત ticket ને negative થતી અટકાવે છે.' },
        { en: 'Inside `$"..."`, wrap `? :` in `( )`, otherwise `:` is read as a format.', gu: '`$"..."` ની અંદર `? :` ને `( )` માં મૂકો, નહીંતર `:` ને format ગણી લેવાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Always test your conditions with the edge values, such as exactly 18 or exactly 60.',
        gu: 'તમારી conditions હંમેશા સીમા પરની values થી ચકાસો, જેમ કે બરાબર 18 કે બરાબર 60.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What does the `??` operator do?', gu: '`??` operator શું કરે છે?' },
      a: {
        en: 'It returns the left value if it is not null, otherwise the right value.',
        gu: 'ડાબી value null ન હોય તો તે આપે, નહીંતર જમણી value આપે.',
      },
    },
  ],
};

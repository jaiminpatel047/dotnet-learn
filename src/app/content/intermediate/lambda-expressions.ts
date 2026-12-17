import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'lambda-expressions',
  title: { en: 'Lambda expressions', gu: 'Lambda expressions' },
  summary: { en: 'Tiny methods without a name.', gu: 'નામ વગરની નાની methods.' },
  difficulty: 'Medium',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What is a lambda?', gu: 'Lambda એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: 'A **lambda** is a short method with no name. Read `=>` as "goes to". It is like a quick sticky note: "take a number, give back its double", without writing a full page.',
        gu: '**Lambda** એટલે નામ વગરની ટૂંકી method. `=>` ને "તેના પરથી" તરીકે વાંચો. ઝડપથી લખેલી ચિઠ્ઠી જેવું: "સંખ્યા લો, તેના બમણા આપો", આખું પાનું લખ્યા વગર.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'Many methods want a small rule from you: "which items?", "sort by what?". Writing a full named method for a one-line rule is a lot of typing, and the reader has to jump elsewhere to see it. A lambda puts the rule right where it is used.',
        gu: 'ઘણી methods તમારી પાસે નાનો નિયમ માગે છે: "કઈ item?", "શેના પ્રમાણે ગોઠવવું?". એક line ના નિયમ માટે નામવાળી આખી method લખવી લાંબું પડે અને વાંચનારે બીજે જોવા જવું પડે. Lambda નિયમને જ્યાં વપરાય ત્યાં જ મૂકે છે.',
      },
    },
    { type: 'h', text: { en: 'Parts of a lambda', gu: 'Lambda ના ભાગ' } },
    {
      type: 'p',
      text: {
        en: 'On the left of `=>` are the inputs. On the right is the work. A lambda is stored in a delegate such as `Func` or `Action`.',
        gu: '`=>` ની ડાબી બાજુ input અને જમણી બાજુ કામ. Lambda ને `Func` કે `Action` જેવા delegate માં રાખાય છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Form', gu: 'રૂપ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`() => 5`', gu: '`() => 5`' }, { en: 'No input.', gu: 'કોઈ input નહીં.' }],
        [{ en: '`x => x * 2`', gu: '`x => x * 2`' }, { en: 'One input; brackets are optional.', gu: 'એક input; કૌંસ જરૂરી નથી.' }],
        [{ en: '`(a, b) => a + b`', gu: '`(a, b) => a + b`' }, { en: 'Two or more inputs need brackets.', gu: 'બે કે વધુ input માટે કૌંસ જોઈએ.' }],
        [{ en: '`x => { ... return y; }`', gu: '`x => { ... return y; }`' }, { en: 'Many lines need braces and `return`.', gu: 'ઘણી line માટે braces અને `return` જોઈએ.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે?' } },
    {
      type: 'list',
      items: [
        { en: 'The compiler looks at where the lambda goes and works out the input types from there.', gu: 'Lambda ક્યાં અપાય છે તે જોઈને compiler input ના type સમજી લે છે.' },
        { en: 'It turns the lambda into a real method behind the scenes.', gu: 'પડદા પાછળ તે lambda ને સાચી method બનાવી દે છે.' },
        { en: 'Writing the lambda does not run it. It runs only when someone calls it.', gu: 'Lambda લખવાથી તે ચાલતી નથી. કોઈ call કરે ત્યારે જ ચાલે.' },
      ],
    },
    { type: 'h', text: { en: 'Closures', gu: 'Closures' } },
    {
      type: 'p',
      text: {
        en: 'A lambda can use variables from outside. It remembers the **variable itself**, not a copy of its value. This is called a **closure**. It is like keeping the key of a cupboard rather than a photo of what is inside: you always see the current contents.',
        gu: 'Lambda બહારના variable વાપરી શકે છે. તે value ની નકલ નહીં, પણ **variable પોતે** યાદ રાખે છે. તેને **closure** કહે છે. અંદરની વસ્તુનો photo રાખવાને બદલે કબાટની ચાવી રાખવા જેવું: હંમેશા હાલની વસ્તુ જ દેખાય.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું?' } },
    {
      type: 'p',
      text: {
        en: 'Use a lambda for a short rule used in one place. If the logic is long, is used in many places or needs a clear name to be understood, write a normal method.',
        gu: 'એક જ જગ્યાએ વપરાતા ટૂંકા નિયમ માટે lambda વાપરો. Logic લાંબું હોય, ઘણી જગ્યાએ વપરાતું હોય કે સમજવા સ્પષ્ટ નામ જોઈએ તો સામાન્ય method લખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Adding braces but forgetting `return`.', gu: 'Braces મૂકીને `return` ભૂલી જવું.' },
        { en: 'Capturing a `for` loop variable. All the lambdas then share one variable and see its final value.', gu: '`for` loop નું variable capture કરવું. પછી બધી lambda એક જ variable વાપરે અને તેની છેલ્લી value જુએ.' },
        { en: 'Writing a long, deeply nested lambda that nobody can read.', gu: 'એટલી લાંબી અને અંદર-અંદર lambda લખવી કે કોઈ વાંચી ન શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'For more than one line, use curly braces and `return`: `x => { return x * 2; }`.',
        gu: 'એક કરતાં વધુ line હોય તો curly braces અને `return` વાપરો: `x => { return x * 2; }`.',
      },
    },

    { type: 'h', text: { en: 'Example 1: Four small lambdas', gu: 'ઉદાહરણ 1: ચાર નાની lambda' } },
    {
      type: 'p',
      text: {
        en: 'Lambdas with one input, two inputs, a yes/no answer and no input at all.',
        gu: 'એક input, બે input, હા/ના જવાબ અને input વગરની lambda.',
      },
    },
    {
      type: 'code',
      code: `Func<int, int> twice = x => x * 2;
Func<int, int, int> add = (a, b) => a + b;
Func<int, bool> isEven = n => n % 2 == 0;
Action hello = () => Console.WriteLine("Hello");

Console.WriteLine(twice(5));
Console.WriteLine(add(2, 3));
Console.WriteLine(isEven(7));
hello();`,
      output: `10
5
False
Hello`,
    },

    { type: 'h', text: { en: 'Example 2: A lambda with many lines', gu: 'ઉદાહરણ 2: ઘણી line વાળી lambda' } },
    {
      type: 'p',
      text: {
        en: 'With braces a lambda can hold several statements, including `if`.',
        gu: 'Braces સાથે lambda માં `if` સહિત ઘણાં statements લખી શકાય.',
      },
    },
    {
      type: 'code',
      code: `Func<int, string> grade = marks =>
{
    if (marks >= 75)
    {
        return "Distinction";
    }

    if (marks >= 35)
    {
        return "Pass";
    }

    return "Try again";
};

Console.WriteLine(grade(88));
Console.WriteLine(grade(50));
Console.WriteLine(grade(20));`,
      output: `Distinction
Pass
Try again`,
    },

    { type: 'h', text: { en: 'Example 3: Lambdas with lists', gu: 'ઉદાહરણ 3: List સાથે lambda' } },
    {
      type: 'p',
      text: {
        en: 'Many list methods ask "which item?" or "how to sort?". You answer with a lambda.',
        gu: 'List ની ઘણી methods પૂછે છે "કઈ item?" અથવા "કેવી રીતે ગોઠવવું?". તેનો જવાબ lambda થી અપાય.',
      },
    },
    {
      type: 'code',
      code: `List<int> marks = [45, 82, 28, 91];

List<int> passed = marks.FindAll(m => m >= 35);
Console.WriteLine(string.Join(", ", passed));

marks.Sort((a, b) => b.CompareTo(a));
Console.WriteLine(string.Join(", ", marks));`,
      output: `45, 82, 91
91, 82, 45, 28`,
    },
    {
      type: 'p',
      text: {
        en: 'Writing `b.CompareTo(a)` instead of `a.CompareTo(b)` sorts from high to low.',
        gu: '`a.CompareTo(b)` ને બદલે `b.CompareTo(a)` લખવાથી મોટાથી નાના ક્રમમાં ગોઠવાય.',
      },
    },

    { type: 'h', text: { en: 'Example 4: Closures remember variables', gu: 'ઉદાહરણ 4: Closure variable યાદ રાખે' } },
    {
      type: 'p',
      text: {
        en: 'The lambda sees the latest value of `bonus`. The loop part shows how to give each lambda its own variable.',
        gu: 'Lambda `bonus` ની છેલ્લી value જુએ છે. Loop વાળો ભાગ બતાવે છે કે દરેક lambda ને પોતાનું variable કેવી રીતે આપવું.',
      },
    },
    {
      type: 'code',
      code: `int bonus = 5;
Func<int, int> addBonus = marks => marks + bonus;

Console.WriteLine(addBonus(50));

bonus = 10;
Console.WriteLine(addBonus(50));

var shared = new List<Func<int>>();
var separate = new List<Func<int>>();

for (int i = 1; i <= 3; i++)
{
    shared.Add(() => i);

    int copy = i;
    separate.Add(() => copy);
}

Console.WriteLine(string.Join(", ", shared.Select(f => f())));
Console.WriteLine(string.Join(", ", separate.Select(f => f())));`,
      output: `55
60
4, 4, 4
1, 2, 3`,
    },
    {
      type: 'p',
      text: {
        en: 'All `shared` lambdas point to the same `i`, which is 4 when the loop ends. Each `copy` is a new variable.',
        gu: '`shared` ની બધી lambda એક જ `i` ને જુએ છે, જે loop પૂરો થાય ત્યારે 4 છે. દરેક `copy` નવું variable છે.',
      },
    },

    { type: 'h', text: { en: 'Example 5: Rules for a shop bill', gu: 'ઉદાહરણ 5: દુકાનના bill ના નિયમ' } },
    {
      type: 'p',
      text: {
        en: 'Discount rules are kept as lambdas in a dictionary. Adding a new rule needs only one new line.',
        gu: 'Discount ના નિયમ dictionary માં lambda તરીકે રાખ્યા છે. નવો નિયમ ઉમેરવા ફક્ત એક નવી line જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `int festivalOff = 50;

var rules = new Dictionary<string, Func<int, int>>
{
    ["none"] = total => total,
    ["festival"] = total => total - festivalOff,
    ["member"] = total => total * 90 / 100
};

List<(string Name, int Total, string Rule)> bills =
[
    ("Asha", 500, "member"),
    ("Ravi", 300, "festival"),
    ("Meena", 200, "none")
];

foreach (var bill in bills)
{
    int pay = rules[bill.Rule](bill.Total);
    Console.WriteLine($"{bill.Name} pays {pay}");
}

festivalOff = 100;
Console.WriteLine(rules["festival"](300));`,
      output: `Asha pays 450
Ravi pays 250
Meena pays 200
200`,
    },
    {
      type: 'list',
      items: [
        { en: '`rules[bill.Rule]` picks the lambda, and `(bill.Total)` calls it.', gu: '`rules[bill.Rule]` lambda પસંદ કરે છે અને `(bill.Total)` તેને call કરે છે.' },
        { en: 'The festival rule is a closure: changing `festivalOff` changes its answer.', gu: 'Festival નો નિયમ closure છે: `festivalOff` બદલો એટલે જવાબ બદલાય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Keep a lambda short enough to read in one glance. Otherwise give it a name by making it a method.',
        gu: 'Lambda એટલી ટૂંકી રાખો કે એક નજરે સમજાય. નહીંતર તેને method બનાવી નામ આપો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is a closure?', gu: 'Closure શું છે?' },
      a: {
        en: 'A lambda that captures a variable from the surrounding code and keeps using it, even later.',
        gu: 'આસપાસના કોડનું variable પકડી રાખતી અને પછી પણ તે વાપરતી lambda.',
      },
    },
  ],
};

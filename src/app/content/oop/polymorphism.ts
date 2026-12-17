import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'polymorphism',
  title: { en: 'Polymorphism', gu: 'Polymorphism (અનેક રૂપ)' },
  summary: {
    en: 'One method name, different behaviour for different objects.',
    gu: 'Method નું નામ એક, પણ અલગ object માટે અલગ વર્તન.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What is it?', gu: 'તે શું છે?' } },
    {
      type: 'p',
      text: {
        en: '**Polymorphism** means "many forms". When the teacher says "play your instrument", one student plays the flute and another plays the drum. The order is the same, the action is different.',
        gu: '**Polymorphism** એટલે "અનેક રૂપ". શિક્ષક કહે "તમારું વાજિંત્ર વગાડો", તો એક વિદ્યાર્થી વાંસળી વગાડે અને બીજો ઢોલ. સૂચના એક જ, પણ કામ અલગ.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'Without it you would write long `if` or `switch` code: if it is a dog, do this; if it is a cat, do that. Every new animal means editing that code again. With polymorphism the caller just says `animal.Speak()`, and each object knows its own answer. A new animal is a **new class**, and the old code stays as it is.',
        gu: 'તેના વગર લાંબો `if` કે `switch` કોડ લખવો પડે: dog હોય તો આ કરો, cat હોય તો તે કરો. દરેક નવા પ્રાણી માટે એ કોડ ફરી બદલવો પડે. Polymorphism માં caller ફક્ત `animal.Speak()` કહે છે અને દરેક object પોતાનો જવાબ જાણે છે. નવું પ્રાણી એટલે **નવી class**, અને જૂનો કોડ જેમ છે તેમ રહે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે, પગલું પ્રમાણે' } },
    {
      type: 'list',
      items: [
        { en: 'The parent marks a method `virtual`, which means "you may change this".', gu: 'Parent method ને `virtual` કરે છે, એટલે "તમે આને બદલી શકો".' },
        { en: 'The child uses `override` to give its own version.', gu: 'Child `override` વાપરીને પોતાની રીત આપે છે.' },
        { en: 'You keep a child object in a **parent type** variable: `Animal pet = new Dog();`.', gu: 'તમે child object ને **parent type** ના variable માં રાખો છો: `Animal pet = new Dog();`.' },
        { en: 'At run time C# picks the method based on the **real object**.', gu: 'Run time પર C# **ખરા object** પ્રમાણે method પસંદ કરે છે.' },
        { en: 'Inside the child, `base.Speak()` still runs the parent version if you want to add to it.', gu: 'Child ની અંદર parent ના કામમાં ઉમેરો કરવો હોય તો `base.Speak()` થી parent ની રીત ચલાવી શકાય.' },
      ],
    },
    { type: 'h', text: { en: 'Two kinds', gu: 'બે પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'How', gu: 'કેવી રીતે' },
        { en: 'Decided at', gu: 'ક્યારે નક્કી થાય' },
      ],
      rows: [
        [{ en: 'Overloading', gu: 'Overloading' }, { en: 'Same name, different parameters.', gu: 'નામ એક, parameters અલગ.' }, { en: 'Compile time', gu: 'Compile time' }],
        [{ en: 'Overriding', gu: 'Overriding' }, { en: 'Child replaces a virtual method.', gu: 'Child virtual method ને બદલે છે.' }, { en: 'Run time', gu: 'Run time' }],
      ],
    },
    { type: 'h', text: { en: 'The keywords', gu: 'Keywords' } },
    {
      type: 'table',
      head: [
        { en: 'Keyword', gu: 'Keyword' },
        { en: 'Written in', gu: 'ક્યાં લખાય' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'virtual', gu: 'virtual' }, { en: 'Parent', gu: 'Parent' }, { en: 'Child may replace it.', gu: 'Child બદલી શકે.' }],
        [{ en: 'abstract', gu: 'abstract' }, { en: 'Parent', gu: 'Parent' }, { en: 'No body; child must write it.', gu: 'Body નથી; child એ લખવી જ પડે.' }],
        [{ en: 'override', gu: 'override' }, { en: 'Child', gu: 'Child' }, { en: 'Replaces the parent version.', gu: 'Parent ની રીત બદલે છે.' }],
        [{ en: 'sealed override', gu: 'sealed override' }, { en: 'Child', gu: 'Child' }, { en: 'No further child may replace it.', gu: 'આગળ કોઈ child બદલી શકે નહીં.' }],
        [{ en: 'new', gu: 'new' }, { en: 'Child', gu: 'Child' }, { en: 'Hides the parent method.', gu: 'Parent ની method છુપાવે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Many types do the same job in different ways: payment methods, shapes, report formats.', gu: 'ઘણા types એક જ કામ અલગ રીતે કરે: payment methods, shapes, report formats.' },
        { en: 'You expect new types in the future.', gu: 'ભવિષ્યમાં નવા types આવવાની શક્યતા હોય.' },
        { en: 'Use overloading when the **same action** accepts different inputs.', gu: '**એક જ કામ** અલગ inputs લે ત્યારે overloading વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `override` in the child. The parent method is then only hidden, and the compiler gives a warning.', gu: 'Child માં `override` ભૂલી જવું. પછી parent method ફક્ત છુપાય છે અને compiler warning આપે છે.' },
        { en: 'Forgetting `virtual` in the parent, then trying to `override`. It does not compile.', gu: 'Parent માં `virtual` ભૂલીને `override` કરવાનો પ્રયાસ. તે compile થતું નથી.' },
        { en: 'Trying to overload by changing only the **return type**. That is not allowed.', gu: 'ફક્ત **return type** બદલીને overload કરવાનો પ્રયાસ. તેની છૂટ નથી.' },
        { en: 'Checking the type with `is` everywhere instead of putting the behaviour in the classes.', gu: 'વર્તન classes માં મૂકવાને બદલે દરેક જગ્યાએ `is` થી type ચકાસવો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: '`new` only **hides** the parent method. It does not replace it. Prefer `override` in almost all cases.',
        gu: '`new` parent ની method ને ફક્ત **છુપાવે** છે, બદલતું નથી. લગભગ દરેક વખતે `override` જ વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Method overloading', gu: 'ઉદાહરણ 1: Method overloading' } },
    {
      type: 'p',
      text: {
        en: 'Three methods share the name `Add`. C# looks at what you pass and picks the matching one.',
        gu: 'ત્રણ methods નું નામ `Add` છે. તમે શું આપો છો તે જોઈને C# મેળ ખાતી method પસંદ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `var math = new Adder();

Console.WriteLine(math.Add(2, 3));
Console.WriteLine(math.Add(2, 3, 4));
Console.WriteLine(math.Add("Dot", "Net"));

class Adder
{
    public int Add(int a, int b) => a + b;

    public int Add(int a, int b, int c) => a + b + c;

    public string Add(string a, string b) => a + b;
}`,
      output: `5
9
DotNet`,
    },
    { type: 'h', text: { en: 'Example 2: Overriding a method', gu: 'ઉદાહરણ 2: Method override કરવી' } },
    {
      type: 'p',
      text: {
        en: 'The loop treats everything as an `Animal`, yet each object speaks in its own way.',
        gu: 'Loop દરેકને `Animal` ગણે છે, છતાં દરેક object પોતાની રીતે બોલે છે.',
      },
    },
    {
      type: 'code',
      code: `Animal[] animals = { new Dog(), new Cat(), new Animal() };

foreach (var animal in animals)
{
    animal.Speak();
}

class Animal
{
    public virtual void Speak()
    {
        Console.WriteLine("Some sound");
    }
}

class Dog : Animal
{
    public override void Speak()
    {
        Console.WriteLine("Woof");
    }
}

class Cat : Animal
{
    public override void Speak()
    {
        Console.WriteLine("Meow");
    }
}`,
      output: `Woof
Meow
Some sound`,
    },
    { type: 'h', text: { en: 'Example 3: override and new', gu: 'ઉદાહરણ 3: override અને new' } },
    {
      type: 'p',
      text: {
        en: 'The same object is seen through a parent variable and a child variable. Only the `new` method changes its answer.',
        gu: 'એક જ object ને parent variable અને child variable દ્વારા જોવામાં આવે છે. ફક્ત `new` વાળી method નો જવાબ બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `Parent item = new Child();

item.First();
item.Second();

Child same = (Child)item;
same.Second();

class Parent
{
    public virtual void First() => Console.WriteLine("Parent First");

    public void Second() => Console.WriteLine("Parent Second");
}

class Child : Parent
{
    public override void First() => Console.WriteLine("Child First");

    public new void Second() => Console.WriteLine("Child Second");
}`,
      output: `Child First
Parent Second
Child Second`,
    },
    {
      type: 'list',
      items: [
        { en: '`override` follows the **object**.', gu: '`override` **object** ને અનુસરે છે.' },
        { en: '`new` follows the **variable type**.', gu: '`new` **variable ના type** ને અનુસરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Adding to the parent work with base', gu: 'ઉદાહરણ 4: base થી parent ના કામમાં ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'The child does not throw away the parent version. It runs it first and then adds one more line. It also overrides `ToString`, which every object has.',
        gu: 'Child parent ની રીત ફેંકી દેતું નથી. પહેલાં તે ચલાવે છે અને પછી એક લીટી ઉમેરે છે. તે `ToString` પણ override કરે છે, જે દરેક object પાસે હોય છે.',
      },
    },
    {
      type: 'code',
      code: `Greeting greeting = new FestivalGreeting();

greeting.Send();
Console.WriteLine(greeting);

class Greeting
{
    public virtual void Send()
    {
        Console.WriteLine("Hello!");
    }

    public override string ToString() => "Simple greeting";
}

class FestivalGreeting : Greeting
{
    public override void Send()
    {
        base.Send();
        Console.WriteLine("Happy Diwali!");
    }

    public override string ToString() => "Festival greeting";
}`,
      output: `Hello!
Happy Diwali!
Festival greeting`,
    },
    { type: 'h', text: { en: 'Example 5: Salary for different staff', gu: 'ઉદાહરણ 5: અલગ staff નો પગાર' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case: one payroll loop pays everyone. Each kind of employee calculates pay in its own way, and the loop never asks which kind it is.',
        gu: 'વાસ્તવિક કિસ્સો: એક payroll loop બધાનો પગાર ગણે છે. દરેક પ્રકારનો employee પોતાની રીતે પગાર ગણે છે, અને loop ક્યારેય પૂછતો નથી કે તે કયો પ્રકાર છે.',
      },
    },
    {
      type: 'code',
      code: `List<Employee> staff =
[
    new Employee("Asha", 30000),
    new Manager("Ravi", 50000, bonus: 10000),
    new Intern("Neha", 12000)
];

int total = 0;

foreach (var person in staff)
{
    Console.WriteLine($"{person.Name}: {person.Pay()}");
    total += person.Pay();
}

Console.WriteLine($"Total: {total}");

class Employee(string name, int salary)
{
    public string Name { get; } = name;
    protected int Salary { get; } = salary;

    public virtual int Pay() => Salary;
}

class Manager(string name, int salary, int bonus) : Employee(name, salary)
{
    public override int Pay() => base.Pay() + bonus;
}

class Intern(string name, int salary) : Employee(name, salary)
{
    public override int Pay() => Salary / 2;
}`,
      output: `Asha: 30000
Ravi: 60000
Neha: 6000
Total: 96000`,
    },
    {
      type: 'p',
      text: {
        en: 'To add a `Consultant`, write one new class and put it in the list. The `foreach` loop does not change.',
        gu: '`Consultant` ઉમેરવા એક નવી class લખો અને list માં મૂકો. `foreach` loop બદલાતો નથી.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'A long `switch` on the type of an object is often a sign that a `virtual` method would be cleaner.',
        gu: 'Object ના type પર લાંબો `switch` હોય તો ઘણી વાર તે સંકેત છે કે `virtual` method વધુ સ્વચ્છ રહેશે.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Difference between overloading and overriding?', gu: 'Overloading અને overriding માં ફરક?' },
      a: {
        en: 'Overloading is many methods with the same name and different parameters, chosen at compile time. Overriding is a child changing a parent method, chosen at run time.',
        gu: 'Overloading માં એક જ નામની ઘણી methods હોય પણ parameters અલગ, અને compile time પર પસંદ થાય. Overriding માં child parent ની method બદલે છે, અને run time પર પસંદ થાય.',
      },
    },
    {
      q: { en: 'What is the difference between `override` and `new`?', gu: '`override` અને `new` માં શું ફરક છે?' },
      a: {
        en: 'With `override` the child method runs even through a parent variable. With `new` the parent method runs when the variable type is the parent.',
        gu: '`override` માં parent variable દ્વારા પણ child ની method ચાલે. `new` માં variable નો type parent હોય તો parent ની method ચાલે.',
      },
    },
  ],
};

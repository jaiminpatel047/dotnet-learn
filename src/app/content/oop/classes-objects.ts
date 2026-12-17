import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'classes-objects',
  title: { en: 'Classes and objects', gu: 'Classes અને objects' },
  summary: {
    en: 'Make your own types and create real things from them.',
    gu: 'તમારા પોતાના type બનાવો અને તેમાંથી ખરી વસ્તુઓ તૈયાર કરો.',
  },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What is it?', gu: 'તે શું છે?' } },
    {
      type: 'p',
      text: {
        en: '**OOP** (Object Oriented Programming) is a way of writing code around **things**, like a student, a car or a bank account.',
        gu: '**OOP** (Object Oriented Programming) એ **વસ્તુઓ** ને ધ્યાનમાં રાખીને કોડ લખવાની રીત છે, જેમ કે student, car અથવા bank account.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'A **class** is a plan. An **object** is a real thing made from that plan. The drawing of a house is the class. Every house built from that drawing is an object.',
        gu: '**Class** એટલે નકશો. **Object** એટલે તે નકશા પરથી બનેલી ખરી વસ્તુ. ઘરનો નકશો class છે. તે નકશા પરથી બનેલું દરેક ઘર object છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'Imagine you keep data of 50 students in separate variables: `name1`, `marks1`, `name2`, `marks2` and so on. It soon becomes a mess, and it is easy to mix the name of one student with the marks of another. A class keeps all the data of one thing **together**, along with the work that thing can do.',
        gu: 'ધારો કે તમે 50 વિદ્યાર્થીઓનો data અલગ અલગ variables માં રાખો: `name1`, `marks1`, `name2`, `marks2` વગેરે. થોડી જ વારમાં ગોટાળો થઈ જાય અને એક વિદ્યાર્થીનું નામ બીજાના marks સાથે ભળી જાય. Class એક વસ્તુનો બધો data અને તે વસ્તુ કરી શકે તે કામ **એક સાથે** રાખે છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '**Fields** and **properties** hold the data (name, colour).', gu: '**Fields** અને **properties** data રાખે છે (નામ, રંગ).' },
        { en: '**Methods** describe what the object can do (drive, stop).', gu: '**Methods** બતાવે છે કે object શું કરી શકે (ચાલવું, અટકવું).' },
        { en: 'The `new` keyword creates an object.', gu: '`new` keyword થી object બને છે.' },
      ],
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે, પગલું પ્રમાણે' } },
    {
      type: 'list',
      items: [
        { en: 'First, **write the class**. This only describes the shape. No object exists yet.', gu: 'પહેલાં **class લખો**. આ ફક્ત આકાર બતાવે છે. હજી કોઈ object બન્યું નથી.' },
        { en: 'Next, write `new Car()`. C# takes some memory and builds one object there.', gu: 'પછી `new Car()` લખો. C# થોડી memory લઈને ત્યાં એક object બનાવે છે.' },
        { en: 'The variable does not hold the object itself. It holds a **reference**, which is like the address of the house.', gu: 'Variable માં object પોતે નથી હોતું. તેમાં **reference** હોય છે, જે ઘરના સરનામા જેવું છે.' },
        { en: 'Use the **dot** to reach inside: `car.Brand` reads data and `car.Show()` runs a method.', gu: 'અંદર પહોંચવા **dot** વાપરો: `car.Brand` data વાંચે છે અને `car.Show()` method ચલાવે છે.' },
        { en: 'Each object has its **own copy** of the data. Changing one car does not change another.', gu: 'દરેક object પાસે data ની **પોતાની નકલ** હોય છે. એક car બદલવાથી બીજી બદલાતી નથી.' },
      ],
    },
    {
      type: 'code',
      code: `class ClassName
{
    // data
    public string SomeField = "";

    // work
    public void SomeMethod()
    {
    }
}`,
    },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'class', gu: 'class' }, { en: 'The plan.', gu: 'નકશો.' }, { en: '`Car`', gu: '`Car`' }],
        [{ en: 'object', gu: 'object' }, { en: 'A real thing made from the plan.', gu: 'નકશા પરથી બનેલી ખરી વસ્તુ.' }, { en: '`new Car()`', gu: '`new Car()`' }],
        [{ en: 'field', gu: 'field' }, { en: 'Data inside the object.', gu: 'Object ની અંદરનો data.' }, { en: '`Speed`', gu: '`Speed`' }],
        [{ en: 'method', gu: 'method' }, { en: 'Work the object can do.', gu: 'Object કરી શકે તે કામ.' }, { en: '`Show()`', gu: '`Show()`' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'When several pieces of data belong to one thing (title, author and price of a book).', gu: 'જ્યારે ઘણી માહિતી એક જ વસ્તુની હોય (પુસ્તકનું title, author અને price).' },
        { en: 'When you need many things of the same kind (30 students, 100 products).', gu: 'જ્યારે એક જ પ્રકારની ઘણી વસ્તુઓ જોઈએ (30 વિદ્યાર્થી, 100 products).' },
        { en: 'When the data has its own actions (an account can deposit and withdraw).', gu: 'જ્યારે data ના પોતાના કામ હોય (account માં પૈસા જમા અને ઉપાડ થાય).' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using a variable before creating the object. A reference that points to nothing is `null`, and using it throws `NullReferenceException`.', gu: 'Object બનાવ્યા પહેલાં variable વાપરવું. જે reference કશા તરફ ન જાય તે `null` છે, અને તેને વાપરતા `NullReferenceException` આવે છે.' },
        { en: 'Thinking `var b = a;` makes a second object. It only copies the reference.', gu: 'એમ માનવું કે `var b = a;` બીજું object બનાવે છે. તે ફક્ત reference ની copy કરે છે.' },
        { en: 'Putting everything in one huge class. One class should describe **one thing**.', gu: 'બધું એક મોટી class માં ભરી દેવું. એક class એ **એક જ વસ્તુ** વર્ણવવી જોઈએ.' },
        { en: 'Making every field `public`. The encapsulation lesson shows a safer way.', gu: 'દરેક field ને `public` કરવી. Encapsulation વાળા lesson માં વધુ સલામત રીત છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Class names and method names start with a capital letter, like `Car` and `Show`.',
        gu: 'Class અને method ના નામ capital અક્ષરથી શરૂ કરો, જેમ કે `Car` અને `Show`.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Your first object', gu: 'ઉદાહરણ 1: તમારું પહેલું object' } },
    {
      type: 'p',
      text: {
        en: 'The smallest case: one class with one piece of data, and one object made from it.',
        gu: 'સૌથી નાનો કિસ્સો: એક માહિતી વાળી એક class અને તેમાંથી બનેલું એક object.',
      },
    },
    {
      type: 'code',
      code: `var pen = new Pen();
pen.Colour = "Blue";

Console.WriteLine($"My pen is {pen.Colour}");

class Pen
{
    public string Colour = "";
}`,
      output: 'My pen is Blue',
    },
    {
      type: 'p',
      text: {
        en: '`new Pen()` builds the object. `pen.Colour` first puts a value inside it and then reads it back.',
        gu: '`new Pen()` object બનાવે છે. `pen.Colour` પહેલાં તેમાં value મૂકે છે અને પછી પાછી વાંચે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Two objects from one class', gu: 'ઉદાહરણ 2: એક class માંથી બે objects' } },
    {
      type: 'p',
      text: {
        en: 'One plan, two cars. Each car keeps its own data, and the same method prints different results.',
        gu: 'નકશો એક, car બે. દરેક car પોતાનો data રાખે છે અને એક જ method અલગ પરિણામ છાપે છે.',
      },
    },
    {
      type: 'code',
      code: `var first = new Car();
first.Brand = "Tata";
first.Speed = 60;

var second = new Car();
second.Brand = "Maruti";
second.Speed = 40;

first.Show();
second.Show();

class Car
{
    public string Brand = "";
    public int Speed;

    public void Show()
    {
        Console.WriteLine($"{Brand} runs at {Speed} km/h");
    }
}`,
      output: `Tata runs at 60 km/h
Maruti runs at 40 km/h`,
    },
    { type: 'h', text: { en: 'Example 3: Two names, one object', gu: 'ઉદાહરણ 3: નામ બે, object એક' } },
    {
      type: 'p',
      text: {
        en: 'A class is a **reference type**. When you copy the variable, both names point to the **same object**.',
        gu: 'Class એ **reference type** છે. Variable ની copy કરો તો બંને નામ **એક જ object** તરફ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `var a = new Box { Item = "Pen" };
var b = a;
b.Item = "Book";

Console.WriteLine(a.Item);

var c = new Box { Item = "Book" };

Console.WriteLine(a == b);
Console.WriteLine(a == c);

class Box
{
    public string Item = "";
}`,
      output: `Book
True
False`,
    },
    {
      type: 'list',
      items: [
        { en: '`new Box { Item = "Pen" }` is an **object initializer**: create and fill in one step.', gu: '`new Box { Item = "Pen" }` એ **object initializer** છે: બનાવવું અને ભરવું એક જ પગલામાં.' },
        { en: '`a == b` is `True` because both are the same object.', gu: '`a == b` `True` છે કારણ કે બંને એક જ object છે.' },
        { en: '`a == c` is `False`. The values match, but they are two different objects.', gu: '`a == c` `False` છે. Values સરખી છે, પણ objects બે અલગ છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Many objects in a list', gu: 'ઉદાહરણ 4: List માં ઘણા objects' } },
    {
      type: 'p',
      text: {
        en: 'Keep student objects in a list. Each student can answer for itself whether they passed.',
        gu: 'Student objects ને list માં રાખો. દરેક student પોતે કહી શકે કે તે pass થયો કે નહીં.',
      },
    },
    {
      type: 'code',
      code: `List<Student> students =
[
    new Student { Name = "Asha", Marks = 82 },
    new Student { Name = "Ravi", Marks = 28 },
    new Student { Name = "Neha", Marks = 65 }
];

foreach (var student in students)
{
    string result = student.HasPassed() ? "Pass" : "Fail";
    Console.WriteLine($"{student.Name}: {result}");
}

class Student
{
    public string Name = "";
    public int Marks;

    public bool HasPassed()
    {
        return Marks >= 33;
    }
}`,
      output: `Asha: Pass
Ravi: Fail
Neha: Pass`,
    },
    {
      type: 'p',
      text: {
        en: 'The pass rule is written **once**, inside `Student`. If the rule changes, you change only one line.',
        gu: 'Pass થવાનો નિયમ `Student` ની અંદર **એક જ વાર** લખ્યો છે. નિયમ બદલાય તો ફક્ત એક લીટી બદલવી પડે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A small shopping bill', gu: 'ઉદાહરણ 5: નાનું shopping bill' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case where one object holds other objects. A `Cart` keeps many `Item` objects and calculates the total.',
        gu: 'વાસ્તવિક કિસ્સો, જેમાં એક object બીજા objects રાખે છે. `Cart` ઘણા `Item` objects રાખે છે અને total ગણે છે.',
      },
    },
    {
      type: 'code',
      code: `var cart = new Cart();

cart.Add(new Item { Name = "Notebook", Price = 40, Quantity = 3 });
cart.Add(new Item { Name = "Pen", Price = 10, Quantity = 5 });
cart.PrintBill();

class Item
{
    public string Name = "";
    public int Price;
    public int Quantity;

    public int Amount()
    {
        return Price * Quantity;
    }
}

class Cart
{
    private readonly List<Item> items = [];

    public void Add(Item item)
    {
        items.Add(item);
    }

    public void PrintBill()
    {
        int total = 0;

        foreach (var item in items)
        {
            Console.WriteLine($"{item.Name} x {item.Quantity} = {item.Amount()}");
            total += item.Amount();
        }

        Console.WriteLine($"Total = {total}");
    }
}`,
      output: `Notebook x 3 = 120
Pen x 5 = 50
Total = 170`,
    },
    {
      type: 'list',
      items: [
        { en: 'Each class has one job: `Item` knows its amount, `Cart` knows the total.', gu: 'દરેક class નું એક કામ છે: `Item` પોતાની રકમ જાણે છે, `Cart` total જાણે છે.' },
        { en: 'The list is `private`, so items can be added only through `Add`.', gu: 'List `private` છે, એટલે item ફક્ત `Add` દ્વારા જ ઉમેરાય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Remember: the **class** is written once, **objects** are made as many times as you need.',
        gu: 'યાદ રાખો: **class** એક વાર લખાય, **objects** જેટલા જોઈએ તેટલા બનાવી શકાય.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the difference between a class and an object?', gu: 'Class અને object માં શું ફરક છે?' },
      a: {
        en: 'A class is the definition or plan. An object is an instance of that class, created in memory at run time.',
        gu: 'Class એ વ્યાખ્યા અથવા નકશો છે. Object એ તે class નું instance છે, જે run time પર memory માં બને છે.',
      },
    },
    {
      q: { en: 'What are the four main ideas of OOP?', gu: 'OOP ના ચાર મુખ્ય સિદ્ધાંત કયા છે?' },
      a: {
        en: 'Encapsulation, inheritance, polymorphism and abstraction.',
        gu: 'Encapsulation, inheritance, polymorphism અને abstraction.',
      },
    },
  ],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'inheritance',
  title: { en: 'Inheritance', gu: 'Inheritance (વારસો)' },
  summary: {
    en: 'Build a new class on top of an old one and reuse its code.',
    gu: 'જૂની class પરથી નવી class બનાવો અને તેનો કોડ ફરી વાપરો.',
  },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What is it?', gu: 'તે શું છે?' } },
    {
      type: 'p',
      text: {
        en: '**Inheritance** means a **child class** gets the members of a **parent class**. Children get some qualities from their parents and also have their own. A teacher **is a** person, so `Teacher` can inherit from `Person`.',
        gu: '**Inheritance** એટલે **child class** ને **parent class** ના members મળે છે. બાળકને માતા-પિતાના અમુક ગુણ મળે અને પોતાના પણ હોય. Teacher એ **person છે**, એટલે `Teacher` class `Person` માંથી inherit કરી શકે.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'The parent is also called the **base class**, and the child the **derived class**.',
        gu: 'Parent ને **base class** અને child ને **derived class** પણ કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'A school program has teachers, students and clerks. All of them have a name and a phone number. Without inheritance you would type the same code three times, and fix every bug three times. With inheritance you write the common part **once** in `Person`.',
        gu: 'School ના program માં teachers, students અને clerks હોય. બધાનું નામ અને phone number હોય. Inheritance વગર એ જ કોડ ત્રણ વાર લખવો પડે અને દરેક bug ત્રણ વાર સુધારવો પડે. Inheritance થી સામાન્ય ભાગ `Person` માં **એક જ વાર** લખાય.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે, પગલું પ્રમાણે' } },
    {
      type: 'list',
      items: [
        { en: 'Write the parent class with the common data and methods.', gu: 'સામાન્ય data અને methods સાથે parent class લખો.' },
        { en: 'Write the child as `class Teacher : Person`. The `:` sign means "inherits from".', gu: 'Child ને `class Teacher : Person` તરીકે લખો. `:` નિશાની એટલે "માંથી inherit કરે છે".' },
        { en: 'Add only the **extra** things in the child.', gu: 'Child માં ફક્ત **વધારાની** વસ્તુઓ ઉમેરો.' },
        { en: 'If the parent constructor needs values, pass them with `base(...)`.', gu: 'Parent ના constructor ને values જોઈતી હોય તો `base(...)` થી આપો.' },
        { en: 'The child object now has both its own members and the inherited ones.', gu: 'હવે child object પાસે પોતાના અને વારસામાં મળેલા બંને members હોય છે.' },
      ],
    },
    {
      type: 'list',
      items: [
        { en: '`base(...)` calls the constructor of the parent.', gu: '`base(...)` parent નું constructor બોલાવે છે.' },
        { en: 'A class can have only **one** parent class.', gu: 'એક class ને ફક્ત **એક** parent class હોઈ શકે.' },
        { en: 'A `sealed` class cannot be inherited.', gu: '`sealed` class માંથી inherit કરી શકાતું નથી.' },
        { en: '`private` members of the parent exist in the child object, but the child code cannot touch them. Use `protected` to share with children.', gu: 'Parent ના `private` members child object માં હોય છે, પણ child નો કોડ તેને અડી શકતો નથી. Children સાથે વહેંચવા `protected` વાપરો.' },
        { en: 'Every class in C# finally inherits from `object`. That is why every object has `ToString()`.', gu: 'C# ની દરેક class છેવટે `object` માંથી inherit કરે છે. એટલે જ દરેક object પાસે `ToString()` છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Ask a simple question: "Is the child **a kind of** the parent?" A car is a kind of vehicle, so inheritance fits. A car is not a kind of engine, so there it does not.',
        gu: 'એક સાદો પ્રશ્ન પૂછો: "શું child એ parent નો **એક પ્રકાર** છે?" Car એ vehicle નો પ્રકાર છે, એટલે inheritance બંધબેસે. Car એ engine નો પ્રકાર નથી, એટલે ત્યાં નહીં.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Relation', gu: 'સંબંધ' },
        { en: 'Example', gu: 'ઉદાહરણ' },
        { en: 'Use', gu: 'શું વાપરવું' },
      ],
      rows: [
        [{ en: 'is a', gu: 'is a' }, { en: 'A dog is an animal.', gu: 'Dog એ animal છે.' }, { en: 'Inheritance', gu: 'Inheritance' }],
        [{ en: 'has a', gu: 'has a' }, { en: 'A car has an engine.', gu: 'Car પાસે engine છે.' }, { en: 'Composition', gu: 'Composition' }],
        [{ en: 'can do', gu: 'can do' }, { en: 'A phone can take photos.', gu: 'Phone photo પાડી શકે.' }, { en: 'Interface', gu: 'Interface' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Inheriting only to borrow one method, when there is no "is a" relation.', gu: '"is a" સંબંધ ન હોય છતાં ફક્ત એક method ઉછીની લેવા inherit કરવું.' },
        { en: 'Making a long chain of parent, child, grandchild and so on. It becomes hard to follow. Two levels are usually enough.', gu: 'Parent, child, grandchild ની લાંબી સાંકળ બનાવવી. તે સમજવી અઘરી બને. સામાન્ય રીતે બે સ્તર પૂરતા છે.' },
        { en: 'Forgetting `base(...)` when the parent has no parameterless constructor. The code does not compile.', gu: 'Parent પાસે parameter વગરનું constructor ન હોય ત્યારે `base(...)` ભૂલી જવું. કોડ compile થતો નથી.' },
        { en: 'Putting something in the parent that only one child needs.', gu: 'જે ફક્ત એક child ને જોઈએ તે parent માં મૂકવું.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Use inheritance only for an **is a** relation. For a **has a** relation (a car has an engine), keep an object inside the class. This is called **composition**.',
        gu: 'Inheritance ફક્ત **is a** સંબંધ માટે વાપરો. **has a** સંબંધ (car પાસે engine છે) માટે class ની અંદર object રાખો. તેને **composition** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: A child gets the parent method', gu: 'ઉદાહરણ 1: Child ને parent ની method મળે' } },
    {
      type: 'p',
      text: {
        en: '`Dog` writes no `Eat` method of its own, yet it can eat because `Animal` has one.',
        gu: '`Dog` પોતાની `Eat` method લખતો નથી, છતાં ખાઈ શકે છે કારણ કે `Animal` પાસે તે છે.',
      },
    },
    {
      type: 'code',
      code: `var dog = new Dog();

dog.Eat();
dog.Bark();

class Animal
{
    public void Eat()
    {
        Console.WriteLine("Eating");
    }
}

class Dog : Animal
{
    public void Bark()
    {
        Console.WriteLine("Barking");
    }
}`,
      output: `Eating
Barking`,
    },
    { type: 'h', text: { en: 'Example 2: Passing values to the parent', gu: 'ઉદાહરણ 2: Parent ને values આપવી' } },
    {
      type: 'p',
      text: {
        en: '`Teacher` takes a name and a subject. It keeps the subject and sends the name up to `Person`.',
        gu: '`Teacher` નામ અને વિષય લે છે. વિષય પોતે રાખે છે અને નામ ઉપર `Person` ને મોકલે છે.',
      },
    },
    {
      type: 'code',
      code: `var teacher = new Teacher("Meena", "Maths");

teacher.Introduce();
teacher.Teach();

class Person
{
    public string Name { get; }

    public Person(string name)
    {
        Name = name;
    }

    public void Introduce()
    {
        Console.WriteLine($"I am {Name}");
    }
}

class Teacher : Person
{
    public string Subject { get; }

    public Teacher(string name, string subject) : base(name)
    {
        Subject = subject;
    }

    public void Teach()
    {
        Console.WriteLine($"{Name} teaches {Subject}");
    }
}`,
      output: `I am Meena
Meena teaches Maths`,
    },
    { type: 'h', text: { en: 'Example 3: Which constructor runs first?', gu: 'ઉદાહરણ 3: પહેલું constructor કયું ચાલે?' } },
    {
      type: 'p',
      text: {
        en: 'The parent is built first, like the foundation of a house, and then the child is built on it.',
        gu: 'ઘરના પાયાની જેમ પહેલાં parent બને છે અને પછી તેના પર child.',
      },
    },
    {
      type: 'code',
      code: `new Child();

class GrandParent
{
    public GrandParent()
    {
        Console.WriteLine("GrandParent ready");
    }
}

class Parent : GrandParent
{
    public Parent()
    {
        Console.WriteLine("Parent ready");
    }
}

class Child : Parent
{
    public Child()
    {
        Console.WriteLine("Child ready");
    }
}`,
      output: `GrandParent ready
Parent ready
Child ready`,
    },
    { type: 'h', text: { en: 'Example 4: protected members', gu: 'ઉદાહરણ 4: protected members' } },
    {
      type: 'p',
      text: {
        en: '`battery` is hidden from outside code but open to child classes. `Phone` can use it, while `phone.battery` from outside would not compile.',
        gu: '`battery` બહારના કોડથી છુપાયેલી છે પણ child classes માટે ખુલ્લી છે. `Phone` તેને વાપરી શકે, પણ બહારથી `phone.battery` compile ન થાય.',
      },
    },
    {
      type: 'code',
      code: `var phone = new Phone();

phone.Call();
phone.Call();
phone.Call();

class Device
{
    protected int battery = 50;
}

class Phone : Device
{
    public void Call()
    {
        if (battery < 20)
        {
            Console.WriteLine("Battery too low");
            return;
        }

        battery -= 20;
        Console.WriteLine($"Call done, battery {battery}");
    }
}`,
      output: `Call done, battery 30
Call done, battery 10
Battery too low`,
    },
    { type: 'h', text: { en: 'Example 5: Two kinds of bank account', gu: 'ઉદાહરણ 5: બે પ્રકારના bank account' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case: both accounts share deposit and balance. The savings account adds interest, and the current account adds an overdraft, which means it may go a little below zero.',
        gu: 'વાસ્તવિક કિસ્સો: બંને account માં deposit અને balance સરખા છે. Savings account interest ઉમેરે છે, અને current account overdraft આપે છે, એટલે તે થોડું શૂન્યથી નીચે જઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `var savings = new SavingsAccount("Asha");
savings.Deposit(1000);
savings.AddInterest(5);
savings.Print();

var current = new CurrentAccount("Ravi", limit: 500);
current.Deposit(200);
current.Pay(600);
current.Pay(600);
current.Print();

class Account(string owner)
{
    public string Owner { get; } = owner;
    public int Balance { get; protected set; }

    public void Deposit(int amount)
    {
        Balance += amount;
    }

    public void Print()
    {
        Console.WriteLine($"{Owner}: {Balance}");
    }
}

class SavingsAccount(string owner) : Account(owner)
{
    public void AddInterest(int percent)
    {
        Balance += Balance * percent / 100;
    }
}

class CurrentAccount(string owner, int limit) : Account(owner)
{
    public void Pay(int amount)
    {
        if (Balance - amount < -limit)
        {
            Console.WriteLine($"Payment of {amount} refused");
            return;
        }

        Balance -= amount;
    }
}`,
      output: `Asha: 1050
Payment of 600 refused
Ravi: -400`,
    },
    {
      type: 'list',
      items: [
        { en: '`: Account(owner)` is the primary constructor way of writing `base(owner)`.', gu: '`: Account(owner)` એ primary constructor માં `base(owner)` લખવાની રીત છે.' },
        { en: '`protected set` lets child classes change `Balance`, while outside code can only read it.', gu: '`protected set` child classes ને `Balance` બદલવા દે છે, પણ બહારનો કોડ ફક્ત વાંચી શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'In the next lesson you will see how a child can **change** a parent method, using `virtual` and `override`.',
        gu: 'આગળના lesson માં જોશો કે `virtual` અને `override` થી child parent ની method કેવી રીતે **બદલી** શકે.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Does C# support multiple inheritance?', gu: 'શું C# multiple inheritance ને support કરે છે?' },
      a: {
        en: 'Not with classes. A class can have one parent class, but it can implement many interfaces.',
        gu: 'Class સાથે નહીં. Class ને એક જ parent class હોય, પણ તે ઘણા interfaces implement કરી શકે.',
      },
    },
    {
      q: { en: 'Are constructors inherited?', gu: 'શું constructors inherit થાય છે?' },
      a: {
        en: 'No. The child class writes its own constructor and can call the parent one using `base`.',
        gu: 'ના. Child class પોતાનું constructor લખે છે અને `base` થી parent નું constructor બોલાવી શકે છે.',
      },
    },
  ],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'encapsulation',
  title: { en: 'Encapsulation', gu: 'Encapsulation (data ની સુરક્ષા)' },
  summary: {
    en: 'Hide the data and allow changes only through safe methods.',
    gu: 'Data છુપાવો અને ફક્ત સલામત methods દ્વારા જ ફેરફાર થવા દો.',
  },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What is it?', gu: 'તે શું છે?' } },
    {
      type: 'p',
      text: {
        en: '**Encapsulation** means keeping data and the methods that use it together, and hiding the data from outside. In an **ATM** you cannot open the machine and take cash. You must use the buttons, and the machine checks your balance.',
        gu: '**Encapsulation** એટલે data અને તેને વાપરતી methods ને સાથે રાખવા અને data ને બહારથી છુપાવવો. **ATM** માં તમે મશીન ખોલીને પૈસા લઈ શકતા નથી. તમારે button જ વાપરવા પડે અને મશીન balance ચકાસે છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'If every part of a program can change the data directly, one careless line can put a wrong value in it, and you will have to search the whole program to find that line. With encapsulation the data has **one door**, and the checking happens at that door.',
        gu: 'જો program નો દરેક ભાગ data ને સીધો બદલી શકે, તો એક બેદરકાર લીટી ખોટી value મૂકી શકે અને તે લીટી શોધવા આખો program જોવો પડે. Encapsulation માં data નો **એક જ દરવાજો** હોય છે અને ચકાસણી તે દરવાજે થાય છે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે, પગલું પ્રમાણે' } },
    {
      type: 'list',
      items: [
        { en: 'Make the data `private`, or give the property a `private set`.', gu: 'Data ને `private` કરો અથવા property ને `private set` આપો.' },
        { en: 'Write `public` methods for the actions that are allowed, such as `Deposit` and `Withdraw`.', gu: 'જે કામની છૂટ છે તેના માટે `public` methods લખો, જેમ કે `Deposit` અને `Withdraw`.' },
        { en: 'Check the input inside each method before changing anything.', gu: 'કંઈ બદલતા પહેલાં દરેક method ની અંદર input ચકાસો.' },
        { en: 'Tell the caller what happened, using a `bool` result or an exception.', gu: '`bool` result અથવા exception વડે caller ને જણાવો કે શું થયું.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Because of `private set`, writing `account.Balance = 1000000;` from outside gives a compile error.',
        gu: '`private set` ને કારણે બહારથી `account.Balance = 1000000;` લખો તો compile error આવે છે.',
      },
    },
    {
      type: 'code',
      code: `public decimal Balance { get; private set; }   // read by all, changed by the class
private int attempts;                          // hidden completely
public IReadOnlyList<string> Names => names;   // others can read, not add`,
    },
    { type: 'h', text: { en: 'Access modifiers', gu: 'Access modifiers' } },
    {
      type: 'table',
      head: [
        { en: 'Modifier', gu: 'Modifier' },
        { en: 'Who can use it', gu: 'કોણ વાપરી શકે' },
      ],
      rows: [
        [{ en: 'public', gu: 'public' }, { en: 'Everyone.', gu: 'બધા.' }],
        [{ en: 'private', gu: 'private' }, { en: 'Only the same class.', gu: 'ફક્ત તે જ class.' }],
        [{ en: 'protected', gu: 'protected' }, { en: 'The class and its child classes.', gu: 'તે class અને તેના child classes.' }],
        [{ en: 'internal', gu: 'internal' }, { en: 'Code in the same project (assembly).', gu: 'એ જ project (assembly) નો કોડ.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'When a value has rules, such as marks from 0 to 100 or a balance that cannot go below zero.', gu: 'જ્યારે value ના નિયમો હોય, જેમ કે marks 0 થી 100 અથવા balance શૂન્યથી નીચે ન જાય.' },
        { en: 'When two values must change together, such as seats left and tickets sold.', gu: 'જ્યારે બે values સાથે બદલાવી જોઈએ, જેમ કે બાકી seats અને વેચાયેલી tickets.' },
        { en: 'When you may change the inside later without disturbing the code outside.', gu: 'જ્યારે પછીથી બહારના કોડને છેડ્યા વગર અંદર ફેરફાર કરવાનો હોય.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Giving every property a public `set`. That hides nothing.', gu: 'દરેક property ને public `set` આપવું. તેનાથી કશું છુપાતું નથી.' },
        { en: 'Returning a private `List` directly. The caller can then call `Add` or `Clear` on it.', gu: 'Private `List` ને સીધું return કરવું. પછી caller તેના પર `Add` કે `Clear` ચલાવી શકે.' },
        { en: 'Checking the rule outside the class, in many places. Keep the rule **inside**.', gu: 'નિયમ class ની બહાર, ઘણી જગ્યાએ ચકાસવો. નિયમ **અંદર** રાખો.' },
        { en: 'Thinking `private` is a security lock for secrets. It only guides programmers and the compiler.', gu: '`private` ને secrets માટેનું security તાળું માનવું. તે ફક્ત programmers અને compiler ને માર્ગ બતાવે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Start with `private`. Make something `public` only when others really need it.',
        gu: 'શરૂઆત `private` થી કરો. બીજાને ખરેખર જરૂર હોય ત્યારે જ `public` કરો.',
      },
    },
    { type: 'h', text: { en: 'Example 1: A hidden field', gu: 'ઉદાહરણ 1: છુપાયેલી field' } },
    {
      type: 'p',
      text: {
        en: 'The money in a piggy bank is hidden. You can put coins in and ask how much there is, but you cannot write the number yourself.',
        gu: 'ગલ્લાના પૈસા છુપાયેલા છે. તમે સિક્કા નાખી શકો અને કેટલા છે તે પૂછી શકો, પણ આંકડો જાતે લખી શકતા નથી.',
      },
    },
    {
      type: 'code',
      code: `var bank = new PiggyBank();

bank.Put(5);
bank.Put(10);

Console.WriteLine(bank.Count());

class PiggyBank
{
    private int money;

    public void Put(int coins)
    {
        money += coins;
    }

    public int Count()
    {
        return money;
    }
}`,
      output: '15',
    },
    { type: 'h', text: { en: 'Example 2: Marks with a rule', gu: 'ઉદાહરણ 2: નિયમ વાળા marks' } },
    {
      type: 'p',
      text: {
        en: 'Marks can only be from 0 to 100. The method refuses anything else and says so with `false`.',
        gu: 'Marks ફક્ત 0 થી 100 જ હોઈ શકે. બીજી કોઈ value method સ્વીકારતી નથી અને `false` થી જણાવે છે.',
      },
    },
    {
      type: 'code',
      code: `var report = new Report();

Console.WriteLine(report.SetMarks(85));
Console.WriteLine(report.SetMarks(150));
Console.WriteLine(report.Marks);

class Report
{
    public int Marks { get; private set; }

    public bool SetMarks(int value)
    {
        if (value < 0 || value > 100)
        {
            return false;
        }

        Marks = value;
        return true;
    }
}`,
      output: `True
False
85`,
    },
    {
      type: 'p',
      text: {
        en: 'The wrong value 150 was rejected, so the old value 85 stayed safe.',
        gu: 'ખોટી value 150 નકારાઈ, એટલે જૂની value 85 સલામત રહી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A bank account', gu: 'ઉદાહરણ 3: Bank account' } },
    {
      type: 'p',
      text: {
        en: 'You cannot withdraw more than you have. Only `Deposit` and `Withdraw` can change the balance.',
        gu: 'હોય તેના કરતાં વધુ પૈસા ઉપાડી શકાતા નથી. ફક્ત `Deposit` અને `Withdraw` જ balance બદલી શકે.',
      },
    },
    {
      type: 'code',
      code: `var account = new BankAccount();

account.Deposit(500);
Console.WriteLine(account.Withdraw(900));
Console.WriteLine(account.Withdraw(200));
Console.WriteLine(account.Balance);

class BankAccount
{
    public decimal Balance { get; private set; }

    public void Deposit(decimal amount)
    {
        if (amount > 0)
        {
            Balance += amount;
        }
    }

    public bool Withdraw(decimal amount)
    {
        if (amount <= 0 || amount > Balance)
        {
            return false;
        }

        Balance -= amount;
        return true;
    }
}`,
      output: `False
True
300`,
    },
    { type: 'h', text: { en: 'Example 4: Protecting a list', gu: 'ઉદાહરણ 4: List ને બચાવવી' } },
    {
      type: 'p',
      text: {
        en: 'Outside code may read the names, but new names must pass through `Join`, which blocks blanks and duplicates.',
        gu: 'બહારનો કોડ નામ વાંચી શકે, પણ નવું નામ `Join` દ્વારા જ ઉમેરાય, જે ખાલી અને ડબલ નામ રોકે છે.',
      },
    },
    {
      type: 'code',
      code: `var club = new Club();

club.Join("Asha");
club.Join("Asha");
club.Join("");
club.Join("Ravi");

Console.WriteLine(club.Members.Count);
Console.WriteLine(string.Join(", ", club.Members));

class Club
{
    private readonly List<string> members = [];

    public IReadOnlyList<string> Members => members.AsReadOnly();

    public void Join(string name)
    {
        if (string.IsNullOrWhiteSpace(name) || members.Contains(name))
        {
            return;
        }

        members.Add(name);
    }
}`,
      output: `2
Asha, Ravi`,
    },
    {
      type: 'p',
      text: {
        en: '`IReadOnlyList` has no `Add` method, and `AsReadOnly()` stops anyone from casting it back to a normal list to change it.',
        gu: '`IReadOnlyList` માં `Add` method નથી, અને `AsReadOnly()` કોઈને તેને સામાન્ય list માં cast કરીને બદલવા દેતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Booking movie tickets', gu: 'ઉદાહરણ 5: Movie ticket booking' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case: seats left and money collected must always match. Because only `Book` changes them, they cannot go out of step.',
        gu: 'વાસ્તવિક કિસ્સો: બાકી seats અને ભેગા થયેલા પૈસા હંમેશા મેળ ખાવા જોઈએ. ફક્ત `Book` જ તેમને બદલે છે, એટલે તે ક્યારેય આડાઅવળા થતા નથી.',
      },
    },
    {
      type: 'code',
      code: `var show = new Show(seats: 5, price: 150);

Print(show.Book(3));
Print(show.Book(4));
Print(show.Book(0));
Print(show.Book(2));

Console.WriteLine($"Collected: {show.Collected}");

void Print(string message)
{
    Console.WriteLine($"{message} (seats left: {show.SeatsLeft})");
}

class Show(int seats, int price)
{
    public int SeatsLeft { get; private set; } = seats;
    public int Collected { get; private set; }

    public string Book(int count)
    {
        if (count <= 0)
        {
            return "Choose at least one seat";
        }

        if (count > SeatsLeft)
        {
            return "Not enough seats";
        }

        SeatsLeft -= count;
        Collected += count * price;
        return $"Booked {count}";
    }
}`,
      output: `Booked 3 (seats left: 2)
Not enough seats (seats left: 2)
Choose at least one seat (seats left: 2)
Booked 2 (seats left: 0)
Collected: 750`,
    },
    {
      type: 'list',
      items: [
        { en: '`price` is a primary constructor parameter that nobody outside can see or change.', gu: '`price` એ primary constructor parameter છે, જેને બહારથી કોઈ જોઈ કે બદલી શકતું નથી.' },
        { en: 'Every check comes **before** any change, so a failed booking changes nothing.', gu: 'દરેક ચકાસણી કોઈપણ ફેરફાર **પહેલાં** થાય છે, એટલે નિષ્ફળ booking કશું બદલતું નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Think "tell the object what to do" (`account.Withdraw(200)`), not "change its data yourself".',
        gu: '"Object નો data જાતે બદલો" નહીં, પણ "object ને કામ સોંપો" (`account.Withdraw(200)`) એમ વિચારો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Why is encapsulation useful?', gu: 'Encapsulation કેમ ઉપયોગી છે?' },
      a: {
        en: 'It protects data from wrong values, and you can change the inside of a class without breaking the code that uses it.',
        gu: 'તે data ને ખોટી values થી બચાવે છે, અને class ની અંદર ફેરફાર કરો તો પણ તેને વાપરતો કોડ તૂટતો નથી.',
      },
    },
    {
      q: { en: 'What is the default access level of a class member?', gu: 'Class ના member નું default access level શું છે?' },
      a: {
        en: '`private`. A top-level class itself is `internal` by default.',
        gu: '`private`. Top-level class પોતે default રીતે `internal` હોય છે.',
      },
    },
  ],
};

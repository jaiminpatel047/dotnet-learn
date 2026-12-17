import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'exception-handling',
  title: { en: 'Exception handling', gu: 'Exception handling' },
  summary: {
    en: 'Handle errors so that your program does not crash.',
    gu: 'Errors સંભાળો, જેથી program અચાનક બંધ ન થાય.',
  },
  difficulty: 'Medium',
  minutes: 19,
  blocks: [
    { type: 'h', text: { en: 'What is it?', gu: 'તે શું છે?' } },
    {
      type: 'p',
      text: {
        en: 'An **exception** is an error that happens while the program is running. If your cycle gets a puncture on the way to school, you do not give up. You have a backup plan. `try` and `catch` are that backup plan.',
        gu: '**Exception** એટલે program ચાલતો હોય ત્યારે આવતી error. શાળાએ જતા cycle માં puncture પડે તો તમે હાર નથી માનતા, બીજો રસ્તો કાઢો છો. `try` અને `catch` એ જ બીજો રસ્તો છે.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'We need it because some things cannot be promised in advance: a file may be missing, the network may drop, a user may type letters where a number is expected. Without handling, the program stops at that point.',
        gu: 'તેની જરૂર એટલા માટે કે અમુક વાતની પહેલેથી ખાતરી આપી શકાતી નથી: file ન મળે, network તૂટે, number ની જગ્યાએ user અક્ષરો લખે. સંભાળ ન લો તો program ત્યાં જ અટકી જાય.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '`try` holds the risky code.', gu: '`try` માં જોખમવાળો કોડ હોય છે.' },
        { en: '`catch` runs when an error happens.', gu: '`catch` error આવે ત્યારે ચાલે છે.' },
        { en: '`finally` runs in both cases, with or without an error.', gu: '`finally` error આવે કે ન આવે, બંને વખતે ચાલે છે.' },
        { en: '`throw` raises an error yourself.', gu: '`throw` થી તમે પોતે error ઊભી કરો છો.' },
      ],
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે, પગલું પ્રમાણે' } },
    {
      type: 'list',
      items: [
        { en: 'Code inside `try` runs line by line.', gu: '`try` ની અંદરનો કોડ લીટી પ્રમાણે ચાલે છે.' },
        { en: 'When an error happens, the remaining lines of `try` are **skipped**.', gu: 'Error આવે ત્યારે `try` ની બાકીની લીટીઓ **છોડી દેવાય** છે.' },
        { en: 'C# looks for a matching `catch`, from top to bottom.', gu: 'C# ઉપરથી નીચે મેળ ખાતો `catch` શોધે છે.' },
        { en: 'If this method has none, the error travels up to the method that called it.', gu: 'આ method માં ન હોય તો error તેને બોલાવનારી method પાસે ઉપર જાય છે.' },
        { en: 'If nobody catches it, the program stops and shows the **stack trace**, a list of where it happened.', gu: 'કોઈ ન પકડે તો program બંધ થાય છે અને **stack trace** બતાવે છે, એટલે error ક્યાં આવી તેની યાદી.' },
        { en: '`finally` runs on the way out.', gu: 'બહાર નીકળતી વખતે `finally` ચાલે છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Exception', gu: 'Exception' },
        { en: 'Happens when', gu: 'ક્યારે આવે' },
      ],
      rows: [
        [{ en: 'FormatException', gu: 'FormatException' }, { en: 'Text is not in the expected shape.', gu: 'Text અપેક્ષિત રૂપમાં ન હોય.' }],
        [{ en: 'DivideByZeroException', gu: 'DivideByZeroException' }, { en: 'A whole number is divided by zero.', gu: 'પૂર્ણ સંખ્યાને શૂન્ય વડે ભાગો.' }],
        [{ en: 'IndexOutOfRangeException', gu: 'IndexOutOfRangeException' }, { en: 'An array position does not exist.', gu: 'Array માં તે સ્થાન ન હોય.' }],
        [{ en: 'NullReferenceException', gu: 'NullReferenceException' }, { en: 'You use something that is `null`.', gu: '`null` હોય તેવી વસ્તુ વાપરો.' }],
        [{ en: 'ArgumentException', gu: 'ArgumentException' }, { en: 'A method got a bad value.', gu: 'Method ને ખોટી value મળી.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'For problems outside your control: files, network, database.', gu: 'તમારા કાબૂ બહારની સમસ્યાઓ માટે: files, network, database.' },
        { en: '**Throw** when a method cannot do what its name promises.', gu: 'Method તેના નામ પ્રમાણે કામ ન કરી શકે ત્યારે **throw** કરો.' },
        { en: '**Catch** only where you can do something useful about it.', gu: 'જ્યાં કંઈ ઉપયોગી કરી શકો ત્યાં જ **catch** કરો.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Write the **specific** exception first and the general `Exception` last. C# checks the `catch` blocks from top to bottom.',
        gu: '**ચોક્કસ** exception પહેલાં લખો અને સામાન્ય `Exception` છેલ્લે. C# `catch` blocks ને ઉપરથી નીચે ચકાસે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'An empty `catch { }`. The error disappears and nobody knows why the result is wrong.', gu: 'ખાલી `catch { }`. Error ગાયબ થઈ જાય અને પરિણામ ખોટું કેમ છે તે કોઈને ખબર ન પડે.' },
        { en: 'Catching `Exception` everywhere, even for bugs that should be fixed.', gu: 'સુધારવા જેવા bugs માટે પણ બધે `Exception` catch કરવું.' },
        { en: 'Writing `throw ex;` when passing an error on. Write just `throw;`.', gu: 'Error આગળ મોકલતી વખતે `throw ex;` લખવું. ફક્ત `throw;` લખો.' },
        { en: 'Showing the full error details to the end user. Log them, and show a simple message.', gu: 'અંતિમ user ને error ની પૂરી વિગત બતાવવી. તેને log કરો અને સાદો message બતાવો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Do not use exceptions for normal checks. For user input, `int.TryParse` is better than catching `FormatException`.',
        gu: 'સામાન્ય ચકાસણી માટે exceptions ન વાપરો. User input માટે `FormatException` catch કરવા કરતાં `int.TryParse` વધુ સારું છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: try, catch and finally', gu: 'ઉદાહરણ 1: try, catch અને finally' } },
    {
      type: 'p',
      text: {
        en: 'Sharing sweets among zero friends is a division by zero. The program survives and carries on.',
        gu: 'શૂન્ય મિત્રો વચ્ચે મીઠાઈ વહેંચવી એટલે શૂન્ય વડે ભાગાકાર. Program બચી જાય છે અને આગળ ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `int sweets = 10;
int friends = 0;

try
{
    Console.WriteLine(sweets / friends);
}
catch (DivideByZeroException)
{
    Console.WriteLine("There is no friend to share with");
}
finally
{
    Console.WriteLine("Done");
}`,
      output: `There is no friend to share with
Done`,
    },
    { type: 'h', text: { en: 'Example 2: Many catch blocks', gu: 'ઉદાહરણ 2: ઘણા catch blocks' } },
    {
      type: 'p',
      text: {
        en: 'Different problems get different messages. The last `catch` is a safety net for anything else.',
        gu: 'અલગ સમસ્યા માટે અલગ message. છેલ્લો `catch` બાકી બધા માટે safety net છે.',
      },
    },
    {
      type: 'code',
      code: `int[] marks = [70, 80];
string[] inputs = ["1", "5", "two", null!];

foreach (var input in inputs)
{
    try
    {
        int position = int.Parse(input);
        Console.WriteLine($"Marks: {marks[position]}");
    }
    catch (FormatException)
    {
        Console.WriteLine("Not a number");
    }
    catch (IndexOutOfRangeException)
    {
        Console.WriteLine("No such position");
    }
    catch (Exception ex)
    {
        Console.WriteLine($"Other problem: {ex.GetType().Name}");
    }
}`,
      output: `Marks: 80
No such position
Not a number
Other problem: ArgumentNullException`,
    },
    {
      type: 'p',
      text: {
        en: '`null!` is used here only to force an unusual error, so that you can see the last `catch` work.',
        gu: 'અહીં `null!` ફક્ત અસામાન્ય error લાવવા વપરાયું છે, જેથી છેલ્લો `catch` કામ કરતો દેખાય.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Your own exception', gu: 'ઉદાહરણ 3: તમારું પોતાનું exception' } },
    {
      type: 'p',
      text: {
        en: 'A custom exception gives a clear name to your own rule. It is simply a class that inherits from `Exception`.',
        gu: 'Custom exception તમારા પોતાના નિયમને સ્પષ્ટ નામ આપે છે. તે `Exception` માંથી inherit કરતી એક class જ છે.',
      },
    },
    {
      type: 'code',
      code: `void Vote(string input)
{
    try
    {
        int age = int.Parse(input);

        if (age < 18)
        {
            throw new UnderAgeException("Too young to vote");
        }

        Console.WriteLine("You can vote");
    }
    catch (FormatException)
    {
        Console.WriteLine("Please enter a number");
    }
    catch (UnderAgeException ex)
    {
        Console.WriteLine(ex.Message);
    }
}

Vote("25");
Vote("12");
Vote("abc");

class UnderAgeException(string message) : Exception(message);`,
      output: `You can vote
Too young to vote
Please enter a number`,
    },
    { type: 'h', text: { en: 'Example 4: Passing the error on', gu: 'ઉદાહરણ 4: Error આગળ મોકલવી' } },
    {
      type: 'p',
      text: {
        en: '`Save` notes the problem and sends the same error up with `throw;`. A `using` object is closed automatically even when an error happens.',
        gu: '`Save` સમસ્યા નોંધે છે અને `throw;` થી એ જ error ઉપર મોકલે છે. `using` વાળું object error આવે તો પણ આપમેળે બંધ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `try
{
    Save("");
}
catch (ArgumentException ex) when (ex.ParamName == "name")
{
    Console.WriteLine("Please give a file name");
}

void Save(string name)
{
    using var connection = new Connection();

    try
    {
        ArgumentException.ThrowIfNullOrEmpty(name);
        Console.WriteLine($"Saved {name}");
    }
    catch (ArgumentException)
    {
        Console.WriteLine("Save failed, writing a log");
        throw;
    }
}

class Connection : IDisposable
{
    public Connection() => Console.WriteLine("Connection opened");

    public void Dispose() => Console.WriteLine("Connection closed");
}`,
      output: `Connection opened
Save failed, writing a log
Connection closed
Please give a file name`,
    },
    {
      type: 'list',
      items: [
        { en: '`ArgumentException.ThrowIfNullOrEmpty` checks and throws in one line.', gu: '`ArgumentException.ThrowIfNullOrEmpty` એક લીટીમાં ચકાસે છે અને throw કરે છે.' },
        { en: '`when` is an **exception filter**: the `catch` runs only if the condition is true.', gu: '`when` એ **exception filter** છે: શરત સાચી હોય તો જ `catch` ચાલે.' },
        { en: 'The connection closed **before** the outer `catch` ran.', gu: 'બહારનો `catch` ચાલ્યો તે **પહેલાં** connection બંધ થયું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: A money transfer', gu: 'ઉદાહરણ 5: પૈસા transfer' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case. The account throws a meaningful exception that carries extra data. The caller handles each transfer separately, so one failure does not stop the others.',
        gu: 'વાસ્તવિક કિસ્સો. Account વધારાનો data લઈ જતું અર્થપૂર્ણ exception throw કરે છે. Caller દરેક transfer ને અલગથી સંભાળે છે, એટલે એક નિષ્ફળતા બીજાને રોકતી નથી.',
      },
    },
    {
      type: 'code',
      code: `var account = new Account(1000);
int[] requests = [300, -50, 900, 200];

foreach (var amount in requests)
{
    try
    {
        account.Withdraw(amount);
        Console.WriteLine($"Sent {amount}, left {account.Balance}");
    }
    catch (LowBalanceException ex)
    {
        Console.WriteLine($"Cannot send {amount}, short by {ex.Shortage}");
    }
    catch (ArgumentOutOfRangeException)
    {
        Console.WriteLine($"{amount} is not a valid amount");
    }
}

Console.WriteLine($"Final balance: {account.Balance}");

class LowBalanceException(int shortage) : Exception("Balance is too low")
{
    public int Shortage { get; } = shortage;
}

class Account(int balance)
{
    public int Balance { get; private set; } = balance;

    public void Withdraw(int amount)
    {
        ArgumentOutOfRangeException.ThrowIfNegativeOrZero(amount);

        if (amount > Balance)
        {
            throw new LowBalanceException(amount - Balance);
        }

        Balance -= amount;
    }
}`,
      output: `Sent 300, left 700
-50 is not a valid amount
Cannot send 900, short by 200
Sent 200, left 500
Final balance: 500`,
    },
    {
      type: 'p',
      text: {
        en: 'All the checks happen before `Balance` changes, so a failed transfer leaves the account exactly as it was.',
        gu: '`Balance` બદલાય તે પહેલાં બધી ચકાસણી થાય છે, એટલે નિષ્ફળ transfer પછી account જેમ હતું તેમ જ રહે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'A good rule: **throw early, catch late**. Check values at the start of a method, and handle the error where you can really respond to it.',
        gu: 'સારો નિયમ: **વહેલા throw કરો, મોડા catch કરો**. Method ની શરૂઆતમાં values ચકાસો, અને જ્યાં ખરેખર જવાબ આપી શકો ત્યાં error સંભાળો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Difference between `throw` and `throw ex`?', gu: '`throw` અને `throw ex` માં ફરક?' },
      a: {
        en: '`throw` keeps the original stack trace. `throw ex` resets it, so you lose where the error really started.',
        gu: '`throw` મૂળ stack trace સાચવે છે. `throw ex` તેને reset કરે છે, એટલે error ખરેખર ક્યાંથી શરૂ થઈ તે ખોવાઈ જાય છે.',
      },
    },
    {
      q: { en: 'What is the use of `finally`?', gu: '`finally` નો ઉપયોગ શું છે?' },
      a: {
        en: 'To run clean-up code, such as closing a file or connection, whether an error happened or not. A `using` statement does this for you.',
        gu: 'File કે connection બંધ કરવા જેવો clean-up કોડ ચલાવવા માટે, error આવી હોય કે નહીં. `using` statement આ કામ જાતે કરી આપે છે.',
      },
    },
  ],
};

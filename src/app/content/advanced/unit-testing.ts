import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'unit-testing',
  title: { en: 'Unit testing', gu: 'Unit testing' },
  summary: {
    en: 'Write code that checks your code.',
    gu: 'તમારા કોડને તપાસે તેવો કોડ લખો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'Before a school play, each actor practises their own lines. A **unit test** checks one small part of the program alone. If something breaks later, the test tells you at once.',
        gu: 'શાળાના નાટક પહેલાં દરેક કલાકાર પોતાના સંવાદની practice કરે. **Unit test** program ના એક નાના ભાગને એકલો ચકાસે છે. પછીથી કંઈ તૂટે તો test તરત કહી દે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'Checking by hand means running the app and clicking again after every change. Tests do it in seconds, never get tired, and let you improve old code without fear.',
        gu: 'હાથે ચકાસવા દરેક ફેરફાર પછી app ચલાવીને ફરી click કરવું પડે. Test આ કામ થોડા second માં કરે, કદી થાકે નહીં, અને જૂનો કોડ ડર વગર સુધારવા દે.',
      },
    },
    { type: 'h', text: { en: 'Create a test project', gu: 'Test project બનાવો' } },
    {
      type: 'p',
      text: {
        en: '**xUnit** is a popular test library. These commands create a test project and run its tests. Examples 2 to 5 below go inside such a project.',
        gu: '**xUnit** જાણીતી test library છે. આ command test project બનાવે છે અને test ચલાવે છે. નીચેના ઉદાહરણ 2 થી 5 આવા project માં મૂકવાના છે.',
      },
    },
    {
      type: 'code',
      code: `dotnet new xunit -n Shop.Tests
cd Shop.Tests
dotnet test`,
    },
    { type: 'h', text: { en: 'Arrange, Act, Assert', gu: 'Arrange, Act, Assert' } },
    {
      type: 'list',
      items: [
        { en: '**Arrange**: prepare the things you need.', gu: '**Arrange**: જરૂરી વસ્તુ તૈયાર કરો.' },
        { en: '**Act**: run the method you want to test.', gu: '**Act**: જે method ચકાસવી છે તે ચલાવો.' },
        { en: '**Assert**: check that the result is correct.', gu: '**Assert**: પરિણામ સાચું છે તે તપાસો.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'xUnit word', gu: 'xUnit શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [
          { en: '`[Fact]`', gu: '`[Fact]`' },
          { en: 'One test.', gu: 'એક test.' },
        ],
        [
          { en: '`[Theory]` with `[InlineData]`', gu: '`[InlineData]` સાથે `[Theory]`' },
          { en: 'The same test with many inputs.', gu: 'એક જ test ઘણા input સાથે.' },
        ],
        [
          { en: '`Assert.Equal`', gu: '`Assert.Equal`' },
          { en: 'Expected value and real value must match.', gu: 'અપેક્ષિત અને મળેલી value સરખી હોવી જોઈએ.' },
        ],
        [
          { en: '`Assert.Throws`', gu: '`Assert.Throws`' },
          { en: 'The code must throw this exception.', gu: 'કોડે આ exception આપવું જ જોઈએ.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'What makes a good test', gu: 'સારો test કેવો હોય' } },
    {
      type: 'list',
      items: [
        { en: 'Fast, so you run it often.', gu: 'ઝડપી, જેથી વારંવાર ચલાવો.' },
        { en: 'Independent: it does not depend on another test or on the order.', gu: 'સ્વતંત્ર: બીજા test કે ક્રમ પર આધાર ન રાખે.' },
        { en: 'Same result every time. Avoid the real clock, random numbers and the network.', gu: 'દર વખતે એક જ પરિણામ. સાચી ઘડિયાળ, random number અને network ટાળો.' },
        { en: 'Tests one behaviour, including the edge cases such as zero and empty.', gu: 'એક જ વર્તન ચકાસે, zero અને empty જેવા છેડાના કિસ્સા સહિત.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing the expected value with the same formula as the code. Then both can be wrong together.', gu: 'અપેક્ષિત value કોડ જેવા જ formula થી લખવી. તો બંને સાથે ખોટા પડી શકે.' },
        { en: 'Testing only the happy path.', gu: 'ફક્ત બધું બરાબર હોય તે જ કિસ્સો ચકાસવો.' },
        { en: 'Calling a real database or SMS service from a unit test.', gu: 'Unit test માંથી સાચા database કે SMS service ને call કરવું.' },
        { en: 'A test without any `Assert`. It passes but proves nothing.', gu: '`Assert` વગરનો test. તે pass થાય પણ કંઈ સાબિત ન કરે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A test written by hand', gu: 'ઉદાહરણ 1: હાથે લખેલો test' } },
    {
      type: 'p',
      text: {
        en: 'Before using a library, see the idea: compare what you expect with what you get. Here one function has a bug and the check finds it.',
        gu: 'Library વાપરતા પહેલાં વિચાર સમજો: જે અપેક્ષા છે અને જે મળ્યું તે સરખાવો. અહીં એક function માં bug છે અને તપાસ તેને પકડે છે.',
      },
    },
    {
      type: 'code',
      code: `int Add(int a, int b)
{
    return a + b;
}

int Double(int number)
{
    return number + 2;
}

void Check(string name, int expected, int actual)
{
    string result = expected == actual ? "PASS" : "FAIL";
    Console.WriteLine($"{result}: {name} (expected {expected}, got {actual})");
}

Check("Add 2 and 3", 5, Add(2, 3));
Check("Double 2", 4, Double(2));
Check("Double 5", 10, Double(5));`,
      output: `PASS: Add 2 and 3 (expected 5, got 5)
PASS: Double 2 (expected 4, got 4)
FAIL: Double 5 (expected 10, got 7)`,
    },
    {
      type: 'p',
      text: {
        en: '`Double 2` passes by luck, because 2 + 2 and 2 x 2 are both 4. That is why we test with more than one input.',
        gu: '`Double 2` નસીબથી pass થાય છે, કારણ કે 2 + 2 અને 2 x 2 બંને 4 છે. એટલે જ એકથી વધુ input થી test કરીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Your first Fact', gu: 'ઉદાહરણ 2: પહેલો Fact' } },
    {
      type: 'p',
      text: {
        en: 'The same idea with xUnit. `[Fact]` marks a test, and `dotnet test` finds and runs it.',
        gu: 'એ જ વિચાર xUnit સાથે. `[Fact]` test ને ઓળખાવે છે, અને `dotnet test` તેને શોધીને ચલાવે છે.',
      },
    },
    {
      type: 'code',
      code: `public class Calculator
{
    public int Add(int a, int b)
    {
        return a + b;
    }
}

public class CalculatorTests
{
    [Fact]
    public void Add_TwoNumbers_ReturnsSum()
    {
        var calculator = new Calculator();

        int result = calculator.Add(2, 3);

        Assert.Equal(5, result);
    }
}`,
    },
    { type: 'h', text: { en: 'Example 3: Many inputs with Theory', gu: 'ઉદાહરણ 3: Theory સાથે ઘણા input' } },
    {
      type: 'p',
      text: {
        en: 'One test method runs once for every `[InlineData]` line, so this code gives four test results.',
        gu: 'એક test method દરેક `[InlineData]` line માટે એક વાર ચાલે છે, એટલે આ કોડ ચાર test result આપે છે.',
      },
    },
    {
      type: 'code',
      code: `public class Grader
{
    public string Grade(int marks)
    {
        return marks >= 35 ? "Pass" : "Fail";
    }
}

public class GraderTests
{
    [Theory]
    [InlineData(0, "Fail")]
    [InlineData(34, "Fail")]
    [InlineData(35, "Pass")]
    [InlineData(100, "Pass")]
    public void Grade_Marks_ReturnsResult(int marks, string expected)
    {
        var grader = new Grader();

        string result = grader.Grade(marks);

        Assert.Equal(expected, result);
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: '34 and 35 are the **boundary** values. Most mistakes, such as `>` instead of `>=`, hide exactly there.',
        gu: '34 અને 35 **boundary** value છે. `>=` ને બદલે `>` જેવી મોટા ભાગની ભૂલ બરાબર ત્યાં જ છુપાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Test that an error happens', gu: 'ઉદાહરણ 4: Error આવે છે તે ચકાસો' } },
    {
      type: 'p',
      text: {
        en: 'Good code refuses wrong input. We test that the refusal really happens, and that a refused withdrawal does not change the balance.',
        gu: 'સારો કોડ ખોટા input ની ના પાડે છે. ના ખરેખર પડે છે અને નકારાયેલા ઉપાડથી balance બદલાતું નથી તે આપણે ચકાસીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `public class Wallet
{
    public int Balance { get; private set; } = 100;

    public void Withdraw(int amount)
    {
        if (amount > Balance)
        {
            throw new InvalidOperationException("Not enough money");
        }

        Balance -= amount;
    }
}

public class WalletTests
{
    [Fact]
    public void Withdraw_MoreThanBalance_Throws()
    {
        var wallet = new Wallet();

        var error = Assert.Throws<InvalidOperationException>(() => wallet.Withdraw(500));

        Assert.Equal("Not enough money", error.Message);
        Assert.Equal(100, wallet.Balance);
    }
}`,
    },
    { type: 'h', text: { en: 'Example 5: A fake instead of a real SMS', gu: 'ઉદાહરણ 5: સાચા SMS ને બદલે fake' } },
    {
      type: 'p',
      text: {
        en: 'A test should not send a real SMS. Like a film uses a toy gun, we pass a **fake** object that only records what happened. Libraries such as Moq or NSubstitute create fakes for you.',
        gu: 'Test વખતે સાચો SMS ન જવો જોઈએ. Film માં રમકડાની બંદૂક વપરાય તેમ આપણે **fake** object આપીએ છીએ, જે ફક્ત શું થયું તે નોંધે. Moq કે NSubstitute જેવી library fake બનાવી આપે છે.',
      },
    },
    {
      type: 'code',
      code: `public interface ISender
{
    Task SendAsync(string text);
}

public class OrderService(ISender sender)
{
    public async Task<bool> PlaceAsync(int quantity)
    {
        if (quantity <= 0)
        {
            return false;
        }

        await sender.SendAsync($"Order placed: {quantity}");
        return true;
    }
}

public class FakeSender : ISender
{
    public List<string> Messages { get; } = [];

    public Task SendAsync(string text)
    {
        Messages.Add(text);
        return Task.CompletedTask;
    }
}

public class OrderServiceTests
{
    [Fact]
    public async Task PlaceAsync_ValidQuantity_SendsOneMessage()
    {
        var sender = new FakeSender();
        var service = new OrderService(sender);

        bool placed = await service.PlaceAsync(2);

        Assert.True(placed);
        Assert.Equal("Order placed: 2", Assert.Single(sender.Messages));
    }

    [Fact]
    public async Task PlaceAsync_ZeroQuantity_SendsNothing()
    {
        var sender = new FakeSender();
        var service = new OrderService(sender);

        bool placed = await service.PlaceAsync(0);

        Assert.False(placed);
        Assert.Empty(sender.Messages);
    }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'Name tests so a failure explains itself: `Method_Situation_ExpectedResult`.',
        gu: 'Test નું નામ એવું રાખો કે fail થાય તો નામ પરથી જ સમજાય: `Method_Situation_ExpectedResult`.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the difference between a unit test and an integration test?', gu: 'Unit test અને integration test માં શું ફરક છે?' },
      a: {
        en: 'A unit test checks one piece alone using fakes. An integration test checks that real parts such as the API and database work together.',
        gu: 'Unit test fake વાપરીને એક ભાગને એકલો ચકાસે. Integration test API અને database જેવા સાચા ભાગ સાથે મળીને કામ કરે છે તે ચકાસે.',
      },
    },
    {
      q: { en: 'What is mocking?', gu: 'Mocking શું છે?' },
      a: {
        en: 'Replacing a real dependency with a controlled fake, so you can decide what it returns and check how it was called.',
        gu: 'સાચી dependency ની જગ્યાએ આપણા કાબૂવાળો fake મૂકવો, જેથી તે શું પાછું આપે તે નક્કી કરી શકાય અને કેવી રીતે call થયો તે તપાસી શકાય.',
      },
    },
  ],
};

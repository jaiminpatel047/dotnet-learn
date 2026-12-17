import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'domain-driven-design',
  title: { en: 'Domain-Driven Design', gu: 'Domain-Driven Design' },
  summary: {
    en: 'Put business rules inside the model: value objects, entities, aggregates, onion layers, specification and unit of work.',
    gu: 'Business rules ને model ની અંદર મૂકો: value objects, entities, aggregates, onion layers, specification અને unit of work.',
  },
  difficulty: 'Hard',
  minutes: 32,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Domain-Driven Design (DDD)** means the code speaks the language of the business, and the business rules live inside the objects that own the data. The **domain** is the problem you solve: billing, hospital, school.',
        gu: '**Domain-Driven Design (DDD)** એટલે code business ની ભાષા બોલે, અને business rules તે objects ની અંદર રહે જેમની પાસે data છે. **Domain** એટલે તમે જે સમસ્યા ઉકેલો છો: billing, hospital, school.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Building block', gu: 'Building block' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Value object', gu: 'Value object' }, { en: 'No identity. Equal when the values are equal. Immutable. Example: Money.', gu: 'Identity નથી. Values સરખી તો સરખા. Immutable. ઉદાહરણ: Money.' }],
        [{ en: 'Entity', gu: 'Entity' }, { en: 'Has an Id. Stays the same thing even when values change. Example: Customer.', gu: 'Id ધરાવે છે. Values બદલાય તો પણ તે જ વસ્તુ રહે છે. ઉદાહરણ: Customer.' }],
        [{ en: 'Aggregate', gu: 'Aggregate' }, { en: 'A group of objects saved and checked together.', gu: 'એકસાથે save અને ચકાસાતા objects નો સમૂહ.' }],
        [{ en: 'Aggregate root', gu: 'Aggregate root' }, { en: 'The only entry point of that group. Example: Order owns its lines.', gu: 'તે સમૂહનો એકમાત્ર પ્રવેશ. ઉદાહરણ: Order તેની lines નો માલિક છે.' }],
        [{ en: 'Domain event', gu: 'Domain event' }, { en: 'Something important that happened: OrderPlaced.', gu: 'બનેલી મહત્વની ઘટના: OrderPlaced.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Two ideas guide large projects. **Ubiquitous language**: developers and business people use the same words. **Bounded context**: one word may mean different things in different parts (a "Product" for sales is not the "Product" for the warehouse), so each part has its own model.',
        gu: 'મોટા projects માં બે વિચાર માર્ગ બતાવે છે. **Ubiquitous language**: developers અને business લોકો એક જ શબ્દો વાપરે. **Bounded context**: એક શબ્દનો જુદા ભાગમાં જુદો અર્થ હોઈ શકે (sales નું "Product" અને warehouse નું "Product" સરખાં નથી), એટલે દરેક ભાગનું પોતાનું model હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'When classes are only bags of public properties, every service must remember every rule. One forgets, and wrong data reaches the database. If the object itself refuses invalid changes, the rule cannot be skipped.',
        gu: 'Classes ફક્ત public properties ની થેલી હોય ત્યારે દરેક service ને દરેક નિયમ યાદ રાખવો પડે. કોઈ એક ભૂલે એટલે ખોટો data database માં પહોંચે. Object પોતે ખોટા ફેરફારની ના પાડે તો નિયમ ટાળી શકાતો નથી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A 100 rupee note is a **value object**: any 100 note is as good as another. Your passport is an **entity**: even with a new photo it is still yours, because of its number. A restaurant bill is an **aggregate**: you cannot secretly change one line; you ask the cashier (the root), who recalculates the total.',
        gu: '100 રૂપિયાની નોટ **value object** છે: કોઈ પણ 100 ની નોટ સરખી. તમારો passport **entity** છે: નવો photo હોય તો પણ તેના number ને કારણે તમારો જ રહે છે. Restaurant નું bill **aggregate** છે: તમે છાનામાના એક line બદલી શકતા નથી; cashier (root) ને કહેવું પડે, જે total ફરી ગણે છે.',
      },
    },
    { type: 'h', text: { en: 'Onion architecture', gu: 'Onion architecture' } },
    {
      type: 'p',
      text: {
        en: 'Onion architecture draws the application as rings. Dependencies point **only inward**. The domain in the centre knows nothing about EF Core, HTTP or files.',
        gu: 'Onion architecture application ને વર્તુળો તરીકે દોરે છે. Dependencies **ફક્ત અંદરની તરફ** જાય છે. વચ્ચેનું domain EF Core, HTTP કે files વિશે કંઈ જાણતું નથી.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Ring (inside to outside)', gu: 'Ring (અંદરથી બહાર)' },
        { en: 'Contains', gu: 'તેમાં શું' },
      ],
      rows: [
        [{ en: 'Domain', gu: 'Domain' }, { en: 'Entities, value objects, domain events, specifications.', gu: 'Entities, value objects, domain events, specifications.' }],
        [{ en: 'Application', gu: 'Application' }, { en: 'Use cases and interfaces such as `IOrderRepository` and `IUnitOfWork`.', gu: 'Use cases અને `IOrderRepository`, `IUnitOfWork` જેવા interfaces.' }],
        [{ en: 'Infrastructure and API', gu: 'Infrastructure અને API' }, { en: 'EF Core, e-mail, controllers: the implementations.', gu: 'EF Core, e-mail, controllers: implementations.' }],
      ],
    },
    { type: 'h', text: { en: 'How to work step by step', gu: 'પગલું-દર-પગલું કામ કેવી રીતે કરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Talk to the business and write down their words and rules.', gu: 'Business સાથે વાત કરો અને તેમના શબ્દો તથા નિયમો લખો.' },
        { en: 'Turn small concepts (money, email, date range) into value objects.', gu: 'નાના concepts (money, email, date range) ને value objects બનાવો.' },
        { en: 'Decide the aggregates: what must be correct **together** in one save.', gu: 'Aggregates નક્કી કરો: એક save માં શું **એકસાથે** સાચું હોવું જ જોઈએ.' },
        { en: 'Keep aggregates small and point to other aggregates by Id only.', gu: 'Aggregates નાના રાખો અને બીજા aggregates ને ફક્ત Id થી જોડો.' },
        { en: 'One repository per aggregate root; one **unit of work** saves all changes together.', gu: 'દરેક aggregate root માટે એક repository; એક **unit of work** બધા ફેરફાર એકસાથે save કરે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'In EF Core, `DbContext` is already a unit of work and `DbSet<T>` is already a repository. Add your own interfaces only when they give something: a clear contract, a swappable implementation, or easier tests.',
        gu: 'EF Core માં `DbContext` પહેલેથી unit of work છે અને `DbSet<T>` repository છે. પોતાના interfaces ત્યારે જ ઉમેરો જ્યારે કંઈ ફાયદો હોય: સ્પષ્ટ contract, બદલી શકાતું implementation, કે સહેલા tests.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use DDD where rules are rich and change often: billing, insurance, inventory, payroll.', gu: 'જ્યાં નિયમો ઘણા હોય અને વારંવાર બદલાય ત્યાં DDD વાપરો: billing, insurance, inventory, payroll.' },
        { en: 'Do not use the full pattern for simple CRUD screens or reports. It only adds files.', gu: 'સાદા CRUD screens કે reports માટે આખી pattern ન વાપરો. તે ફક્ત files વધારે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Anemic model**: entities with only `get; set;` and all logic in services.', gu: '**Anemic model**: ફક્ત `get; set;` વાળી entities અને બધું logic services માં.' },
        { en: '**Huge aggregates**: a Customer that loads all orders. Every save becomes slow and conflicts often.', gu: '**વિશાળ aggregates**: બધા orders load કરતો Customer. દરેક save ધીમો થાય છે અને વારંવાર conflict થાય છે.' },
        { en: 'Returning the internal `List<T>`, so anybody can add items without any check.', gu: 'અંદરનું `List<T>` પાછું આપવું, જેથી કોઈ પણ ચકાસણી વગર item ઉમેરી શકે.' },
        { en: 'A generic repository that returns everything and filters in memory.', gu: 'બધું પાછું આપીને memory માં filter કરતું generic repository.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A value object', gu: 'ઉદાહરણ 1: Value object' } },
    {
      type: 'p',
      text: {
        en: '`Money` can never be negative, and you cannot add rupees to dollars. A `record` gives value equality for free.',
        gu: '`Money` કદી negative ન હોઈ શકે, અને રૂપિયામાં dollar ઉમેરી ન શકાય. `record` value equality મફતમાં આપે છે.',
      },
    },
    {
      type: 'code',
      code: `var price = new Money(100, "INR");
var tax = new Money(18, "INR");

Console.WriteLine(price.Add(tax));
Console.WriteLine(price == new Money(100, "INR"));

try
{
    price.Add(new Money(1, "USD"));
}
catch (InvalidOperationException ex)
{
    Console.WriteLine(ex.Message);
}

record Money
{
    public decimal Amount { get; }
    public string Currency { get; }

    public Money(decimal amount, string currency)
    {
        ArgumentOutOfRangeException.ThrowIfNegative(amount);
        ArgumentException.ThrowIfNullOrWhiteSpace(currency);
        Amount = amount;
        Currency = currency;
    }

    public Money Add(Money other)
    {
        if (other.Currency != Currency)
        {
            throw new InvalidOperationException("Currencies do not match");
        }
        return new Money(Amount + other.Amount, Currency);
    }
}`,
      output: `Money { Amount = 118, Currency = INR }
True
Currencies do not match`,
    },
    {
      type: 'p',
      text: {
        en: 'The properties have no `set` and no `init`, so even a `with` expression cannot skip the checks in the constructor.',
        gu: 'Properties માં `set` કે `init` નથી, એટલે `with` expression પણ constructor ની ચકાસણી ટાળી શકતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Entity equality by identity', gu: 'ઉદાહરણ 2: Identity થી entity ની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Two customer objects with the same Id are the same customer, even if the name differs.',
        gu: 'સરખા Id વાળા બે customer objects એક જ customer છે, ભલે નામ જુદું હોય.',
      },
    },
    {
      type: 'code',
      code: `var before = new Customer(7, "Ravi");
var after = new Customer(7, "Ravi");
after.Rename("Ravi Patel");

Console.WriteLine(before.Equals(after));
Console.WriteLine(ReferenceEquals(before, after));
Console.WriteLine(new HashSet<Customer> { before, after }.Count);

abstract class Entity(int id)
{
    public int Id { get; } = id;

    public override bool Equals(object? obj)
    {
        return obj is Entity other && other.GetType() == GetType() && other.Id == Id;
    }

    public override int GetHashCode()
    {
        return HashCode.Combine(GetType(), Id);
    }
}

class Customer(int id, string name) : Entity(id)
{
    public string Name { get; private set; } = name;

    public void Rename(string newName)
    {
        ArgumentException.ThrowIfNullOrWhiteSpace(newName);
        Name = newName;
    }
}`,
      output: `True
False
1`,
    },
    { type: 'h', text: { en: 'Example 3: An aggregate root protects its rules', gu: 'ઉદાહરણ 3: Aggregate root પોતાના નિયમો સાચવે છે' } },
    {
      type: 'p',
      text: {
        en: 'Lines can be added only through `Order`. It enforces a credit limit and does not allow changes after the order is submitted.',
        gu: 'Lines ફક્ત `Order` મારફતે ઉમેરાય છે. તે credit limit લાગુ કરે છે અને order submit થયા પછી ફેરફાર થવા દેતું નથી.',
      },
    },
    {
      type: 'code',
      code: `var order = new Order(limit: 1000);
order.AddLine("Pen", 10, 20);
order.AddLine("Pen", 5, 20);
Console.WriteLine($"Lines {order.Lines.Count}, total {order.Total}");

Try(() => order.AddLine("Chair", 1, 900));
order.Submit();
Try(() => order.AddLine("Book", 1, 50));

static void Try(Action action)
{
    try
    {
        action();
    }
    catch (DomainException ex)
    {
        Console.WriteLine(ex.Message);
    }
}

class DomainException(string message) : Exception(message);

record OrderLine(string Product, int Quantity, decimal UnitPrice)
{
    public decimal Total => Quantity * UnitPrice;
}

class Order(decimal limit)
{
    private readonly List<OrderLine> lines = [];

    public IReadOnlyList<OrderLine> Lines => lines.AsReadOnly();
    public decimal Total => lines.Sum(l => l.Total);
    public bool Submitted { get; private set; }

    public void AddLine(string product, int quantity, decimal unitPrice)
    {
        if (Submitted)
        {
            throw new DomainException("Order is already submitted");
        }
        if (Total + quantity * unitPrice > limit)
        {
            throw new DomainException("Credit limit exceeded");
        }

        var index = lines.FindIndex(l => l.Product == product && l.UnitPrice == unitPrice);
        if (index >= 0)
        {
            lines[index] = lines[index] with { Quantity = lines[index].Quantity + quantity };
        }
        else
        {
            lines.Add(new OrderLine(product, quantity, unitPrice));
        }
    }

    public void Submit()
    {
        if (lines.Count == 0)
        {
            throw new DomainException("Order has no lines");
        }
        Submitted = true;
    }
}`,
      output: `Lines 1, total 300
Credit limit exceeded
Order is already submitted`,
    },
    { type: 'h', text: { en: 'Example 4: The specification pattern', gu: 'ઉદાહરણ 4: Specification pattern' } },
    {
      type: 'p',
      text: {
        en: 'A **specification** is a business rule with a name that can be reused and combined. It holds an expression tree, so EF Core can translate it into SQL.',
        gu: '**Specification** એટલે નામ વાળો business rule, જે ફરી વાપરી અને જોડી શકાય. તે expression tree રાખે છે, એટલે EF Core તેને SQL માં ફેરવી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `#:property PublishAot=false

using System.Linq.Expressions;

var invoices = new List<Invoice>
{
    new("A-1", 500, false),
    new("A-2", 9000, false),
    new("A-3", 7000, true),
};

var unpaid = new Specification<Invoice>(i => !i.Paid);
var large = new Specification<Invoice>(i => i.Amount > 1000);

var followUp = unpaid.And(large);

foreach (var invoice in invoices.AsQueryable().Where(followUp.Criteria))
{
    Console.WriteLine(invoice.Number);
}
Console.WriteLine(followUp.IsSatisfiedBy(invoices[0]));

record Invoice(string Number, decimal Amount, bool Paid);

class Specification<T>(Expression<Func<T, bool>> criteria)
{
    public Expression<Func<T, bool>> Criteria { get; } = criteria;

    public bool IsSatisfiedBy(T item)
    {
        return Criteria.Compile()(item);
    }

    public Specification<T> And(Specification<T> other)
    {
        var parameter = Criteria.Parameters[0];
        var right = new Replacer(other.Criteria.Parameters[0], parameter).Visit(other.Criteria.Body);
        var body = Expression.AndAlso(Criteria.Body, right);
        return new Specification<T>(Expression.Lambda<Func<T, bool>>(body, parameter));
    }

    private class Replacer(ParameterExpression from, ParameterExpression to) : ExpressionVisitor
    {
        protected override Expression VisitParameter(ParameterExpression node)
        {
            return node == from ? to : node;
        }
    }
}`,
      output: `A-2
False`,
    },
    {
      type: 'p',
      text: {
        en: 'The two lambdas have two different parameter objects. The small visitor makes both use the same one before joining them.',
        gu: 'બે lambdas ના બે જુદા parameter objects છે. નાનો visitor જોડતા પહેલાં બંનેને એક જ parameter વાપરતા કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Onion layers with unit of work and domain events', gu: 'ઉદાહરણ 5: Unit of work અને domain events સાથે onion layers' } },
    {
      type: 'p',
      text: {
        en: 'The use case depends only on interfaces. The unit of work commits both account changes together, then publishes the events. The in-memory classes at the bottom are the outer ring.',
        gu: 'Use case ફક્ત interfaces પર આધાર રાખે છે. Unit of work બંને account ના ફેરફાર એકસાથે commit કરે છે, પછી events જાહેર કરે છે. નીચેના in-memory classes બહારનું વર્તુળ છે.',
      },
    },
    {
      type: 'code',
      code: `var database = new Dictionary<int, decimal> { [1] = 500, [2] = 100 };

var uow = new InMemoryUnitOfWork(database);
new TransferMoney(uow, uow).Execute(1, 2, 200);
Console.WriteLine($"{database[1]} / {database[2]}");

var failing = new InMemoryUnitOfWork(database);
try
{
    new TransferMoney(failing, failing).Execute(2, 1, 900);
}
catch (InvalidOperationException ex)
{
    Console.WriteLine(ex.Message);
}
Console.WriteLine($"{database[1]} / {database[2]}");

// Domain ring
record MoneyMoved(int From, int To, decimal Amount);

class Account(int id, decimal balance)
{
    public int Id { get; } = id;
    public decimal Balance { get; private set; } = balance;
    public List<MoneyMoved> Events { get; } = [];

    public void SendTo(Account target, decimal amount)
    {
        if (amount > Balance)
        {
            throw new InvalidOperationException("Not enough balance");
        }
        Balance -= amount;
        target.Balance += amount;
        Events.Add(new MoneyMoved(Id, target.Id, amount));
    }
}

// Application ring
interface IAccountRepository
{
    Account Get(int id);
}

interface IUnitOfWork
{
    void Commit();
}

class TransferMoney(IAccountRepository accounts, IUnitOfWork unitOfWork)
{
    public void Execute(int fromId, int toId, decimal amount)
    {
        var from = accounts.Get(fromId);
        var to = accounts.Get(toId);
        from.SendTo(to, amount);
        unitOfWork.Commit();
    }
}

// Infrastructure ring
class InMemoryUnitOfWork(Dictionary<int, decimal> database) : IAccountRepository, IUnitOfWork
{
    private readonly Dictionary<int, Account> tracked = new();

    public Account Get(int id)
    {
        if (!tracked.TryGetValue(id, out var account))
        {
            account = new Account(id, database[id]);
            tracked[id] = account;
        }
        return account;
    }

    public void Commit()
    {
        foreach (var account in tracked.Values)
        {
            database[account.Id] = account.Balance;
        }

        foreach (var e in tracked.Values.SelectMany(a => a.Events))
        {
            Console.WriteLine($"Event: {e}");
        }
        tracked.Values.ToList().ForEach(a => a.Events.Clear());
    }
}`,
      output: `Event: MoneyMoved { From = 1, To = 2, Amount = 200 }
300 / 300
Not enough balance
300 / 300`,
    },
    {
      type: 'list',
      items: [
        { en: 'The failed transfer never called `Commit`, so nothing changed in the database.', gu: 'નિષ્ફળ transfer એ `Commit` કદી બોલાવ્યું નહીં, એટલે database માં કંઈ બદલાયું નહીં.' },
        { en: 'If an event must reach another system reliably, save it in an **outbox** table in the same transaction and send it later.', gu: 'Event બીજી system સુધી ભરોસાપાત્ર રીતે પહોંચાડવો હોય, તો તે જ transaction માં **outbox** table માં સાચવો અને પછી મોકલો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Start with value objects. They are cheap, remove many bugs, and need no change in architecture.',
        gu: 'Value objects થી શરૂઆત કરો. તે સસ્તા છે, ઘણા bugs દૂર કરે છે, અને architecture બદલવાની જરૂર નથી.',
      },
    },
  ],
  questions: [],
};

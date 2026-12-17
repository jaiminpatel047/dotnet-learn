import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-service-boundaries',
  title: { en: 'Service Boundaries with DDD', gu: 'DDD થી Service Boundaries' },
  summary: { en: 'Use Domain-Driven Design ideas to decide where one service ends and the next one begins.', gu: 'એક service ક્યાં પૂરી થાય અને બીજી ક્યાંથી શરૂ થાય તે Domain-Driven Design ના વિચારોથી નક્કી કરો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'A **service boundary** says which data and rules belong to a service. **Domain-Driven Design (DDD)** helps you find it. The main idea is the **bounded context**: an area of the business where each word has exactly one meaning.', gu: '**Service boundary** નક્કી કરે છે કે કયો data અને કયા rules કઈ service ના છે. **Domain-Driven Design (DDD)** તે શોધવામાં મદદ કરે છે. મુખ્ય વિચાર **bounded context** છે: business નો એવો વિસ્તાર જ્યાં દરેક શબ્દનો એક જ અર્થ હોય.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'Wrong boundaries are the most costly mistake in microservices. One small feature then needs changes in five services, and they keep calling each other. Good boundaries let most changes stay inside one service.', gu: 'ખોટી boundaries એ microservices ની સૌથી મોંઘી ભૂલ છે. પછી એક નાના feature માટે પાંચ services બદલવી પડે અને તે એકબીજાને વારંવાર call કરે. સારી boundaries હોય તો મોટા ભાગના ફેરફાર એક service ની અંદર જ રહે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'In a hospital, the same person is a "patient" to the doctor, a "bill payer" to accounts and a "bed number" to the ward staff. Each department keeps only what it needs, with its own words and rules.', gu: 'Hospital માં એક જ વ્યક્તિ doctor માટે "patient", accounts માટે "bill ભરનાર" અને ward staff માટે "bed number" છે. દરેક વિભાગ પોતાના શબ્દો અને rules સાથે ફક્ત જરૂરી માહિતી રાખે છે.' } },
    { type: 'h', text: { en: 'Key words of DDD', gu: 'DDD ના મુખ્ય શબ્દો' } },
    {
      type: 'table',
      head: [{ en: 'Term', gu: 'શબ્દ' }, { en: 'Meaning', gu: 'અર્થ' }],
      rows: [
        [{ en: 'Ubiquitous language', gu: 'Ubiquitous language' }, { en: 'The words that business people and developers both use, also in code.', gu: 'Business લોકો અને developers બંને વાપરે તે શબ્દો, કોડમાં પણ.' }],
        [{ en: 'Bounded context', gu: 'Bounded context' }, { en: 'The area where one model and its words are valid.', gu: 'જ્યાં એક model અને તેના શબ્દો લાગુ પડે તે વિસ્તાર.' }],
        [{ en: 'Entity', gu: 'Entity' }, { en: 'An object with an identity, such as an order with an id.', gu: 'ઓળખ ધરાવતો object, જેમ કે id વાળો order.' }],
        [{ en: 'Value object', gu: 'Value object' }, { en: 'An object compared by its values, such as money.', gu: 'Values થી સરખાવાતો object, જેમ કે money.' }],
        [{ en: 'Aggregate', gu: 'Aggregate' }, { en: 'A group of objects changed together through one root.', gu: 'એક root દ્વારા સાથે બદલાતા objects નો સમૂહ.' }],
      ],
    },
    { type: 'h', text: { en: 'How to find boundaries', gu: 'Boundaries કેવી રીતે શોધવી' } },
    { type: 'list', items: [
      { en: 'List the business steps: browse, order, pay, ship.', gu: 'Business નાં પગલાં લખો: browse, order, pay, ship.' },
      { en: 'Notice where the meaning of a word changes. That is often a boundary.', gu: 'કોઈ શબ્દનો અર્થ ક્યાં બદલાય છે તે જુઓ. ઘણી વાર ત્યાં boundary હોય છે.' },
      { en: 'Keep rules that must always be true together inside one service.', gu: 'જે rules હંમેશાં સાચા રહેવા જોઈએ તેમને એક જ service માં રાખો.' },
      { en: 'Match boundaries with teams, so one team owns one service fully.', gu: 'Boundaries ને teams સાથે મેળવો, જેથી એક team એક service ની પૂરી માલિક બને.' },
    ] },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    { type: 'list', items: [
      { en: 'Splitting by database table, such as a "UserTableService".', gu: 'Database table પ્રમાણે ભાગ પાડવા, જેમ કે "UserTableService".' },
      { en: 'One shared `Customer` class in a library used by every service.', gu: 'દરેક service વાપરે તેવી library માં એક જ `Customer` class.' },
      { en: 'Services so tiny that every request needs a chain of calls.', gu: 'એટલી નાની services કે દરેક request માટે calls ની સાંકળ જોઈએ.' },
    ] },
    { type: 'h', text: { en: 'Example 1: One word, two models', gu: 'ઉદાહરણ 1: એક શબ્દ, બે models' } },
    { type: 'p', text: { en: '"Product" means one thing for Sales and another for Shipping. Both keep their own small model and share only the id.', gu: '"Product" નો અર્થ Sales માટે અલગ અને Shipping માટે અલગ છે. બંને પોતાનું નાનું model રાખે છે અને ફક્ત id share કરે છે.' } },
    { type: 'code', code: `var forSales = new Sales.Product(7, "Steel Bottle", 450m);
var forShipping = new Shipping.Product(7, 300, IsFragile: false);

Console.WriteLine($"Sales sells {forSales.Name} at {forSales.Price}");
Console.WriteLine($"Shipping carries {forShipping.WeightGrams} g, fragile: {forShipping.IsFragile}");

namespace Sales
{
    public record Product(int Id, string Name, decimal Price);
}

namespace Shipping
{
    public record Product(int Id, int WeightGrams, bool IsFragile);
}`, output: `Sales sells Steel Bottle at 450
Shipping carries 300 g, fragile: False` },
    { type: 'h', text: { en: 'Example 2: An aggregate protects its rules', gu: 'ઉદાહરણ 2: Aggregate પોતાના rules સાચવે છે' } },
    { type: 'p', text: { en: 'Lines can be added only through `Order`. So the rule "a placed order cannot change" can never be skipped.', gu: 'Lines ફક્ત `Order` દ્વારા જ ઉમેરાય છે. એટલે "place થયેલો order બદલાય નહીં" rule ક્યારેય છૂટી ન શકે.' } },
    { type: 'code', code: `var order = new Order();
order.AddLine("Pen", 2, 20m);
order.AddLine("Book", 1, 250m);
order.Place();
Console.WriteLine($"Total: {order.Total}");

try
{
    order.AddLine("Bag", 1, 900m);
}
catch (InvalidOperationException error)
{
    Console.WriteLine(error.Message);
}

class Order
{
    private readonly List<(string Item, int Quantity, decimal Price)> lines = new();
    private bool placed;

    public decimal Total => lines.Sum(line => line.Quantity * line.Price);

    public void AddLine(string item, int quantity, decimal price)
    {
        if (placed)
        {
            throw new InvalidOperationException("A placed order cannot change.");
        }

        lines.Add((item, quantity, price));
    }

    public void Place() => placed = true;
}`, output: `Total: 290
A placed order cannot change.` },
    { type: 'h', text: { en: 'Example 3: A value object', gu: 'ઉદાહરણ 3: Value object' } },
    { type: 'p', text: { en: '`Money` keeps amount and currency together, so two currencies cannot be added by mistake.', gu: '`Money` amount અને currency સાથે રાખે છે, એટલે બે અલગ currency ભૂલથી ઉમેરાઈ ન શકે.' } },
    { type: 'code', code: `var a = new Money(100, "INR");
var b = new Money(100, "INR");

Console.WriteLine(a == b);
Console.WriteLine(a.Add(b));

try
{
    a.Add(new Money(5, "USD"));
}
catch (InvalidOperationException error)
{
    Console.WriteLine(error.Message);
}

record Money(decimal Amount, string Currency)
{
    public Money Add(Money other) =>
        Currency == other.Currency
            ? this with { Amount = Amount + other.Amount }
            : throw new InvalidOperationException("Currencies do not match.");
}`, output: `True
Money { Amount = 200, Currency = INR }
Currencies do not match.` },
    { type: 'h', text: { en: 'Example 4: Translate at the boundary', gu: 'ઉદાહરણ 4: Boundary પર અનુવાદ કરો' } },
    { type: 'p', text: { en: 'An **anti-corruption layer** converts the message of another context into our own words. Their strange names stay outside.', gu: '**Anti-corruption layer** બીજા context ના message ને આપણા શબ્દોમાં ફેરવે છે. તેમના અજીબ નામ બહાર જ રહે છે.' } },
    { type: 'code', code: `var incoming = new LegacyRecord("C-42", "Asha Patel", "A");
var customer = CustomerTranslator.ToCustomer(incoming);

Console.WriteLine(customer);

record LegacyRecord(string CUST_NO, string NM, string STS);

record Customer(string Id, string FullName, bool IsActive);

static class CustomerTranslator
{
    public static Customer ToCustomer(LegacyRecord record) =>
        new(record.CUST_NO, record.NM, record.STS == "A");
}`, output: `Customer { Id = C-42, FullName = Asha Patel, IsActive = True }` },
    { type: 'h', text: { en: 'Example 5: A context map', gu: 'ઉદાહરણ 5: Context map' } },
    { type: 'p', text: { en: 'A **context map** shows the services of a shop, what each one owns and how they inform each other.', gu: '**Context map** shop ની services, દરેક શેની માલિક છે અને એકબીજાને કેવી રીતે જાણ કરે છે તે બતાવે છે.' } },
    { type: 'code', code: `Catalog   owns: products, prices
Ordering  owns: carts, orders
Payment   owns: payments, refunds
Shipping  owns: parcels, addresses on parcels

Catalog  --PriceChanged-->   Ordering
Ordering --OrderPlaced-->    Payment
Payment  --PaymentTaken-->   Shipping
Shipping --ParcelSent-->     Ordering` },
    { type: 'tip', text: { en: 'If two services always change together, they are probably one bounded context. Merging them is a fair choice.', gu: 'બે services હંમેશાં સાથે બદલાતી હોય તો તે કદાચ એક જ bounded context છે. તેમને ભેળવી દેવી યોગ્ય છે.' } },
  ],
  questions: [],
};

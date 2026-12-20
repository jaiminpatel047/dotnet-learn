import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'bp-cqrs',
  title: { en: 'CQRS', gu: 'CQRS' },
  summary: { en: 'Keep the code and data for writes separate from the code and data for reads.', gu: 'Writes માટેનો code અને data, reads માટેના code અને data થી અલગ રાખો.' },
  difficulty: 'Hard',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**CQRS** means **Command Query Responsibility Segregation**. A **command** changes data (`PlaceOrder`, `ChangePrice`). A **query** only reads data (`GetProductList`). CQRS uses a different model, and often a different store, for each side.',
        gu: '**CQRS** એટલે **Command Query Responsibility Segregation**. **Command** data બદલે છે (`PlaceOrder`, `ChangePrice`). **Query** ફક્ત data વાંચે છે (`GetProductList`). CQRS દરેક બાજુ માટે અલગ model, અને ઘણી વાર અલગ store, વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Writes need strict rules and normalized tables. Reads want fast, ready-made screens: a product list with name, price, rating and stock in one row. One model tries to do both and becomes slow and complex. Also, most apps have far more reads than writes, so you want to scale reads on their own.',
        gu: 'Writes ને કડક નિયમો અને normalized tables જોઈએ. Reads ને ઝડપી, તૈયાર screens જોઈએ: એક row માં name, price, rating અને stock વાળું product list. એક model બંને કરવાનો પ્રયત્ન કરે તો ધીમું અને જટિલ બને છે. વળી, મોટાભાગની apps માં writes કરતાં reads ઘણા વધુ હોય છે, તેથી reads ને અલગથી scale કરવા હોય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a restaurant, the kitchen (write side) follows recipes and rules carefully. The menu card (read side) is a simple, printed summary made for quick reading. Nobody reads the recipe book to choose a dish.',
        gu: 'Restaurant માં kitchen (write side) recipes અને નિયમો ધ્યાનથી પાળે છે. Menu card (read side) ઝડપી વાંચવા માટે બનાવેલો સાદો, છાપેલો સારાંશ છે. Dish પસંદ કરવા કોઈ recipe book વાંચતું નથી.',
      },
    },
    { type: 'h', text: { en: 'How the two sides connect', gu: 'બંને બાજુ કેવી રીતે જોડાય છે' } },
    {
      type: 'code',
      code: `  Command ──> [ Write model ] ──> write DB (normalized, rules)
                     │
                     │ event: PriceChanged
                     v
              [ Projector ] ──> read DB (flat rows, ready for screens)
                                     ^
  Query ─────────────────────────────┘`,
    },
    { type: 'h', text: { en: 'Trade-offs', gu: 'ફાયદા અને ગેરફાયદા' } },
    {
      type: 'table',
      head: [
        { en: 'You gain', gu: 'તમને મળે છે' },
        { en: 'You pay', gu: 'તમે ચૂકવો છો' },
      ],
      rows: [
        [{ en: 'Very fast reads, shaped for each screen', gu: 'દરેક screen માટે ઘડેલા ખૂબ ઝડપી reads' }, { en: 'Two models to build and keep in sync', gu: 'બે models બનાવવા અને sync રાખવા' }],
        [{ en: 'Scale reads and writes separately', gu: 'Reads અને writes અલગથી scale કરો' }, { en: 'Reads may be a little old (eventual consistency)', gu: 'Reads થોડા જૂના હોઈ શકે (eventual consistency)' }],
        [{ en: 'Simple, focused write rules', gu: 'સાદા, કેન્દ્રિત write નિયમો' }, { en: 'More moving parts: events, projectors, rebuilds', gu: 'વધુ ભાગો: events, projectors, rebuilds' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Reads and writes have very different shapes or load, such as a busy product catalog.', gu: 'Reads અને writes નું સ્વરૂપ કે load ખૂબ અલગ હોય, જેમ કે વ્યસ્ત product catalog.' },
        { en: 'Complex business rules on writes, with many different screens on reads.', gu: 'Writes પર જટિલ business નિયમો, અને reads પર ઘણી અલગ screens.' },
        { en: '**Not** for simple CRUD screens. A normal service with EF Core is enough there.', gu: 'સાદી CRUD screens માટે **નહીં**. ત્યાં EF Core વાળી સામાન્ય service પૂરતી છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Separate write and read models', gu: 'ઉદાહરણ 1: અલગ write અને read models' } },
    {
      type: 'p',
      text: {
        en: 'The write model checks rules and rejects a bad price. The read model keeps flat rows with a formatted price and a change counter, so the query has nothing to calculate.',
        gu: 'Write model નિયમો તપાસે છે અને ખોટી price નકારે છે. Read model formatted price અને change counter વાળી flat rows રાખે છે, તેથી query એ કંઈ ગણવાનું રહેતું નથી.',
      },
    },
    {
      type: 'code',
      code: `var readModel = new ProductListView();
var writeModel = new ProductCommands(readModel);

writeModel.Handle(new AddProduct(1, "Pen", 10m));
writeModel.Handle(new AddProduct(2, "Book", 250m));
writeModel.Handle(new ChangePrice(1, 12m));
writeModel.Handle(new ChangePrice(2, -5m));

Console.WriteLine("Query: product list");

foreach (var row in readModel.GetAll())
{
    Console.WriteLine($"  {row}");
}

record AddProduct(int Id, string Name, decimal Price);
record ChangePrice(int Id, decimal NewPrice);
record ProductRow(int Id, string Name, string Price, int PriceChanges);

class ProductCommands(ProductListView view)
{
    private readonly Dictionary<int, (string Name, decimal Price)> products = [];

    public void Handle(AddProduct command)
    {
        products[command.Id] = (command.Name, command.Price);
        view.OnProductAdded(command.Id, command.Name, command.Price);
        Console.WriteLine($"Command ok: add {command.Name}");
    }

    public void Handle(ChangePrice command)
    {
        if (command.NewPrice <= 0)
        {
            Console.WriteLine($"Command rejected: price {command.NewPrice} is not valid");
            return;
        }

        var product = products[command.Id];
        products[command.Id] = (product.Name, command.NewPrice);
        view.OnPriceChanged(command.Id, command.NewPrice);
        Console.WriteLine($"Command ok: {product.Name} price -> {command.NewPrice}");
    }
}

class ProductListView
{
    private readonly Dictionary<int, ProductRow> rows = [];

    public void OnProductAdded(int id, string name, decimal price)
    {
        rows[id] = new ProductRow(id, name, "Rs " + price, 0);
    }

    public void OnPriceChanged(int id, decimal price)
    {
        var row = rows[id];
        rows[id] = row with { Price = "Rs " + price, PriceChanges = row.PriceChanges + 1 };
    }

    public IEnumerable<ProductRow> GetAll()
    {
        return rows.Values;
    }
}`,
      output: `Command ok: add Pen
Command ok: add Book
Command ok: Pen price -> 12
Command rejected: price -5 is not valid
Query: product list
  ProductRow { Id = 1, Name = Pen, Price = Rs 12, PriceChanges = 1 }
  ProductRow { Id = 2, Name = Book, Price = Rs 250, PriceChanges = 0 }`,
    },
    { type: 'h', text: { en: 'Example 2: Eventual consistency', gu: 'ઉદાહરણ 2: Eventual consistency' } },
    {
      type: 'p',
      text: {
        en: 'When the read store is updated through a queue, a read made right after a write can still show the old value for a short time.',
        gu: 'Read store queue દ્વારા update થાય ત્યારે, write પછી તરત કરેલો read થોડા સમય માટે જૂની value બતાવી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `var writeDb = new Dictionary<int, decimal> { [1] = 10m };
var readDb = new Dictionary<int, decimal> { [1] = 10m };
var pending = new Queue<(int Id, decimal Price)>();

writeDb[1] = 12m;
pending.Enqueue((1, 12m));
Console.WriteLine($"Write side saved price {writeDb[1]}");

Console.WriteLine($"Read right away: {readDb[1]}  (old value, update still in the queue)");

while (pending.Count > 0)
{
    var update = pending.Dequeue();
    readDb[update.Id] = update.Price;
}

Console.WriteLine($"Read after the projector runs: {readDb[1]}");`,
      output: `Write side saved price 12
Read right away: 10  (old value, update still in the queue)
Read after the projector runs: 12`,
    },
    {
      type: 'p',
      text: {
        en: 'Handle this in the UI: after a save, show the value the user just entered, or say "updating...", instead of reading it back at once.',
        gu: 'આ UI માં સંભાળો: save પછી તરત પાછું વાંચવાને બદલે user એ હમણાં નાખેલી value બતાવો, અથવા "updating..." લખો.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Interview tip: CQRS does not require two databases or event sourcing. The simplest form is just separate command and query classes over one database. Grow to separate stores only when reads really need it.',
        gu: 'Interview tip: CQRS માટે બે databases કે event sourcing જરૂરી નથી. સૌથી સાદું સ્વરૂપ એક જ database પર અલગ command અને query classes છે. Reads ને ખરેખર જરૂર પડે ત્યારે જ અલગ stores પર જાઓ.',
      },
    },
  ],
  questions: [],
};

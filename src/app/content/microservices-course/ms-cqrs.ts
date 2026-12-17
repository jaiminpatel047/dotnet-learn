import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-cqrs',
  title: { en: 'CQRS', gu: 'CQRS (read અને write અલગ)' },
  summary: { en: 'Use one model to change data and a different model to read it.', gu: 'Data બદલવા માટે એક model અને વાંચવા માટે બીજું model વાપરો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**CQRS** means Command Query Responsibility Segregation. A **command** changes data, for example "place an order". A **query** only reads data, for example "show my orders". CQRS keeps the code for these two separate.',
        gu: '**CQRS** એટલે Command Query Responsibility Segregation. **Command** data બદલે છે, જેમ કે "order મૂકો". **Query** ફક્ત data વાંચે છે, જેમ કે "મારા orders બતાવો". CQRS આ બંનેનો code અલગ રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Writing and reading have different needs. Writing needs rules and validation. Reading needs speed and a shape that matches the screen. When one class tries to do both, it becomes large and both jobs suffer.',
        gu: 'લખવું અને વાંચવું, બંનેની જરૂરિયાત અલગ છે. લખતી વખતે rules અને validation જોઈએ. વાંચતી વખતે speed અને screen ને અનુરૂપ આકાર જોઈએ. એક જ class બંને કરવા જાય તો તે મોટો થઈ જાય છે અને બંને કામ બગડે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a restaurant you give your order to the waiter, and the kitchen changes things. The menu board on the wall is only for reading. Nobody cooks on the menu board, and nobody reads the kitchen notes to choose a dish.',
        gu: 'Restaurant માં તમે waiter ને order આપો છો અને kitchen કામ કરીને ફેરફાર કરે છે. દીવાલ પરનું menu board ફક્ત વાંચવા માટે છે. Menu board પર કોઈ રસોઈ નથી કરતું, અને વાનગી પસંદ કરવા કોઈ kitchen ની નોંધ નથી વાંચતું.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Command side', gu: 'Command બાજુ' },
        { en: 'Query side', gu: 'Query બાજુ' },
      ],
      rows: [
        [{ en: 'Job', gu: 'કામ' }, { en: 'Change data', gu: 'Data બદલવો' }, { en: 'Return data', gu: 'Data પાછો આપવો' }],
        [{ en: 'Model', gu: 'Model' }, { en: 'Entities with business rules', gu: 'Business rules વાળી entities' }, { en: 'Flat DTOs for screens', gu: 'Screen માટે સાદા DTOs' }],
        [{ en: 'Name style', gu: 'નામ' }, { en: 'PlaceOrder, CancelOrder', gu: 'PlaceOrder, CancelOrder' }, { en: 'GetOrderSummary', gu: 'GetOrderSummary' }],
        [{ en: 'Return value', gu: 'પાછું શું મળે' }, { en: 'Success or failure, maybe a new id', gu: 'સફળ કે નિષ્ફળ, ક્યારેક નવું id' }, { en: 'The data asked for', gu: 'માંગેલો data' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'CQRS has levels. You can separate only the **classes** and keep one database. Or you can also use a **separate read database** that is updated after each write. The second level is faster for reads but harder to run.',
        gu: 'CQRS ના સ્તર હોય છે. ફક્ત **classes** અલગ કરીને એક જ database રાખી શકાય. અથવા **અલગ read database** પણ રાખી શકાય, જે દરેક write પછી update થાય. બીજું સ્તર વાંચવામાં ઝડપી છે, પણ ચલાવવું અઘરું છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Reads are much more frequent than writes and need their own scaling.', gu: 'Reads, writes કરતાં ઘણા વધારે હોય અને તેને અલગથી scale કરવું પડે.' },
        { en: 'Screens need data joined from many tables, while writes follow strict rules.', gu: 'Screen ને ઘણા tables જોડેલો data જોઈએ, જ્યારે write માં કડક rules હોય.' },
        { en: 'Do **not** use it for a simple create, read, update and delete service. It only adds files.', gu: 'સાદી create, read, update, delete service માટે **ન** વાપરો. તેમાં ફક્ત files વધે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking CQRS needs two databases, a message broker or a library. None of them is required.', gu: 'CQRS માટે બે database, message broker કે library જોઈએ જ એવું માનવું. આમાંથી કંઈ ફરજિયાત નથી.' },
        { en: 'Forgetting that a separate read database is **eventually consistent**: it is correct a little later, not instantly.', gu: 'ભૂલી જવું કે અલગ read database **eventually consistent** હોય છે: તે તરત નહીં, થોડી વાર પછી સાચું થાય છે.' },
        { en: 'Putting business rules inside query handlers.', gu: 'Query handler ની અંદર business rules લખવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Name the commands and queries', gu: 'ઉદાહરણ 1: Commands અને queries ને નામ આપો' } },
    {
      type: 'p',
      text: {
        en: 'A C# `record` is a good fit for a message. The type name tells clearly whether it changes data.',
        gu: 'Message માટે C# `record` સારો વિકલ્પ છે. Type ના નામ પરથી જ ખબર પડે કે તે data બદલે છે કે નહીં.',
      },
    },
    {
      type: 'code',
      code: `var command = new PlaceOrder("Asha", 3);
var query = new GetOrder(101);

Console.WriteLine(command);
Console.WriteLine(query);

record PlaceOrder(string Customer, int Quantity);
record GetOrder(int OrderId);`,
      output: `PlaceOrder { Customer = Asha, Quantity = 3 }
GetOrder { OrderId = 101 }`,
    },
    { type: 'h', text: { en: 'Example 2: Separate handlers and models', gu: 'ઉદાહરણ 2: અલગ handlers અને models' } },
    {
      type: 'p',
      text: {
        en: 'The command handler checks a rule and saves. The query handler only shapes data for the screen.',
        gu: 'Command handler rule ચકાસે છે અને save કરે છે. Query handler ફક્ત screen માટે data ને આકાર આપે છે.',
      },
    },
    {
      type: 'code',
      code: `var store = new Dictionary<int, Order>();
var writer = new PlaceOrderHandler(store);
var reader = new GetOrderHandler(store);

int id = writer.Handle(new PlaceOrder("Asha", 3, 250));
Console.WriteLine(reader.Handle(new GetOrder(id)));

try
{
    writer.Handle(new PlaceOrder("Ravi", 0, 250));
}
catch (ArgumentException error)
{
    Console.WriteLine(error.Message);
}

record PlaceOrder(string Customer, int Quantity, int Price);
record GetOrder(int OrderId);
record Order(int Id, string Customer, int Quantity, int Price);
record OrderView(int Id, string Title, int Total);

class PlaceOrderHandler(Dictionary<int, Order> store)
{
    public int Handle(PlaceOrder command)
    {
        if (command.Quantity <= 0)
        {
            throw new ArgumentException("Quantity must be more than 0");
        }

        int id = store.Count + 1;
        store[id] = new Order(id, command.Customer, command.Quantity, command.Price);
        return id;
    }
}

class GetOrderHandler(Dictionary<int, Order> store)
{
    public OrderView Handle(GetOrder query)
    {
        var order = store[query.OrderId];
        return new OrderView(order.Id, "Order of " + order.Customer, order.Quantity * order.Price);
    }
}`,
      output: `OrderView { Id = 1, Title = Order of Asha, Total = 750 }
Quantity must be more than 0`,
    },
    { type: 'h', text: { en: 'Example 3: CQRS in a Minimal API', gu: 'ઉદાહરણ 3: Minimal API માં CQRS' } },
    {
      type: 'p',
      text: {
        en: 'In a web service, commands usually arrive as `POST`, `PUT` or `DELETE`, and queries as `GET`. This is the whole `Program.cs`.',
        gu: 'Web service માં commands સામાન્ય રીતે `POST`, `PUT` કે `DELETE` થી આવે છે અને queries `GET` થી. આ આખું `Program.cs` છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<OrderStore>();
var app = builder.Build();

app.MapPost("/orders", (PlaceOrder command, OrderStore store) =>
{
    if (command.Quantity <= 0)
    {
        return Results.BadRequest("Quantity must be more than 0");
    }

    var order = store.Add(command);
    return Results.Created("/orders/" + order.Id, new { order.Id });
});

app.MapGet("/orders/{id:int}", (int id, OrderStore store) =>
{
    var order = store.Find(id);
    return order is null
        ? Results.NotFound()
        : Results.Ok(new OrderView(order.Id, order.Customer, order.Quantity));
});

app.Run();

record PlaceOrder(string Customer, int Quantity);
record Order(int Id, string Customer, int Quantity);
record OrderView(int Id, string Customer, int Quantity);

class OrderStore
{
    private readonly List<Order> orders = new();

    public Order Add(PlaceOrder command)
    {
        lock (orders)
        {
            var order = new Order(orders.Count + 1, command.Customer, command.Quantity);
            orders.Add(order);
            return order;
        }
    }

    public Order? Find(int id)
    {
        lock (orders)
        {
            return orders.FirstOrDefault(o => o.Id == id);
        }
    }
}`,
    },
    { type: 'h', text: { en: 'Example 4: A separate read model', gu: 'ઉદાહરણ 4: અલગ read model' } },
    {
      type: 'p',
      text: {
        en: 'The write side records an event in a queue. A **projection** reads the queue later and updates a ready-made summary. Watch the first read: it is still old.',
        gu: 'Write બાજુ queue માં event નોંધે છે. **Projection** પછીથી queue વાંચીને તૈયાર summary update કરે છે. પહેલું read ધ્યાનથી જુઓ: તે હજી જૂનું છે.',
      },
    },
    {
      type: 'code',
      code: `var queue = new Queue<OrderPlaced>();
var totals = new Dictionary<string, int>();

queue.Enqueue(new OrderPlaced("Asha", 500));
queue.Enqueue(new OrderPlaced("Asha", 200));

Console.WriteLine("Before projection: " + totals.GetValueOrDefault("Asha"));

while (queue.Count > 0)
{
    var placed = queue.Dequeue();
    totals[placed.Customer] = totals.GetValueOrDefault(placed.Customer) + placed.Amount;
}

Console.WriteLine("After projection: " + totals.GetValueOrDefault("Asha"));

record OrderPlaced(string Customer, int Amount);`,
      output: `Before projection: 0
After projection: 700`,
    },
    {
      type: 'p',
      text: {
        en: 'The gap between the two lines is **eventual consistency**. In a real system it is often milliseconds, but your screen must be able to cope with it.',
        gu: 'આ બે lines વચ્ચેનો ગાળો **eventual consistency** છે. સાચી system માં તે ઘણી વાર milliseconds જેટલો હોય છે, પણ તમારી screen એ સંભાળી શકે તેવી હોવી જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Two DbContexts with EF Core', gu: 'ઉદાહરણ 5: EF Core માં બે DbContext' } },
    {
      type: 'p',
      text: {
        en: 'A common real setup: one context for writing, and one read-only context that can point to a database replica. The query selects only the columns it needs.',
        gu: 'એક સામાન્ય વાસ્તવિક ગોઠવણ: લખવા માટે એક context, અને વાંચવા માટે બીજું read-only context જે database ની replica તરફ હોઈ શકે. Query ફક્ત જરૂરી columns જ લે છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.EntityFrameworkCore;

public class Order
{
    public int Id { get; set; }
    public string Customer { get; set; } = "";
    public decimal Total { get; set; }
    public string Status { get; set; } = "New";
}

public record OrderRow(int Id, decimal Total, string Status);

public class WriteDbContext(DbContextOptions<WriteDbContext> options) : DbContext(options)
{
    public DbSet<Order> Orders => Set<Order>();
}

public class ReadDbContext(DbContextOptions<ReadDbContext> options) : DbContext(options)
{
    public IQueryable<Order> Orders => Set<Order>().AsNoTracking();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Order>().ToTable("Orders");
    }
}

public class GetMyOrdersHandler(ReadDbContext db)
{
    public Task<List<OrderRow>> Handle(string customer, CancellationToken token)
    {
        return db.Orders
            .Where(o => o.Customer == customer)
            .OrderByDescending(o => o.Id)
            .Select(o => new OrderRow(o.Id, o.Total, o.Status))
            .Take(20)
            .ToListAsync(token);
    }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'Start with separate classes and one database. Add a separate read database only when measurements show that you need it.',
        gu: 'શરૂઆત અલગ classes અને એક database થી કરો. માપણી બતાવે કે જરૂર છે ત્યારે જ અલગ read database ઉમેરો.',
      },
    },
  ],
  questions: [],
};

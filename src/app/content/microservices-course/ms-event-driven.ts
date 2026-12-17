import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-event-driven',
  title: { en: 'Event-Driven Architecture', gu: 'Event-Driven Architecture' },
  summary: { en: 'Build services that react to events, and handle duplicates and lost messages safely.', gu: 'Events પર પ્રતિક્રિયા આપતી services બનાવો, અને duplicate તથા ખોવાતા messages સુરક્ષિત રીતે સંભાળો.' },
  difficulty: 'Hard',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'An **event** is a fact that already happened, such as `OrderPlaced`. In **event-driven architecture** a service publishes events, and any interested service reacts. The publisher does not call them.', gu: '**Event** એટલે બની ચૂકેલી હકીકત, જેમ કે `OrderPlaced`. **Event-driven architecture** માં service events publish કરે છે અને રસ ધરાવતી કોઈ પણ service પ્રતિક્રિયા આપે છે. Publisher તેમને call કરતો નથી.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'Without events, the order service must call email, stock and reports one by one, and change its code for each new need. With events, a new service just subscribes.', gu: 'Events વગર order service એ email, stock અને reports ને એક પછી એક call કરવા પડે, અને દરેક નવી જરૂરિયાત માટે કોડ બદલવો પડે. Events હોય તો નવી service ફક્ત subscribe કરે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'A school bell rings. The teacher, the canteen and the bus driver each know what to do. The bell does not know who is listening.', gu: 'School નો bell વાગે છે. શિક્ષક, canteen અને bus driver દરેક જાણે છે કે શું કરવું. Bell ને ખબર નથી કે કોણ સાંભળે છે.' } },
    { type: 'h', text: { en: 'Command and event', gu: 'Command અને event' } },
    {
      type: 'table',
      head: [{ en: 'Point', gu: 'મુદ્દો' }, { en: 'Command', gu: 'Command' }, { en: 'Event', gu: 'Event' }],
      rows: [
        [{ en: 'Meaning', gu: 'અર્થ' }, { en: 'Please do this', gu: 'આ કરો' }, { en: 'This happened', gu: 'આ બની ગયું' }],
        [{ en: 'Name', gu: 'નામ' }, { en: 'PlaceOrder', gu: 'PlaceOrder' }, { en: 'OrderPlaced', gu: 'OrderPlaced' }],
        [{ en: 'Receivers', gu: 'Receivers' }, { en: 'Exactly one owner', gu: 'એક જ માલિક' }, { en: 'Zero or many', gu: 'શૂન્ય કે ઘણા' }],
        [{ en: 'Can be refused', gu: 'ના પાડી શકાય' }, { en: 'Yes', gu: 'હા' }, { en: 'No, it is history', gu: 'ના, તે ઇતિહાસ છે' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    { type: 'p', text: { en: 'Use events when several services care about the same change and a short delay is fine. The data becomes **eventually consistent**: all services agree after a little while, not instantly.', gu: 'ઘણી services ને એક જ ફેરફારમાં રસ હોય અને થોડો વિલંબ ચાલે ત્યારે events વાપરો. Data **eventually consistent** બને છે: બધી services તરત નહીં, થોડી વાર પછી સહમત થાય છે.' } },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    { type: 'list', items: [
      { en: 'Saving to the database and publishing separately. One can fail while the other succeeds.', gu: 'Database માં save અને publish અલગ અલગ કરવું. એક સફળ થાય અને બીજું fail થઈ શકે.' },
      { en: 'Consumers that break when the same event arrives twice.', gu: 'એક event બે વાર આવે ત્યારે બગડતા consumers.' },
      { en: 'Removing or renaming fields of an event that others already read.', gu: 'બીજા વાંચતા હોય તેવા event ના fields કાઢવા કે નામ બદલવા.' },
      { en: 'Putting passwords or other secrets inside events.', gu: 'Events ની અંદર passwords કે બીજી ગુપ્ત માહિતી મૂકવી.' },
    ] },
    { type: 'h', text: { en: 'Example 1: A well-shaped event', gu: 'ઉદાહરણ 1: સારી રચનાવાળો event' } },
    { type: 'p', text: { en: 'An event has an id, a time and the facts others need. A `record` fits well because it cannot be changed by mistake.', gu: 'Event માં id, સમય અને બીજાને જોઈતી હકીકત હોય છે. `record` સારું બંધ બેસે છે કારણ કે તે ભૂલથી બદલાતો નથી.' } },
    { type: 'code', code: `using System.Text.Json;

var placed = new OrderPlaced("evt-001", "order-42", 500, "2026-01-15T10:30:00Z");

Console.WriteLine(JsonSerializer.Serialize(placed));

record OrderPlaced(string EventId, string OrderId, int Total, string OccurredAt);`, output: `{"EventId":"evt-001","OrderId":"order-42","Total":500,"OccurredAt":"2026-01-15T10:30:00Z"}` },
    { type: 'h', text: { en: 'Example 2: Publish and subscribe', gu: 'ઉદાહરણ 2: Publish અને subscribe' } },
    { type: 'p', text: { en: 'A tiny in-memory bus shows that the publisher does not know the subscribers.', gu: 'Memory માં ચાલતો નાનો bus બતાવે છે કે publisher subscribers ને ઓળખતો નથી.' } },
    { type: 'code', code: `var bus = new EventBus();

bus.Subscribe(id => Console.WriteLine($"Email: thank you for {id}"));
bus.Subscribe(id => Console.WriteLine($"Stock: reserve items of {id}"));

bus.Publish("order-42");

class EventBus
{
    private readonly List<Action<string>> handlers = new();

    public void Subscribe(Action<string> handler) => handlers.Add(handler);

    public void Publish(string orderId)
    {
        foreach (var handler in handlers)
        {
            handler(orderId);
        }
    }
}`, output: `Email: thank you for order-42
Stock: reserve items of order-42` },
    { type: 'h', text: { en: 'Example 3: An idempotent consumer', gu: 'ઉદાહરણ 3: Idempotent consumer' } },
    { type: 'p', text: { en: '**Idempotent** means doing it twice has the same effect as once. We remember the event ids already handled. In a real service this list lives in the database, saved in the same transaction as the change.', gu: '**Idempotent** એટલે બે વાર કરો તો પણ અસર એક વાર જેટલી. સંભાળેલા event ids યાદ રાખીએ છીએ. સાચી service માં આ યાદી database માં રહે છે અને ફેરફાર સાથે એક જ transaction માં save થાય છે.' } },
    { type: 'code', code: `var handled = new HashSet<string>();
var points = 0;

foreach (var eventId in new[] { "evt-001", "evt-002", "evt-001" })
{
    if (!handled.Add(eventId))
    {
        Console.WriteLine($"{eventId} skipped");
        continue;
    }

    points += 10;
    Console.WriteLine($"{eventId} handled, points = {points}");
}`, output: `evt-001 handled, points = 10
evt-002 handled, points = 20
evt-001 skipped` },
    { type: 'h', text: { en: 'Example 4: The outbox pattern', gu: 'ઉદાહરણ 4: Outbox pattern' } },
    { type: 'p', text: { en: 'Save the order and the event in **one** database transaction. `SaveChangesAsync` writes both or neither. This uses EF Core.', gu: 'Order અને event ને **એક જ** database transaction માં save કરો. `SaveChangesAsync` બંને લખે છે અથવા એક પણ નહીં. અહીં EF Core વપરાય છે.' } },
    { type: 'code', code: `using System.Text.Json;
using Microsoft.EntityFrameworkCore;

public class Order
{
    public Guid Id { get; set; }
    public int Total { get; set; }
}

public class OutboxMessage
{
    public Guid Id { get; set; }
    public string Type { get; set; } = "";
    public string Payload { get; set; } = "";
    public DateTime? SentAt { get; set; }
}

public class ShopDb(DbContextOptions<ShopDb> options) : DbContext(options)
{
    public DbSet<Order> Orders => Set<Order>();
    public DbSet<OutboxMessage> Outbox => Set<OutboxMessage>();
}

public class OrderService(ShopDb db)
{
    public async Task PlaceAsync(int total)
    {
        var order = new Order { Id = Guid.NewGuid(), Total = total };

        db.Orders.Add(order);
        db.Outbox.Add(new OutboxMessage
        {
            Id = Guid.NewGuid(),
            Type = "OrderPlaced",
            Payload = JsonSerializer.Serialize(order)
        });

        await db.SaveChangesAsync();
    }
}` },
    { type: 'h', text: { en: 'Example 5: Sending the outbox', gu: 'ઉદાહરણ 5: Outbox મોકલવો' } },
    { type: 'p', text: { en: 'A background worker reads unsent rows, publishes them to Kafka and marks them sent. It uses `ShopDb` and `OutboxMessage` from Example 4. A crash before marking sends the message again, so consumers stay idempotent.', gu: 'Background worker ન મોકલાયેલી rows વાંચે છે, Kafka પર publish કરે છે અને sent તરીકે નોંધે છે. તે Example 4 ના `ShopDb` અને `OutboxMessage` વાપરે છે. નોંધ પહેલાં crash થાય તો message ફરી જાય છે, એટલે consumers idempotent રાખવા.' } },
    { type: 'code', code: `using Confluent.Kafka;
using Microsoft.EntityFrameworkCore;

public class OutboxPublisher(
    IServiceScopeFactory scopes,
    IProducer<string, string> producer) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        while (!stoppingToken.IsCancellationRequested)
        {
            using var scope = scopes.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<ShopDb>();

            var pending = await db.Outbox
                .Where(message => message.SentAt == null)
                .Take(50)
                .ToListAsync(stoppingToken);

            foreach (var message in pending)
            {
                await producer.ProduceAsync("orders",
                    new Message<string, string>
                    {
                        Key = message.Id.ToString(),
                        Value = message.Payload
                    },
                    stoppingToken);

                message.SentAt = DateTime.UtcNow;
                await db.SaveChangesAsync(stoppingToken);
            }

            await Task.Delay(TimeSpan.FromSeconds(2), stoppingToken);
        }
    }
}` },
    { type: 'p', text: { en: 'This simple version assumes one publisher instance and does not promise ordering. With several instances you must lock or claim rows.', gu: 'આ સાદું version એક જ publisher instance ધારે છે અને ક્રમની ખાતરી આપતું નથી. ઘણા instances હોય તો rows lock કે claim કરવી પડે.' } },
    { type: 'tip', text: { en: 'Name events in the past tense and treat their shape as a public contract: add fields, do not break old ones.', gu: 'Events નાં નામ ભૂતકાળમાં રાખો અને તેની રચનાને public contract ગણો: fields ઉમેરો, જૂના તોડો નહીં.' } },
  ],
  questions: [],
};

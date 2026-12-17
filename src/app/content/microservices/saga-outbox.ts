import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'saga-outbox',
  title: { en: 'Saga, Outbox and Inbox', gu: 'Saga, Outbox અને Inbox' },
  summary: {
    en: 'Keep data correct across many services when one database transaction cannot cover them all.',
    gu: 'જ્યારે એક database transaction બધી services ને આવરી ન શકે ત્યારે data સાચો રાખો.',
  },
  difficulty: 'Hard',
  minutes: 34,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Inside one database a transaction gives all or nothing. An order that touches the order, payment and stock services has **three databases**, so there is no single transaction. We use three patterns instead: **saga** for the business steps, **outbox** to send messages reliably and **inbox** to receive them only once in effect.',
        gu: 'એક database ની અંદર transaction "બધું અથવા કંઈ નહીં" આપે છે. Order, payment અને stock services ને અડતા order માં **ત્રણ databases** છે, એટલે એક જ transaction નથી. તેને બદલે ત્રણ patterns વાપરીએ: business નાં પગલાં માટે **saga**, message ભરોસાપૂર્વક મોકલવા **outbox**, અને તેની અસર એક જ વાર થાય તે માટે **inbox**.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The bugs here are silent: money taken but no order, or an order saved but the warehouse never told. They appear only when something crashes at exactly the wrong moment, so testing rarely finds them. They must be designed away.',
        gu: 'અહીંના bugs ચૂપચાપ હોય છે: પૈસા કપાયા પણ order નહીં, કે order સચવાયો પણ warehouse ને ખબર જ ન પડી. તે ફક્ત બરાબર ખોટી ક્ષણે કંઈ crash થાય ત્યારે દેખાય છે, એટલે testing માં ભાગ્યે જ પકડાય. તેમને design થી જ રોકવા પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Booking a trip means a train, a hotel and a taxi from three companies. If the hotel is full, you cannot "rollback" the train; you **cancel** it, and perhaps pay a fee. That is a saga. Writing a letter and keeping it in your **out tray** until the postman really takes it is an outbox.',
        gu: 'પ્રવાસ booking માં train, hotel અને taxi ત્રણ જુદી company ની હોય છે. Hotel ભરેલી હોય તો train ને "rollback" ન કરી શકો; તેને **cancel** કરવી પડે, અને કદાચ fee ભરવી પડે. આ saga છે. પત્ર લખીને ટપાલી ખરેખર લઈ જાય ત્યાં સુધી **out tray** માં રાખવો એ outbox છે.',
      },
    },
    { type: 'h', text: { en: 'Why not one distributed transaction?', gu: 'એક distributed transaction કેમ નહીં?' } },
    {
      type: 'p',
      text: {
        en: '**Two-phase commit** asks everyone "can you commit?" and then says "commit". While waiting, all of them hold locks, and one slow member blocks the rest. Brokers such as Kafka and RabbitMQ do not take part in it, and many cloud databases do not either. So microservices usually accept **eventual consistency**: for a short time the services disagree, and then they become correct.',
        gu: '**Two-phase commit** બધાને પૂછે "commit કરી શકશો?" અને પછી કહે "commit કરો". રાહ દરમિયાન બધા locks પકડી રાખે છે, અને એક ધીમો સભ્ય બાકીનાને રોકે છે. Kafka અને RabbitMQ જેવા brokers તેમાં ભાગ લેતા નથી, અને ઘણા cloud databases પણ નહીં. એટલે microservices સામાન્ય રીતે **eventual consistency** સ્વીકારે છે: થોડી વાર services વચ્ચે ફરક રહે, પછી બધું સાચું થાય.',
      },
    },
    { type: 'h', text: { en: 'Saga: two styles', gu: 'Saga: બે રીત' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Orchestration', gu: 'Orchestration' },
        { en: 'Choreography', gu: 'Choreography' },
      ],
      rows: [
        [
          { en: 'Who decides the next step', gu: 'આગળનું પગલું કોણ નક્કી કરે' },
          { en: 'One coordinator sends commands', gu: 'એક coordinator commands મોકલે' },
          { en: 'Each service reacts to events', gu: 'દરેક service events પર પ્રતિક્રિયા આપે' },
        ],
        [
          { en: 'Seeing the whole flow', gu: 'આખો પ્રવાહ જોવો' },
          { en: 'Easy, it is in one place', gu: 'સહેલું, એક જ જગ્યાએ છે' },
          { en: 'Hard, it is spread out', gu: 'અઘરું, વિખેરાયેલો છે' },
        ],
        [
          { en: 'Good for', gu: 'શેના માટે સારું' },
          { en: 'Many steps with rules', gu: 'નિયમોવાળાં ઘણાં પગલાં' },
          { en: 'Two or three simple steps', gu: 'બે ત્રણ સાદાં પગલાં' },
        ],
      ],
    },
    {
      type: 'list',
      items: [
        { en: 'Each step is a **local transaction** in one service.', gu: 'દરેક પગલું એક service નું **local transaction** છે.' },
        { en: 'Each step that may need undoing has a **compensation**, such as "refund" for "charge".', gu: 'પાછું ખેંચવું પડે તેવા દરેક પગલાનું **compensation** હોય, જેમ કે "charge" માટે "refund".' },
        { en: 'On failure, run the compensations of the finished steps in **reverse order**.', gu: 'Failure થાય તો પૂરાં થયેલાં પગલાંનાં compensations **ઊલટા ક્રમમાં** ચલાવો.' },
        { en: 'Compensations must be idempotent and must be retried until they succeed.', gu: 'Compensations idempotent હોવાં જોઈએ અને સફળ થાય ત્યાં સુધી retry થવાં જોઈએ.' },
        { en: 'Some steps cannot be undone, such as sending an email. Put them **last**.', gu: 'કેટલાંક પગલાં પાછાં ખેંચી શકાતાં નથી, જેમ કે email મોકલવો. તેમને **છેલ્લે** રાખો.' },
        { en: 'Save the saga state in a database, so that it continues after a restart.', gu: 'Saga ની અવસ્થા database માં સાચવો, જેથી restart પછી પણ આગળ ચાલે.' },
      ],
    },
    { type: 'h', text: { en: 'The dual write problem and the outbox', gu: 'Dual write ની સમસ્યા અને outbox' } },
    {
      type: 'p',
      text: {
        en: 'A service often has to save to its database **and** publish a message. If it saves and then crashes, the message is lost. If it publishes first and the save fails, others hear about something that never happened. The **outbox** writes the message into a table in the **same transaction** as the data. A separate relay reads that table, publishes and marks the row as sent.',
        gu: 'Service ને ઘણી વાર database માં સાચવવું **અને** message publish કરવો પડે છે. સાચવીને crash થાય તો message ખોવાય. પહેલાં publish કરે અને save fail થાય, તો ન બનેલી ઘટના બીજાને સંભળાય. **Outbox** message ને data સાથેના **એક જ transaction** માં table માં લખે છે. અલગ relay તે table વાંચે, publish કરે અને row ને sent તરીકે નોંધે.',
      },
    },
    { type: 'h', text: { en: 'The inbox', gu: 'Inbox' } },
    {
      type: 'p',
      text: {
        en: 'The relay may crash after publishing but before marking the row, so it publishes again. The outbox therefore gives **at least once** delivery. The receiver keeps an **inbox** table of message ids and writes the id in the same transaction as its own change.',
        gu: 'Relay publish કર્યા પછી પણ row નોંધતાં પહેલાં crash થઈ શકે, એટલે ફરી publish કરે. તેથી outbox **at least once** delivery આપે છે. Receiver message ids નું **inbox** table રાખે છે અને પોતાના ફેરફાર સાથેના એક જ transaction માં id લખે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Libraries can do this for you, for example Wolverine, NServiceBus or MassTransit. Check the licence before you choose: NServiceBus is commercial, and MassTransit moved to a commercial licence from version 9.',
        gu: 'Libraries આ કામ તમારા માટે કરી શકે, જેમ કે Wolverine, NServiceBus કે MassTransit. પસંદ કરતાં પહેલાં licence તપાસો: NServiceBus commercial છે, અને MassTransit version 9 થી commercial licence પર ગયું છે.',
      },
    },
    { type: 'h', text: { en: 'When to use them', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use the outbox whenever losing a message would matter. Use a saga when one business action spans several services. If the data is in one database, just use a normal transaction; it is simpler and stronger.',
        gu: 'Message ખોવાય તો ફરક પડતો હોય ત્યાં outbox વાપરો. એક business ક્રિયા ઘણી services માં ફેલાયેલી હોય ત્યારે saga વાપરો. Data એક જ database માં હોય તો સાદું transaction વાપરો; તે સહેલું અને વધુ મજબૂત છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Publishing inside a database transaction and believing the broker will roll back too.', gu: 'Database transaction ની અંદર publish કરીને માનવું કે broker પણ rollback કરશે.' },
        { en: 'Showing the user "Done" while the saga is still running. Show "Processing".', gu: 'Saga હજી ચાલતી હોય ત્યારે user ને "Done" બતાવવું. "Processing" બતાવો.' },
        { en: 'No plan for a saga that is stuck. Add a timeout and an alert.', gu: 'અટકેલી saga માટે કોઈ યોજના ન હોવી. Timeout અને alert ઉમેરો.' },
        { en: 'Never cleaning the outbox and inbox tables, so they grow for ever.', gu: 'Outbox અને inbox tables કદી સાફ ન કરવાં, એટલે તે અનંત વધે.' },
        { en: 'Checking the inbox first and inserting later without a unique key. Two copies can pass the check together.', gu: 'Unique key વગર પહેલાં inbox તપાસવું અને પછી insert કરવું. બે નકલો એકસાથે તપાસ પસાર કરી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: An orchestrated saga', gu: 'ઉદાહરણ 1: Orchestration વાળી saga' } },
    {
      type: 'p',
      text: {
        en: 'The coordinator runs the steps and remembers the finished ones in a stack. When delivery fails, it undoes them in reverse order.',
        gu: 'Coordinator પગલાં ચલાવે છે અને પૂરાં થયેલાંને stack માં યાદ રાખે છે. Delivery fail થાય ત્યારે તે ઊલટા ક્રમમાં પાછાં ખેંચે છે.',
      },
    },
    {
      type: 'code',
      code: `var steps = new[]
{
    new Step("reserve stock", () => true, "release stock"),
    new Step("charge card", () => true, "refund card"),
    new Step("book delivery", () => false, "cancel delivery")
};

var finished = new Stack<Step>();

foreach (var step in steps)
{
    if (step.Run())
    {
        Console.WriteLine($"ok: {step.Name}");
        finished.Push(step);
        continue;
    }

    Console.WriteLine($"failed: {step.Name}");
    while (finished.TryPop(out var done))
    {
        Console.WriteLine($"compensate: {done.Undo}");
    }

    Console.WriteLine("order cancelled");
    return;
}

Console.WriteLine("order confirmed");

public record Step(string Name, Func<bool> Run, string Undo);`,
      output: `ok: reserve stock
ok: charge card
failed: book delivery
compensate: refund card
compensate: release stock
order cancelled`,
    },
    { type: 'h', text: { en: 'Example 2: A choreographed saga', gu: 'ઉદાહરણ 2: Choreography વાળી saga' } },
    {
      type: 'p',
      text: {
        en: 'There is no coordinator. Each service listens for an event and publishes the next one. A tiny in-memory queue stands in for the broker.',
        gu: 'અહીં કોઈ coordinator નથી. દરેક service event સાંભળે છે અને આગળનો publish કરે છે. નાની in-memory queue broker નું કામ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `var events = new Queue<string>();
var handlers = new Dictionary<string, List<Action>>();

On("OrderPlaced", () => Publish("payment: money taken", "PaymentTaken"));
On("PaymentTaken", () => Publish("stock: none left", "StockFailed"));
On("StockFailed", () => Publish("payment: money returned", "PaymentRefunded"));
On("PaymentRefunded", () => Console.WriteLine("order: marked as cancelled"));

Publish("order: saved as pending", "OrderPlaced");

while (events.TryDequeue(out var name))
{
    foreach (var handle in handlers.GetValueOrDefault(name, []))
    {
        handle();
    }
}

void On(string name, Action handle)
{
    if (!handlers.TryGetValue(name, out var list))
    {
        handlers[name] = list = [];
    }

    list.Add(handle);
}

void Publish(string work, string name)
{
    Console.WriteLine($"{work} -> {name}");
    events.Enqueue(name);
}`,
      output: `order: saved as pending -> OrderPlaced
payment: money taken -> PaymentTaken
stock: none left -> StockFailed
payment: money returned -> PaymentRefunded
order: marked as cancelled`,
    },
    { type: 'h', text: { en: 'Example 3: Write the order and the outbox together', gu: 'ઉદાહરણ 3: Order અને outbox સાથે લખો' } },
    {
      type: 'p',
      text: {
        en: 'Both inserts are in one transaction. The second attempt fails on purpose, and neither the order nor its message is saved.',
        gu: 'બંને insert એક જ transaction માં છે. બીજો પ્રયત્ન જાણી જોઈને fail થાય છે, અને ન order સચવાય છે, ન તેનો message.',
      },
    },
    {
      type: 'code',
      code: `CREATE TABLE Orders
(
    Id int NOT NULL PRIMARY KEY,
    Amount decimal(10, 2) NOT NULL CHECK (Amount > 0)
);

CREATE TABLE Outbox
(
    Id bigint IDENTITY PRIMARY KEY,
    Type nvarchar(100) NOT NULL,
    Payload nvarchar(max) NOT NULL,
    SentAt datetime2 NULL
);
GO

SET XACT_ABORT ON;

BEGIN TRANSACTION;
    INSERT INTO Orders (Id, Amount) VALUES (1, 500);
    INSERT INTO Outbox (Type, Payload) VALUES (N'OrderPlaced', N'{"orderId":1}');
COMMIT;

BEGIN TRY
    BEGIN TRANSACTION;
        INSERT INTO Outbox (Type, Payload) VALUES (N'OrderPlaced', N'{"orderId":2}');
        INSERT INTO Orders (Id, Amount) VALUES (2, -5); -- breaks the CHECK rule
    COMMIT;
END TRY
BEGIN CATCH
    IF @@TRANCOUNT > 0 ROLLBACK;
    PRINT 'second order rolled back';
END CATCH;

SELECT (SELECT COUNT(*) FROM Orders) AS Orders,
       (SELECT COUNT(*) FROM Outbox) AS Messages;`,
      output: `second order rolled back

Orders  Messages
1       1`,
    },
    { type: 'h', text: { en: 'Example 4: The outbox relay', gu: 'ઉદાહરણ 4: Outbox relay' } },
    {
      type: 'p',
      text: {
        en: 'A background service reads unsent rows in order, publishes them and then marks them. The store and publisher are interfaces; the fake ones here let the app run without a database or broker.',
        gu: 'Background service ન મોકલાયેલી rows ક્રમમાં વાંચે છે, publish કરે છે અને પછી નોંધે છે. Store અને publisher interfaces છે; અહીંનાં નકલી classes થી app database કે broker વગર ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<IOutboxStore, MemoryOutboxStore>();
builder.Services.AddSingleton<IPublisher, ConsolePublisher>();
builder.Services.AddHostedService<OutboxRelay>();
builder.Build().Run();

public record OutboxMessage(long Id, string Type, string Payload);

public interface IOutboxStore
{
    Task<IReadOnlyList<OutboxMessage>> GetUnsentAsync(int max, CancellationToken token);
    Task MarkSentAsync(long id, CancellationToken token);
}

public interface IPublisher
{
    Task PublishAsync(OutboxMessage message, CancellationToken token);
}

public class OutboxRelay(IOutboxStore store, IPublisher publisher, ILogger<OutboxRelay> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        using var timer = new PeriodicTimer(TimeSpan.FromSeconds(2));

        while (await timer.WaitForNextTickAsync(stoppingToken))
        {
            try
            {
                foreach (var message in await store.GetUnsentAsync(50, stoppingToken))
                {
                    await publisher.PublishAsync(message, stoppingToken);
                    // a crash exactly here means this message is sent again
                    await store.MarkSentAsync(message.Id, stoppingToken);
                }
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                logger.LogError(ex, "Outbox relay failed, will try again");
            }
        }
    }
}

public class MemoryOutboxStore : IOutboxStore
{
    private readonly List<OutboxMessage> unsent = [new(1, "OrderPlaced", """{"orderId":1}""")];

    public Task<IReadOnlyList<OutboxMessage>> GetUnsentAsync(int max, CancellationToken token)
    {
        return Task.FromResult<IReadOnlyList<OutboxMessage>>(unsent.Take(max).ToList());
    }

    public Task MarkSentAsync(long id, CancellationToken token)
    {
        unsent.RemoveAll(m => m.Id == id);
        return Task.CompletedTask;
    }
}

public class ConsolePublisher(ILogger<ConsolePublisher> logger) : IPublisher
{
    public Task PublishAsync(OutboxMessage message, CancellationToken token)
    {
        logger.LogInformation("Published {Type} {Payload}", message.Type, message.Payload);
        return Task.CompletedTask;
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The relay stops at the first failure and starts again from the oldest row, which keeps the order. If several copies of the app run, they must not take the same rows: allow only one relay, or claim rows in SQL with `UPDLOCK` and `READPAST` (which gives up strict ordering).',
        gu: 'Relay પહેલા failure પર અટકે છે અને સૌથી જૂની row થી ફરી શરૂ કરે છે, જેથી ક્રમ જળવાય. App ની ઘણી નકલો ચાલતી હોય તો તે એક જ rows ન લે તે જોવું પડે: એક જ relay ચાલવા દો, કે SQL માં `UPDLOCK` અને `READPAST` થી rows claim કરો (જેમાં કડક ક્રમ છોડવો પડે).',
      },
    },
    { type: 'h', text: { en: 'Example 5: An inbox that stops double work', gu: 'ઉદાહરણ 5: બેવડું કામ રોકતું inbox' } },
    {
      type: 'p',
      text: {
        en: 'The stock service gets the same message twice. The message id is the primary key, and it is written in the same transaction as the stock change.',
        gu: 'Stock service ને એક જ message બે વાર મળે છે. Message id primary key છે, અને stock ના ફેરફાર સાથેના એક જ transaction માં લખાય છે.',
      },
    },
    {
      type: 'code',
      code: `CREATE TABLE Stock (Product nvarchar(50) PRIMARY KEY, Quantity int NOT NULL);
CREATE TABLE Inbox (MessageId uniqueidentifier PRIMARY KEY, ReceivedAt datetime2 NOT NULL DEFAULT SYSUTCDATETIME());
INSERT INTO Stock VALUES (N'pen', 10);
GO

CREATE PROCEDURE HandleOrderPlaced @MessageId uniqueidentifier, @Product nvarchar(50), @Quantity int
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    BEGIN TRY
        BEGIN TRANSACTION;
            INSERT INTO Inbox (MessageId) VALUES (@MessageId);
            UPDATE Stock SET Quantity -= @Quantity WHERE Product = @Product;
        COMMIT;
        PRINT 'processed';
    END TRY
    BEGIN CATCH
        IF @@TRANCOUNT > 0 ROLLBACK;
        IF ERROR_NUMBER() NOT IN (2627, 2601) THROW;
        PRINT 'duplicate ignored';
    END CATCH
END;
GO

DECLARE @Id uniqueidentifier = '22222222-2222-2222-2222-222222222222';

EXEC HandleOrderPlaced @Id, N'pen', 3;
EXEC HandleOrderPlaced @Id, N'pen', 3;

SELECT Product, Quantity FROM Stock;`,
      output: `processed
duplicate ignored

Product  Quantity
pen      7`,
    },
    {
      type: 'tip',
      text: {
        en: 'Test these by killing the process between two steps on purpose. If the data is correct after restart, your design works.',
        gu: 'બે પગલાં વચ્ચે process જાણી જોઈને બંધ કરીને આ ચકાસો. Restart પછી data સાચો હોય તો તમારી design કામ કરે છે.',
      },
    },
  ],
  questions: [],
};

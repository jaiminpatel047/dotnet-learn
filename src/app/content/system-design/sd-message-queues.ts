import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-message-queues',
  title: { en: 'Message Queues', gu: 'Message Queues' },
  summary: { en: 'Put work in a queue so that another program can do it later, without making the user wait.', gu: 'કામને queue માં મૂકો જેથી બીજો program તે પછી કરે અને user ને રાહ ન જોવી પડે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **message queue** holds messages between two programs. The **producer** puts a message in, and the **consumer** takes it out and does the work. The middle server is called a **broker**, for example RabbitMQ, Azure Service Bus or Amazon SQS.',
        gu: '**Message queue** બે programs વચ્ચે messages સાચવે છે. **Producer** message મૂકે છે, અને **consumer** તેને લઈને કામ કરે છે. વચ્ચેના server ને **broker** કહે છે, જેમ કે RabbitMQ, Azure Service Bus કે Amazon SQS.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'The user gets a fast answer while slow work (email, PDF, image resize) happens later.', gu: 'User ને ઝડપી જવાબ મળે, અને ધીમું કામ (email, PDF, image resize) પછી થાય.' },
        { en: 'If the consumer is down, messages wait in the queue.', gu: 'Consumer બંધ હોય તો messages queue માં રાહ જુએ છે.' },
        { en: 'A sudden rush fills the queue instead of crashing the service.', gu: 'અચાનક ધસારો service ને તોડવાને બદલે queue ભરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a restaurant the waiter clips your order slip in the kitchen and goes to the next table. The cook takes slips one by one. The waiter does not stand waiting beside the stove.',
        gu: 'Restaurant માં waiter તમારા order ની ચિઠ્ઠી રસોડામાં લટકાવીને આગળના table પર જાય છે. રસોઈયો એક પછી એક ચિઠ્ઠી લે છે. Waiter ચૂલા પાસે ઊભો રહેતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Queue and publish/subscribe', gu: 'Queue અને publish/subscribe' } },
    {
      type: 'table',
      head: [
        { en: 'Style', gu: 'રીત' },
        { en: 'Who gets a message', gu: 'Message કોને મળે' },
      ],
      rows: [
        [{ en: 'Work queue', gu: 'Work queue' }, { en: 'One of the consumers. They share the work.', gu: 'Consumers માંથી કોઈ એકને. તેઓ કામ વહેંચે છે.' }],
        [{ en: 'Publish/subscribe (topic)', gu: 'Publish/subscribe (topic)' }, { en: 'Every subscriber gets its own copy.', gu: 'દરેક subscriber ને પોતાની copy.' }],
      ],
    },
    { type: 'h', text: { en: 'Delivery and failures', gu: 'Delivery અને નિષ્ફળતા' } },
    {
      type: 'p',
      text: {
        en: 'A consumer sends an **acknowledgement** (ack) after the work is done. If there is no ack, the broker delivers the message again. This is **at least once** delivery, so a message can arrive twice. A message that keeps failing is moved to a **dead letter queue** to be checked by a person.',
        gu: 'કામ પૂરું થયા પછી consumer **acknowledgement** (ack) મોકલે છે. Ack ન મળે તો broker message ફરી આપે છે. આ **at least once** delivery છે, એટલે message બે વાર આવી શકે. વારંવાર નિષ્ફળ જતો message **dead letter queue** માં ખસે છે, જેથી કોઈ માણસ તપાસે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A consumer that is not **idempotent**: a repeated message charges the customer twice.', gu: '**Idempotent** ન હોય તેવો consumer: message ફરી આવે તો ગ્રાહક પાસેથી બે વાર પૈસા કપાય.' },
        { en: 'Using a queue when the user needs the result right now.', gu: 'User ને પરિણામ તરત જોઈતું હોય ત્યાં queue વાપરવી.' },
        { en: 'Not watching the queue length. A growing queue means consumers cannot keep up.', gu: 'Queue ની લંબાઈ પર નજર ન રાખવી. વધતી queue એટલે consumers પહોંચી વળતા નથી.' },
        { en: 'Saving to the database and sending the message as two separate steps. One can succeed and the other fail. The **outbox pattern** solves this.', gu: 'Database માં save કરવું અને message મોકલવો બે અલગ પગલાંમાં કરવું. એક સફળ થાય અને બીજું નિષ્ફળ. **Outbox pattern** આ ઉકેલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Producer, queue, consumer', gu: 'ઉદાહરણ 1: Producer, queue, consumer' } },
    {
      type: 'p',
      text: {
        en: 'The order API answers at once. The email is sent later by a worker.',
        gu: 'Order API તરત જવાબ આપે છે. Email પછી worker મોકલે છે.',
      },
    },
    {
      type: 'code',
      code: `[ Order API ] --publish--> [ | msg3 | msg2 | msg1 | ] --deliver--> [ Email worker ]
      |                              queue                          |
      +--> "202 Accepted" to user                                   +--> ack`,
    },
    { type: 'h', text: { en: 'Example 2: A queue inside one app', gu: 'ઉદાહરણ 2: એક app ની અંદર queue' } },
    {
      type: 'p',
      text: {
        en: '.NET has `Channel<T>`, an in-memory queue. It shows the idea, but its messages are lost when the app stops.',
        gu: '.NET માં `Channel<T>` છે, જે in-memory queue છે. તે વિચાર સમજાવે છે, પણ app બંધ થાય તો તેના messages ગુમ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Threading.Channels;

var queue = Channel.CreateUnbounded<string>();

var consumer = Task.Run(async () =>
{
    await foreach (var message in queue.Reader.ReadAllAsync())
    {
        await Task.Delay(100);
        Console.WriteLine($"Sent email for {message}");
    }
});

foreach (var order in new[] { "order 1", "order 2", "order 3" })
{
    await queue.Writer.WriteAsync(order);
}
Console.WriteLine("All orders accepted");

queue.Writer.Complete();
await consumer;`,
      output: `All orders accepted
Sent email for order 1
Sent email for order 2
Sent email for order 3`,
    },
    { type: 'h', text: { en: 'Example 3: Ignore duplicates', gu: 'ઉદાહરણ 3: Duplicate અવગણો' } },
    {
      type: 'p',
      text: {
        en: 'Give every message an id and remember the ids already processed.',
        gu: 'દરેક message ને id આપો અને process થયેલી ids યાદ રાખો.',
      },
    },
    {
      type: 'code',
      code: `var processed = new HashSet<string>();
int balance = 1000;

void Handle(string messageId, int amount)
{
    if (!processed.Add(messageId))
    {
        Console.WriteLine($"{messageId}: duplicate, skipped");
        return;
    }

    balance -= amount;
    Console.WriteLine($"{messageId}: paid {amount}, balance {balance}");
}

Handle("pay-1", 200);
Handle("pay-1", 200);
Handle("pay-2", 300);`,
      output: `pay-1: paid 200, balance 800
pay-1: duplicate, skipped
pay-2: paid 300, balance 500`,
    },
    {
      type: 'p',
      text: {
        en: 'In a real system the processed ids are stored in the database, in the same transaction as the payment.',
        gu: 'ખરી system માં process થયેલી ids database માં, payment વાળા જ transaction માં સાચવાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Retry and dead letter', gu: 'ઉદાહરણ 4: Retry અને dead letter' } },
    {
      type: 'p',
      text: {
        en: 'Try a message up to 3 times. A broken one is moved aside so that it does not block the others.',
        gu: 'Message ને વધુમાં વધુ 3 વાર અજમાવો. ખરાબ message ને બાજુ પર ખસેડો જેથી બીજા અટકે નહીં.',
      },
    },
    {
      type: 'code',
      code: `var queue = new Queue<(string Body, int Attempt)>();
var deadLetters = new List<string>();

queue.Enqueue(("bad-data", 1));
queue.Enqueue(("good", 1));

while (queue.TryDequeue(out var message))
{
    if (message.Body != "bad-data")
    {
        Console.WriteLine($"{message.Body}: done");
    }
    else if (message.Attempt < 3)
    {
        Console.WriteLine($"{message.Body}: failed attempt {message.Attempt}, retry");
        queue.Enqueue((message.Body, message.Attempt + 1));
    }
    else
    {
        Console.WriteLine($"{message.Body}: moved to dead letter queue");
        deadLetters.Add(message.Body);
    }
}

Console.WriteLine($"Dead letters: {deadLetters.Count}");`,
      output: `bad-data: failed attempt 1, retry
good: done
bad-data: failed attempt 2, retry
bad-data: moved to dead letter queue
Dead letters: 1`,
    },
    { type: 'h', text: { en: 'Example 5: A background worker in ASP.NET Core', gu: 'ઉદાહરણ 5: ASP.NET Core માં background worker' } },
    {
      type: 'p',
      text: {
        en: 'The API returns `202 Accepted` and a hosted service does the work. In production, replace the channel with a broker so that messages survive a restart.',
        gu: 'API `202 Accepted` પાછું આપે છે અને hosted service કામ કરે છે. Production માં channel ની જગ્યાએ broker વાપરો જેથી restart પછી પણ messages રહે.',
      },
    },
    {
      type: 'code',
      code: `using System.Threading.Channels;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton(Channel.CreateBounded<int>(1000));
builder.Services.AddHostedService<InvoiceWorker>();
var app = builder.Build();

app.MapPost("/orders/{id:int}/invoice", async (int id, Channel<int> queue) =>
{
    await queue.Writer.WriteAsync(id);
    return Results.Accepted();
});

app.Run();

class InvoiceWorker(Channel<int> queue, ILogger<InvoiceWorker> logger) : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        await foreach (var orderId in queue.Reader.ReadAllAsync(stoppingToken))
        {
            try
            {
                await Task.Delay(2000, stoppingToken);
                logger.LogInformation("Invoice created for order {OrderId}", orderId);
            }
            catch (Exception ex) when (ex is not OperationCanceledException)
            {
                logger.LogError(ex, "Invoice failed for order {OrderId}", orderId);
            }
        }
    }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'A **bounded** channel makes the producer wait when the queue is full. This is a simple form of backpressure and protects the memory.',
        gu: '**Bounded** channel queue ભરાય ત્યારે producer ને રાહ જોવડાવે છે. આ backpressure નું સરળ રૂપ છે અને memory બચાવે છે.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'messaging-kafka-rabbitmq',
  title: { en: 'Messaging with RabbitMQ and Kafka', gu: 'RabbitMQ અને Kafka થી Messaging' },
  summary: {
    en: 'Understand queues and logs, consumer groups, offsets and what to do when a message arrives twice.',
    gu: 'Queue અને log, consumer group, offset અને message બે વાર આવે ત્યારે શું કરવું તે સમજો.',
  },
  difficulty: 'Hard',
  minutes: 35,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **message broker** is a server that sits between programs. A **producer** sends a message to the broker, and a **consumer** reads it when it is ready. The two never call each other directly.',
        gu: '**Message broker** એ programs ની વચ્ચે બેસતું server છે. **Producer** broker ને message મોકલે છે, અને **consumer** તૈયાર હોય ત્યારે વાંચે છે. બંને એકબીજાને સીધા call કરતા નથી.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'The producer keeps working even when the consumer is down.', gu: 'Consumer બંધ હોય તો પણ producer નું કામ ચાલુ રહે.' },
        { en: 'A sudden rush waits in the broker instead of knocking over the database.', gu: 'અચાનક આવેલો ધસારો database ને પાડવાને બદલે broker માં રાહ જુએ.' },
        { en: 'A new service can listen to old events without any change in the sender.', gu: 'નવી service મોકલનારમાં કોઈ ફેરફાર વગર events સાંભળી શકે.' },
        { en: 'The price: results come later, and **duplicates and ordering** become your problem.', gu: 'તેની કિંમત: પરિણામ પાછળથી આવે, અને **duplicate તથા ક્રમ** ની ચિંતા તમારી બને.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A **queue** is like the token slips in a food counter: one cook takes a slip, finishes it and throws it away. A **log** is like a shop account book: entries are never torn out, and each reader keeps a **bookmark** showing how far they have read.',
        gu: '**Queue** એટલે ખાણીપીણી counter ની token ચિઠ્ઠી: એક રસોઇયો ચિઠ્ઠી લે, કામ પૂરું કરે અને ફેંકી દે. **Log** એટલે દુકાનનો ચોપડો: પાનાં ફાડવામાં આવતાં નથી, અને દરેક વાંચનાર પોતે ક્યાં સુધી વાંચ્યું તેનું **bookmark** રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Queue or log', gu: 'Queue કે log' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'RabbitMQ (queue)', gu: 'RabbitMQ (queue)' },
        { en: 'Apache Kafka (log)', gu: 'Apache Kafka (log)' },
      ],
      rows: [
        [
          { en: 'After reading', gu: 'વાંચ્યા પછી' },
          { en: 'Removed once acknowledged', gu: 'Acknowledge થાય એટલે નીકળી જાય' },
          { en: 'Kept until the retention time or size is reached', gu: 'Retention સમય કે size સુધી રહે' },
        ],
        [
          { en: 'Who tracks progress', gu: 'પ્રગતિ કોણ નોંધે' },
          { en: 'The broker, per message', gu: 'Broker, દરેક message માટે' },
          { en: 'Each consumer group, by offset', gu: 'દરેક consumer group, offset થી' },
        ],
        [
          { en: 'Routing', gu: 'Routing' },
          { en: 'Rich: exchanges and routing keys', gu: 'ઘણા વિકલ્પ: exchange અને routing key' },
          { en: 'Simple: topic and partition', gu: 'સાદું: topic અને partition' },
        ],
        [
          { en: 'Read old messages again', gu: 'જૂના message ફરી વાંચવા' },
          { en: 'No (except with RabbitMQ streams)', gu: 'ના (RabbitMQ streams સિવાય)' },
          { en: 'Yes, move the offset back', gu: 'હા, offset પાછો ખસેડો' },
        ],
        [
          { en: 'Best for', gu: 'શેના માટે સારું' },
          { en: 'Background jobs and commands', gu: 'Background jobs અને commands' },
          { en: 'Event streams with high volume and many readers', gu: 'મોટા પ્રમાણના અને ઘણા વાંચનારા વાળા event streams' },
        ],
      ],
    },
    { type: 'h', text: { en: 'How RabbitMQ works', gu: 'RabbitMQ કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The producer sends to an **exchange**, not to a queue.', gu: 'Producer queue ને નહીં, **exchange** ને મોકલે છે.' },
        { en: '**Bindings** decide which queues get a copy. Common exchange types are `direct`, `topic` and `fanout`.', gu: '**Binding** નક્કી કરે કે કઈ queue ને નકલ મળે. સામાન્ય exchange પ્રકાર `direct`, `topic` અને `fanout` છે.' },
        { en: 'The consumer sends an **ack** after the work is done. Without an ack the message is given out again.', gu: 'Consumer કામ પૂરું કર્યા પછી **ack** મોકલે. Ack ન મળે તો message ફરી અપાય છે.' },
        { en: '**Prefetch** limits how many unacknowledged messages one consumer may hold.', gu: '**Prefetch** નક્કી કરે કે એક consumer પાસે ack વગરના કેટલા message રહી શકે.' },
        { en: 'A message that keeps failing is moved to a **dead letter queue** for a person to look at.', gu: 'વારંવાર fail થતો message **dead letter queue** માં ખસેડાય છે, જેથી કોઈ માણસ તપાસે.' },
      ],
    },
    { type: 'h', text: { en: 'How Kafka works', gu: 'Kafka કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A **topic** is split into **partitions**. Each partition is an ordered log.', gu: '**Topic** ને **partitions** માં વહેંચાય છે. દરેક partition એક ક્રમબદ્ધ log છે.' },
        { en: 'Messages with the same **key** go to the same partition, so their order is kept. There is no order across partitions.', gu: 'સરખી **key** વાળા message એક જ partition માં જાય, એટલે તેમનો ક્રમ જળવાય. જુદા partitions વચ્ચે કોઈ ક્રમ નથી.' },
        { en: 'The **offset** is the position number of a message inside a partition.', gu: '**Offset** એટલે partition ની અંદર message નો સ્થાન નંબર.' },
        { en: 'In a **consumer group** each partition is read by only one member. Different groups each get all messages.', gu: '**Consumer group** માં દરેક partition ફક્ત એક સભ્ય વાંચે. જુદા જુદા groups ને દરેકને બધા message મળે.' },
        { en: 'So a topic with 3 partitions can keep at most 3 consumers of one group busy.', gu: 'એટલે 3 partitions વાળું topic એક group ના વધુમાં વધુ 3 consumers ને કામ આપી શકે.' },
        { en: 'Modern Kafka (version 4) runs without ZooKeeper, using its own **KRaft** mode.', gu: 'આધુનિક Kafka (version 4) ZooKeeper વગર, પોતાના **KRaft** mode થી ચાલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Delivery promises and duplicates', gu: 'Delivery ની ખાતરી અને duplicate' } },
    {
      type: 'table',
      head: [
        { en: 'Promise', gu: 'ખાતરી' },
        { en: 'When you ack or commit', gu: 'Ack કે commit ક્યારે' },
        { en: 'Risk', gu: 'જોખમ' },
      ],
      rows: [
        [{ en: 'At most once', gu: 'At most once' }, { en: 'Before doing the work', gu: 'કામ કરતાં પહેલાં' }, { en: 'Messages can be lost', gu: 'Message ખોવાઈ શકે' }],
        [{ en: 'At least once', gu: 'At least once' }, { en: 'After doing the work', gu: 'કામ કર્યા પછી' }, { en: 'Messages can repeat', gu: 'Message ફરી આવી શકે' }],
        [{ en: 'Exactly once', gu: 'Exactly once' }, { en: 'Kafka transactions, only from Kafka to Kafka', gu: 'Kafka transactions, ફક્ત Kafka થી Kafka' }, { en: 'Does not cover your database or email', gu: 'તમારા database કે email ને આવરી લેતું નથી' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Most systems choose **at least once** and make the consumer **idempotent**: handling the same message twice has the same effect as handling it once.',
        gu: 'મોટા ભાગની systems **at least once** પસંદ કરે છે અને consumer ને **idempotent** બનાવે છે: એક જ message બે વાર handle કરવાની અસર એક વાર જેટલી જ રહે.',
      },
    },
    { type: 'h', text: { en: 'When to use messaging', gu: 'Messaging ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use it for slow work, spikes of traffic and events that several services care about. Do not use it when the user needs the answer on the same screen right now, or when one simple background job inside one app is enough.',
        gu: 'ધીમાં કામ, traffic ના ઉછાળા અને ઘણી services ને કામના events માટે વાપરો. User ને તે જ screen પર તરત જવાબ જોઈતો હોય, કે એક app ની અંદર એક સાદી background job પૂરતી હોય, ત્યારે ન વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Auto ack or auto commit, so a crash in the middle loses the message.', gu: 'Auto ack કે auto commit રાખવું, એટલે વચ્ચે crash થાય તો message ખોવાય.' },
        { en: 'Putting a bad message back forever. This is a **poison message** and it blocks the others.', gu: 'ખરાબ message ને કાયમ પાછો મૂકવો. તેને **poison message** કહે છે અને તે બીજાને રોકે છે.' },
        { en: 'Expecting order across Kafka partitions.', gu: 'Kafka ના જુદા partitions વચ્ચે ક્રમની અપેક્ષા રાખવી.' },
        { en: 'Not watching **consumer lag** or queue length, so a stuck consumer is noticed days later.', gu: '**Consumer lag** કે queue ની લંબાઈ પર નજર ન રાખવી, એટલે અટકેલો consumer દિવસો પછી ખબર પડે.' },
        { en: 'Changing the shape of a message and breaking old consumers. Add fields, do not rename or remove them.', gu: 'Message નો આકાર બદલીને જૂના consumers તોડવા. નવાં fields ઉમેરો, નામ ન બદલો અને કાઢો નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Queue and log side by side', gu: 'ઉદાહરણ 1: Queue અને log સાથે સાથે' } },
    {
      type: 'p',
      text: {
        en: 'In a queue a message is gone after it is taken. In a log each group has its own offset, so a new group can start from the beginning.',
        gu: 'Queue માં message લેવાય એટલે નીકળી જાય. Log માં દરેક group નો પોતાનો offset હોય, એટલે નવું group શરૂઆતથી વાંચી શકે.',
      },
    },
    {
      type: 'code',
      code: `var queue = new Queue<string>(["A", "B", "C"]);
Console.WriteLine($"worker takes {queue.Dequeue()}");
Console.WriteLine($"left in queue: {string.Join(",", queue)}");

var log = new List<string> { "A", "B", "C" };
var offsets = new Dictionary<string, int> { ["billing"] = 0, ["email"] = 0 };

Read("billing", 3);
Read("email", 1);
log.Add("D");
Read("billing", 3);
Read("email", 5);

Console.WriteLine($"messages still in log: {log.Count}");

void Read(string group, int max)
{
    var batch = log.Skip(offsets[group]).Take(max).ToList();
    offsets[group] += batch.Count;
    Console.WriteLine($"{group}: {string.Join(",", batch)} (offset {offsets[group]})");
}`,
      output: `worker takes A
left in queue: B,C
billing: A,B,C (offset 3)
email: A (offset 1)
billing: D (offset 4)
email: B,C,D (offset 4)
messages still in log: 4`,
    },
    { type: 'h', text: { en: 'Example 2: Keys, partitions and consumers', gu: 'ઉદાહરણ 2: Key, partition અને consumer' } },
    {
      type: 'p',
      text: {
        en: 'The customer id is the key, so all events of one customer stay in one partition and in order. The partitions are then shared between the members of a group. Real Kafka uses a hash of the key; the remainder here shows the same idea.',
        gu: 'Customer id એ key છે, એટલે એક customer ના બધા events એક જ partition માં અને ક્રમમાં રહે. પછી partitions group ના સભ્યો વચ્ચે વહેંચાય છે. સાચું Kafka key નો hash વાપરે છે; અહીં શેષ (remainder) એ જ વિચાર બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `const int partitionCount = 3;
(int CustomerId, string Event)[] events =
[
    (101, "created"), (102, "created"), (101, "paid"), (103, "created"), (101, "shipped")
];

var partitions = events.GroupBy(e => e.CustomerId % partitionCount).OrderBy(g => g.Key);

foreach (var partition in partitions)
{
    var items = partition.Select(e => $"{e.CustomerId}:{e.Event}");
    Console.WriteLine($"partition {partition.Key}: {string.Join(", ", items)}");
}

foreach (var consumers in new[] { 2, 4 })
{
    Console.WriteLine($"group with {consumers} consumers");
    for (var c = 0; c < consumers; c++)
    {
        var owned = Enumerable.Range(0, partitionCount).Where(p => p % consumers == c).ToList();
        Console.WriteLine($"  consumer {c + 1}: {(owned.Count == 0 ? "idle" : string.Join(",", owned))}");
    }
}`,
      output: `partition 0: 102:created
partition 1: 103:created
partition 2: 101:created, 101:paid, 101:shipped
group with 2 consumers
  consumer 1: 0,2
  consumer 2: 1
group with 4 consumers
  consumer 1: 0
  consumer 2: 1
  consumer 3: 2
  consumer 4: idle`,
    },
    { type: 'h', text: { en: 'Example 3: Duplicates, retries and dead letters', gu: 'ઉદાહરણ 3: Duplicate, retry અને dead letter' } },
    {
      type: 'p',
      text: {
        en: 'The consumer remembers the ids it has finished, skips repeats, and gives up on a bad message after 3 attempts. In a real system the finished ids are saved in the database, in the same transaction as the work.',
        gu: 'Consumer પૂરા કરેલા id યાદ રાખે છે, ફરી આવેલા છોડી દે છે, અને ખરાબ message ને 3 પ્રયત્ન પછી બાજુએ મૂકે છે. સાચી system માં પૂરા થયેલા id database માં, કામ સાથેના એક જ transaction માં સચવાય છે.',
      },
    },
    {
      type: 'code',
      code: `var queue = new Queue<Message>(
[
    new("m1", "100"), new("m2", "abc"), new("m1", "100"), new("m3", "50")
]);

var done = new HashSet<string>();
var deadLetters = new List<string>();
var total = 0;

while (queue.TryDequeue(out var message))
{
    if (done.Contains(message.Id))
    {
        Console.WriteLine($"{message.Id}: duplicate, skipped");
        continue;
    }

    if (int.TryParse(message.Body, out var amount))
    {
        total += amount;
        done.Add(message.Id);
        Console.WriteLine($"{message.Id}: added {amount}");
    }
    else if (message.Attempt < 3)
    {
        Console.WriteLine($"{message.Id}: failed, attempt {message.Attempt}");
        queue.Enqueue(message with { Attempt = message.Attempt + 1 });
    }
    else
    {
        Console.WriteLine($"{message.Id}: moved to dead letter queue");
        deadLetters.Add(message.Id);
    }
}

Console.WriteLine($"total = {total}, dead letters = {deadLetters.Count}");

public record Message(string Id, string Body, int Attempt = 1);`,
      output: `m1: added 100
m2: failed, attempt 1
m1: duplicate, skipped
m3: added 50
m2: failed, attempt 2
m2: moved to dead letter queue
total = 150, dead letters = 1`,
    },
    { type: 'h', text: { en: 'Example 4: Safe publish and consume with RabbitMQ', gu: 'ઉદાહરણ 4: RabbitMQ થી સુરક્ષિત publish અને consume' } },
    {
      type: 'p',
      text: {
        en: 'This needs a RabbitMQ server on your computer and the `RabbitMQ.Client` package, version 7, whose API is fully async. The queue survives a restart, the publish is confirmed by the broker, and a failed message goes to a dead letter queue.',
        gu: 'આના માટે તમારા computer પર RabbitMQ server અને `RabbitMQ.Client` package version 7 જોઈએ, જેની API પૂરેપૂરી async છે. Queue restart પછી પણ રહે છે, broker publish ની ખાતરી આપે છે, અને fail થયેલો message dead letter queue માં જાય છે.',
      },
    },
    {
      type: 'code',
      code: `#:package RabbitMQ.Client@7.*

using System.Text;
using RabbitMQ.Client;
using RabbitMQ.Client.Events;

var factory = new ConnectionFactory { HostName = "localhost" };
await using var connection = await factory.CreateConnectionAsync();

// publisher confirms: BasicPublishAsync completes only after the broker accepts
var options = new CreateChannelOptions(
    publisherConfirmationsEnabled: true,
    publisherConfirmationTrackingEnabled: true);
await using var channel = await connection.CreateChannelAsync(options);

await channel.QueueDeclareAsync("orders.dead", durable: true, exclusive: false, autoDelete: false);
await channel.QueueDeclareAsync("orders", durable: true, exclusive: false, autoDelete: false,
    arguments: new Dictionary<string, object?>
    {
        ["x-dead-letter-exchange"] = "",
        ["x-dead-letter-routing-key"] = "orders.dead"
    });

var properties = new BasicProperties { Persistent = true, MessageId = Guid.NewGuid().ToString() };
await channel.BasicPublishAsync(exchange: "", routingKey: "orders", mandatory: true,
    basicProperties: properties, body: Encoding.UTF8.GetBytes("order 42"));

await channel.BasicQosAsync(prefetchSize: 0, prefetchCount: 10, global: false);

var consumer = new AsyncEventingBasicConsumer(channel);
consumer.ReceivedAsync += async (_, delivery) =>
{
    try
    {
        var text = Encoding.UTF8.GetString(delivery.Body.Span);
        Console.WriteLine($"working on {text}");
        await channel.BasicAckAsync(delivery.DeliveryTag, multiple: false);
    }
    catch (Exception ex)
    {
        Console.WriteLine(ex.Message);
        await channel.BasicNackAsync(delivery.DeliveryTag, multiple: false, requeue: false);
    }
};

await channel.BasicConsumeAsync("orders", autoAck: false, consumer: consumer);
Console.ReadLine();`,
    },
    {
      type: 'list',
      items: [
        { en: '`durable: true` keeps the queue and `Persistent = true` keeps the message across a broker restart.', gu: 'Broker restart પછી `durable: true` queue ને અને `Persistent = true` message ને સાચવે છે.' },
        { en: '`requeue: false` sends the failed message to `orders.dead` instead of looping.', gu: '`requeue: false` fail થયેલા message ને ગોળ ગોળ ફેરવવાને બદલે `orders.dead` માં મોકલે છે.' },
        { en: 'For data that matters on a cluster, declare a **quorum queue** with the argument `x-queue-type` set to `quorum`.', gu: 'Cluster પરના મહત્ત્વના data માટે `x-queue-type` argument ને `quorum` રાખીને **quorum queue** બનાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Kafka producer and consumer group', gu: 'ઉદાહરણ 5: Kafka producer અને consumer group' } },
    {
      type: 'p',
      text: {
        en: 'This needs a Kafka broker on `localhost:9092`, a topic named `orders` and the `Confluent.Kafka` package. The offset is committed **only after** the work succeeds.',
        gu: 'આના માટે `localhost:9092` પર Kafka broker, `orders` નામનું topic અને `Confluent.Kafka` package જોઈએ. Offset કામ સફળ થયા **પછી જ** commit થાય છે.',
      },
    },
    {
      type: 'code',
      code: `#:package Confluent.Kafka@2.*

using Confluent.Kafka;

var producerConfig = new ProducerConfig
{
    BootstrapServers = "localhost:9092",
    Acks = Acks.All,
    EnableIdempotence = true // producer retries do not create copies in the log
};

using (var producer = new ProducerBuilder<string, string>(producerConfig).Build())
{
    var sent = await producer.ProduceAsync("orders",
        new Message<string, string> { Key = "customer-101", Value = "order 42" });
    Console.WriteLine($"stored at {sent.TopicPartitionOffset}");
}

var consumerConfig = new ConsumerConfig
{
    BootstrapServers = "localhost:9092",
    GroupId = "billing",
    AutoOffsetReset = AutoOffsetReset.Earliest,
    EnableAutoCommit = false
};

using var stop = new CancellationTokenSource();
Console.CancelKeyPress += (_, e) =>
{
    e.Cancel = true;
    stop.Cancel();
};

using var consumer = new ConsumerBuilder<string, string>(consumerConfig).Build();
consumer.Subscribe("orders");

try
{
    while (true)
    {
        var result = consumer.Consume(stop.Token);
        Console.WriteLine($"{result.Message.Key}: {result.Message.Value}");
        consumer.Commit(result);
    }
}
catch (OperationCanceledException)
{
    consumer.Close(); // leave the group cleanly
}`,
    },
    {
      type: 'p',
      text: {
        en: 'If the program stops after the work but before `Commit`, the same message comes again after restart. That is why Example 3 matters. Also note that a failed message in Kafka is not moved anywhere by itself: your code must write it to a separate dead letter topic.',
        gu: 'કામ પછી પણ `Commit` પહેલાં program બંધ થાય, તો restart પછી એ જ message ફરી આવે. એટલે જ ઉદાહરણ 3 મહત્ત્વનું છે. એ પણ ધ્યાનમાં રાખો કે Kafka માં fail થયેલો message પોતાની મેળે ક્યાંય જતો નથી: તમારા code એ તેને અલગ dead letter topic માં લખવો પડે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Give every message an **id**, a **type**, a **version** and the **time** it happened. You will need all four the first time something goes wrong in production.',
        gu: 'દરેક message ને **id**, **type**, **version** અને ઘટનાનો **સમય** આપો. Production માં પહેલી વાર કંઈ બગડશે ત્યારે ચારેયની જરૂર પડશે.',
      },
    },
  ],
  questions: [],
};

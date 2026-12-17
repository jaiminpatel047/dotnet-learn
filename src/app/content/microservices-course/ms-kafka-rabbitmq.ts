import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-kafka-rabbitmq',
  title: { en: 'Kafka and RabbitMQ', gu: 'Kafka અને RabbitMQ' },
  summary: { en: 'Learn how two popular message brokers differ and send your first messages from C#.', gu: 'બે લોકપ્રિય message brokers નો ફરક શીખો અને C# થી પહેલા messages મોકલો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'A **message broker** sits between services. A **producer** sends messages to it and a **consumer** receives them. **RabbitMQ** is mainly a smart **queue**. **Kafka** is mainly a durable **log** that consumers read at their own speed.', gu: '**Message broker** services ની વચ્ચે રહે છે. **Producer** તેને messages મોકલે છે અને **consumer** તે મેળવે છે. **RabbitMQ** મુખ્યત્વે સમજદાર **queue** છે. **Kafka** મુખ્યત્વે ટકાઉ **log** છે જેને consumers પોતાની ઝડપે વાંચે છે.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'The broker keeps messages when the receiver is busy or down. The sender does not need to know who receives them, and you can add more consumers when work piles up.', gu: 'Receiver વ્યસ્ત કે બંધ હોય ત્યારે broker messages સાચવે છે. Sender ને કોણ મેળવે છે તે જાણવું પડતું નથી, અને કામ વધે ત્યારે વધુ consumers ઉમેરી શકાય.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'RabbitMQ is like a token queue at a counter: each token is served once and then it is gone. Kafka is like a register book: entries stay, and every reader keeps their own bookmark.', gu: 'RabbitMQ counter પરની token queue જેવું છે: દરેક token એક વાર સંભાળાય અને પછી નીકળી જાય. Kafka register book જેવું છે: નોંધ રહે છે અને દરેક વાંચનાર પોતાનું bookmark રાખે છે.' } },
    { type: 'h', text: { en: 'Main differences', gu: 'મુખ્ય તફાવત' } },
    {
      type: 'table',
      head: [{ en: 'Point', gu: 'મુદ્દો' }, { en: 'RabbitMQ', gu: 'RabbitMQ' }, { en: 'Kafka', gu: 'Kafka' }],
      rows: [
        [{ en: 'Model', gu: 'Model' }, { en: 'Exchange routes to queues', gu: 'Exchange queues માં મોકલે' }, { en: 'Topic split into partitions', gu: 'Partitions માં વહેંચાયેલો topic' }],
        [{ en: 'After reading', gu: 'વાંચ્યા પછી' }, { en: 'Removed on acknowledge', gu: 'Acknowledge થતાં દૂર થાય' }, { en: 'Stays for the retention time', gu: 'Retention time સુધી રહે' }],
        [{ en: 'Order', gu: 'ક્રમ' }, { en: 'Per queue', gu: 'દરેક queue માં' }, { en: 'Per partition', gu: 'દરેક partition માં' }],
        [{ en: 'Good for', gu: 'શેના માટે સારું' }, { en: 'Tasks and flexible routing', gu: 'Tasks અને લવચીક routing' }, { en: 'Event streams and replay', gu: 'Event streams અને replay' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    { type: 'list', items: [
      { en: 'Acknowledging a message before the work is finished. A crash then loses it.', gu: 'કામ પૂરું થયા પહેલાં message acknowledge કરવો. Crash થાય તો તે ખોવાય.' },
      { en: 'Assuming a message arrives exactly once. Make the consumer safe for repeats.', gu: 'Message એક જ વાર આવશે તેમ માનવું. Consumer ને repeat માટે સુરક્ષિત બનાવો.' },
      { en: 'Expecting order across different Kafka partitions.', gu: 'Kafka ના અલગ partitions વચ્ચે ક્રમની આશા રાખવી.' },
      { en: 'Running more consumers in a group than there are partitions. The extra ones stay idle.', gu: 'Group માં partitions કરતાં વધુ consumers ચલાવવા. વધારાના નવરા રહે છે.' },
    ] },
    { type: 'h', text: { en: 'Example 1: Queue and log', gu: 'ઉદાહરણ 1: Queue અને log' } },
    { type: 'p', text: { en: 'The two models in a small drawing.', gu: 'બંને model નું નાનું ચિત્ર.' } },
    { type: 'code', code: `RabbitMQ queue
  producer -> exchange -> queue [ m3 | m2 | m1 ] -> consumer A gets m1
                                                 -> consumer B gets m2

Kafka topic "orders", partition 0
  offset:   0    1    2    3
           [m0] [m1] [m2] [m3]  <- new messages are added here
  billing group is at offset 3
  report group is at offset 1   (reads the same messages on its own)` },
    { type: 'h', text: { en: 'Example 2: Both brokers for learning', gu: 'ઉદાહરણ 2: શીખવા માટે બંને brokers' } },
    { type: 'p', text: { en: 'A `docker-compose.yml` for your own computer only. Set the password in a `.env` file and never commit it.', gu: 'ફક્ત તમારા પોતાના computer માટે `docker-compose.yml`. Password `.env` file માં રાખો અને તેને commit ન કરો.' } },
    { type: 'code', code: `services:
  rabbitmq:
    image: rabbitmq:4-management
    ports:
      - "127.0.0.1:5672:5672"
      - "127.0.0.1:15672:15672"
    environment:
      RABBITMQ_DEFAULT_USER: shop
      RABBITMQ_DEFAULT_PASS: \${RABBITMQ_PASSWORD}

  kafka:
    image: apache/kafka:latest
    ports:
      - "127.0.0.1:9092:9092"` },
    { type: 'h', text: { en: 'Example 3: RabbitMQ send and receive', gu: 'ઉદાહરણ 3: RabbitMQ માં મોકલો અને મેળવો' } },
    { type: 'p', text: { en: 'Uses the `RabbitMQ.Client` package, version 7. The consumer acknowledges only after the work is done.', gu: '`RabbitMQ.Client` package, version 7 વાપરે છે. Consumer કામ પૂરું થયા પછી જ acknowledge કરે છે.' } },
    { type: 'code', code: `using System.Text;
using RabbitMQ.Client;
using RabbitMQ.Client.Events;

var factory = new ConnectionFactory
{
    HostName = "localhost",
    UserName = "shop",
    Password = Environment.GetEnvironmentVariable("RABBITMQ_PASSWORD")!
};

await using var connection = await factory.CreateConnectionAsync();
await using var channel = await connection.CreateChannelAsync();

await channel.QueueDeclareAsync("emails", durable: true, exclusive: false, autoDelete: false);

var properties = new BasicProperties { Persistent = true };
await channel.BasicPublishAsync(exchange: "", routingKey: "emails", mandatory: true,
    basicProperties: properties, body: Encoding.UTF8.GetBytes("Welcome, Asha"));

var consumer = new AsyncEventingBasicConsumer(channel);
consumer.ReceivedAsync += async (_, message) =>
{
    Console.WriteLine(Encoding.UTF8.GetString(message.Body.Span));
    await channel.BasicAckAsync(message.DeliveryTag, multiple: false);
};

await channel.BasicConsumeAsync("emails", autoAck: false, consumer: consumer);
Console.ReadLine();` },
    { type: 'h', text: { en: 'Example 4: Kafka producer', gu: 'ઉદાહરણ 4: Kafka producer' } },
    { type: 'p', text: { en: 'Uses the `Confluent.Kafka` package. Messages with the same **key** go to the same partition, so one order keeps its sequence.', gu: '`Confluent.Kafka` package વાપરે છે. એક જ **key** વાળા messages એક જ partition માં જાય છે, એટલે એક order નો ક્રમ જળવાય છે.' } },
    { type: 'code', code: `using Confluent.Kafka;

var config = new ProducerConfig
{
    BootstrapServers = "localhost:9092",
    Acks = Acks.All,
    EnableIdempotence = true
};

using var producer = new ProducerBuilder<string, string>(config).Build();

foreach (var status in new[] { "placed", "paid", "shipped" })
{
    var result = await producer.ProduceAsync("orders",
        new Message<string, string> { Key = "order-42", Value = status });

    Console.WriteLine($"{status} -> partition {result.Partition.Value}, offset {result.Offset.Value}");
}` },
    { type: 'h', text: { en: 'Example 5: Kafka consumer group', gu: 'ઉદાહરણ 5: Kafka consumer group' } },
    { type: 'p', text: { en: 'Consumers with the same `GroupId` share the partitions. We **commit** the offset only after the message is handled.', gu: 'એક જ `GroupId` વાળા consumers partitions વહેંચી લે છે. Message સંભાળ્યા પછી જ offset **commit** કરીએ છીએ.' } },
    { type: 'code', code: `using Confluent.Kafka;

var config = new ConsumerConfig
{
    BootstrapServers = "localhost:9092",
    GroupId = "billing",
    AutoOffsetReset = AutoOffsetReset.Earliest,
    EnableAutoCommit = false
};

using var consumer = new ConsumerBuilder<string, string>(config).Build();
consumer.Subscribe("orders");

using var stop = new CancellationTokenSource();
Console.CancelKeyPress += (_, e) =>
{
    e.Cancel = true;
    stop.Cancel();
};

try
{
    while (true)
    {
        var message = consumer.Consume(stop.Token);
        Console.WriteLine($"{message.Message.Key}: {message.Message.Value}");
        consumer.Commit(message);
    }
}
catch (OperationCanceledException)
{
    consumer.Close();
}` },
    { type: 'p', text: { en: 'If the program crashes after handling and before the commit, the same message comes again. This is **at-least-once** delivery.', gu: 'સંભાળ્યા પછી અને commit પહેલાં program crash થાય તો એ જ message ફરી આવે છે. તેને **at-least-once** delivery કહે છે.' } },
    { type: 'tip', text: { en: 'Need "do this job once by some worker"? Think of a queue. Need "many services read the same history"? Think of a log.', gu: '"આ કામ કોઈ એક worker કરે" જોઈએ? Queue વિચારો. "ઘણી services એક જ history વાંચે" જોઈએ? Log વિચારો.' } },
  ],
  questions: [],
};

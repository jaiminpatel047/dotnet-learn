import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-sqs',
  title: { en: 'Amazon SQS', gu: 'Amazon SQS' },
  summary: { en: 'A managed queue that holds messages safely until your worker is ready to process them.', gu: 'Managed queue જે તમારો worker તૈયાર થાય ત્યાં સુધી messages સુરક્ષિત રાખે છે.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Amazon SQS** (Simple Queue Service) is a message queue run by AWS. A producer **sends** a message, a consumer **receives** it, does the work and then **deletes** it. There is no broker server to install or patch. The general idea of queues is covered in the System Design course; here we look at how SQS behaves.',
        gu: '**Amazon SQS** (Simple Queue Service) AWS ચલાવે તે message queue છે. Producer message **send** કરે છે, consumer તેને **receive** કરી કામ કરે છે અને પછી **delete** કરે છે. કોઈ broker server install કે patch કરવું પડતું નથી. Queue નો સામાન્ય વિચાર System Design course માં છે; અહીં SQS કેવી રીતે વર્તે છે તે જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'It separates the part that accepts work from the part that does it. A rush of orders simply waits in the queue, and a crashed worker loses nothing.',
        gu: 'તે કામ સ્વીકારતા ભાગને કામ કરતા ભાગથી અલગ કરે છે. Orders નો ધસારો queue માં રાહ જુએ છે, અને worker crash થાય તો કંઈ ગુમ થતું નથી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a laundry, a worker takes a bundle from the shelf and puts a "busy" tag on its place. When the washing is done, the slip is torn up. If the worker goes home without finishing, the tag expires and someone else takes the bundle. That tag is the **visibility timeout**.',
        gu: 'Laundry માં worker shelf પરથી પોટલું લે છે અને તેની જગ્યાએ "busy" tag મૂકે છે. ધોવાઈ જાય એટલે ચિઠ્ઠી ફાડી નખાય છે. Worker કામ પૂરું કર્યા વગર ઘરે જાય તો tag ની મુદત પૂરી થાય છે અને બીજો કોઈ પોટલું લે છે. આ tag એટલે **visibility timeout**.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Receiving does **not** remove a message. It only hides it for the visibility timeout (30 seconds by default, at most 12 hours).', gu: 'Receive કરવાથી message **નીકળતો નથી**. તે ફક્ત visibility timeout સુધી છુપાય છે (default 30 seconds, વધુમાં વધુ 12 કલાક).' },
        { en: 'Delete it after success, using the **receipt handle** you got with it.', gu: 'સફળતા પછી સાથે મળેલા **receipt handle** થી તેને delete કરો.' },
        { en: '**Long polling** waits up to 20 seconds for a message, so you make fewer empty calls.', gu: '**Long polling** message માટે 20 seconds સુધી રાહ જુએ છે, એટલે ખાલી calls ઓછા થાય.' },
        { en: 'Unprocessed messages are kept for 4 days by default, up to 14 days. A message can be up to 1 MiB; put big files in S3 and send only the key.', gu: 'Process ન થયેલા messages default 4 દિવસ, વધુમાં વધુ 14 દિવસ રહે છે. Message વધુમાં વધુ 1 MiB નો હોઈ શકે; મોટી files S3 માં મૂકી ફક્ત key મોકલો.' },
        { en: 'After too many failed receives, a message moves to a **dead-letter queue** (DLQ).', gu: 'ઘણી વાર નિષ્ફળ receive પછી message **dead-letter queue** (DLQ) માં ખસે છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: '', gu: '' },
        { en: 'Standard queue', gu: 'Standard queue' },
        { en: 'FIFO queue', gu: 'FIFO queue' },
      ],
      rows: [
        [{ en: 'Order', gu: 'ક્રમ' }, { en: 'Best effort, not guaranteed', gu: 'પ્રયત્ન થાય, ખાતરી નથી' }, { en: 'Kept within one message group', gu: 'એક message group માં જળવાય' }],
        [{ en: 'Duplicates', gu: 'Duplicates' }, { en: 'Possible (at least once)', gu: 'શક્ય (at least once)' }, { en: 'Duplicate sends removed within 5 minutes', gu: '5 મિનિટમાં ફરી મોકલેલા દૂર થાય' }],
        [{ en: 'Throughput', gu: 'Throughput' }, { en: 'Nearly unlimited', gu: 'લગભગ અમર્યાદિત' }, { en: 'Limited, can be raised', gu: 'મર્યાદિત, વધારી શકાય' }],
        [{ en: 'Name', gu: 'નામ' }, { en: 'Any', gu: 'કોઈ પણ' }, { en: 'Must end with `.fifo`', gu: '`.fifo` થી પૂરું થવું જોઈએ' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A visibility timeout shorter than the work takes, so a second worker processes the same message.', gu: 'કામ લે તેના કરતાં ટૂંકો visibility timeout, જેથી બીજો worker એ જ message process કરે.' },
        { en: 'Deleting the message before the work succeeds.', gu: 'કામ સફળ થાય તે પહેલાં message delete કરવો.' },
        { en: 'No dead-letter queue, so a broken message is retried until it expires.', gu: 'Dead-letter queue ન રાખવી, જેથી ખરાબ message મુદત પૂરી થાય ત્યાં સુધી ફરી ફરી અજમાવાય.' },
        { en: 'Expecting one event to reach several services. A queue gives each message to one consumer; use SNS or EventBridge to fan out to several queues.', gu: 'એક event અનેક services ને મળશે એમ માનવું. Queue દરેક message એક consumer ને આપે છે; અનેક queues માં મોકલવા SNS કે EventBridge વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Send and receive with the CLI', gu: 'ઉદાહરણ 1: CLI થી send અને receive' } },
    {
      type: 'p',
      text: {
        en: 'Create a queue, send one message and read it with long polling.',
        gu: 'Queue બનાવો, એક message મોકલો અને long polling થી વાંચો.',
      },
    },
    {
      type: 'code',
      code: `aws sqs create-queue --queue-name shop-emails

QUEUE_URL=https://sqs.ap-south-1.amazonaws.com/111122223333/shop-emails

aws sqs send-message --queue-url $QUEUE_URL \\
  --message-body '{"orderId":"A91"}'

aws sqs receive-message --queue-url $QUEUE_URL --wait-time-seconds 20

# use the ReceiptHandle from the reply
aws sqs delete-message --queue-url $QUEUE_URL \\
  --receipt-handle "<receipt-handle>"`,
    },
    { type: 'h', text: { en: 'Example 2: A .NET producer', gu: 'ઉદાહરણ 2: .NET producer' } },
    {
      type: 'p',
      text: {
        en: 'The API puts the order in the queue and replies at once. It uses the `AWSSDK.SQS` package. The message carries only the data the worker needs.',
        gu: 'API order ને queue માં મૂકી તરત જવાબ આપે છે. તે `AWSSDK.SQS` package વાપરે છે. Message માં worker ને જોઈએ તેટલો જ data હોય છે.',
      },
    },
    {
      type: 'code',
      code: `builder.Services.AddSingleton<IAmazonSQS, AmazonSQSClient>();

app.MapPost("/orders/{orderId}/email", async (string orderId, IAmazonSQS sqs, IConfiguration config) =>
{
    await sqs.SendMessageAsync(new SendMessageRequest
    {
        QueueUrl = config["EmailQueueUrl"],
        MessageBody = JsonSerializer.Serialize(new { orderId }),
    });

    return Results.Accepted();
});`,
    },
    { type: 'h', text: { en: 'Example 3: A .NET worker', gu: 'ઉદાહરણ 3: .NET worker' } },
    {
      type: 'p',
      text: {
        en: 'A background service receives up to 10 messages at a time and deletes each one only after it succeeds. A failed message is left alone, so it appears again after the visibility timeout.',
        gu: 'Background service એક વારમાં 10 સુધી messages લે છે અને દરેકને સફળ થયા પછી જ delete કરે છે. નિષ્ફળ message ને એમ જ રહેવા દેવાય છે, એટલે visibility timeout પછી તે ફરી દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `public class EmailWorker(IAmazonSQS sqs, IConfiguration config, ILogger<EmailWorker> logger)
    : BackgroundService
{
    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        var queueUrl = config["EmailQueueUrl"];

        while (!stoppingToken.IsCancellationRequested)
        {
            var response = await sqs.ReceiveMessageAsync(new ReceiveMessageRequest
            {
                QueueUrl = queueUrl,
                MaxNumberOfMessages = 10,
                WaitTimeSeconds = 20,
            }, stoppingToken);

            foreach (var message in response.Messages ?? [])
            {
                try
                {
                    await SendEmailAsync(message.Body, stoppingToken);
                    await sqs.DeleteMessageAsync(queueUrl, message.ReceiptHandle, stoppingToken);
                }
                catch (Exception ex) when (ex is not OperationCanceledException)
                {
                    logger.LogError(ex, "Message {MessageId} failed", message.MessageId);
                }
            }
        }
    }

    private Task SendEmailAsync(string body, CancellationToken token) =>
        Task.Delay(500, token);
}`,
    },
    { type: 'h', text: { en: 'Example 4: Add a dead-letter queue', gu: 'ઉદાહરણ 4: Dead-letter queue ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'Create a second queue and give the first one a **redrive policy**. Here, a message that was received 5 times without being deleted moves to the DLQ.',
        gu: 'બીજી queue બનાવો અને પહેલીને **redrive policy** આપો. અહીં 5 વાર receive થયો પણ delete ન થયો હોય તે message DLQ માં ખસે છે.',
      },
    },
    {
      type: 'code',
      code: `# create the second queue
aws sqs create-queue --queue-name shop-emails-dlq \\
  --attributes MessageRetentionPeriod=1209600

# attributes.json
{
  "VisibilityTimeout": "180",
  "RedrivePolicy": "{\\"deadLetterTargetArn\\":\\"arn:aws:sqs:ap-south-1:111122223333:shop-emails-dlq\\",\\"maxReceiveCount\\":\\"5\\"}"
}

# apply to the main queue
aws sqs set-queue-attributes \\
  --queue-url https://sqs.ap-south-1.amazonaws.com/111122223333/shop-emails \\
  --attributes file://attributes.json`,
    },
    {
      type: 'p',
      text: {
        en: 'Set an alarm on the DLQ. Fix the cause first, and then move the messages back with the redrive feature.',
        gu: 'DLQ પર alarm રાખો. પહેલાં કારણ સુધારો, પછી redrive સુવિધાથી messages પાછા ખસેડો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Lambda consumer with partial failures', gu: 'ઉદાહરણ 5: અમુક નિષ્ફળતા સંભાળતો Lambda consumer' } },
    {
      type: 'p',
      text: {
        en: 'Lambda can read the queue for you and pass a batch. Turn on `ReportBatchItemFailures` and return only the failed ids, so the good messages are not processed again. Set the queue visibility timeout to at least six times the function timeout. Types come from `Amazon.Lambda.SQSEvents`.',
        gu: 'Lambda તમારા વતી queue વાંચી batch આપી શકે છે. `ReportBatchItemFailures` ચાલુ કરો અને ફક્ત નિષ્ફળ ids પાછા આપો, જેથી સફળ messages ફરી process ન થાય. Queue નો visibility timeout function timeout કરતાં ઓછામાં ઓછો છ ગણો રાખો. Types `Amazon.Lambda.SQSEvents` માંથી આવે છે.',
      },
    },
    {
      type: 'code',
      code: `public async Task<SQSBatchResponse> Handle(SQSEvent sqsEvent, ILambdaContext context)
{
    var failures = new List<SQSBatchResponse.BatchItemFailure>();

    foreach (var message in sqsEvent.Records)
    {
        try
        {
            await SendEmailAsync(message.Body);
        }
        catch (Exception ex)
        {
            context.Logger.LogError($"{message.MessageId} failed: {ex.Message}");
            failures.Add(new SQSBatchResponse.BatchItemFailure
            {
                ItemIdentifier = message.MessageId,
            });
        }
    }

    return new SQSBatchResponse(failures);
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'With a standard queue, always assume a message can arrive twice. Record what you already did, and check it before doing it again.',
        gu: 'Standard queue માં હંમેશા માનો કે message બે વાર આવી શકે. કરી ચૂકેલું કામ નોંધો, અને ફરી કરતાં પહેલાં તપાસો.',
      },
    },
  ],
  questions: [],
};

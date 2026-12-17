import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-lambda',
  title: { en: 'AWS Lambda with .NET', gu: '.NET સાથે AWS Lambda' },
  summary: { en: 'Run C# code when an event happens, without managing any server.', gu: 'કોઈ server સંભાળ્યા વગર, event બને ત્યારે C# code ચલાવો.' },
  difficulty: 'Medium',
  minutes: 24,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**AWS Lambda** runs your **function** when something happens: an HTTP request, a file upload, a queue message or a timer. You upload code. AWS starts as many copies as needed and stops them when the work is over. This style is called **serverless**: servers exist, but you do not manage them.',
        gu: '**AWS Lambda** કંઈક બને ત્યારે તમારું **function** ચલાવે છે: HTTP request, file upload, queue message કે timer. તમે code upload કરો છો. AWS જરૂર પ્રમાણે copies શરૂ કરે છે અને કામ પૂરું થાય એટલે બંધ કરે છે. આ રીતને **serverless** કહે છે: servers હોય છે, પણ તમે તેને સંભાળતા નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A server that waits all day for a few jobs costs money while doing nothing. With Lambda you pay for requests and for the time your code runs. It also scales by itself when a thousand files arrive together.',
        gu: 'થોડાં કામ માટે આખો દિવસ રાહ જોતું server કંઈ ન કરે ત્યારે પણ પૈસા લે છે. Lambda માં તમે requests અને code ચાલે તે સમયના પૈસા આપો છો. હજાર files એકસાથે આવે તો તે જાતે scale થાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A taxi compared with owning a car. You call a taxi only when you travel and pay for that trip. If twenty people need to travel, twenty taxis come. The first taxi takes a few minutes to arrive, which is like a **cold start**.',
        gu: 'પોતાની car ની સામે taxi. મુસાફરી કરવી હોય ત્યારે જ taxi બોલાવો અને તે trip ના પૈસા આપો. વીસ લોકોને જવું હોય તો વીસ taxi આવે. પહેલી taxi ને આવતાં થોડી વાર લાગે છે, જે **cold start** જેવું છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The **handler** is the method Lambda calls. It receives the event and a context object.', gu: '**Handler** એ method છે જેને Lambda call કરે છે. તેને event અને context object મળે છે.' },
        { en: 'Lambda creates an **execution environment**. Creating a new one adds delay: the cold start.', gu: 'Lambda **execution environment** બનાવે છે. નવું બનાવવામાં વાર લાગે છે: આ cold start છે.' },
        { en: 'A warm environment is reused for later events. One environment handles one event at a time (in the standard model).', gu: 'ગરમ (warm) environment પછીના events માટે ફરી વપરાય છે. સામાન્ય model માં એક environment એક સમયે એક event સંભાળે છે.' },
        { en: 'The **execution role** (IAM) says which AWS resources the function may use.', gu: '**Execution role** (IAM) નક્કી કરે છે કે function કયા AWS resources વાપરી શકે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Limit (standard function)', gu: 'મર્યાદા (સામાન્ય function)' },
        { en: 'Value', gu: 'કિંમત' },
      ],
      rows: [
        [{ en: 'Longest run', gu: 'સૌથી લાંબો run' }, { en: '30 minutes', gu: '30 minutes' }],
        [{ en: 'Memory (CPU grows with it)', gu: 'Memory (CPU તેની સાથે વધે છે)' }, { en: '128 MB to 10,240 MB', gu: '128 MB થી 10,240 MB' }],
        [{ en: 'Request and response, direct call', gu: 'સીધા call માં request અને response' }, { en: '6 MB each', gu: 'દરેક 6 MB' }],
        [{ en: 'Event sent without waiting (async)', gu: 'રાહ જોયા વગર મોકલેલો event (async)' }, { en: '1 MB', gu: '1 MB' }],
        [{ en: 'Concurrent runs per Region', gu: 'Region દીઠ એકસાથે runs' }, { en: '1,000 by default, lower on new accounts', gu: 'Default 1,000, નવા accounts માં ઓછા' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'These limits can change, so check the Lambda quotas page. Lambda suits short, event-driven work. A long-running service with steady traffic is often simpler and cheaper on containers.',
        gu: 'આ મર્યાદાઓ બદલાઈ શકે, એટલે Lambda quotas page જુઓ. Lambda ટૂંકા, event આધારિત કામ માટે સારું છે. સતત traffic વાળી લાંબો સમય ચાલતી service ઘણી વાર containers પર સરળ અને સસ્તી પડે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Keeping user data in a static field. The next event may reuse the same environment and see it.', gu: 'Static field માં user નો data રાખવો. આગલો event એ જ environment વાપરી તે જોઈ શકે.' },
        { en: 'Assuming an event arrives only once. Make the function **idempotent**.', gu: 'Event એક જ વાર આવશે એમ માનવું. Function ને **idempotent** બનાવો.' },
        { en: 'A function that writes into the same place that triggers it, making an endless and costly loop.', gu: 'Function ને trigger કરતી જ જગ્યાએ લખવું, જેથી અંત વગરનો અને મોંઘો loop બને.' },
        { en: 'Thousands of environments each opening database connections. Limit concurrency or use RDS Proxy.', gu: 'હજારો environments નું database connections ખોલવું. Concurrency મર્યાદિત કરો કે RDS Proxy વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The smallest handler', gu: 'ઉદાહરણ 1: સૌથી નાનું handler' } },
    {
      type: 'p',
      text: {
        en: 'A class library with one public method. The `LambdaSerializer` attribute turns incoming JSON into your C# types. It needs the `Amazon.Lambda.Core` and `Amazon.Lambda.Serialization.SystemTextJson` packages.',
        gu: 'એક public method વાળી class library. `LambdaSerializer` attribute આવતા JSON ને તમારા C# types માં ફેરવે છે. તેને `Amazon.Lambda.Core` અને `Amazon.Lambda.Serialization.SystemTextJson` packages જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `using Amazon.Lambda.Core;

[assembly: LambdaSerializer(typeof(Amazon.Lambda.Serialization.SystemTextJson.DefaultLambdaJsonSerializer))]

namespace Shop.Functions;

public record Order(string OrderId, decimal Amount);

public class Function
{
    public string Handle(Order order, ILambdaContext context)
    {
        context.Logger.LogInformation($"Order {order.OrderId} received");
        return $"Accepted {order.OrderId} for {order.Amount}";
    }
}`,
    },
    { type: 'h', text: { en: 'Example 2: Create, deploy and test', gu: 'ઉદાહરણ 2: બનાવો, deploy કરો અને ચકાસો' } },
    {
      type: 'p',
      text: {
        en: 'AWS provides project templates and a `dotnet lambda` tool. The managed runtime for .NET 10 is called `dotnet10`. The handler name is `Assembly::Namespace.Class::Method`.',
        gu: 'AWS project templates અને `dotnet lambda` tool આપે છે. .NET 10 નું managed runtime `dotnet10` કહેવાય છે. Handler નું નામ `Assembly::Namespace.Class::Method` હોય છે.',
      },
    },
    {
      type: 'code',
      code: `dotnet new install Amazon.Lambda.Templates
dotnet tool install -g Amazon.Lambda.Tools

dotnet new lambda.EmptyFunction --name Shop.Functions

# after writing the code, from the project folder
dotnet lambda deploy-function shop-orders \\
  --function-runtime dotnet10 \\
  --function-memory-size 512 \\
  --function-timeout 30 \\
  --function-handler "Shop.Functions::Shop.Functions.Function::Handle" \\
  --function-role arn:aws:iam::111122223333:role/shop-orders-role

dotnet lambda invoke-function shop-orders \\
  --payload '{"OrderId":"A91","Amount":450}'`,
      output: `"Accepted A91 for 450"`,
    },
    {
      type: 'p',
      text: {
        en: 'The output is a sample and the real command also prints log lines. The account number and role are placeholders.',
        gu: 'Output માત્ર sample છે અને ખરો command log lines પણ print કરે છે. Account number અને role placeholders છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Reuse work between events', gu: 'ઉદાહરણ 3: Events વચ્ચે કામ ફરી વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'Create SDK clients once, outside the handler. A warm environment reuses them, so later calls are faster. Read settings from environment variables, and pass identifiers per event, never through static fields.',
        gu: 'SDK clients handler ની બહાર એક જ વાર બનાવો. Warm environment તેને ફરી વાપરે છે, એટલે પછીના calls ઝડપી થાય છે. Settings environment variables માંથી વાંચો, અને identifiers દરેક event સાથે મોકલો, static fields થી નહીં.',
      },
    },
    {
      type: 'code',
      code: `public class Function
{
    private static readonly AmazonDynamoDBClient Db = new();

    private static readonly string TableName =
        Environment.GetEnvironmentVariable("ORDERS_TABLE")
        ?? throw new InvalidOperationException("ORDERS_TABLE is not set");

    public async Task Handle(Order order, ILambdaContext context)
    {
        await Db.PutItemAsync(TableName, new Dictionary<string, AttributeValue>
        {
            ["PK"] = new() { S = order.OrderId },
            ["amount"] = new() { N = order.Amount.ToString(CultureInfo.InvariantCulture) },
        });

        context.Logger.LogInformation(
            $"Saved {order.OrderId}, time left {context.RemainingTime.TotalSeconds:F0}s");
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'For shorter cold starts you can give the function more memory, keep the package small, or use features such as SnapStart, provisioned concurrency or Native AOT. Measure before you choose.',
        gu: 'Cold start ટૂંકો કરવા function ને વધુ memory આપો, package નાનું રાખો, અથવા SnapStart, provisioned concurrency કે Native AOT જેવી સુવિધા વાપરો. પસંદ કરતાં પહેલાં માપો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Answer an HTTP request', gu: 'ઉદાહરણ 4: HTTP request નો જવાબ આપો' } },
    {
      type: 'p',
      text: {
        en: 'Behind an API Gateway HTTP API or a function URL, the event describes the request and you return a status, headers and body. These types are in `Amazon.Lambda.APIGatewayEvents`. Require authentication on any public address.',
        gu: 'API Gateway HTTP API કે function URL ની પાછળ, event request નું વર્ણન કરે છે અને તમે status, headers તથા body પાછાં આપો છો. આ types `Amazon.Lambda.APIGatewayEvents` માં છે. દરેક public address પર authentication ફરજિયાત રાખો.',
      },
    },
    {
      type: 'code',
      code: `public APIGatewayHttpApiV2ProxyResponse Handle(
    APIGatewayHttpApiV2ProxyRequest request, ILambdaContext context)
{
    var name = "guest";

    if (request.QueryStringParameters?.TryGetValue("name", out var value) == true)
    {
        name = value;
    }

    return new APIGatewayHttpApiV2ProxyResponse
    {
        StatusCode = 200,
        Headers = new Dictionary<string, string> { ["content-type"] = "application/json" },
        Body = JsonSerializer.Serialize(new { message = $"Hello {name}" }),
    };
}`,
    },
    { type: 'h', text: { en: 'Example 5: React to a file upload', gu: 'ઉદાહરણ 5: File upload પર કામ કરો' } },
    {
      type: 'p',
      text: {
        en: 'When a CSV file lands in an S3 bucket, the function counts its rows and stores a small report. The result goes to a **different** bucket, so the function cannot trigger itself. Types come from `Amazon.Lambda.S3Events` and `AWSSDK.S3`.',
        gu: 'S3 bucket માં CSV file આવે ત્યારે function તેની rows ગણી નાનો report સાચવે છે. પરિણામ **અલગ** bucket માં જાય છે, એટલે function પોતાને trigger કરી શકતું નથી. Types `Amazon.Lambda.S3Events` અને `AWSSDK.S3` માંથી આવે છે.',
      },
    },
    {
      type: 'code',
      code: `private static readonly AmazonS3Client S3 = new();

public async Task Handle(S3Event s3Event, ILambdaContext context)
{
    var reportBucket = Environment.GetEnvironmentVariable("REPORT_BUCKET");

    foreach (var record in s3Event.Records)
    {
        var bucket = record.S3.Bucket.Name;
        var key = WebUtility.UrlDecode(record.S3.Object.Key);

        using var file = await S3.GetObjectAsync(bucket, key);
        using var reader = new StreamReader(file.ResponseStream);

        var lines = 0;
        while (await reader.ReadLineAsync() is not null)
        {
            lines++;
        }

        await S3.PutObjectAsync(new PutObjectRequest
        {
            BucketName = reportBucket,
            Key = $"{key}.report.txt",
            ContentBody = $"Data rows: {Math.Max(0, lines - 1)}",
        });
    }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'Running the same upload twice just writes the same report again. That is an easy kind of idempotency: build the output name from the input name.',
        gu: 'એ જ upload બે વાર ચાલે તો એ જ report ફરી લખાય છે. Idempotency ની આ સરળ રીત છે: output નું નામ input ના નામ પરથી બનાવો.',
      },
    },
  ],
  questions: [],
};

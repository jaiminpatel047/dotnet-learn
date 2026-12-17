import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-cloudwatch',
  title: { en: 'Amazon CloudWatch', gu: 'Amazon CloudWatch' },
  summary: { en: 'Collect metrics and logs from AWS, draw them, and get warned when something goes wrong.', gu: 'AWS માંથી metrics અને logs ભેગા કરો, તેને જુઓ, અને કંઈ ખોટું થાય ત્યારે ચેતવણી મેળવો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**CloudWatch** is the monitoring service of AWS. It stores **metrics** (numbers over time, such as CPU use), **logs** (text written by your programs), **alarms** (rules that watch a metric) and **dashboards** (pages of graphs). Many AWS services send metrics to it without any setup.',
        gu: '**CloudWatch** AWS ની monitoring service છે. તે **metrics** (સમય સાથે બદલાતી સંખ્યાઓ, જેમ કે CPU વપરાશ), **logs** (programs એ લખેલું લખાણ), **alarms** (metric પર નજર રાખતા નિયમો) અને **dashboards** (graphs નાં pages) સાચવે છે. ઘણી AWS services કોઈ setup વગર તેને metrics મોકલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without monitoring, customers tell you that the site is down. With it, you see the error count rising, get a message, and search the logs to find the reason.',
        gu: 'Monitoring વગર ગ્રાહકો તમને કહે છે કે site બંધ છે. તે હોય તો તમને error ની સંખ્યા વધતી દેખાય, સંદેશ મળે, અને કારણ શોધવા logs તપાસો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A car dashboard shows speed and fuel (metrics). The low fuel light warns you (alarm). The service book records what happened (logs).',
        gu: 'Car નું dashboard speed અને fuel બતાવે છે (metrics). ઓછા fuel ની light ચેતવે છે (alarm). Service book માં શું થયું તે નોંધાય છે (logs).',
      },
    },
    { type: 'h', text: { en: 'The building blocks', gu: 'મૂળ ઘટકો' } },
    {
      type: 'table',
      head: [
        { en: 'Term', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'Namespace', gu: 'Namespace' }, { en: 'A folder for metrics.', gu: 'Metrics નું folder.' }, { en: '`AWS/Lambda`, `Shop`', gu: '`AWS/Lambda`, `Shop`' }],
        [{ en: 'Dimension', gu: 'Dimension' }, { en: 'A name and value that identify one series.', gu: 'એક series ઓળખાવતું નામ અને value.' }, { en: '`FunctionName=shop-orders`', gu: '`FunctionName=shop-orders`' }],
        [{ en: 'Statistic', gu: 'Statistic' }, { en: 'How points in a period are combined.', gu: 'એક period ના points કેવી રીતે જોડવા.' }, { en: 'Sum, Average, p95', gu: 'Sum, Average, p95' }],
        [{ en: 'Log group', gu: 'Log group' }, { en: 'Logs of one application, with shared settings.', gu: 'એક application ના logs, સરખી settings સાથે.' }, { en: '`/aws/lambda/shop-orders`', gu: '`/aws/lambda/shop-orders`' }],
        [{ en: 'Alarm state', gu: 'Alarm state' }, { en: 'What the alarm currently says.', gu: 'Alarm હાલ શું કહે છે.' }, { en: 'OK, ALARM, INSUFFICIENT_DATA', gu: 'OK, ALARM, INSUFFICIENT_DATA' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: 'Averages hide slow users. **p95** is the value that 95 percent of requests are faster than.', gu: 'Average ધીમા users ને છુપાવે છે. **p95** એ એવી કિંમત છે જેનાથી 95 ટકા requests ઝડપી હોય.' },
        { en: 'Older metric points are combined into bigger steps, and metric data is kept for up to 15 months.', gu: 'જૂના metric points મોટા ગાળામાં ભેગા થાય છે, અને metric data વધુમાં વધુ 15 મહિના રહે છે.' },
        { en: 'Logs are kept **forever** unless you set a retention period. You pay for that storage.', gu: 'તમે retention period ન આપો ત્યાં સુધી logs **કાયમ** રહે છે. તે storage ના પૈસા લાગે છે.' },
        { en: 'EC2 does not send memory or disk space usage by default. Install the CloudWatch agent for those.', gu: 'EC2 default રીતે memory કે disk space નો વપરાશ મોકલતું નથી. તે માટે CloudWatch agent install કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Logging passwords, tokens or personal data. Logs are read by many people.', gu: 'Passwords, tokens કે વ્યક્તિગત data log કરવો. Logs ઘણા લોકો વાંચે છે.' },
        { en: 'So many alarms that everyone ignores them. Alert on what users feel: errors and slowness.', gu: 'એટલા બધા alarms કે સૌ અવગણે. User ને અસર કરે તેના પર ચેતવણી રાખો: errors અને ધીમાપણું.' },
        { en: 'A metric dimension with a user id or order id. Every new value creates a separate billed metric.', gu: 'User id કે order id વાળું metric dimension. દરેક નવી value અલગ, પૈસા લાગતું metric બનાવે છે.' },
        { en: 'Creating an alarm and never testing that the message really arrives.', gu: 'Alarm બનાવીને સંદેશ ખરેખર પહોંચે છે કે નહીં તે કદી ન ચકાસવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Read a metric', gu: 'ઉદાહરણ 1: Metric વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Count the errors of one Lambda function, in 5 minute steps, for one hour.',
        gu: 'એક Lambda function ની errors એક કલાક માટે 5 મિનિટના ગાળામાં ગણો.',
      },
    },
    {
      type: 'code',
      code: `aws cloudwatch get-metric-statistics \\
  --namespace AWS/Lambda \\
  --metric-name Errors \\
  --dimensions Name=FunctionName,Value=shop-orders \\
  --start-time 2026-12-15T09:00:00Z \\
  --end-time 2026-12-15T10:00:00Z \\
  --period 300 \\
  --statistics Sum`,
    },
    { type: 'h', text: { en: 'Example 2: Write structured logs from .NET', gu: 'ઉદાહરણ 2: .NET થી structured logs લખો' } },
    {
      type: 'p',
      text: {
        en: 'JSON logs can be searched by field. Use placeholders such as `{OrderId}` instead of joining strings, so the value is kept as its own field. On containers and Lambda, what is written to the console can be sent to CloudWatch Logs.',
        gu: 'JSON logs ને field પ્રમાણે શોધી શકાય. Strings જોડવાને બદલે `{OrderId}` જેવા placeholders વાપરો, જેથી value પોતાના field તરીકે રહે. Containers અને Lambda માં console પર લખેલું CloudWatch Logs માં મોકલી શકાય છે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);

builder.Logging.ClearProviders();
builder.Logging.AddJsonConsole();

var app = builder.Build();

app.MapPost("/orders/{orderId}", (string orderId, ILogger<Program> logger) =>
{
    var watch = System.Diagnostics.Stopwatch.StartNew();

    logger.LogInformation("Order {OrderId} saved in {ElapsedMs} ms", orderId, watch.ElapsedMilliseconds);

    return Results.Accepted();
});

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 3: Search logs with Logs Insights', gu: 'ઉદાહરણ 3: Logs Insights થી logs શોધો' } },
    {
      type: 'p',
      text: {
        en: '**Logs Insights** is a query language for log groups. Run a query in the console and choose a time range. A narrow range scans less data and costs less.',
        gu: '**Logs Insights** log groups માટેની query language છે. Console માં query ચલાવો અને સમયગાળો પસંદ કરો. ટૂંકો ગાળો ઓછો data તપાસે છે અને ઓછો ખર્ચ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `# latest 20 errors
fields @timestamp, @message
| filter @message like /(?i)error|exception/
| sort @timestamp desc
| limit 20

# errors counted every 5 minutes
filter @message like /(?i)error|exception/
| stats count(*) as errors by bin(5m)

# slowest orders, using fields of the JSON logs
filter State.ElapsedMs > 500
| fields @timestamp, State.OrderId, State.ElapsedMs
| sort State.ElapsedMs desc`,
    },
    { type: 'h', text: { en: 'Example 4: Alarm and email', gu: 'ઉદાહરણ 4: Alarm અને email' } },
    {
      type: 'p',
      text: {
        en: 'An alarm sends to an **SNS topic**, and the topic sends the email. Here it fires when there are 5 or more errors in each of 2 periods of 5 minutes. The email address must confirm the subscription.',
        gu: 'Alarm **SNS topic** ને મોકલે છે, અને topic email મોકલે છે. અહીં 5 મિનિટના 2 periods માંથી દરેકમાં 5 કે વધુ errors હોય ત્યારે alarm વાગે છે. Email address એ subscription confirm કરવું પડે.',
      },
    },
    {
      type: 'code',
      code: `aws sns create-topic --name shop-alerts

aws sns subscribe \\
  --topic-arn arn:aws:sns:ap-south-1:111122223333:shop-alerts \\
  --protocol email --notification-endpoint team@example.com

aws cloudwatch put-metric-alarm \\
  --alarm-name shop-orders-errors \\
  --namespace AWS/Lambda --metric-name Errors \\
  --dimensions Name=FunctionName,Value=shop-orders \\
  --statistic Sum --period 300 --evaluation-periods 2 \\
  --threshold 5 --comparison-operator GreaterThanOrEqualToThreshold \\
  --treat-missing-data notBreaching \\
  --alarm-actions arn:aws:sns:ap-south-1:111122223333:shop-alerts

aws logs put-retention-policy \\
  --log-group-name /aws/lambda/shop-orders --retention-in-days 30`,
    },
    {
      type: 'p',
      text: {
        en: '`notBreaching` means that a quiet period with no data counts as healthy. The last command keeps logs for 30 days only.',
        gu: '`notBreaching` એટલે data વગરનો શાંત સમય સ્વસ્થ ગણાય. છેલ્લો command logs ફક્ત 30 દિવસ રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Your own business metric', gu: 'ઉદાહરણ 5: તમારું પોતાનું business metric' } },
    {
      type: 'p',
      text: {
        en: 'The **Embedded Metric Format** (EMF) is a special JSON log line. When it reaches CloudWatch Logs from Lambda, CloudWatch creates the metric from it. The program below only prints the line, so you can run it on your computer.',
        gu: '**Embedded Metric Format** (EMF) એ ખાસ JSON log line છે. Lambda માંથી તે CloudWatch Logs માં પહોંચે ત્યારે CloudWatch તેમાંથી metric બનાવે છે. નીચેનો program ફક્ત line print કરે છે, એટલે તમારા computer પર ચલાવી શકાય.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json.Nodes;

var line = new JsonObject
{
    ["_aws"] = new JsonObject
    {
        ["Timestamp"] = 1765792800000,
        ["CloudWatchMetrics"] = new JsonArray(new JsonObject
        {
            ["Namespace"] = "Shop",
            ["Dimensions"] = new JsonArray(new JsonArray("Service")),
            ["Metrics"] = new JsonArray(new JsonObject { ["Name"] = "OrderValue", ["Unit"] = "None" }),
        }),
    },
    ["Service"] = "orders",
    ["OrderValue"] = 450,
    ["OrderId"] = "A91",
};

Console.WriteLine(line.ToJsonString());`,
      output: `{"_aws":{"Timestamp":1765792800000,"CloudWatchMetrics":[{"Namespace":"Shop","Dimensions":[["Service"]],"Metrics":[{"Name":"OrderValue","Unit":"None"}]}]},"Service":"orders","OrderValue":450,"OrderId":"A91"}`,
    },
    {
      type: 'p',
      text: {
        en: '`Service` is a dimension. `OrderId` is only a searchable field, so it does not create new metrics. In real code use the current time in milliseconds for `Timestamp`.',
        gu: '`Service` dimension છે. `OrderId` ફક્ત શોધી શકાય તેવું field છે, એટલે તે નવાં metrics બનાવતું નથી. ખરા code માં `Timestamp` માટે હાલનો સમય milliseconds માં આપો.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Start with four things for each service: request count, error count, latency (p95) and one business number such as orders.',
        gu: 'દરેક service માટે ચાર વસ્તુથી શરૂ કરો: request ની સંખ્યા, error ની સંખ્યા, latency (p95) અને orders જેવો એક business આંકડો.',
      },
    },
  ],
  questions: [],
};

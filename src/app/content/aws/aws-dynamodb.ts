import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-dynamodb',
  title: { en: 'Amazon DynamoDB', gu: 'Amazon DynamoDB' },
  summary: { en: 'A fully managed NoSQL database that finds items very fast by their key.', gu: 'પૂરેપૂરું managed NoSQL database, જે key થી items બહુ ઝડપથી શોધે છે.' },
  difficulty: 'Hard',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**DynamoDB** is a serverless key-value and document database. There is no server for you to size or patch. You create **tables** that hold **items** (like rows), and each item has **attributes** (like columns). Apart from the key, two items in one table may have different attributes.',
        gu: '**DynamoDB** serverless key-value અને document database છે. તમારે કોઈ server નું માપ નક્કી કરવું કે patch કરવું પડતું નથી. તમે **items** (rows જેવા) રાખતાં **tables** બનાવો છો, અને દરેક item માં **attributes** (columns જેવા) હોય છે. Key સિવાય, એક જ table ના બે items માં અલગ attributes હોઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A relational database on one server has a limit. DynamoDB spreads a table over many **partitions**, so it keeps answering in a few milliseconds as data and traffic grow. The price of this is that you cannot join tables, and you must think about your queries before you design the keys.',
        gu: 'એક server પરના relational database ની મર્યાદા હોય છે. DynamoDB table ને ઘણા **partitions** માં વહેંચે છે, એટલે data અને traffic વધે તો પણ થોડા milliseconds માં જવાબ આપે છે. તેની કિંમત એ છે કે tables join ન થાય, અને keys design કરતાં પહેલાં queries વિચારવી પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a post office with numbered boxes, the clerk goes straight to box 4127 and picks the letters, already arranged by date. But if you ask "which letters are from Surat?", someone must open every box.',
        gu: 'નંબર વાળાં ખાનાં ધરાવતી post office માં clerk સીધો ખાના નંબર 4127 પર જઈ તારીખ પ્રમાણે ગોઠવેલા પત્રો લઈ લે છે. પણ તમે પૂછો કે "Surat થી કયા પત્રો આવ્યા?" તો કોઈએ દરેક ખાનું ખોલવું પડે.',
      },
    },
    { type: 'h', text: { en: 'How keys work', gu: 'Keys કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Term', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Partition key', gu: 'Partition key' }, { en: 'Decides which partition stores the item. You must give it in every query.', gu: 'Item કયા partition માં રહેશે તે નક્કી કરે છે. દરેક query માં આપવી જ પડે.' }],
        [{ en: 'Sort key', gu: 'Sort key' }, { en: 'Optional. Orders items that share a partition key, and allows ranges.', gu: 'વૈકલ્પિક. એક જ partition key વાળા items ને ક્રમમાં રાખે છે અને range શોધવા દે છે.' }],
        [{ en: 'Global secondary index', gu: 'Global secondary index' }, { en: 'A second copy organised by other keys, for another kind of question. Its reads are eventually consistent.', gu: 'બીજા પ્રકારના પ્રશ્ન માટે બીજી keys પ્રમાણે ગોઠવેલી copy. તેના reads eventually consistent હોય છે.' }],
        [{ en: 'Query', gu: 'Query' }, { en: 'Reads one partition. Fast and cheap.', gu: 'એક partition વાંચે છે. ઝડપી અને સસ્તું.' }],
        [{ en: 'Scan', gu: 'Scan' }, { en: 'Reads the whole table. Slow and costly on big tables.', gu: 'આખું table વાંચે છે. મોટા table પર ધીમું અને મોંઘું.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'By default a read is **eventually consistent**: just after a write it may return old data. You can ask for a **strongly consistent** read from the table, which costs double. For capacity, **on-demand** mode charges per request and is the recommended default. **Provisioned** mode suits steady, predictable traffic.',
        gu: 'Default રીતે read **eventually consistent** હોય છે: write પછી તરત તે જૂનો data આપી શકે. Table પાસે **strongly consistent** read માંગી શકાય, જેનો ખર્ચ બમણો છે. Capacity માટે **on-demand** mode દરેક request પ્રમાણે પૈસા લે છે અને ભલામણ કરાયેલો default છે. **Provisioned** mode સ્થિર, અનુમાન કરી શકાય તેવા traffic માટે સારો છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'One item can be at most 400 KB, including attribute names.', gu: 'એક item attribute નામો સહિત વધુમાં વધુ 400 KB નો હોઈ શકે.' },
        { en: 'One `Query` or `Scan` call returns at most 1 MB. Use `LastEvaluatedKey` to get the next page.', gu: 'એક `Query` કે `Scan` call વધુમાં વધુ 1 MB આપે છે. આગલું page મેળવવા `LastEvaluatedKey` વાપરો.' },
        { en: 'Good fit: sessions, carts, device data, game scores, anything read by a known key.', gu: 'સારો ઉપયોગ: sessions, carts, device data, game scores, જે કંઈ જાણીતી key થી વંચાય.' },
        { en: 'Poor fit: reports with many joins, or questions you cannot predict.', gu: 'નબળો ઉપયોગ: ઘણા joins વાળા reports, કે અગાઉથી ન ધારી શકાય તેવા પ્રશ્નો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A **hot partition**: a key such as `status` or today\'s date sends most traffic to one place. Choose a key with many different values.', gu: '**Hot partition**: `status` કે આજની તારીખ જેવી key મોટો ભાગનો traffic એક જ જગ્યાએ મોકલે છે. ઘણી જુદી values વાળી key પસંદ કરો.' },
        { en: 'Using `Scan` with a filter and thinking it is cheap. You pay for everything read, not only for what is returned.', gu: 'Filter સાથે `Scan` વાપરી તેને સસ્તું માનવું. પાછું મળે તેના નહીં, પણ વંચાય તે બધાના પૈસા લાગે છે.' },
        { en: 'Copying a relational design with one table per entity and then wanting joins.', gu: 'દરેક entity માટે એક table વાળી relational design નકલ કરીને પછી joins ઇચ્છવા.' },
        { en: 'Read, change in code, then write back. Two users can overwrite each other. Use a condition.', gu: 'વાંચવું, code માં બદલવું અને પાછું લખવું. બે users એકબીજાનો data ભૂંસી શકે. Condition વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Plan the keys', gu: 'ઉદાહરણ 1: Keys ની યોજના' } },
    {
      type: 'p',
      text: {
        en: 'The question is "show the orders of one customer, newest first". So the customer is the partition key and the order date starts the sort key.',
        gu: 'પ્રશ્ન છે "એક ગ્રાહકના orders બતાવો, નવા પહેલાં". એટલે ગ્રાહક partition key બને છે અને sort key order ની તારીખથી શરૂ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `Table: Shop

PK (partition key)   SK (sort key)            other attributes
CUSTOMER#17          PROFILE                  name=Asha, city=Surat
CUSTOMER#17          ORDER#2026-11-02#A91     total=450, status=paid
CUSTOMER#17          ORDER#2026-12-09#B15     total=900, status=new
CUSTOMER#42          PROFILE                  name=Ravi
CUSTOMER#42          ORDER#2026-12-01#C07     total=120, status=paid
PRODUCT#pen          STOCK                    quantity=30`,
    },
    { type: 'h', text: { en: 'Example 2: Create the table', gu: 'ઉદાહરણ 2: Table બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Only the key attributes are declared. `S` means string. `PAY_PER_REQUEST` is on-demand mode.',
        gu: 'ફક્ત key attributes જ જાહેર કરવાના છે. `S` એટલે string. `PAY_PER_REQUEST` એટલે on-demand mode.',
      },
    },
    {
      type: 'code',
      code: `aws dynamodb create-table \\
  --table-name Shop \\
  --attribute-definitions AttributeName=PK,AttributeType=S AttributeName=SK,AttributeType=S \\
  --key-schema AttributeName=PK,KeyType=HASH AttributeName=SK,KeyType=RANGE \\
  --billing-mode PAY_PER_REQUEST

aws dynamodb wait table-exists --table-name Shop`,
    },
    { type: 'h', text: { en: 'Example 3: Write and read one item', gu: 'ઉદાહરણ 3: એક item લખો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'This uses the `AWSSDK.DynamoDBv2` package. The condition stops `PutItem` from silently replacing an order that already exists. Numbers are sent as text in the `N` field.',
        gu: 'અહીં `AWSSDK.DynamoDBv2` package વપરાય છે. Condition પહેલેથી હોય તેવા order ને `PutItem` ચૂપચાપ બદલી ન નાખે તે જોવે છે. Numbers `N` field માં text તરીકે મોકલાય છે.',
      },
    },
    {
      type: 'code',
      code: `using Amazon.DynamoDBv2;
using Amazon.DynamoDBv2.Model;

using var client = new AmazonDynamoDBClient();

var key = new Dictionary<string, AttributeValue>
{
    ["PK"] = new() { S = "CUSTOMER#17" },
    ["SK"] = new() { S = "ORDER#2026-12-15#D22" },
};

try
{
    await client.PutItemAsync(new PutItemRequest
    {
        TableName = "Shop",
        Item = new Dictionary<string, AttributeValue>(key)
        {
            ["total"] = new() { N = "650" },
            ["status"] = new() { S = "new" },
        },
        ConditionExpression = "attribute_not_exists(PK)",
    });
}
catch (ConditionalCheckFailedException)
{
    Console.WriteLine("This order already exists");
}

var response = await client.GetItemAsync(new GetItemRequest
{
    TableName = "Shop",
    Key = key,
    ConsistentRead = true,
});

Console.WriteLine(response.Item["total"].N);`,
    },
    {
      type: 'p',
      text: {
        en: 'The client finds credentials from the environment, for example the role of the Lambda function or server. Never put access keys in the code.',
        gu: 'Client credentials environment માંથી મેળવે છે, જેમ કે Lambda function કે server ના role માંથી. Access keys કદી code માં ન લખો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Query with pages', gu: 'ઉદાહરણ 4: Pages સાથે query' } },
    {
      type: 'p',
      text: {
        en: 'Get all 2026 orders of one customer, newest first. The loop follows `LastEvaluatedKey` until there are no more pages.',
        gu: 'એક ગ્રાહકના 2026 ના બધા orders નવા પહેલાં મેળવો. Loop pages પૂરાં થાય ત્યાં સુધી `LastEvaluatedKey` ને અનુસરે છે.',
      },
    },
    {
      type: 'code',
      code: `var request = new QueryRequest
{
    TableName = "Shop",
    KeyConditionExpression = "PK = :pk AND begins_with(SK, :prefix)",
    ExpressionAttributeValues = new Dictionary<string, AttributeValue>
    {
        [":pk"] = new() { S = "CUSTOMER#17" },
        [":prefix"] = new() { S = "ORDER#2026-" },
    },
    ScanIndexForward = false,
};

do
{
    var page = await client.QueryAsync(request);

    foreach (var item in page.Items ?? [])
    {
        Console.WriteLine(item["SK"].S);
    }

    request.ExclusiveStartKey = page.LastEvaluatedKey;
}
while (request.ExclusiveStartKey is { Count: > 0 });`,
    },
    { type: 'h', text: { en: 'Example 5: Sell stock safely', gu: 'ઉદાહરણ 5: સુરક્ષિત રીતે stock વેચો' } },
    {
      type: 'p',
      text: {
        en: 'Many buyers may order the last pens at the same moment. The update and the check happen as one step on the server, so the stock can never go below zero.',
        gu: 'ઘણા ખરીદદારો એક જ ક્ષણે છેલ્લી pens order કરી શકે. Update અને તપાસ server પર એક જ પગલામાં થાય છે, એટલે stock કદી શૂન્યથી નીચે જતો નથી.',
      },
    },
    {
      type: 'code',
      code: `async Task<bool> TryBuyAsync(string productId, int quantity)
{
    try
    {
        await client.UpdateItemAsync(new UpdateItemRequest
        {
            TableName = "Shop",
            Key = new Dictionary<string, AttributeValue>
            {
                ["PK"] = new() { S = $"PRODUCT#{productId}" },
                ["SK"] = new() { S = "STOCK" },
            },
            UpdateExpression = "SET quantity = quantity - :q",
            ConditionExpression = "quantity >= :q",
            ExpressionAttributeValues = new Dictionary<string, AttributeValue>
            {
                [":q"] = new() { N = quantity.ToString() },
            },
        });
        return true;
    }
    catch (ConditionalCheckFailedException)
    {
        return false;
    }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'Write down every question the application will ask before you create the table. In DynamoDB the queries come first and the design follows.',
        gu: 'Table બનાવતાં પહેલાં application પૂછશે તે દરેક પ્રશ્ન લખી લો. DynamoDB માં queries પહેલાં આવે છે અને design તેની પાછળ.',
      },
    },
  ],
  questions: [],
};

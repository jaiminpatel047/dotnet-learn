import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-idempotency',
  title: { en: 'Idempotency', gu: 'Idempotency (ફરી કરવું સલામત)' },
  summary: { en: 'Make sure that doing the same request twice has the same effect as doing it once.', gu: 'એક જ request બે વાર થાય તો પણ અસર એક વાર જેટલી જ રહે તેની ખાતરી કરો.' },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An operation is **idempotent** when repeating it does not change the result after the first time. "Set the status to paid" is idempotent. "Add 100 to the balance" is not.',
        gu: 'કોઈ operation ને ફરી કરવાથી પહેલી વાર પછી પરિણામ ન બદલાય તો તે **idempotent** છે. "Status ને paid કરો" idempotent છે. "Balance માં 100 ઉમેરો" નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'When a response is lost, the client cannot know whether the work was done. It retries. Without protection the customer pays twice.',
        gu: 'Response ખોવાઈ જાય ત્યારે client ને ખબર પડતી નથી કે કામ થયું કે નહીં. તે ફરી પ્રયાસ કરે છે. રક્ષણ ન હોય તો ગ્રાહકના પૈસા બે વાર કપાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Pressing the lift button five times still calls the lift once. Adding a spoon of sugar five times gives a very sweet tea. The button is idempotent, the spoon is not.',
        gu: 'Lift નું button પાંચ વાર દબાવો તો પણ lift એક જ વાર બોલાવાય છે. ખાંડની ચમચી પાંચ વાર નાખો તો ચા બહુ ગળી થઈ જાય. Button idempotent છે, ચમચી નથી.',
      },
    },
    { type: 'h', text: { en: 'HTTP methods', gu: 'HTTP methods' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'Method' },
        { en: 'Idempotent by meaning?', gu: 'અર્થ પ્રમાણે idempotent?' },
      ],
      rows: [
        [{ en: 'GET', gu: 'GET' }, { en: 'Yes, it only reads.', gu: 'હા, ફક્ત વાંચે છે.' }],
        [{ en: 'PUT', gu: 'PUT' }, { en: 'Yes, it replaces with the same content.', gu: 'હા, એ જ content થી બદલે છે.' }],
        [{ en: 'DELETE', gu: 'DELETE' }, { en: 'Yes, the item stays deleted.', gu: 'હા, item delete થયેલી જ રહે છે.' }],
        [{ en: 'POST', gu: 'POST' }, { en: 'No, it usually creates something new.', gu: 'ના, સામાન્ય રીતે કંઈક નવું બનાવે છે.' }],
        [{ en: 'PATCH', gu: 'PATCH' }, { en: 'Depends on what the patch says.', gu: 'Patch શું કહે છે તેના પર આધાર.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'This is a promise about meaning. The server code must still keep the promise. The status of a second call may differ, for example `404` for a second `DELETE`; what matters is the effect.',
        gu: 'આ અર્થ વિશેનું વચન છે. Server ના code એ તે પાળવું પડે છે. બીજી call નો status અલગ હોઈ શકે, જેમ કે બીજા `DELETE` માં `404`; મહત્ત્વ અસરનું છે.',
      },
    },
    { type: 'h', text: { en: 'How an idempotency key works', gu: 'Idempotency key કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The client creates a unique key for one business action and sends it with the request.', gu: 'Client એક business કામ માટે unique key બનાવે છે અને request સાથે મોકલે છે.' },
        { en: 'The server saves the key together with the work and the response.', gu: 'Server key ને કામ અને response સાથે સાચવે છે.' },
        { en: 'When the same key comes again, the server returns the saved response and does not repeat the work.', gu: 'એ જ key ફરી આવે તો server કામ ફરી કર્યા વગર સાચવેલો response આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Creating a new key for every retry. Then the server treats each retry as new work.', gu: 'દરેક retry માટે નવી key બનાવવી. પછી server દરેક retry ને નવું કામ માને છે.' },
        { en: '"Check first, then save" without a unique constraint. Two requests at the same moment both pass the check.', gu: 'Unique constraint વગર "પહેલાં તપાસો, પછી સાચવો". એક જ ક્ષણે આવેલી બે requests બંને તપાસ પસાર કરે છે.' },
        { en: 'Saving the key and doing the work in separate transactions, so a crash leaves them out of step.', gu: 'Key સાચવવી અને કામ કરવું અલગ transactions માં, જેથી crash થાય તો બંને મેળ ખાતા નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Set against add', gu: 'ઉદાહરણ 1: Set સામે add' } },
    {
      type: 'p',
      text: {
        en: 'We run both operations three times, as a retrying client would.',
        gu: 'Retry કરતા client ની જેમ બંને operations ત્રણ વાર ચલાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `string status = "pending";
int balance = 500;

for (int attempt = 1; attempt <= 3; attempt++)
{
    status = "paid";
    balance += 100;
    Console.WriteLine($"attempt {attempt}: status={status} balance={balance}");
}`,
      output: `attempt 1: status=paid balance=600
attempt 2: status=paid balance=700
attempt 3: status=paid balance=800`,
    },
    { type: 'h', text: { en: 'Example 2: The request on the wire', gu: 'ઉદાહરણ 2: Network પર request' } },
    {
      type: 'p',
      text: {
        en: 'The retry is exactly the same request with the same key. This is a sample.',
        gu: 'Retry એ એ જ key વાળી બરાબર એ જ request છે. આ નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `POST /payments HTTP/1.1
Host: api.example.com
Idempotency-Key: 6f1c2a9e-4b7d-4c1a-9a55-0d8e2f3b7a10
Content-Type: application/json

{ "orderId": 42, "amount": 500 }


HTTP/1.1 201 Created
Location: /payments/9001

# the response is lost, the client sends the SAME request again

HTTP/1.1 201 Created
Location: /payments/9001`,
    },
    { type: 'h', text: { en: 'Example 3: Remember the key', gu: 'ઉદાહરણ 3: Key યાદ રાખો' } },
    {
      type: 'p',
      text: {
        en: 'A dictionary stands in for the database. The second call with `key-1` returns the saved answer.',
        gu: 'Dictionary અહીં database ની જગ્યાએ છે. `key-1` વાળી બીજી call સાચવેલો જવાબ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `var saved = new Dictionary<string, string>();
int charges = 0;

Console.WriteLine(Pay("key-1", 500));
Console.WriteLine(Pay("key-1", 500));
Console.WriteLine(Pay("key-2", 200));
Console.WriteLine($"Money taken {charges} times");

string Pay(string key, int amount)
{
    if (saved.TryGetValue(key, out var earlier))
    {
        return $"{earlier} (replayed)";
    }

    charges++;
    string response = $"payment {charges} of {amount}";
    saved[key] = response;
    return response;
}`,
      output: `payment 1 of 500
payment 1 of 500 (replayed)
payment 2 of 200
Money taken 2 times`,
    },
    { type: 'h', text: { en: 'Example 4: Let the database enforce it', gu: 'ઉદાહરણ 4: Database પાસે પળાવો' } },
    {
      type: 'p',
      text: {
        en: 'A primary key on the idempotency key means only one of two parallel requests can insert it. The key and the payment are saved in one transaction.',
        gu: 'Idempotency key પર primary key હોય તો બે સમાંતર requests માંથી એક જ insert કરી શકે. Key અને payment એક જ transaction માં સચવાય છે.',
      },
    },
    {
      type: 'code',
      code: `CREATE TABLE IdempotencyKeys (
    UserId      INT          NOT NULL,
    RequestKey  VARCHAR(100) NOT NULL,
    CreatedAt   DATETIME2    NOT NULL DEFAULT SYSUTCDATETIME(),
    PRIMARY KEY (UserId, RequestKey)
);

SET XACT_ABORT ON;
BEGIN TRANSACTION;

    INSERT INTO IdempotencyKeys (UserId, RequestKey)
    VALUES (1001, '6f1c2a9e-4b7d-4c1a-9a55-0d8e2f3b7a10');

    INSERT INTO Payments (UserId, OrderId, Amount)
    VALUES (1001, 42, 500);

COMMIT;`,
    },
    {
      type: 'p',
      text: {
        en: 'The second attempt fails on the first `INSERT` with a duplicate key error. The application catches it and returns the earlier result.',
        gu: 'બીજો પ્રયાસ પહેલા `INSERT` પર duplicate key error આપે છે. Application તે પકડીને પહેલાંનું પરિણામ પાછું આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Parallel retries and a reused key', gu: 'ઉદાહરણ 5: સમાંતર retry અને ફરી વપરાયેલી key' } },
    {
      type: 'p',
      text: {
        en: 'Ten copies arrive together, and later someone reuses the key with a different amount. `Lazy<T>` makes sure the charge code runs only once.',
        gu: 'દસ copies એકસાથે આવે છે, અને પછી કોઈ એ જ key અલગ amount સાથે વાપરે છે. `Lazy<T>` ખાતરી કરે છે કે charge નો code એક જ વાર ચાલે.',
      },
    },
    {
      type: 'code',
      code: `using System.Collections.Concurrent;

var store = new ConcurrentDictionary<string, (int Amount, Lazy<string> Result)>();
int charges = 0;

var tasks = Enumerable.Range(1, 10).Select(_ => Task.Run(() => Pay("key-1", 500)));
string[] replies = await Task.WhenAll(tasks);

Console.WriteLine($"Replies: {replies.Length}, different: {replies.Distinct().Count()}");
Console.WriteLine($"Charges: {charges}");
Console.WriteLine(Pay("key-1", 900));

string Pay(string key, int amount)
{
    var entry = store.GetOrAdd(key, _ => (amount, new Lazy<string>(() => Charge(amount))));

    if (entry.Amount != amount)
    {
        return "422: this key was used for a different request";
    }

    return entry.Result.Value;
}

string Charge(int amount)
{
    int number = Interlocked.Increment(ref charges);
    return $"201: payment {number} of {amount}";
}`,
      output: `Replies: 10, different: 1
Charges: 1
422: this key was used for a different request`,
    },
    {
      type: 'p',
      text: {
        en: 'This works inside one process only. With several servers, the shared database must enforce the rule, as in Example 4.',
        gu: 'આ ફક્ત એક process ની અંદર કામ કરે છે. ઘણા servers હોય તો ઉદાહરણ 4 ની જેમ સહિયારા database એ નિયમ પળાવવો પડે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Assume every message and request can arrive twice. Then ask what happens the second time.',
        gu: 'માનીને ચાલો કે દરેક message અને request બે વાર આવી શકે. પછી પૂછો કે બીજી વાર શું થશે.',
      },
    },
  ],
  questions: [],
};

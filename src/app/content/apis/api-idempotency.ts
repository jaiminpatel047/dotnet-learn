import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-idempotency',
  title: { en: 'Idempotency keys', gu: 'Idempotency keys' },
  summary: { en: 'Make it safe to send the same request twice, so nobody is charged twice.', gu: 'એક જ request બે વાર મોકલવી સુરક્ષિત બનાવો, જેથી કોઈના પૈસા બે વાર ન કપાય.' },
  difficulty: 'Medium',
  minutes: 19,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An action is **idempotent** if doing it many times gives the same result as doing it once. An **idempotency key** is a unique id the client sends with a request, so the server can recognise a repeat.',
        gu: 'કોઈ કામ ઘણી વાર કરવાથી પણ એક વાર કર્યા જેટલું જ પરિણામ આવે તો તે **idempotent** છે. **Idempotency key** એ client request સાથે મોકલે તે unique id છે, જેથી server ફરી આવેલી request ઓળખી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Networks fail. You press "Pay", the server takes the money, but the reply gets lost. The app does not know what happened, so it tries again. Without protection you pay twice.',
        gu: 'Network fail થાય છે. તમે "Pay" દબાવો, server પૈસા લે, પણ જવાબ ખોવાઈ જાય. App ને ખબર નથી શું થયું, એટલે ફરી પ્રયત્ન કરે. બચાવ ન હોય તો બે વાર payment થાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Pressing the lift button five times does not call five lifts. A numbered token at a bank is similar: show token 57 again and the clerk says "already done", with the same receipt.',
        gu: 'Lift નું button પાંચ વાર દબાવવાથી પાંચ lift નથી આવતી. Bank નો નંબરવાળો token પણ એવો જ છે: token 57 ફરી બતાવો તો clerk "થઈ ગયું છે" કહે અને એ જ receipt આપે.',
      },
    },
    { type: 'h', text: { en: 'HTTP methods', gu: 'HTTP methods' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'Method' },
        { en: 'Idempotent by design', gu: 'મૂળથી idempotent' },
      ],
      rows: [
        [{ en: 'GET, HEAD', gu: 'GET, HEAD' }, { en: 'Yes, they only read.', gu: 'હા, ફક્ત વાંચે છે.' }],
        [{ en: 'PUT', gu: 'PUT' }, { en: 'Yes, it sets the whole value.', gu: 'હા, આખી value set કરે છે.' }],
        [{ en: 'DELETE', gu: 'DELETE' }, { en: 'Yes, deleted stays deleted.', gu: 'હા, delete થયેલું delete જ રહે.' }],
        [{ en: 'POST', gu: 'POST' }, { en: 'No. This is where keys help.', gu: 'ના. અહીં key કામ આવે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The client creates a new key (usually a GUID) for one **intent**, such as one payment.', gu: 'Client એક **ઇરાદા** (જેમ કે એક payment) માટે નવી key (સામાન્ય રીતે GUID) બનાવે છે.' },
        { en: 'It sends the key in the `Idempotency-Key` header and reuses it for every retry.', gu: 'Key ને `Idempotency-Key` header માં મોકલે છે અને દરેક retry માં એ જ વાપરે છે.' },
        { en: 'The server saves the key with the result. On a repeat it returns the saved result without doing the work again.', gu: 'Server key ને પરિણામ સાથે save કરે છે. ફરી આવે ત્યારે કામ કર્યા વગર save કરેલું પરિણામ આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'The client makes a **new** key on each retry. Then the server cannot recognise the repeat.', gu: 'Client દરેક retry માં **નવી** key બનાવે. પછી server repeat ઓળખી શકતું નથી.' },
        { en: 'Check first, then save, as two separate steps. Two requests at the same moment can both pass the check. Reserving the key must be one atomic step.', gu: 'પહેલાં check અને પછી save, બે અલગ પગલાંમાં. એક જ ક્ષણે આવેલી બે request બંને check પાસ કરી શકે. Key reserve કરવું એક atomic પગલું હોવું જોઈએ.' },
        { en: 'Not scoping keys to a user, so one user could receive another user\'s saved result.', gu: 'Key ને user સાથે ન જોડવી, જેથી એક user ને બીજાનું save કરેલું પરિણામ મળી શકે.' },
        { en: 'Keeping keys forever. Delete them after a sensible time, such as 24 hours.', gu: 'Key કાયમ રાખવી. યોગ્ય સમય, જેમ કે 24 કલાક, પછી delete કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The double payment problem', gu: 'ઉદાહરણ 1: બે વાર payment ની સમસ્યા' } },
    {
      type: 'p',
      text: {
        en: 'This diagram shows the same failure without and with a key.',
        gu: 'આ diagram એક જ failure ને key વગર અને key સાથે બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `WITHOUT KEY
App  --- POST /payments ------->  Server: charge 500 (done)
App  <-- reply lost  X ---------  Server
App  --- POST /payments ------->  Server: charge 500 again   (BAD)

WITH KEY abc-123
App  --- POST /payments (abc-123) --->  Server: charge 500, save abc-123
App  <-- reply lost  X ----------------  Server
App  --- POST /payments (abc-123) --->  Server: abc-123 seen
App  <-- same saved reply -------------  Server               (GOOD)`,
    },
    { type: 'h', text: { en: 'Example 2: Send a key with curl', gu: 'ઉદાહરણ 2: curl થી key મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'Both calls use the same key, so only one payment is created. The reply shown is a sample. The header is widely used, though it is not yet a final standard.',
        gu: 'બંને call માં એક જ key છે, એટલે એક જ payment બને. બતાવેલો જવાબ નમૂનો છે. આ header ઘણે વપરાય છે, પણ હજી અંતિમ standard નથી.',
      },
    },
    {
      type: 'code',
      code: `KEY="6f1d2c9e-0000-4000-8000-000000000001"

for attempt in 1 2; do
  curl -s -X POST https://api.example.com/payments \\
    -H "Idempotency-Key: $KEY" \\
    -H "Content-Type: application/json" \\
    -d '{"orderId": 42, "amount": 500}'
  echo
done

# Sample output: the same payment both times
# {"paymentId":"PAY-1","amount":500}
# {"paymentId":"PAY-1","amount":500}`,
    },
    { type: 'h', text: { en: 'Example 3: The idea in a few lines', gu: 'ઉદાહરણ 3: થોડી lines માં આખો વિચાર' } },
    {
      type: 'p',
      text: {
        en: 'A dictionary remembers the result for every key. This is for one thread only.',
        gu: 'Dictionary દરેક key નું પરિણામ યાદ રાખે છે. આ ફક્ત એક thread માટે છે.',
      },
    },
    {
      type: 'code',
      code: `var saved = new Dictionary<string, string>();
int charges = 0;

string Pay(string key, int amount)
{
    if (saved.TryGetValue(key, out var old))
    {
        return $"{old} (repeat)";
    }

    charges++;
    string result = $"PAY-{charges} for {amount}";
    saved[key] = result;
    return result;
}

Console.WriteLine(Pay("abc", 500));
Console.WriteLine(Pay("abc", 500));
Console.WriteLine(Pay("xyz", 200));
Console.WriteLine($"Real charges: {charges}");`,
      output: `PAY-1 for 500
PAY-1 for 500 (repeat)
PAY-2 for 200
Real charges: 2`,
    },
    { type: 'h', text: { en: 'Example 4: An API endpoint with a key', gu: 'ઉદાહરણ 4: Key વાળું API endpoint' } },
    {
      type: 'p',
      text: {
        en: '`TryAdd` reserves the key in one atomic step. We also reject a key that is reused with different data. This memory version works for one server only.',
        gu: '`TryAdd` એક atomic પગલામાં key reserve કરે છે. અલગ data સાથે વપરાયેલી key ને પણ નકારીએ છીએ. આ memory વાળું version ફક્ત એક server માટે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Collections.Concurrent;
using Microsoft.AspNetCore.Mvc;

var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var store = new ConcurrentDictionary<string, Entry>();

app.MapPost("/payments", async (
    PaymentRequest request,
    [FromHeader(Name = "Idempotency-Key")] string? key) =>
{
    if (string.IsNullOrWhiteSpace(key))
    {
        return Results.BadRequest("Idempotency-Key header is required");
    }

    if (!store.TryAdd(key, new Entry(request, null)))
    {
        var existing = store[key];

        if (existing.Request != request)
        {
            return Results.UnprocessableEntity("Key was used with different data");
        }

        return existing.Response is null
            ? Results.Conflict("The first request is still running")
            : Results.Ok(existing.Response);
    }

    await Task.Delay(100);
    var response = new PaymentResponse(Guid.NewGuid(), request.Amount);
    store[key] = new Entry(request, response);
    return Results.Ok(response);
});

app.Run();

record PaymentRequest(int OrderId, decimal Amount);
record PaymentResponse(Guid PaymentId, decimal Amount);
record Entry(PaymentRequest Request, PaymentResponse? Response);`,
    },
    { type: 'h', text: { en: 'Example 5: Let the database guard the key', gu: 'ઉદાહરણ 5: Database key ની ચોકી કરે' } },
    {
      type: 'p',
      text: {
        en: 'With many servers, store keys in the database. The **primary key** allows only one insert, and the transaction saves the key and the payment together or not at all.',
        gu: 'ઘણા server હોય ત્યારે key database માં રાખો. **Primary key** એક જ insert ચાલવા દે છે, અને transaction key અને payment સાથે save કરે છે, અથવા કંઈ નહીં.',
      },
    },
    {
      type: 'code',
      code: `CREATE TABLE IdempotencyKeys (
    UserId      INT           NOT NULL,
    IdemKey     VARCHAR(64)   NOT NULL,
    RequestHash CHAR(64)      NOT NULL,
    PaymentId   INT           NULL,
    CreatedAt   DATETIME2     NOT NULL DEFAULT SYSUTCDATETIME(),
    CONSTRAINT PK_IdempotencyKeys PRIMARY KEY (UserId, IdemKey)
);

SET XACT_ABORT ON;
BEGIN TRANSACTION;

-- fails for a repeated key, so nothing below runs
INSERT INTO IdempotencyKeys (UserId, IdemKey, RequestHash)
VALUES (@userId, @key, @requestHash);

INSERT INTO Payments (UserId, Amount) VALUES (@userId, @amount);

UPDATE IdempotencyKeys
SET PaymentId = SCOPE_IDENTITY()
WHERE UserId = @userId AND IdemKey = @key;

COMMIT;`,
    },
    {
      type: 'tip',
      text: {
        en: 'When the insert fails with a duplicate key error, read the saved row, compare the request hash, and return the earlier payment.',
        gu: 'Duplicate key error થી insert fail થાય ત્યારે save થયેલી row વાંચો, request hash સરખાવો, અને પહેલાંનું payment પાછું આપો.',
      },
    },
  ],
  questions: [],
};

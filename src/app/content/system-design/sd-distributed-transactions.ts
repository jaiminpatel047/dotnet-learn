import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-distributed-transactions',
  title: { en: 'Distributed Transactions', gu: 'Distributed Transactions' },
  summary: { en: 'Keep data correct when one business action changes several databases or services.', gu: 'એક business કામ ઘણા databases કે services બદલે ત્યારે data સાચો રાખો.' },
  difficulty: 'Hard',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **transaction** makes several changes succeed together or fail together. A **distributed transaction** needs the same promise when the changes live in different databases or services.',
        gu: '**Transaction** ઘણા ફેરફારો કાં સાથે સફળ કરે છે કાં સાથે રદ કરે છે. ફેરફારો અલગ databases કે services માં હોય ત્યારે એ જ વચન જોઈએ તેને **distributed transaction** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why it is hard', gu: 'તે અઘરું કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Any step can fail, and the network can lose a reply. After a timeout you do not know whether the other side saved the change or not.',
        gu: 'કોઈ પણ પગલું નિષ્ફળ જઈ શકે અને network જવાબ ખોઈ શકે. Timeout પછી તમને ખબર નથી હોતી કે સામેવાળાએ ફેરફાર સાચવ્યો કે નહીં.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'For a trip you book a train, a hotel and a taxi from three companies. There is no single "undo" button. If the hotel is full, you cancel the train ticket yourself.',
        gu: 'પ્રવાસ માટે તમે ત્રણ કંપનીઓ પાસેથી train, hotel અને taxi book કરો છો. એક સામાન્ય "undo" button નથી. Hotel ભરેલી હોય તો તમારે train ની ticket જાતે રદ કરવી પડે.',
      },
    },
    { type: 'h', text: { en: 'The main approaches', gu: 'મુખ્ય રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Approach', gu: 'રીત' },
        { en: 'Idea', gu: 'વિચાર' },
        { en: 'Cost', gu: 'કિંમત' },
      ],
      rows: [
        [{ en: 'Two-phase commit (2PC)', gu: 'Two-phase commit (2PC)' }, { en: 'A coordinator asks everyone to prepare, then tells everyone to commit.', gu: 'Coordinator બધાને તૈયાર થવા પૂછે છે, પછી commit કરવા કહે છે.' }, { en: 'Locks are held while waiting; a lost coordinator blocks participants.', gu: 'રાહ દરમિયાન locks પકડાયેલા રહે છે; coordinator ખોવાય તો participants અટકે છે.' }],
        [{ en: 'Saga', gu: 'Saga' }, { en: 'A chain of local transactions; on failure run compensating actions.', gu: 'Local transactions ની સાંકળ; નિષ્ફળતા પર વળતર (compensating) કામ ચલાવો.' }, { en: 'Others can see half-finished state.', gu: 'બીજાને અધૂરી સ્થિતિ દેખાઈ શકે.' }],
        [{ en: 'Outbox', gu: 'Outbox' }, { en: 'Save data and the message in one local transaction.', gu: 'Data અને message એક local transaction માં સાચવો.' }, { en: 'A message may be sent twice.', gu: 'Message બે વાર મોકલાઈ શકે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે કયું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'First try to avoid the problem: keep data that must change together in one database.', gu: 'પહેલાં સમસ્યા જ ટાળો: સાથે બદલાવો જ જોઈએ તેવો data એક database માં રાખો.' },
        { en: '2PC suits a few databases close to each other that support it and finish quickly.', gu: '2PC નજીક રહેલા, તેને support કરતા અને ઝડપથી કામ પૂરું કરતા થોડા databases માટે ઠીક છે.' },
        { en: 'Sagas with an outbox are the usual choice between microservices. They give **eventual consistency**: correct after a short while.', gu: 'Microservices વચ્ચે સામાન્ય રીતે outbox સાથે saga વપરાય છે. તે **eventual consistency** આપે છે: થોડી વાર પછી data સાચો થઈ જાય.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Dual write**: saving to the database and then publishing a message separately. A crash between them loses the message.', gu: '**Dual write**: database માં સાચવીને પછી અલગથી message publish કરવો. વચ્ચે crash થાય તો message ખોવાય છે.' },
        { en: 'Writing compensation code that cannot safely run twice.', gu: 'બે વાર ચાલે તો સલામત ન હોય તેવો compensation code લખવો.' },
        { en: 'Forgetting that some actions cannot be undone, such as a sent email. Put them at the end.', gu: 'અમુક કામ પાછાં ખેંચી શકાતાં નથી તે ભૂલવું, જેમ કે મોકલેલો email. તેને છેલ્લે રાખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The easy case, one database', gu: 'ઉદાહરણ 1: સહેલો કિસ્સો, એક database' } },
    {
      type: 'p',
      text: {
        en: 'Inside one database, a normal transaction already gives all or nothing.',
        gu: 'એક database ની અંદર સામાન્ય transaction પહેલેથી "બધું કે કંઈ નહીં" આપે છે.',
      },
    },
    {
      type: 'code',
      code: `SET XACT_ABORT ON;
BEGIN TRANSACTION;

    UPDATE Accounts SET Balance = Balance - 500 WHERE Id = 1;
    UPDATE Accounts SET Balance = Balance + 500 WHERE Id = 2;

COMMIT;
-- if any statement raises an error, XACT_ABORT rolls back everything`,
    },
    { type: 'h', text: { en: 'Example 2: The two phases', gu: 'ઉદાહરણ 2: બે તબક્કા' } },
    {
      type: 'p',
      text: {
        en: 'Nobody commits until everybody has promised that it can.',
        gu: 'બધા "હું કરી શકીશ" નું વચન આપે ત્યાં સુધી કોઈ commit કરતું નથી.',
      },
    },
    {
      type: 'code',
      code: `Coordinator          Bank DB             Stock DB
    |                   |                    |
    |---- PREPARE ----->|                    |
    |---- PREPARE ------|------------------->|
    |<--- YES ----------|   (rows locked)    |
    |<--- YES ----------|--------------------|   (rows locked)
    |---- COMMIT ------>|                    |
    |---- COMMIT -------|------------------->|
    |<--- DONE ---------|                    |
    |<--- DONE ---------|--------------------|`,
    },
    { type: 'h', text: { en: 'Example 3: 2PC in code', gu: 'ઉદાહરણ 3: Code માં 2PC' } },
    {
      type: 'p',
      text: {
        en: 'A simplified simulation. In the second order the stock database votes no, so nothing is committed.',
        gu: 'સરળ કરેલું simulation. બીજા order માં stock database ના પાડે છે, એટલે કશું commit થતું નથી.',
      },
    },
    {
      type: 'code',
      code: `Run(quantity: 2);
Run(quantity: 9);

void Run(int quantity)
{
    var votes = new Dictionary<string, bool>
    {
        ["bank"] = true,
        ["stock"] = quantity <= 5,
    };

    foreach (var (name, yes) in votes)
    {
        Console.WriteLine($"prepare {name}: {(yes ? "YES" : "NO")}");
    }

    string decision = votes.Values.All(v => v) ? "COMMIT" : "ROLLBACK";

    foreach (string name in votes.Keys)
    {
        Console.WriteLine($"{decision} {name}");
    }
}`,
      output: `prepare bank: YES
prepare stock: YES
COMMIT bank
COMMIT stock
prepare bank: YES
prepare stock: NO
ROLLBACK bank
ROLLBACK stock`,
    },
    { type: 'h', text: { en: 'Example 4: A saga with compensation', gu: 'ઉદાહરણ 4: Compensation સાથે saga' } },
    {
      type: 'p',
      text: {
        en: 'Each step saves at once. When delivery fails, the finished steps are undone in reverse order with a stack.',
        gu: 'દરેક પગલું તરત સચવાય છે. Delivery નિષ્ફળ જાય ત્યારે પૂરાં થયેલાં પગલાં stack થી ઊલટા ક્રમમાં પાછાં ખેંચાય છે.',
      },
    },
    {
      type: 'code',
      code: `var undo = new Stack<Action>();

try
{
    Step("create order", "cancel order");
    Step("reserve stock", "release stock");
    Step("charge payment", "refund payment");
    throw new InvalidOperationException("no delivery partner");
}
catch (InvalidOperationException error)
{
    Console.WriteLine($"FAILED: {error.Message}");
    while (undo.Count > 0)
    {
        undo.Pop()();
    }
}

void Step(string action, string compensation)
{
    Console.WriteLine($"done: {action}");
    undo.Push(() => Console.WriteLine($"undo: {compensation}"));
}`,
      output: `done: create order
done: reserve stock
done: charge payment
FAILED: no delivery partner
undo: refund payment
undo: release stock
undo: cancel order`,
    },
    {
      type: 'p',
      text: {
        en: 'A real saga also saves its progress in a database, so that it can continue after a restart.',
        gu: 'અસલ saga પોતાની પ્રગતિ database માં પણ સાચવે છે, જેથી restart પછી આગળ વધી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: The outbox table', gu: 'ઉદાહરણ 5: Outbox table' } },
    {
      type: 'p',
      text: {
        en: 'The order and the "order placed" message are saved together. A background worker sends the message later and marks it as sent.',
        gu: 'Order અને "order placed" message સાથે સચવાય છે. Background worker પછીથી message મોકલે છે અને sent તરીકે નોંધે છે.',
      },
    },
    {
      type: 'code',
      code: `SET XACT_ABORT ON;
BEGIN TRANSACTION;

    INSERT INTO Orders (Id, CustomerId, Amount)
    VALUES (42, 1001, 500);

    INSERT INTO Outbox (MessageId, Type, Payload, SentAt)
    VALUES (NEWID(), 'OrderPlaced', '{"orderId":42,"amount":500}', NULL);

COMMIT;

-- worker: read unsent messages, publish each one, then mark it
SELECT TOP (100) MessageId, Type, Payload
FROM Outbox
WHERE SentAt IS NULL;

UPDATE Outbox SET SentAt = SYSUTCDATETIME()
WHERE MessageId = @MessageId;`,
    },
    {
      type: 'list',
      items: [
        { en: 'If the worker crashes after publishing but before the `UPDATE`, the message is sent again.', gu: 'Worker publish કર્યા પછી પણ `UPDATE` પહેલાં crash થાય તો message ફરી મોકલાય છે.' },
        { en: 'So the receiver must remember `MessageId` and ignore repeats. That is **idempotency**.', gu: 'એટલે receiver એ `MessageId` યાદ રાખીને ફરી આવેલા અવગણવા પડે. આ **idempotency** છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'For every step, answer two questions: what if it fails, and what if it runs twice?',
        gu: 'દરેક પગલા માટે બે પ્રશ્નના જવાબ આપો: તે નિષ્ફળ જાય તો શું, અને બે વાર ચાલે તો શું?',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'bp-saga',
  title: { en: 'Saga', gu: 'Saga' },
  summary: { en: 'A business transaction across services, undone step by step with compensating actions.', gu: 'Services વચ્ચેનું business transaction, જે compensating actions થી એક-એક step પાછું ફેરવાય છે.' },
  difficulty: 'Hard',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **saga** is a chain of **local transactions**, one in each service. If a later step fails, the saga runs **compensating actions** for the steps already done, in **reverse order**, to bring the system back to a correct state.',
        gu: '**Saga** એ **local transactions** ની સાંકળ છે, દરેક service માં એક. પછીનો કોઈ step fail થાય તો saga પહેલેથી થયેલા steps માટે **compensating actions** **ઊંધા ક્રમમાં** ચલાવે છે, જેથી system ફરી સાચી સ્થિતિમાં આવે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'In a monolith, placing an order is one database transaction: all or nothing. With microservices, stock, payment and shipping live in different databases. There is no single `COMMIT` across them, and two-phase commit is slow and locks everything. A saga gives "all or nothing" in business terms instead.',
        gu: 'Monolith માં order મૂકવો એ એક database transaction છે: બધું કે કંઈ નહીં. Microservices માં stock, payment અને shipping અલગ databases માં છે. તે બધા પર એક જ `COMMIT` નથી, અને two-phase commit ધીમું છે અને બધું lock કરે છે. Saga તેના બદલે business ની ભાષામાં "બધું કે કંઈ નહીં" આપે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You book a trip: train ticket, then hotel, then a taxi. The taxi is not available, so you cancel the hotel and then cancel the train ticket. You cannot "un-book" in time, but you can cancel and get refunds.',
        gu: 'તમે પ્રવાસ book કરો છો: train ticket, પછી hotel, પછી taxi. Taxi મળતી નથી, તેથી તમે hotel cancel કરો છો અને પછી train ticket cancel કરો છો. સમયમાં પાછળ જઈને "un-book" ન થાય, પણ cancel કરીને refund લઈ શકાય.',
      },
    },
    { type: 'h', text: { en: 'Two ways to run a saga', gu: 'Saga ચલાવવાની બે રીત' } },
    {
      type: 'table',
      head: [
        { en: '', gu: '' },
        { en: 'Orchestration', gu: 'Orchestration' },
        { en: 'Choreography', gu: 'Choreography' },
      ],
      rows: [
        [{ en: 'Who decides', gu: 'કોણ નક્કી કરે' }, { en: 'One orchestrator tells each service what to do', gu: 'એક orchestrator દરેક service ને શું કરવું તે કહે છે' }, { en: 'Each service reacts to the previous event', gu: 'દરેક service પાછલા event પર react કરે છે' }],
        [{ en: 'Flow is visible', gu: 'Flow દેખાય છે' }, { en: 'Yes, in one place', gu: 'હા, એક જગ્યાએ' }, { en: 'Spread across services', gu: 'Services માં ફેલાયેલો' }],
        [{ en: 'Best for', gu: 'શેના માટે સારું' }, { en: 'Many steps, complex rules', gu: 'ઘણા steps, જટિલ નિયમો' }, { en: '2 to 4 simple steps', gu: '2 થી 4 સાદા steps' }],
      ],
    },
    { type: 'h', text: { en: 'Rules for compensations', gu: 'Compensations માટેના નિયમો' } },
    {
      type: 'list',
      items: [
        { en: 'A compensation is a **new business action**, not a database rollback: a refund, not "delete the payment row".', gu: 'Compensation એ **નવી business action** છે, database rollback નહીં: refund, "payment row delete કરો" નહીં.' },
        { en: 'Compensations must be **idempotent**. They may be retried, and a refund must not happen twice.', gu: 'Compensations **idempotent** હોવા જોઈએ. તે ફરી ચાલી શકે, અને refund બે વાર ન થવો જોઈએ.' },
        { en: 'Save the saga state (which steps are done), so it can continue after a crash.', gu: 'Saga ની state (કયા steps થઈ ગયા) save કરો, જેથી crash પછી તે આગળ ચાલી શકે.' },
        { en: 'Some steps cannot be undone (an email already sent). Put them **last**.', gu: 'અમુક steps પાછા ન ફેરવી શકાય (મોકલાયેલો email). તેમને **છેલ્લે** મૂકો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: An orchestrated saga', gu: 'ઉદાહરણ 1: Orchestrated saga' } },
    {
      type: 'p',
      text: {
        en: 'Each step has a `Run` and a `Compensate`. Completed steps go on a stack, so undo happens in reverse order. Order 2 fails at shipping.',
        gu: 'દરેક step પાસે `Run` અને `Compensate` છે. પૂરા થયેલા steps stack પર જાય છે, તેથી undo ઊંધા ક્રમમાં થાય છે. Order 2 shipping પર fail થાય છે.',
      },
    },
    {
      type: 'code',
      code: `RunSaga(orderId: 1, shippingWorks: true);
Console.WriteLine();
RunSaga(orderId: 2, shippingWorks: false);

void RunSaga(int orderId, bool shippingWorks)
{
    Console.WriteLine($"Order {orderId}");

    var steps = new List<SagaStep>
    {
        new("reserve stock", () => true, () => Console.WriteLine("  undo: stock released")),
        new("charge payment", () => true, () => Console.WriteLine("  undo: payment refunded")),
        new("book shipping", () => shippingWorks, () => Console.WriteLine("  undo: shipping cancelled"))
    };

    var done = new Stack<SagaStep>();

    foreach (var step in steps)
    {
        if (step.Run())
        {
            Console.WriteLine($"  ok: {step.Name}");
            done.Push(step);
            continue;
        }

        Console.WriteLine($"  failed: {step.Name}, compensating...");

        while (done.Count > 0)
        {
            done.Pop().Compensate();
        }

        Console.WriteLine($"Order {orderId}: CANCELLED");
        return;
    }

    Console.WriteLine($"Order {orderId}: COMPLETED");
}

record SagaStep(string Name, Func<bool> Run, Action Compensate);`,
      output: `Order 1
  ok: reserve stock
  ok: charge payment
  ok: book shipping
Order 1: COMPLETED

Order 2
  ok: reserve stock
  ok: charge payment
  failed: book shipping, compensating...
  undo: payment refunded
  undo: stock released
Order 2: CANCELLED`,
    },
    { type: 'h', text: { en: 'Example 2: The same saga with choreography', gu: 'ઉદાહરણ 2: Choreography સાથે એ જ saga' } },
    {
      type: 'p',
      text: {
        en: 'No central controller. Each service listens for an event, does its step, and publishes the next event. Failure events travel back the same way.',
        gu: 'કોઈ કેન્દ્રીય controller નથી. દરેક service event સાંભળે છે, પોતાનો step કરે છે અને આગળનો event publish કરે છે. Failure events એ જ રીતે પાછા જાય છે.',
      },
    },
    {
      type: 'code',
      code: `Happy path
  Order    --OrderPlaced-->     Stock
  Stock    --StockReserved-->   Payment
  Payment  --PaymentCharged-->  Shipping
  Shipping --ShippingBooked-->  Order   (mark COMPLETED)

Shipping fails
  Shipping --ShippingFailed-->  Payment (refund)
  Payment  --PaymentRefunded--> Stock   (release)
  Stock    --StockReleased-->   Order   (mark CANCELLED)`,
    },
    {
      type: 'tip',
      text: {
        en: 'Interview tip: a saga gives **eventual** consistency, not isolation. Other users may see the reserved stock before the saga ends. Mention this, and how you show a "pending" order state to the customer.',
        gu: 'Interview tip: saga **eventual** consistency આપે છે, isolation નહીં. Saga પૂરી થાય તે પહેલાં બીજા users reserved stock જોઈ શકે છે. આ જણાવો, અને customer ને "pending" order state કેવી રીતે બતાવો છો તે પણ કહો.',
      },
    },
  ],
  questions: [],
};

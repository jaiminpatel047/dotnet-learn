import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-saga',
  title: { en: 'Saga Pattern', gu: 'Saga Pattern' },
  summary: { en: 'Keep data correct across services with a chain of local transactions and undo steps.', gu: 'Local transactions અને undo steps ની સાંકળથી services વચ્ચે data સાચો રાખો.' },
  difficulty: 'Hard',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'A **saga** is a business process split into steps. Each step is a **local transaction** in one service. If a later step fails, the saga runs **compensating actions** that undo the earlier steps in business terms.', gu: '**Saga** એટલે પગલાંમાં વહેંચાયેલી business process. દરેક પગલું એક service નું **local transaction** છે. પછીનું પગલું fail થાય તો saga **compensating actions** ચલાવે છે, જે આગળનાં પગલાંને business અર્થમાં પાછા ફેરવે છે.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'An order needs stock, payment and shipping, each with its own database. One database transaction cannot cover all of them. A saga gives a safe way to finish everything or cancel it cleanly.', gu: 'Order ને stock, payment અને shipping જોઈએ, અને દરેકનું અલગ database છે. એક database transaction બધાને આવરી શકતું નથી. Saga બધું પૂરું કરવાની અથવા સાફ રીતે રદ કરવાની સુરક્ષિત રીત આપે છે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'Planning a trip, you book a train, then a hotel. If the hotel is full, you cannot pretend the train booking never happened. You cancel the ticket and get a refund.', gu: 'પ્રવાસ ગોઠવતી વખતે પહેલાં train અને પછી hotel book કરો છો. Hotel full હોય તો train booking થયું જ નથી તેમ ન માની શકાય. Ticket cancel કરીને refund લેવું પડે.' } },
    { type: 'h', text: { en: 'Two styles', gu: 'બે રીત' } },
    {
      type: 'table',
      head: [{ en: 'Point', gu: 'મુદ્દો' }, { en: 'Choreography', gu: 'Choreography' }, { en: 'Orchestration', gu: 'Orchestration' }],
      rows: [
        [{ en: 'Who decides', gu: 'નિર્ણય કોણ લે' }, { en: 'Each service reacts to events', gu: 'દરેક service events પર પ્રતિક્રિયા આપે' }, { en: 'One orchestrator sends commands', gu: 'એક orchestrator commands મોકલે' }],
        [{ en: 'Seeing the whole flow', gu: 'આખો flow જોવો' }, { en: 'Hard', gu: 'અઘરું' }, { en: 'Easy', gu: 'સરળ' }],
        [{ en: 'Best for', gu: 'ક્યારે સારું' }, { en: 'Few simple steps', gu: 'થોડાં સાદાં પગલાં' }, { en: 'Many steps and branches', gu: 'ઘણાં પગલાં અને શાખાઓ' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    { type: 'p', text: { en: 'Use a saga only when one business action really crosses services. If the data belongs together, keeping it in one service with a normal transaction is much simpler.', gu: 'એક business કામ ખરેખર અનેક services માં જતું હોય ત્યારે જ saga વાપરો. Data સાથેનો જ હોય તો તેને એક service માં સામાન્ય transaction સાથે રાખવું ઘણું સરળ છે.' } },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    { type: 'list', items: [
      { en: 'Forgetting a compensation, so money is taken but no goods are sent.', gu: 'Compensation ભૂલી જવું, જેથી પૈસા કપાય પણ માલ ન જાય.' },
      { en: 'Keeping saga progress only in memory. A restart loses it.', gu: 'Saga ની પ્રગતિ ફક્ત memory માં રાખવી. Restart થાય તો જતી રહે.' },
      { en: 'Steps that are not safe to repeat, although messages can arrive twice.', gu: 'Messages બે વાર આવી શકે છતાં પગલાં repeat માટે સુરક્ષિત ન હોવાં.' },
      { en: 'Treating compensation as rollback. Others may already have seen the earlier state.', gu: 'Compensation ને rollback માનવું. બીજાએ આગળની સ્થિતિ કદાચ જોઈ લીધી હોય.' },
    ] },
    { type: 'h', text: { en: 'Example 1: The order saga', gu: 'ઉદાહરણ 1: Order saga' } },
    { type: 'p', text: { en: 'Every forward step has its own undo step.', gu: 'દરેક આગળના પગલાનું પોતાનું undo પગલું છે.' } },
    { type: 'code', code: `Step            Service     Compensation
1. Create order Ordering    Cancel order
2. Reserve      Stock       Release stock
3. Charge       Payment     Refund money
4. Ship         Shipping    (last step, nothing after it)

Failure at step 3:
  Create order -> Reserve -> Charge FAILS -> Release stock -> Cancel order` },
    { type: 'h', text: { en: 'Example 2: A simple orchestrator', gu: 'ઉદાહરણ 2: સાદો orchestrator' } },
    { type: 'p', text: { en: 'The payment fails, so the stock is released.', gu: 'Payment fail થાય છે, એટલે stock છોડવામાં આવે છે.' } },
    { type: 'code', code: `var paid = false;

Console.WriteLine("Stock reserved");

if (paid)
{
    Console.WriteLine("Order confirmed");
}
else
{
    Console.WriteLine("Payment failed");
    Console.WriteLine("Stock released");
    Console.WriteLine("Order cancelled");
}`, output: `Stock reserved
Payment failed
Stock released
Order cancelled` },
    { type: 'h', text: { en: 'Example 3: Undo in reverse order', gu: 'ઉદાહરણ 3: ઊલટા ક્રમમાં undo' } },
    { type: 'p', text: { en: 'A **stack** remembers the finished steps. On failure we pop them, so the latest step is undone first.', gu: '**Stack** પૂરાં થયેલાં પગલાં યાદ રાખે છે. Failure વખતે તેમને pop કરીએ છીએ, એટલે છેલ્લું પગલું પહેલાં undo થાય.' } },
    { type: 'code', code: `var steps = new[]
{
    new Step("Create order", "Cancel order", Works: true),
    new Step("Reserve stock", "Release stock", Works: true),
    new Step("Charge card", "Refund card", Works: true),
    new Step("Book courier", "Cancel courier", Works: false)
};

var done = new Stack<Step>();

foreach (var step in steps)
{
    if (!step.Works)
    {
        Console.WriteLine($"{step.Name} failed");

        while (done.Count > 0)
        {
            Console.WriteLine($"Undo: {done.Pop().Undo}");
        }

        break;
    }

    Console.WriteLine($"{step.Name} done");
    done.Push(step);
}

record Step(string Name, string Undo, bool Works);`, output: `Create order done
Reserve stock done
Charge card done
Book courier failed
Undo: Refund card
Undo: Release stock
Undo: Cancel order` },
    { type: 'h', text: { en: 'Example 4: Choreography with events', gu: 'ઉદાહરણ 4: Events થી choreography' } },
    { type: 'p', text: { en: 'No one is in charge. Each handler reacts to an event and publishes the next one. A queue stands in for the broker.', gu: 'કોઈ મુખ્ય નથી. દરેક handler એક event પર પ્રતિક્રિયા આપીને આગળનો publish કરે છે. Queue broker ની જગ્યાએ છે.' } },
    { type: 'code', code: `var events = new Queue<string>();
events.Enqueue("OrderCreated");

while (events.TryDequeue(out var name))
{
    Console.WriteLine($"Event: {name}");

    switch (name)
    {
        case "OrderCreated":
            events.Enqueue("StockReserved");
            break;
        case "StockReserved":
            events.Enqueue("PaymentFailed");
            break;
        case "PaymentFailed":
            events.Enqueue("StockReleased");
            break;
        case "StockReleased":
            events.Enqueue("OrderCancelled");
            break;
    }
}`, output: `Event: OrderCreated
Event: StockReserved
Event: PaymentFailed
Event: StockReleased
Event: OrderCancelled` },
    { type: 'h', text: { en: 'Example 5: A saga that survives restarts', gu: 'ઉદાહરણ 5: Restart પછી પણ ટકતો saga' } },
    { type: 'p', text: { en: 'The orchestrator saves its **state** in the database. Each incoming reply moves it to the next state, and a repeated or late reply changes nothing.', gu: 'Orchestrator પોતાની **state** database માં save કરે છે. દરેક આવતો જવાબ તેને આગળની state માં લઈ જાય છે, અને ફરી આવેલો કે મોડો જવાબ કંઈ બદલતો નથી.' } },
    { type: 'code', code: `using Microsoft.EntityFrameworkCore;

public enum SagaState { ReservingStock, TakingPayment, ReleasingStock, Completed, Cancelled }

public class OrderSaga
{
    public Guid Id { get; set; }
    public SagaState State { get; set; }

    public string? Handle(string reply)
    {
        var (next, command) = (State, reply) switch
        {
            (SagaState.ReservingStock, "StockReserved") => (SagaState.TakingPayment, "TakePayment"),
            (SagaState.ReservingStock, "OutOfStock") => (SagaState.Cancelled, "CancelOrder"),
            (SagaState.TakingPayment, "PaymentTaken") => (SagaState.Completed, "ShipOrder"),
            (SagaState.TakingPayment, "PaymentFailed") => (SagaState.ReleasingStock, "ReleaseStock"),
            (SagaState.ReleasingStock, "StockReleased") => (SagaState.Cancelled, "CancelOrder"),
            _ => (State, (string?)null)
        };

        State = next;
        return command;
    }
}

public class SagaDb(DbContextOptions<SagaDb> options) : DbContext(options)
{
    public DbSet<OrderSaga> Sagas => Set<OrderSaga>();
}

public class OrderOrchestrator(SagaDb db)
{
    public async Task<string?> OnReplyAsync(Guid sagaId, string reply)
    {
        var saga = await db.Sagas.SingleAsync(item => item.Id == sagaId);
        var command = saga.Handle(reply);
        await db.SaveChangesAsync();
        return command;
    }
}` },
    { type: 'p', text: { en: 'In production, put the returned command into an **outbox** in the same transaction, so it cannot be lost. Libraries such as MassTransit offer ready-made saga support.', gu: 'Production માં મળેલો command એ જ transaction માં **outbox** માં મૂકો, જેથી તે ખોવાય નહીં. MassTransit જેવી libraries તૈયાર saga support આપે છે.' } },
    { type: 'tip', text: { en: 'Put the step that is hardest to undo as late as possible, for example sending the parcel after the payment.', gu: 'જે પગલું undo કરવું સૌથી અઘરું હોય તેને બને તેટલું છેલ્લે રાખો, જેમ કે payment પછી parcel મોકલવું.' } },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'bp-event-driven',
  title: { en: 'Event Driven', gu: 'Event Driven' },
  summary: { en: 'Publish an event once, and many consumers react on their own.', gu: 'Event એક વાર publish કરો, અને ઘણા consumers પોતાની રીતે react કરે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'In an **event-driven** system, a service announces that something **has happened**, for example `OrderPlaced`. It does not know or care who listens. Any number of **consumers** receive the event through a broker such as Kafka or RabbitMQ and do their own work.',
        gu: '**Event-driven** system માં service જાહેર કરે છે કે કંઈક **થઈ ગયું છે**, જેમ કે `OrderPlaced`. કોણ સાંભળે છે તે તેને ખબર નથી અને તેની પરવા પણ નથી. Kafka કે RabbitMQ જેવા broker દ્વારા ગમે તેટલા **consumers** event મેળવે છે અને પોતાનું કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without events, the order service must call email, inventory, analytics and loyalty one by one. If one is slow, the customer waits. If you add a new feature, you must change the order service again. With events, the order service publishes once and is done.',
        gu: 'Events વગર order service એ email, inventory, analytics અને loyalty ને એક પછી એક call કરવા પડે. એક ધીમી હોય તો customer રાહ જુએ. નવું feature ઉમેરો તો ફરી order service બદલવી પડે. Events સાથે order service એક વાર publish કરે અને કામ પૂરું.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A school bell rings once. Students go to class, the canteen starts closing, and the gatekeeper locks the gate. The bell does not call each person, and a new person can start listening to the bell any day.',
        gu: 'શાળાનો bell એક વાર વાગે છે. વિદ્યાર્થીઓ વર્ગમાં જાય છે, canteen બંધ થવા લાગે છે, અને ચોકીદાર gate બંધ કરે છે. Bell દરેકને બોલાવતો નથી, અને કોઈ નવી વ્યક્તિ ગમે ત્યારે bell સાંભળવાનું શરૂ કરી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Event vs. command', gu: 'Event vs. command' } },
    {
      type: 'table',
      head: [
        { en: '', gu: '' },
        { en: 'Event', gu: 'Event' },
        { en: 'Command', gu: 'Command' },
      ],
      rows: [
        [{ en: 'Meaning', gu: 'અર્થ' }, { en: 'A fact: it already happened', gu: 'હકીકત: તે થઈ ગયું છે' }, { en: 'A request: please do this', gu: 'વિનંતી: આ કરો' }],
        [{ en: 'Name', gu: 'નામ' }, { en: 'Past tense: `OrderPlaced`', gu: 'ભૂતકાળ: `OrderPlaced`' }, { en: 'Verb: `ChargeCard`', gu: 'ક્રિયાપદ: `ChargeCard`' }],
        [{ en: 'Receivers', gu: 'મેળવનાર' }, { en: 'Zero, one or many', gu: 'શૂન્ય, એક કે ઘણા' }, { en: 'Exactly one', gu: 'બરાબર એક' }],
        [{ en: 'Can it be refused?', gu: 'નકારી શકાય?' }, { en: 'No, it is history', gu: 'ના, તે ઇતિહાસ છે' }, { en: 'Yes', gu: 'હા' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Many parts must react to the same change (order placed, user signed up).', gu: 'એક જ ફેરફાર પર ઘણા ભાગોએ react કરવું પડે (order placed, user signed up).' },
        { en: 'The work can happen a little later: sending email, updating search, reports.', gu: 'કામ થોડી વાર પછી થાય તો ચાલે: email મોકલવો, search update કરવું, reports.' },
        { en: '**Not** when the caller needs the answer right now, such as "is this card valid?". Use a direct call there.', gu: 'Caller ને જવાબ હમણાં જ જોઈએ ત્યારે **નહીં**, જેમ કે "આ card valid છે?". ત્યાં direct call વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Assuming each event arrives exactly once. Brokers usually deliver **at least once**, so duplicates happen.', gu: 'દરેક event બરાબર એક જ વાર આવશે એમ માનવું. Brokers સામાન્ય રીતે **ઓછામાં ઓછું એક વાર** આપે છે, એટલે duplicates આવે છે.' },
        { en: 'Saving to the database and publishing the event as two separate steps. If the app crashes in between, the event is lost. Use the **outbox** pattern.', gu: 'Database માં save કરવું અને event publish કરવું બે અલગ steps તરીકે કરવું. વચ્ચે app crash થાય તો event ખોવાઈ જાય. **Outbox** pattern વાપરો.' },
        { en: 'Putting too little data in the event, so every consumer calls back the publisher to ask for details.', gu: 'Event માં બહુ ઓછો data મૂકવો, જેથી દરેક consumer વિગત માટે publisher ને પાછો call કરે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Publish once, many react', gu: 'ઉદાહરણ 1: એક વાર publish, ઘણા react કરે' } },
    {
      type: 'p',
      text: {
        en: 'A tiny in-memory bus. Notice that the analytics failure does not stop email or inventory, and the publisher does not know any consumer by name.',
        gu: 'નાની in-memory bus. ધ્યાન આપો કે analytics નું failure email કે inventory ને રોકતું નથી, અને publisher કોઈ consumer ને નામથી ઓળખતો નથી.',
      },
    },
    {
      type: 'code',
      code: `var bus = new EventBus();

bus.Subscribe<OrderPlaced>("email", order =>
{
    Console.WriteLine($"  email: receipt sent for order {order.OrderId}");
});

bus.Subscribe<OrderPlaced>("inventory", order =>
{
    Console.WriteLine($"  inventory: reserved {order.Quantity} x {order.Product}");
});

bus.Subscribe<OrderPlaced>("analytics", order =>
{
    throw new InvalidOperationException("analytics db is down");
});

bus.Publish(new OrderPlaced(101, "pen", 3));

record OrderPlaced(int OrderId, string Product, int Quantity);

class EventBus
{
    private readonly List<(string Name, Type Type, Action<object> Handler)> subscribers = [];

    public void Subscribe<T>(string name, Action<T> handler)
    {
        subscribers.Add((name, typeof(T), message => handler((T)message)));
    }

    public void Publish<T>(T message) where T : notnull
    {
        Console.WriteLine($"published {typeof(T).Name}");

        foreach (var subscriber in subscribers.Where(s => s.Type == typeof(T)))
        {
            try
            {
                subscriber.Handler(message);
            }
            catch (Exception error)
            {
                Console.WriteLine($"  {subscriber.Name}: failed ({error.Message}), will retry later");
            }
        }
    }
}`,
      output: `published OrderPlaced
  email: receipt sent for order 101
  inventory: reserved 3 x pen
  analytics: failed (analytics db is down), will retry later`,
    },
    { type: 'h', text: { en: 'Example 2: An idempotent consumer', gu: 'ઉદાહરણ 2: Idempotent consumer' } },
    {
      type: 'p',
      text: {
        en: 'The broker delivers `evt-1` twice. The consumer remembers event ids it has handled, so the customer does not get double points.',
        gu: 'Broker `evt-1` બે વાર આપે છે. Consumer સંભાળેલા event ids યાદ રાખે છે, તેથી customer ને બમણા points મળતા નથી.',
      },
    },
    {
      type: 'code',
      code: `var consumer = new PointsConsumer();

var deliveries = new[]
{
    new OrderPaid("evt-1", "asha", 500),
    new OrderPaid("evt-2", "asha", 300),
    new OrderPaid("evt-1", "asha", 500)
};

foreach (var message in deliveries)
{
    consumer.Handle(message);
}

Console.WriteLine($"asha has {consumer.Points("asha")} points");

record OrderPaid(string EventId, string Customer, int Amount);

class PointsConsumer
{
    private readonly HashSet<string> processed = [];
    private readonly Dictionary<string, int> points = [];

    public void Handle(OrderPaid message)
    {
        if (!processed.Add(message.EventId))
        {
            Console.WriteLine($"{message.EventId}: duplicate, skipped");
            return;
        }

        points[message.Customer] = Points(message.Customer) + message.Amount / 100;
        Console.WriteLine($"{message.EventId}: +{message.Amount / 100} points");
    }

    public int Points(string customer)
    {
        return points.GetValueOrDefault(customer);
    }
}`,
      output: `evt-1: +5 points
evt-2: +3 points
evt-1: duplicate, skipped
asha has 8 points`,
    },
    {
      type: 'p',
      text: {
        en: 'In production, store the processed ids in the database, in the **same transaction** as the points update.',
        gu: 'Production માં processed ids ને database માં, points update ના **એ જ transaction** માં save કરો.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Interview tip: when you say "event driven", also say how you handle **duplicates** (idempotent consumers), **lost events** (outbox), and **ordering** (partition by order id in Kafka).',
        gu: 'Interview tip: "event driven" કહો ત્યારે એ પણ કહો કે **duplicates** (idempotent consumers), **ખોવાયેલા events** (outbox), અને **ક્રમ** (Kafka માં order id થી partition) કેવી રીતે સંભાળો છો.',
      },
    },
  ],
  questions: [],
};

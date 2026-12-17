import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-event-sourcing',
  title: { en: 'Event Sourcing', gu: 'Event Sourcing' },
  summary: { en: 'Save every change as an event and build the current state from those events.', gu: 'દરેક ફેરફારને event તરીકે save કરો અને તે events પરથી હાલની સ્થિતિ બનાવો.' },
  difficulty: 'Hard',
  minutes: 24,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Normally a database keeps only the **current value**. With **event sourcing** we keep the full list of **events**, which are facts that already happened, such as `MoneyDeposited`. The current value is calculated from them.',
        gu: 'સામાન્ય રીતે database ફક્ત **હાલની value** રાખે છે. **Event sourcing** માં આપણે **events** ની આખી યાદી રાખીએ છીએ, એટલે કે બની ચૂકેલી હકીકતો, જેમ કે `MoneyDeposited`. હાલની value તેમાંથી ગણાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If you only overwrite a balance, you cannot answer "why is it 500?" Events give a complete history, a natural audit trail, and the ability to build new reports from old data.',
        gu: 'જો balance ને ફક્ત overwrite કરો તો "તે 500 કેમ છે?" નો જવાબ આપી શકાય નહીં. Events આખો ઇતિહાસ, કુદરતી audit trail અને જૂના data પરથી નવા reports બનાવવાની સગવડ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A bank passbook does not show only your balance. It lists every deposit and withdrawal. If a line is wrong, the bank does not erase it. It adds a new correcting line.',
        gu: 'Bank passbook ફક્ત balance નથી બતાવતી. તેમાં દરેક જમા અને ઉપાડ લખેલા હોય છે. કોઈ line ખોટી હોય તો bank તેને ભૂંસતી નથી, સુધારા માટે નવી line ઉમેરે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A command arrives, for example "withdraw 200".', gu: 'એક command આવે છે, જેમ કે "200 ઉપાડો".' },
        { en: 'Load the old events of that account and rebuild its state.', gu: 'તે account ના જૂના events load કરી તેની સ્થિતિ ફરી બનાવો.' },
        { en: 'Check the rules. If allowed, **append** a new event. Never update or delete old ones.', gu: 'Rules ચકાસો. મંજૂર હોય તો નવો event **append** કરો. જૂના events કદી update કે delete ન કરો.' },
        { en: '**Projections** read new events and update tables that are easy to query.', gu: '**Projections** નવા events વાંચીને query કરવા સહેલા tables update કરે છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Stream', gu: 'Stream' }, { en: 'All events of one thing, such as one account.', gu: 'એક વસ્તુના બધા events, જેમ કે એક account ના.' }],
        [{ en: 'Version', gu: 'Version' }, { en: 'The position of an event inside its stream.', gu: 'Stream માં event નું સ્થાન.' }],
        [{ en: 'Snapshot', gu: 'Snapshot' }, { en: 'A saved state, so old events need not be replayed every time.', gu: 'Save કરેલી સ્થિતિ, જેથી દર વખતે જૂના events ફરી ચલાવવા ન પડે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'History matters: money, stock, orders, medical or legal records.', gu: 'ઇતિહાસ મહત્વનો હોય: પૈસા, stock, orders, medical કે કાનૂની records.' },
        { en: 'Often used with **CQRS**, because events feed the read models.', gu: 'ઘણી વાર **CQRS** સાથે વપરાય છે, કારણ કે events થી read models ભરાય છે.' },
        { en: 'Avoid it for simple data such as a list of countries. A normal table is better.', gu: 'દેશોની યાદી જેવા સાદા data માટે ટાળો. સામાન્ય table વધુ સારું.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Naming events like commands. Use past tense: `OrderPlaced`, not `PlaceOrder`.', gu: 'Events ને command જેવા નામ આપવા. ભૂતકાળ વાપરો: `PlaceOrder` નહીં, `OrderPlaced`.' },
        { en: 'Changing the shape of an old event. Old data is still stored, so your code must keep reading it.', gu: 'જૂના event નો આકાર બદલવો. જૂનો data હજી save છે, એટલે code તેને વાંચી શકવો જોઈએ.' },
        { en: 'Storing personal data carelessly. Events are hard to delete, so keep sensitive details outside them.', gu: 'Personal data બેદરકારીથી સાચવવો. Events delete કરવા અઘરા છે, એટલે સંવેદનશીલ વિગતો તેની બહાર રાખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Replay events to get the balance', gu: 'ઉદાહરણ 1: Events ફરી ચલાવીને balance મેળવો' } },
    {
      type: 'p',
      text: {
        en: 'The balance is not stored anywhere. We walk through the events and calculate it.',
        gu: 'Balance ક્યાંય save નથી. આપણે events માંથી પસાર થઈને તેને ગણીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `var events = new List<object>
{
    new Deposited(1000),
    new Withdrawn(300),
    new Deposited(50)
};

int balance = 0;

foreach (var item in events)
{
    balance = item switch
    {
        Deposited d => balance + d.Amount,
        Withdrawn w => balance - w.Amount,
        _ => balance
    };
    Console.WriteLine($"{item.GetType().Name} -> {balance}");
}

record Deposited(int Amount);
record Withdrawn(int Amount);`,
      output: `Deposited -> 1000
Withdrawn -> 700
Deposited -> 750`,
    },
    { type: 'h', text: { en: 'Example 2: An object that decides and applies', gu: 'ઉદાહરણ 2: નિર્ણય લેતો અને apply કરતો object' } },
    {
      type: 'p',
      text: {
        en: '`Withdraw` checks the rule and creates an event. `Apply` only changes the state. Keeping these apart makes replay safe.',
        gu: '`Withdraw` rule ચકાસે છે અને event બનાવે છે. `Apply` ફક્ત સ્થિતિ બદલે છે. આ બંને અલગ રાખવાથી replay સુરક્ષિત રહે છે.',
      },
    },
    {
      type: 'code',
      code: `var account = new Account();
account.Deposit(500);
account.Withdraw(200);

try
{
    account.Withdraw(900);
}
catch (InvalidOperationException error)
{
    Console.WriteLine(error.Message);
}

Console.WriteLine($"Balance: {account.Balance}");
Console.WriteLine($"Events: {account.Changes.Count}");

record Deposited(int Amount);
record Withdrawn(int Amount);

class Account
{
    public int Balance { get; private set; }
    public List<object> Changes { get; } = new();

    public void Deposit(int amount)
    {
        Raise(new Deposited(amount));
    }

    public void Withdraw(int amount)
    {
        if (amount > Balance)
        {
            throw new InvalidOperationException("Not enough money");
        }

        Raise(new Withdrawn(amount));
    }

    public void Apply(object item)
    {
        if (item is Deposited d)
        {
            Balance += d.Amount;
        }
        else if (item is Withdrawn w)
        {
            Balance -= w.Amount;
        }
    }

    private void Raise(object item)
    {
        Apply(item);
        Changes.Add(item);
    }
}`,
      output: `Not enough money
Balance: 300
Events: 2`,
    },
    { type: 'h', text: { en: 'Example 3: An event store with versions', gu: 'ઉદાહરણ 3: Version વાળો event store' } },
    {
      type: 'p',
      text: {
        en: 'Two users may act at the same time. The store accepts a write only if the stream is still at the version the user read. This is **optimistic concurrency**.',
        gu: 'બે users એક જ સમયે કામ કરી શકે. User એ જે version વાંચ્યું હતું તે જ હજી હોય તો જ store write સ્વીકારે છે. આને **optimistic concurrency** કહે છે.',
      },
    },
    {
      type: 'code',
      code: `var store = new EventStore();

Console.WriteLine(store.Append("acc-1", 0, "Deposited 500"));
Console.WriteLine(store.Append("acc-1", 1, "Withdrawn 400"));
Console.WriteLine(store.Append("acc-1", 1, "Withdrawn 300"));
Console.WriteLine($"Version: {store.Version("acc-1")}");

class EventStore
{
    private readonly Dictionary<string, List<string>> streams = new();

    public int Version(string streamId)
    {
        return streams.TryGetValue(streamId, out var events) ? events.Count : 0;
    }

    public string Append(string streamId, int expectedVersion, string item)
    {
        if (Version(streamId) != expectedVersion)
        {
            return "Rejected: " + item + " (stream changed)";
        }

        if (!streams.ContainsKey(streamId))
        {
            streams[streamId] = new List<string>();
        }

        streams[streamId].Add(item);
        return "Saved: " + item;
    }
}`,
      output: `Saved: Deposited 500
Saved: Withdrawn 400
Rejected: Withdrawn 300 (stream changed)
Version: 2`,
    },
    {
      type: 'p',
      text: {
        en: 'In a real database, a **unique key** on stream id and version gives the same protection even across many servers.',
        gu: 'સાચા database માં stream id અને version પર **unique key** રાખવાથી ઘણા servers હોય તો પણ આ જ રક્ષણ મળે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Use a snapshot', gu: 'ઉદાહરણ 4: Snapshot વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'A stream can grow very long. A snapshot saves the state at some version, and we replay only the events after it.',
        gu: 'Stream ઘણી લાંબી થઈ શકે. Snapshot કોઈ version પરની સ્થિતિ save કરે છે, અને આપણે તેના પછીના events જ ફરી ચલાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `var amounts = Enumerable.Range(1, 1000).Select(_ => 10).ToList();

var snapshot = new Snapshot(Version: 990, Balance: 9900);

int balance = snapshot.Balance;
int replayed = 0;

foreach (var amount in amounts.Skip(snapshot.Version))
{
    balance += amount;
    replayed++;
}

Console.WriteLine($"Total events: {amounts.Count}");
Console.WriteLine($"Replayed: {replayed}");
Console.WriteLine($"Balance: {balance}");

record Snapshot(int Version, int Balance);`,
      output: `Total events: 1000
Replayed: 10
Balance: 10000`,
    },
    { type: 'h', text: { en: 'Example 5: Projections and time travel', gu: 'ઉદાહરણ 5: Projections અને ભૂતકાળમાં ડોકિયું' } },
    {
      type: 'p',
      text: {
        en: 'From the same events we build a new report, and we also ask what the stock was on an earlier day.',
        gu: 'એ જ events પરથી આપણે નવો report બનાવીએ છીએ, અને આગળના કોઈ દિવસે stock કેટલો હતો તે પણ પૂછીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `var events = new List<StockEvent>
{
    new(1, "Pen", 100),
    new(2, "Book", 40),
    new(3, "Pen", -30),
    new(4, "Book", -5),
    new(5, "Pen", -20)
};

void Print(string title, IEnumerable<StockEvent> source)
{
    Console.WriteLine(title);
    foreach (var group in source.GroupBy(e => e.Item))
    {
        Console.WriteLine($"  {group.Key}: {group.Sum(e => e.Change)}");
    }
}

Print("Stock today", events);
Print("Stock on day 2", events.Where(e => e.Day <= 2));

int sold = events.Where(e => e.Change < 0).Sum(e => -e.Change);
Console.WriteLine($"Items sold: {sold}");

record StockEvent(int Day, string Item, int Change);`,
      output: `Stock today
  Pen: 50
  Book: 35
Stock on day 2
  Pen: 100
  Book: 40
Items sold: 55`,
    },
    {
      type: 'tip',
      text: {
        en: 'Event sourcing is a big decision. Use it for the few parts of a system where history is truly valuable, not everywhere.',
        gu: 'Event sourcing મોટો નિર્ણય છે. System ના જે થોડા ભાગમાં ઇતિહાસ ખરેખર કિંમતી હોય ત્યાં જ વાપરો, બધે નહીં.',
      },
    },
  ],
  questions: [],
};

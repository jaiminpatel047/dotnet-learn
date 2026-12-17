import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'cqrs-mediator',
  title: { en: 'CQRS, Mediator and Vertical Slices', gu: 'CQRS, Mediator અને Vertical Slices' },
  summary: {
    en: 'Separate writing from reading, keep each feature in one place, and learn what event sourcing means.',
    gu: 'લખવાનું અને વાંચવાનું અલગ કરો, દરેક feature એક જગ્યાએ રાખો, અને event sourcing શું છે તે સમજો.',
  },
  difficulty: 'Hard',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**CQRS** means Command Query Responsibility Segregation. A **command** changes data (place an order). A **query** only reads data (show my orders). CQRS gives them separate models and separate code paths.',
        gu: '**CQRS** એટલે Command Query Responsibility Segregation. **Command** data બદલે છે (order મૂકવો). **Query** ફક્ત data વાંચે છે (મારા orders બતાવો). CQRS બંનેને અલગ model અને અલગ code path આપે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Idea', gu: 'વિચાર' },
        { en: 'In one line', gu: 'એક લીટીમાં' },
      ],
      rows: [
        [{ en: 'CQRS', gu: 'CQRS' }, { en: 'Different code for writes and reads.', gu: 'Write અને read માટે અલગ code.' }],
        [{ en: 'Mediator', gu: 'Mediator' }, { en: 'The caller sends a message; a middle object finds the handler.', gu: 'Caller message મોકલે છે; વચ્ચેનો object handler શોધે છે.' }],
        [{ en: 'Vertical slice', gu: 'Vertical slice' }, { en: 'Group code by feature, not by technical layer.', gu: 'Code ને technical layer પ્રમાણે નહીં, feature પ્રમાણે ગોઠવો.' }],
        [{ en: 'Event sourcing', gu: 'Event sourcing' }, { en: 'Store every change as an event; build the state from them.', gu: 'દરેક ફેરફાર event તરીકે સાચવો; તેમાંથી state બનાવો.' }],
      ],
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'In a big application one `OrderService` grows to thousands of lines, and one model tries to serve both saving and many screens. Writes need rules and validation. Reads need speed and exactly the columns of one screen. Splitting them lets each side stay simple.',
        gu: 'મોટી application માં એક `OrderService` હજારો લીટીનો થઈ જાય છે, અને એક જ model સાચવવાનું અને ઘણી screens બંને સંભાળવાનો પ્રયત્ન કરે છે. Write ને નિયમો અને validation જોઈએ. Read ને speed અને એક screen ના ચોક્કસ columns જોઈએ. અલગ કરવાથી બંને બાજુ સાદી રહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a bank, depositing money goes to one counter with checks and signatures. Reading your balance happens at a passbook printer. You do not talk to the clerk who works in the back: you drop a filled slip in the right box and the bank decides who handles it. That box is the mediator. The passbook, which lists every transaction, is event sourcing.',
        gu: 'Bank માં પૈસા જમા કરવા એક counter છે જ્યાં ચકાસણી અને સહી થાય છે. Balance જોવા passbook printer છે. પાછળ કામ કરતા clerk સાથે તમે વાત કરતા નથી: ભરેલી slip સાચા box માં નાખો અને કોણ સંભાળશે તે bank નક્કી કરે છે. તે box એ mediator છે. દરેક transaction બતાવતી passbook એ event sourcing છે.',
      },
    },
    { type: 'h', text: { en: 'How it works step by step', gu: 'તે પગલું-દર-પગલું કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The endpoint builds a small message object: `PlaceOrder` or `GetOrder`.', gu: 'Endpoint એક નાનો message object બનાવે છે: `PlaceOrder` અથવા `GetOrder`.' },
        { en: 'It sends the message to a dispatcher (the mediator).', gu: 'તે message dispatcher (mediator) ને મોકલે છે.' },
        { en: 'The dispatcher runs **pipeline behaviors** first: logging, validation, transaction.', gu: 'Dispatcher પહેલાં **pipeline behaviors** ચલાવે છે: logging, validation, transaction.' },
        { en: 'Exactly one **handler** for that message does the work and returns the result.', gu: 'તે message નો બરાબર એક **handler** કામ કરે છે અને result પાછું આપે છે.' },
        { en: 'Command handlers use the domain model and save. Query handlers project straight to a DTO.', gu: 'Command handlers domain model વાપરે છે અને save કરે છે. Query handlers સીધા DTO માં projection કરે છે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'CQRS does **not** require two databases, a message queue or event sourcing. The simplest and most common form uses one database with separate classes. A separate read database is a later step, and it brings **eventual consistency**: the read side is a little behind the write side.',
        gu: 'CQRS માટે બે database, message queue કે event sourcing **જરૂરી નથી**. સૌથી સાદું અને સામાન્ય રૂપ એક database અને અલગ classes છે. અલગ read database પછીનું પગલું છે, અને તે **eventual consistency** લાવે છે: read બાજુ write બાજુથી થોડી પાછળ હોય છે.',
      },
    },
    {
      type: 'p',
      text: {
        en: '**MediatR** is the best known .NET mediator library. Its newer versions are commercially licensed, so check the licence before using it. A small dispatcher of your own, or simply injecting the handler class, is often enough.',
        gu: '**MediatR** .NET ની સૌથી જાણીતી mediator library છે. તેના નવા versions commercial licence વાળા છે, એટલે વાપરતા પહેલાં licence તપાસો. ઘણી વાર પોતાનો નાનો dispatcher, અથવા સીધો handler class inject કરવો પૂરતો છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: '**CQRS and slices**: many features, real business rules, several developers working in parallel.', gu: '**CQRS અને slices**: ઘણાં features, ખરા business rules, અને ઘણા developers એકસાથે કામ કરતા હોય.' },
        { en: '**Event sourcing**: you must know the full history (money, stock, audit). It is costly, so use it only for such parts.', gu: '**Event sourcing**: પૂરો history જાણવો જ પડે (પૈસા, stock, audit). તે મોંઘું છે, એટલે ફક્ત એવા ભાગમાં વાપરો.' },
        { en: '**Skip all of it** for a small CRUD application. A controller with EF Core is clearer.', gu: 'નાની CRUD application માટે **આ બધું છોડો**. EF Core સાથેનું controller વધુ સ્પષ્ટ છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A query handler that changes data. A query must be safe to run again and again.', gu: 'Data બદલતો query handler. Query વારંવાર ચલાવવી સલામત હોવી જોઈએ.' },
        { en: 'One handler sending another command, which sends another. The flow becomes impossible to follow.', gu: 'એક handler બીજો command મોકલે, તે વળી બીજો. Flow સમજવો અશક્ય થઈ જાય છે.' },
        { en: 'Adding a mediator only to look modern. You get more files and "go to definition" no longer reaches the code.', gu: 'ફક્ત આધુનિક દેખાવા mediator ઉમેરવો. Files વધે છે અને "go to definition" code સુધી પહોંચતું નથી.' },
        { en: 'Editing or deleting stored events. Events are facts; fix a mistake by adding a new event.', gu: 'સાચવેલા events બદલવા કે કાઢવા. Events હકીકત છે; ભૂલ સુધારવા નવો event ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Separate command and query', gu: 'ઉદાહરણ 1: અલગ command અને query' } },
    {
      type: 'p',
      text: {
        en: 'No library at all. One class changes data, another only reads it and returns a shape made for the screen.',
        gu: 'કોઈ library નથી. એક class data બદલે છે, બીજો ફક્ત વાંચે છે અને screen માટે બનાવેલો આકાર પાછો આપે છે.',
      },
    },
    {
      type: 'code',
      code: `var db = new List<Product>();

new AddProductHandler(db).Handle(new AddProduct("Keyboard", 1200));
new AddProductHandler(db).Handle(new AddProduct("Mouse", 500));

foreach (var row in new ListProductsHandler(db).Handle(new ListProducts(MaxPrice: 1000)))
{
    Console.WriteLine(row);
}

record Product(int Id, string Name, decimal Price);

record AddProduct(string Name, decimal Price);
record ListProducts(decimal MaxPrice);
record ProductRow(string Label);

class AddProductHandler(List<Product> db)
{
    public int Handle(AddProduct command)
    {
        if (command.Price <= 0)
        {
            throw new ArgumentException("Price must be positive");
        }

        var product = new Product(db.Count + 1, command.Name, command.Price);
        db.Add(product);
        return product.Id;
    }
}

class ListProductsHandler(List<Product> db)
{
    public IReadOnlyList<ProductRow> Handle(ListProducts query)
    {
        return db.Where(p => p.Price <= query.MaxPrice)
                 .Select(p => new ProductRow($"{p.Id}. {p.Name} - {p.Price}"))
                 .ToList();
    }
}`,
      output: `ProductRow { Label = 2. Mouse - 500 }`,
    },
    { type: 'h', text: { en: 'Example 2: Your own tiny mediator', gu: 'ઉદાહરણ 2: પોતાનો નાનો mediator' } },
    {
      type: 'p',
      text: {
        en: 'The caller only knows the message. The dispatcher keeps a dictionary from message type to handler.',
        gu: 'Caller ફક્ત message જાણે છે. Dispatcher message type થી handler સુધીની dictionary રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `var mediator = new Mediator();
mediator.Register(new GreetHandler());
mediator.Register(new AddHandler());

Console.WriteLine(mediator.Send(new Greet("Asha")));
Console.WriteLine(mediator.Send(new Add(4, 5)));

interface IRequest<TResult>;

interface IHandler<TRequest, TResult> where TRequest : IRequest<TResult>
{
    TResult Handle(TRequest request);
}

class Mediator
{
    private readonly Dictionary<Type, Func<object, object?>> handlers = new();

    public void Register<TRequest, TResult>(IHandler<TRequest, TResult> handler)
        where TRequest : IRequest<TResult>
    {
        handlers.Add(typeof(TRequest), request => handler.Handle((TRequest)request));
    }

    public TResult Send<TResult>(IRequest<TResult> request)
    {
        return (TResult)handlers[request.GetType()](request)!;
    }
}

record Greet(string Name) : IRequest<string>;
record Add(int A, int B) : IRequest<int>;

class GreetHandler : IHandler<Greet, string>
{
    public string Handle(Greet request)
    {
        return $"Hello {request.Name}";
    }
}

class AddHandler : IHandler<Add, int>
{
    public int Handle(Add request)
    {
        return request.A + request.B;
    }
}`,
      output: `Hello Asha
9`,
    },
    {
      type: 'p',
      text: {
        en: '`Register` can infer both type arguments because each handler class implements exactly one `IHandler`.',
        gu: 'દરેક handler class બરાબર એક `IHandler` implement કરે છે, એટલે `Register` બંને type arguments જાતે સમજી લે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Pipeline behaviors', gu: 'ઉદાહરણ 3: Pipeline behaviors' } },
    {
      type: 'p',
      text: {
        en: 'Logging and validation are written once and wrapped around any handler, just like middleware around a request.',
        gu: 'Logging અને validation એક જ વાર લખાય છે અને કોઈ પણ handler ની આસપાસ wrap થાય છે, બરાબર request ની આસપાસ middleware ની જેમ.',
      },
    },
    {
      type: 'code',
      code: `Func<PlaceOrder, string> handler = order => $"Saved order of {order.Quantity}";

var pipeline = Logging(Validation(handler, order => order.Quantity > 0 ? null : "Quantity must be positive"));

Console.WriteLine(pipeline(new PlaceOrder(3)));
Console.WriteLine(pipeline(new PlaceOrder(0)));

static Func<TRequest, string> Logging<TRequest>(Func<TRequest, string> next)
{
    return request =>
    {
        Console.WriteLine($"-> {request}");
        var result = next(request);
        Console.WriteLine("<- done");
        return result;
    };
}

static Func<TRequest, string> Validation<TRequest>(Func<TRequest, string> next, Func<TRequest, string?> check)
{
    return request =>
    {
        var error = check(request);
        return error is null ? next(request) : $"Rejected: {error}";
    };
}

record PlaceOrder(int Quantity);`,
      output: `-> PlaceOrder { Quantity = 3 }
<- done
Saved order of 3
-> PlaceOrder { Quantity = 0 }
<- done
Rejected: Quantity must be positive`,
    },
    { type: 'h', text: { en: 'Example 4: A vertical slice in a Web API', gu: 'ઉદાહરણ 4: Web API માં vertical slice' } },
    {
      type: 'p',
      text: {
        en: 'Everything for "create a note" lives together: request, response, handler and route. No mediator is needed, because DI hands the handler to the endpoint.',
        gu: '"Note બનાવો" માટેનું બધું એકસાથે રહે છે: request, response, handler અને route. Mediator ની જરૂર નથી, કારણ કે DI સીધો handler endpoint ને આપે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton<NoteStore>();
builder.Services.AddScoped<CreateNote.Handler>();

var app = builder.Build();
CreateNote.Map(app);
app.Run();

static class CreateNote
{
    public record Request(string Title);
    public record Response(int Id, string Title);

    public class Handler(NoteStore store)
    {
        public Response Handle(Request request)
        {
            var id = store.Add(request.Title);
            return new Response(id, request.Title);
        }
    }

    public static void Map(IEndpointRouteBuilder routes)
    {
        routes.MapPost("/notes", (Request request, Handler handler) =>
        {
            if (string.IsNullOrWhiteSpace(request.Title))
            {
                return Results.BadRequest("Title is required");
            }

            var response = handler.Handle(request);
            return Results.Created($"/notes/{response.Id}", response);
        });
    }
}

class NoteStore
{
    private readonly List<string> titles = [];
    private readonly Lock gate = new();

    public int Add(string title)
    {
        lock (gate)
        {
            titles.Add(title);
            return titles.Count;
        }
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'To change this feature you open one file. Another feature, such as `DeleteNote`, is a new file and cannot break this one by accident.',
        gu: 'આ feature બદલવા એક જ file ખોલવી પડે. `DeleteNote` જેવું બીજું feature નવી file છે અને ભૂલથી પણ આને બગાડી શકતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Event sourced bank account', gu: 'ઉદાહરણ 5: Event sourcing વાળું bank account' } },
    {
      type: 'p',
      text: {
        en: 'We never store the balance. We store events and replay them. The `expectedVersion` stops two users from writing on top of each other.',
        gu: 'આપણે balance કદી સાચવતા નથી. Events સાચવીએ છીએ અને ફરી ચલાવીએ છીએ. `expectedVersion` બે users ને એકબીજા ઉપર લખતા રોકે છે.',
      },
    },
    {
      type: 'code',
      code: `var store = new EventStore();
store.Append(new Deposited(1000), expectedVersion: 0);
store.Append(new Withdrawn(300), expectedVersion: 1);

var account = Account.Replay(store.Events);
Console.WriteLine($"Balance {account.Balance}, version {account.Version}");

store.Append(account.Withdraw(200), account.Version);

try
{
    store.Append(account.Withdraw(100), account.Version);
}
catch (InvalidOperationException ex)
{
    Console.WriteLine(ex.Message);
}

foreach (var e in store.Events)
{
    Console.WriteLine(e);
}
Console.WriteLine($"Balance {Account.Replay(store.Events).Balance}");

abstract record AccountEvent;
record Deposited(decimal Amount) : AccountEvent;
record Withdrawn(decimal Amount) : AccountEvent;

class Account
{
    public decimal Balance { get; private set; }
    public int Version { get; private set; }

    public static Account Replay(IEnumerable<AccountEvent> events)
    {
        var account = new Account();
        foreach (var e in events)
        {
            account.Balance += e switch
            {
                Deposited d => d.Amount,
                Withdrawn w => -w.Amount,
                _ => throw new NotSupportedException()
            };
            account.Version++;
        }
        return account;
    }

    public AccountEvent Withdraw(decimal amount)
    {
        if (amount > Balance)
        {
            throw new InvalidOperationException("Not enough money");
        }
        return new Withdrawn(amount);
    }
}

class EventStore
{
    private readonly List<AccountEvent> events = [];

    public IReadOnlyList<AccountEvent> Events => events;

    public void Append(AccountEvent e, int expectedVersion)
    {
        if (events.Count != expectedVersion)
        {
            throw new InvalidOperationException(
                $"Conflict: expected version {expectedVersion}, actual {events.Count}");
        }
        events.Add(e);
    }
}`,
      output: `Balance 700, version 2
Conflict: expected version 2, actual 3
Deposited { Amount = 1000 }
Withdrawn { Amount = 300 }
Withdrawn { Amount = 200 }
Balance 500`,
    },
    {
      type: 'p',
      text: {
        en: 'Real systems add **projections** (read tables updated from events) and **snapshots** (a saved state so that replay does not start from the first event).',
        gu: 'ખરી systems માં **projections** (events પરથી update થતા read tables) અને **snapshots** (સાચવેલી state, જેથી replay પહેલા event થી શરૂ ન કરવું પડે) ઉમેરાય છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Adopt these one at a time: first vertical slices, then separate read queries, and event sourcing only where history is truly the business.',
        gu: 'આ એક પછી એક અપનાવો: પહેલાં vertical slices, પછી અલગ read queries, અને event sourcing ફક્ત ત્યાં જ્યાં history જ business હોય.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'bp-circuit-breaker',
  title: { en: 'Circuit Breaker', gu: 'Circuit Breaker' },
  summary: { en: 'Fail fast, so that one slow dependency cannot bring the whole system down.', gu: 'ઝડપથી fail કરો, જેથી એક ધીમી dependency આખી system ને નીચે ન પાડે.' },
  difficulty: 'Medium',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **circuit breaker** sits between your service and a dependency. While calls succeed it is **closed** and lets them through. After too many failures it **opens** and fails every call at once. After a short wait it goes **half-open** and lets one test call through to check if the dependency is back.',
        gu: '**Circuit breaker** તમારી service અને dependency ની વચ્ચે રહે છે. Calls સફળ થાય ત્યાં સુધી તે **closed** રહે છે અને તેમને જવા દે છે. બહુ failures પછી તે **open** થાય છે અને દરેક call તરત fail કરે છે. થોડી રાહ પછી તે **half-open** થાય છે અને dependency પાછી આવી કે નહીં તે જોવા એક test call જવા દે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A dead service is easy: calls fail fast. A **slow** service is dangerous: every request waits for the timeout, threads and connections fill up, and soon your own service stops answering, even for pages that do not need the slow dependency. This is a **cascading failure**.',
        gu: 'બંધ service સહેલી છે: calls ઝડપથી fail થાય છે. **ધીમી** service ખતરનાક છે: દરેક request timeout સુધી રાહ જુએ છે, threads અને connections ભરાઈ જાય છે, અને થોડી વારમાં તમારી પોતાની service પણ જવાબ આપવાનું બંધ કરે છે, એવા pages માટે પણ જેને ધીમી dependency ની જરૂર નથી. આને **cascading failure** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'If a shop\'s phone line is always busy, you stop calling every minute. You wait an hour and try once. Meanwhile you buy from another shop.',
        gu: 'કોઈ દુકાનની phone line હંમેશા busy હોય, તો તમે દર મિનિટે call કરવાનું બંધ કરો છો. એક કલાક રાહ જોઈ એક વાર પ્રયત્ન કરો છો. એ દરમિયાન બીજી દુકાનેથી ખરીદો છો.',
      },
    },
    { type: 'h', text: { en: 'What to do when the circuit is open', gu: 'Circuit open હોય ત્યારે શું કરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Fallback', gu: 'Fallback' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'Last known value', gu: 'છેલ્લી જાણીતી value' }, { en: 'Show the cached price', gu: 'Cache માંની price બતાવો' }],
        [{ en: 'Default value', gu: 'Default value' }, { en: 'Hide recommendations, show popular items', gu: 'Recommendations છુપાવો, popular items બતાવો' }],
        [{ en: 'Queue for later', gu: 'પછી માટે queue' }, { en: 'Accept the order, send the email later', gu: 'Order સ્વીકારો, email પછી મોકલો' }],
        [{ en: 'Clear error', gu: 'સ્પષ્ટ error' }, { en: 'Return `503` with a friendly message', gu: 'સરસ message સાથે `503` આપો' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Around every call that crosses the network to something you do not control well.', gu: 'તમારા સારા નિયંત્રણમાં ન હોય તેવી વસ્તુ પર network પાર જતા દરેક call ની આસપાસ.' },
        { en: 'Always together with a **timeout**. Without a timeout, slow calls never count as failures.', gu: 'હંમેશા **timeout** સાથે. Timeout વગર ધીમા calls ક્યારેય failure ગણાતા નથી.' },
        { en: 'One breaker **per dependency**, so a bad payment service does not block the catalog.', gu: '**દરેક dependency માટે** એક breaker, જેથી ખરાબ payment service catalog ને ન રોકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Why fail fast matters', gu: 'ઉદાહરણ 1: ઝડપથી fail કેમ મહત્વનું છે' } },
    {
      type: 'p',
      text: {
        en: 'The pricing service hangs for 30 seconds. Each call waits for a 5 second timeout. Compare the total thread time spent waiting.',
        gu: 'Pricing service 30 seconds માટે અટકી જાય છે. દરેક call 5 second ના timeout સુધી રાહ જુએ છે. રાહ જોવામાં વપરાયેલો કુલ thread સમય સરખાવો.',
      },
    },
    {
      type: 'code',
      code: `const int requestsPerSecond = 100;
const int seconds = 30;
const double timeoutSeconds = 5;
const double fastFailSeconds = 0.001;

int requests = requestsPerSecond * seconds;

double withoutBreaker = requests * timeoutSeconds;
double withBreaker = 10 * timeoutSeconds + (requests - 10) * fastFailSeconds;

Console.WriteLine($"Pricing service is down for {seconds}s, {requests} requests arrive");
Console.WriteLine($"Without breaker: {withoutBreaker:N0} seconds of waiting threads");
Console.WriteLine($"With breaker:    {withBreaker:N0} seconds (opens after 10 failures)");
Console.WriteLine($"Requests stuck at the same time without breaker: {requestsPerSecond * timeoutSeconds:N0}");`,
      output: `Pricing service is down for 30s, 3000 requests arrive
Without breaker: 15,000 seconds of waiting threads
With breaker:    53 seconds (opens after 10 failures)
Requests stuck at the same time without breaker: 500`,
    },
    {
      type: 'p',
      text: {
        en: '500 requests waiting at the same time is enough to use up a normal connection pool. That is how one slow service takes down its callers.',
        gu: 'એક સાથે 500 requests રાહ જુએ તે સામાન્ય connection pool ખાલી કરવા પૂરતું છે. આ રીતે એક ધીમી service તેને call કરનારાઓને પણ નીચે પાડે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Breaker with a fallback', gu: 'ઉદાહરણ 2: Fallback સાથે breaker' } },
    {
      type: 'p',
      text: {
        en: 'After 2 failures the circuit opens. Calls 3 and 4 do not even try the pricing service. The user still sees the last known price.',
        gu: '2 failures પછી circuit open થાય છે. Call 3 અને 4 pricing service ને પ્રયત્ન પણ કરતા નથી. User ને હજી છેલ્લી જાણીતી price દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `var breaker = new CircuitBreaker(failureLimit: 2);
var lastKnownPrice = 99m;

for (int call = 1; call <= 4; call++)
{
    decimal price = breaker.Execute(GetLivePrice, fallback: () => lastKnownPrice);
    Console.WriteLine($"Call {call}: price {price}  [{breaker.State}]");
}

decimal GetLivePrice()
{
    Console.WriteLine("  calling pricing service...");
    throw new HttpRequestException("pricing service timeout");
}

class CircuitBreaker(int failureLimit)
{
    private int failures;

    public string State
    {
        get
        {
            return failures >= failureLimit ? "open" : "closed";
        }
    }

    public T Execute<T>(Func<T> action, Func<T> fallback)
    {
        if (State == "open")
        {
            return fallback();
        }

        try
        {
            T result = action();
            failures = 0;
            return result;
        }
        catch (HttpRequestException)
        {
            failures++;
            return fallback();
        }
    }
}`,
      output: `  calling pricing service...
Call 1: price 99  [closed]
  calling pricing service...
Call 2: price 99  [open]
Call 3: price 99  [open]
Call 4: price 99  [open]`,
    },
    {
      type: 'p',
      text: {
        en: 'This small version never closes again. A real breaker adds the half-open state with a timer. In .NET, use **Polly** or `Microsoft.Extensions.Http.Resilience` instead of writing your own.',
        gu: 'આ નાનું version ફરી ક્યારેય close થતું નથી. સાચો breaker timer સાથે half-open state ઉમેરે છે. .NET માં પોતાનો લખવાને બદલે **Polly** કે `Microsoft.Extensions.Http.Resilience` વાપરો.',
      },
    },
    {
      type: 'code',
      code: `builder.Services
    .AddHttpClient("pricing", client => client.BaseAddress = new Uri("http://pricing-service"))
    .AddStandardResilienceHandler();`,
    },
    {
      type: 'tip',
      text: {
        en: 'Interview tip: explain the order of defences: **timeout** (do not wait forever), **retry** (for short glitches), **circuit breaker** (stop when it is clearly broken), **fallback** (still give the user something).',
        gu: 'Interview tip: બચાવનો ક્રમ સમજાવો: **timeout** (કાયમ રાહ ન જુઓ), **retry** (ટૂંકી ખામી માટે), **circuit breaker** (સ્પષ્ટ રીતે તૂટેલું હોય ત્યારે રોકો), **fallback** (છતાં user ને કંઈક આપો).',
      },
    },
  ],
  questions: [],
};

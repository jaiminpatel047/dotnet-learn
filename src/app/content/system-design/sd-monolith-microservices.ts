import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-monolith-microservices',
  title: { en: 'Monolith vs Microservices', gu: 'Monolith કે Microservices' },
  summary: { en: 'Understand what you gain and what you pay when one application is split into many services.', gu: 'એક application ને ઘણી services માં વહેંચો ત્યારે શું મળે છે અને શું ચૂકવવું પડે છે તે સમજો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **monolith** is one application that is built and deployed as a single unit. **Microservices** are many small applications, each built and deployed on its own, talking over the network.',
        gu: '**Monolith** એટલે એક જ એકમ તરીકે build અને deploy થતી application. **Microservices** એટલે ઘણી નાની applications, જે દરેક અલગ build અને deploy થાય છે અને network પર એકબીજા સાથે વાત કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why this choice matters', gu: 'આ પસંદગી કેમ મહત્ત્વની છે' } },
    {
      type: 'p',
      text: {
        en: 'It decides how teams work, how you release, how you debug and how much you pay for servers. Changing it later is slow and expensive.',
        gu: 'Teams કેવી રીતે કામ કરશે, release કેવી રીતે થશે, debug કેવી રીતે થશે અને servers નો ખર્ચ કેટલો થશે તે આના પરથી નક્કી થાય છે. પાછળથી બદલવું ધીમું અને મોંઘું છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A monolith is one home kitchen: everything is close and one person can manage it. Microservices are a food court: every stall has its own cook and menu, but now you need tokens, queues and coordination.',
        gu: 'Monolith એ ઘરનું એક રસોડું છે: બધું નજીક છે અને એક વ્યક્તિ સંભાળી શકે. Microservices એ food court છે: દરેક stall નો પોતાનો રસોઇયો અને menu છે, પણ હવે token, લાઇન અને સંકલનની જરૂર પડે છે.',
      },
    },
    { type: 'h', text: { en: 'Side by side', gu: 'સાથે સાથે સરખામણી' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Monolith', gu: 'Monolith' },
        { en: 'Microservices', gu: 'Microservices' },
      ],
      rows: [
        [{ en: 'Deploy', gu: 'Deploy' }, { en: 'All together.', gu: 'બધું એકસાથે.' }, { en: 'Each service alone.', gu: 'દરેક service અલગ.' }],
        [{ en: 'Calls', gu: 'Calls' }, { en: 'Method calls, very fast.', gu: 'Method calls, ખૂબ ઝડપી.' }, { en: 'Network calls that can fail.', gu: 'Network calls, જે નિષ્ફળ જઈ શકે.' }],
        [{ en: 'Data', gu: 'Data' }, { en: 'One database, easy transactions.', gu: 'એક database, transactions સહેલા.' }, { en: 'A database per service, harder consistency.', gu: 'દરેક service નું database, data સુસંગત રાખવું અઘરું.' }],
        [{ en: 'Scaling', gu: 'Scaling' }, { en: 'Copy the whole app.', gu: 'આખી app ની copy.' }, { en: 'Copy only the busy service.', gu: 'ફક્ત વ્યસ્ત service ની copy.' }],
        [{ en: 'Operations', gu: 'Operations' }, { en: 'Simple.', gu: 'સરળ.' }, { en: 'Needs tracing, many pipelines and monitoring.', gu: 'Tracing, ઘણી pipelines અને monitoring જોઈએ.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે કયું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Start with a **modular monolith** when the product is new or the team is small. It is one application with clear internal modules.', gu: 'Product નવું હોય કે team નાની હોય તો **modular monolith** થી શરૂ કરો. તે અંદર સ્પષ્ટ modules વાળી એક application છે.' },
        { en: 'Move to microservices when several teams block each other on releases, or one part needs very different scaling.', gu: 'ઘણી teams release માં એકબીજાને અટકાવે, અથવા એક ભાગને બહુ અલગ scaling જોઈએ ત્યારે microservices તરફ જાઓ.' },
        { en: 'Split by business area (orders, billing), not by technical layer.', gu: 'Technical layer પ્રમાણે નહીં, business વિસ્તાર (orders, billing) પ્રમાણે વહેંચો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Distributed monolith**: many services that must all be deployed together. You get both sets of problems.', gu: '**Distributed monolith**: ઘણી services જે બધી સાથે જ deploy કરવી પડે. બંને બાજુની સમસ્યાઓ મળે છે.' },
        { en: 'Many services sharing one set of tables. One schema change then breaks several services.', gu: 'ઘણી services એક જ tables વાપરે. પછી schema નો એક ફેરફાર અનેક services તોડે છે.' },
        { en: 'Choosing microservices only because big companies use them.', gu: 'મોટી કંપનીઓ વાપરે છે એટલા માટે જ microservices પસંદ કરવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The two shapes', gu: 'ઉદાહરણ 1: બે આકાર' } },
    {
      type: 'p',
      text: {
        en: 'The same online shop drawn both ways.',
        gu: 'એક જ online shop બંને રીતે દોરેલી.',
      },
    },
    {
      type: 'code',
      code: `MONOLITH
  +--------------------------------+
  |  Catalog | Orders | Billing    |  ---> one database
  +--------------------------------+
           one process

MICROSERVICES
  [Catalog service] ---> catalog db
  [Order service]   ---> order db
  [Billing service] ---> billing db
     services talk over HTTP or a message queue`,
    },
    { type: 'h', text: { en: 'Example 2: A clear module boundary', gu: 'ઉદાહરણ 2: Module ની સ્પષ્ટ સીમા' } },
    {
      type: 'p',
      text: {
        en: 'Inside a modular monolith, the order module talks to billing only through an interface. It never reads billing tables directly.',
        gu: 'Modular monolith ની અંદર order module billing સાથે ફક્ત interface મારફતે વાત કરે છે. તે billing ના tables સીધા કદી વાંચતું નથી.',
      },
    },
    {
      type: 'code',
      code: `IBilling billing = new BillingModule();
var orders = new OrderModule(billing);

Console.WriteLine(orders.Place(orderId: 1, amount: 500));

interface IBilling
{
    string CreateInvoice(int orderId, int amount);
}

class BillingModule : IBilling
{
    public string CreateInvoice(int orderId, int amount)
    {
        return $"INV-{orderId} for {amount}";
    }
}

class OrderModule(IBilling billing)
{
    public string Place(int orderId, int amount)
    {
        string invoice = billing.CreateInvoice(orderId, amount);
        return $"Order {orderId} placed, {invoice}";
    }
}`,
      output: `Order 1 placed, INV-1 for 500`,
    },
    {
      type: 'p',
      text: {
        en: 'If billing later becomes a separate service, only the class behind `IBilling` changes. The callers must still be taught to handle network failure.',
        gu: 'પાછળથી billing અલગ service બને તો ફક્ત `IBilling` પાછળની class બદલાય છે. છતાં callers ને network ની નિષ્ફળતા સંભાળતા શીખવવું પડે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: The price of a long call chain', gu: 'ઉદાહરણ 3: લાંબી call chain ની કિંમત' } },
    {
      type: 'p',
      text: {
        en: 'If one request needs several services one after another, their delays add up and their availabilities multiply.',
        gu: 'એક request ને ઘણી services વારાફરતી જોઈએ તો તેમના વિલંબનો સરવાળો થાય છે અને availability નો ગુણાકાર થાય છે.',
      },
    },
    {
      type: 'code',
      code: `double availability = 0.999;
int latencyMs = 20;

foreach (int services in new[] { 1, 3, 10 })
{
    double total = Math.Pow(availability, services) * 100;
    double downMinutes = (100 - total) / 100 * 30 * 24 * 60;
    Console.WriteLine($"{services,2} services: {total:F2}% up, about {downMinutes:F0} min down a month, {services * latencyMs} ms");
}`,
      output: ` 1 services: 99.90% up, about 43 min down a month, 20 ms
 3 services: 99.70% up, about 129 min down a month, 60 ms
10 services: 99.00% up, about 430 min down a month, 200 ms`,
    },
    {
      type: 'p',
      text: {
        en: 'This is why services should not form long synchronous chains. Caching, parallel calls and messaging reduce the damage.',
        gu: 'આ કારણે services ની લાંબી synchronous chain ન બનવી જોઈએ. Caching, parallel calls અને messaging નુકસાન ઘટાડે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A network call needs a plan', gu: 'ઉદાહરણ 4: Network call માટે યોજના જોઈએ' } },
    {
      type: 'p',
      text: {
        en: 'A method call either runs or throws at once. A remote call can fail for a moment, so we retry a few times with a growing wait. Here the first two tries fail on purpose.',
        gu: 'Method call કાં તો ચાલે છે કાં તો તરત error આપે છે. Remote call થોડી ક્ષણ માટે નિષ્ફળ જઈ શકે, એટલે વધતી રાહ સાથે થોડી વાર ફરી પ્રયાસ કરીએ છીએ. અહીં પહેલા બે પ્રયાસ જાણીજોઈને નિષ્ફળ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `int calls = 0;

for (int attempt = 1; attempt <= 3; attempt++)
{
    try
    {
        Console.WriteLine(await CallBilling());
        break;
    }
    catch (HttpRequestException) when (attempt < 3)
    {
        int waitMs = 100 * attempt;
        Console.WriteLine($"attempt {attempt} failed, waiting {waitMs} ms");
        await Task.Delay(waitMs);
    }
}

Task<string> CallBilling()
{
    calls++;
    if (calls < 3)
    {
        throw new HttpRequestException("billing is busy");
    }
    return Task.FromResult($"invoice created on attempt {calls}");
}`,
      output: `attempt 1 failed, waiting 100 ms
attempt 2 failed, waiting 200 ms
invoice created on attempt 3`,
    },
    {
      type: 'p',
      text: {
        en: 'Retry only work that is safe to repeat. Otherwise the customer may get two invoices.',
        gu: 'ફરી કરવું સલામત હોય તે કામ જ retry કરો. નહીંતર ગ્રાહકને બે invoice મળી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Move out one part at a time', gu: 'ઉદાહરણ 5: એક સમયે એક ભાગ બહાર કાઢો' } },
    {
      type: 'p',
      text: {
        en: 'The **strangler** approach keeps the monolith running and moves one area out. A proxy in front sends only that area to the new service. The addresses are samples.',
        gu: '**Strangler** રીતમાં monolith ચાલુ રહે છે અને એક વિસ્તાર બહાર ખસેડાય છે. આગળનું proxy ફક્ત તે વિસ્તારને નવી service પર મોકલે છે. Addresses નમૂનાના છે.',
      },
    },
    {
      type: 'code',
      code: `server {
    listen 80;
    server_name shop.example.com;

    # moved out: billing now has its own service
    location /billing/ {
        proxy_pass http://10.0.1.20:8080;
    }

    # everything else still goes to the monolith
    location / {
        proxy_pass http://10.0.1.10:8080;
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'If the new service has a problem, change one line to send traffic back.', gu: 'નવી service માં સમસ્યા આવે તો એક line બદલીને traffic પાછો વાળી શકાય.' },
        { en: 'Data must move too, and that is usually the hardest step.', gu: 'Data પણ ખસેડવો પડે છે અને સામાન્ય રીતે એ સૌથી અઘરું પગલું છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Good module boundaries matter more than the number of deployments. A clean monolith is easy to split; a tangled one is not.',
        gu: 'Deployments ની સંખ્યા કરતાં module ની સારી સીમાઓ વધુ મહત્ત્વની છે. સ્વચ્છ monolith સહેલાઈથી વહેંચાય છે; ગૂંચવાયેલું નહીં.',
      },
    },
  ],
  questions: [],
};

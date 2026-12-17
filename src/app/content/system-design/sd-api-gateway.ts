import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-api-gateway',
  title: { en: 'API Gateway', gu: 'API Gateway' },
  summary: { en: 'One front door for many services: routing, security and common rules in a single place.', gu: 'ઘણી services માટે એક જ મુખ્ય દરવાજો: routing, security અને સામાન્ય નિયમો એક જ જગ્યાએ.' },
  difficulty: 'Medium',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **API gateway** is a server that stands between clients and your services. Clients call only the gateway, and the gateway decides which service should handle each request.',
        gu: '**API gateway** એ clients અને તમારી services ની વચ્ચે ઊભું રહેતું server છે. Clients ફક્ત gateway ને call કરે છે અને કઈ service એ request સંભાળશે તે gateway નક્કી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without it, a mobile app must know the address of every service, and every service must repeat login checks, rate limits and logging. When a service moves, every client breaks.',
        gu: 'તેના વગર mobile app ને દરેક service નું address ખબર હોવું જોઈએ, અને દરેક service એ login ની ચકાસણી, rate limit અને logging ફરી ફરી લખવા પડે. Service ની જગ્યા બદલાય તો બધા clients તૂટે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a hospital reception you say what you need. The receptionist checks your papers and sends you to the right department. You do not have to search every floor.',
        gu: 'Hospital ના reception પર તમે તમારી જરૂર કહો છો. Receptionist કાગળ તપાસે છે અને તમને સાચા વિભાગમાં મોકલે છે. તમારે દરેક માળ શોધવો પડતો નથી.',
      },
    },
    { type: 'h', text: { en: 'What a gateway usually does', gu: 'Gateway સામાન્ય રીતે શું કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Job', gu: 'કામ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Routing', gu: 'Routing' }, { en: 'Send `/orders` to the order service.', gu: '`/orders` ને order service પર મોકલવું.' }],
        [{ en: 'Authentication', gu: 'Authentication' }, { en: 'Reject requests without a valid token.', gu: 'સાચો token ન હોય તે requests નકારવી.' }],
        [{ en: 'TLS termination', gu: 'TLS termination' }, { en: 'Handle HTTPS in one place.', gu: 'HTTPS એક જ જગ્યાએ સંભાળવું.' }],
        [{ en: 'Rate limiting', gu: 'Rate limiting' }, { en: 'Stop callers that send too much.', gu: 'વધુ પડતું મોકલનાર callers ને રોકવા.' }],
        [{ en: 'Aggregation', gu: 'Aggregation' }, { en: 'Combine several service answers into one.', gu: 'ઘણી services ના જવાબ એક કરવા.' }],
        [{ en: 'Observability', gu: 'Observability' }, { en: 'Log every request with one request id.', gu: 'દરેક request ને એક request id સાથે log કરવી.' }],
      ],
    },
    { type: 'h', text: { en: 'Design trade-offs', gu: 'Design ના ફાયદા-નુકસાન' } },
    {
      type: 'list',
      items: [
        { en: 'It is one more network hop, so a little extra delay.', gu: 'તે network નું એક વધારાનું પગથિયું છે, એટલે થોડો વિલંબ વધે છે.' },
        { en: 'If it goes down, everything looks down. Run at least two copies behind a load balancer.', gu: 'તે બંધ પડે તો બધું બંધ લાગે. Load balancer પાછળ ઓછામાં ઓછી બે copies ચલાવો.' },
        { en: 'A **BFF** (Backend For Frontend) is a separate gateway for each kind of client, for example one for mobile and one for web.', gu: '**BFF** (Backend For Frontend) એટલે દરેક પ્રકારના client માટે અલગ gateway, જેમ કે mobile માટે એક અને web માટે એક.' },
        { en: 'With only one application, you usually do not need a gateway.', gu: 'ફક્ત એક જ application હોય તો સામાન્ય રીતે gateway ની જરૂર નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Putting business rules in the gateway. It slowly becomes a new monolith that every team must change.', gu: 'Gateway માં business rules મૂકવા. ધીમે ધીમે તે નવું monolith બની જાય છે જેને દરેક team એ બદલવું પડે.' },
        { en: 'Trusting the gateway only. A service must still check what this user is allowed to do.', gu: 'ફક્ત gateway પર ભરોસો રાખવો. આ user ને શું કરવાની છૂટ છે તે service એ પણ ચકાસવું જોઈએ.' },
        { en: 'Leaving the internal services open to the internet, so that callers can skip the gateway.', gu: 'અંદરની services internet પર ખુલ્લી રાખવી, જેથી callers gateway ને બાજુએ મૂકી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Before and after', gu: 'ઉદાહરણ 1: પહેલાં અને પછી' } },
    {
      type: 'p',
      text: {
        en: 'This diagram shows what changes for the client.',
        gu: 'આ diagram બતાવે છે કે client માટે શું બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `WITHOUT a gateway

  Mobile app ---> users.example.com
             ---> orders.example.com
             ---> payments.example.com

WITH a gateway

  Mobile app ---> api.example.com (gateway)
                      |---> /users    ---> User service     (private)
                      |---> /orders   ---> Order service    (private)
                      |---> /payments ---> Payment service  (private)`,
    },
    { type: 'h', text: { en: 'Example 2: Path routing with Nginx', gu: 'ઉદાહરણ 2: Nginx થી path routing' } },
    {
      type: 'p',
      text: {
        en: 'The smallest useful gateway only looks at the path and forwards the request. The IP addresses are private sample addresses.',
        gu: 'સૌથી નાનું ઉપયોગી gateway ફક્ત path જોઈને request આગળ મોકલે છે. IP addresses નમૂનાના private addresses છે.',
      },
    },
    {
      type: 'code',
      code: `server {
    listen 80;
    server_name api.example.com;

    location /users/ {
        proxy_pass http://10.0.0.11:8080/;
    }

    location /orders/ {
        proxy_pass http://10.0.0.12:8080/;
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Because `proxy_pass` ends with `/`, the `/orders/` prefix is removed. A call to `/orders/42` reaches the order service as `/42`.',
        gu: '`proxy_pass` ના અંતે `/` હોવાથી `/orders/` prefix નીકળી જાય છે. `/orders/42` ની call order service પર `/42` તરીકે પહોંચે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: What the gateway changes', gu: 'ઉદાહરણ 3: Gateway શું બદલે છે' } },
    {
      type: 'p',
      text: {
        en: 'The gateway checks the token and adds facts that the service can use. It must first delete the same headers if the client sent them. This is a sample.',
        gu: 'Gateway token ચકાસે છે અને service ને કામ લાગે તેવી માહિતી ઉમેરે છે. Client એ એ જ headers મોકલ્યા હોય તો પહેલાં કાઢી નાખવા જ જોઈએ. આ નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `# 1. Client -> Gateway
GET /orders/42 HTTP/1.1
Host: api.example.com
Authorization: Bearer <access-token>

# 2. Gateway -> Order service (private network)
GET /42 HTTP/1.1
Host: 10.0.0.12:8080
Authorization: Bearer <access-token>
X-Request-Id: req-7f3a
X-User-Id: 1001
X-Forwarded-For: 192.0.2.25`,
    },
    { type: 'h', text: { en: 'Example 4: A .NET gateway with YARP', gu: 'ઉદાહરણ 4: YARP થી .NET gateway' } },
    {
      type: 'p',
      text: {
        en: '**YARP** is a reverse proxy library from Microsoft for ASP.NET Core. A **route** says which requests match, and a **cluster** says where they go.',
        gu: '**YARP** એ ASP.NET Core માટે Microsoft ની reverse proxy library છે. **Route** કહે છે કઈ requests મેળ ખાય છે અને **cluster** કહે છે તે ક્યાં જાય છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "ReverseProxy": {
    "Routes": {
      "orders": {
        "ClusterId": "orders-cluster",
        "Match": { "Path": "/orders/{**rest}" },
        "Transforms": [ { "PathRemovePrefix": "/orders" } ]
      }
    },
    "Clusters": {
      "orders-cluster": {
        "LoadBalancingPolicy": "RoundRobin",
        "Destinations": {
          "a": { "Address": "http://10.0.0.12:8080/" },
          "b": { "Address": "http://10.0.0.13:8080/" }
        }
      }
    }
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'In `Program.cs` you load this section with `AddReverseProxy().LoadFromConfig(...)` and then call `MapReverseProxy()`.',
        gu: '`Program.cs` માં આ section ને `AddReverseProxy().LoadFromConfig(...)` થી load કરો અને પછી `MapReverseProxy()` call કરો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Aggregate with partial failure', gu: 'ઉદાહરણ 5: અધૂરી નિષ્ફળતા સાથે aggregation' } },
    {
      type: 'p',
      text: {
        en: 'A home screen needs data from three services. We call them together. If the less important one fails, we still return the rest.',
        gu: 'Home screen ને ત્રણ services નો data જોઈએ છે. આપણે તેમને એકસાથે call કરીએ છીએ. ઓછી મહત્ત્વની service નિષ્ફળ જાય તો પણ બાકીનું પાછું આપીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `Task<string> user = Call("Asha", fail: false);
Task<string> orders = Call("2 open orders", fail: false);
Task<string> offers = Call("10% off", fail: true);

Console.WriteLine($"name: {await user}");
Console.WriteLine($"orders: {await orders}");
Console.WriteLine($"offers: {await Optional(offers)}");

async Task<string> Call(string reply, bool fail)
{
    await Task.Delay(100);
    if (fail)
    {
        throw new HttpRequestException("service unavailable");
    }
    return reply;
}

async Task<string> Optional(Task<string> task)
{
    try
    {
        return await task;
    }
    catch (HttpRequestException)
    {
        return "(not available now)";
    }
}`,
      output: `name: Asha
orders: 2 open orders
offers: (not available now)`,
    },
    {
      type: 'p',
      text: {
        en: 'All three calls start before the first `await`, so the total wait is close to the slowest call and not the sum of all three.',
        gu: 'પહેલા `await` પહેલાં ત્રણેય calls શરૂ થઈ જાય છે, એટલે કુલ રાહ ત્રણેયના સરવાળા જેટલી નહીં પણ સૌથી ધીમી call જેટલી થાય છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Keep the gateway thin: route, protect, measure. Leave business decisions to the services.',
        gu: 'Gateway ને પાતળું રાખો: route કરો, રક્ષણ કરો, માપો. Business ના નિર્ણયો services પર છોડો.',
      },
    },
  ],
  questions: [],
};

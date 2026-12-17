import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-load-balancing',
  title: { en: 'Load Balancing between services', gu: 'Services વચ્ચે Load Balancing' },
  summary: { en: 'Share requests among many copies of a service so that no copy is overloaded.', gu: 'Requests ને service ની ઘણી copies વચ્ચે વહેંચો, જેથી કોઈ એક copy પર વધુ ભાર ન પડે.' },
  difficulty: 'Medium',
  minutes: 19,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'In microservices we often run several copies, called **instances**, of one service. A **load balancer** decides which instance gets each request.',
        gu: 'Microservices માં આપણે ઘણી વાર એક service ની ઘણી copies ચલાવીએ છીએ, જેને **instances** કહે છે. **Load balancer** નક્કી કરે છે કે દરેક request કયા instance ને મળશે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One instance has limited CPU and memory, and if it stops, the service stops. With many instances behind a balancer we get more capacity and the system continues when one copy dies.',
        gu: 'એક instance ના CPU અને memory મર્યાદિત હોય છે, અને તે બંધ થાય તો service બંધ. Balancer પાછળ ઘણા instances હોય તો ક્ષમતા વધે છે અને એક copy બંધ પડે તો પણ system ચાલુ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a railway station there are many ticket windows. A person at the entrance sends each passenger to a free window, and nobody to a window that is closed.',
        gu: 'Railway station પર ઘણી ticket windows હોય છે. દરવાજે ઊભેલો માણસ દરેક મુસાફરને ખાલી window પર મોકલે છે, અને બંધ window પર કોઈને નહીં.',
      },
    },
    { type: 'h', text: { en: 'Two places to balance', gu: 'Balance કરવાની બે જગ્યા' } },
    {
      type: 'list',
      items: [
        { en: '**Server side**: the caller talks to one address (a proxy or a Kubernetes Service), and that middle part picks the instance.', gu: '**Server side**: caller એક જ address (proxy કે Kubernetes Service) સાથે વાત કરે છે, અને વચ્ચેનો ભાગ instance પસંદ કરે છે.' },
        { en: '**Client side**: the caller gets the list of instances from **service discovery** and picks one itself.', gu: '**Client side**: caller **service discovery** પાસેથી instances ની યાદી લે છે અને પોતે પસંદ કરે છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'રીત' },
        { en: 'How it picks', gu: 'કેવી રીતે પસંદ કરે' },
        { en: 'Good for', gu: 'ક્યાં સારું' },
      ],
      rows: [
        [{ en: 'Round robin', gu: 'Round robin' }, { en: 'One after another', gu: 'વારાફરતી' }, { en: 'Similar instances, short requests', gu: 'સરખા instances, ટૂંકી requests' }],
        [{ en: 'Least connections', gu: 'Least connections' }, { en: 'The least busy one', gu: 'સૌથી ઓછું વ્યસ્ત' }, { en: 'Requests with different durations', gu: 'અલગ અલગ સમય લેતી requests' }],
        [{ en: 'Hash', gu: 'Hash' }, { en: 'By a value such as user id', gu: 'User id જેવી value પરથી' }, { en: 'Same user to the same instance', gu: 'એક user હંમેશાં એક જ instance પર' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Keeping user session in the memory of one instance. The next request may reach another one.', gu: 'User session ને એક instance ની memory માં રાખવું. પછીની request બીજા instance પર જઈ શકે.' },
        { en: 'No health checks, so requests still go to a dead instance.', gu: 'Health checks ન રાખવા, એટલે બંધ instance પર પણ requests જતી રહે.' },
        { en: 'Expecting a connection-level balancer to share **gRPC** calls evenly. One long HTTP/2 connection stays on one instance, so use a balancer that works per request.', gu: 'Connection-level balancer **gRPC** calls ને સરખા વહેંચશે એમ માનવું. એક લાંબું HTTP/2 connection એક જ instance પર રહે છે, એટલે request પ્રમાણે કામ કરતું balancer વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Round robin', gu: 'ઉદાહરણ 1: Round robin' } },
    {
      type: 'p',
      text: {
        en: 'Requests go to the instances in turn. The `%` operator brings the position back to 0 after the last one.',
        gu: 'Requests વારાફરતી instances પર જાય છે. `%` operator છેલ્લા પછી સ્થાન ફરી 0 પર લાવે છે.',
      },
    },
    {
      type: 'code',
      code: `string[] instances = { "orders-1", "orders-2", "orders-3" };
int next = 0;

for (int request = 1; request <= 5; request++)
{
    Console.WriteLine($"Request {request} -> {instances[next]}");
    next = (next + 1) % instances.Length;
}`,
      output: `Request 1 -> orders-1
Request 2 -> orders-2
Request 3 -> orders-3
Request 4 -> orders-1
Request 5 -> orders-2`,
    },
    { type: 'h', text: { en: 'Example 2: Least connections', gu: 'ઉદાહરણ 2: Least connections' } },
    {
      type: 'p',
      text: {
        en: 'Pick the instance that is doing the least work right now.',
        gu: 'અત્યારે સૌથી ઓછું કામ કરતા instance ને પસંદ કરો.',
      },
    },
    {
      type: 'code',
      code: `var active = new Dictionary<string, int>
{
    ["orders-1"] = 4,
    ["orders-2"] = 1,
    ["orders-3"] = 2
};

for (int request = 1; request <= 4; request++)
{
    var chosen = active.MinBy(pair => pair.Value).Key;
    active[chosen]++;
    Console.WriteLine($"Request {request} -> {chosen} (now {active[chosen]})");
}`,
      output: `Request 1 -> orders-2 (now 2)
Request 2 -> orders-2 (now 3)
Request 3 -> orders-3 (now 3)
Request 4 -> orders-2 (now 4)`,
    },
    { type: 'h', text: { en: 'Example 3: Skip unhealthy instances', gu: 'ઉદાહરણ 3: બીમાર instances છોડો' } },
    {
      type: 'p',
      text: {
        en: 'A real balancer checks health regularly. Here one instance is down, so it gets no traffic.',
        gu: 'સાચું balancer નિયમિત health ચકાસે છે. અહીં એક instance બંધ છે, એટલે તેને કોઈ traffic મળતો નથી.',
      },
    },
    {
      type: 'code',
      code: `var instances = new List<Instance>
{
    new("orders-1", true),
    new("orders-2", false),
    new("orders-3", true)
};
var balancer = new Balancer(instances);

for (int i = 0; i < 4; i++)
{
    Console.WriteLine(balancer.Next());
}

record Instance(string Name, bool Healthy);

class Balancer(List<Instance> instances)
{
    private int counter = -1;

    public string Next()
    {
        var healthy = instances.Where(i => i.Healthy).ToList();

        if (healthy.Count == 0)
        {
            return "no healthy instance";
        }

        counter++;
        return healthy[counter % healthy.Count].Name;
    }
}`,
      output: `orders-1
orders-3
orders-1
orders-3`,
    },
    { type: 'h', text: { en: 'Example 4: Balancing with YARP', gu: 'ઉદાહરણ 4: YARP થી balancing' } },
    {
      type: 'p',
      text: {
        en: '**YARP** is a reverse proxy library for .NET. This is its `appsettings.json`. In `Program.cs` you call `AddReverseProxy().LoadFromConfig(...)` and `MapReverseProxy()`.',
        gu: '**YARP** એ .NET માટેની reverse proxy library છે. આ તેનું `appsettings.json` છે. `Program.cs` માં `AddReverseProxy().LoadFromConfig(...)` અને `MapReverseProxy()` call કરવાના હોય છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "ReverseProxy": {
    "Routes": {
      "orders-route": {
        "ClusterId": "orders",
        "Match": { "Path": "/orders/{**rest}" }
      }
    },
    "Clusters": {
      "orders": {
        "LoadBalancingPolicy": "LeastRequests",
        "HealthCheck": {
          "Active": {
            "Enabled": true,
            "Interval": "00:00:10",
            "Path": "/health"
          }
        },
        "Destinations": {
          "orders-1": { "Address": "http://192.0.2.11:8080/" },
          "orders-2": { "Address": "http://192.0.2.12:8080/" }
        }
      }
    }
  }
}`,
    },
    { type: 'h', text: { en: 'Example 5: Balancing with nginx', gu: 'ઉદાહરણ 5: nginx થી balancing' } },
    {
      type: 'p',
      text: {
        en: 'A common setup in front of services. The `upstream` block lists the instances, and failed ones are skipped for a while.',
        gu: 'Services ની આગળ રાખવાની એક સામાન્ય ગોઠવણ. `upstream` block માં instances ની યાદી છે, અને fail થતા instance ને થોડા સમય માટે છોડી દેવાય છે.',
      },
    },
    {
      type: 'code',
      code: `events {}

http {
    upstream orders {
        least_conn;
        server 192.0.2.11:8080 max_fails=3 fail_timeout=10s;
        server 192.0.2.12:8080 max_fails=3 fail_timeout=10s;
        server 192.0.2.13:8080 backup;
    }

    server {
        listen 80;
        server_name api.example.com;

        location /orders/ {
            proxy_pass http://orders;
            proxy_set_header Host $host;
            proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
            proxy_connect_timeout 2s;
            proxy_read_timeout 10s;
        }
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The server marked `backup` receives traffic only when the others are not available.',
        gu: '`backup` લખેલા server ને બીજા ઉપલબ્ધ ન હોય ત્યારે જ traffic મળે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Make your services **stateless**. Then any instance can serve any request and balancing becomes easy.',
        gu: 'તમારી services ને **stateless** બનાવો. પછી કોઈ પણ instance કોઈ પણ request સંભાળી શકે અને balancing સહેલું બને છે.',
      },
    },
  ],
  questions: [],
};

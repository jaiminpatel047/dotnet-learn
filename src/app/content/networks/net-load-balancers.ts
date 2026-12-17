import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-load-balancers',
  title: { en: 'Load Balancers: Layer 4 vs Layer 7', gu: 'Load Balancers: Layer 4 અને Layer 7' },
  summary: { en: 'Spread traffic over many servers, by connection or by request content.', gu: 'Traffic ને ઘણા servers માં વહેંચો, connection પ્રમાણે કે request ના content પ્રમાણે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **load balancer** receives traffic on one address and shares it among several servers. A **layer 4** balancer decides using IP address and port. A **layer 7** balancer reads the HTTP request and can decide using path, host name, headers or cookies.',
        gu: '**Load balancer** એક address પર traffic લે છે અને ઘણા servers માં વહેંચે છે. **Layer 4** balancer IP address અને port પરથી નક્કી કરે છે. **Layer 7** balancer HTTP request વાંચે છે અને path, host નામ, headers કે cookies પરથી નક્કી કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One server has a limit and can fail. With several servers behind a balancer you handle more users, and you can update or lose one server without stopping the site.',
        gu: 'એક server ની મર્યાદા હોય છે અને તે બંધ પણ પડી શકે. Balancer પાછળ ઘણા servers હોય તો વધુ users સંભાળી શકાય, અને site બંધ કર્યા વગર એક server update કરી શકાય કે ગુમાવી શકાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a bank, a token machine sends each person to the next free counter (layer 4). A help desk that first asks "loan or cash?" and then sends you to the right counter is layer 7.',
        gu: 'Bank માં token machine દરેકને આગળના ખાલી counter પર મોકલે છે (layer 4). પહેલાં "loan કે cash?" પૂછીને સાચા counter પર મોકલતું help desk એ layer 7 છે.',
      },
    },
    { type: 'h', text: { en: 'Layer 4 and layer 7', gu: 'Layer 4 અને layer 7' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Layer 4', gu: 'Layer 4' },
        { en: 'Layer 7', gu: 'Layer 7' },
      ],
      rows: [
        [{ en: 'Sees', gu: 'શું જુએ' }, { en: 'IP and port', gu: 'IP અને port' }, { en: 'The HTTP request', gu: 'HTTP request' }],
        [{ en: 'Works with', gu: 'શેના માટે' }, { en: 'Any TCP or UDP service', gu: 'કોઈ પણ TCP કે UDP service' }, { en: 'HTTP, gRPC, WebSocket', gu: 'HTTP, gRPC, WebSocket' }],
        [{ en: 'Speed', gu: 'ઝડપ' }, { en: 'Very light', gu: 'ખૂબ હલકું' }, { en: 'More work per request', gu: 'દરેક request પર વધુ કામ' }],
        [{ en: 'TLS', gu: 'TLS' }, { en: 'Often passes it through', gu: 'ઘણી વાર સીધું પસાર કરે' }, { en: 'Usually ends it here', gu: 'સામાન્ય રીતે અહીં પૂરું કરે' }],
      ],
    },
    { type: 'h', text: { en: 'How it chooses a server', gu: 'Server કેવી રીતે પસંદ થાય' } },
    {
      type: 'list',
      items: [
        { en: '**Round robin**: one after another.', gu: '**Round robin**: વારાફરતી.' },
        { en: '**Least connections**: the server with the fewest open connections.', gu: '**Least connections**: સૌથી ઓછા ખુલ્લા connections વાળું server.' },
        { en: '**IP hash**: the same client IP goes to the same server.', gu: '**IP hash**: એક જ client IP એક જ server પર જાય.' },
        { en: '**Health checks** remove servers that stop answering.', gu: '**Health checks** જવાબ ન આપતા servers ને કાઢી નાખે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use layer 4 for databases, mail or raw TCP. Use layer 7 for websites and APIs that need path or host routing.', gu: 'Database, mail કે સાદા TCP માટે layer 4. Path કે host routing વાળી websites અને APIs માટે layer 7.' },
        { en: 'Keeping sessions in one server\'s memory. Users get logged out when they land elsewhere. Use a shared store such as Redis, or **sticky sessions**.', gu: 'Session એક server ની memory માં રાખવું. User બીજે પહોંચે ત્યારે logout થાય. Redis જેવો shared store વાપરો, કે **sticky sessions**.' },
        { en: 'Having only one load balancer, which becomes the single point of failure.', gu: 'એક જ load balancer રાખવું, જે single point of failure બની જાય.' },
        { en: 'A health check that is too shallow and reports "OK" while the database is unreachable.', gu: 'ઉપરછલ્લો health check જે database ન પહોંચાય તો પણ "OK" કહે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The picture', gu: 'ઉદાહરણ 1: ચિત્ર' } },
    {
      type: 'p',
      text: {
        en: 'Clients know only the public address. The servers use private addresses.',
        gu: 'Clients ફક્ત public address જાણે છે. Servers private address વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `                        +--> 10.0.1.11  (healthy)
clients -> 203.0.113.10 +--> 10.0.1.12  (healthy)
          load balancer +-x  10.0.1.13  (failed check, skipped)`,
    },
    { type: 'h', text: { en: 'Example 2: Round robin with health in C#', gu: 'ઉદાહરણ 2: C# માં health સાથે round robin' } },
    {
      type: 'p',
      text: {
        en: 'The unhealthy server is left out of the list, and the rest take turns.',
        gu: 'Unhealthy server ને યાદીમાંથી બહાર રાખાય છે, અને બાકીના વારા લે છે.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Linq;

var servers = new (string Name, bool Healthy)[]
{
    ("app1", true),
    ("app2", false),
    ("app3", true)
};

var pool = servers.Where(s => s.Healthy).Select(s => s.Name).ToArray();

for (int request = 0; request < 5; request++)
{
    Console.WriteLine($"Request {request + 1} -> {pool[request % pool.Length]}");
}`,
      output: `Request 1 -> app1
Request 2 -> app3
Request 3 -> app1
Request 4 -> app3
Request 5 -> app1`,
    },
    { type: 'h', text: { en: 'Example 3: Layer 4 with nginx', gu: 'ઉદાહરણ 3: nginx થી layer 4' } },
    {
      type: 'p',
      text: {
        en: 'The `stream` block forwards TCP connections without reading them. This needs the nginx stream module.',
        gu: '`stream` block TCP connections ને વાંચ્યા વગર આગળ મોકલે છે. આ માટે nginx નું stream module જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `stream {
    upstream database_read {
        least_conn;
        server 10.0.2.11:5432;
        server 10.0.2.12:5432;
    }

    server {
        listen 5432;
        proxy_pass database_read;
    }
}`,
    },
    { type: 'h', text: { en: 'Example 4: Layer 7 with nginx', gu: 'ઉદાહરણ 4: nginx થી layer 7' } },
    {
      type: 'p',
      text: {
        en: 'API requests and website requests go to different groups, chosen by path.',
        gu: 'API requests અને website requests path પ્રમાણે અલગ groups માં જાય છે.',
      },
    },
    {
      type: 'code',
      code: `http {
    upstream api_servers {
        server 10.0.1.11:8080 max_fails=3 fail_timeout=10s;
        server 10.0.1.12:8080 max_fails=3 fail_timeout=10s;
    }

    upstream web_servers {
        ip_hash;
        server 10.0.1.21:3000;
        server 10.0.1.22:3000;
    }

    server {
        listen 80;

        location /api/ {
            proxy_pass http://api_servers;
        }

        location / {
            proxy_pass http://web_servers;
        }
    }
}`,
    },
    { type: 'h', text: { en: 'Example 5: A health check endpoint', gu: 'ઉદાહરણ 5: Health check endpoint' } },
    {
      type: 'p',
      text: {
        en: 'The balancer calls this path again and again. `200` keeps the server in the pool; `503` takes it out. These are sample exchanges.',
        gu: 'Balancer આ path ને વારંવાર call કરે છે. `200` થી server pool માં રહે છે; `503` થી બહાર થાય છે. આ નમૂનારૂપ વાતચીત છે.',
      },
    },
    {
      type: 'code',
      code: `GET /health HTTP/1.1
Host: 10.0.1.11

HTTP/1.1 200 OK

{"status":"healthy","database":"ok"}

--- later, when the database is unreachable ---

HTTP/1.1 503 Service Unavailable

{"status":"unhealthy","database":"down"}`,
    },
    {
      type: 'tip',
      text: {
        en: 'Make servers **stateless** where you can. Then any server can answer any request, and adding servers is easy.',
        gu: 'બને ત્યાં સુધી servers ને **stateless** રાખો. પછી કોઈ પણ server કોઈ પણ request સંભાળી શકે, અને servers ઉમેરવા સહેલા બને.',
      },
    },
  ],
  questions: [],
};

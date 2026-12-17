import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-client-server',
  title: { en: 'Client-Server Model', gu: 'Client-Server Model' },
  summary: { en: 'One side asks, the other side answers and keeps the truth, and almost every big system starts from this idea.', gu: 'એક બાજુ માંગે છે, બીજી બાજુ જવાબ આપે છે અને સાચો data સાચવે છે; લગભગ દરેક મોટી system આ વિચારથી શરૂ થાય છે.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'In the **client-server model**, a **client** sends a request and a **server** sends back a response. The client may be a browser or a mobile app. The server is a program that waits for requests, serves many clients and owns the shared data.',
        gu: '**Client-server model** માં **client** request મોકલે છે અને **server** response પાછો આપે છે. Client એ browser કે mobile app હોઈ શકે. Server એવો program છે જે requests ની રાહ જુએ છે, ઘણા clients ને સેવા આપે છે અને સહિયારો data સંભાળે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If every phone kept its own copy of the data, two people would see two different stock counts. A server gives one place for the data, the rules and the security checks, and you can update it without updating every device.',
        gu: 'જો દરેક phone પોતાની data ની નકલ રાખે, તો બે લોકોને stock ના બે અલગ આંકડા દેખાય. Server data, નિયમો અને security checks માટે એક જ જગ્યા આપે છે, અને દરેક device update કર્યા વગર તમે તેને બદલી શકો છો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a bank counter you fill a slip and the clerk does the work. You cannot write your own balance in the bank register. You ask, the bank checks, and the bank records.',
        gu: 'Bank ના counter પર તમે slip ભરો છો અને clerk કામ કરે છે. Bank ના ચોપડામાં તમે જાતે balance લખી શકતા નથી. તમે માંગો છો, bank તપાસે છે અને bank નોંધે છે.',
      },
    },
    { type: 'h', text: { en: 'Tiers', gu: 'Tiers' } },
    {
      type: 'table',
      head: [
        { en: 'Shape', gu: 'રચના' },
        { en: 'Parts', gu: 'ભાગો' },
        { en: 'Typical use', gu: 'સામાન્ય ઉપયોગ' },
      ],
      rows: [
        [{ en: '2-tier', gu: '2-tier' }, { en: 'Client, database', gu: 'Client, database' }, { en: 'Old desktop tools inside one office.', gu: 'એક office ની અંદરના જૂના desktop tools.' }],
        [{ en: '3-tier', gu: '3-tier' }, { en: 'Client, application server, database', gu: 'Client, application server, database' }, { en: 'Most web and mobile apps.', gu: 'મોટા ભાગની web અને mobile apps.' }],
        [{ en: 'Peer-to-peer', gu: 'Peer-to-peer' }, { en: 'Every node is both client and server', gu: 'દરેક node client પણ અને server પણ' }, { en: 'File sharing. This is the main alternative.', gu: 'File sharing. આ મુખ્ય વિકલ્પ છે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use it when many users share data, or when rules must not be changed by users.', gu: 'ઘણા users data વહેંચતા હોય, અથવા users નિયમો બદલી ન શકવા જોઈએ ત્યારે વાપરો.' },
        { en: 'The price: the server can become a **bottleneck** or a single point of failure. Later lessons on scaling and availability solve this.', gu: 'તેની કિંમત: server **bottleneck** કે single point of failure બની શકે. Scaling અને availability ના lessons આનો ઉકેલ આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Trusting values sent by the client, such as price, role or discount.', gu: 'Client એ મોકલેલી values, જેમ કે price, role કે discount, પર ભરોસો કરવો.' },
        { en: 'Putting a database password inside a desktop or mobile app. Anyone who has the app can read it.', gu: 'Desktop કે mobile app માં database password મૂકવો. App ધરાવનાર કોઈ પણ તે વાંચી શકે છે.' },
        { en: 'Keeping user state only in the memory of one server, which makes a second server hard to add.', gu: 'User નું state ફક્ત એક server ની memory માં રાખવું, જેથી બીજું server ઉમેરવું અઘરું બને.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The three tiers', gu: 'ઉદાહરણ 1: ત્રણ tiers' } },
    {
      type: 'p',
      text: {
        en: 'The client talks only to the application server. Only the application server can reach the database.',
        gu: 'Client ફક્ત application server સાથે વાત કરે છે. Database સુધી ફક્ત application server પહોંચી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `  Browser        Mobile app
     |               |
     +-------+-------+
             |  HTTPS  (public network)
             v
     Application server      checks login, applies rules
             |
             |  private network only
             v
         Database            keeps the data`,
    },
    { type: 'h', text: { en: 'Example 2: One server, many clients', gu: 'ઉદાહરણ 2: એક server, ઘણા clients' } },
    {
      type: 'p',
      text: {
        en: 'No network is used here, so you can focus on the roles. The server holds the stock, and every client sees the same number.',
        gu: 'અહીં network વાપર્યું નથી, જેથી તમે ભૂમિકાઓ પર ધ્યાન આપી શકો. Stock server પાસે છે, અને દરેક client ને એક જ આંકડો દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `var server = new ShopServer();

Console.WriteLine($"web:    {server.Handle("GET stock")}");
Console.WriteLine($"mobile: {server.Handle("BUY")}");
Console.WriteLine($"web:    {server.Handle("GET stock")}");
Console.WriteLine($"web:    {server.Handle("DANCE")}");

class ShopServer
{
    private int stock = 5;

    public string Handle(string request) => request switch
    {
        "GET stock" => $"200 stock={stock}",
        "BUY" when stock > 0 => $"200 bought, left={--stock}",
        "BUY" => "409 sold out",
        _ => "400 unknown request"
    };
}`,
      output: `web:    200 stock=5
mobile: 200 bought, left=4
web:    200 stock=4
web:    400 unknown request`,
    },
    { type: 'h', text: { en: 'Example 3: Never trust the client price', gu: 'ઉદાહરણ 3: Client ની price પર ભરોસો ન કરો' } },
    {
      type: 'p',
      text: {
        en: 'A changed client can send any number. The server takes only the product code and quantity, and finds the price in its own list.',
        gu: 'બદલેલો client કોઈ પણ આંકડો મોકલી શકે. Server ફક્ત product code અને quantity લે છે, અને price પોતાની યાદીમાંથી શોધે છે.',
      },
    },
    {
      type: 'code',
      code: `var prices = new Dictionary<string, int> { ["PEN"] = 10, ["BAG"] = 800 };

Console.WriteLine(Bill(new Order("BAG", 2, ClientTotal: 1)));
Console.WriteLine(Bill(new Order("PEN", -5, ClientTotal: -50)));
Console.WriteLine(Bill(new Order("CAR", 1, ClientTotal: 0)));

string Bill(Order order)
{
    if (!prices.TryGetValue(order.Code, out var price))
    {
        return $"{order.Code}: rejected, unknown product";
    }

    if (order.Quantity is < 1 or > 100)
    {
        return $"{order.Code}: rejected, bad quantity";
    }

    return $"{order.Code}: charge {price * order.Quantity} (client said {order.ClientTotal})";
}

record Order(string Code, int Quantity, int ClientTotal);`,
      output: `BAG: charge 1600 (client said 1)
PEN: rejected, bad quantity
CAR: rejected, unknown product`,
    },
    { type: 'h', text: { en: 'Example 4: Ask again without downloading again', gu: 'ઉદાહરણ 4: ફરી download કર્યા વગર ફરી પૂછો' } },
    {
      type: 'p',
      text: {
        en: 'The server cannot start an HTTP exchange; the client has to ask. With an **ETag** (a version label), the client asks "has it changed?" and gets a tiny answer if it has not. These are sample messages.',
        gu: 'HTTP માં server પોતે વાત શરૂ કરી શકતો નથી; client એ પૂછવું પડે છે. **ETag** (version ની નિશાની) વડે client પૂછે છે "બદલાયું છે?", અને ન બદલાયું હોય તો ટૂંકો જવાબ મળે છે. આ નમૂનાના messages છે.',
      },
    },
    {
      type: 'code',
      code: `# first visit
GET /products/7 HTTP/1.1
Host: api.example.com

HTTP/1.1 200 OK
ETag: "v3"
Content-Type: application/json

{"id":7,"name":"Bag","price":800}

# later: the client sends back the label it has
GET /products/7 HTTP/1.1
Host: api.example.com
If-None-Match: "v3"

HTTP/1.1 304 Not Modified
ETag: "v3"`,
    },
    {
      type: 'p',
      text: {
        en: 'When the server must push news by itself, such as a chat message, use WebSockets or server-sent events instead of asking every second.',
        gu: 'Server એ પોતે ખબર મોકલવી હોય, જેમ કે chat message, ત્યારે દર second પૂછવાને બદલે WebSockets કે server-sent events વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Many clients at the same moment', gu: 'ઉદાહરણ 5: એક જ ક્ષણે ઘણા clients' } },
    {
      type: 'p',
      text: {
        en: 'A real server handles requests in parallel. Here 1000 clients try to buy 100 tickets. The `lock` makes "check, then reduce" one single step, so tickets are never oversold.',
        gu: 'સાચો server requests ને એકસાથે સંભાળે છે. અહીં 1000 clients 100 tickets ખરીદવા પ્રયત્ન કરે છે. `lock` "તપાસો, પછી ઘટાડો" ને એક જ પગલું બનાવે છે, એટલે tickets કદી વધારે વેચાતી નથી.',
      },
    },
    {
      type: 'code',
      code: `var gate = new Lock();
var tickets = 100;
var sold = 0;
var refused = 0;

Parallel.For(0, 1000, client =>
{
    lock (gate)
    {
        if (tickets > 0)
        {
            tickets--;
            sold++;
        }
        else
        {
            refused++;
        }
    }
});

Console.WriteLine($"sold: {sold}");
Console.WriteLine($"refused: {refused}");
Console.WriteLine($"left: {tickets}");`,
      output: `sold: 100
refused: 900
left: 0`,
    },
    {
      type: 'tip',
      text: {
        en: 'This `lock` works inside one process only. With two servers the rule must be enforced by the shared database, for example an `UPDATE` with `WHERE Tickets > 0`.',
        gu: 'આ `lock` ફક્ત એક process ની અંદર કામ કરે છે. બે server હોય તો નિયમ સહિયારા database એ લાગુ કરવો પડે, જેમ કે `WHERE Tickets > 0` વાળું `UPDATE`.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-ports-sockets',
  title: { en: 'Ports and Sockets', gu: 'Ports અને Sockets' },
  summary: { en: 'How one computer runs many network programs at the same time without mixing their data.', gu: 'એક computer ઘણા network programs નો data ભેળસેળ વગર એક સાથે કેવી રીતે ચલાવે છે.' },
  difficulty: 'Medium',
  minutes: 19,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **port** is a number from 0 to 65535 that identifies a program on a computer. A **socket** is one end of communication that your program opens; on the network it is described by an IP address, a port and a protocol.',
        gu: '**Port** 0 થી 65535 વચ્ચેનો નંબર છે, જે computer પરના program ને ઓળખાવે છે. **Socket** એ communication નો એક છેડો છે જે તમારો program ખોલે છે; network પર તે IP address, port અને protocol થી ઓળખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The IP address brings data to the computer. But a browser, a mail app and a database may all be running. The port tells which one should get it.',
        gu: 'IP address data ને computer સુધી લાવે છે. પણ browser, mail app અને database બધાં ચાલતાં હોઈ શકે. Data કોને આપવો તે port બતાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An office has one address but many counters: counter 1 for bills, counter 2 for new forms. The address is the IP, the counter number is the port.',
        gu: 'Office નું સરનામું એક છે પણ counters ઘણાં: counter 1 bills માટે, counter 2 નવા forms માટે. સરનામું IP છે, counter નંબર port છે.',
      },
    },
    { type: 'h', text: { en: 'Well-known ports', gu: 'જાણીતા ports' } },
    {
      type: 'table',
      head: [
        { en: 'Port', gu: 'Port' },
        { en: 'Used for', gu: 'શેના માટે' },
      ],
      rows: [
        [{ en: '22', gu: '22' }, { en: 'SSH', gu: 'SSH' }],
        [{ en: '25', gu: '25' }, { en: 'SMTP, mail between servers', gu: 'SMTP, servers વચ્ચે mail' }],
        [{ en: '53', gu: '53' }, { en: 'DNS', gu: 'DNS' }],
        [{ en: '80', gu: '80' }, { en: 'HTTP', gu: 'HTTP' }],
        [{ en: '443', gu: '443' }, { en: 'HTTPS', gu: 'HTTPS' }],
        [{ en: '1433', gu: '1433' }, { en: 'SQL Server', gu: 'SQL Server' }],
        [{ en: '6379', gu: '6379' }, { en: 'Redis', gu: 'Redis' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A server **binds** to a fixed port and **listens**.', gu: 'Server એક નક્કી port પર **bind** થઈને **listen** કરે છે.' },
        { en: 'A client gets a temporary (**ephemeral**) port from the operating system.', gu: 'Client ને operating system પાસેથી કામચલાઉ (**ephemeral**) port મળે છે.' },
        { en: 'A TCP connection is identified by four values: source IP, source port, destination IP and destination port. So one server port can serve thousands of clients.', gu: 'TCP connection ચાર values થી ઓળખાય છે: source IP, source port, destination IP અને destination port. એટલે server નો એક port હજારો clients ને સેવા આપી શકે.' },
        { en: 'TCP port 53 and UDP port 53 are separate.', gu: 'TCP port 53 અને UDP port 53 અલગ છે.' },
      ],
    },
    { type: 'h', text: { en: 'When you use it', gu: 'ક્યારે વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'When you run a web app, write a connection string, open a firewall rule or map a Docker port. Most applications use libraries, but all of them use sockets underneath.',
        gu: 'Web app ચલાવતી વખતે, connection string લખતી વખતે, firewall rule ખોલતી વખતે કે Docker port map કરતી વખતે. મોટા ભાગની applications libraries વાપરે છે, પણ અંદર બધી sockets જ વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Starting two programs on the same port and getting "address already in use".', gu: 'એક જ port પર બે programs શરૂ કરવા અને "address already in use" મળવું.' },
        { en: 'Exposing a database port to the whole internet. Allow only the servers that need it.', gu: 'Database port આખા internet માટે ખુલ્લો રાખવો. ફક્ત જરૂરી servers ને જ મંજૂરી આપો.' },
        { en: 'Forgetting to close sockets. In C# use `using`.', gu: 'Sockets બંધ કરવાનું ભૂલવું. C# માં `using` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A connection has four values', gu: 'ઉદાહરણ 1: Connection ની ચાર values' } },
    {
      type: 'p',
      text: {
        en: 'Two browser tabs talk to the same server port. Their own ports are different, so the replies do not mix.',
        gu: 'Browser ના બે tabs server ના એક જ port સાથે વાત કરે છે. તેમના પોતાના ports જુદા છે, એટલે જવાબો ભળતા નથી.',
      },
    },
    {
      type: 'code',
      code: `Client                      Server
192.168.1.25:52344   <--->   192.0.2.10:443    (tab 1)
192.168.1.25:52345   <--->   192.0.2.10:443    (tab 2)
192.168.1.30:52344   <--->   192.0.2.10:443    (another laptop)`,
    },
    { type: 'h', text: { en: 'Example 2: Ports inside URLs', gu: 'ઉદાહરણ 2: URL માંના ports' } },
    {
      type: 'p',
      text: {
        en: 'When a URL has no port, the default for its scheme is used.',
        gu: 'URL માં port ન લખ્યો હોય ત્યારે scheme નો default port વપરાય છે.',
      },
    },
    {
      type: 'code',
      code: `string[] urls =
{
    "http://example.com/",
    "https://example.com/",
    "http://localhost:5000/api"
};

foreach (var url in urls)
{
    var uri = new Uri(url);
    Console.WriteLine($"{uri.Host} port {uri.Port}");
}`,
      output: `example.com port 80
example.com port 443
localhost port 5000`,
    },
    { type: 'h', text: { en: 'Example 3: Who is using a port?', gu: 'ઉદાહરણ 3: Port કોણ વાપરે છે?' } },
    {
      type: 'p',
      text: {
        en: 'Use these when your app says the port is busy. The number `5000` is only an example.',
        gu: 'App કહે કે port busy છે ત્યારે આ વાપરો. `5000` નંબર ફક્ત ઉદાહરણ છે.',
      },
    },
    {
      type: 'code',
      code: `# Windows: the last column is the process id (PID)
netstat -ano | findstr :5000

# Windows: find the program name (replace 1234 with the PID)
tasklist /FI "PID eq 1234"

# Linux
ss -ltnp`,
    },
    { type: 'h', text: { en: 'Example 4: The port is already in use', gu: 'ઉદાહરણ 4: Port પહેલેથી વપરાય છે' } },
    {
      type: 'p',
      text: {
        en: 'Two listeners cannot take the same address and port. We catch the error and show a clear message.',
        gu: 'બે listeners એક જ address અને port ન લઈ શકે. આપણે error પકડીને સ્પષ્ટ message બતાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using System.Net.Sockets;

var first = new TcpListener(IPAddress.Loopback, 0);
first.Start();
int port = ((IPEndPoint)first.LocalEndpoint).Port;
Console.WriteLine("First server started");

try
{
    var second = new TcpListener(IPAddress.Loopback, port);
    second.Start();
}
catch (SocketException ex)
{
    Console.WriteLine($"Second server failed: {ex.SocketErrorCode}");
}

first.Stop();`,
      output: `First server started
Second server failed: AddressAlreadyInUse`,
    },
    { type: 'h', text: { en: 'Example 5: One server, two clients', gu: 'ઉદાહરણ 5: એક server, બે clients' } },
    {
      type: 'p',
      text: {
        en: 'Every accepted connection gets its own socket on the server. All of them share the server port, while each client has a different port.',
        gu: 'સ્વીકારેલા દરેક connection ને server પર પોતાનો socket મળે છે. બધા server નો port વહેંચે છે, જ્યારે દરેક client નો port જુદો હોય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using System.Net.Sockets;

var listener = new TcpListener(IPAddress.Loopback, 0);
listener.Start();
var target = (IPEndPoint)listener.LocalEndpoint;

using var clientA = new TcpClient();
using var clientB = new TcpClient();
await clientA.ConnectAsync(target);
await clientB.ConnectAsync(target);

using var serverA = await listener.AcceptSocketAsync();
using var serverB = await listener.AcceptSocketAsync();

int PortOf(EndPoint? end) => ((IPEndPoint)end!).Port;

Console.WriteLine($"Same server port: {PortOf(serverA.LocalEndPoint) == PortOf(serverB.LocalEndPoint)}");
Console.WriteLine($"Same client port: {PortOf(serverA.RemoteEndPoint) == PortOf(serverB.RemoteEndPoint)}");

listener.Stop();`,
      output: `Same server port: True
Same client port: False`,
    },
    {
      type: 'tip',
      text: {
        en: 'Listen on `127.0.0.1` for local-only tools. Listen on `0.0.0.0` only when other machines really need to reach you.',
        gu: 'ફક્ત local વપરાશના tools માટે `127.0.0.1` પર listen કરો. બીજાં machines ને ખરેખર પહોંચવું હોય ત્યારે જ `0.0.0.0` પર listen કરો.',
      },
    },
  ],
  questions: [],
};

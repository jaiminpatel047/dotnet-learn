import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-handshake',
  title: { en: '3-Way Handshake', gu: '3-Way Handshake' },
  summary: { en: 'The three messages that open a TCP connection before any data is sent.', gu: 'Data મોકલતાં પહેલાં TCP connection ખોલતા ત્રણ messages.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'The **3-way handshake** is how TCP starts a connection: the client sends **SYN**, the server answers **SYN-ACK**, and the client replies **ACK**. After that both sides can send data.',
        gu: 'TCP connection શરૂ કરવાની રીત **3-way handshake** છે: client **SYN** મોકલે છે, server **SYN-ACK** થી જવાબ આપે છે, અને client **ACK** મોકલે છે. પછી બંને બાજુ data મોકલી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Both sides must know that the other one can send and receive. They also agree on the starting **sequence numbers**, which TCP uses to keep data in order.',
        gu: 'બંને બાજુએ જાણવું પડે કે સામેવાળો મોકલી અને મેળવી શકે છે. સાથે તે શરૂઆતના **sequence numbers** પણ નક્કી કરે છે, જે TCP data નો ક્રમ જાળવવા વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A phone call: "Hello, can you hear me?" "Yes, I hear you. Can you hear me?" "Yes, I can." Only then do you start the real talk.',
        gu: 'Phone call: "Hello, સંભળાય છે?" "હા, સંભળાય છે. મારો અવાજ આવે છે?" "હા, આવે છે." પછી જ સાચી વાત શરૂ થાય.',
      },
    },
    { type: 'h', text: { en: 'The three steps', gu: 'ત્રણ પગલાં' } },
    {
      type: 'table',
      head: [
        { en: 'Step', gu: 'પગલું' },
        { en: 'Flags', gu: 'Flags' },
        { en: 'Client state', gu: 'Client state' },
        { en: 'Server state', gu: 'Server state' },
      ],
      rows: [
        [{ en: '1', gu: '1' }, { en: 'SYN', gu: 'SYN' }, { en: 'SYN-SENT', gu: 'SYN-SENT' }, { en: 'SYN-RECEIVED (on arrival)', gu: 'SYN-RECEIVED (પહોંચે ત્યારે)' }],
        [{ en: '2', gu: '2' }, { en: 'SYN, ACK', gu: 'SYN, ACK' }, { en: 'ESTABLISHED (on arrival)', gu: 'ESTABLISHED (પહોંચે ત્યારે)' }, { en: 'SYN-RECEIVED', gu: 'SYN-RECEIVED' }],
        [{ en: '3', gu: '3' }, { en: 'ACK', gu: 'ACK' }, { en: 'ESTABLISHED', gu: 'ESTABLISHED' }, { en: 'ESTABLISHED (on arrival)', gu: 'ESTABLISHED (પહોંચે ત્યારે)' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The server must already be **listening** on a port.', gu: 'Server પહેલેથી કોઈ port પર **listening** હોવો જોઈએ.' },
        { en: 'An ACK number means "the next byte I expect", so it is the other side number **plus 1** for a SYN.', gu: 'ACK number એટલે "હવે મને અપેક્ષિત byte", એટલે SYN માટે તે સામેના number માં **1 ઉમેરેલો** હોય છે.' },
        { en: 'Closing is separate: each side sends **FIN** and receives an **ACK**, often called the four-way close.', gu: 'બંધ કરવું અલગ છે: દરેક બાજુ **FIN** મોકલે છે અને **ACK** મેળવે છે, જેને ઘણી વાર four-way close કહે છે.' },
        { en: 'HTTPS does a **TLS handshake** after this TCP one.', gu: 'HTTPS આ TCP handshake પછી **TLS handshake** કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When it matters', gu: 'ક્યારે મહત્વનું' } },
    {
      type: 'p',
      text: {
        en: 'Every new connection costs a round trip before data moves. That is why applications **reuse** connections: in .NET, share one `HttpClient` or use `IHttpClientFactory`.',
        gu: 'દરેક નવા connection માં data જતાં પહેલાં એક round trip નો ખર્ચ થાય છે. એટલે applications connections **ફરી વાપરે** છે: .NET માં એક `HttpClient` વહેંચો કે `IHttpClientFactory` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Confusing **refused** (the machine answered: nobody is listening) with **timeout** (no answer at all, often a firewall).', gu: '**Refused** (machine એ જવાબ આપ્યો: કોઈ સાંભળતું નથી) અને **timeout** (કોઈ જવાબ જ નહીં, ઘણી વાર firewall) ને એક સમજવા.' },
        { en: 'Opening a new connection for every request and running out of ports.', gu: 'દરેક request માટે નવું connection ખોલવું અને ports ખૂટી જવા.' },
        { en: 'Thinking the handshake checks who the server is. It does not; TLS certificates do that.', gu: 'Handshake server કોણ છે તે ચકાસે છે એમ માનવું. તે નથી કરતું; તે કામ TLS certificates કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The handshake picture', gu: 'ઉદાહરણ 1: Handshake નું ચિત્ર' } },
    {
      type: 'p',
      text: {
        en: 'The client starts at sequence 1000 and the server at 5000. Real values are chosen unpredictably.',
        gu: 'Client sequence 1000 થી અને server 5000 થી શરૂ કરે છે. સાચી values અનુમાન ન થઈ શકે તેવી પસંદ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `Client                                   Server (listening)
  |--- SYN      seq=1000 ------------------->|
  |<-- SYN-ACK  seq=5000, ack=1001 ----------|
  |--- ACK      seq=1001, ack=5001 --------->|
  |=========== connection open ==============|`,
    },
    { type: 'h', text: { en: 'Example 2: Work out the numbers', gu: 'ઉદાહરણ 2: Numbers ગણો' } },
    {
      type: 'p',
      text: {
        en: 'The same arithmetic in code, followed by the first 200 bytes of data.',
        gu: 'એ જ ગણતરી code માં, અને પછી પહેલા 200 bytes data.',
      },
    },
    {
      type: 'code',
      code: `int client = 1000;
int server = 5000;

Console.WriteLine($"SYN      seq={client}");
Console.WriteLine($"SYN-ACK  seq={server} ack={client + 1}");
Console.WriteLine($"ACK      seq={client + 1} ack={server + 1}");

int data = 200;
Console.WriteLine($"DATA     seq={client + 1} length={data}");
Console.WriteLine($"ACK      ack={client + 1 + data}");`,
      output: `SYN      seq=1000
SYN-ACK  seq=5000 ack=1001
ACK      seq=1001 ack=5001
DATA     seq=1001 length=200
ACK      ack=1201`,
    },
    { type: 'h', text: { en: 'Example 3: See connection states', gu: 'ઉદાહરણ 3: Connection states જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'These commands list the TCP connections of your own computer. The output is a sample.',
        gu: 'આ commands તમારા પોતાના computer નાં TCP connections બતાવે છે. Output નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `# Windows
netstat -an -p tcp

# Linux
ss -tan

# Sample Windows output
  Proto  Local Address          Foreign Address        State
  TCP    0.0.0.0:5000           0.0.0.0:0              LISTENING
  TCP    192.168.1.25:52344     192.0.2.10:443         ESTABLISHED
  TCP    192.168.1.25:52340     192.0.2.10:443         TIME_WAIT`,
    },
    {
      type: 'p',
      text: {
        en: '**TIME_WAIT** is normal after closing. The side that closed first waits so that late packets do not confuse a new connection.',
        gu: 'બંધ કર્યા પછી **TIME_WAIT** સામાન્ય છે. પહેલાં બંધ કરનાર બાજુ રાહ જુએ છે જેથી મોડા પહોંચેલા packets નવા connection ને ગૂંચવે નહીં.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Open port and closed port', gu: 'ઉદાહરણ 4: ખુલ્લો port અને બંધ port' } },
    {
      type: 'p',
      text: {
        en: '`ConnectAsync` finishes only after the handshake. When nothing listens on the port, the reply is a reset and we get an error. All of this stays on your own computer.',
        gu: '`ConnectAsync` handshake પૂરો થયા પછી જ પૂરું થાય છે. Port પર કોઈ સાંભળતું ન હોય તો reset મળે છે અને error આવે છે. આ બધું તમારા પોતાના computer પર જ રહે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using System.Net.Sockets;

var listener = new TcpListener(IPAddress.Loopback, 0);
listener.Start();
var target = (IPEndPoint)listener.LocalEndpoint;

using (var first = new TcpClient())
{
    await first.ConnectAsync(target);
    Console.WriteLine($"Connected: {first.Connected}");
}

listener.Stop();

try
{
    using var second = new TcpClient();
    await second.ConnectAsync(target);
}
catch (SocketException ex)
{
    Console.WriteLine($"Failed: {ex.SocketErrorCode}");
}`,
      output: `Connected: True
Failed: ConnectionRefused`,
    },
    { type: 'h', text: { en: 'Example 5: Timeout and retry', gu: 'ઉદાહરણ 5: Timeout અને retry' } },
    {
      type: 'p',
      text: {
        en: 'A service may start a little after your application. Try a few times, give every attempt a time limit and wait between tries. Here we start the server after the first failure.',
        gu: 'કોઈ service તમારી application કરતાં થોડી મોડી શરૂ થાય. થોડી વાર પ્રયત્ન કરો, દરેક પ્રયત્નને સમય મર્યાદા આપો અને વચ્ચે થોડું રોકાઓ. અહીં પહેલી નિષ્ફળતા પછી server શરૂ કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using System.Net.Sockets;

var probe = new TcpListener(IPAddress.Loopback, 0);
probe.Start();
var target = (IPEndPoint)probe.LocalEndpoint;
probe.Stop();

TcpListener? server = null;

for (int attempt = 1; attempt <= 3; attempt++)
{
    using var client = new TcpClient();
    using var limit = new CancellationTokenSource(TimeSpan.FromSeconds(5));

    try
    {
        await client.ConnectAsync(target, limit.Token);
        Console.WriteLine($"Attempt {attempt}: connected");
        break;
    }
    catch (Exception ex) when (ex is SocketException or OperationCanceledException)
    {
        Console.WriteLine($"Attempt {attempt}: failed");
        server = new TcpListener(target);
        server.Start();
        await Task.Delay(200);
    }
}

server?.Stop();`,
      output: `Attempt 1: failed
Attempt 2: connected`,
    },
    {
      type: 'tip',
      text: {
        en: 'In real applications, wait longer after each failed try and stop after a limit, so you do not overload a struggling server.',
        gu: 'સાચી applications માં દરેક નિષ્ફળતા પછી વધારે રાહ જુઓ અને મર્યાદા પછી અટકો, જેથી તકલીફમાં હોય તે server પર ભાર ન વધે.',
      },
    },
  ],
  questions: [],
};

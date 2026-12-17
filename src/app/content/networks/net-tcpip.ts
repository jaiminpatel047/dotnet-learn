import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-tcpip',
  title: { en: 'TCP/IP Model', gu: 'TCP/IP Model' },
  summary: { en: 'The four-layer model that the real internet is built on.', gu: 'સાચું internet જેના પર બનેલું છે તે ચાર layers વાળું model.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'The **TCP/IP model** is a set of rules (protocols) in four layers: **Application**, **Transport**, **Internet** and **Link**. It is named after its two most famous protocols, TCP and IP.',
        gu: '**TCP/IP model** ચાર layers માં ગોઠવેલા નિયમો (protocols) નો સમૂહ છે: **Application**, **Transport**, **Internet** અને **Link**. તેનું નામ તેના બે સૌથી જાણીતા protocols, TCP અને IP, પરથી પડ્યું છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A phone, a Windows laptop and a Linux server are made by different companies. They can still talk because they all follow the same TCP/IP rules.',
        gu: 'Phone, Windows laptop અને Linux server જુદી જુદી companies બનાવે છે. છતાં તે વાત કરી શકે છે કારણ કે બધા એક જ TCP/IP નિયમો પાળે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A long letter is sent as several numbered envelopes. **IP** is the address on each envelope. **TCP** is the numbering and the "I received it" reply. The **application** is the letter itself. The **link** is the van or the train that carries it on each part of the trip.',
        gu: 'લાંબો પત્ર નંબર આપેલા અનેક કવરમાં મોકલાય છે. **IP** દરેક કવર પરનું સરનામું છે. **TCP** એ નંબર આપવા અને "મને મળ્યું" એવો જવાબ છે. **Application** એ પત્ર પોતે છે. **Link** એ મુસાફરીના દરેક ભાગમાં કવર લઈ જતી van કે train છે.',
      },
    },
    { type: 'h', text: { en: 'The four layers', gu: 'ચાર layers' } },
    {
      type: 'table',
      head: [
        { en: 'TCP/IP layer', gu: 'TCP/IP layer' },
        { en: 'Matches OSI', gu: 'OSI સાથે મેળ' },
        { en: 'Protocols', gu: 'Protocols' },
      ],
      rows: [
        [{ en: 'Application', gu: 'Application' }, { en: '5, 6, 7', gu: '5, 6, 7' }, { en: 'HTTP, DNS, SMTP, SSH', gu: 'HTTP, DNS, SMTP, SSH' }],
        [{ en: 'Transport', gu: 'Transport' }, { en: '4', gu: '4' }, { en: 'TCP, UDP', gu: 'TCP, UDP' }],
        [{ en: 'Internet', gu: 'Internet' }, { en: '3', gu: '3' }, { en: 'IPv4, IPv6, ICMP', gu: 'IPv4, IPv6, ICMP' }],
        [{ en: 'Link', gu: 'Link' }, { en: '1, 2', gu: '1, 2' }, { en: 'Ethernet, Wi-Fi', gu: 'Ethernet, Wi-Fi' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The application hands data to the transport layer.', gu: 'Application data transport layer ને આપે છે.' },
        { en: 'TCP cuts it into **segments** and adds port numbers and sequence numbers.', gu: 'TCP તેના **segments** કરે છે અને port numbers તથા sequence numbers ઉમેરે છે.' },
        { en: 'IP adds the source and destination **IP addresses**. Routers read only this to forward the packet.', gu: 'IP મોકલનાર અને મેળવનારનાં **IP addresses** ઉમેરે છે. Routers packet આગળ મોકલવા ફક્ત આ વાંચે છે.' },
        { en: 'The link layer adds **MAC addresses** for the next hop. These change at every router.', gu: 'Link layer આગળના hop માટે **MAC addresses** ઉમેરે છે. તે દરેક router પર બદલાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use this model when you work with real tools: HTTP APIs, firewalls, ports and packet captures. As a developer you mostly write the application layer, and the operating system handles the rest.',
        gu: 'સાચા tools સાથે કામ કરતી વખતે આ model વાપરો: HTTP APIs, firewalls, ports અને packet captures. Developer તરીકે તમે મોટે ભાગે application layer લખો છો, બાકીનું operating system સંભાળે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking TCP/IP means only TCP and IP. UDP, ICMP, DNS and HTTP are all part of the family.', gu: 'TCP/IP એટલે ફક્ત TCP અને IP એમ માનવું. UDP, ICMP, DNS અને HTTP પણ આ પરિવારનો ભાગ છે.' },
        { en: 'Thinking IP guarantees delivery. It does not; TCP adds that guarantee by resending.', gu: 'IP delivery ની ખાતરી આપે છે એમ માનવું. તે નથી આપતું; TCP ફરી મોકલીને તે ખાતરી ઉમેરે છે.' },
        { en: 'Expecting one `send` to arrive as exactly one `receive` over TCP. TCP is a stream of bytes.', gu: 'TCP માં એક `send` બરાબર એક `receive` રૂપે પહોંચશે એમ માનવું. TCP એ bytes નો stream છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: OSI beside TCP/IP', gu: 'ઉદાહરણ 1: OSI અને TCP/IP બાજુ બાજુમાં' } },
    {
      type: 'p',
      text: {
        en: 'This diagram shows how seven layers fold into four.',
        gu: 'આ diagram બતાવે છે કે સાત layers ચારમાં કેવી રીતે સમાય છે.',
      },
    },
    {
      type: 'code',
      code: `OSI                     TCP/IP
7 Application   \\
6 Presentation   >----  Application   (HTTP, DNS)
5 Session       /
4 Transport     ------  Transport     (TCP, UDP)
3 Network       ------  Internet      (IP)
2 Data Link     \\
1 Physical      /-----  Link          (Ethernet, Wi-Fi)`,
    },
    { type: 'h', text: { en: 'Example 2: The cost of headers', gu: 'ઉદાહરણ 2: Headers નો ખર્ચ' } },
    {
      type: 'p',
      text: {
        en: 'We add typical header sizes to 100 bytes of data. TCP and IPv4 headers are at least 20 bytes each, and Ethernet adds 18.',
        gu: 'આપણે 100 bytes data માં સામાન્ય header sizes ઉમેરીએ છીએ. TCP અને IPv4 headers ઓછામાં ઓછા 20-20 bytes ના હોય છે અને Ethernet 18 ઉમેરે છે.',
      },
    },
    {
      type: 'code',
      code: `int data = 100;
int segment = data + 20;
int packet = segment + 20;
int frame = packet + 18;

Console.WriteLine($"Segment: {segment} bytes");
Console.WriteLine($"Packet:  {packet} bytes");
Console.WriteLine($"Frame:   {frame} bytes");
Console.WriteLine($"Extra:   {frame - data} bytes");`,
      output: `Segment: 120 bytes
Packet:  140 bytes
Frame:   158 bytes
Extra:   58 bytes`,
    },
    { type: 'h', text: { en: 'Example 3: Cutting data into segments', gu: 'ઉદાહરણ 3: Data ના segments કરવા' } },
    {
      type: 'p',
      text: {
        en: 'On normal Ethernet one TCP segment carries up to about 1460 bytes of data. Larger data is split, and each part gets the number of its first byte.',
        gu: 'સામાન્ય Ethernet પર એક TCP segment માં આશરે 1460 bytes સુધી data જાય છે. મોટો data ભાગોમાં વહેંચાય છે અને દરેક ભાગને તેના પહેલા byte નો નંબર મળે છે.',
      },
    },
    {
      type: 'code',
      code: `int total = 4000;
int maxSize = 1460;

for (int start = 0; start < total; start += maxSize)
{
    int size = Math.Min(maxSize, total - start);
    Console.WriteLine($"Segment from byte {start}, size {size}");
}`,
      output: `Segment from byte 0, size 1460
Segment from byte 1460, size 1460
Segment from byte 2920, size 1080`,
    },
    { type: 'h', text: { en: 'Example 4: Watch the layers with curl', gu: 'ઉદાહરણ 4: curl થી layers જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'The `-v` option prints what happens on the way. You will see the IP address (Internet layer), the port (Transport layer) and the HTTP messages (Application layer). The lines below are a shortened sample.',
        gu: '`-v` option રસ્તામાં શું થાય છે તે બતાવે છે. તમને IP address (Internet layer), port (Transport layer) અને HTTP messages (Application layer) દેખાશે. નીચેની lines ટૂંકાવેલો નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `curl -v http://example.com

# Sample output (your address will differ)
*   Trying 192.0.2.10:80...
* Connected to example.com (192.0.2.10) port 80
> GET / HTTP/1.1
> Host: example.com
>
< HTTP/1.1 200 OK
< Content-Type: text/html`,
    },
    { type: 'h', text: { en: 'Example 5: All layers in one C# program', gu: 'ઉદાહરણ 5: એક C# program માં બધા layers' } },
    {
      type: 'p',
      text: {
        en: 'A tiny server and client run on your own computer (`127.0.0.1`). Your code writes only the application message; the operating system does TCP and IP.',
        gu: 'એક નાનો server અને client તમારા પોતાના computer (`127.0.0.1`) પર ચાલે છે. તમારો code ફક્ત application message લખે છે; TCP અને IP operating system કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using System.Net.Sockets;

var listener = new TcpListener(IPAddress.Loopback, 0);
listener.Start();
int port = ((IPEndPoint)listener.LocalEndpoint).Port;

var serverTask = Task.Run(async () =>
{
    using var server = await listener.AcceptTcpClientAsync();
    using var stream = server.GetStream();
    using var reader = new StreamReader(stream);
    using var writer = new StreamWriter(stream) { AutoFlush = true };

    string? request = await reader.ReadLineAsync();
    await writer.WriteLineAsync($"Server got: {request}");
});

using var client = new TcpClient();
await client.ConnectAsync(IPAddress.Loopback, port);
using var clientStream = client.GetStream();
using var clientReader = new StreamReader(clientStream);
using var clientWriter = new StreamWriter(clientStream) { AutoFlush = true };

await clientWriter.WriteLineAsync("GET price");
Console.WriteLine(await clientReader.ReadLineAsync());

await serverTask;
listener.Stop();`,
      output: `Server got: GET price`,
    },
    {
      type: 'p',
      text: {
        en: 'Port `0` asks the operating system to pick any free port. A line break marks where one message ends, because TCP does not keep message borders.',
        gu: 'Port `0` એટલે operating system ને કોઈ પણ ખાલી port પસંદ કરવા કહેવું. Line break એક message ક્યાં પૂરો થાય છે તે બતાવે છે, કારણ કે TCP message ની સીમા જાળવતું નથી.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'OSI is mostly for talking and learning. TCP/IP is what actually runs.',
        gu: 'OSI મોટે ભાગે સમજવા અને ચર્ચા કરવા માટે છે. ખરેખર ચાલે છે તે TCP/IP છે.',
      },
    },
  ],
  questions: [],
};

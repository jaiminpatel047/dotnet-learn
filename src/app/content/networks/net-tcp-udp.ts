import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-tcp-udp',
  title: { en: 'TCP vs UDP', gu: 'TCP vs UDP' },
  summary: { en: 'Two ways to send data: one is reliable and ordered, the other is light and fast.', gu: 'Data મોકલવાની બે રીત: એક ભરોસાપાત્ર અને ક્રમવાર, બીજી હળવી અને ઝડપી.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**TCP** and **UDP** are the two main transport protocols. TCP makes a connection, resends lost data and keeps the order. UDP just sends separate messages called **datagrams** and promises nothing.',
        gu: '**TCP** અને **UDP** બે મુખ્ય transport protocols છે. TCP connection બનાવે છે, ખોવાયેલો data ફરી મોકલે છે અને ક્રમ જાળવે છે. UDP ફક્ત **datagrams** નામના અલગ messages મોકલે છે અને કોઈ વચન આપતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need both', gu: 'બંનેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A bank transfer must arrive complete and in order. In a live video call an old picture that arrives late is useless, so it is better to skip it than to wait.',
        gu: 'Bank transfer પૂરું અને ક્રમવાર પહોંચવું જ જોઈએ. Live video call માં મોડું પહોંચેલું જૂનું ચિત્ર નકામું છે, એટલે રાહ જોવા કરતાં તેને છોડી દેવું સારું.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'TCP is a phone call: you connect, speak in order and ask "did you hear me?". UDP is an announcement on a loudspeaker: it is spoken once, and if you missed it, it is gone.',
        gu: 'TCP phone call જેવું છે: connect કરો, ક્રમમાં બોલો અને પૂછો "સંભળાયું?". UDP loudspeaker પરની જાહેરાત જેવું છે: એક વાર બોલાય છે, ચૂકી ગયા તો ગઈ.',
      },
    },
    { type: 'h', text: { en: 'Comparison', gu: 'સરખામણી' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'TCP', gu: 'TCP' },
        { en: 'UDP', gu: 'UDP' },
      ],
      rows: [
        [{ en: 'Connection', gu: 'Connection' }, { en: 'Yes, with a handshake.', gu: 'હા, handshake સાથે.' }, { en: 'No.', gu: 'ના.' }],
        [{ en: 'Delivery', gu: 'Delivery' }, { en: 'Resends lost data.', gu: 'ખોવાયેલો data ફરી મોકલે.' }, { en: 'No resend.', gu: 'ફરી મોકલતું નથી.' }],
        [{ en: 'Order', gu: 'ક્રમ' }, { en: 'Kept.', gu: 'જળવાય છે.' }, { en: 'Not kept.', gu: 'જળવાતો નથી.' }],
        [{ en: 'Shape of data', gu: 'Data નું રૂપ' }, { en: 'A stream of bytes.', gu: 'Bytes નો stream.' }, { en: 'Separate messages.', gu: 'અલગ messages.' }],
        [{ en: 'Header', gu: 'Header' }, { en: 'At least 20 bytes.', gu: 'ઓછામાં ઓછા 20 bytes.' }, { en: '8 bytes.', gu: '8 bytes.' }],
        [{ en: 'Used by', gu: 'કોણ વાપરે' }, { en: 'HTTP/1.1, HTTP/2, email, databases.', gu: 'HTTP/1.1, HTTP/2, email, databases.' }, { en: 'DNS, voice, games, HTTP/3 (QUIC).', gu: 'DNS, voice, games, HTTP/3 (QUIC).' }],
      ],
    },
    { type: 'h', text: { en: 'How TCP stays reliable', gu: 'TCP ભરોસાપાત્ર કેવી રીતે રહે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Every byte has a **sequence number**.', gu: 'દરેક byte ને **sequence number** હોય છે.' },
        { en: 'The receiver replies with an **ACK**. Missing data is sent again.', gu: 'મેળવનાર **ACK** થી જવાબ આપે છે. ખૂટતો data ફરી મોકલાય છે.' },
        { en: '**Flow control** stops a fast sender from flooding a slow receiver, and **congestion control** slows down when the network is busy.', gu: '**Flow control** ઝડપી sender ને ધીમા receiver પર ભાર નાખતાં રોકે છે, અને network વ્યસ્ત હોય ત્યારે **congestion control** ઝડપ ઘટાડે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે કયું વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Choose TCP by default. Choose UDP only when fresh data matters more than complete data and you can handle loss yourself or use a protocol that does.',
        gu: 'સામાન્ય રીતે TCP પસંદ કરો. પૂરા data કરતાં તાજો data વધારે મહત્વનો હોય અને loss તમે જાતે કે કોઈ protocol થી સંભાળી શકો ત્યારે જ UDP પસંદ કરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Believing one TCP write equals one read. Bytes can be joined or split.', gu: 'એક TCP write એટલે એક read એમ માનવું. Bytes જોડાઈ કે તૂટી શકે છે.' },
        { en: 'Sending huge UDP datagrams. Big ones get fragmented and are lost more easily.', gu: 'બહુ મોટા UDP datagrams મોકલવા. મોટા datagrams ના ટુકડા થાય છે અને સહેલાઈથી ખોવાય છે.' },
        { en: 'Saying UDP is always faster. Rebuilding reliability badly on top of it can be slower than TCP.', gu: 'UDP હંમેશાં ઝડપી છે એમ કહેવું. તેના પર reliability ખરાબ રીતે ફરી બનાવો તો TCP કરતાં ધીમું થઈ શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Picture the difference', gu: 'ઉદાહરણ 1: ફરકનું ચિત્ર' } },
    {
      type: 'p',
      text: {
        en: 'Three messages are sent and number 2 is lost on the way.',
        gu: 'ત્રણ messages મોકલાય છે અને નંબર 2 રસ્તામાં ખોવાય છે.',
      },
    },
    {
      type: 'code',
      code: `TCP:  send 1, 2, 3 ---- 2 is lost ----> no ACK for 2
      send 2 again   --------------->
      application receives: 1 2 3

UDP:  send 1, 2, 3 ---- 2 is lost ---->
      application receives: 1 3`,
    },
    { type: 'h', text: { en: 'Example 2: Send a UDP message', gu: 'ઉદાહરણ 2: UDP message મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'No connection is made. We send straight to an address and port on our own computer.',
        gu: 'કોઈ connection બનતું નથી. આપણે આપણા જ computer ના address અને port પર સીધું મોકલીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using System.Net.Sockets;
using System.Text;

using var receiver = new UdpClient(new IPEndPoint(IPAddress.Loopback, 0));
var target = (IPEndPoint)receiver.Client.LocalEndPoint!;

using var sender = new UdpClient();
byte[] data = Encoding.UTF8.GetBytes("temperature=31");
await sender.SendAsync(data, target);

var result = await receiver.ReceiveAsync();
Console.WriteLine(Encoding.UTF8.GetString(result.Buffer));`,
      output: `temperature=31`,
    },
    { type: 'h', text: { en: 'Example 3: UDP keeps message borders', gu: 'ઉદાહરણ 3: UDP message ની સીમા જાળવે છે' } },
    {
      type: 'p',
      text: {
        en: 'Two sends give two receives. On loopback they arrive in order, but a real network does not promise that.',
        gu: 'બે send થી બે receive મળે છે. Loopback પર તે ક્રમમાં પહોંચે છે, પણ સાચું network એવું વચન આપતું નથી.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using System.Net.Sockets;
using System.Text;

using var receiver = new UdpClient(new IPEndPoint(IPAddress.Loopback, 0));
var target = (IPEndPoint)receiver.Client.LocalEndPoint!;
using var sender = new UdpClient();

await sender.SendAsync(Encoding.UTF8.GetBytes("one"), target);
await sender.SendAsync(Encoding.UTF8.GetBytes("two"), target);

for (int i = 0; i < 2; i++)
{
    var result = await receiver.ReceiveAsync();
    Console.WriteLine($"got {result.Buffer.Length} bytes: {Encoding.UTF8.GetString(result.Buffer)}");
}`,
      output: `got 3 bytes: one
got 3 bytes: two`,
    },
    { type: 'h', text: { en: 'Example 4: Framing a TCP stream', gu: 'ઉદાહરણ 4: TCP stream માં framing' } },
    {
      type: 'p',
      text: {
        en: 'TCP has no message borders, so your program must mark them. Here each message ends with a line break.',
        gu: 'TCP માં message ની સીમા નથી, એટલે તમારા program એ તે બતાવવી પડે. અહીં દરેક message line break થી પૂરો થાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using System.Net.Sockets;
using System.Text;

var listener = new TcpListener(IPAddress.Loopback, 0);
listener.Start();
var target = (IPEndPoint)listener.LocalEndpoint;

var sendTask = Task.Run(async () =>
{
    using var client = new TcpClient();
    await client.ConnectAsync(target);
    var stream = client.GetStream();
    await stream.WriteAsync(Encoding.UTF8.GetBytes("order:1\\nord"));
    await stream.WriteAsync(Encoding.UTF8.GetBytes("er:2\\n"));
});

using var server = await listener.AcceptTcpClientAsync();
using var reader = new StreamReader(server.GetStream());

while (await reader.ReadLineAsync() is string line)
{
    Console.WriteLine($"message: {line}");
}

await sendTask;
listener.Stop();`,
      output: `message: order:1
message: order:2`,
    },
    {
      type: 'p',
      text: {
        en: 'The second message was written in two pieces, yet the reader rebuilt it correctly.',
        gu: 'બીજો message બે ટુકડામાં લખાયો હતો, છતાં reader એ તેને બરાબર જોડ્યો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Reliability on a lossy link', gu: 'ઉદાહરણ 5: Data ખોવાય તેવી link પર reliability' } },
    {
      type: 'p',
      text: {
        en: 'This simulation shows the idea behind TCP: send, wait for an ACK, and resend if none comes. Real TCP sends many segments before waiting.',
        gu: 'આ simulation TCP નો વિચાર બતાવે છે: મોકલો, ACK ની રાહ જુઓ, ન આવે તો ફરી મોકલો. સાચું TCP રાહ જોતાં પહેલાં ઘણા segments મોકલે છે.',
      },
    },
    {
      type: 'code',
      code: `string[] parts = { "Hel", "lo ", "you" };
int attempt = 0;
string received = "";

for (int i = 0; i < parts.Length; i++)
{
    bool acked = false;
    while (!acked)
    {
        attempt++;
        bool lost = attempt % 3 == 0;

        if (lost)
        {
            Console.WriteLine($"part {i + 1} lost, resending");
            continue;
        }

        received += parts[i];
        acked = true;
        Console.WriteLine($"part {i + 1} ACK");
    }
}

Console.WriteLine($"Received: {received}");`,
      output: `part 1 ACK
part 2 ACK
part 3 lost, resending
part 3 ACK
Received: Hello you`,
    },
    {
      type: 'tip',
      text: {
        en: 'TCP guarantees the bytes reach the other side of the connection, not that the application processed them. For that, the application must reply.',
        gu: 'TCP ખાતરી આપે છે કે bytes connection ના બીજા છેડે પહોંચે, application એ તેને process કર્યા તેની નહીં. તે માટે application એ જવાબ આપવો પડે.',
      },
    },
  ],
  questions: [],
};

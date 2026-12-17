import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-bandwidth',
  title: { en: 'Bandwidth and Throughput', gu: 'Bandwidth અને Throughput' },
  summary: { en: 'How much a link can carry, and how much you actually get.', gu: 'Link કેટલું લઈ જઈ શકે, અને તમને ખરેખર કેટલું મળે છે.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Bandwidth** is the maximum amount of data a link can carry per second. **Throughput** is the amount that really gets through. Throughput is normally lower than bandwidth.',
        gu: '**Bandwidth** એટલે link દર second વધુમાં વધુ કેટલો data લઈ જઈ શકે. **Throughput** એટલે ખરેખર કેટલો પહોંચે છે. Throughput સામાન્ય રીતે bandwidth કરતાં ઓછો હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Why it matters', gu: 'તે કેમ મહત્વનું છે' } },
    {
      type: 'p',
      text: {
        en: 'It decides how long downloads, backups and video take, and how many users a server link can serve. It also affects cloud bills, since outgoing data is often charged.',
        gu: 'Download, backup અને video માં કેટલો સમય લાગશે, અને server ની link કેટલા users સંભાળશે તે તેનાથી નક્કી થાય છે. Cloud bill પર પણ અસર પડે છે, કારણ કે બહાર જતા data નો ઘણી વાર ચાર્જ લાગે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A road with more lanes can carry more cars (bandwidth). With traffic jams and signals, fewer cars actually pass per hour (throughput). The time one car takes is latency.',
        gu: 'વધુ lanes વાળો રસ્તો વધુ ગાડીઓ લઈ શકે (bandwidth). Traffic jam અને signal ને લીધે દર કલાકે ખરેખર ઓછી ગાડીઓ પસાર થાય (throughput). એક ગાડીને લાગતો સમય latency છે.',
      },
    },
    { type: 'h', text: { en: 'Units', gu: 'Units' } },
    {
      type: 'table',
      head: [
        { en: 'Written as', gu: 'લખાણ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'b', gu: 'b' }, { en: 'bit. Link speeds use bits: Mbps, Gbps.', gu: 'bit. Link ની ઝડપ bits માં: Mbps, Gbps.' }],
        [{ en: 'B', gu: 'B' }, { en: 'byte = 8 bits. File sizes use bytes: MB, GB.', gu: 'byte = 8 bits. File size bytes માં: MB, GB.' }],
        [{ en: '100 Mbps', gu: '100 Mbps' }, { en: 'At most 12.5 MB per second.', gu: 'વધુમાં વધુ 12.5 MB પ્રતિ second.' }],
      ],
    },
    { type: 'h', text: { en: 'What limits throughput', gu: 'Throughput ને શું રોકે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The **bottleneck**: the slowest part of the path (link, disk, CPU or database).', gu: '**Bottleneck**: રસ્તાનો સૌથી ધીમો ભાગ (link, disk, CPU કે database).' },
        { en: '**Sharing**: other users and programs use the same link.', gu: '**વહેંચણી**: બીજા users અને programs એ જ link વાપરે છે.' },
        { en: '**Packet loss**: TCP slows down and sends again.', gu: '**Packet loss**: TCP ધીમું પડે છે અને ફરી મોકલે છે.' },
        { en: '**Latency**: TCP can only have a limited amount of unconfirmed data in flight (the window).', gu: '**Latency**: TCP માં confirm ન થયેલો data અમુક હદ (window) સુધી જ રસ્તામાં હોઈ શકે.' },
        { en: '**Overhead**: headers and encryption take some of the capacity.', gu: '**Overhead**: headers અને encryption થોડી capacity લઈ લે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to care and common mistakes', gu: 'ક્યારે ધ્યાન આપવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Care about it for large files, streaming, backups and busy APIs.', gu: 'મોટી files, streaming, backup અને વ્યસ્ત APIs માટે ધ્યાન આપો.' },
        { en: 'Mixing up **Mb** and **MB**. They differ by 8 times.', gu: '**Mb** અને **MB** માં ગૂંચવણ. બંનેમાં 8 ગણો ફરક છે.' },
        { en: 'Buying more bandwidth when the real problem is latency or a slow database.', gu: 'ખરી સમસ્યા latency કે ધીમું database હોય ત્યારે વધુ bandwidth ખરીદવી.' },
        { en: 'Sending large uncompressed JSON or full size images.', gu: 'Compress કર્યા વગરનું મોટું JSON કે full size images મોકલવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Download time', gu: 'ઉદાહરણ 1: Download નો સમય' } },
    {
      type: 'p',
      text: {
        en: 'Multiply bytes by 8 to get bits, then divide by the speed. This is the best case.',
        gu: 'Bits મેળવવા bytes ને 8 વડે ગુણો, પછી ઝડપથી ભાગો. આ સૌથી સારી સ્થિતિ છે.',
      },
    },
    {
      type: 'code',
      code: `using System;

double fileMegabytes = 700;

foreach (var mbps in new[] { 10, 100, 1000 })
{
    double seconds = fileMegabytes * 8 / mbps;
    Console.WriteLine($"{mbps} Mbps: {seconds:0.0} seconds");
}`,
      output: `10 Mbps: 560.0 seconds
100 Mbps: 56.0 seconds
1000 Mbps: 5.6 seconds`,
    },
    { type: 'h', text: { en: 'Example 2: The slowest part wins', gu: 'ઉદાહરણ 2: સૌથી ધીમો ભાગ નક્કી કરે' } },
    {
      type: 'p',
      text: {
        en: 'A fast office link does not help if something else on the path is slower.',
        gu: 'રસ્તામાં બીજું કંઈ ધીમું હોય તો ઝડપી office link કામ આવતી નથી.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Linq;

var path = new (string Part, int Mbps)[]
{
    ("Server network card", 10000),
    ("Office internet link", 500),
    ("User Wi-Fi", 60)
};

var bottleneck = path.MinBy(p => p.Mbps);
Console.WriteLine($"Best throughput: {bottleneck.Mbps} Mbps");
Console.WriteLine($"Bottleneck: {bottleneck.Part}");`,
      output: `Best throughput: 60 Mbps
Bottleneck: User Wi-Fi`,
    },
    { type: 'h', text: { en: 'Example 3: Latency limits one connection', gu: 'ઉદાહરણ 3: Latency એક connection ને રોકે છે' } },
    {
      type: 'p',
      text: {
        en: 'With a fixed window, the maximum is about window size divided by RTT. Modern TCP grows the window using window scaling, but the rule explains why far away servers can feel slow.',
        gu: 'Window નક્કી હોય તો મહત્તમ ઝડપ લગભગ window size ભાગ્યા RTT જેટલી હોય. આધુનિક TCP window scaling થી window મોટી કરે છે, પણ આ નિયમ સમજાવે છે કે દૂરના server ધીમા કેમ લાગે.',
      },
    },
    {
      type: 'code',
      code: `using System;

int windowBytes = 65535;

foreach (var rttMs in new[] { 1, 20, 200 })
{
    double mbps = windowBytes * 8 / (rttMs / 1000.0) / 1_000_000;
    Console.WriteLine($"RTT {rttMs} ms: at most {mbps:0.0} Mbps");
}`,
      output: `RTT 1 ms: at most 524.3 Mbps
RTT 20 ms: at most 26.2 Mbps
RTT 200 ms: at most 2.6 Mbps`,
    },
    { type: 'h', text: { en: 'Example 4: Compression saves bandwidth', gu: 'ઉદાહરણ 4: Compression થી bandwidth બચે' } },
    {
      type: 'p',
      text: {
        en: 'JSON repeats the same field names, so it shrinks very well. This example uses very repetitive data, so real savings are usually smaller.',
        gu: 'JSON માં એ જ field names વારંવાર આવે છે, એટલે તે સારી રીતે નાનું થાય છે. આ ઉદાહરણનો data ખૂબ repetitive છે, એટલે ખરી બચત સામાન્ય રીતે ઓછી હોય છે.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.IO;
using System.IO.Compression;
using System.Text;

var json = new StringBuilder("[");
for (int i = 1; i <= 1000; i++)
{
    json.Append("{\\"city\\":\\"Surat\\",\\"status\\":\\"active\\"},");
}
json[json.Length - 1] = ']';

byte[] original = Encoding.UTF8.GetBytes(json.ToString());

using var buffer = new MemoryStream();
using (var gzip = new GZipStream(buffer, CompressionLevel.Optimal, leaveOpen: true))
{
    gzip.Write(original);
}

Console.WriteLine($"Original: {original.Length} bytes");
Console.WriteLine($"Smaller than 2 percent: {buffer.Length < original.Length / 50}");`,
      output: `Original: 35001 bytes
Smaller than 2 percent: True`,
    },
    { type: 'h', text: { en: 'Example 5: Test your own network', gu: 'ઉદાહરણ 5: પોતાનું network test કરો' } },
    {
      type: 'p',
      text: {
        en: '`iperf3` measures throughput between **two machines that you own**. The result shown is a made-up sample.',
        gu: '`iperf3` **તમારા પોતાના બે machines** વચ્ચેનો throughput માપે છે. બતાવેલું result બનાવેલો નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `# on machine A (192.168.1.20)
iperf3 -s

# on machine B, test for 10 seconds
iperf3 -c 192.168.1.20 -t 10

# sample summary line
[  5]   0.00-10.00  sec   112 MBytes  94.0 Mbits/sec   receiver`,
    },
    {
      type: 'tip',
      text: {
        en: 'A wired link near 94 Mbits/sec usually means something is running at 100 Mbps: check the cable and the switch port.',
        gu: 'Wired link 94 Mbits/sec ની આસપાસ હોય તો સામાન્ય રીતે કંઈક 100 Mbps પર ચાલે છે: cable અને switch port ચકાસો.',
      },
    },
  ],
  questions: [],
};

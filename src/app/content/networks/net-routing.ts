import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-routing',
  title: { en: 'Routing', gu: 'Routing' },
  summary: { en: 'How packets find their way from one network to another.', gu: 'Packets એક network થી બીજા network સુધી રસ્તો કેવી રીતે શોધે છે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Routing** is choosing where to send a packet next so that it reaches another network. Each router only decides the **next hop**. No single router carries the packet the whole way.',
        gu: '**Routing** એટલે packet બીજા network સુધી પહોંચે તે માટે આગળ ક્યાં મોકલવો તે નક્કી કરવું. દરેક router ફક્ત **next hop** નક્કી કરે છે. કોઈ એક router packet ને આખો રસ્તો લઈ જતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The internet is many separate networks joined together. A device can talk directly only to its own local network. For everything else it needs someone who knows the way.',
        gu: 'Internet ઘણા અલગ networks નું જોડાણ છે. Device ફક્ત પોતાના local network સાથે સીધી વાત કરી શકે. બાકી બધા માટે રસ્તો જાણનાર કોઈ જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A courier parcel moves hub by hub. Each hub reads the PIN code and only decides which hub is next.',
        gu: 'Courier parcel એક hub થી બીજા hub જાય છે. દરેક hub PIN code વાંચીને ફક્ત આગળનું hub નક્કી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Every device keeps a **routing table**: destination range, next hop (gateway) and interface.', gu: 'દરેક device **routing table** રાખે છે: destination range, next hop (gateway) અને interface.' },
        { en: 'When several routes match, the **longest prefix** wins: `/24` is more exact than `/16`.', gu: 'એકથી વધુ routes મેળ ખાય ત્યારે **longest prefix** જીતે છે: `/24` એ `/16` કરતાં વધુ ચોક્કસ છે.' },
        { en: '`0.0.0.0/0` is the **default route**, used when nothing else matches.', gu: '`0.0.0.0/0` **default route** છે, બીજું કંઈ મેળ ન ખાય ત્યારે વપરાય.' },
        { en: 'Each hop lowers the **TTL** by 1. At 0 the packet is dropped, so loops do not run for ever.', gu: 'દરેક hop **TTL** માંથી 1 ઘટાડે છે. 0 થાય એટલે packet ફેંકી દેવાય, જેથી loop કાયમ ન ચાલે.' },
      ],
    },
    { type: 'h', text: { en: 'Static and dynamic routing', gu: 'Static અને dynamic routing' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'પ્રકાર' },
        { en: 'When to use', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: 'Static', gu: 'Static' }, { en: 'Small network, routes typed by hand.', gu: 'નાનું network, routes હાથે લખેલા.' }],
        [{ en: 'OSPF', gu: 'OSPF' }, { en: 'Inside one organisation. Routers share changes automatically.', gu: 'એક સંસ્થાની અંદર. Routers ફેરફાર આપમેળે વહેંચે છે.' }],
        [{ en: 'BGP', gu: 'BGP' }, { en: 'Between large networks such as internet providers.', gu: 'Internet providers જેવા મોટા networks વચ્ચે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Adding a route one way only. Replies also need a path back.', gu: 'ફક્ત એક તરફનો route ઉમેરવો. જવાબ માટે પણ પાછો રસ્તો જોઈએ.' },
        { en: 'Two networks with the same address range, common when a VPN joins home `192.168.1.0/24` to the office.', gu: 'બે networks ની એક જ address range, VPN ઘરના `192.168.1.0/24` ને office સાથે જોડે ત્યારે ઘણી વાર બને.' },
        { en: 'A wrong default gateway: local machines work, but the internet does not.', gu: 'ખોટો default gateway: local machines ચાલે, પણ internet નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Look at your routing table', gu: 'ઉદાહરણ 1: તમારું routing table જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'These commands only read information.',
        gu: 'આ commands ફક્ત માહિતી વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `# Linux
ip route

# Windows
route print -4

# macOS
netstat -rn`,
    },
    { type: 'h', text: { en: 'Example 2: Read a sample table', gu: 'ઉદાહરણ 2: નમૂનારૂપ table વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'A sample from a Linux laptop. The first line is the default route. The second says the local network is reachable directly, with no gateway.',
        gu: 'Linux laptop નો નમૂનો. પહેલી line default route છે. બીજી કહે છે કે local network સુધી gateway વગર સીધું પહોંચાય છે.',
      },
    },
    {
      type: 'code',
      code: `default via 192.168.1.1 dev wlan0 metric 600
192.168.1.0/24 dev wlan0 proto kernel scope link src 192.168.1.10
10.20.0.0/16 via 192.168.1.254 dev wlan0`,
    },
    { type: 'h', text: { en: 'Example 3: Longest prefix match in C#', gu: 'ઉદાહરણ 3: C# માં longest prefix match' } },
    {
      type: 'p',
      text: {
        en: 'This small program does what a router does: find all matching routes and pick the most exact one.',
        gu: 'આ નાનો program router જેવું કામ કરે છે: મેળ ખાતા બધા routes શોધો અને સૌથી ચોક્કસ પસંદ કરો.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Linq;
using System.Net;

var routes = new (string Range, string NextHop)[]
{
    ("0.0.0.0/0", "192.168.1.1"),
    ("10.0.0.0/8", "192.168.1.2"),
    ("10.20.0.0/16", "192.168.1.3"),
    ("10.20.30.0/24", "192.168.1.4")
};

foreach (var target in new[] { "10.20.30.40", "10.20.99.1", "10.5.5.5", "192.0.2.80" })
{
    var address = IPAddress.Parse(target);
    var best = routes
        .Where(r => IPNetwork.Parse(r.Range).Contains(address))
        .OrderByDescending(r => IPNetwork.Parse(r.Range).PrefixLength)
        .First();
    Console.WriteLine($"{target} -> {best.NextHop} (matched {best.Range})");
}`,
      output: `10.20.30.40 -> 192.168.1.4 (matched 10.20.30.0/24)
10.20.99.1 -> 192.168.1.3 (matched 10.20.0.0/16)
10.5.5.5 -> 192.168.1.2 (matched 10.0.0.0/8)
192.0.2.80 -> 192.168.1.1 (matched 0.0.0.0/0)`,
    },
    { type: 'h', text: { en: 'Example 4: Trace the hops', gu: 'ઉદાહરણ 4: Hops શોધો' } },
    {
      type: 'p',
      text: {
        en: '`traceroute` sends packets with TTL 1, 2, 3 and so on. Each router that drops one usually replies, and that reveals the path. The output below is a made-up sample with documentation addresses.',
        gu: '`traceroute` TTL 1, 2, 3 એમ packets મોકલે છે. Packet ફેંકનાર router સામાન્ય રીતે જવાબ આપે છે, અને તેનાથી રસ્તો ખબર પડે છે. નીચેનું output documentation addresses વાળો બનાવેલો નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `$ traceroute example.com        # Windows: tracert example.com
 1  192.168.1.1     2 ms
 2  198.51.100.1    9 ms
 3  * * *
 4  203.0.113.20   31 ms
 5  192.0.2.80     32 ms`,
    },
    {
      type: 'p',
      text: {
        en: '`* * *` means that hop did not reply. If later hops answer, the path still works.',
        gu: '`* * *` એટલે તે hop એ જવાબ ન આપ્યો. પછીના hops જવાબ આપે તો રસ્તો ચાલુ જ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Join an office network', gu: 'ઉદાહરણ 5: Office network જોડો' } },
    {
      type: 'p',
      text: {
        en: 'A branch and a head office are linked by a small link network. Each router needs a route to the other side. These are sample commands for a lab with your own machines.',
        gu: 'Branch અને head office એક નાના link network થી જોડાયેલા છે. દરેક router ને બીજી બાજુનો route જોઈએ. આ તમારા પોતાના machines વાળી lab માટેના નમૂનારૂપ commands છે.',
      },
    },
    {
      type: 'code',
      code: `branch LAN 192.168.10.0/24 -- R1 (10.0.0.1) ===== (10.0.0.2) R2 -- office LAN 192.168.20.0/24

# on R1
sudo ip route add 192.168.20.0/24 via 10.0.0.2

# on R2
sudo ip route add 192.168.10.0/24 via 10.0.0.1

# on both, let Linux forward packets
sudo sysctl -w net.ipv4.ip_forward=1`,
    },
    {
      type: 'tip',
      text: {
        en: 'When something is unreachable, check in order: your own IP, the gateway, a far IP address, and only then the domain name.',
        gu: 'કંઈ ન પહોંચાય ત્યારે ક્રમમાં ચકાસો: પોતાનો IP, gateway, દૂરનું IP address, અને છેલ્લે domain નામ.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-mac-arp',
  title: { en: 'MAC Address and ARP', gu: 'MAC Address અને ARP' },
  summary: { en: 'How data finds the right device inside your local network.', gu: 'Data તમારા local network ની અંદર સાચું device કેવી રીતે શોધે છે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **MAC address** is a 48-bit address of a network card, written as six hexadecimal pairs like `00:00:5E:00:53:01`. **ARP** (Address Resolution Protocol) finds the MAC address that belongs to an IPv4 address on the local network.',
        gu: '**MAC address** network card નું 48-bit address છે, જે `00:00:5E:00:53:01` જેવી છ hexadecimal જોડીમાં લખાય છે. **ARP** (Address Resolution Protocol) local network પર કોઈ IPv4 address નું MAC address શોધે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Your program uses IP addresses, but Ethernet and Wi-Fi deliver **frames** to MAC addresses. Someone has to translate one to the other, and that is ARP.',
        gu: 'તમારો program IP addresses વાપરે છે, પણ Ethernet અને Wi-Fi **frames** ને MAC addresses પર પહોંચાડે છે. કોઈએ એકનું બીજામાં ભાષાંતર કરવું પડે, અને તે કામ ARP કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a classroom you know the roll number but not the seat. You call out "Who is roll number 12?" Everyone hears it, only that student answers, and you remember the seat for next time.',
        gu: 'Classroom માં તમને roll number ખબર છે પણ બેઠક નહીં. તમે બૂમ પાડો છો "Roll number 12 કોણ છે?" બધા સાંભળે છે, ફક્ત તે વિદ્યાર્થી જવાબ આપે છે અને તમે આગળ માટે બેઠક યાદ રાખો છો.',
      },
    },
    { type: 'h', text: { en: 'MAC address and IP address', gu: 'MAC address અને IP address' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'MAC', gu: 'MAC' },
        { en: 'IP', gu: 'IP' },
      ],
      rows: [
        [{ en: 'Layer', gu: 'Layer' }, { en: 'Link (2)', gu: 'Link (2)' }, { en: 'Network (3)', gu: 'Network (3)' }],
        [{ en: 'Size', gu: 'Size' }, { en: '48 bits', gu: '48 bits' }, { en: '32 or 128 bits', gu: '32 કે 128 bits' }],
        [{ en: 'Comes from', gu: 'ક્યાંથી મળે' }, { en: 'The card maker, or set by software.', gu: 'Card બનાવનાર, અથવા software થી set થાય.' }, { en: 'The network (DHCP or manual).', gu: 'Network (DHCP કે manual).' }],
        [{ en: 'Used for', gu: 'શેના માટે' }, { en: 'The next hop only.', gu: 'ફક્ત આગળના hop માટે.' }, { en: 'The whole journey.', gu: 'આખી મુસાફરી માટે.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The computer checks: is the destination in my subnet? If yes, it needs that device MAC. If no, it needs the **gateway** (router) MAC.', gu: 'Computer તપાસે છે: destination મારા subnet માં છે? હા હોય તો તે device નું MAC જોઈએ. ના હોય તો **gateway** (router) નું MAC જોઈએ.' },
        { en: 'It looks in its **ARP cache**.', gu: 'તે પોતાની **ARP cache** માં જુએ છે.' },
        { en: 'If not found, it sends an ARP request to everyone (**broadcast** `FF:FF:FF:FF:FF:FF`).', gu: 'ન મળે તો બધાને ARP request મોકલે છે (**broadcast** `FF:FF:FF:FF:FF:FF`).' },
        { en: 'The owner replies directly, and the answer is cached for a short time.', gu: 'જેનું address હોય તે સીધો જવાબ આપે છે, અને જવાબ થોડા સમય માટે cache થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'When it matters', gu: 'ક્યારે કામ આવે' } },
    {
      type: 'p',
      text: {
        en: 'Check MAC and ARP when two devices on the same network cannot reach each other, or when you suspect two devices use one IP address. IPv6 does not use ARP; it uses **Neighbor Discovery**.',
        gu: 'એક જ network પરના બે devices એકબીજા સુધી ન પહોંચે, કે બે devices એક IP વાપરતાં હોવાની શંકા હોય ત્યારે MAC અને ARP તપાસો. IPv6 ARP વાપરતું નથી; તે **Neighbor Discovery** વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking a remote server sees your MAC address. It stops at the first router.', gu: 'દૂરના server ને તમારું MAC address દેખાય છે એમ માનવું. તે પહેલા router પર જ અટકી જાય છે.' },
        { en: 'Using a MAC address as proof of identity. Software can change it.', gu: 'MAC address ને ઓળખનો પુરાવો માનવો. Software તેને બદલી શકે છે.' },
        { en: 'Forgetting that ARP trusts any reply. Managed switches offer features such as **Dynamic ARP Inspection** to stop fake replies.', gu: 'ARP કોઈ પણ જવાબ પર ભરોસો કરે છે તે ભૂલવું. Managed switches ખોટા જવાબ રોકવા **Dynamic ARP Inspection** જેવી સુવિધા આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: See your MAC address', gu: 'ઉદાહરણ 1: તમારું MAC address જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'These commands only read information.',
        gu: 'આ commands ફક્ત માહિતી વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `# Windows
getmac /v

# Linux
ip link show`,
    },
    { type: 'h', text: { en: 'Example 2: Read the parts of a MAC', gu: 'ઉદાહરણ 2: MAC ના ભાગ વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'The first three bytes usually identify the maker (**OUI**). A special bit in the first byte says that the address was set locally, as many phones do for privacy.',
        gu: 'પહેલા ત્રણ bytes સામાન્ય રીતે બનાવનારને ઓળખાવે છે (**OUI**). પહેલા byte નો એક ખાસ bit બતાવે છે કે address locally set થયું છે, જેમ ઘણા phones privacy માટે કરે છે.',
      },
    },
    {
      type: 'code',
      code: `string[] macs = { "00:00:5E:00:53:01", "DA:12:34:56:78:9A" };

foreach (var mac in macs)
{
    byte first = Convert.ToByte(mac[..2], 16);
    bool local = (first & 0b0000_0010) != 0;

    Console.WriteLine(mac);
    Console.WriteLine($"  prefix: {mac[..8]}");
    Console.WriteLine($"  set locally: {local}");
}`,
      output: `00:00:5E:00:53:01
  prefix: 00:00:5E
  set locally: False
DA:12:34:56:78:9A
  prefix: DA:12:34
  set locally: True`,
    },
    { type: 'h', text: { en: 'Example 3: The ARP conversation', gu: 'ઉદાહરણ 3: ARP ની વાતચીત' } },
    {
      type: 'p',
      text: {
        en: 'Laptop A wants to reach printer B on the same network.',
        gu: 'Laptop A એ જ network પરના printer B સુધી પહોંચવા માંગે છે.',
      },
    },
    {
      type: 'code',
      code: `A: 192.168.1.10   MAC 00:00:5E:00:53:0A
B: 192.168.1.20   MAC 00:00:5E:00:53:0B

A -> everyone (FF:FF:FF:FF:FF:FF)
     "Who has 192.168.1.20? Tell 192.168.1.10"

B -> A only
     "192.168.1.20 is at 00:00:5E:00:53:0B"

A saves in ARP cache: 192.168.1.20 -> 00:00:5E:00:53:0B
A sends the real data frame to B`,
    },
    { type: 'h', text: { en: 'Example 4: Look at the ARP cache', gu: 'ઉદાહરણ 4: ARP cache જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'This shows the addresses your computer has learned. The output is a sample.',
        gu: 'તમારા computer એ શીખેલાં addresses અહીં દેખાય છે. Output નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `# Windows and Linux
arp -a

# Linux, newer command
ip neigh show

# Sample Windows output
  Internet Address      Physical Address      Type
  192.168.1.1           00-00-5e-00-53-01     dynamic
  192.168.1.20          00-00-5e-00-53-0b     dynamic
  192.168.1.255         ff-ff-ff-ff-ff-ff     static`,
    },
    { type: 'h', text: { en: 'Example 5: Simulate the decision', gu: 'ઉદાહરણ 5: નિર્ણયનું simulation' } },
    {
      type: 'p',
      text: {
        en: 'This program decides whose MAC is needed and uses a cache, just like the operating system. No real packets are sent.',
        gu: 'આ program operating system ની જેમ નક્કી કરે છે કે કોનું MAC જોઈએ અને cache વાપરે છે. કોઈ સાચા packets મોકલાતા નથી.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;

var local = IPNetwork.Parse("192.168.1.0/24");
string gateway = "192.168.1.1";
var cache = new Dictionary<string, string>();
var network = new Dictionary<string, string>
{
    ["192.168.1.1"] = "00:00:5E:00:53:01",
    ["192.168.1.20"] = "00:00:5E:00:53:0B"
};

string[] destinations = { "192.168.1.20", "192.0.2.50", "192.168.1.20" };

foreach (var destination in destinations)
{
    string nextHop = local.Contains(IPAddress.Parse(destination)) ? destination : gateway;

    if (!cache.ContainsKey(nextHop))
    {
        Console.WriteLine($"ARP: who has {nextHop}?");
        cache[nextHop] = network[nextHop];
    }

    Console.WriteLine($"To {destination} use MAC {cache[nextHop]}");
}`,
      output: `ARP: who has 192.168.1.20?
To 192.168.1.20 use MAC 00:00:5E:00:53:0B
ARP: who has 192.168.1.1?
To 192.0.2.50 use MAC 00:00:5E:00:53:01
To 192.168.1.20 use MAC 00:00:5E:00:53:0B`,
    },
    {
      type: 'tip',
      text: {
        en: 'MAC changes at every hop. The IP addresses stay the same from start to end, unless NAT rewrites them.',
        gu: 'MAC દરેક hop પર બદલાય છે. IP addresses શરૂથી અંત સુધી એ જ રહે છે, સિવાય કે NAT તેમને બદલે.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-subnetting',
  title: { en: 'Subnetting and CIDR', gu: 'Subnetting અને CIDR' },
  summary: { en: 'Split one network into smaller ones and read notations like /24.', gu: 'એક network ને નાના ભાગોમાં વહેંચો અને /24 જેવી notation વાંચતાં શીખો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Subnetting** means splitting a network into smaller networks called **subnets**. **CIDR** notation writes the size after a slash: `192.168.1.0/24` means the first 24 bits are the **network** part and the other 8 bits are for **hosts**.',
        gu: '**Subnetting** એટલે network ને **subnets** નામના નાના networks માં વહેંચવું. **CIDR** notation માં size slash પછી લખાય છે: `192.168.1.0/24` એટલે પહેલા 24 bits **network** ભાગ છે અને બાકીના 8 bits **hosts** માટે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Small subnets reduce broadcast traffic, save addresses and improve security. For example, the database subnet can accept connections only from the application subnet. Cloud networks ask you for CIDR ranges when you create them.',
        gu: 'નાના subnets broadcast traffic ઘટાડે છે, addresses બચાવે છે અને security સુધારે છે. ઉદાહરણ તરીકે, database subnet ફક્ત application subnet થી connections સ્વીકારે. Cloud network બનાવતી વખતે CIDR range પૂછવામાં આવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A big apartment society is divided into wings. The wing name tells you which building, and the flat number tells you which home inside it. CIDR decides where the "wing" part ends.',
        gu: 'મોટી apartment society wings માં વહેંચાયેલી હોય છે. Wing નું નામ building બતાવે છે અને flat number તેની અંદરનું ઘર. "Wing" વાળો ભાગ ક્યાં પૂરો થાય તે CIDR નક્કી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Common sizes', gu: 'સામાન્ય sizes' } },
    {
      type: 'table',
      head: [
        { en: 'CIDR', gu: 'CIDR' },
        { en: 'Mask', gu: 'Mask' },
        { en: 'Total addresses', gu: 'કુલ addresses' },
        { en: 'Usable hosts', gu: 'વાપરી શકાય તેવા hosts' },
      ],
      rows: [
        [{ en: '/16', gu: '/16' }, { en: '255.255.0.0', gu: '255.255.0.0' }, { en: '65536', gu: '65536' }, { en: '65534', gu: '65534' }],
        [{ en: '/24', gu: '/24' }, { en: '255.255.255.0', gu: '255.255.255.0' }, { en: '256', gu: '256' }, { en: '254', gu: '254' }],
        [{ en: '/26', gu: '/26' }, { en: '255.255.255.192', gu: '255.255.255.192' }, { en: '64', gu: '64' }, { en: '62', gu: '62' }],
        [{ en: '/28', gu: '/28' }, { en: '255.255.255.240', gu: '255.255.255.240' }, { en: '16', gu: '16' }, { en: '14', gu: '14' }],
        [{ en: '/30', gu: '/30' }, { en: '255.255.255.252', gu: '255.255.255.252' }, { en: '4', gu: '4' }, { en: '2', gu: '2' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Total addresses = 2 to the power of (32 minus the prefix).', gu: 'કુલ addresses = 2 ની (32 ઓછા prefix) ઘાત.' },
        { en: 'The first address is the **network address** and the last is the **broadcast address**. Neither is given to a device, so usable = total - 2.', gu: 'પહેલું address **network address** અને છેલ્લું **broadcast address** છે. બંને device ને અપાતાં નથી, એટલે વાપરી શકાય તેવા = કુલ - 2.' },
        { en: 'Network address = IP **AND** mask (bit by bit).', gu: 'Network address = IP **AND** mask (bit પ્રમાણે).' },
        { en: 'Adding 1 to the prefix cuts a network into two equal halves.', gu: 'Prefix માં 1 ઉમેરવાથી network બે સરખા ભાગમાં વહેંચાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Cloud providers often reserve a few more addresses in every subnet, so check their documents before you plan a very small one.',
        gu: 'Cloud providers ઘણી વાર દરેક subnet માં થોડાં વધારે addresses અનામત રાખે છે, એટલે બહુ નાનો subnet બનાવતા પહેલાં તેમના documents જુઓ.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking a bigger number after the slash means a bigger network. `/28` is much **smaller** than `/24`.', gu: 'Slash પછીનો મોટો નંબર એટલે મોટું network એમ માનવું. `/28` એ `/24` કરતાં ઘણું **નાનું** છે.' },
        { en: 'Creating subnets whose ranges **overlap**, or using the same range in two networks that you later connect.', gu: '**Overlap** થતી ranges વાળા subnets બનાવવા, અથવા પછીથી જોડવાના બે networks માં એક જ range વાપરવી.' },
        { en: 'Giving the network or broadcast address to a device.', gu: 'Network કે broadcast address કોઈ device ને આપવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Read a /24', gu: 'ઉદાહરણ 1: /24 વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'The `1` bits of the mask mark the network part.',
        gu: 'Mask ના `1` bits network ભાગ બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `address  192.168.1.10   11000000.10101000.00000001.00001010
mask     255.255.255.0  11111111.11111111.11111111.00000000
                        |------- network -------| |-host-|

network    192.168.1.0
hosts      192.168.1.1 to 192.168.1.254
broadcast  192.168.1.255`,
    },
    { type: 'h', text: { en: 'Example 2: Count the hosts', gu: 'ઉદાહરણ 2: Hosts ગણો' } },
    {
      type: 'p',
      text: {
        en: 'The formula in code, for a few prefix lengths.',
        gu: 'થોડી prefix lengths માટે code માં સૂત્ર.',
      },
    },
    {
      type: 'code',
      code: `int[] prefixes = { 24, 25, 26, 27, 28 };

foreach (var prefix in prefixes)
{
    int total = 1 << (32 - prefix);
    Console.WriteLine($"/{prefix}: {total} addresses, {total - 2} hosts");
}`,
      output: `/24: 256 addresses, 254 hosts
/25: 128 addresses, 126 hosts
/26: 64 addresses, 62 hosts
/27: 32 addresses, 30 hosts
/28: 16 addresses, 14 hosts`,
    },
    { type: 'h', text: { en: 'Example 3: Network and broadcast address', gu: 'ઉદાહરણ 3: Network અને broadcast address' } },
    {
      type: 'p',
      text: {
        en: 'We turn the address into one 32-bit number, apply the mask, and turn it back.',
        gu: 'આપણે address ને એક 32-bit નંબરમાં ફેરવીએ, mask લગાવીએ અને પાછું ફેરવીએ.',
      },
    },
    {
      type: 'code',
      code: `using System.Buffers.Binary;
using System.Net;

static uint ToNumber(string ip) =>
    BinaryPrimitives.ReadUInt32BigEndian(IPAddress.Parse(ip).GetAddressBytes());

static string ToText(uint value) =>
    $"{value >> 24}.{(value >> 16) & 255}.{(value >> 8) & 255}.{value & 255}";

int prefix = 26;
uint mask = uint.MaxValue << (32 - prefix);
uint network = ToNumber("192.168.1.130") & mask;
uint broadcast = network | ~mask;

Console.WriteLine($"Mask:      {ToText(mask)}");
Console.WriteLine($"Network:   {ToText(network)}");
Console.WriteLine($"Broadcast: {ToText(broadcast)}");
Console.WriteLine($"Hosts:     {ToText(network + 1)} - {ToText(broadcast - 1)}");`,
      output: `Mask:      255.255.255.192
Network:   192.168.1.128
Broadcast: 192.168.1.191
Hosts:     192.168.1.129 - 192.168.1.190`,
    },
    { type: 'h', text: { en: 'Example 4: Split a /24 into four subnets', gu: 'ઉદાહરણ 4: /24 ના ચાર subnets કરો' } },
    {
      type: 'p',
      text: {
        en: 'Borrow 2 host bits and `/24` becomes four `/26` subnets of 64 addresses each.',
        gu: '2 host bits ઉછીના લો એટલે `/24` માંથી 64-64 addresses વાળા ચાર `/26` subnets બને છે.',
      },
    },
    {
      type: 'code',
      code: `string[] teams = { "web", "api", "database", "spare" };
int size = 64;

for (int i = 0; i < teams.Length; i++)
{
    int start = i * size;
    int end = start + size - 1;
    Console.WriteLine($"{teams[i],-9}10.0.0.{start}/26  (.{start} to .{end})");
}`,
      output: `web      10.0.0.0/26  (.0 to .63)
api      10.0.0.64/26  (.64 to .127)
database 10.0.0.128/26  (.128 to .191)
spare    10.0.0.192/26  (.192 to .255)`,
    },
    { type: 'h', text: { en: 'Example 5: Allow only the office network', gu: 'ઉદાહરણ 5: ફક્ત office network ને મંજૂરી' } },
    {
      type: 'p',
      text: {
        en: 'An admin page may be limited to an internal range. .NET has `IPNetwork` to test whether an address belongs to a CIDR range. This is one extra protection, not a replacement for login.',
        gu: 'Admin page ને internal range પૂરતું મર્યાદિત કરી શકાય. Address કોઈ CIDR range માં છે કે નહીં તે તપાસવા .NET માં `IPNetwork` છે. આ વધારાનું રક્ષણ છે, login નો વિકલ્પ નહીં.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;

var office = IPNetwork.Parse("10.20.0.0/16");
string[] callers = { "10.20.5.9", "10.21.0.4", "192.0.2.8" };

foreach (var caller in callers)
{
    bool allowed = office.Contains(IPAddress.Parse(caller));
    Console.WriteLine($"{caller}: {(allowed ? "allowed" : "blocked")}");
}`,
      output: `10.20.5.9: allowed
10.21.0.4: blocked
192.0.2.8: blocked`,
    },
    {
      type: 'p',
      text: {
        en: 'Behind a proxy or load balancer the server sees the proxy address, so configure forwarded headers and trust only your own proxy.',
        gu: 'Proxy કે load balancer પાછળ server ને proxy નું address દેખાય છે, એટલે forwarded headers configure કરો અને ફક્ત તમારા પોતાના proxy પર ભરોસો કરો.',
      },
    },
  ],
  questions: [],
};

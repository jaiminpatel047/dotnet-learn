import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-ip-addressing',
  title: { en: 'IP Addressing', gu: 'IP Addressing' },
  summary: { en: 'How every device on a network gets an address that others can send data to.', gu: 'Network પરના દરેક device ને data મોકલી શકાય તેવું address કેવી રીતે મળે છે.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **IP address** is a number that identifies a network interface. **IPv4** is 32 bits, written as four numbers from 0 to 255, like `192.168.1.10`. **IPv6** is 128 bits, written in hexadecimal, like `2001:db8::1`.',
        gu: '**IP address** એ network interface ને ઓળખતો નંબર છે. **IPv4** 32 bits નું હોય છે અને 0 થી 255 ના ચાર નંબર રૂપે લખાય છે, જેમ કે `192.168.1.10`. **IPv6** 128 bits નું હોય છે અને hexadecimal માં લખાય છે, જેમ કે `2001:db8::1`.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without an address, data would not know where to go or where to send the reply. Every IP packet carries a source address and a destination address.',
        gu: 'Address વગર data ને ક્યાં જવું અને જવાબ ક્યાં મોકલવો તે ખબર ન પડે. દરેક IP packet માં source address અને destination address હોય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An IP address is like a postal address. One part says the area (the **network** part) and the other says the house (the **host** part). Move to a new area and your address changes.',
        gu: 'IP address ટપાલના સરનામા જેવું છે. એક ભાગ વિસ્તાર બતાવે છે (**network** ભાગ) અને બીજો ઘર (**host** ભાગ). નવા વિસ્તારમાં રહેવા જાઓ તો સરનામું બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'Special address ranges', gu: 'ખાસ address ranges' } },
    {
      type: 'table',
      head: [
        { en: 'Range', gu: 'Range' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '10.0.0.0/8', gu: '10.0.0.0/8' }, { en: 'Private network.', gu: 'Private network.' }],
        [{ en: '172.16.0.0/12', gu: '172.16.0.0/12' }, { en: 'Private network (172.16 to 172.31).', gu: 'Private network (172.16 થી 172.31).' }],
        [{ en: '192.168.0.0/16', gu: '192.168.0.0/16' }, { en: 'Private network, common at home.', gu: 'Private network, ઘરમાં સામાન્ય.' }],
        [{ en: '127.0.0.0/8', gu: '127.0.0.0/8' }, { en: 'Loopback: this same computer.', gu: 'Loopback: આ જ computer.' }],
        [{ en: '169.254.0.0/16', gu: '169.254.0.0/16' }, { en: 'Link-local: self-assigned when no address was received.', gu: 'Link-local: address ન મળે ત્યારે device પોતે લે છે.' }],
        [{ en: '192.0.2.0/24', gu: '192.0.2.0/24' }, { en: 'Reserved for documentation and examples.', gu: 'Documentation અને ઉદાહરણો માટે અનામત.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '**Private** addresses are used inside homes and offices. They are not routed on the internet.', gu: '**Private** addresses ઘર અને office ની અંદર વપરાય છે. Internet પર તેમનું routing થતું નથી.' },
        { en: 'A **public** address is reachable on the internet and is given by your provider.', gu: '**Public** address internet પર પહોંચી શકાય તેવું હોય છે અને તમારો provider આપે છે.' },
        { en: '**NAT** on your router lets many private devices share one public address.', gu: 'Router પરનું **NAT** ઘણા private devices ને એક public address વાપરવા દે છે.' },
        { en: 'An address is **static** (set by hand) or **dynamic** (given by DHCP).', gu: 'Address **static** (હાથથી set કરેલું) કે **dynamic** (DHCP એ આપેલું) હોય છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે કયું વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use dynamic addresses for laptops and phones. Use static (or reserved) addresses for printers and servers that others must always find at the same place.',
        gu: 'Laptops અને phones માટે dynamic address વાપરો. Printers અને servers, જેમને બીજાએ હંમેશાં એક જ જગ્યાએ શોધવાના હોય, તેમના માટે static (કે reserved) address વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Giving two devices the same static address. This causes an **IP conflict**.', gu: 'બે devices ને એક જ static address આપવું. તેનાથી **IP conflict** થાય છે.' },
        { en: 'Sharing a `192.168.x.x` address with a friend far away and expecting it to work.', gu: 'દૂરના મિત્રને `192.168.x.x` address આપીને તે ચાલશે એમ માનવું.' },
        { en: 'Listening only on `127.0.0.1` and wondering why other computers cannot connect.', gu: 'ફક્ત `127.0.0.1` પર listen કરવું અને પછી બીજા computers કેમ connect નથી થતા તે વિચારવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Find your own address', gu: 'ઉદાહરણ 1: તમારું પોતાનું address શોધો' } },
    {
      type: 'p',
      text: {
        en: 'These commands only read your settings. The output below is a sample.',
        gu: 'આ commands ફક્ત તમારા settings વાંચે છે. નીચેનું output નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `# Windows
ipconfig

# Linux
ip address show

# Sample Windows output
IPv4 Address. . . . . . . . . . . : 192.168.1.25
Subnet Mask . . . . . . . . . . . : 255.255.255.0
Default Gateway . . . . . . . . . : 192.168.1.1`,
    },
    { type: 'h', text: { en: 'Example 2: An address in binary', gu: 'ઉદાહરણ 2: Binary માં address' } },
    {
      type: 'p',
      text: {
        en: 'Each of the four numbers is one byte, that is 8 bits.',
        gu: 'ચારમાંનો દરેક નંબર એક byte, એટલે 8 bits છે.',
      },
    },
    {
      type: 'code',
      code: `string address = "192.168.1.10";

foreach (var part in address.Split('.'))
{
    byte value = byte.Parse(part);
    string bits = Convert.ToString(value, 2).PadLeft(8, '0');
    Console.WriteLine($"{value,3} = {bits}");
}`,
      output: `192 = 11000000
168 = 10101000
  1 = 00000001
 10 = 00001010`,
    },
    { type: 'h', text: { en: 'Example 3: Read IPv4 and IPv6', gu: 'ઉદાહરણ 3: IPv4 અને IPv6 વાંચવા' } },
    {
      type: 'p',
      text: {
        en: 'Do not check addresses by hand. `IPAddress.TryParse` does it for you.',
        gu: 'Addresses ને હાથથી ન તપાસો. `IPAddress.TryParse` તે કામ કરી આપે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;

string[] inputs = { "192.0.2.15", "2001:db8::1", "999.1.1.1" };

foreach (var input in inputs)
{
    if (IPAddress.TryParse(input, out var ip))
    {
        int bits = ip.GetAddressBytes().Length * 8;
        Console.WriteLine($"{input}: valid, {bits} bits");
    }
    else
    {
        Console.WriteLine($"{input}: not valid");
    }
}`,
      output: `192.0.2.15: valid, 32 bits
2001:db8::1: valid, 128 bits
999.1.1.1: not valid`,
    },
    { type: 'h', text: { en: 'Example 4: Private, loopback or public', gu: 'ઉદાહરણ 4: Private, loopback કે public' } },
    {
      type: 'p',
      text: {
        en: 'We look at the first two numbers to find the type of an IPv4 address. Other special ranges are left out to keep it short.',
        gu: 'IPv4 address નો પ્રકાર જાણવા આપણે પહેલા બે નંબર જોઈએ છીએ. ટૂંકું રાખવા બીજી ખાસ ranges છોડી છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;

static string Kind(string text)
{
    byte[] b = IPAddress.Parse(text).GetAddressBytes();

    if (b[0] == 127) return "loopback";
    if (b[0] == 10) return "private";
    if (b[0] == 172 && b[1] >= 16 && b[1] <= 31) return "private";
    if (b[0] == 192 && b[1] == 168) return "private";
    if (b[0] == 169 && b[1] == 254) return "link-local";
    return "public or other";
}

string[] list = { "10.1.2.3", "172.20.0.5", "172.40.0.5", "192.168.1.1", "127.0.0.1", "169.254.7.7" };

foreach (var item in list)
{
    Console.WriteLine($"{item}: {Kind(item)}");
}`,
      output: `10.1.2.3: private
172.20.0.5: private
172.40.0.5: public or other
192.168.1.1: private
127.0.0.1: loopback
169.254.7.7: link-local`,
    },
    { type: 'h', text: { en: 'Example 5: A static address for a server', gu: 'ઉદાહરણ 5: Server માટે static address' } },
    {
      type: 'p',
      text: {
        en: 'On Ubuntu Server, a netplan file can set a fixed address. This is a sample; names like `eth0` differ between machines, and a wrong value can cut off a remote server.',
        gu: 'Ubuntu Server માં netplan file થી કાયમી address set કરી શકાય. આ નમૂનો છે; `eth0` જેવાં નામ machine પ્રમાણે બદલાય છે, અને ખોટી value remote server નો connection કાપી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `network:
  version: 2
  ethernets:
    eth0:
      dhcp4: false
      addresses:
        - 192.168.1.50/24
      routes:
        - to: default
          via: 192.168.1.1
      nameservers:
        addresses:
          - 192.168.1.1`,
    },
    {
      type: 'list',
      items: [
        { en: '`addresses` is the server address with its subnet size.', gu: '`addresses` એ subnet size સાથે server નું address છે.' },
        { en: '`via` is the **default gateway**, the router used to leave the local network.', gu: '`via` એ **default gateway** છે, એટલે local network ની બહાર જવા વપરાતો router.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Three things make a working setup: an address, a subnet mask and a gateway. Add DNS to use names.',
        gu: 'ચાલતા setup માટે ત્રણ વસ્તુ જોઈએ: address, subnet mask અને gateway. નામ વાપરવા DNS ઉમેરો.',
      },
    },
  ],
  questions: [],
};

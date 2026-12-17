import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-switches-routers',
  title: { en: 'Switches vs Routers', gu: 'Switches અને Routers' },
  summary: { en: 'A switch connects devices inside one network; a router connects networks.', gu: 'Switch એક network ની અંદરના devices જોડે છે; router networks ને જોડે છે.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **switch** joins devices in the same local network (**LAN**) and moves **frames** using **MAC addresses**. A **router** joins different networks and moves **packets** using **IP addresses**.',
        gu: '**Switch** એક જ local network (**LAN**) ના devices જોડે છે અને **MAC address** થી **frames** ખસેડે છે. **Router** અલગ networks જોડે છે અને **IP address** થી **packets** ખસેડે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need both', gu: 'બંનેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A switch gives many devices a fast wired connection to each other. But it does not know the way to the internet. That is the job of the router.',
        gu: 'Switch ઘણા devices ને એકબીજા સાથે ઝડપી wired connection આપે છે. પણ તેને internet નો રસ્તો ખબર નથી. તે router નું કામ છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Inside an apartment building, the watchman knows which flat is whose (switch). To send a parcel to another city, you need the post office (router).',
        gu: 'Apartment માં watchman ને ખબર હોય છે કે કયો flat કોનો છે (switch). બીજા શહેરમાં parcel મોકલવા post office જોઈએ (router).',
      },
    },
    { type: 'h', text: { en: 'The difference', gu: 'ફરક' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Switch', gu: 'Switch' },
        { en: 'Router', gu: 'Router' },
      ],
      rows: [
        [{ en: 'Layer', gu: 'Layer' }, { en: '2 (data link)', gu: '2 (data link)' }, { en: '3 (network)', gu: '3 (network)' }],
        [{ en: 'Address used', gu: 'વપરાતું address' }, { en: 'MAC', gu: 'MAC' }, { en: 'IP', gu: 'IP' }],
        [{ en: 'Table', gu: 'Table' }, { en: 'MAC address table', gu: 'MAC address table' }, { en: 'Routing table', gu: 'Routing table' }],
        [{ en: 'Broadcasts', gu: 'Broadcast' }, { en: 'Passes them on', gu: 'આગળ મોકલે છે' }, { en: 'Stops them', gu: 'અટકાવે છે' }],
      ],
    },
    { type: 'h', text: { en: 'How they work', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A switch **learns**: it notes which port each source MAC came from.', gu: 'Switch **શીખે છે**: દરેક source MAC કયા port પરથી આવ્યું તે નોંધે છે.' },
        { en: 'If the destination MAC is unknown, it **floods** the frame to all other ports.', gu: 'Destination MAC અજાણ હોય તો frame બીજા બધા ports પર **flood** કરે છે.' },
        { en: '**ARP** finds the MAC address that belongs to a local IP address.', gu: '**ARP** local IP address નું MAC address શોધે છે.' },
        { en: 'A **VLAN** splits one physical switch into separate networks. A router is needed between them.', gu: '**VLAN** એક physical switch ને અલગ networks માં વહેંચે છે. તેમની વચ્ચે router જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Need more wired ports in one network: add a **switch**. Need to separate or join networks: use a **router**.', gu: 'એક network માં વધુ wired ports જોઈએ: **switch** ઉમેરો. Networks અલગ કરવા કે જોડવા: **router** વાપરો.' },
        { en: 'A home "Wi-Fi router" is really several things in one box: router, switch, access point and firewall.', gu: 'ઘરનો "Wi-Fi router" ખરેખર એક box માં ઘણી વસ્તુઓ છે: router, switch, access point અને firewall.' },
        { en: 'Connecting two home routers without care can create two DHCP servers and double NAT.', gu: 'ધ્યાન વગર બે home routers જોડવાથી બે DHCP servers અને double NAT બની શકે.' },
        { en: 'Plugging a cable between two ports of the same switch makes a **loop**. Managed switches use **STP** to block it.', gu: 'એક જ switch ના બે ports વચ્ચે cable લગાવવાથી **loop** બને છે. Managed switches **STP** થી તેને રોકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A small office', gu: 'ઉદાહરણ 1: નાની office' } },
    {
      type: 'p',
      text: {
        en: 'The switch connects the desks. The router is the single door to the internet.',
        gu: 'Switch desks ને જોડે છે. Router internet તરફનો એકમાત્ર દરવાજો છે.',
      },
    },
    {
      type: 'code',
      code: `  PC-A        PC-B       Printer
    |           |           |
    +-------- SWITCH -------+          LAN 192.168.1.0/24
                |
             ROUTER 192.168.1.1
                |
             Internet`,
    },
    { type: 'h', text: { en: 'Example 2: A learning switch in C#', gu: 'ઉદાહરણ 2: C# માં શીખતો switch' } },
    {
      type: 'p',
      text: {
        en: 'The short names A, B and C stand for MAC addresses. Watch how flooding stops once the switch has learned.',
        gu: 'ટૂંકા નામ A, B અને C એ MAC addresses ની જગ્યાએ છે. Switch શીખી લે પછી flooding કેવી રીતે બંધ થાય છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Collections.Generic;

var macTable = new Dictionary<string, int>();

void Frame(string source, int inPort, string destination)
{
    macTable[source] = inPort;
    string action = macTable.TryGetValue(destination, out int outPort)
        ? $"send to port {outPort}"
        : "flood to all other ports";
    Console.WriteLine($"{source} -> {destination}: {action}");
}

Frame("A", 1, "B");
Frame("B", 2, "A");
Frame("A", 1, "B");
Frame("C", 3, "A");`,
      output: `A -> B: flood to all other ports
B -> A: send to port 1
A -> B: send to port 2
C -> A: send to port 1`,
    },
    { type: 'h', text: { en: 'Example 3: Same network or not?', gu: 'ઉદાહરણ 3: એક જ network કે નહીં?' } },
    {
      type: 'p',
      text: {
        en: 'Before sending, a computer checks the destination against its subnet. Local traffic goes through the switch only; the rest goes to the router.',
        gu: 'મોકલતાં પહેલાં computer destination ને પોતાના subnet સાથે સરખાવે છે. Local traffic ફક્ત switch થી જાય છે; બાકીનું router પાસે જાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Net;

var lan = IPNetwork.Parse("192.168.1.0/24");

foreach (var target in new[] { "192.168.1.50", "192.168.2.50", "192.0.2.80" })
{
    bool local = lan.Contains(IPAddress.Parse(target));
    string path = local ? "ARP for it, send through the switch" : "send to the gateway 192.168.1.1";
    Console.WriteLine($"{target}: {path}");
}`,
      output: `192.168.1.50: ARP for it, send through the switch
192.168.2.50: send to the gateway 192.168.1.1
192.0.2.80: send to the gateway 192.168.1.1`,
    },
    { type: 'h', text: { en: 'Example 4: See the ARP table', gu: 'ઉદાહરણ 4: ARP table જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'These commands read the IP to MAC pairs your computer has learned. The last lines are a made-up sample.',
        gu: 'આ commands તમારા computer એ શીખેલી IP અને MAC ની જોડીઓ વાંચે છે. છેલ્લી lines બનાવેલો નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `# Windows and macOS
arp -a

# Linux
ip neigh

# sample from Linux
192.168.1.1 dev eth0 lladdr 00:00:5e:00:53:01 REACHABLE
192.168.1.50 dev eth0 lladdr 00:00:5e:00:53:02 STALE`,
    },
    { type: 'h', text: { en: 'Example 5: VLANs for staff and guests', gu: 'ઉદાહરણ 5: Staff અને guests માટે VLAN' } },
    {
      type: 'p',
      text: {
        en: 'One switch, two separate networks. The router and its firewall rules decide what may cross. Exact commands differ between switch makers, so this is a plan.',
        gu: 'એક switch, બે અલગ networks. શું પાર જઈ શકે તે router અને તેના firewall rules નક્કી કરે છે. Commands દરેક company ના switch માં અલગ હોય છે, એટલે આ એક યોજના છે.',
      },
    },
    {
      type: 'code',
      code: `Switch ports
  1-10   VLAN 10  staff    192.168.10.0/24
  11-20  VLAN 20  guests   192.168.20.0/24
  24     trunk    VLAN 10 and 20  ->  router

Router rules
  staff  -> internet : allow
  guests -> internet : allow
  guests -> staff    : deny`,
    },
    {
      type: 'tip',
      text: {
        en: 'A **MAC address** is used only up to the next hop and changes at every router. The **IP addresses** stay the same end to end, unless NAT rewrites them.',
        gu: '**MAC address** ફક્ત next hop સુધી વપરાય છે અને દરેક router પર બદલાય છે. **IP address** છેક સુધી એ જ રહે છે, સિવાય કે NAT તેને બદલે.',
      },
    },
  ],
  questions: [],
};

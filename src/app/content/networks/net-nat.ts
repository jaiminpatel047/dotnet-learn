import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-nat',
  title: { en: 'NAT', gu: 'NAT' },
  summary: { en: 'How many devices with private addresses share one public IP address.', gu: 'Private address વાળા ઘણા devices એક public IP address કેવી રીતે વહેંચે છે.' },
  difficulty: 'Medium',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**NAT** (Network Address Translation) is when a router **rewrites IP addresses** (and usually port numbers) of packets passing through it. The most common form is **PAT** (also called NAPT or masquerade): many private devices share **one public IP**, and ports tell them apart.',
        gu: '**NAT** (Network Address Translation) એટલે router પોતાના માંથી પસાર થતા packets ના **IP address** (અને સામાન્ય રીતે port) **બદલી** નાખે. સૌથી સામાન્ય રૂપ **PAT** છે (NAPT કે masquerade પણ કહે છે): ઘણા private devices **એક public IP** વહેંચે છે, અને port થી તેમને ઓળખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'IPv4 has only about 4.3 billion addresses, which is not enough for every phone and laptop. So homes and offices use **private addresses** inside, which are not routed on the internet.',
        gu: 'IPv4 માં લગભગ 4.3 અબજ addresses જ છે, જે દરેક phone અને laptop માટે પૂરતા નથી. એટલે ઘર અને office અંદર **private addresses** વાપરે છે, જે internet પર route થતા નથી.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Private range', gu: 'Private range' },
        { en: 'Often seen in', gu: 'ક્યાં દેખાય' },
      ],
      rows: [
        [{ en: '`10.0.0.0/8`', gu: '`10.0.0.0/8`' }, { en: 'Companies and cloud networks.', gu: 'Companies અને cloud networks.' }],
        [{ en: '`172.16.0.0/12`', gu: '`172.16.0.0/12`' }, { en: 'Docker networks, offices.', gu: 'Docker networks, offices.' }],
        [{ en: '`192.168.0.0/16`', gu: '`192.168.0.0/16`' }, { en: 'Home Wi-Fi.', gu: 'ઘરનું Wi-Fi.' }],
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An office has one phone number and many desks with extension numbers. The receptionist notes who called outside, so the reply reaches the right desk.',
        gu: 'Office નો એક phone number હોય છે અને ઘણાં desk ના extension numbers. Receptionist નોંધ રાખે છે કે બહાર કોણે phone કર્યો, એટલે જવાબ સાચા desk પર પહોંચે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A laptop sends a packet from a private IP and port.', gu: 'Laptop private IP અને port પરથી packet મોકલે છે.' },
        { en: 'The router replaces them with its public IP and a free port, and saves this in a **NAT table**.', gu: 'Router તેની જગ્યાએ પોતાનો public IP અને ખાલી port મૂકે છે, અને **NAT table** માં નોંધે છે.' },
        { en: 'The reply comes to the public IP and port. The router looks in the table and sends it back to the laptop.', gu: 'જવાબ public IP અને port પર આવે છે. Router table માં જોઈને તેને laptop પર મોકલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When it is used', gu: 'ક્યારે વપરાય' } },
    {
      type: 'list',
      items: [
        { en: 'Home and office routers, mobile operators (**CGNAT**) and cloud NAT gateways.', gu: 'ઘર અને office ના routers, mobile operators (**CGNAT**) અને cloud NAT gateways.' },
        { en: '**Port forwarding** (destination NAT) when an inside server must be reachable from outside.', gu: 'અંદરના server ને બહારથી પહોંચાય તે માટે **port forwarding** (destination NAT).' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking NAT is a firewall. It hides inside addresses, but you still need real firewall rules.', gu: 'NAT ને firewall સમજવું. તે અંદરના address છુપાવે છે, પણ સાચા firewall rules તો જોઈએ જ.' },
        { en: 'Logging the client IP behind a proxy or NAT and assuming it is one person. Many users can share one IP.', gu: 'Proxy કે NAT પાછળનો client IP log કરીને તેને એક વ્યક્તિ માનવું. ઘણા users એક IP વહેંચી શકે.' },
        { en: 'Forgetting that idle entries time out, so quiet long connections may drop. Use keep-alives.', gu: 'ભૂલી જવું કે વપરાશ વગરની entries time out થાય છે, એટલે શાંત લાંબા connections તૂટી શકે. Keep-alive વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One packet, before and after', gu: 'ઉદાહરણ 1: એક packet, પહેલાં અને પછી' } },
    {
      type: 'p',
      text: {
        en: '`203.0.113.7` is a documentation address that stands for the router public IP.',
        gu: '`203.0.113.7` documentation માટેનું address છે, જે router ના public IP તરીકે લીધું છે.',
      },
    },
    {
      type: 'code',
      code: `laptop 192.168.1.10              router 203.0.113.7            web server 192.0.2.80

out:  src 192.168.1.10:51000  ->  src 203.0.113.7:40001  ->  dst 192.0.2.80:443
back: dst 192.168.1.10:51000  <-  dst 203.0.113.7:40001  <-  src 192.0.2.80:443`,
    },
    { type: 'h', text: { en: 'Example 2: A NAT table in C#', gu: 'ઉદાહરણ 2: C# માં NAT table' } },
    {
      type: 'p',
      text: {
        en: 'Two devices use the same private port. The router gives each a different public port, so replies do not get mixed.',
        gu: 'બે devices એક જ private port વાપરે છે. Router દરેકને અલગ public port આપે છે, એટલે જવાબ ભળી જતા નથી.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Collections.Generic;

var table = new Dictionary<int, string>();
int nextPort = 40001;

string SendOut(string privateEndpoint)
{
    table[nextPort] = privateEndpoint;
    string publicEndpoint = $"203.0.113.7:{nextPort}";
    Console.WriteLine($"{privateEndpoint} leaves as {publicEndpoint}");
    nextPort++;
    return publicEndpoint;
}

void Receive(int port)
{
    string result = table.TryGetValue(port, out var inside) ? $"forward to {inside}" : "drop";
    Console.WriteLine($"Packet on port {port}: {result}");
}

SendOut("192.168.1.10:51000");
SendOut("192.168.1.11:51000");
Receive(40002);
Receive(40001);
Receive(9999);`,
      output: `192.168.1.10:51000 leaves as 203.0.113.7:40001
192.168.1.11:51000 leaves as 203.0.113.7:40002
Packet on port 40002: forward to 192.168.1.11:51000
Packet on port 40001: forward to 192.168.1.10:51000
Packet on port 9999: drop`,
    },
    { type: 'h', text: { en: 'Example 3: Is this address private?', gu: 'ઉદાહરણ 3: આ address private છે?' } },
    {
      type: 'p',
      text: {
        en: '`IPNetwork` in .NET can tell whether an address falls inside a range.',
        gu: '.NET નું `IPNetwork` કહી શકે કે address કોઈ range ની અંદર આવે છે કે નહીં.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Linq;
using System.Net;

var privateRanges = new[] { "10.0.0.0/8", "172.16.0.0/12", "192.168.0.0/16" }
    .Select(IPNetwork.Parse)
    .ToArray();

foreach (var text in new[] { "192.168.1.10", "172.31.0.5", "172.32.0.5", "192.0.2.80" })
{
    var address = IPAddress.Parse(text);
    bool isPrivate = privateRanges.Any(range => range.Contains(address));
    Console.WriteLine($"{text}: {(isPrivate ? "private" : "not private")}");
}`,
      output: `192.168.1.10: private
172.31.0.5: private
172.32.0.5: not private
192.0.2.80: not private`,
    },
    { type: 'h', text: { en: 'Example 4: Port forwarding on a Linux router', gu: 'ઉદાહરણ 4: Linux router પર port forwarding' } },
    {
      type: 'p',
      text: {
        en: 'A sample `nftables` configuration to read, not to paste on a live machine. The first rule sends incoming port 8443 to an inside server. The second shares the public address for outgoing traffic.',
        gu: 'સમજવા માટેનું નમૂનારૂપ `nftables` configuration, ચાલુ machine પર paste કરવા માટે નહીં. પહેલો rule આવતા port 8443 ને અંદરના server પર મોકલે છે. બીજો બહાર જતા traffic માટે public address વહેંચે છે.',
      },
    },
    {
      type: 'code',
      code: `table ip nat {
    chain prerouting {
        type nat hook prerouting priority dstnat;
        iifname "eth0" tcp dport 8443 dnat to 192.168.1.20:443
    }

    chain postrouting {
        type nat hook postrouting priority srcnat;
        oifname "eth0" masquerade
    }
}`,
    },
    { type: 'h', text: { en: 'Example 5: NAT in Docker', gu: 'ઉદાહરણ 5: Docker માં NAT' } },
    {
      type: 'p',
      text: {
        en: 'A container has a private address. Publishing a port is destination NAT on your machine. Binding to `127.0.0.1` keeps the database away from the rest of the network.',
        gu: 'Container નું address private હોય છે. Port publish કરવું એટલે તમારા machine પર destination NAT. `127.0.0.1` પર bind કરવાથી database બાકીના network થી દૂર રહે છે.',
      },
    },
    {
      type: 'code',
      code: `services:
  web:
    image: nginx
    ports:
      - "8080:80"
  db:
    image: postgres
    ports:
      - "127.0.0.1:5432:5432"
    environment:
      POSTGRES_PASSWORD: \${DB_PASSWORD}`,
    },
    {
      type: 'tip',
      text: {
        en: 'With IPv6 there are enough addresses for every device, so NAT is usually not needed. A firewall is still needed.',
        gu: 'IPv6 માં દરેક device માટે પૂરતા addresses છે, એટલે સામાન્ય રીતે NAT ની જરૂર નથી. Firewall તો જોઈએ જ.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-dns',
  title: { en: 'DNS', gu: 'DNS' },
  summary: { en: 'The system that turns names like example.com into IP addresses.', gu: 'example.com જેવાં નામને IP address માં ફેરવતી system.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**DNS** (Domain Name System) is a worldwide, distributed database. You ask for a name and it returns records, most often the IP address.',
        gu: '**DNS** (Domain Name System) આખી દુનિયામાં વહેંચાયેલો database છે. તમે નામ પૂછો છો અને તે records પાછા આપે છે, મોટે ભાગે IP address.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'People remember names, computers use numbers. DNS also lets a company move a website to a new server without users noticing: only the record changes.',
        gu: 'લોકોને નામ યાદ રહે છે, computers નંબર વાપરે છે. DNS થી company users ને ખબર પડ્યા વગર website નવા server પર ખસેડી શકે છે: ફક્ત record બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'The contacts list on your phone. You tap "Mummy" and the phone dials a number. If the number changes, you update the contact, not the name.',
        gu: 'તમારા phone ની contacts list. તમે "Mummy" પર tap કરો અને phone નંબર લગાવે છે. નંબર બદલાય તો તમે contact update કરો છો, નામ નહીં.',
      },
    },
    { type: 'h', text: { en: 'Common record types', gu: 'સામાન્ય record types' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'What it holds', gu: 'તેમાં શું હોય' },
      ],
      rows: [
        [{ en: 'A', gu: 'A' }, { en: 'Name to IPv4 address.', gu: 'નામથી IPv4 address.' }],
        [{ en: 'AAAA', gu: 'AAAA' }, { en: 'Name to IPv6 address.', gu: 'નામથી IPv6 address.' }],
        [{ en: 'CNAME', gu: 'CNAME' }, { en: 'One name is an alias of another name.', gu: 'એક નામ બીજા નામનું alias છે.' }],
        [{ en: 'MX', gu: 'MX' }, { en: 'Mail server of the domain.', gu: 'Domain નું mail server.' }],
        [{ en: 'TXT', gu: 'TXT' }, { en: 'Text, often used to verify ownership and protect email.', gu: 'Text, ઘણી વાર માલિકી ચકાસવા અને email ના રક્ષણ માટે.' }],
        [{ en: 'NS', gu: 'NS' }, { en: 'Which name servers are responsible.', gu: 'કયાં name servers જવાબદાર છે.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The computer checks its own cache and hosts file.', gu: 'Computer પોતાની cache અને hosts file તપાસે છે.' },
        { en: 'Otherwise it asks a **resolver** (from your provider, office or a public service).', gu: 'નહીં તો **resolver** ને પૂછે છે (provider, office કે public service નો).' },
        { en: 'The resolver asks a **root** server, then the **.com** server, then the **authoritative** server of the domain.', gu: 'Resolver પહેલાં **root** server, પછી **.com** server, પછી domain ના **authoritative** server ને પૂછે છે.' },
        { en: 'The answer is cached for its **TTL** (time to live, in seconds).', gu: 'જવાબ તેના **TTL** (time to live, seconds માં) સુધી cache થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'When you work with it', gu: 'ક્યારે તેની સાથે કામ પડે' } },
    {
      type: 'p',
      text: {
        en: 'When you connect a domain to hosting, set up business email, or debug "the site works for me but not for my friend".',
        gu: 'Domain ને hosting સાથે જોડતી વખતે, business email set કરતી વખતે, કે "site મારે ત્યાં ચાલે છે પણ મિત્રને નહીં" જેવો problem શોધતી વખતે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Expecting a change to appear at once. Old answers stay cached until the TTL ends.', gu: 'ફેરફાર તરત દેખાશે એમ માનવું. TTL પૂરો થાય ત્યાં સુધી જૂના જવાબ cache માં રહે છે.' },
        { en: 'Putting a `CNAME` on the bare domain (`example.com`) together with other records. Standard DNS does not allow it.', gu: 'Bare domain (`example.com`) પર બીજા records સાથે `CNAME` મૂકવો. Standard DNS તેની મંજૂરી નથી આપતું.' },
        { en: 'Writing `https://` or a port inside a DNS record. DNS stores only names and addresses, not URLs.', gu: 'DNS record માં `https://` કે port લખવો. DNS માં ફક્ત નામ અને address હોય છે, URL નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The journey of a question', gu: 'ઉદાહરણ 1: પ્રશ્નની મુસાફરી' } },
    {
      type: 'p',
      text: {
        en: 'This is what happens the first time someone asks for `www.example.com`.',
        gu: '`www.example.com` પહેલી વાર પૂછાય ત્યારે આવું થાય છે.',
      },
    },
    {
      type: 'code',
      code: `Browser  -> Resolver       : www.example.com ?
Resolver -> Root server    : who knows .com ?
Resolver -> .com server    : who knows example.com ?
Resolver -> example.com NS : address of www.example.com ?
NS       -> Resolver       : 192.0.2.10 (TTL 300)
Resolver -> Browser        : 192.0.2.10`,
    },
    { type: 'h', text: { en: 'Example 2: Ask DNS yourself', gu: 'ઉદાહરણ 2: જાતે DNS ને પૂછો' } },
    {
      type: 'p',
      text: {
        en: '`nslookup` is available on Windows and Linux. `dig` is common on Linux. The answers change over time.',
        gu: '`nslookup` Windows અને Linux બંને પર મળે છે. `dig` Linux પર સામાન્ય છે. જવાબ સમય સાથે બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `nslookup example.com
nslookup -type=MX example.com
dig example.com A +short

# Windows: see and clear the local cache
ipconfig /displaydns
ipconfig /flushdns`,
    },
    { type: 'h', text: { en: 'Example 3: A zone file', gu: 'ઉદાહરણ 3: Zone file' } },
    {
      type: 'p',
      text: {
        en: 'A **zone file** lists the records of a domain. Hosting panels show the same things as a form.',
        gu: '**Zone file** માં domain ના records હોય છે. Hosting panels આ જ વસ્તુ form રૂપે બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `$ORIGIN example.com.
$TTL 3600

@      IN  SOA    ns1.example.com. admin.example.com. (
                  2026121501 7200 3600 1209600 300 )
@      IN  NS     ns1.example.com.
ns1    IN  A      192.0.2.53
@      IN  A      192.0.2.10
www    IN  CNAME  example.com.
@      IN  MX     10 mail.example.com.
mail   IN  A      192.0.2.25
@      IN  TXT    "v=spf1 mx -all"`,
    },
    {
      type: 'p',
      text: {
        en: '`@` means the domain itself. The `10` in `MX` is the priority; a lower number is tried first.',
        gu: '`@` એટલે domain પોતે. `MX` માંનો `10` priority છે; નાનો નંબર પહેલાં અજમાવાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Resolve a name in C#', gu: 'ઉદાહરણ 4: C# માં નામ resolve કરો' } },
    {
      type: 'p',
      text: {
        en: 'We use `localhost` so the answer is the same on every machine. Replace it with your own domain to try a real lookup.',
        gu: 'દરેક machine પર સરખો જવાબ મળે તે માટે `localhost` વાપર્યું છે. સાચો lookup અજમાવવા તમારું domain લખો.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using System.Net.Sockets;

var addresses = await Dns.GetHostAddressesAsync("localhost", AddressFamily.InterNetwork);

foreach (var address in addresses)
{
    Console.WriteLine($"localhost -> {address}");
}

try
{
    await Dns.GetHostAddressesAsync("no-such-name.invalid");
}
catch (SocketException)
{
    Console.WriteLine("no-such-name.invalid could not be resolved");
}`,
      output: `localhost -> 127.0.0.1
no-such-name.invalid could not be resolved`,
    },
    { type: 'h', text: { en: 'Example 5: How TTL caching behaves', gu: 'ઉદાહરણ 5: TTL caching કેવી રીતે વર્તે છે' } },
    {
      type: 'p',
      text: {
        en: 'A small simulation of a resolver cache. The server address changes at second 100, but users keep getting the old one until the TTL ends.',
        gu: 'Resolver cache નું નાનું simulation. Server નું address 100 મી second પર બદલાય છે, પણ TTL પૂરો થાય ત્યાં સુધી users ને જૂનું જ મળે છે.',
      },
    },
    {
      type: 'code',
      code: `int ttl = 300;
string cached = "";
int expiresAt = 0;

int[] times = { 0, 150, 299, 300 };

foreach (var now in times)
{
    string real = now < 100 ? "192.0.2.10" : "192.0.2.99";
    string source = "cache";

    if (now >= expiresAt)
    {
        cached = real;
        expiresAt = now + ttl;
        source = "server";
    }

    Console.WriteLine($"t={now,3}s answer {cached} from {source}");
}`,
      output: `t=  0s answer 192.0.2.10 from server
t=150s answer 192.0.2.10 from cache
t=299s answer 192.0.2.10 from cache
t=300s answer 192.0.2.99 from server`,
    },
    {
      type: 'tip',
      text: {
        en: 'Before moving a site, lower the TTL a day earlier. Raise it again after the move.',
        gu: 'Site ખસેડતા પહેલાં એક દિવસ અગાઉ TTL ઘટાડો. ખસેડ્યા પછી ફરી વધારો.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-firewalls',
  title: { en: 'Firewalls', gu: 'Firewalls' },
  summary: { en: 'A gatekeeper that allows or blocks network traffic using rules.', gu: 'Rules પ્રમાણે network traffic ને મંજૂરી આપતો કે રોકતો ચોકીદાર.' },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **firewall** checks network traffic and **allows** or **blocks** it according to rules. It can be a program on one computer (host firewall), a device at the edge of a network, or a rule set in the cloud (security group).',
        gu: '**Firewall** network traffic તપાસે છે અને rules પ્રમાણે તેને **allow** કે **block** કરે છે. તે એક computer પરનો program (host firewall), network ના છેડે device, કે cloud માંનો rule set (security group) હોઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A server may run many programs that listen on ports. Only a few should be reachable from outside. A firewall reduces what an attacker can even try to reach.',
        gu: 'Server પર ports પર સાંભળતા ઘણા programs હોઈ શકે. તેમાંથી થોડા જ બહારથી પહોંચાય તેવા હોવા જોઈએ. Firewall હુમલાખોર શું પહોંચવાની કોશિશ કરી શકે તે ઘટાડે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A security guard at the gate has a list. Delivery people may enter the lobby, residents may enter their floor, and everyone else is stopped.',
        gu: 'Gate પરના security guard પાસે યાદી હોય છે. Delivery વાળા lobby સુધી, રહેવાસી પોતાના માળ સુધી, અને બાકી બધાને રોકવામાં આવે છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A rule looks at direction (inbound or outbound), source, destination, port and protocol.', gu: 'Rule દિશા (inbound કે outbound), source, destination, port અને protocol જુએ છે.' },
        { en: 'Rules are usually checked in order, and the **first match wins**. Some products instead give block rules priority, so read the manual.', gu: 'સામાન્ય રીતે rules ક્રમમાં ચકાસાય છે અને **પહેલો match** લાગુ પડે. અમુક products block rules ને પ્રાથમિકતા આપે છે, એટલે manual વાંચો.' },
        { en: '**Default deny**: if nothing matches, block.', gu: '**Default deny**: કંઈ match ન થાય તો block.' },
        { en: 'A **stateful** firewall remembers a connection, so replies are allowed automatically. A **stateless** one checks each packet alone.', gu: '**Stateful** firewall connection યાદ રાખે છે, એટલે જવાબ આપમેળે allow થાય છે. **Stateless** દરેક packet અલગથી તપાસે છે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A **WAF** (Web Application Firewall) is different: it reads HTTP requests and blocks suspicious patterns such as SQL injection attempts.',
        gu: '**WAF** (Web Application Firewall) અલગ છે: તે HTTP requests વાંચે છે અને SQL injection જેવી શંકાસ્પદ કોશિશો રોકે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it on every server, even inside a private network.', gu: 'દરેક server પર વાપરો, private network ની અંદર પણ.' },
        { en: 'Opening a database port or remote desktop to `0.0.0.0/0` (the whole internet).', gu: 'Database port કે remote desktop ને `0.0.0.0/0` (આખા internet) માટે ખોલવું.' },
        { en: 'Turning the firewall off to "test" and forgetting to turn it on again.', gu: '"Test" માટે firewall બંધ કરીને ફરી ચાલુ કરવાનું ભૂલી જવું.' },
        { en: 'Enabling a firewall on a remote server before allowing SSH. You lock yourself out.', gu: 'Remote server પર SSH allow કર્યા વગર firewall ચાલુ કરવું. તમે પોતે જ બહાર રહી જાઓ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A rule table', gu: 'ઉદાહરણ 1: Rule table' } },
    {
      type: 'p',
      text: {
        en: 'Rules for a small web server. Only HTTPS is public. SSH is limited to the office range.',
        gu: 'નાના web server ના rules. ફક્ત HTTPS public છે. SSH office range પૂરતું મર્યાદિત છે.',
      },
    },
    {
      type: 'code',
      code: `#  direction  source            port   action
1  inbound    any               443    allow
2  inbound    198.51.100.0/24   22     allow
3  inbound    any               any    deny`,
    },
    { type: 'h', text: { en: 'Example 2: Evaluate rules in C#', gu: 'ઉદાહરણ 2: C# માં rules ચકાસો' } },
    {
      type: 'p',
      text: {
        en: 'The same three rules as code: first match wins, and no match means deny.',
        gu: 'એ જ ત્રણ rules કોડમાં: પહેલો match લાગુ પડે, અને match ન હોય તો deny.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Linq;
using System.Net;

var rules = new (string Source, int Port)[]
{
    ("0.0.0.0/0", 443),
    ("198.51.100.0/24", 22)
};

string Check(string source, int port)
{
    var address = IPAddress.Parse(source);
    bool allowed = rules.Any(r => r.Port == port && IPNetwork.Parse(r.Source).Contains(address));
    return allowed ? "allow" : "deny";
}

Console.WriteLine($"192.0.2.5 to 443: {Check("192.0.2.5", 443)}");
Console.WriteLine($"198.51.100.9 to 22: {Check("198.51.100.9", 22)}");
Console.WriteLine($"192.0.2.5 to 22: {Check("192.0.2.5", 22)}");
Console.WriteLine($"198.51.100.9 to 1433: {Check("198.51.100.9", 1433)}");`,
      output: `192.0.2.5 to 443: allow
198.51.100.9 to 22: allow
192.0.2.5 to 22: deny
198.51.100.9 to 1433: deny`,
    },
    { type: 'h', text: { en: 'Example 3: ufw on Linux', gu: 'ઉદાહરણ 3: Linux પર ufw' } },
    {
      type: 'p',
      text: {
        en: 'Commands for your own server. Note that SSH is allowed **before** the firewall is enabled.',
        gu: 'તમારા પોતાના server માટેના commands. ધ્યાન આપો કે firewall ચાલુ કરતા **પહેલાં** SSH allow કર્યું છે.',
      },
    },
    {
      type: 'code',
      code: `sudo ufw default deny incoming
sudo ufw default allow outgoing

sudo ufw allow from 198.51.100.0/24 to any port 22 proto tcp
sudo ufw allow 443/tcp

sudo ufw enable
sudo ufw status numbered`,
    },
    { type: 'h', text: { en: 'Example 4: Windows Defender Firewall', gu: 'ઉદાહરણ 4: Windows Defender Firewall' } },
    {
      type: 'p',
      text: {
        en: 'PowerShell run as administrator. The rule allows an app on port 5000 only from the local subnet, and the last command lets you remove it.',
        gu: 'Administrator તરીકે ચલાવેલું PowerShell. આ rule port 5000 ના app ને ફક્ત local subnet થી allow કરે છે, અને છેલ્લો command તેને કાઢવા માટે છે.',
      },
    },
    {
      type: 'code',
      code: `New-NetFirewallRule -DisplayName "My API 5000" \`
  -Direction Inbound -Protocol TCP -LocalPort 5000 \`
  -RemoteAddress LocalSubnet -Action Allow

Get-NetFirewallRule -DisplayName "My API 5000"

Remove-NetFirewallRule -DisplayName "My API 5000"`,
    },
    { type: 'h', text: { en: 'Example 5: Layers for a three tier app', gu: 'ઉદાહરણ 5: ત્રણ tier ના app માટે layers' } },
    {
      type: 'p',
      text: {
        en: 'Each tier accepts traffic only from the tier in front of it. If the web server is attacked, the database is still not open to the world.',
        gu: 'દરેક tier ફક્ત આગળના tier નો traffic સ્વીકારે છે. Web server પર હુમલો થાય તો પણ database આખી દુનિયા માટે ખુલ્લું નથી.',
      },
    },
    {
      type: 'code',
      code: `Internet
   |  443 only
[ load balancer ]   allow 443 from any
   |  8080 only
[ app servers   ]   allow 8080 from the load balancer
   |  1433 only
[ database      ]   allow 1433 from the app servers

Everything else: deny`,
    },
    {
      type: 'tip',
      text: {
        en: 'A firewall is one layer. You still need updates, strong authentication and secure code, because an allowed port can still be attacked.',
        gu: 'Firewall એક layer છે. Updates, મજબૂત authentication અને સુરક્ષિત કોડ તો પણ જોઈએ, કારણ કે ખુલ્લા port પર પણ હુમલો થઈ શકે.',
      },
    },
  ],
  questions: [],
};

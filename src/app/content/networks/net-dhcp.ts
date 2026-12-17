import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-dhcp',
  title: { en: 'DHCP', gu: 'DHCP' },
  summary: { en: 'How a device gets its IP address and network settings automatically.', gu: 'Device ને IP address અને network settings આપમેળે કેવી રીતે મળે છે.' },
  difficulty: 'Easy',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**DHCP** (Dynamic Host Configuration Protocol) is a service that lends network settings to devices: IP address, subnet mask, gateway and DNS servers. At home your router is usually the DHCP server.',
        gu: '**DHCP** (Dynamic Host Configuration Protocol) devices ને network settings ઉછીની આપતી service છે: IP address, subnet mask, gateway અને DNS servers. ઘરમાં સામાન્ય રીતે તમારો router જ DHCP server હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Typing four settings into every phone and laptop is slow, and two people may choose the same address. DHCP does it automatically and keeps track of who has what.',
        gu: 'દરેક phone અને laptop માં ચાર settings લખવી ધીમું કામ છે, અને બે જણ એક જ address પસંદ કરી શકે. DHCP તે આપમેળે કરે છે અને કોની પાસે શું છે તેનો હિસાબ રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A hotel reception gives you a room for a few days. You did not choose the number. If you stay longer you renew, and after you leave the room goes to another guest.',
        gu: 'Hotel નું reception તમને થોડા દિવસ માટે room આપે છે. નંબર તમે પસંદ નથી કર્યો. વધારે રોકાઓ તો renew કરો છો, અને ગયા પછી room બીજા મહેમાનને મળે છે.',
      },
    },
    { type: 'h', text: { en: 'The four messages: DORA', gu: 'ચાર messages: DORA' } },
    {
      type: 'table',
      head: [
        { en: 'Message', gu: 'Message' },
        { en: 'Who sends it', gu: 'કોણ મોકલે' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Discover', gu: 'Discover' }, { en: 'Client', gu: 'Client' }, { en: 'Is there a DHCP server?', gu: 'કોઈ DHCP server છે?' }],
        [{ en: 'Offer', gu: 'Offer' }, { en: 'Server', gu: 'Server' }, { en: 'You can have this address.', gu: 'તમે આ address લઈ શકો.' }],
        [{ en: 'Request', gu: 'Request' }, { en: 'Client', gu: 'Client' }, { en: 'I would like that one.', gu: 'મને તે જોઈએ છે.' }],
        [{ en: 'Acknowledge', gu: 'Acknowledge' }, { en: 'Server', gu: 'Server' }, { en: 'It is yours for this lease time.', gu: 'આ lease time સુધી તે તમારું.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A new device has no address, so it **broadcasts** the first message. DHCP uses UDP ports 67 (server) and 68 (client).', gu: 'નવા device પાસે address નથી, એટલે તે પહેલો message **broadcast** કરે છે. DHCP UDP ports 67 (server) અને 68 (client) વાપરે છે.' },
        { en: 'The address is given for a **lease** time.', gu: 'Address **lease** time માટે અપાય છે.' },
        { en: 'At about half of the lease the client tries to **renew** it.', gu: 'Lease નો આશરે અડધો સમય થાય ત્યારે client તેને **renew** કરવા પ્રયત્ન કરે છે.' },
        { en: 'A **reservation** always gives the same address to the same MAC.', gu: '**Reservation** એક જ MAC ને હંમેશાં એક જ address આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use DHCP for almost all user devices. For printers and local servers, a DHCP reservation is often easier to manage than a manual static address.',
        gu: 'લગભગ બધા user devices માટે DHCP વાપરો. Printers અને local servers માટે manual static address કરતાં DHCP reservation સંભાળવું ઘણી વાર સહેલું હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Setting a static address **inside** the DHCP pool. The server may give it to someone else.', gu: 'DHCP pool ની **અંદર** static address set કરવું. Server તે બીજાને આપી શકે.' },
        { en: 'Connecting a second router that also runs DHCP. Devices then get wrong settings.', gu: 'DHCP ચલાવતો બીજો router જોડવો. પછી devices ને ખોટી settings મળે છે.' },
        { en: 'Seeing a `169.254.x.x` address and thinking it works. It usually means no DHCP server answered.', gu: '`169.254.x.x` address જોઈને બધું બરાબર માનવું. તેનો અર્થ સામાન્ય રીતે એ છે કે કોઈ DHCP server એ જવાબ નથી આપ્યો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: DORA on the wire', gu: 'ઉદાહરણ 1: DORA ની આપ-લે' } },
    {
      type: 'p',
      text: {
        en: 'A new laptop joins the Wi-Fi.',
        gu: 'એક નવું laptop Wi-Fi સાથે જોડાય છે.',
      },
    },
    {
      type: 'code',
      code: `Client (0.0.0.0)          Server (192.168.1.1)
      |---- DISCOVER (broadcast) ---->|
      |<--- OFFER 192.168.1.100 ------|
      |---- REQUEST 192.168.1.100 --->|
      |<--- ACK, lease 24 hours ------|`,
    },
    { type: 'h', text: { en: 'Example 2: See your lease', gu: 'ઉદાહરણ 2: તમારો lease જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'The first command only reads. `release` and `renew` disconnect you for a moment, so do not run them on a remote server.',
        gu: 'પહેલી command ફક્ત વાંચે છે. `release` અને `renew` થોડી વાર connection કાપે છે, એટલે remote server પર ન ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `# Windows: look for "DHCP Enabled" and "Lease Expires"
ipconfig /all

# Windows: give back the address and ask again
ipconfig /release
ipconfig /renew`,
    },
    { type: 'h', text: { en: 'Example 3: A small DHCP server config', gu: 'ઉદાહરણ 3: નાનું DHCP server config' } },
    {
      type: 'p',
      text: {
        en: 'This is a sample for **dnsmasq**, a light server used on Linux. Run a DHCP server only on a lab network that you control.',
        gu: 'આ Linux પર વપરાતા હળવા server **dnsmasq** નો નમૂનો છે. DHCP server ફક્ત તમારા કાબૂમાં હોય તેવા lab network પર જ ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `interface=eth0

# pool of addresses and lease time
dhcp-range=192.168.50.100,192.168.50.200,255.255.255.0,12h

# default gateway and DNS server
dhcp-option=option:router,192.168.50.1
dhcp-option=option:dns-server,192.168.50.1

# reservation for a printer
dhcp-host=00:00:5E:00:53:0B,192.168.50.10`,
    },
    { type: 'h', text: { en: 'Example 4: Give out addresses in C#', gu: 'ઉદાહરણ 4: C# માં addresses આપો' } },
    {
      type: 'p',
      text: {
        en: 'A simulation of the server memory: a returning device gets the same address, and a reserved device gets its own.',
        gu: 'Server ની યાદશક્તિનું simulation: પાછા આવતા device ને એ જ address મળે છે, અને reserved device ને તેનું પોતાનું.',
      },
    },
    {
      type: 'code',
      code: `var leases = new Dictionary<string, string>
{
    ["printer"] = "192.168.1.10"
};
int next = 100;

string[] devices = { "laptop", "phone", "printer", "laptop" };

foreach (var device in devices)
{
    if (!leases.TryGetValue(device, out var address))
    {
        address = $"192.168.1.{next++}";
        leases[device] = address;
    }

    Console.WriteLine($"{device} -> {address}");
}`,
      output: `laptop -> 192.168.1.100
phone -> 192.168.1.101
printer -> 192.168.1.10
laptop -> 192.168.1.100`,
    },
    { type: 'h', text: { en: 'Example 5: When does the client renew?', gu: 'ઉદાહરણ 5: Client ક્યારે renew કરે?' } },
    {
      type: 'p',
      text: {
        en: 'By default a client first asks the same server at **50%** of the lease. If that fails, at **87.5%** it asks any server.',
        gu: 'Default રીતે client lease ના **50%** પર એ જ server ને પૂછે છે. તે fail થાય તો **87.5%** પર કોઈ પણ server ને પૂછે છે.',
      },
    },
    {
      type: 'code',
      code: `var start = new DateTime(2026, 1, 1, 9, 0, 0);
var lease = TimeSpan.FromHours(8);

var renew = start + lease * 0.5;
var rebind = start + lease * 0.875;
var expire = start + lease;

Console.WriteLine($"Lease starts: {start:HH:mm}");
Console.WriteLine($"Renew:        {renew:HH:mm}");
Console.WriteLine($"Rebind:       {rebind:HH:mm}");
Console.WriteLine($"Expires:      {expire:HH:mm}");`,
      output: `Lease starts: 09:00
Renew:        13:00
Rebind:       16:00
Expires:      17:00`,
    },
    {
      type: 'tip',
      text: {
        en: 'Plan your range in two parts: a low block for fixed devices and a separate pool for DHCP.',
        gu: 'Range ના બે ભાગ કરો: કાયમી devices માટે નીચેનો block અને DHCP માટે અલગ pool.',
      },
    },
  ],
  questions: [],
};

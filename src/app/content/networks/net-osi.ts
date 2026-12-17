import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-osi',
  title: { en: 'OSI Model', gu: 'OSI Model' },
  summary: { en: 'Seven layers that explain how data travels from one computer to another.', gu: 'Data એક computer થી બીજા computer સુધી કેવી રીતે જાય છે તે સમજાવતા સાત layers.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'The **OSI model** (Open Systems Interconnection) divides network communication into seven **layers**. Each layer does one job and takes help only from the layer below it.',
        gu: '**OSI model** (Open Systems Interconnection) network communication ને સાત **layers** માં વહેંચે છે. દરેક layer એક જ કામ કરે છે અને ફક્ત પોતાની નીચેના layer ની મદદ લે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Networking has cables, addresses, connections and applications all working together. Layers let us study and fix one part at a time. It also gives engineers a common language: "this is a layer 3 problem" means an IP or routing problem.',
        gu: 'Networking માં cables, addresses, connections અને applications બધું સાથે કામ કરે છે. Layers ને લીધે આપણે એક સમયે એક ભાગ સમજી અને સુધારી શકીએ છીએ. Engineers ને એક સામાન્ય ભાષા પણ મળે છે: "આ layer 3 નો problem છે" એટલે IP કે routing નો problem.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of sending a gift by courier. You write a note, pack it in a box, write the address, and the courier loads it on a truck that drives on a road. The receiver opens everything in the reverse order. Nobody writing the note needs to know how the truck works.',
        gu: 'Courier થી ભેટ મોકલવાનું વિચારો. તમે ચિઠ્ઠી લખો, box માં pack કરો, સરનામું લખો અને courier તેને રસ્તા પર ચાલતી truck માં મૂકે. મેળવનાર ઊલટા ક્રમમાં બધું ખોલે છે. ચિઠ્ઠી લખનારને truck કેવી રીતે ચાલે છે તે જાણવાની જરૂર નથી.',
      },
    },
    { type: 'h', text: { en: 'The seven layers', gu: 'સાત layers' } },
    {
      type: 'table',
      head: [
        { en: 'Layer', gu: 'Layer' },
        { en: 'Job', gu: 'કામ' },
        { en: 'Examples', gu: 'ઉદાહરણો' },
      ],
      rows: [
        [{ en: '7 Application', gu: '7 Application' }, { en: 'Services the app uses.', gu: 'App વાપરે તે services.' }, { en: 'HTTP, DNS, SMTP', gu: 'HTTP, DNS, SMTP' }],
        [{ en: '6 Presentation', gu: '6 Presentation' }, { en: 'Format, encryption, compression.', gu: 'Format, encryption, compression.' }, { en: 'UTF-8, JPEG, TLS (often placed here)', gu: 'UTF-8, JPEG, TLS (ઘણી વાર અહીં ગણાય છે)' }],
        [{ en: '5 Session', gu: '5 Session' }, { en: 'Start, keep and end a conversation.', gu: 'વાતચીત શરૂ કરવી, જાળવવી અને પૂરી કરવી.' }, { en: 'RPC session', gu: 'RPC session' }],
        [{ en: '4 Transport', gu: '4 Transport' }, { en: 'Deliver data to the right program.', gu: 'Data સાચા program સુધી પહોંચાડવો.' }, { en: 'TCP, UDP, ports', gu: 'TCP, UDP, ports' }],
        [{ en: '3 Network', gu: '3 Network' }, { en: 'Find a path between networks.', gu: 'Networks વચ્ચે રસ્તો શોધવો.' }, { en: 'IP, router', gu: 'IP, router' }],
        [{ en: '2 Data Link', gu: '2 Data Link' }, { en: 'Deliver inside the local network.', gu: 'Local network ની અંદર પહોંચાડવું.' }, { en: 'Ethernet, Wi-Fi, MAC, switch', gu: 'Ethernet, Wi-Fi, MAC, switch' }],
        [{ en: '1 Physical', gu: '1 Physical' }, { en: 'Send bits as signals.', gu: 'Bits ને signal રૂપે મોકલવા.' }, { en: 'Cable, fibre, radio', gu: 'Cable, fibre, radio' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The sender goes from layer 7 down to layer 1. Layers add their own **header** around the data. This is **encapsulation**.', gu: 'મોકલનાર layer 7 થી layer 1 તરફ નીચે જાય છે. Layers data ની આસપાસ પોતાનું **header** ઉમેરે છે. તેને **encapsulation** કહે છે.' },
        { en: 'The receiver goes from layer 1 up to layer 7 and removes the headers one by one.', gu: 'મેળવનાર layer 1 થી layer 7 તરફ ઉપર જાય છે અને એક પછી એક header કાઢે છે.' },
        { en: 'The data unit has a different name per layer: **segment** (layer 4), **packet** (layer 3), **frame** (layer 2), **bits** (layer 1).', gu: 'દરેક layer પર data unit નું નામ જુદું હોય છે: **segment** (layer 4), **packet** (layer 3), **frame** (layer 2), **bits** (layer 1).' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use it to learn networking and to troubleshoot step by step. Real internet software follows the simpler TCP/IP model, so treat OSI as a map, not as strict rules.',
        gu: 'Networking શીખવા અને પગલું-દર-પગલું troubleshooting કરવા તે વાપરો. Internet નું સાચું software સાદા TCP/IP model પ્રમાણે ચાલે છે, એટલે OSI ને નકશો સમજો, કડક નિયમ નહીં.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking every protocol fits exactly one layer. **TLS** and **ARP** sit between layers.', gu: 'દરેક protocol બરાબર એક જ layer માં બેસે છે એમ માનવું. **TLS** અને **ARP** બે layers ની વચ્ચે આવે છે.' },
        { en: 'Mixing up a **switch** (mainly layer 2) and a **router** (layer 3).', gu: '**Switch** (મુખ્યત્વે layer 2) અને **router** (layer 3) ને એક સમજવા.' },
        { en: 'Checking application code first when the cable or Wi-Fi is the real problem.', gu: 'સાચો problem cable કે Wi-Fi માં હોય ત્યારે પહેલાં application code તપાસવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The layer stack', gu: 'ઉદાહરણ 1: Layers નો stack' } },
    {
      type: 'p',
      text: {
        en: 'Data goes down on one side, crosses the wire, and goes up on the other side.',
        gu: 'Data એક બાજુ નીચે ઊતરે છે, wire પાર કરે છે અને બીજી બાજુ ઉપર ચઢે છે.',
      },
    },
    {
      type: 'code',
      code: `Sender                              Receiver
7 Application   "GET /products"     7 Application
6 Presentation                      6 Presentation
5 Session            |              5 Session          ^
4 Transport          |              4 Transport        |
3 Network            |              3 Network          |
2 Data Link          v              2 Data Link        |
1 Physical  ======= cable or radio ======= 1 Physical`,
    },
    { type: 'h', text: { en: 'Example 2: Which layer is it?', gu: 'ઉદાહરણ 2: આ કયું layer છે?' } },
    {
      type: 'p',
      text: {
        en: 'A small C# program that maps common things to their layer number.',
        gu: 'સામાન્ય વસ્તુઓને તેમના layer number સાથે જોડતો નાનો C# program.',
      },
    },
    {
      type: 'code',
      code: `string[] items = { "HTTP", "TCP", "IP", "Ethernet", "Cable" };

foreach (var item in items)
{
    int layer = item switch
    {
        "HTTP" => 7,
        "TCP" => 4,
        "IP" => 3,
        "Ethernet" => 2,
        _ => 1
    };
    Console.WriteLine($"{item} works at layer {layer}");
}`,
      output: `HTTP works at layer 7
TCP works at layer 4
IP works at layer 3
Ethernet works at layer 2
Cable works at layer 1`,
    },
    { type: 'h', text: { en: 'Example 3: Encapsulation in code', gu: 'ઉદાહરણ 3: Code માં encapsulation' } },
    {
      type: 'p',
      text: {
        en: 'Each lower layer wraps what it received from the layer above. Real headers are binary; text is used here so you can see them.',
        gu: 'નીચેનું દરેક layer ઉપરથી મળેલી વસ્તુને wrap કરે છે. સાચા headers binary હોય છે; અહીં જોઈ શકાય તે માટે text વાપર્યું છે.',
      },
    },
    {
      type: 'code',
      code: `string data = "Hello";

string segment = $"[TCP port 443 | {data}]";
string packet = $"[IP to 192.0.2.10 | {segment}]";
string frame = $"[MAC to router | {packet}]";

Console.WriteLine(segment);
Console.WriteLine(packet);
Console.WriteLine(frame);`,
      output: `[TCP port 443 | Hello]
[IP to 192.0.2.10 | [TCP port 443 | Hello]]
[MAC to router | [IP to 192.0.2.10 | [TCP port 443 | Hello]]]`,
    },
    { type: 'h', text: { en: 'Example 4: What layer 7 looks like', gu: 'ઉદાહરણ 4: Layer 7 કેવું દેખાય છે' } },
    {
      type: 'p',
      text: {
        en: 'This HTTP request is the data your application creates. It knows nothing about cables or MAC addresses; the lower layers handle those.',
        gu: 'આ HTTP request તમારી application બનાવે છે તે data છે. તેને cables કે MAC addresses વિશે કંઈ ખબર નથી; તે નીચેના layers સંભાળે છે.',
      },
    },
    {
      type: 'code',
      code: `GET /products HTTP/1.1
Host: example.com
Accept: application/json
Connection: close
`,
    },
    { type: 'h', text: { en: 'Example 5: Troubleshoot from bottom to top', gu: 'ઉદાહરણ 5: નીચેથી ઉપર troubleshooting' } },
    {
      type: 'p',
      text: {
        en: 'A website does not open. Check the lower layers first. These are Windows commands; the results depend on your own network.',
        gu: 'Website ખૂલતી નથી. પહેલાં નીચેના layers તપાસો. આ Windows commands છે; પરિણામ તમારા network પર આધાર રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `# Layer 1-2: is the adapter connected?
ipconfig /all

# Layer 3: can we reach our own router? (use your gateway address)
ping 192.168.1.1

# Layer 7 (DNS): does the name turn into an address?
nslookup example.com

# Layer 4: is the port open?
powershell -Command "Test-NetConnection example.com -Port 443"

# Layer 7 (HTTP): does the server answer?
curl -I https://example.com`,
    },
    {
      type: 'p',
      text: {
        en: 'The first step that fails tells you where to look. A failed `ping` to a far server is not proof by itself, because many servers block ping.',
        gu: 'જે પહેલું પગલું fail થાય ત્યાં તપાસ કરો. દૂરના server પર `ping` fail થવું એકલું પૂરાવો નથી, કારણ કે ઘણા servers ping block કરે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'From layer 1 to 7: "Please Do Not Throw Sausage Pizza Away" (Physical, Data Link, Network, Transport, Session, Presentation, Application).',
        gu: 'Layer 1 થી 7 યાદ રાખવા: "Please Do Not Throw Sausage Pizza Away" (Physical, Data Link, Network, Transport, Session, Presentation, Application).',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-api-design',
  title: { en: 'API Design: REST or gRPC', gu: 'API Design: REST કે gRPC' },
  summary: { en: 'Choose the right API style for each caller and design a contract that can grow without breaking.', gu: 'દરેક caller માટે યોગ્ય API style પસંદ કરો અને એવો contract બનાવો જે કંઈ તોડ્યા વગર વધી શકે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**API design** means deciding how other programs talk to your system: what they can ask, what they get back and what happens on errors. In **REST** you work with resources over HTTP, mostly using JSON. In **gRPC** you call methods defined in a `.proto` file, sent as binary Protobuf over HTTP/2.',
        gu: '**API design** એટલે બીજા programs તમારી system સાથે કેવી રીતે વાત કરશે તે નક્કી કરવું: શું માંગી શકે, શું પાછું મળે અને error આવે ત્યારે શું થાય. **REST** માં તમે HTTP પર resources સાથે કામ કરો છો, મોટે ભાગે JSON વડે. **gRPC** માં તમે `.proto` file માં લખેલા methods call કરો છો, જે HTTP/2 પર binary Protobuf રૂપે જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why it matters', gu: 'તે કેમ મહત્વનું છે' } },
    {
      type: 'p',
      text: {
        en: 'Code inside your server can be changed any day. A public API cannot, because apps that you do not control depend on it. A poor design stays with you for years.',
        gu: 'તમારા server ની અંદરનો code ગમે ત્યારે બદલી શકાય. Public API નહીં, કારણ કે તમારા કાબૂ બહારની apps તેના પર આધાર રાખે છે. ખરાબ design વર્ષો સુધી સાથે રહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'REST is like a printed form in a government office: anyone can read it and fill it. gRPC is like short codes between two trained kitchen staff: very fast, but both must have the same code book.',
        gu: 'REST સરકારી office ના છાપેલા form જેવું છે: કોઈ પણ વાંચી અને ભરી શકે. gRPC રસોડાના બે તાલીમ પામેલા માણસો વચ્ચેના ટૂંકા code જેવું છે: ખૂબ ઝડપી, પણ બંને પાસે એક જ code book જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'How to choose', gu: 'કેવી રીતે પસંદ કરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Question', gu: 'પ્રશ્ન' },
        { en: 'REST', gu: 'REST' },
        { en: 'gRPC', gu: 'gRPC' },
      ],
      rows: [
        [{ en: 'Who calls it?', gu: 'કોણ call કરે છે?' }, { en: 'Browsers, partners, anyone.', gu: 'Browsers, partners, કોઈ પણ.' }, { en: 'Your own services.', gu: 'તમારી પોતાની services.' }],
        [{ en: 'Message', gu: 'Message' }, { en: 'Readable text.', gu: 'વાંચી શકાય તેવું text.' }, { en: 'Small binary.', gu: 'નાનું binary.' }],
        [{ en: 'Browser support', gu: 'Browser support' }, { en: 'Direct.', gu: 'સીધો.' }, { en: 'Needs gRPC-Web.', gu: 'gRPC-Web જોઈએ.' }],
        [{ en: 'Streaming', gu: 'Streaming' }, { en: 'Limited.', gu: 'મર્યાદિત.' }, { en: 'Built in, both directions.', gu: 'અંદર જ છે, બંને દિશામાં.' }],
        [{ en: 'HTTP caching', gu: 'HTTP caching' }, { en: 'Works well for `GET`.', gu: '`GET` માટે સારું કામ કરે છે.' }, { en: 'Not by default.', gu: 'મૂળ રીતે નહીં.' }],
      ],
    },
    { type: 'h', text: { en: 'Rules for a good contract', gu: 'સારા contract ના નિયમો' } },
    {
      type: 'list',
      items: [
        { en: 'Name things the way the business names them, not the way your tables do.', gu: 'નામ તમારા tables મુજબ નહીં, business મુજબ રાખો.' },
        { en: 'Page every list, and set a maximum page size.', gu: 'દરેક list ને page માં આપો, અને મહત્તમ page size રાખો.' },
        { en: 'Add new optional fields freely, but never change the meaning of an old one.', gu: 'નવા optional fields છૂટથી ઉમેરો, પણ જૂના field નો અર્થ કદી ન બદલો.' },
        { en: 'Return errors in one fixed shape everywhere.', gu: 'Errors દરેક જગ્યાએ એક જ નક્કી આકારમાં આપો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Chatty API**: a screen needs 20 calls to show one page.', gu: '**Chatty API**: એક page બતાવવા screen ને 20 calls જોઈએ.' },
        { en: 'Choosing gRPC only because it is fast, when outside partners must use the API.', gu: 'બહારના partners એ API વાપરવાનું હોય છતાં ફક્ત ઝડપ માટે gRPC પસંદ કરવું.' },
        { en: 'Returning database entities directly, so a column rename breaks clients.', gu: 'Database entities સીધી આપવી, જેથી column નું નામ બદલતાં clients તૂટે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One operation, two styles', gu: 'ઉદાહરણ 1: એક કામ, બે styles' } },
    {
      type: 'p',
      text: {
        en: 'Cancelling an order shows the difference. REST thinks in resources and status. gRPC thinks in actions.',
        gu: 'Order cancel કરવામાં ફરક દેખાય છે. REST resources અને status થી વિચારે છે. gRPC actions થી વિચારે છે.',
      },
    },
    {
      type: 'code',
      code: `# REST: create a "cancellation" under the order
POST /orders/42/cancellation HTTP/1.1
Host: api.example.com
Content-Type: application/json

{ "reason": "ordered by mistake" }

# gRPC: a method in a .proto file
service Orders {
  rpc CancelOrder (CancelOrderRequest) returns (Order);
}

message CancelOrderRequest {
  int32 order_id = 1;
  string reason = 2;
}`,
    },
    { type: 'h', text: { en: 'Example 2: Why binary is smaller', gu: 'ઉદાહરણ 2: Binary કેમ નાનું હોય છે' } },
    {
      type: 'p',
      text: {
        en: 'JSON repeats field names in every message. Protobuf sends a field **number** instead. This small program builds the Protobuf bytes by hand for a message with `id = 1` and `name = 2`. Real code uses generated classes.',
        gu: 'JSON દરેક message માં field નાં નામ ફરી લખે છે. Protobuf તેના બદલે field **number** મોકલે છે. આ નાનો program `id = 1` અને `name = 2` વાળા message ના Protobuf bytes હાથે બનાવે છે. સાચા code માં generated classes વપરાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text;

var json = """{"id":42,"name":"Asha"}""";
var name = Encoding.UTF8.GetBytes("Asha");

var bytes = new List<byte>
{
    0x08, 42,                   // field 1, number
    0x12, (byte)name.Length     // field 2, text and its length
};
bytes.AddRange(name);

Console.WriteLine($"JSON:     {Encoding.UTF8.GetByteCount(json)} bytes");
Console.WriteLine($"Protobuf: {bytes.Count} bytes");
Console.WriteLine(Convert.ToHexString(bytes.ToArray()));`,
      output: `JSON:     23 bytes
Protobuf: 8 bytes
082A120441736861`,
    },
    {
      type: 'p',
      text: {
        en: 'The saving matters for millions of internal calls. For a small public API it is rarely the deciding point.',
        gu: 'લાખો internal calls હોય ત્યારે આ બચત મહત્વની છે. નાની public API માટે તે ભાગ્યે જ નિર્ણાયક હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Too many round trips', gu: 'ઉદાહરણ 3: વધારે પડતી round trips' } },
    {
      type: 'p',
      text: {
        en: 'On a mobile network every call pays the travel time again. The numbers below are chosen for the lesson: 100 ms per round trip and 5 ms of server work per item.',
        gu: 'Mobile network પર દરેક call ફરી મુસાફરીનો સમય ચૂકવે છે. નીચેના આંકડા lesson માટે ધારેલા છે: દરેક round trip 100 ms અને દરેક item માટે server નું 5 ms કામ.',
      },
    },
    {
      type: 'code',
      code: `const int roundTripMs = 100;
const int workPerItemMs = 5;
const int items = 20;

var chatty = items * (roundTripMs + workPerItemMs);
var batched = roundTripMs + items * workPerItemMs;

Console.WriteLine($"{items} calls:  {chatty} ms");
Console.WriteLine($"1 batch:   {batched} ms");`,
      output: `20 calls:  2100 ms
1 batch:   200 ms`,
    },
    {
      type: 'p',
      text: {
        en: 'So offer a batch form such as `GET /products?ids=1,2,3`, with a limit on the count. Switching to gRPC alone does not fix a chatty design.',
        gu: 'એટલે `GET /products?ids=1,2,3` જેવું batch રૂપ આપો, સંખ્યાની મર્યાદા સાથે. ફક્ત gRPC પર જવાથી chatty design સુધરતી નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Grow without breaking', gu: 'ઉદાહરણ 4: તોડ્યા વગર વધારો' } },
    {
      type: 'p',
      text: {
        en: 'The server added a `coupon` field. An old client that does not know it still works, because `System.Text.Json` skips unknown properties by default. Renaming `total` is different: the old client silently gets 0. The `#:property` line is only for running this as a single file.',
        gu: 'Server એ `coupon` field ઉમેર્યું. તેને ન ઓળખતો જૂનો client હજી ચાલે છે, કારણ કે `System.Text.Json` અજાણી properties ને મૂળ રીતે છોડી દે છે. `total` નું નામ બદલવું અલગ વાત છે: જૂના client ને ચૂપચાપ 0 મળે છે. `#:property` વાળી line ફક્ત તેને એક single file તરીકે ચલાવવા માટે છે.',
      },
    },
    {
      type: 'code',
      code: `#:property PublishAot=false
using System.Text.Json;

var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };

Read("""{"id":1,"total":500}""");
Read("""{"id":1,"total":500,"coupon":"NEW10"}""");
Read("""{"id":1,"amount":500}""");

void Read(string json)
{
    var order = JsonSerializer.Deserialize<OrderV1>(json, options)!;
    Console.WriteLine($"order {order.Id}, total {order.Total}");
}

record OrderV1(int Id, int Total);`,
      output: `order 1, total 500
order 1, total 500
order 1, total 0`,
    },
    {
      type: 'p',
      text: {
        en: 'In Protobuf you may rename a field, because only the number travels, but you must never reuse a number.',
        gu: 'Protobuf માં field નું નામ બદલી શકાય, કારણ કે ફક્ત number જ જાય છે, પણ number કદી ફરી ન વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Use both in one app', gu: 'ઉદાહરણ 5: એક app માં બંને વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'A common design is REST for the public side and gRPC between services. This `appsettings.json` part opens one Kestrel port for each. The internal port must stay on a private network; without TLS it has to be set to HTTP/2 only.',
        gu: 'સામાન્ય design છે: public બાજુ માટે REST અને services વચ્ચે gRPC. `appsettings.json` નો આ ભાગ દરેક માટે Kestrel નો એક port ખોલે છે. Internal port private network પર જ રાખો; TLS વગર તેને ફક્ત HTTP/2 પર સેટ કરવો પડે છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "Kestrel": {
    "Endpoints": {
      "PublicRest": {
        "Url": "http://0.0.0.0:8080",
        "Protocols": "Http1"
      },
      "InternalGrpc": {
        "Url": "http://0.0.0.0:8081",
        "Protocols": "Http2"
      }
    }
  }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'Start with REST. Add gRPC where you have measured a real need, such as heavy service to service traffic or streaming.',
        gu: 'REST થી શરૂ કરો. જ્યાં સાચી જરૂર માપીને દેખાય, જેમ કે services વચ્ચે ભારે traffic કે streaming, ત્યાં gRPC ઉમેરો.',
      },
    },
  ],
  questions: [],
};

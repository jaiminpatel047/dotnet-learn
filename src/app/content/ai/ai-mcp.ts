import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-mcp',
  title: { en: 'MCP (Model Context Protocol)', gu: 'MCP (Model Context Protocol)' },
  summary: { en: 'MCP is an open standard that lets any compatible AI app use the same tools and data servers.', gu: 'MCP એક open standard છે, જેથી કોઈ પણ compatible AI app એ જ tools અને data servers વાપરી શકે.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'The **Model Context Protocol (MCP)** is an open protocol for connecting AI applications to outside tools and data. Messages use **JSON-RPC 2.0**.',
        gu: '**Model Context Protocol (MCP)** AI applications ને બહારના tools અને data સાથે જોડવાનો open protocol છે. Messages **JSON-RPC 2.0** માં હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without a standard, 3 AI apps and 4 systems need up to 12 separate connectors. With MCP you write 4 servers once, and each app only needs to speak MCP.',
        gu: 'Standard વગર 3 AI apps અને 4 systems માટે 12 સુધી અલગ connectors જોઈએ. MCP સાથે 4 servers એક વાર લખો, અને દરેક app ને ફક્ત MCP સમજવાનું રહે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'UPI lets many payment apps work with many banks through one common language. Nobody builds a private line between every app and every bank.',
        gu: 'UPI એક સામાન્ય ભાષા દ્વારા ઘણી payment apps ને ઘણી banks સાથે ચલાવે છે. દરેક app અને દરેક bank વચ્ચે અલગ line કોઈ બનાવતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Who is who', gu: 'કોણ શું છે' } },
    {
      type: 'table',
      head: [
        { en: 'Name', gu: 'નામ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Host', gu: 'Host' }, { en: 'The AI app the person uses.', gu: 'માણસ જે AI app વાપરે છે.' }],
        [{ en: 'Client', gu: 'Client' }, { en: 'The connector inside the host that talks to a server.', gu: 'Host ની અંદરનો connector જે server સાથે વાત કરે.' }],
        [{ en: 'Server', gu: 'Server' }, { en: 'Your program that offers tools and data.', gu: 'Tools અને data આપતો તમારો program.' }],
        [{ en: 'Tools', gu: 'Tools' }, { en: 'Actions the model can ask for.', gu: 'Model માંગી શકે તે actions.' }],
        [{ en: 'Resources', gu: 'Resources' }, { en: 'Data to read, such as a file or a record.', gu: 'વાંચવાનો data, જેમ કે file કે record.' }],
        [{ en: 'Prompts', gu: 'Prompts' }, { en: 'Ready made prompt templates a user can pick.', gu: 'User પસંદ કરી શકે તેવા તૈયાર prompt templates.' }],
      ],
    },
    { type: 'h', text: { en: 'How messages travel', gu: 'Messages કેવી રીતે જાય છે' } },
    {
      type: 'list',
      items: [
        { en: '**stdio**: the host starts the server on your computer and exchanges one JSON message per line.', gu: '**stdio**: host તમારા computer પર server શરૂ કરે છે અને દરેક line પર એક JSON message ની આપ-લે થાય છે.' },
        { en: '**Streamable HTTP**: the server runs at a URL and each message is an HTTP POST.', gu: '**Streamable HTTP**: server URL પર ચાલે છે અને દરેક message એક HTTP POST છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The protocol has dated versions. Version `2026-07-28` made it stateless: every request carries its version in `_meta`. Older versions start with an `initialize` handshake, and many existing servers still use them. Check what your SDK supports.',
        gu: 'Protocol ના version તારીખથી ઓળખાય છે. `2026-07-28` version એ તેને stateless બનાવ્યો: દરેક request `_meta` માં version લઈ જાય છે. જૂના versions `initialize` handshake થી શરૂ થાય છે, અને ઘણાં servers હજી તે વાપરે છે. તમારું SDK શું support કરે છે તે જુઓ.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'The same tools must work in several AI apps or for several teams.', gu: 'એ જ tools ઘણી AI apps કે ઘણી teams માં ચલાવવા હોય.' },
        { en: 'You want to reuse a server someone else maintains, after checking that you trust it.', gu: 'બીજાનું સંભાળેલું server ફરી વાપરવું હોય, ભરોસો ચકાસ્યા પછી.' },
        { en: 'For one app with two private functions, plain tool calling is simpler.', gu: 'એક app માં બે private functions હોય તો સાદું tool calling સહેલું.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Printing logs to standard output in a stdio server. It breaks the protocol.', gu: 'stdio server માં logs standard output પર print કરવા. તેથી protocol તૂટે.' },
        { en: 'Installing a server without knowing who wrote it. It runs with your access.', gu: 'કોણે લખ્યું તે જાણ્યા વગર server install કરવું. તે તમારા access સાથે ચાલે છે.' },
        { en: 'Running an HTTP server with no authentication.', gu: 'Authentication વગર HTTP server ચલાવવું.' },
        { en: 'Believing MCP makes a tool safe. Validation and permissions are still your job.', gu: 'MCP થી tool સુરક્ષિત થઈ જાય એમ માનવું. Validation અને permissions હજી તમારી જવાબદારી છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The big picture', gu: 'ઉદાહરણ 1: આખું ચિત્ર' } },
    {
      type: 'p',
      text: {
        en: 'One host can hold several clients, one for each server.',
        gu: 'એક host માં ઘણા clients હોઈ શકે, દરેક server માટે એક.',
      },
    },
    {
      type: 'code',
      code: `AI app (host)
  |-- client 1 --- stdio --------> files server  (your computer)
  |-- client 2 --- stdio --------> git server    (your computer)
  \`-- client 3 --- HTTP ---------> tickets server (company network)`,
    },
    { type: 'h', text: { en: 'Example 2: Tell a host about a server', gu: 'ઉદાહરણ 2: Host ને server વિશે કહો' } },
    {
      type: 'p',
      text: {
        en: 'Many hosts read a JSON file like this sample. The file name and exact fields differ from app to app.',
        gu: 'ઘણા hosts આ નમૂના જેવી JSON file વાંચે છે. File નું નામ અને fields app પ્રમાણે અલગ હોય છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "mcpServers": {
    "shop": {
      "command": "dotnet",
      "args": ["C:/code/ShopMcp/bin/Release/net10.0/ShopMcp.dll"],
      "env": { "SHOP_DB": "YOUR_CONNECTION_STRING" }
    }
  }
}`,
    },
    { type: 'h', text: { en: 'Example 3: Ask what tools exist', gu: 'ઉદાહરણ 3: કયા tools છે તે પૂછો' } },
    {
      type: 'p',
      text: {
        en: 'A sample `tools/list` request and reply. Lines starting with `-->` go to the server and `<--` come back.',
        gu: '`tools/list` ની નમૂનારૂપ request અને જવાબ. `-->` વાળી line server તરફ જાય છે અને `<--` પાછી આવે છે.',
      },
    },
    {
      type: 'code',
      code: `--> {"jsonrpc":"2.0","id":1,"method":"tools/list","params":{"_meta":{
      "io.modelcontextprotocol/protocolVersion":"2026-07-28",
      "io.modelcontextprotocol/clientCapabilities":{}}}}

<-- {"jsonrpc":"2.0","id":1,"result":{"resultType":"complete",
      "tools":[{"name":"get_stock",
                "description":"Gets the quantity of one item.",
                "inputSchema":{"type":"object",
                  "properties":{"item":{"type":"string"}},
                  "required":["item"]}}],
      "ttlMs":300000,"cacheScope":"public"}}`,
    },
    { type: 'h', text: { en: 'Example 4: Call a tool', gu: 'ઉદાહરણ 4: Tool call કરો' } },
    {
      type: 'p',
      text: {
        en: 'When a tool fails for a normal reason, the reply is still a result with `isError` set to `true`, so the model can read it and try again. `_meta` is left out here to keep it short.',
        gu: 'Tool સામાન્ય કારણથી fail થાય ત્યારે પણ જવાબ result જ હોય છે, `isError: true` સાથે, જેથી model વાંચીને ફરી પ્રયાસ કરે. ટૂંકું રાખવા અહીં `_meta` છોડ્યું છે.',
      },
    },
    {
      type: 'code',
      code: `--> {"jsonrpc":"2.0","id":2,"method":"tools/call",
     "params":{"name":"get_stock","arguments":{"item":"pen"}}}
<-- {"jsonrpc":"2.0","id":2,"result":{"resultType":"complete",
     "content":[{"type":"text","text":"pen: 120"}],"isError":false}}

--> {"jsonrpc":"2.0","id":3,"method":"tools/call",
     "params":{"name":"get_stock","arguments":{"item":"ship"}}}
<-- {"jsonrpc":"2.0","id":3,"result":{"resultType":"complete",
     "content":[{"type":"text","text":"No item called ship"}],"isError":true}}`,
    },
    { type: 'h', text: { en: 'Example 5: What a server does inside', gu: 'ઉદાહરણ 5: Server અંદર શું કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'This teaching model answers two methods in C#. It is **not** a complete MCP server: use an official SDK for real work.',
        gu: 'આ શીખવા માટેનું model C# માં બે methods નો જવાબ આપે છે. તે પૂરું MCP server **નથી**: સાચા કામ માટે official SDK વાપરો.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;

string[] incoming =
{
    """{"jsonrpc":"2.0","id":1,"method":"tools/call","params":{"name":"get_stock","arguments":{"item":"pen"}}}""",
    """{"jsonrpc":"2.0","id":2,"method":"files/burn","params":{}}""",
};

foreach (var line in incoming)
{
    using var doc = JsonDocument.Parse(line);
    var root = doc.RootElement;
    int id = root.GetProperty("id").GetInt32();
    string method = root.GetProperty("method").GetString()!;

    if (method == "tools/call")
    {
        string item = root.GetProperty("params").GetProperty("arguments").GetProperty("item").GetString()!;
        Reply(id, "\\"result\\":{\\"resultType\\":\\"complete\\",\\"content\\":[{\\"type\\":\\"text\\",\\"text\\":\\"" + item + ": 120\\"}]}");
    }
    else
    {
        Reply(id, "\\"error\\":{\\"code\\":-32601,\\"message\\":\\"Method not found\\"}");
    }
}

static void Reply(int id, string body)
{
    Console.WriteLine("{\\"jsonrpc\\":\\"2.0\\",\\"id\\":" + id + "," + body + "}");
}`,
      output: `{"jsonrpc":"2.0","id":1,"result":{"resultType":"complete","content":[{"type":"text","text":"pen: 120"}]}}
{"jsonrpc":"2.0","id":2,"error":{"code":-32601,"message":"Method not found"}}`,
    },
    {
      type: 'p',
      text: {
        en: 'A real server builds JSON with a serializer, not by joining strings, and also implements `server/discover` and `tools/list`.',
        gu: 'સાચું server strings જોડીને નહીં, serializer થી JSON બનાવે છે, અને `server/discover` તથા `tools/list` પણ આપે છે.',
      },
    },
  ],
  questions: [],
};

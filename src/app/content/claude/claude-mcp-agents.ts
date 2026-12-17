import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-mcp-agents',
  title: { en: 'MCP Servers and Agents', gu: 'MCP servers અને agents' },
  summary: { en: 'Build a small MCP server in C# and learn what an agent is.', gu: 'C# માં નાનું MCP server બનાવો અને agent શું છે તે જાણો.' },
  difficulty: 'Hard',
  minutes: 35,
  blocks: [
    { type: 'h', text: { en: 'What is MCP', gu: 'MCP શું છે' } },
    {
      type: 'p',
      text: {
        en: '**MCP** (Model Context Protocol) is an open standard for connecting AI apps to tools and data. You write an **MCP server** once, and any app that speaks MCP (for example Claude Code) can use its tools.',
        gu: '**MCP** (Model Context Protocol) AI apps ને tools અને data સાથે જોડવાનું open standard છે. **MCP server** એક વાર લખો, અને MCP સમજતી કોઈ પણ app (જેમ કે Claude Code) તેના tools વાપરી શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'MCP is like a USB port. A pen drive does not need to be made separately for every laptop. One standard plug works everywhere.',
        gu: 'MCP એ USB port જેવું છે. દરેક laptop માટે અલગ pen drive બનાવવી પડતી નથી. એક standard plug બધે ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Two ways to connect', gu: 'જોડવાની બે રીત' } },
    {
      type: 'table',
      head: [
        { en: 'Transport', gu: 'Transport' },
        { en: 'How it works', gu: 'કેવી રીતે ચાલે' },
        { en: 'Use it for', gu: 'શેના માટે' },
      ],
      rows: [
        [{ en: 'stdio', gu: 'stdio' }, { en: 'The app starts your program and talks through standard input and output.', gu: 'App તમારો program શરૂ કરે છે અને standard input-output થી વાત કરે છે.' }, { en: 'Tools on your own computer.', gu: 'તમારા પોતાના computer ના tools.' }],
        [{ en: 'Streamable HTTP', gu: 'Streamable HTTP' }, { en: 'Your server runs at a web address.', gu: 'તમારું server એક web address પર ચાલે છે.' }, { en: 'Shared tools for a team.', gu: 'Team માટે સહિયારા tools.' }],
      ],
    },
    { type: 'h', text: { en: 'What changed in version 2026-07-28', gu: 'Version 2026-07-28 માં શું બદલાયું' } },
    {
      type: 'p',
      text: {
        en: 'MCP versions are named by date. The **2026-07-28** version made MCP **stateless**: every request now carries everything the server needs, so the server does not have to remember a connection.',
        gu: 'MCP ના versions તારીખથી ઓળખાય છે. **2026-07-28** version થી MCP **stateless** બન્યું: હવે દરેક request માં server ને જોઈતી બધી માહિતી હોય છે, એટલે server ને connection યાદ રાખવું પડતું નથી.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Topic', gu: 'મુદ્દો' },
        { en: 'Before', gu: 'પહેલાં' },
        { en: 'Now', gu: 'હવે' },
      ],
      rows: [
        [{ en: 'Start of a connection', gu: 'Connection ની શરૂઆત' }, { en: 'An `initialize` handshake came first.', gu: 'પહેલાં `initialize` handshake થતો.' }, { en: 'No handshake. Each request states its version. A client may ask `server/discover` what the server supports.', gu: 'Handshake નથી. દરેક request પોતાનું version કહે છે. Client `server/discover` થી પૂછી શકે કે server શું support કરે છે.' }],
        [{ en: 'Sessions over HTTP', gu: 'HTTP પર sessions' }, { en: 'The server could give an `Mcp-Session-Id`.', gu: 'Server `Mcp-Session-Id` આપી શકતું.' }, { en: 'No sessions, so any copy of the server can answer any request.', gu: 'Sessions નથી, એટલે server ની કોઈ પણ copy કોઈ પણ request નો જવાબ આપી શકે.' }],
        [{ en: 'Roots, Sampling, Logging', gu: 'Roots, Sampling, Logging' }, { en: 'Normal features.', gu: 'સામાન્ય features.' }, { en: 'Deprecated: they still work for now, but do not build new code on them.', gu: 'Deprecated: હાલ ચાલે છે, પણ નવું code તેના પર ન બનાવો.' }],
        [{ en: 'Old HTTP+SSE transport', gu: 'જૂનું HTTP+SSE transport' }, { en: 'Replaced in 2025 by Streamable HTTP.', gu: '2025 માં તેની જગ્યાએ Streamable HTTP આવ્યું.' }, { en: 'Officially deprecated. Use Streamable HTTP.', gu: 'સત્તાવાર રીતે deprecated. Streamable HTTP વાપરો.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A program that knows only the old style and one that knows only the new style cannot talk to each other. The C# SDK package `ModelContextProtocol` **2.4.1** answers both, so the servers below work with newer and older apps.',
        gu: 'ફક્ત જૂની રીત જાણતો program અને ફક્ત નવી રીત જાણતો program એકબીજા સાથે વાત કરી શકતા નથી. C# SDK package `ModelContextProtocol` **2.4.1** બંનેને જવાબ આપે છે, એટલે નીચેના servers નવી અને જૂની બંને apps સાથે ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'What is an agent', gu: 'Agent શું છે' } },
    {
      type: 'p',
      text: {
        en: 'In a normal program **you** decide the steps. In an **agent**, Claude decides them: it picks a tool, looks at the result, picks the next one, and continues until the job is done.',
        gu: 'સામાન્ય program માં steps **તમે** નક્કી કરો છો. **Agent** માં Claude નક્કી કરે છે: તે tool પસંદ કરે, પરિણામ જુએ, આગળનું પસંદ કરે, અને કામ પૂરું થાય ત્યાં સુધી ચાલુ રાખે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Option', gu: 'વિકલ્પ' },
        { en: 'What you get', gu: 'શું મળે' },
        { en: 'Who runs it', gu: 'કોણ ચલાવે' },
      ],
      rows: [
        [{ en: 'Tool runner', gu: 'Tool runner' }, { en: 'Part of the `Anthropic` SDK (beta). Loops over tools **you** write.', gu: '`Anthropic` SDK નો ભાગ (beta). **તમે** લખેલા tools પર loop ચલાવે.' }, { en: 'You', gu: 'તમે' }],
        [{ en: 'Claude Agent SDK', gu: 'Claude Agent SDK' }, { en: 'Claude Code as a library, with built-in file and command tools. For Python and TypeScript, not C#.', gu: 'Library રૂપે Claude Code, files અને commands ના તૈયાર tools સાથે. Python અને TypeScript માટે, C# માટે નહીં.' }, { en: 'You', gu: 'તમે' }],
        [{ en: 'Managed Agents', gu: 'Managed Agents' }, { en: 'Hosted agent with a sandbox for its tools (beta). The C# SDK can call it through `client.Beta.Agents`.', gu: 'Tools માટે sandbox સાથેનો hosted agent (beta). C# SDK `client.Beta.Agents` થી તેને call કરી શકે.' }, { en: 'Anthropic', gu: 'Anthropic' }],
      ],
    },
    { type: 'h', text: { en: 'When to use them', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use **MCP** when the same tools must work in more than one AI app.', gu: 'એ જ tools એકથી વધુ AI app માં ચલાવવા હોય ત્યારે **MCP**.' },
        { en: 'Use an **agent** when the steps cannot be known in advance, the result is worth the extra cost, and mistakes can be caught and undone.', gu: 'Steps પહેલેથી ખબર ન હોય, પરિણામ વધારાના ખર્ચને લાયક હોય, અને ભૂલ પકડીને સુધારી શકાતી હોય ત્યારે **agent**.' },
        { en: 'If one call or a fixed list of steps is enough, do that. It is cheaper and easier to test.', gu: 'એક call કે નક્કી steps પૂરતાં હોય તો તે જ કરો. સસ્તું અને test કરવું સહેલું.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `Console.WriteLine` in a stdio server. Standard output carries the protocol, so extra text breaks it. Send logs to standard error.', gu: 'stdio server માં `Console.WriteLine` લખવું. Standard output પર protocol ચાલે છે, એટલે વધારાનું text તેને બગાડે. Logs standard error પર મોકલો.' },
        { en: 'Missing `Description` attributes. Claude chooses a tool by reading them.', gu: '`Description` attributes ન લખવા. Claude તે વાંચીને tool પસંદ કરે છે.' },
        { en: 'Giving an agent powerful tools with no approval step.', gu: 'Agent ને મંજૂરીના step વગર શક્તિશાળી tools આપવા.' },
        { en: 'Remembering user data in server memory between calls. There is no session now. Return an ID from one tool and accept it as a parameter in the next.', gu: 'બે calls વચ્ચે user નો data server ની memory માં યાદ રાખવો. હવે session નથી. એક tool થી ID પાછું આપો અને બીજા tool માં તેને parameter તરીકે લો.' },
        { en: 'Adding an MCP server you do not trust. It can run code or return text that tries to mislead the model.', gu: 'ભરોસો ન હોય તેવું MCP server ઉમેરવું. તે code ચલાવી શકે કે model ને ગેરમાર્ગે દોરતું text મોકલી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The smallest MCP server', gu: 'ઉદાહરણ 1: સૌથી નાનું MCP server' } },
    {
      type: 'p',
      text: {
        en: 'Create `dotnet new console -n ShopMcp`, then add the official packages `ModelContextProtocol` and `Microsoft.Extensions.Hosting`. This server offers one tool.',
        gu: '`dotnet new console -n ShopMcp` બનાવો, પછી official packages `ModelContextProtocol` અને `Microsoft.Extensions.Hosting` ઉમેરો. આ server એક tool આપે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.ComponentModel;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using ModelContextProtocol.Server;

var builder = Host.CreateApplicationBuilder(args);

// stdout is for the protocol, so all logs go to stderr
builder.Logging.AddConsole(options => options.LogToStandardErrorThreshold = LogLevel.Trace);

builder.Services
    .AddMcpServer()
    .WithStdioServerTransport()
    .WithToolsFromAssembly();

await builder.Build().RunAsync();

[McpServerToolType]
public static class GreetingTools
{
    [McpServerTool, Description("Greets a person by name.")]
    public static string Greet([Description("The person's name")] string name)
    {
        return $"Namaste, {name}!";
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: '`[McpServerToolType]` marks a class that has tools, and `[McpServerTool]` marks each tool.', gu: '`[McpServerToolType]` tools વાળા class ને, અને `[McpServerTool]` દરેક tool ને ઓળખાવે છે.' },
        { en: 'The method parameters become the tool inputs automatically.', gu: 'Method ના parameters આપોઆપ tool ના inputs બને છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 2: Tools that use your own data', gu: 'ઉદાહરણ 2: તમારા data વાળા tools' } },
    {
      type: 'p',
      text: {
        en: 'A tool class can receive services through dependency injection. Here two tools share one stock service.',
        gu: 'Tool class ને dependency injection થી services મળી શકે. અહીં બે tools એક stock service વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.ComponentModel;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using ModelContextProtocol.Server;

var builder = Host.CreateApplicationBuilder(args);
builder.Logging.AddConsole(options => options.LogToStandardErrorThreshold = LogLevel.Trace);

builder.Services.AddSingleton<StockService>();
builder.Services
    .AddMcpServer()
    .WithStdioServerTransport()
    .WithToolsFromAssembly();

await builder.Build().RunAsync();

public class StockService
{
    private readonly Dictionary<string, int> items = new(StringComparer.OrdinalIgnoreCase)
    {
        ["pen"] = 120,
        ["notebook"] = 0,
        ["bag"] = 14,
    };

    public int? Count(string item)
    {
        return items.TryGetValue(item, out int count) ? count : null;
    }

    public IEnumerable<string> OutOfStock()
    {
        return items.Where(i => i.Value == 0).Select(i => i.Key);
    }
}

[McpServerToolType]
public class StockTools(StockService stock)
{
    [McpServerTool(ReadOnly = true), Description("Gets how many pieces of an item are in stock.")]
    public string GetStock([Description("Item name, for example pen")] string item)
    {
        int? count = stock.Count(item);
        return count is null ? $"No item called {item}" : $"{item}: {count}";
    }

    [McpServerTool(ReadOnly = true), Description("Lists all items that are out of stock.")]
    public string ListOutOfStock()
    {
        return string.Join(", ", stock.OutOfStock());
    }
}`,
    },
    { type: 'h', text: { en: 'Example 3: Connect the server to Claude Code', gu: 'ઉદાહરણ 3: Server ને Claude Code સાથે જોડો' } },
    {
      type: 'p',
      text: {
        en: 'Build the project first, then tell Claude Code how to start it. We run the built `.dll` so that build messages never reach standard output. Change the path and `net10.0` to match your machine. Everything after `--` is the command that starts the server.',
        gu: 'પહેલાં project build કરો, પછી Claude Code ને કહો કે તેને કેવી રીતે શરૂ કરવું. Build ના messages standard output માં ન જાય તે માટે બનેલી `.dll` ચલાવીએ છીએ. Path અને `net10.0` તમારા machine પ્રમાણે બદલો. `--` પછીનું બધું server શરૂ કરવાનો command છે.',
      },
    },
    {
      type: 'code',
      code: `dotnet build -c Release

claude mcp add --transport stdio shop -- dotnet C:/code/ShopMcp/bin/Release/net10.0/ShopMcp.dll

claude mcp list

# then, inside a Claude Code session
/mcp
Which items are out of stock in my shop?`,
    },
    {
      type: 'p',
      text: {
        en: 'By default the server is added only for you in the current project. Add `--scope project` to save it in a `.mcp.json` file that your team shares through git. Claude Code asks for permission before using the tools, and its reply wording will vary.',
        gu: 'Default માં server ફક્ત તમારા માટે ચાલુ project માં ઉમેરાય છે. `--scope project` ઉમેરો તો તે `.mcp.json` file માં સચવાય છે, જે team git થી વહેંચે છે. Tools વાપરતાં પહેલાં Claude Code પરવાનગી માંગે છે, અને જવાબના શબ્દો અલગ અલગ હશે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: The same tools over HTTP', gu: 'ઉદાહરણ 4: એ જ tools HTTP પર' } },
    {
      type: 'p',
      text: {
        en: 'For a team, host the server in ASP.NET Core. Create `dotnet new web` and add the `ModelContextProtocol.AspNetCore` package.',
        gu: 'Team માટે server ને ASP.NET Core માં host કરો. `dotnet new web` બનાવો અને `ModelContextProtocol.AspNetCore` package ઉમેરો.',
      },
    },
    {
      type: 'code',
      code: `using System.ComponentModel;
using ModelContextProtocol.Server;

var builder = WebApplication.CreateBuilder(args);

builder.Services
    .AddMcpServer()
    .WithHttpTransport()
    .WithToolsFromAssembly();

var app = builder.Build();

app.MapMcp("/mcp");

app.Run("http://localhost:3001");

[McpServerToolType]
public static class OfficeTools
{
    [McpServerTool(ReadOnly = true), Description("Gets the office holiday on a date, if there is one.")]
    public static string GetHoliday([Description("Date as yyyy-MM-dd")] DateOnly date)
    {
        return date is { Month: 1, Day: 26 } ? "Republic Day" : "No holiday listed";
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Connect with `claude mcp add --transport http office http://localhost:3001/mcp`. The server keeps no session, which fits the new protocol. This sample has **no login**, so keep it on your own computer. A shared server needs HTTPS and authentication.',
        gu: '`claude mcp add --transport http office http://localhost:3001/mcp` થી જોડો. Server કોઈ session રાખતું નથી, જે નવા protocol સાથે બંધબેસે છે. આ નમૂનામાં **login નથી**, એટલે તેને તમારા computer પર જ રાખો. સહિયારા server માટે HTTPS અને authentication જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A small agent with the tool runner', gu: 'ઉદાહરણ 5: Tool runner થી નાનો agent' } },
    {
      type: 'p',
      text: {
        en: 'The agent gets a goal, not steps. It reads the stock and decides what to reorder. Placing an order spends money, so that tool asks a person first. `maxIterations` limits the loop.',
        gu: 'Agent ને steps નહીં, લક્ષ્ય આપીએ છીએ. તે stock વાંચીને નક્કી કરે છે કે શું ફરી મંગાવવું. Order મૂકવામાં પૈસા જાય છે, એટલે તે tool પહેલાં માણસને પૂછે છે. `maxIterations` loop ને મર્યાદામાં રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;
using Anthropic;
using Anthropic.Helpers.Beta;
using Anthropic.Models.Beta.Messages;

AnthropicClient client = new();
var stock = new Dictionary<string, int> { ["pen"] = 120, ["notebook"] = 0, ["bag"] = 14 };

var readStock = new BetaRunnableTool
{
    Name = "read_stock",
    Definition = new BetaTool
    {
        Name = "read_stock",
        Description = "Returns every item in the shop and its quantity.",
        InputSchema = new InputSchema { Properties = new Dictionary<string, JsonElement>() },
    },
    Run = (_, _) => Task.FromResult<BetaToolResultBlockParamContent>(JsonSerializer.Serialize(stock)),
};

var placeOrder = new BetaRunnableTool
{
    Name = "place_order",
    Definition = new BetaTool
    {
        Name = "place_order",
        Description = "Orders more pieces of one item from the supplier. This spends money.",
        InputSchema = new InputSchema
        {
            Properties = new Dictionary<string, JsonElement>
            {
                ["item"] = JsonSerializer.SerializeToElement(new { type = "string" }),
                ["quantity"] = JsonSerializer.SerializeToElement(new { type = "integer" }),
            },
            Required = ["item", "quantity"],
        },
    },
    Run = (toolUse, _) =>
    {
        string item = toolUse.Input["item"].GetString() ?? "";
        int quantity = toolUse.Input["quantity"].GetInt32();

        if (!stock.ContainsKey(item) || quantity is < 1 or > 500)
        {
            return Task.FromResult<BetaToolResultBlockParamContent>("Rejected: unknown item or bad quantity");
        }

        Console.Write($"Order {quantity} x {item}? (y/n) ");
        string result = Console.ReadLine() == "y" ? "Order placed" : "The manager said no";
        return Task.FromResult<BetaToolResultBlockParamContent>(result);
    },
};

var runner = client.Beta.Messages.ToolRunner(
    new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 16000,
        System = "You manage stock for a small shop. Reorder items that have fewer than 20 pieces, up to 50 pieces.",
        Messages = [new BetaUserMessageParam { Content = "Check the stock and do what is needed." }],
    },
    [readStock, placeOrder],
    maxIterations: 10);

await foreach (BetaMessage message in runner)
{
    foreach (var block in message.Content)
    {
        if (block.TryPickText(out var text))
        {
            Console.WriteLine(text.Text);
        }
    }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'These packages and the agent features change quickly. Check the MCP C# SDK and Claude docs for the current version before you build.',
        gu: 'આ packages અને agent ની સુવિધાઓ ઝડપથી બદલાય છે. બનાવતાં પહેલાં MCP C# SDK અને Claude docs માં ચાલુ version જુઓ.',
      },
    },
  ],
  questions: [],
};

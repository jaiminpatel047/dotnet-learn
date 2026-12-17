import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-api-tool-use',
  title: { en: 'Tool Use: Claude Calls Your Code', gu: 'Tool use: Claude તમારો code ચલાવડાવે' },
  summary: { en: 'Let Claude ask for your C# functions to get real data and do real work.', gu: 'સાચો data મેળવવા અને સાચું કામ કરવા Claude ને તમારા C# functions માંગવા દો.' },
  difficulty: 'Hard',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **tool** is a function you describe to Claude: a name, a description and the inputs. Claude never runs your code. It **asks** for a tool, your program runs it, and you send the result back. Then Claude writes the answer.',
        gu: '**Tool** એ Claude ને સમજાવેલું function છે: નામ, વર્ણન અને inputs. Claude તમારો code કદી જાતે ચલાવતો નથી. તે tool **માંગે** છે, તમારો program તેને ચલાવે છે અને પરિણામ પાછું મોકલો છો. પછી Claude જવાબ લખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Claude does not know your database, today\'s stock or a customer\'s order. Tools connect it to live data and to actions such as creating a ticket.',
        gu: 'Claude ને તમારું database, આજનો stock કે ગ્રાહકનો order ખબર નથી. Tools તેને તાજા data સાથે અને ticket બનાવવા જેવાં કામ સાથે જોડે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A manager on a phone call cannot open the store room. She tells her assistant, "Check how many chairs we have." The assistant checks and tells her, and she answers the customer. Claude is the manager and your code is the assistant.',
        gu: 'Phone પર વાત કરતી manager જાતે store room ખોલી શકતી નથી. તે assistant ને કહે છે, "જુઓ કેટલી ખુરશી છે." Assistant તપાસીને કહે છે અને તે ગ્રાહકને જવાબ આપે છે. Claude manager છે અને તમારો code assistant.',
      },
    },
    { type: 'h', text: { en: 'The tool loop', gu: 'Tool loop' } },
    {
      type: 'list',
      items: [
        { en: 'You send the question and the list of tools.', gu: 'તમે સવાલ અને tools ની યાદી મોકલો છો.' },
        { en: 'Claude replies with a `tool_use` block (tool name, inputs and an ID) and stop reason `tool_use`.', gu: 'Claude `tool_use` block (tool નું નામ, inputs અને ID) અને stop reason `tool_use` સાથે જવાબ આપે છે.' },
        { en: 'You run the function.', gu: 'તમે function ચલાવો છો.' },
        { en: 'You send back the history, Claude\'s reply, and a `tool_result` with the **same ID**.', gu: 'તમે history, Claude નો જવાબ અને **તે જ ID** વાળું `tool_result` પાછું મોકલો છો.' },
        { en: 'Repeat until Claude stops asking for tools.', gu: 'Claude tools માંગવાનું બંધ કરે ત્યાં સુધી ફરી કરો.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Way', gu: 'રીત' },
        { en: 'When to choose it', gu: 'ક્યારે પસંદ કરવી' },
      ],
      rows: [
        [{ en: 'Manual loop', gu: 'Manual loop' }, { en: 'You need approval, special logging or full control.', gu: 'મંજૂરી, ખાસ logging કે પૂરો control જોઈએ.' }],
        [{ en: 'Tool runner (beta)', gu: 'Tool runner (beta)' }, { en: 'The SDK runs the loop and you write only the functions.', gu: 'Loop SDK ચલાવે અને તમે ફક્ત functions લખો.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use tools when the answer needs data or an action that is outside Claude. If your code already knows the data is needed, simply put it in the prompt. That is cheaper and simpler.',
        gu: 'જવાબ માટે Claude ની બહારનો data કે કામ જોઈએ ત્યારે tools વાપરો. Data જોઈશે જ તે code ને પહેલેથી ખબર હોય તો તેને prompt માં જ મૂકી દો. તે સસ્તું અને સહેલું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A weak description. Say what the tool does, when to use it and what it returns.', gu: 'નબળું વર્ણન. Tool શું કરે, ક્યારે વાપરવું અને શું return કરે તે લખો.' },
        { en: 'Claude may ask for several tools at once. Send **all** results in **one** user message.', gu: 'Claude એક સાથે ઘણા tools માંગી શકે. **બધાં** પરિણામ **એક** user message માં મોકલો.' },
        { en: 'Crashing on a failed tool. Send back the problem with `IsError = true` so Claude can react.', gu: 'Tool નિષ્ફળ થાય ત્યારે program બંધ થવો. `IsError = true` સાથે મુશ્કેલી પાછી મોકલો, જેથી Claude સંભાળી શકે.' },
        { en: 'Trusting the inputs. Treat them like user input: validate, check permissions, never build SQL by joining strings.', gu: 'Inputs પર આંધળો ભરોસો. તેને user input ગણો: ચકાસો, permission તપાસો, strings જોડીને SQL કદી ન બનાવો.' },
        { en: 'A loop with no limit. Always set a maximum number of rounds.', gu: 'મર્યાદા વગરની loop. હંમેશા વધુમાં વધુ ચક્કર નક્કી કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: See Claude ask for a tool', gu: 'ઉદાહરણ 1: Claude ને tool માંગતો જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'We only describe the tool and print what Claude asks for. We do not run it yet.',
        gu: 'આપણે ફક્ત tool સમજાવીએ છીએ અને Claude શું માંગે છે તે print કરીએ છીએ. હજુ ચલાવતા નથી.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;
using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

var response = await client.Messages.Create(new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 16000,
    Tools =
    [
        new Tool
        {
            Name = "get_weather",
            Description = "Get the current weather for a city. Use it for any weather question.",
            InputSchema = new()
            {
                Properties = new Dictionary<string, JsonElement>
                {
                    ["city"] = JsonSerializer.SerializeToElement(new { type = "string", description = "City name" }),
                },
                Required = ["city"],
            },
        },
    ],
    Messages = [new UserMessageParam { Content = "Do I need an umbrella in Rajkot today?" }],
});

foreach (var block in response.Content)
{
    if (block.TryPickToolUse(out var use))
    {
        Console.WriteLine($"Claude wants: {use.Name}");
        Console.WriteLine($"City: {use.Input["city"].GetString()}");
    }
}

Console.WriteLine(response.StopReason?.Raw());`,
    },
    {
      type: 'p',
      text: {
        en: 'A typical run prints the tool name `get_weather`, the city `Rajkot` and `tool_use`. Claude decides for itself whether to call a tool, so check what actually came back.',
        gu: 'સામાન્ય રીતે tool નું નામ `get_weather`, શહેર `Rajkot` અને `tool_use` print થાય છે. Tool માંગવું કે નહીં તે Claude નક્કી કરે છે, એટલે ખરેખર શું આવ્યું તે તપાસો.',
      },
    },
    { type: 'h', text: { en: 'Example 2: The complete loop', gu: 'ઉદાહરણ 2: પૂરી loop' } },
    {
      type: 'p',
      text: {
        en: 'Now we run a real C# function and send its result back. The weather here is fixed sample data.',
        gu: 'હવે સાચું C# function ચલાવીને પરિણામ પાછું મોકલીએ છીએ. અહીં weather નક્કી કરેલો નમૂનાનો data છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;
using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

List<ToolUnion> tools =
[
    new Tool
    {
        Name = "get_weather",
        Description = "Get the current weather for a city.",
        InputSchema = new()
        {
            Properties = new Dictionary<string, JsonElement>
            {
                ["city"] = JsonSerializer.SerializeToElement(new { type = "string" }),
            },
            Required = ["city"],
        },
    },
];

List<MessageParam> messages = [new UserMessageParam { Content = "Do I need an umbrella in Rajkot today?" }];

for (int round = 0; round < 10; round++)
{
    var response = await client.Messages.Create(new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 16000,
        Tools = tools,
        Messages = messages,
    });

    messages.Add(new AssistantMessageParam
    {
        Content = response.Content.Select(b => new ContentBlockParam(b.Json)).ToList(),
    });

    List<ContentBlockParam> results = [];
    foreach (var block in response.Content)
    {
        if (block.TryPickText(out var text))
        {
            Console.WriteLine(text.Text);
        }
        else if (block.TryPickToolUse(out var use))
        {
            string city = use.Input["city"].GetString() ?? "";
            results.Add(new ToolResultBlockParam { ToolUseID = use.ID, Content = GetWeather(city) });
        }
    }

    if (response.StopReason != "tool_use")
    {
        break;
    }

    messages.Add(new UserMessageParam { Content = results });
}

static string GetWeather(string city)
{
    return $"{city}: 31 C, heavy rain expected after 4 pm";
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Claude\'s final text will vary. A sample reply: "Yes, take an umbrella. Heavy rain is expected in Rajkot after 4 pm."',
        gu: 'Claude નું છેલ્લું લખાણ અલગ અલગ હશે. નમૂનાનો જવાબ: "Yes, take an umbrella. Heavy rain is expected in Rajkot after 4 pm."',
      },
    },
    { type: 'h', text: { en: 'Example 3: Several tools, strict inputs and errors', gu: 'ઉદાહરણ 3: ઘણા tools, strict inputs અને errors' } },
    {
      type: 'p',
      text: {
        en: '`Strict = true` makes the inputs follow the schema exactly; it needs `additionalProperties: false`. A missing book is returned as an error result, not an exception.',
        gu: '`Strict = true` થી inputs બરાબર schema પ્રમાણે આવે છે; તે માટે `additionalProperties: false` જોઈએ. ન મળતી book exception નહીં પણ error result તરીકે પાછી જાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;
using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

var prices = new Dictionary<string, decimal> { ["Godan"] = 250m, ["Panchatantra"] = 180m };
var stock = new Dictionary<string, int> { ["Godan"] = 4, ["Panchatantra"] = 0 };

Tool BookTool(string name, string description)
{
    return new Tool
    {
        Name = name,
        Description = description,
        Strict = true,
        InputSchema = InputSchema.FromRawUnchecked(new Dictionary<string, JsonElement>
        {
            ["type"] = JsonSerializer.SerializeToElement("object"),
            ["properties"] = JsonSerializer.SerializeToElement(new { title = new { type = "string" } }),
            ["required"] = JsonSerializer.SerializeToElement(new[] { "title" }),
            ["additionalProperties"] = JsonSerializer.SerializeToElement(false),
        }),
    };
}

List<ToolUnion> tools =
[
    BookTool("get_price", "Get the price in rupees of one book by its exact title."),
    BookTool("get_stock", "Get how many copies of one book are in the shop."),
];

List<MessageParam> messages =
[
    new UserMessageParam { Content = "Price and stock of Godan and Panchatantra? Also check Hamlet." },
];

for (int round = 0; round < 10; round++)
{
    var response = await client.Messages.Create(new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 16000,
        Tools = tools,
        Messages = messages,
    });

    messages.Add(new AssistantMessageParam
    {
        Content = response.Content.Select(b => new ContentBlockParam(b.Json)).ToList(),
    });

    List<ContentBlockParam> results = [];
    foreach (var block in response.Content)
    {
        if (block.TryPickText(out var text))
        {
            Console.WriteLine(text.Text);
        }
        else if (block.TryPickToolUse(out var use))
        {
            string title = use.Input["title"].GetString() ?? "";
            bool found = prices.ContainsKey(title);
            string content = !found ? $"No book called {title}"
                : use.Name == "get_price" ? prices[title].ToString()
                : stock[title].ToString();

            results.Add(new ToolResultBlockParam { ToolUseID = use.ID, Content = content, IsError = !found });
        }
    }

    if (response.StopReason != "tool_use")
    {
        break;
    }

    messages.Add(new UserMessageParam { Content = results });
}`,
    },
    { type: 'h', text: { en: 'Example 4: Let the tool runner do the loop', gu: 'ઉદાહરણ 4: Loop tool runner ને ચલાવવા દો' } },
    {
      type: 'p',
      text: {
        en: 'The C# SDK has a **beta** helper, `BetaToolRunner`. You give each tool a `Run` function, and the SDK calls the API, runs your function and sends results. Notice the `Anthropic.Models.Beta.Messages` namespace.',
        gu: 'C# SDK માં `BetaToolRunner` નામનો **beta** helper છે. તમે દરેક tool ને `Run` function આપો છો, અને SDK API call કરે, તમારું function ચલાવે અને પરિણામ મોકલે. `Anthropic.Models.Beta.Messages` namespace પર ધ્યાન આપો.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;
using Anthropic;
using Anthropic.Helpers.Beta;
using Anthropic.Models.Beta.Messages;

AnthropicClient client = new();

var addGst = new BetaRunnableTool
{
    Name = "add_gst",
    Definition = new BetaTool
    {
        Name = "add_gst",
        Description = "Add 18 percent GST to an amount in rupees and return the total.",
        InputSchema = new InputSchema
        {
            Properties = new Dictionary<string, JsonElement>
            {
                ["amount"] = JsonSerializer.SerializeToElement(new { type = "number" }),
            },
            Required = ["amount"],
        },
    },
    Run = (toolUse, _) =>
    {
        decimal amount = toolUse.Input["amount"].GetDecimal();
        return Task.FromResult<BetaToolResultBlockParamContent>($"{amount * 1.18m:0.00}");
    },
};

var runner = client.Beta.Messages.ToolRunner(
    new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 16000,
        Messages = [new BetaUserMessageParam { Content = "What is 2500 rupees with GST?" }],
    },
    [addGst],
    maxIterations: 5);

BetaMessage final = await runner.RunUntilDoneAsync();

foreach (var block in final.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}`,
    },
    { type: 'h', text: { en: 'Example 5: Order assistant with approval', gu: 'ઉદાહરણ 5: મંજૂરી સાથે order assistant' } },
    {
      type: 'p',
      text: {
        en: 'Reading data is safe, but cancelling an order cannot be undone. A manual loop lets us ask a person first. The customer ID comes from **our code** (the login), never from Claude, so one customer cannot see another\'s order.',
        gu: 'Data વાંચવો સલામત છે, પણ order cancel કર્યા પછી પાછું ફરાતું નથી. Manual loop માં પહેલાં માણસને પૂછી શકાય. Customer ID **આપણા code** (login) માંથી આવે છે, Claude પાસેથી કદી નહીં, એટલે એક ગ્રાહક બીજાનો order જોઈ ન શકે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;
using Anthropic;
using Anthropic.Models.Messages;

var assistant = new OrderAssistant(new AnthropicClient(), customerId: 7);
await assistant.RunAsync("Please cancel my order 101.");

public record Order(int Id, int CustomerId, string Status);

public class OrderAssistant(AnthropicClient client, int customerId)
{
    private readonly List<Order> orders = [new(101, 7, "Packed"), new(102, 9, "Shipped")];

    public async Task RunAsync(string request)
    {
        List<MessageParam> messages = [new UserMessageParam { Content = request }];

        for (int round = 0; round < 10; round++)
        {
            var response = await client.Messages.Create(new MessageCreateParams
            {
                Model = "claude-opus-5-5",
                MaxTokens = 16000,
                System = "You help customers of a shop. Check an order before you cancel it.",
                Tools =
                [
                    OrderTool("get_order", "Get the status of one of the customer's orders."),
                    OrderTool("cancel_order", "Cancel one of the customer's orders. This cannot be undone."),
                ],
                Messages = messages,
            });

            messages.Add(new AssistantMessageParam
            {
                Content = response.Content.Select(b => new ContentBlockParam(b.Json)).ToList(),
            });

            List<ContentBlockParam> results = [];
            foreach (var block in response.Content)
            {
                if (block.TryPickText(out var text))
                {
                    Console.WriteLine(text.Text);
                }
            }

            if (response.StopReason != "tool_use")
            {
                return;
            }

            foreach (var block in response.Content)
            {
                if (block.TryPickToolUse(out var use))
                {
                    var (content, failed) = Execute(use);
                    results.Add(new ToolResultBlockParam { ToolUseID = use.ID, Content = content, IsError = failed });
                }
            }

            messages.Add(new UserMessageParam { Content = results });
        }

        Console.WriteLine("Too many steps. Please contact support.");
    }

    private (string Content, bool Failed) Execute(ToolUseBlock use)
    {
        if (!use.Input.TryGetValue("orderId", out var value) || !value.TryGetInt32(out int orderId))
        {
            return ("orderId must be a whole number", true);
        }

        int index = orders.FindIndex(o => o.Id == orderId && o.CustomerId == customerId);
        if (index < 0)
        {
            return ("Order not found for this customer", true);
        }

        if (use.Name == "get_order")
        {
            return (orders[index].Status, false);
        }

        if (use.Name != "cancel_order")
        {
            return ("Unknown tool", true);
        }

        Console.Write($"Cancel order {orderId}? (y/n) ");
        if (Console.ReadLine() != "y")
        {
            return ("The customer did not confirm. Do not cancel.", false);
        }

        orders[index] = orders[index] with { Status = "Cancelled" };
        return ("Order cancelled", false);
    }

    private static Tool OrderTool(string name, string description)
    {
        return new Tool
        {
            Name = name,
            Description = description,
            InputSchema = new()
            {
                Properties = new Dictionary<string, JsonElement>
                {
                    ["orderId"] = JsonSerializer.SerializeToElement(new { type = "integer" }),
                },
                Required = ["orderId"],
            },
        };
    }
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'Start with a few clear tools. Each tool definition is sent with every request, so it costs input tokens.',
        gu: 'થોડા સ્પષ્ટ tools થી શરૂ કરો. દરેક tool ની વ્યાખ્યા દરેક request સાથે જાય છે, એટલે input tokens લાગે છે.',
      },
    },
  ],
  questions: [],
};

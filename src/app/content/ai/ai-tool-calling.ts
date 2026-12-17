import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-tool-calling',
  title: { en: 'Tool Calling', gu: 'Tool Calling' },
  summary: { en: 'The model asks your program to run a function, and your program sends the result back.', gu: 'Model તમારા program ને function ચલાવવા કહે છે, અને program પરિણામ પાછું મોકલે છે.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Tool calling** (also called function calling) lets a model request a function by name with inputs, written as structured data. The model **never runs** the function. Your code does.',
        gu: '**Tool calling** (function calling પણ કહે છે) માં model structured data રૂપે function નું નામ અને inputs આપીને તેને માંગે છે. Model function **કદી ચલાવતું નથી**. તમારો code ચલાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A model does not know today\'s stock or your customer\'s order, and it cannot send an email. Tools give it live data and the ability to act, under your control.',
        gu: 'Model ને આજનો stock કે તમારા customer નો order ખબર નથી, અને તે email મોકલી શકતું નથી. Tools તેને તમારા નિયંત્રણમાં તાજો data અને કામ કરવાની શક્તિ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a restaurant the customer does not enter the kitchen. They write an order slip with the dish and quantity. The kitchen cooks and sends the plate back. The slip is the tool call, the plate is the tool result.',
        gu: 'Restaurant માં ગ્રાહક રસોડામાં જતો નથી. તે વાનગી અને સંખ્યાવાળી order slip આપે છે. રસોડું બનાવીને plate મોકલે છે. Slip એ tool call છે, plate એ tool result છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'You send the question plus a list of tools: **name**, **description** and an input **schema**.', gu: 'તમે પ્રશ્ન સાથે tools ની યાદી મોકલો છો: **name**, **description** અને input નો **schema**.' },
        { en: 'The model replies with either normal text or a tool request.', gu: 'Model સામાન્ય text કે tool ની request આપે છે.' },
        { en: 'Your code checks the inputs and runs the function.', gu: 'તમારો code inputs તપાસીને function ચલાવે છે.' },
        { en: 'You send the result back, linked by an id.', gu: 'તમે id સાથે જોડીને પરિણામ પાછું મોકલો છો.' },
        { en: 'The model writes the answer, or asks for another tool.', gu: 'Model જવાબ લખે છે, કે બીજું tool માંગે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Field names differ between providers. The idea is the same everywhere. Check the docs of the SDK you use.',
        gu: 'Fields ના નામ દરેક provider માં અલગ હોય છે. વિચાર બધે એક જ છે. તમે વાપરો તે SDK ના docs જુઓ.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'The answer needs fresh or private data.', gu: 'જવાબ માટે તાજો કે private data જોઈએ.' },
        { en: 'The model must do something: create a ticket, book a slot.', gu: 'Model એ કંઈ કરવાનું હોય: ticket બનાવવી, slot book કરવો.' },
        { en: 'Exact work such as maths or date rules belongs in code.', gu: 'Maths કે date ના નિયમો જેવું ચોક્કસ કામ code માં જ હોવું જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Vague descriptions, so the model picks the wrong tool.', gu: 'અસ્પષ્ટ description, એટલે model ખોટું tool પસંદ કરે.' },
        { en: 'Running the call without validating the inputs.', gu: 'Inputs તપાસ્યા વગર call ચલાવવો.' },
        { en: 'Crashing on an error instead of returning it to the model.', gu: 'Error model ને પાછી આપવાને બદલે program crash થવા દેવો.' },
        { en: 'Offering dozens of similar tools.', gu: 'એકબીજા જેવાં ડઝનો tools આપવાં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Describe a tool', gu: 'ઉદાહરણ 1: Tool નું વર્ણન' } },
    {
      type: 'p',
      text: {
        en: 'The description tells the model **when** to use the tool. The schema tells it what inputs are allowed.',
        gu: 'Description model ને કહે છે કે tool **ક્યારે** વાપરવું. Schema કહે છે કે કયા inputs ચાલે.',
      },
    },
    {
      type: 'code',
      code: `{
  "name": "get_order_status",
  "description": "Use when the user asks where an order is. Returns status and date.",
  "inputSchema": {
    "type": "object",
    "properties": {
      "orderId": { "type": "string", "description": "Order number such as A-12" }
    },
    "required": ["orderId"]
  }
}`,
    },
    { type: 'h', text: { en: 'Example 2: The messages that travel', gu: 'ઉદાહરણ 2: આવ-જા કરતા messages' } },
    {
      type: 'p',
      text: {
        en: 'A simplified sample conversation. The `id` connects each result to its request.',
        gu: 'એક સાદી નમૂનારૂપ વાતચીત. `id` દરેક result ને તેની request સાથે જોડે છે.',
      },
    },
    {
      type: 'code',
      code: `[
  { "role": "user", "text": "Where is order A-12?" },
  { "role": "assistant",
    "toolCall": { "id": "c1", "name": "get_order_status", "arguments": { "orderId": "A-12" } } },
  { "role": "tool", "callId": "c1", "result": "shipped on 12 December" },
  { "role": "assistant", "text": "Order A-12 was shipped on 12 December." }
]`,
    },
    { type: 'h', text: { en: 'Example 3: Run the requested tool', gu: 'ઉદાહરણ 3: માંગેલું tool ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'Your code reads the JSON and maps the name to a real function. The string below stands for what a model might send.',
        gu: 'તમારો code JSON વાંચીને નામને સાચા function સાથે જોડે છે. નીચેની string model જે મોકલે તેની જગ્યાએ છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;

var tools = new Dictionary<string, Func<JsonElement, string>>
{
    ["add"] = a => (a.GetProperty("x").GetInt32() + a.GetProperty("y").GetInt32()).ToString(),
    ["upper"] = a => a.GetProperty("text").GetString()!.ToUpperInvariant(),
};

string call = """{ "id": "c1", "name": "add", "arguments": { "x": 40, "y": 2 } }""";

using var doc = JsonDocument.Parse(call);
var root = doc.RootElement;
string name = root.GetProperty("name").GetString()!;
string result = tools[name](root.GetProperty("arguments"));

Console.WriteLine($"{root.GetProperty("id").GetString()} {name} -> {result}");`,
      output: `c1 add -> 42`,
    },
    { type: 'h', text: { en: 'Example 4: Validate the inputs', gu: 'ઉદાહરણ 4: Inputs તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'Treat model inputs like user input. They can be missing, wrong or far too large.',
        gu: 'Model ના inputs ને user input જેવા જ ગણો. તે ખૂટતા, ખોટા કે ઘણા મોટા હોઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;

string[] calls =
{
    """{ "item": "pen", "quantity": 10 }""",
    """{ "item": "pen", "quantity": 100000 }""",
    """{ "item": "pen", "quantity": "ten" }""",
    """{ "quantity": 5 }""",
};

foreach (var json in calls)
{
    using var doc = JsonDocument.Parse(json);
    Console.WriteLine(Order(doc.RootElement));
}

static string Order(JsonElement args)
{
    if (!args.TryGetProperty("item", out var item) || item.ValueKind != JsonValueKind.String)
    {
        return "error: item is required";
    }

    if (!args.TryGetProperty("quantity", out var q) || q.ValueKind != JsonValueKind.Number
        || !q.TryGetInt32(out int quantity) || quantity is < 1 or > 500)
    {
        return "error: quantity must be a whole number from 1 to 500";
    }

    return $"ordered {quantity} x {item.GetString()}";
}`,
      output: `ordered 10 x pen
error: quantity must be a whole number from 1 to 500
error: quantity must be a whole number from 1 to 500
error: item is required`,
    },
    {
      type: 'p',
      text: {
        en: 'A clear error text lets the model correct itself and try again.',
        gu: 'સ્પષ્ટ error text થી model પોતે સુધારીને ફરી પ્રયાસ કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Several calls in one reply', gu: 'ઉદાહરણ 5: એક જવાબમાં ઘણા calls' } },
    {
      type: 'p',
      text: {
        en: 'A model may ask for more than one tool at once. Return one result for **every** call, including failed ones.',
        gu: 'Model એકસાથે એકથી વધુ tools માંગી શકે. **દરેક** call નું એક result પાછું આપો, નિષ્ફળનું પણ.',
      },
    },
    {
      type: 'code',
      code: `var weather = new Dictionary<string, string> { ["Surat"] = "31 C", ["Rajkot"] = "29 C" };

var calls = new[]
{
    new ToolCall("c1", "get_weather", "Surat"),
    new ToolCall("c2", "get_weather", "Atlantis"),
    new ToolCall("c3", "delete_city", "Rajkot"),
};

foreach (var call in calls)
{
    var (text, failed) = Run(call);
    Console.WriteLine($"{call.Id} error={failed}: {text}");
}

(string, bool) Run(ToolCall call)
{
    if (call.Name != "get_weather")
    {
        return ($"unknown tool {call.Name}", true);
    }

    return weather.TryGetValue(call.City, out var temp)
        ? ($"{call.City}: {temp}", false)
        : ($"no data for {call.City}", true);
}

record ToolCall(string Id, string Name, string City);`,
      output: `c1 error=False: Surat: 31 C
c2 error=True: no data for Atlantis
c3 error=True: unknown tool delete_city`,
    },
  ],
  questions: [],
};

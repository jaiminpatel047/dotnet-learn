import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-guardrails',
  title: { en: 'Guardrails', gu: 'Guardrails' },
  summary: { en: 'Guardrails are checks in code around a model that control what goes in, what comes out and what may be done.', gu: 'Guardrails એટલે model ની આસપાસ code ની તપાસ, જે શું અંદર જાય, શું બહાર આવે અને શું કરી શકાય તે નિયંત્રિત કરે છે.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **guardrail** is a check outside the model. It can block, change or send for review an input, an output or an action.',
        gu: '**Guardrail** model ની બહારની તપાસ છે. તે input, output કે action ને રોકી, બદલી કે review માટે મોકલી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Instructions in a prompt are a request, not a guarantee. A rule such as "never refund more than 1000" must be enforced by code that the model cannot talk its way around.',
        gu: 'Prompt ની સૂચના વિનંતી છે, ખાતરી નથી. "1000 થી વધુ refund કદી નહીં" જેવો નિયમ એવા code થી લાગુ થવો જોઈએ જેને model વાતોથી ટાળી ન શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A mountain road has a railing. The driver is trained and careful, and the railing is still there for the one bad moment.',
        gu: 'પહાડી રસ્તા પર railing હોય છે. Driver તાલીમ પામેલો અને સાવધ છે, છતાં એક ખરાબ પળ માટે railing છે.',
      },
    },
    { type: 'h', text: { en: 'Three places for a guardrail', gu: 'Guardrail ની ત્રણ જગ્યા' } },
    {
      type: 'table',
      head: [
        { en: 'Place', gu: 'જગ્યા' },
        { en: 'Checks', gu: 'તપાસ' },
      ],
      rows: [
        [{ en: 'Input', gu: 'Input' }, { en: 'Size, topic, private data, rate limit.', gu: 'કદ, વિષય, private data, rate limit.' }],
        [{ en: 'Output', gu: 'Output' }, { en: 'Format, allowed values, unsafe or private content.', gu: 'Format, માન્ય values, અસુરક્ષિત કે private content.' }],
        [{ en: 'Action', gu: 'Action' }, { en: 'Permission, amount limit, approval.', gu: 'પરવાનગી, રકમની મર્યાદા, મંજૂરી.' }],
      ],
    },
    { type: 'h', text: { en: 'How checks are built', gu: 'તપાસ કેવી રીતે બને છે' } },
    {
      type: 'list',
      items: [
        { en: '**Rules in code** are fast and exact: lengths, lists, regular expressions, schemas.', gu: '**Code ના નિયમો** ઝડપી અને ચોક્કસ છે: લંબાઈ, યાદી, regular expression, schema.' },
        { en: '**Classifier models** judge fuzzy things such as abuse or off-topic text, and can be wrong.', gu: '**Classifier models** અપશબ્દ કે વિષય બહાર જેવી અસ્પષ્ટ બાબતો પારખે છે, અને ભૂલ કરી શકે.' },
        { en: '**People** decide the risky and unclear cases.', gu: 'જોખમી અને અસ્પષ્ટ cases **માણસ** નક્કી કરે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Whenever outsiders can type into your AI feature.', gu: 'બહારના લોકો તમારા AI feature માં લખી શકતા હોય.' },
        { en: 'Whenever the output is shown to customers or fed into another system.', gu: 'Output customers ને દેખાય કે બીજી system માં જાય.' },
        { en: 'Always, when the model can change data or spend money.', gu: 'Model data બદલી શકે કે પૈસા ખર્ચી શકે ત્યારે હંમેશા.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Relying on a keyword block list alone. It is easy to get around.', gu: 'ફક્ત keyword block list પર આધાર રાખવો. તેને ટાળવું સહેલું છે.' },
        { en: 'Blocking so much that honest users cannot work.', gu: 'એટલું બધું રોકવું કે પ્રામાણિક users કામ ન કરી શકે.' },
        { en: 'Failing open: if the check crashes, the request goes through.', gu: 'તપાસ crash થાય ત્યારે request પસાર થવા દેવી (fail open).' },
        { en: 'Never reviewing what was blocked.', gu: 'શું રોકાયું તે કદી ન તપાસવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Check the input first', gu: 'ઉદાહરણ 1: પહેલાં input તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'Cheap checks run before any model call, which also saves money.',
        gu: 'સસ્તી તપાસ model call પહેલાં થાય છે, જેથી પૈસા પણ બચે.',
      },
    },
    {
      type: 'code',
      code: `string[] inputs = { "Where is my order?", "", new string('a', 5000) };

foreach (var input in inputs)
{
    Console.WriteLine(CheckInput(input));
}

static string CheckInput(string text)
{
    if (string.IsNullOrWhiteSpace(text))
    {
        return "blocked: empty";
    }

    return text.Length > 2000 ? $"blocked: too long ({text.Length})" : "ok";
}`,
      output: `ok
blocked: empty
blocked: too long (5000)`,
    },
    { type: 'h', text: { en: 'Example 2: Hide card numbers', gu: 'ઉદાહરણ 2: Card number છુપાવો' } },
    {
      type: 'p',
      text: {
        en: 'Users paste private data by accident. Replace long card-like numbers before the text is sent or logged. The number here is a well known test number.',
        gu: 'Users ભૂલથી private data paste કરે છે. Text મોકલતા કે log કરતા પહેલાં card જેવા લાંબા નંબર બદલો. અહીંનો નંબર જાણીતો test number છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.RegularExpressions;

string message = "My card 4111 1111 1111 1111 was charged twice for order 4521.";

string safe = Regex.Replace(message, @"\\b(?:\\d[ -]?){13,19}\\b", "[CARD] ");

Console.WriteLine(safe.Replace("  ", " "));`,
      output: `My card [CARD] was charged twice for order 4521.`,
    },
    { type: 'h', text: { en: 'Example 3: Accept only valid output', gu: 'ઉદાહરણ 3: માન્ય output જ સ્વીકારો' } },
    {
      type: 'p',
      text: {
        en: 'Your program expects JSON with a known category. Anything else goes to a safe default.',
        gu: 'Program ને જાણીતી category વાળું JSON જોઈએ છે. બીજું કંઈ પણ safe default પર જાય છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;

string[] replies =
{
    """{"category":"billing"}""",
    """{"category":"make_me_admin"}""",
    "Sure! The category is billing.",
};

foreach (var reply in replies)
{
    Console.WriteLine(Parse(reply));
}

static string Parse(string reply)
{
    string[] allowed = { "billing", "bug", "other" };

    try
    {
        using var doc = JsonDocument.Parse(reply);
        string? value = doc.RootElement.GetProperty("category").GetString();
        return allowed.Contains(value) ? value! : "human review";
    }
    catch (Exception e) when (e is JsonException or KeyNotFoundException or InvalidOperationException)
    {
        return "human review";
    }
}`,
      output: `billing
human review
human review`,
    },
    { type: 'h', text: { en: 'Example 4: Limit actions', gu: 'ઉદાહરણ 4: Action પર મર્યાદા' } },
    {
      type: 'p',
      text: {
        en: 'The model may ask for any amount. The rule lives in code.',
        gu: 'Model ગમે તે રકમ માંગી શકે. નિયમ code માં રહે છે.',
      },
    },
    {
      type: 'code',
      code: `int[] requested = { 300, 2500, 90000, -50 };

foreach (var amount in requested)
{
    Console.WriteLine($"{amount}: {Decide(amount)}");
}

static string Decide(int amount) => amount switch
{
    <= 0 => "rejected",
    <= 1000 => "refund now",
    <= 5000 => "needs manager approval",
    _ => "rejected",
};`,
      output: `300: refund now
2500: needs manager approval
90000: rejected
-50: rejected`,
    },
    { type: 'h', text: { en: 'Example 5: Layers together', gu: 'ઉદાહરણ 5: બધા layers સાથે' } },
    {
      type: 'p',
      text: {
        en: 'A request passes each layer in order. If a check itself fails, we **fail closed**: the request is stopped.',
        gu: 'Request દરેક layer માંથી ક્રમમાં પસાર થાય છે. તપાસ પોતે fail થાય તો **fail closed**: request રોકાય છે.',
      },
    },
    {
      type: 'code',
      code: `var layers = new (string Name, Func<string, bool> Passes)[]
{
    ("size", text => text.Length <= 200),
    ("topic", text => text.Contains("order", StringComparison.OrdinalIgnoreCase)),
    ("classifier", text => text.Contains("timeout")
        ? throw new TimeoutException()
        : true),
};

foreach (var text in new[] { "Track my order", "Write a poem", "Order timeout test" })
{
    Console.WriteLine($"{text}: {Run(text)}");
}

string Run(string text)
{
    foreach (var layer in layers)
    {
        try
        {
            if (!layer.Passes(text))
            {
                return $"blocked by {layer.Name}";
            }
        }
        catch (Exception)
        {
            return $"blocked, {layer.Name} check failed";
        }
    }

    return "sent to the model";
}`,
      output: `Track my order: sent to the model
Write a poem: blocked by topic
Order timeout test: blocked, classifier check failed`,
    },
    {
      type: 'tip',
      text: {
        en: 'When you block something, tell the user politely what they can do instead.',
        gu: 'કંઈ રોકો ત્યારે user ને નમ્રતાથી કહો કે તે બદલે શું કરી શકે.',
      },
    },
  ],
  questions: [],
};

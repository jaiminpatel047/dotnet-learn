import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-agentic-workflows',
  title: { en: 'Agentic Workflows', gu: 'Agentic Workflows' },
  summary: { en: 'Join several model steps in a path that your code controls, using a few well known patterns.', gu: 'થોડા જાણીતા patterns વડે model ના ઘણા steps ને તમારા code થી નિયંત્રિત રસ્તામાં જોડો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **agentic workflow** uses a model in several steps to finish one job. Your code decides most of the path. A free **agent** decides the path itself.',
        gu: '**Agentic workflow** એક કામ પૂરું કરવા model ને ઘણા steps માં વાપરે છે. મોટા ભાગનો રસ્તો તમારો code નક્કી કરે છે. છૂટો **agent** રસ્તો પોતે નક્કી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One giant prompt that reads, decides, writes and checks often does each part poorly. Small steps are easier to test, cheaper to fix and you can see which step failed.',
        gu: 'વાંચે, નક્કી કરે, લખે અને તપાસે તેવો એક મોટો prompt ઘણી વાર દરેક ભાગ નબળો કરે છે. નાના steps test કરવા સહેલા, સુધારવા સસ્તા, અને કયો step બગડ્યો તે દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a bank, a loan file moves from desk to desk: one checks documents, one checks income, a manager approves. Each desk has one clear job.',
        gu: 'Bank માં loan file એક table થી બીજા table પર જાય છે: એક documents તપાસે, એક આવક, manager મંજૂરી આપે. દરેક table નું એક સ્પષ્ટ કામ છે.',
      },
    },
    { type: 'h', text: { en: 'Common patterns', gu: 'સામાન્ય patterns' } },
    {
      type: 'table',
      head: [
        { en: 'Pattern', gu: 'Pattern' },
        { en: 'Idea', gu: 'વિચાર' },
      ],
      rows: [
        [{ en: 'Chaining', gu: 'Chaining' }, { en: 'Output of one step is input of the next.', gu: 'એક step નું output બીજાનું input.' }],
        [{ en: 'Routing', gu: 'Routing' }, { en: 'Classify first, then send to a specialist step.', gu: 'પહેલાં પ્રકાર નક્કી કરો, પછી ખાસ step પર મોકલો.' }],
        [{ en: 'Parallel', gu: 'Parallel' }, { en: 'Run independent parts at the same time.', gu: 'સ્વતંત્ર ભાગો એકસાથે ચલાવો.' }],
        [{ en: 'Evaluator and optimizer', gu: 'Evaluator અને optimizer' }, { en: 'One step writes, another checks, repeat.', gu: 'એક step લખે, બીજો તપાસે, ફરી કરો.' }],
        [{ en: 'Orchestrator and workers', gu: 'Orchestrator અને workers' }, { en: 'A planner splits the job and workers do the pieces.', gu: 'Planner કામ વહેંચે અને workers ટુકડા કરે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'You can describe the stages of the job.', gu: 'કામના તબક્કા વર્ણવી શકાય.' },
        { en: 'You need predictable cost and behaviour.', gu: 'અનુમાન કરી શકાય તેવો ખર્ચ અને વર્તન જોઈએ.' },
        { en: 'Start with one call. Add steps only when tests show they help.', gu: 'એક call થી શરૂ કરો. Tests માં ફાયદો દેખાય તો જ steps ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Not checking the output between steps, so one bad result spreads.', gu: 'Steps વચ્ચે output ન તપાસવું, એટલે એક ખરાબ પરિણામ આગળ ફેલાય.' },
        { en: 'A review loop with no maximum number of rounds.', gu: 'Rounds ની મર્યાદા વગરની review loop.' },
        { en: 'Running dependent steps in parallel.', gu: 'એકબીજા પર આધારિત steps parallel ચલાવવા.' },
        { en: 'Using many agents where one function would do.', gu: 'એક function પૂરતું હોય ત્યાં ઘણા agents વાપરવા.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'In the examples, small C# functions stand in for model calls, so you can run them and see the control flow.',
        gu: 'ઉદાહરણોમાં model call ની જગ્યાએ નાનાં C# functions છે, જેથી ચલાવીને flow જોઈ શકો.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Chaining with a check', gu: 'ઉદાહરણ 1: તપાસ સાથે chaining' } },
    {
      type: 'p',
      text: {
        en: 'Extract, then check, then write. The check in the middle stops bad data early.',
        gu: 'કાઢો, તપાસો, પછી લખો. વચ્ચેની તપાસ ખરાબ data ને વહેલો રોકે છે.',
      },
    },
    {
      type: 'code',
      code: `foreach (var mail in new[] { "Refund order 4521 please", "Refund my order please" })
{
    string orderId = Extract(mail);

    if (orderId == "")
    {
        Console.WriteLine("Stop: ask the customer for the order number");
        continue;
    }

    Console.WriteLine(Draft(orderId));
}

static string Extract(string mail) =>
    mail.Split(' ').FirstOrDefault(word => word.All(char.IsDigit)) ?? "";

static string Draft(string orderId) => $"Draft: we are checking order {orderId}";`,
      output: `Draft: we are checking order 4521
Stop: ask the customer for the order number`,
    },
    { type: 'h', text: { en: 'Example 2: Routing', gu: 'ઉદાહરણ 2: Routing' } },
    {
      type: 'p',
      text: {
        en: 'A cheap classify step chooses the path. Unknown cases go to a person.',
        gu: 'સસ્તો classify step રસ્તો પસંદ કરે છે. ન ઓળખાય તે માણસ પાસે જાય છે.',
      },
    },
    {
      type: 'code',
      code: `string[] messages = { "I was charged twice", "The app crashes on login", "Hello there" };

foreach (var message in messages)
{
    string handler = Classify(message) switch
    {
        "billing" => "billing steps",
        "bug" => "bug report steps",
        _ => "human agent",
    };

    Console.WriteLine($"{message} -> {handler}");
}

static string Classify(string text)
{
    if (text.Contains("charged"))
    {
        return "billing";
    }

    return text.Contains("crash") ? "bug" : "other";
}`,
      output: `I was charged twice -> billing steps
The app crashes on login -> bug report steps
Hello there -> human agent`,
    },
    { type: 'h', text: { en: 'Example 3: Parallel checks', gu: 'ઉદાહરણ 3: Parallel તપાસ' } },
    {
      type: 'p',
      text: {
        en: 'Three reviews do not depend on each other, so they start together. `Task.WhenAll` keeps the results in the order you listed them.',
        gu: 'ત્રણ review એકબીજા પર આધારિત નથી, એટલે સાથે શરૂ થાય છે. `Task.WhenAll` પરિણામ તમે લખેલા ક્રમમાં રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `string code = "var sql = \\"SELECT * FROM Users WHERE Name = '\\" + name + \\"'\\";";

string[] results = await Task.WhenAll(
    Review("security", code.Contains("+ name"), 60),
    Review("speed", code.Contains("SELECT *"), 10),
    Review("style", false, 30));

foreach (var line in results)
{
    Console.WriteLine(line);
}

static async Task<string> Review(string topic, bool problem, int delayMs)
{
    await Task.Delay(delayMs);
    return $"{topic}: {(problem ? "needs work" : "ok")}";
}`,
      output: `security: needs work
speed: needs work
style: ok`,
    },
    { type: 'h', text: { en: 'Example 4: Write, check, improve', gu: 'ઉદાહરણ 4: લખો, તપાસો, સુધારો' } },
    {
      type: 'p',
      text: {
        en: 'The checker gives feedback and the writer tries again, at most 3 times.',
        gu: 'Checker feedback આપે છે અને writer ફરી પ્રયાસ કરે છે, વધુમાં વધુ 3 વાર.',
      },
    },
    {
      type: 'code',
      code: `string feedback = "";

for (int round = 1; round <= 3; round++)
{
    string draft = Write(feedback);
    feedback = Check(draft);
    Console.WriteLine($"Round {round}: {draft} | {(feedback == "" ? "accepted" : feedback)}");

    if (feedback == "")
    {
        break;
    }
}

static string Write(string feedback) => feedback switch
{
    "" => "Your parcel is late.",
    "add an apology" => "Sorry, your parcel is late.",
    _ => "Sorry, your parcel is late. It arrives Friday.",
};

static string Check(string draft)
{
    if (!draft.StartsWith("Sorry"))
    {
        return "add an apology";
    }

    return draft.Contains("arrives") ? "" : "add a delivery date";
}`,
      output: `Round 1: Your parcel is late. | add an apology
Round 2: Sorry, your parcel is late. | add a delivery date
Round 3: Sorry, your parcel is late. It arrives Friday. | accepted`,
    },
    { type: 'h', text: { en: 'Example 5: Orchestrator with approval', gu: 'ઉદાહરણ 5: મંજૂરી સાથે orchestrator' } },
    {
      type: 'p',
      text: {
        en: 'A planner returns a list of tasks, workers do them, and publishing waits for a person.',
        gu: 'Planner કામની યાદી આપે છે, workers તે કરે છે, અને publish માણસની રાહ જુએ છે.',
      },
    },
    {
      type: 'code',
      code: `var plan = new[]
{
    new Step("collect", "sales figures", false),
    new Step("write", "monthly summary", false),
    new Step("publish", "send to all staff", true),
};

bool approved = false;

foreach (var step in plan)
{
    if (step.NeedsApproval && !approved)
    {
        Console.WriteLine($"Paused before '{step.Detail}': waiting for a manager");
        break;
    }

    Console.WriteLine($"{step.Worker} worker finished: {step.Detail}");
}

record Step(string Worker, string Detail, bool NeedsApproval);`,
      output: `collect worker finished: sales figures
write worker finished: monthly summary
Paused before 'send to all staff': waiting for a manager`,
    },
    {
      type: 'tip',
      text: {
        en: 'Save the state after each step, so a paused or failed workflow can continue without repeating finished work.',
        gu: 'દરેક step પછી state સાચવો, જેથી અટકેલો કે નિષ્ફળ workflow પૂરું થયેલું કામ ફરી કર્યા વગર આગળ ચાલે.',
      },
    },
  ],
  questions: [],
};

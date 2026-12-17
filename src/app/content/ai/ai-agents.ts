import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-agents',
  title: { en: 'AI Agents', gu: 'AI Agents' },
  summary: { en: 'An agent is a model in a loop that picks its own next step, uses tools and stops when the goal is met.', gu: 'Agent એટલે loop માં ચાલતું model, જે આગળનું step પોતે પસંદ કરે, tools વાપરે અને લક્ષ્ય પૂરું થતાં અટકે.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **AI agent** is a program where a language model is given a **goal** and some **tools**, and then decides the steps itself. It acts, looks at what happened, and decides what to do next.',
        gu: '**AI agent** એવો program છે જેમાં language model ને **લક્ષ્ય** અને થોડા **tools** અપાય છે, અને steps તે પોતે નક્કી કરે છે. તે કામ કરે, શું થયું તે જુએ, અને આગળ શું કરવું તે નક્કી કરે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Some jobs cannot be written as fixed steps. To find why a build fails, you read an error, open a file, try a change and run it again. What you do second depends on what you saw first.',
        gu: 'અમુક કામ નક્કી steps રૂપે લખી શકાતાં નથી. Build કેમ fail થાય છે તે શોધવા તમે error વાંચો, file ખોલો, ફેરફાર કરો અને ફરી ચલાવો. બીજું step પહેલા step માં શું દેખાયું તેના પર આધારિત છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A recipe is a fixed program: same steps every time. A mechanic is an agent: listen to the engine, open one part, test it, and choose the next check based on the result.',
        gu: 'Recipe એ નક્કી program છે: દર વખતે એ જ steps. Mechanic એ agent છે: engine સાંભળે, એક ભાગ ખોલે, test કરે, અને પરિણામ પ્રમાણે આગળની તપાસ પસંદ કરે.',
      },
    },
    { type: 'h', text: { en: 'The parts of an agent', gu: 'Agent ના ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Job', gu: 'કામ' },
      ],
      rows: [
        [{ en: 'Model', gu: 'Model' }, { en: 'Chooses the next action.', gu: 'આગળનું action પસંદ કરે.' }],
        [{ en: 'Tools', gu: 'Tools' }, { en: 'Read data or change something.', gu: 'Data વાંચે કે કંઈ બદલે.' }],
        [{ en: 'Memory', gu: 'Memory' }, { en: 'The history of what was tried and what came back.', gu: 'શું અજમાવ્યું અને શું પાછું આવ્યું તેનો ઇતિહાસ.' }],
        [{ en: 'Loop', gu: 'Loop' }, { en: 'Your code that runs tools and calls the model again.', gu: 'તમારો code જે tools ચલાવે અને model ને ફરી call કરે.' }],
        [{ en: 'Limits', gu: 'મર્યાદા' }, { en: 'Maximum steps, budget, time and approvals.', gu: 'મહત્તમ steps, budget, સમય અને મંજૂરી.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'The steps are not known in advance.', gu: 'Steps પહેલેથી ખબર ન હોય.' },
        { en: 'Success can be checked, for example tests pass or the numbers match.', gu: 'સફળતા ચકાસી શકાય, જેમ કે tests pass થાય કે આંકડા મળે.' },
        { en: 'Mistakes are cheap to notice and undo.', gu: 'ભૂલ સહેલાઈથી પકડાય અને પાછી ફેરવી શકાય.' },
        { en: 'If a single call or a fixed workflow works, use that instead. It is faster, cheaper and easier to test.', gu: 'એક call કે નક્કી workflow ચાલે તો તે જ વાપરો. તે ઝડપી, સસ્તું અને test કરવું સહેલું છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'No step limit, so the agent loops and the bill grows.', gu: 'Step ની મર્યાદા ન રાખવી, એટલે agent loop માં ફર્યા કરે અને bill વધે.' },
        { en: 'Trusting "I have finished" without checking the real result.', gu: 'ખરું પરિણામ તપાસ્યા વગર "કામ થઈ ગયું" માની લેવું.' },
        { en: 'Giving write or delete access when read access is enough.', gu: 'ફક્ત read access પૂરતો હોય ત્યાં write કે delete access આપવો.' },
        { en: 'Not logging the steps, so nobody can explain what happened.', gu: 'Steps નો log ન રાખવો, એટલે શું થયું તે કોઈ સમજાવી ન શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The agent loop', gu: 'ઉદાહરણ 1: Agent loop' } },
    {
      type: 'p',
      text: {
        en: 'Every agent, however fancy, is this circle.',
        gu: 'કોઈ પણ agent, ગમે તેટલો મોટો હોય, આ ચક્કર જ છે.',
      },
    },
    {
      type: 'code',
      code: `          goal
            |
            v
   +--> model decides ------> "done" ---> answer
   |        |
   |        v  "use a tool"
   |    your code runs the tool
   |        |
   |        v
   +--- result added to the history`,
    },
    { type: 'h', text: { en: 'Example 2: A tiny agent in C#', gu: 'ઉદાહરણ 2: C# માં નાનો agent' } },
    {
      type: 'p',
      text: {
        en: 'To see the loop without calling any AI service, the function `Decide` plays the role of the model. A real agent replaces only that function.',
        gu: 'કોઈ AI service call કર્યા વગર loop જોવા, `Decide` function model નું કામ કરે છે. સાચા agent માં ફક્ત તે function બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `var stock = new Dictionary<string, int> { ["pen"] = 4 };
var history = new List<string>();

while (true)
{
    string action = Decide(history);
    Console.WriteLine($"model: {action}");

    if (action == "done")
    {
        break;
    }

    if (action == "read_stock")
    {
        history.Add($"stock={stock["pen"]}");
    }
    else if (action == "order_50")
    {
        stock["pen"] += 50;
        history.Add("ordered");
    }

    Console.WriteLine($"tool:  {history[^1]}");
}

static string Decide(List<string> history)
{
    if (history.Count == 0)
    {
        return "read_stock";
    }

    return history[^1] == "stock=4" ? "order_50" : "done";
}`,
      output: `model: read_stock
tool:  stock=4
model: order_50
tool:  ordered
model: done`,
    },
    { type: 'h', text: { en: 'Example 3: Stop a stuck agent', gu: 'ઉદાહરણ 3: અટવાયેલા agent ને રોકો' } },
    {
      type: 'p',
      text: {
        en: 'This fake model keeps repeating the same failing search. Two guards stop it: a maximum number of steps and a repeat check.',
        gu: 'આ બનાવટી model એ જ નિષ્ફળ search વારંવાર કરે છે. બે રક્ષણ તેને રોકે છે: steps ની મહત્તમ સંખ્યા અને repeat ની તપાસ.',
      },
    },
    {
      type: 'code',
      code: `const int MaxSteps = 10;
var seen = new Dictionary<string, int>();

for (int step = 1; step <= MaxSteps; step++)
{
    string action = "search: invoice 77";
    seen[action] = seen.GetValueOrDefault(action) + 1;

    if (seen[action] == 3)
    {
        Console.WriteLine($"Stopped at step {step}: same action 3 times");
        Console.WriteLine("Handing over to a person");
        break;
    }

    Console.WriteLine($"Step {step}: {action} -> not found");
}`,
      output: `Step 1: search: invoice 77 -> not found
Step 2: search: invoice 77 -> not found
Stopped at step 3: same action 3 times
Handing over to a person`,
    },
    { type: 'h', text: { en: 'Example 4: Ask before risky actions', gu: 'ઉદાહરણ 4: જોખમી action પહેલાં પૂછો' } },
    {
      type: 'p',
      text: {
        en: 'Your code, not the model, decides which actions need a person. Anything not listed is blocked.',
        gu: 'કયા action માટે માણસ જોઈએ તે model નહીં, તમારો code નક્કી કરે છે. યાદીમાં ન હોય તે બંધ.',
      },
    },
    {
      type: 'code',
      code: `var policy = new Dictionary<string, string>
{
    ["read_order"] = "auto",
    ["send_email"] = "ask",
    ["issue_refund"] = "ask",
};

string[] requested = { "read_order", "issue_refund", "drop_table" };

foreach (var tool in requested)
{
    string rule = policy.GetValueOrDefault(tool, "block");
    string outcome = rule switch
    {
        "auto" => "run now",
        "ask" => "wait for approval",
        _ => "refused",
    };

    Console.WriteLine($"{tool}: {outcome}");
}`,
      output: `read_order: run now
issue_refund: wait for approval
drop_table: refused`,
    },
    { type: 'h', text: { en: 'Example 5: A support agent run', gu: 'ઉદાહરણ 5: Support agent નું એક run' } },
    {
      type: 'p',
      text: {
        en: 'This is a sample log of a realistic run, not real output. Read how each step depends on the result before it.',
        gu: 'આ એક વાસ્તવિક run નો નમૂનારૂપ log છે, સાચું output નથી. દરેક step પાછલા પરિણામ પર કેવી રીતે આધાર રાખે છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `goal     Customer C-102 asks: "Where is my order?"

step 1   find_orders(customer = C-102)
         -> 2 orders: A-9 delivered, A-12 shipped
step 2   track_parcel(order = A-12)
         -> stuck at warehouse for 4 days
step 3   check_policy(topic = "late parcel")
         -> offer free express re-send, needs approval
step 4   request_approval(action = "re-send A-12")
         -> approved by a support lead
step 5   create_shipment(order = A-12, speed = express)
         -> shipment S-55 created
done     Reply to the customer with the new tracking number

limits   5 of 15 steps used, 1 human approval`,
    },
    {
      type: 'tip',
      text: {
        en: 'Start with few tools and read the step logs. Add more freedom only after the agent behaves well.',
        gu: 'થોડા tools થી શરૂ કરો અને step ના logs વાંચો. Agent બરાબર વર્તે પછી જ વધુ છૂટ આપો.',
      },
    },
  ],
  questions: [],
};

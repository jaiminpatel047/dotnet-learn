import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-fine-tuning',
  title: { en: 'Fine-tuning', gu: 'Fine-tuning' },
  summary: { en: 'Continue training an existing model on your own examples, and know when not to.', gu: 'હાલના model ને તમારા examples પર આગળ train કરો, અને ક્યારે ન કરવું તે જાણો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: '**Fine-tuning** takes a model that is already trained and trains it a little more on your examples. Its weights change, so it learns a style, a format or a narrow task.', gu: '**Fine-tuning** પહેલેથી trained model ને તમારા examples પર થોડું વધુ train કરે છે. તેના weights બદલાય છે, એટલે તે કોઈ style, format કે ચોક્કસ કામ શીખે છે.' } },
    { type: 'h', text: { en: 'Why and when', gu: 'કેમ અને ક્યારે' } },
    { type: 'p', text: { en: 'It helps when a good prompt still does not give steady results, or when you repeat a narrow task so often that a smaller tuned model would be cheaper. It is a poor way to add facts that change often.', gu: 'સારો prompt પણ સ્થિર પરિણામ ન આપે, કે કોઈ ચોક્કસ કામ એટલી વાર કરવું હોય કે નાનું tuned model સસ્તું પડે, ત્યારે તે મદદ કરે છે. વારંવાર બદલાતી હકીકતો ઉમેરવા માટે તે નબળી રીત છે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'A trained cook joins your restaurant. Telling the cook today’s order is a prompt. Handing over the recipe file is RAG. Practising your house style for weeks is fine-tuning.', gu: 'એક શીખેલો રસોઇયો તમારી restaurant માં જોડાય છે. તેને આજનો order કહેવો એ prompt છે. Recipe file આપવી એ RAG છે. તમારી ખાસ style અઠવાડિયાઓ સુધી practice કરાવવી એ fine-tuning છે.' } },
    { type: 'h', text: { en: 'Choose the right tool', gu: 'સાચું સાધન પસંદ કરો' } },
    {
      type: 'table',
      head: [{ en: 'Need', gu: 'જરૂર' }, { en: 'Try first', gu: 'પહેલાં અજમાવો' }],
      rows: [
        [{ en: 'Clearer behaviour', gu: 'સ્પષ્ટ વર્તન' }, { en: 'Better prompt and examples', gu: 'સારો prompt અને examples' }],
        [{ en: 'Private or fresh facts', gu: 'ખાનગી કે તાજી હકીકતો' }, { en: 'RAG or a tool', gu: 'RAG કે tool' }],
        [{ en: 'Steady format or tone at large volume', gu: 'મોટા પ્રમાણમાં એકસરખો format કે tone' }, { en: 'Structured output, then fine-tuning', gu: 'Structured output, પછી fine-tuning' }],
      ],
    },
    { type: 'h', text: { en: 'How it works, and common mistakes', gu: 'તે કેવી રીતે ચાલે, અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Prepare examples, split them into training and validation, train, evaluate, and compare with the original model.', gu: 'Examples તૈયાર કરો, training અને validation માં વહેંચો, train કરો, evaluate કરો, અને મૂળ model સાથે સરખાવો.' },
        { en: '**LoRA** is a popular method that trains a small set of extra weights and keeps the original ones frozen.', gu: '**LoRA** જાણીતી રીત છે, જે વધારાના નાના weights train કરે છે અને મૂળ weights સ્થિર રાખે છે.' },
        { en: 'Mistake: no test set and no baseline, so nobody can tell whether it improved.', gu: 'ભૂલ: test set કે baseline ન હોવું, એટલે સુધર્યું કે નહીં તે કોઈ કહી ન શકે.' },
        { en: 'Mistake: training on private data. A model can repeat what it saw.', gu: 'ભૂલ: ખાનગી data પર train કરવું. Model જોયેલું ફરી બોલી શકે.' },
        { en: 'Not every provider or model offers fine-tuning. Check the current documentation.', gu: 'દરેક provider કે model fine-tuning આપતા નથી. હાલના documentation જુઓ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A decision helper', gu: 'ઉદાહરણ 1: નિર્ણય મદદગાર' } },
    { type: 'p', text: { en: 'The questions to ask, written as code. It is a guide for thinking, not a strict law.', gu: 'પૂછવાના પ્રશ્નો code રૂપે. તે વિચારવા માટે માર્ગદર્શન છે, કડક નિયમ નહીં.' } },
    {
      type: 'code',
      code: `string Advise(bool needsFreshFacts, bool promptTried, bool hasExamples)
{
    if (needsFreshFacts) return "Use RAG or a tool";
    if (!promptTried) return "Improve the prompt first";
    if (!hasExamples) return "Collect good examples first";
    return "Fine-tuning is worth testing";
}

Console.WriteLine(Advise(true, false, false));
Console.WriteLine(Advise(false, false, true));
Console.WriteLine(Advise(false, true, false));
Console.WriteLine(Advise(false, true, true));`,
      output: `Use RAG or a tool
Improve the prompt first
Collect good examples first
Fine-tuning is worth testing`,
    },
    { type: 'h', text: { en: 'Example 2: Create a training file', gu: 'ઉદાહરણ 2: Training file બનાવો' } },
    { type: 'p', text: { en: 'Training data is often **JSONL**: one JSON object per line. The field names here are a sample; each provider defines its own.', gu: 'Training data ઘણી વાર **JSONL** હોય છે: દરેક line પર એક JSON object. અહીં field ના નામ sample છે; દરેક provider પોતાના નક્કી કરે છે.' } },
    {
      type: 'code',
      code: `using System.Text.Json.Nodes;

var examples = new (string Input, string Output)[]
{
    ("Money cut twice", "billing"),
    ("App crashes on start", "bug"),
};

foreach (var (input, output) in examples)
{
    var line = new JsonObject
    {
        ["messages"] = new JsonArray(
            new JsonObject { ["role"] = "user", ["content"] = input },
            new JsonObject { ["role"] = "assistant", ["content"] = output }),
    };
    Console.WriteLine(line.ToJsonString());
}`,
      output: `{"messages":[{"role":"user","content":"Money cut twice"},{"role":"assistant","content":"billing"}]}
{"messages":[{"role":"user","content":"App crashes on start"},{"role":"assistant","content":"bug"}]}`,
    },
    { type: 'h', text: { en: 'Example 3: Clean the data', gu: 'ઉદાહરણ 3: Data સાફ કરો' } },
    { type: 'p', text: { en: 'Remove empty rows, repeats and email addresses before training. Real projects need a much stronger check for personal data.', gu: 'Training પહેલાં ખાલી rows, પુનરાવર્તન અને email addresses કાઢો. સાચા projects માં personal data ની ઘણી મજબૂત ચકાસણી જોઈએ.' } },
    {
      type: 'code',
      code: `using System.Text.RegularExpressions;

string[] raw =
{
    "Where is my order?", "where is my order? ", "",
    "Mail me at asha@example.com", "Cancel my plan",
};

var seen = new HashSet<string>();
var clean = new List<string>();

foreach (var row in raw)
{
    var text = Regex.Replace(row.Trim(), "[^ ]+@[^ ]+", "[email]");
    if (text.Length == 0 || !seen.Add(text.ToLower())) continue;
    clean.Add(text);
}

Console.WriteLine($"{raw.Length} rows -> {clean.Count} rows");
clean.ForEach(Console.WriteLine);`,
      output: `5 rows -> 3 rows
Where is my order?
Mail me at [email]
Cancel my plan`,
    },
    { type: 'h', text: { en: 'Example 4: Train and validation split', gu: 'ઉદાહરણ 4: Train અને validation split' } },
    { type: 'p', text: { en: 'Keep some examples away from training to check the result. A fixed order rule makes the split repeatable.', gu: 'પરિણામ તપાસવા થોડા examples training થી દૂર રાખો. નક્કી rule થી split ફરી એ જ મળે છે.' } },
    {
      type: 'code',
      code: `var examples = Enumerable.Range(1, 10).Select(i => $"example-{i}").ToList();

var validation = examples.Where((_, i) => i % 5 == 4).ToList();
var training = examples.Except(validation).ToList();

Console.WriteLine($"train: {training.Count}");
Console.WriteLine($"validation: {string.Join(", ", validation)}");
Console.WriteLine($"overlap: {training.Intersect(validation).Count()}");`,
      output: `train: 8
validation: example-5, example-10
overlap: 0`,
    },
    { type: 'h', text: { en: 'Example 5: A toy fine-tune', gu: 'ઉદાહરણ 5: રમકડા જેવું fine-tune' } },
    { type: 'p', text: { en: 'A one-weight model first learns `y = 2x` (pre-training). Then we continue on new data where `y = 3x`. Watch what happens to the old skill.', gu: 'એક weight વાળું model પહેલાં `y = 2x` શીખે છે (pre-training). પછી આપણે `y = 3x` વાળા નવા data પર આગળ train કરીએ છીએ. જૂની આવડતનું શું થાય છે તે જુઓ.' } },
    {
      type: 'code',
      code: `double Train(double w, double[] xs, double slope, int steps)
{
    for (int step = 0; step < steps; step++)
        foreach (double x in xs)
            w -= 0.01 * 2 * (w * x - slope * x) * x;
    return w;
}

double[] data = { 1, 2, 3 };

double baseModel = Train(0, data, 2, 200);
double fewSteps = Train(baseModel, data, 3, 2);
double manySteps = Train(baseModel, data, 3, 200);

Console.WriteLine($"base:       w = {baseModel:F2}, old task error at x=10: {Math.Abs(baseModel * 10 - 20):F1}");
Console.WriteLine($"few steps:  w = {fewSteps:F2}, old task error at x=10: {Math.Abs(fewSteps * 10 - 20):F1}");
Console.WriteLine($"many steps: w = {manySteps:F2}, old task error at x=10: {Math.Abs(manySteps * 10 - 20):F1}");`,
      output: `base:       w = 2.00, old task error at x=10: 0.0
few steps:  w = 2.45, old task error at x=10: 4.5
many steps: w = 3.00, old task error at x=10: 10.0`,
    },
    { type: 'p', text: { en: 'The more the model adapts to the new data, the worse it gets at the old task. This is **catastrophic forgetting** in miniature, and the reason to test old skills after fine-tuning.', gu: 'Model નવા data ને જેટલું વધુ અનુકૂળ થાય છે, તેટલું જૂના કામમાં ખરાબ થાય છે. આ **catastrophic forgetting** નું નાનું રૂપ છે, અને fine-tuning પછી જૂની આવડત test કરવાનું કારણ.' } },
    { type: 'tip', text: { en: 'A few hundred clean, consistent examples teach more than thousands of messy ones. Read your training data yourself.', gu: 'થોડા સો સાફ અને એકસરખા examples હજારો અવ્યવસ્થિત examples કરતાં વધુ શીખવે છે. તમારો training data જાતે વાંચો.' } },
  ],
  questions: [],
};

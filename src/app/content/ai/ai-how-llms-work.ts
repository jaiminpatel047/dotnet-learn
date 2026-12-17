import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-how-llms-work',
  title: { en: 'How LLMs Work', gu: 'LLM કેવી રીતે કામ કરે છે' },
  summary: { en: 'A large language model predicts the next token, again and again, to build an answer.', gu: 'Large language model વારંવાર આગળનો token ધારીને જવાબ બનાવે છે.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'A **large language model (LLM)** is a very big neural network trained on huge amounts of text. Given some tokens, it gives a **probability** for every possible next token.', gu: '**Large language model (LLM)** એ બહુ મોટું neural network છે, જે વિશાળ માત્રામાં text પર train થયું છે. થોડા tokens આપો એટલે તે દરેક સંભવિત આગળના token ની **probability** આપે છે.' } },
    { type: 'h', text: { en: 'Why it matters', gu: 'તે કેમ મહત્વનું છે' } },
    { type: 'p', text: { en: 'If you know this, the behaviour makes sense: why the same question can get different answers, why a confident answer can be wrong, and why giving the right information in the input helps so much.', gu: 'આ સમજો તો વર્તન સમજાય છે: એક જ પ્રશ્નના અલગ જવાબ કેમ મળે, આત્મવિશ્વાસ વાળો જવાબ ખોટો કેમ હોઈ શકે, અને input માં સાચી માહિતી આપવાથી આટલી મદદ કેમ થાય.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'Your phone keyboard suggests the next word. An LLM does the same kind of job, but it has read far more, looks at a much longer text before guessing, and so can write whole programs one piece at a time.', gu: 'તમારા phone નું keyboard આગળનો શબ્દ સૂચવે છે. LLM આ જ પ્રકારનું કામ કરે છે, પણ તેણે ઘણું વધારે વાંચ્યું છે, અનુમાન પહેલાં ઘણું લાંબું text જુએ છે, અને તેથી ટુકડે ટુકડે આખા programs લખી શકે છે.' } },
    { type: 'h', text: { en: 'How it is made and used', gu: 'તે કેવી રીતે બને અને વપરાય છે' } },
    {
      type: 'table',
      head: [{ en: 'Stage', gu: 'તબક્કો' }, { en: 'What happens', gu: 'શું થાય છે' }],
      rows: [
        [{ en: 'Pre-training', gu: 'Pre-training' }, { en: 'Learn to predict the next token on very large text collections.', gu: 'બહુ મોટા text સંગ્રહ પર આગળનો token ધારવાનું શીખે.' }],
        [{ en: 'Instruction tuning and feedback', gu: 'Instruction tuning અને feedback' }, { en: 'Learn to follow requests helpfully and safely.', gu: 'વિનંતીઓ મદદરૂપ અને સલામત રીતે પાળતાં શીખે.' }],
        [{ en: 'Inference', gu: 'Inference' }, { en: 'Predict one token, add it to the text, repeat until a stop.', gu: 'એક token ધારે, text માં ઉમેરે, stop સુધી repeat કરે.' }],
      ],
    },
    { type: 'p', text: { en: 'The model does not learn from your chat while answering. Its knowledge stops at its **training cutoff**, unless you put newer information in the input or give it a search tool.', gu: 'જવાબ આપતી વખતે model તમારી chat માંથી શીખતું નથી. તમે input માં નવી માહિતી ન મૂકો કે search tool ન આપો ત્યાં સુધી તેનું જ્ઞાન **training cutoff** પર અટકે છે.' } },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Good for writing, summarising, translating, classifying, explaining and coding help.', gu: 'લખવા, સારાંશ, અનુવાદ, વર્ગીકરણ, સમજૂતી અને coding મદદ માટે સારું.' },
        { en: 'Do exact arithmetic, database reads and permission checks in normal code.', gu: 'ચોક્કસ ગણિત, database વાંચન અને permission ચકાસણી સામાન્ય code માં કરો.' },
        { en: '**Hallucination**: a fluent but false answer. Check facts that matter.', gu: '**Hallucination**: સરળ ભાષાનો પણ ખોટો જવાબ. મહત્વની હકીકતો ચકાસો.' },
        { en: 'Thinking the model looks things up in a database of facts. It predicts from learned weights.', gu: 'Model હકીકતોના database માંથી શોધે છે એમ માનવું. તે શીખેલા weights પરથી અનુમાન કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Count what comes next', gu: 'ઉદાહરણ 1: પછી શું આવે છે તે ગણો' } },
    { type: 'p', text: { en: 'The smallest language model is a **bigram** model: for each word, count which words followed it.', gu: 'સૌથી નાનું language model **bigram** model છે: દરેક શબ્દ પછી કયા શબ્દો આવ્યા તે ગણો.' } },
    {
      type: 'code',
      code: `var words = "i like tea . i like coffee . i like tea . you like milk .".Split(' ');
var next = new Dictionary<string, Dictionary<string, int>>();

for (int i = 0; i < words.Length - 1; i++)
{
    if (!next.ContainsKey(words[i])) next[words[i]] = new();
    next[words[i]][words[i + 1]] = next[words[i]].GetValueOrDefault(words[i + 1]) + 1;
}

foreach (var (word, count) in next["like"])
{
    Console.WriteLine($"like -> {word}: {count}");
}`,
      output: `like -> tea: 2
like -> coffee: 1
like -> milk: 1`,
    },
    { type: 'h', text: { en: 'Example 2: Counts become probabilities', gu: 'ઉદાહરણ 2: ગણતરી માંથી probability' } },
    { type: 'p', text: { en: 'Divide each count by the total. A real LLM calculates such probabilities with its network instead of a table.', gu: 'દરેક ગણતરીને કુલ વડે ભાગો. સાચું LLM આવી probability table ને બદલે network થી ગણે છે.' } },
    {
      type: 'code',
      code: `var afterLike = new Dictionary<string, int> { ["tea"] = 2, ["coffee"] = 1, ["milk"] = 1 };
double total = afterLike.Values.Sum();

foreach (var (word, count) in afterLike.OrderByDescending(p => p.Value))
{
    double p = count / total;
    Console.WriteLine($"{word,-7}{p,5:P0} {new string('#', (int)(p * 20))}");
}`,
      output: `tea      50% ##########
coffee   25% #####
milk     25% #####`,
    },
    { type: 'h', text: { en: 'Example 3: Generate one word at a time', gu: 'ઉદાહરણ 3: એક એક શબ્દ બનાવો' } },
    { type: 'p', text: { en: 'This loop is the heart of text generation: predict, append, repeat. Here we always pick the most likely word, called **greedy** decoding.', gu: 'આ loop text generation નો મુખ્ય ભાગ છે: ધારો, જોડો, repeat કરો. અહીં આપણે હંમેશા સૌથી સંભવિત શબ્દ લઈએ છીએ, જેને **greedy** decoding કહે છે.' } },
    {
      type: 'code',
      code: `var model = new Dictionary<string, (string Word, double P)[]>
{
    ["the"] = new[] { ("cat", 0.6), ("dog", 0.4) },
    ["cat"] = new[] { ("sat", 0.7), ("ran", 0.3) },
    ["sat"] = new[] { ("down", 0.9), ("up", 0.1) },
    ["down"] = new[] { (".", 1.0) },
};

var text = new List<string> { "the" };
while (model.TryGetValue(text[^1], out var options))
{
    var best = options.MaxBy(o => o.P);
    text.Add(best.Word);
    Console.WriteLine(string.Join(" ", text));
}`,
      output: `the cat
the cat sat
the cat sat down
the cat sat down .`,
    },
    { type: 'h', text: { en: 'Example 4: Temperature and sampling', gu: 'ઉદાહરણ 4: Temperature અને sampling' } },
    { type: 'p', text: { en: 'Instead of always taking the top word, we can pick by chance. **Temperature** changes the shape: low values favour the top word, high values give others a better chance. Some providers do not let you set it for some models.', gu: 'હંમેશા ટોચનો શબ્દ લેવાને બદલે આપણે chance થી પસંદ કરી શકીએ. **Temperature** આકાર બદલે છે: ઓછી value ટોચના શબ્દને વધુ પસંદ કરે છે, વધુ value બીજાને સારી તક આપે છે. કેટલાક providers અમુક models માટે તે set કરવા દેતા નથી.' } },
    {
      type: 'code',
      code: `string[] words = { "tea", "coffee", "milk" };
double[] scores = { 2.0, 1.0, 0.0 };

foreach (double temperature in new[] { 0.2, 1.0, 2.0 })
{
    var exp = scores.Select(s => Math.Exp(s / temperature)).ToArray();
    var p = exp.Select(e => e / exp.Sum()).ToArray();

    var random = new Random(1);
    var counts = new int[words.Length];
    for (int n = 0; n < 1000; n++)
    {
        double roll = random.NextDouble();
        int i = 0;
        while (i < p.Length - 1 && roll > p[i]) roll -= p[i++];
        counts[i]++;
    }

    Console.WriteLine($"T={temperature:F1}: tea {counts[0]}, coffee {counts[1]}, milk {counts[2]}");
}`,
      output: `T=0.2: tea 990, coffee 9, milk 1
T=1.0: tea 652, coffee 255, milk 93
T=2.0: tea 496, coffee 320, milk 184`,
    },
    { type: 'h', text: { en: 'Example 5: More context gives a better guess', gu: 'ઉદાહરણ 5: વધુ context થી સારું અનુમાન' } },
    { type: 'p', text: { en: 'We predict the word after "bank" using one previous word, then two. Real LLMs can look at many thousands of tokens.', gu: 'આપણે "bank" પછીનો શબ્દ પહેલાં એક, પછી બે આગલા શબ્દો પરથી ધારીએ છીએ. સાચા LLM હજારો tokens જોઈ શકે છે.' } },
    {
      type: 'code',
      code: `var words = "river bank water . money bank loan . money bank loan . river bank water .".Split(' ');

void Predict(string context)
{
    var parts = context.Split(' ');
    var found = Enumerable.Range(0, words.Length - parts.Length)
        .Where(i => words.Skip(i).Take(parts.Length).SequenceEqual(parts))
        .Select(i => words[i + parts.Length])
        .GroupBy(w => w)
        .Select(g => $"{g.Key} x{g.Count()}");

    Console.WriteLine($"after '{context}': {string.Join(", ", found)}");
}

Predict("bank");
Predict("river bank");
Predict("money bank");`,
      output: `after 'bank': water x2, loan x2
after 'river bank': water x2
after 'money bank': loan x2`,
    },
    { type: 'tip', text: { en: 'Think of an LLM as a skilled text predictor, not a database and not a person. Give it the facts it needs and check what it returns.', gu: 'LLM ને કુશળ text અનુમાનક સમજો, database કે વ્યક્તિ નહીં. તેને જરૂરી હકીકતો આપો અને તે જે આપે તે ચકાસો.' } },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-transformers',
  title: { en: 'Transformers and Attention', gu: 'Transformers અને Attention' },
  summary: { en: 'Attention lets every word look at other words and decide which ones matter for its meaning.', gu: 'Attention દરેક શબ્દને બીજા શબ્દો જોવા દે છે અને અર્થ માટે કયા મહત્વના છે તે નક્કી કરવા દે છે.' },
  difficulty: 'Hard',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'A **transformer** is a neural network design used by almost all modern language models. Its key part is **attention**: for each word, the model decides how much to look at every other word.', gu: '**Transformer** એ neural network ની design છે, જે લગભગ બધા આધુનિક language models વાપરે છે. તેનો મુખ્ય ભાગ **attention** છે: દરેક શબ્દ માટે model નક્કી કરે છે કે બીજા દરેક શબ્દ પર કેટલું ધ્યાન આપવું.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'In "The trophy did not fit in the bag because **it** was too big", the word "it" needs "trophy". Older designs read word by word and often forgot far-away words. Attention connects any two words directly, and the work for all words can run in parallel on a GPU.', gu: '"The trophy did not fit in the bag because **it** was too big" વાક્યમાં "it" ને "trophy" ની જરૂર છે. જૂની designs એક પછી એક શબ્દ વાંચતી અને દૂરના શબ્દો ઘણી વાર ભૂલી જતી. Attention કોઈ પણ બે શબ્દોને સીધા જોડે છે, અને બધા શબ્દોનું કામ GPU પર સાથે ચાલી શકે છે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'In a library you have a question (**query**). Every book has a label on its spine (**key**) and content inside (**value**). You compare your question with every label, then read mostly from the books that match best.', gu: 'Library માં તમારી પાસે એક પ્રશ્ન છે (**query**). દરેક પુસ્તકની પીઠ પર label છે (**key**) અને અંદર લખાણ છે (**value**). તમે પ્રશ્નને દરેક label સાથે સરખાવો છો, પછી સૌથી વધુ મળતા પુસ્તકોમાંથી મુખ્યત્વે વાંચો છો.' } },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Each token becomes a vector, and **position** information is added.', gu: 'દરેક token vector બને છે, અને તેમાં **position** ની માહિતી ઉમેરાય છે.' },
        { en: 'From each vector the model makes a query, a key and a value using learned weights.', gu: 'દરેક vector માંથી model શીખેલા weights વડે query, key અને value બનાવે છે.' },
        { en: 'Score = query · key. **Softmax** turns scores into weights that add up to 1.', gu: 'Score = query · key. **Softmax** scores ને એવા weights માં ફેરવે છે જેનો સરવાળો 1 થાય.' },
        { en: 'The new vector is the weighted mix of the values. Several such **heads** run side by side.', gu: 'નવો vector એ values નું weighted મિશ્રણ છે. આવા ઘણા **heads** સાથે સાથે ચાલે છે.' },
        { en: 'A small feed-forward network follows. This whole block is repeated many times.', gu: 'પછી એક નાનું feed-forward network આવે છે. આખો block ઘણી વાર repeat થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'When it matters to you, and common mistakes', gu: 'તમારા માટે ક્યારે મહત્વનું, અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'You rarely build a transformer yourself. Knowing attention explains why long inputs cost more and why clear context helps.', gu: 'તમે ભાગ્યે જ જાતે transformer બનાવશો. Attention સમજવાથી ખબર પડે છે કે લાંબા input મોંઘા કેમ છે અને સ્પષ્ટ context કેમ મદદ કરે છે.' },
        { en: 'Thinking attention weights are a full explanation of why the model answered something. They are only one part of the calculation.', gu: 'Attention weights ને model ના જવાબની પૂરી સમજૂતી માનવી. તે ગણતરીનો ફક્ત એક ભાગ છે.' },
        { en: 'Forgetting that in plain attention every token compares with every token, so doubling the length gives about four times the comparisons.', gu: 'ભૂલી જવું કે સાદા attention માં દરેક token દરેક token સાથે સરખાવાય છે, એટલે લંબાઈ બમણી થાય તો સરખામણી લગભગ ચાર ગણી થાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Softmax', gu: 'ઉદાહરણ 1: Softmax' } },
    { type: 'p', text: { en: 'Softmax turns any list of scores into positive shares that add up to 1. A bigger score gets a much bigger share.', gu: 'Softmax કોઈ પણ scores ની યાદીને ધન ભાગોમાં ફેરવે છે જેનો સરવાળો 1 થાય. મોટા score ને ઘણો મોટો ભાગ મળે છે.' } },
    {
      type: 'code',
      code: `double[] Softmax(double[] scores)
{
    var exp = scores.Select(Math.Exp).ToArray();
    double sum = exp.Sum();
    return exp.Select(e => e / sum).ToArray();
}

var weights = Softmax(new[] { 2.0, 1.0, 0.0 });
Console.WriteLine(string.Join("  ", weights.Select(w => w.ToString("F2"))));
Console.WriteLine($"Total: {weights.Sum():F2}");`,
      output: `0.67  0.24  0.09
Total: 1.00`,
    },
    { type: 'h', text: { en: 'Example 2: Attention for one word', gu: 'ઉદાહરણ 2: એક શબ્દ માટે attention' } },
    { type: 'p', text: { en: 'What does "it" refer to? We give each word a hand-made key: the first number means "is a thing that can be big", the second "is a container". Real models learn such numbers.', gu: '"it" શાના માટે છે? આપણે દરેક શબ્દને હાથે બનાવેલી key આપીએ છીએ: પહેલી સંખ્યા એટલે "મોટી હોઈ શકે તેવી વસ્તુ", બીજી "જેમાં વસ્તુ મૂકાય". સાચા models આવી સંખ્યાઓ શીખે છે.' } },
    {
      type: 'code',
      code: `string[] words = { "trophy", "bag", "because" };
double[][] keys = { new[] { 3.0, 0.0 }, new[] { 1.0, 3.0 }, new[] { 0.0, 0.0 } };
double[] query = { 1.0, 0.0 };

double[] scores = keys.Select(k => k[0] * query[0] + k[1] * query[1]).ToArray();
double sum = scores.Sum(Math.Exp);

for (int i = 0; i < words.Length; i++)
{
    Console.WriteLine($"it -> {words[i],-8} {Math.Exp(scores[i]) / sum:P0}");
}`,
      output: `it -> trophy   84%
it -> bag      11%
it -> because  4%`,
    },
    { type: 'h', text: { en: 'Example 3: Self-attention for a whole sentence', gu: 'ઉદાહરણ 3: આખા વાક્ય માટે self-attention' } },
    { type: 'p', text: { en: 'Now every word is the query once. The result is a table: each row shows where that word looks. Each word also gets a new vector mixed from the others.', gu: 'હવે દરેક શબ્દ એક વાર query બને છે. પરિણામ એક table છે: દરેક row બતાવે છે કે તે શબ્દ ક્યાં જુએ છે. દરેક શબ્દને બીજા શબ્દોના મિશ્રણથી નવો vector પણ મળે છે.' } },
    {
      type: 'code',
      code: `string[] words = { "river", "bank", "water" };
double[][] x = { new[] { 2.0, 0.0 }, new[] { 1.0, 1.0 }, new[] { 2.0, 0.5 } };

double Dot(double[] a, double[] b) => a[0] * b[0] + a[1] * b[1];

for (int i = 0; i < words.Length; i++)
{
    var exp = x.Select(other => Math.Exp(Dot(x[i], other) / Math.Sqrt(2))).ToArray();
    var w = exp.Select(e => e / exp.Sum()).ToArray();

    double first = 0, second = 0;
    for (int j = 0; j < words.Length; j++)
    {
        first += w[j] * x[j][0];
        second += w[j] * x[j][1];
    }

    Console.WriteLine($"{words[i],-6} looks [{w[0]:F2} {w[1]:F2} {w[2]:F2}] new vector ({first:F2}, {second:F2})");
}`,
      output: `river  looks [0.45 0.11 0.45] new vector (1.89, 0.33)
bank   looks [0.29 0.29 0.42] new vector (1.71, 0.50)
water  looks [0.39 0.14 0.47] new vector (1.86, 0.37)`,
    },
    { type: 'p', text: { en: 'The vector for "bank" moved towards the river and water side. This is how context changes the meaning of a word. We divide by the square root of the vector size to keep the scores small.', gu: '"bank" નો vector river અને water તરફ ખસ્યો. Context શબ્દનો અર્થ આ રીતે બદલે છે. Scores નાના રાખવા vector ના size ના square root વડે ભાગીએ છીએ.' } },
    { type: 'h', text: { en: 'Example 4: The causal mask', gu: 'ઉદાહરણ 4: Causal mask' } },
    { type: 'p', text: { en: 'A model that writes text must not look at future words. The **causal mask** gives future positions a share of zero.', gu: 'Text લખતું model ભવિષ્યના શબ્દો જોઈ શકે નહીં. **Causal mask** ભવિષ્યના સ્થાનોને શૂન્ય ભાગ આપે છે.' } },
    {
      type: 'code',
      code: `string[] words = { "I", "drink", "hot", "tea" };

for (int i = 0; i < words.Length; i++)
{
    var scores = words.Select((_, j) => j <= i ? 1.0 : double.NegativeInfinity).ToArray();
    double sum = scores.Sum(Math.Exp);
    var row = scores.Select(s => (Math.Exp(s) / sum).ToString("F2"));
    Console.WriteLine($"{words[i],-6} {string.Join("  ", row)}");
}`,
      output: `I      1.00  0.00  0.00  0.00
drink  0.50  0.50  0.00  0.00
hot    0.33  0.33  0.33  0.00
tea    0.25  0.25  0.25  0.25`,
    },
    { type: 'p', text: { en: 'All allowed scores are equal here, so the shares are equal. The shape of the triangle is the important part.', gu: 'અહીં બધા માન્ય scores સરખા છે, એટલે ભાગ પણ સરખા છે. ત્રિકોણ આકાર જ મહત્વની વાત છે.' } },
    { type: 'h', text: { en: 'Example 5: Why position matters', gu: 'ઉદાહરણ 5: Position કેમ મહત્વની છે' } },
    { type: 'p', text: { en: 'Attention alone does not know word order. Without position information, "dog bites man" and "man bites dog" give the same result for "bites".', gu: 'એકલા attention ને શબ્દોનો ક્રમ ખબર નથી. Position માહિતી વગર "dog bites man" અને "man bites dog" માં "bites" માટે સરખું પરિણામ મળે છે.' } },
    {
      type: 'code',
      code: `var vocab = new Dictionary<string, double> { ["dog"] = 2.0, ["bites"] = 1.0, ["man"] = 0.5 };

double Attend(string sentence, bool usePosition)
{
    var x = sentence.Split(' ')
        .Select((word, position) => vocab[word] + (usePosition ? position * 0.5 : 0))
        .ToArray();

    double query = x[1];
    var exp = x.Select(v => Math.Exp(query * v)).ToArray();
    return x.Select((v, i) => v * exp[i] / exp.Sum()).Sum();
}

foreach (bool usePosition in new[] { false, true })
{
    Console.WriteLine($"position used: {usePosition}");
    Console.WriteLine($"  dog bites man -> {Attend("dog bites man", usePosition):F3}");
    Console.WriteLine($"  man bites dog -> {Attend("man bites dog", usePosition):F3}");
}`,
      output: `position used: False
  dog bites man -> 1.558
  man bites dog -> 1.558
position used: True
  dog bites man -> 1.757
  man bites dog -> 2.808`,
    },
    { type: 'tip', text: { en: 'Remember the chain: tokens, vectors, position, attention, feed-forward, repeat, then a probability for the next token.', gu: 'આ સાંકળ યાદ રાખો: tokens, vectors, position, attention, feed-forward, repeat, પછી આગળના token ની probability.' } },
  ],
  questions: [],
};

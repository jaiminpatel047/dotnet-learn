import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-machine-learning',
  title: { en: 'Machine Learning Basics', gu: 'Machine Learning ની મૂળ વાતો' },
  summary: { en: 'Let the computer learn a rule from examples instead of writing the rule yourself.', gu: 'Rule જાતે લખવાને બદલે computer ને examples પરથી rule શીખવા દો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: '**Machine learning (ML)** means a program finds a pattern in **data** and uses that pattern on new data. The thing it learns is called a **model**. Learning is called **training**, and using the model is called **inference** or prediction.', gu: '**Machine learning (ML)** એટલે program **data** માંથી pattern શોધે અને તે pattern નવા data પર વાપરે. જે શીખાય છે તેને **model** કહે છે. શીખવાને **training** કહે છે અને model વાપરવાને **inference** અથવા prediction કહે છે.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'Some rules are too hard to write by hand. How would you write `if` statements that tell a cat from a dog in a photo? Showing thousands of labelled photos to a training program works much better.', gu: 'કેટલાક rules હાથે લખવા બહુ અઘરા છે. Photo માં બિલાડી છે કે કૂતરો તે કહેતા `if` statements તમે કેવી રીતે લખશો? Label વાળા હજારો photos training program ને બતાવવા ઘણું સારું કામ કરે છે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'A child does not get a definition of "mango". The child sees many mangoes, someone says "mango", and after a while the child recognises a mango never seen before. That is learning from labelled examples.', gu: 'બાળકને "કેરી" ની વ્યાખ્યા અપાતી નથી. બાળક ઘણી કેરી જુએ છે, કોઈ "કેરી" કહે છે, અને થોડા સમય પછી તે પહેલાં ન જોયેલી કેરી પણ ઓળખી લે છે. આ label વાળા examples પરથી શીખવું છે.' } },
    { type: 'h', text: { en: 'Main kinds of learning', gu: 'Learning ના મુખ્ય પ્રકાર' } },
    {
      type: 'table',
      head: [{ en: 'Kind', gu: 'પ્રકાર' }, { en: 'What it gets', gu: 'તેને શું મળે છે' }, { en: 'Example', gu: 'ઉદાહરણ' }],
      rows: [
        [{ en: 'Supervised', gu: 'Supervised' }, { en: 'Inputs with correct answers.', gu: 'Input સાથે સાચા જવાબ.' }, { en: 'Spam or not spam.', gu: 'Spam છે કે નહીં.' }],
        [{ en: 'Unsupervised', gu: 'Unsupervised' }, { en: 'Inputs only, no answers.', gu: 'ફક્ત input, જવાબ નહીં.' }, { en: 'Group similar customers.', gu: 'સરખા customers ના groups.' }],
        [{ en: 'Reinforcement', gu: 'Reinforcement' }, { en: 'Rewards for good actions.', gu: 'સારા કામ માટે reward.' }, { en: 'A game-playing agent.', gu: 'Game રમતો agent.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Collect data. Each input value is a **feature** and the correct answer is the **label**.', gu: 'Data ભેગો કરો. દરેક input value એ **feature** છે અને સાચો જવાબ **label** છે.' },
        { en: 'Keep some data aside as **test data**. The model must not see it during training.', gu: 'થોડો data **test data** તરીકે અલગ રાખો. Training વખતે model એ તે જોવો ન જોઈએ.' },
        { en: 'Train: change the numbers inside the model so that its mistakes (the **loss**) become smaller.', gu: 'Train કરો: model ની અંદરની સંખ્યાઓ એવી રીતે બદલો કે તેની ભૂલ (**loss**) ઘટે.' },
        { en: 'Measure on the test data, then use the model and keep checking it.', gu: 'Test data પર માપો, પછી model વાપરો અને તેને તપાસતા રહો.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    { type: 'p', text: { en: 'Use ML when there is a pattern, you have enough good data, and a few wrong answers are acceptable. If a clear rule exists, such as a tax calculation, write normal code.', gu: 'Pattern હોય, પૂરતો સારો data હોય, અને થોડા ખોટા જવાબ ચાલે તેમ હોય ત્યારે ML વાપરો. Tax ની ગણતરી જેવો સ્પષ્ટ rule હોય તો સામાન્ય code લખો.' } },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Overfitting**: the model memorises the training data and fails on new data.', gu: '**Overfitting**: model training data ગોખી લે છે અને નવા data પર નિષ્ફળ જાય છે.' },
        { en: 'Testing on the same data that was used for training. The score looks great and means nothing.', gu: 'Training માં વાપરેલા data પર જ test કરવું. Score સરસ દેખાય પણ તેનો કોઈ અર્થ નથી.' },
        { en: 'Looking only at **accuracy** when one class is very rare.', gu: 'એક class બહુ ઓછો હોય ત્યારે ફક્ત **accuracy** જોવી.' },
        { en: 'Training on biased or old data. The model copies the bias.', gu: 'પક્ષપાત વાળા કે જૂના data પર train કરવું. Model તે પક્ષપાતની નકલ કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Learn a threshold', gu: 'ઉદાહરણ 1: Threshold શીખો' } },
    { type: 'p', text: { en: 'Instead of guessing "more than 3 links means spam", the program tries every limit and keeps the one with the fewest mistakes.', gu: '"3 થી વધુ links એટલે spam" એવો અંદાજ લગાવવાને બદલે program દરેક limit અજમાવે છે અને સૌથી ઓછી ભૂલ વાળી રાખે છે.' } },
    {
      type: 'code',
      code: `int[] links = { 0, 1, 1, 2, 5, 6, 8, 9 };
bool[] spam = { false, false, false, false, true, true, true, true };

int bestLimit = 0;
int bestErrors = int.MaxValue;

for (int limit = 0; limit <= 9; limit++)
{
    int errors = 0;
    for (int i = 0; i < links.Length; i++)
    {
        bool guess = links[i] > limit;
        if (guess != spam[i]) errors++;
    }

    if (errors < bestErrors)
    {
        bestErrors = errors;
        bestLimit = limit;
    }
}

Console.WriteLine($"Learned rule: spam if links > {bestLimit}");
Console.WriteLine($"Mistakes on training data: {bestErrors}");`,
      output: `Learned rule: spam if links > 2
Mistakes on training data: 0`,
    },
    { type: 'h', text: { en: 'Example 2: Fit a line', gu: 'ઉદાહરણ 2: રેખા બેસાડો' } },
    { type: 'p', text: { en: 'The data follows `marks = 10 * hours + 30`, but the program is not told. **Gradient descent** changes `w` and `b` in small steps until the error is tiny.', gu: 'Data `marks = 10 * hours + 30` મુજબ છે, પણ program ને આ કહ્યું નથી. **Gradient descent** `w` અને `b` ને નાના પગલાંમાં બદલે છે જ્યાં સુધી error બહુ નાની ન થાય.' } },
    {
      type: 'code',
      code: `double[] hours = { 1, 2, 3, 4, 5 };
double[] marks = { 40, 50, 60, 70, 80 };

double w = 0, b = 0;
double rate = 0.02;

for (int step = 1; step <= 3000; step++)
{
    double gradW = 0, gradB = 0, loss = 0;

    for (int i = 0; i < hours.Length; i++)
    {
        double error = (w * hours[i] + b) - marks[i];
        gradW += 2 * error * hours[i] / hours.Length;
        gradB += 2 * error / hours.Length;
        loss += error * error / hours.Length;
    }

    w -= rate * gradW;
    b -= rate * gradB;

    if (step == 1 || step % 1000 == 0)
        Console.WriteLine($"step {step}: loss {loss:F3}");
}

Console.WriteLine($"w = {w:F2}, b = {b:F2}");
Console.WriteLine($"6 hours gives about {w * 6 + b:F1} marks");`,
      output: `step 1: loss 3800.000
step 1000: loss 0.000
step 2000: loss 0.000
step 3000: loss 0.000
w = 10.00, b = 30.00
6 hours gives about 90.0 marks`,
    },
    { type: 'h', text: { en: 'Example 3: Nearest neighbours', gu: 'ઉદાહરણ 3: Nearest neighbours' } },
    { type: 'p', text: { en: '**k-nearest neighbours** finds the `k` most similar known items and lets them vote. Here the features are weight and length of a fruit.', gu: '**k-nearest neighbours** સૌથી મળતી આવતી `k` જાણીતી items શોધે છે અને તેમને vote કરવા દે છે. અહીં features ફળનું વજન અને લંબાઈ છે.' } },
    {
      type: 'code',
      code: `var known = new (double Grams, double Cm, string Fruit)[]
{
    (120, 18, "Banana"), (130, 20, "Banana"), (115, 17, "Banana"),
    (200, 9, "Apple"), (180, 8, "Apple"), (190, 8.5, "Apple"),
};

string Classify(double grams, double cm, int k)
{
    return known
        .OrderBy(f => Math.Sqrt(Math.Pow((f.Grams - grams) / 100, 2) + Math.Pow((f.Cm - cm) / 10, 2)))
        .Take(k)
        .GroupBy(f => f.Fruit)
        .OrderByDescending(g => g.Count())
        .First()
        .Key;
}

Console.WriteLine(Classify(125, 19, 3));
Console.WriteLine(Classify(185, 9, 3));`,
      output: `Banana
Apple`,
    },
    { type: 'p', text: { en: 'We divide by 100 and 10 so that grams do not dominate centimetres. This is called **scaling** features.', gu: 'Grams ની અસર centimetres પર હાવી ન થાય તે માટે 100 અને 10 વડે ભાગ્યા છે. તેને features નું **scaling** કહે છે.' } },
    { type: 'h', text: { en: 'Example 4: See overfitting', gu: 'ઉદાહરણ 4: Overfitting જુઓ' } },
    { type: 'p', text: { en: 'One "model" simply memorises the training answers. The other learns a simple rule. Only the test data shows the difference.', gu: 'એક "model" ફક્ત training ના જવાબ ગોખે છે. બીજું સાદો rule શીખે છે. તફાવત ફક્ત test data જ બતાવે છે.' } },
    {
      type: 'code',
      code: `var train = new (int Age, bool Adult)[] { (10, false), (15, false), (20, true), (30, true) };
var test = new (int Age, bool Adult)[] { (8, false), (16, false), (19, true), (45, true) };

var memory = train.ToDictionary(x => x.Age, x => x.Adult);
bool Memoriser(int age) => memory.TryGetValue(age, out var answer) && answer;
bool SimpleRule(int age) => age >= 18;

string Score(Func<int, bool> model, (int Age, bool Adult)[] data) =>
    $"{data.Count(x => model(x.Age) == x.Adult)}/{data.Length}";

Console.WriteLine($"Memoriser  train {Score(Memoriser, train)}  test {Score(Memoriser, test)}");
Console.WriteLine($"SimpleRule train {Score(SimpleRule, train)}  test {Score(SimpleRule, test)}");`,
      output: `Memoriser  train 4/4  test 2/4
SimpleRule train 4/4  test 4/4`,
    },
    { type: 'h', text: { en: 'Example 5: Check a fraud model properly', gu: 'ઉદાહરણ 5: Fraud model યોગ્ય રીતે તપાસો' } },
    { type: 'p', text: { en: 'Only 3 of 20 payments are fraud. A model that always says "not fraud" still gets 85% accuracy, so we also measure **precision** and **recall**.', gu: '20 માંથી ફક્ત 3 payments fraud છે. હંમેશા "fraud નથી" કહેતું model પણ 85% accuracy મેળવે છે, એટલે આપણે **precision** અને **recall** પણ માપીએ છીએ.' } },
    {
      type: 'code',
      code: `bool[] actual = new bool[20];
actual[2] = actual[9] = actual[15] = true;

bool[] lazy = new bool[20];
bool[] model = new bool[20];
model[2] = model[9] = model[4] = true;

void Report(string name, bool[] guess)
{
    int tp = 0, fp = 0, fn = 0, correct = 0;
    for (int i = 0; i < actual.Length; i++)
    {
        if (guess[i] == actual[i]) correct++;
        if (guess[i] && actual[i]) tp++;
        if (guess[i] && !actual[i]) fp++;
        if (!guess[i] && actual[i]) fn++;
    }

    double precision = tp + fp == 0 ? 0 : (double)tp / (tp + fp);
    double recall = tp + fn == 0 ? 0 : (double)tp / (tp + fn);
    Console.WriteLine($"{name}: accuracy {(double)correct / actual.Length:F2}, precision {precision:F2}, recall {recall:F2}");
}

Report("Always no", lazy);
Report("Model    ", model);`,
      output: `Always no: accuracy 0.85, precision 0.00, recall 0.00
Model    : accuracy 0.90, precision 0.67, recall 0.67`,
    },
    {
      type: 'list',
      items: [
        { en: '**Precision**: of the payments flagged as fraud, how many really were fraud.', gu: '**Precision**: fraud તરીકે flag કરેલા payments માંથી કેટલા ખરેખર fraud હતા.' },
        { en: '**Recall**: of the real fraud payments, how many were caught.', gu: '**Recall**: ખરેખર fraud વાળા payments માંથી કેટલા પકડાયા.' },
      ],
    },
    { type: 'tip', text: { en: 'In .NET projects, start with a simple model and a clear test set. **ML.NET** lets you train and run models from C#.', gu: '.NET projects માં સાદા model અને સ્પષ્ટ test set થી શરૂ કરો. **ML.NET** થી C# માંથી models train અને run કરી શકાય છે.' } },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-neural-networks',
  title: { en: 'Neural Networks', gu: 'Neural Networks' },
  summary: { en: 'Many tiny weighted calculations, joined in layers, that learn by correcting their mistakes.', gu: 'Layers માં જોડાયેલી ઘણી નાની weighted ગણતરીઓ, જે ભૂલ સુધારીને શીખે છે.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'A **neural network** is a model made of small units called **neurons**. A neuron multiplies each input by a **weight**, adds them with a **bias**, and passes the result through an **activation function**.', gu: '**Neural network** એ **neurons** નામના નાના ભાગોથી બનેલું model છે. Neuron દરેક input ને **weight** વડે ગુણે છે, **bias** સાથે સરવાળો કરે છે, અને પરિણામને **activation function** માંથી પસાર કરે છે.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'A single straight-line rule cannot describe images, speech or language. Stacking many neurons in **layers** lets the model build complex patterns from simple ones: edges, then shapes, then objects.', gu: 'એક સીધી રેખા જેવો rule images, speech કે ભાષાને વર્ણવી શકતો નથી. ઘણા neurons ને **layers** માં ગોઠવવાથી model સાદા pattern માંથી જટિલ pattern બનાવે છે: પહેલાં કિનારી, પછી આકાર, પછી વસ્તુ.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'Think of a hiring panel. Each person scores a candidate and gives some points more importance than others. A head of the panel combines those scores. After a few bad hires, everyone adjusts how much importance they give. Those importances are the weights.', gu: 'Interview panel વિચારો. દરેક વ્યક્તિ candidate ને score આપે છે અને કેટલીક બાબતને વધુ મહત્વ આપે છે. Panel ના વડા તે scores ભેગા કરે છે. થોડી ખોટી પસંદગી પછી બધા પોતાનું મહત્વ બદલે છે. આ મહત્વ એ જ weights છે.' } },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'code',
      code: `inputs            hidden layer           output layer

 x1 ----+--------> ( h1 ) ----+
        |                     +------> ( out ) ----> answer
 x2 ----+--------> ( h2 ) ----+

 forward pass:  left to right, compute the answer
 backward pass: right to left, share the blame for the error`,
    },
    {
      type: 'list',
      items: [
        { en: '**Forward pass**: numbers flow from input to output and give a prediction.', gu: '**Forward pass**: સંખ્યાઓ input થી output તરફ જાય છે અને prediction મળે છે.' },
        { en: '**Loss**: a number that says how wrong the prediction is.', gu: '**Loss**: prediction કેટલું ખોટું છે તે કહેતી સંખ્યા.' },
        { en: '**Backpropagation**: works out how much each weight added to the error.', gu: '**Backpropagation**: દરેક weight એ error માં કેટલો ભાગ આપ્યો તે શોધે છે.' },
        { en: '**Update**: each weight moves a little in the direction that reduces the loss. One full run over the data is an **epoch**.', gu: '**Update**: દરેક weight loss ઘટે તે દિશામાં થોડું ખસે છે. આખા data પર એક વાર ફરવું એટલે **epoch**.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use neural networks for images, audio and text. For small tables of numbers, simpler models are often as good and easier to explain.', gu: 'Images, audio અને text માટે neural networks વાપરો. સંખ્યાના નાના tables માટે સાદા models ઘણી વાર એટલા જ સારા અને સમજાવવામાં સહેલા હોય છે.' },
        { en: 'A **learning rate** that is too big makes the loss jump around. Too small makes training very slow.', gu: '**Learning rate** બહુ મોટો હોય તો loss કૂદાકૂદ કરે છે. બહુ નાનો હોય તો training બહુ ધીમી થાય છે.' },
        { en: 'Leaving out the activation function. Then many layers behave like one straight-line rule.', gu: 'Activation function છોડી દેવું. પછી ઘણી layers પણ એક સીધી રેખા જેવા rule ની જેમ જ વર્તે છે.' },
        { en: 'Thinking a neuron works like a brain cell. It is only arithmetic.', gu: 'Neuron મગજના કોષની જેમ કામ કરે છે એમ માનવું. તે ફક્ત ગણિત છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One neuron', gu: 'ઉદાહરણ 1: એક neuron' } },
    { type: 'p', text: { en: 'Should we go for a walk? Good weather pushes the score up and pending work pushes it down. **Sigmoid** turns the score into a number between 0 and 1.', gu: 'ફરવા જવું કે નહીં? સારું હવામાન score વધારે છે અને બાકી કામ ઘટાડે છે. **Sigmoid** score ને 0 અને 1 વચ્ચેની સંખ્યામાં ફેરવે છે.' } },
    {
      type: 'code',
      code: `double Sigmoid(double z) => 1 / (1 + Math.Exp(-z));

double Neuron(double goodWeather, double pendingWork)
{
    double z = 4 * goodWeather + (-3) * pendingWork - 1;
    return Sigmoid(z);
}

Console.WriteLine($"Sunny, free : {Neuron(1, 0):F2}");
Console.WriteLine($"Sunny, busy : {Neuron(1, 1):F2}");
Console.WriteLine($"Rainy, busy : {Neuron(0, 1):F2}");`,
      output: `Sunny, free : 0.95
Sunny, busy : 0.50
Rainy, busy : 0.02`,
    },
    { type: 'h', text: { en: 'Example 2: A neuron that learns AND', gu: 'ઉદાહરણ 2: AND શીખતું neuron' } },
    { type: 'p', text: { en: 'This is the **perceptron** rule: when the answer is wrong, nudge the weights towards the right answer. Nobody sets the weights by hand.', gu: 'આ **perceptron** rule છે: જવાબ ખોટો હોય ત્યારે weights ને સાચા જવાબ તરફ થોડા ખસેડો. કોઈ weights હાથે ગોઠવતું નથી.' } },
    {
      type: 'code',
      code: `var data = new (int A, int B, int Target)[] { (0, 0, 0), (0, 1, 0), (1, 0, 0), (1, 1, 1) };
int w1 = 0, w2 = 0, bias = 0;

for (int epoch = 1; epoch <= 20; epoch++)
{
    int mistakes = 0;
    foreach (var (a, b, target) in data)
    {
        int guess = a * w1 + b * w2 + bias > 0 ? 1 : 0;
        int error = target - guess;
        if (error != 0) mistakes++;
        w1 += error * a;
        w2 += error * b;
        bias += error;
    }

    Console.WriteLine($"epoch {epoch}: mistakes {mistakes}");
    if (mistakes == 0) break;
}

Console.WriteLine($"w1={w1}, w2={w2}, bias={bias}");`,
      output: `epoch 1: mistakes 1
epoch 2: mistakes 3
epoch 3: mistakes 3
epoch 4: mistakes 2
epoch 5: mistakes 1
epoch 6: mistakes 0
w1=2, w2=1, bias=-2`,
    },
    { type: 'h', text: { en: 'Example 3: XOR needs a hidden layer', gu: 'ઉદાહરણ 3: XOR ને hidden layer જોઈએ' } },
    { type: 'p', text: { en: 'XOR is true when exactly one input is true. No single neuron can do it, but two hidden neurons (OR and AND) plus one output neuron can.', gu: 'બેમાંથી બરાબર એક input true હોય ત્યારે XOR true છે. એકલું neuron આ કરી શકતું નથી, પણ બે hidden neurons (OR અને AND) અને એક output neuron કરી શકે છે.' } },
    {
      type: 'code',
      code: `int Step(double z) => z > 0 ? 1 : 0;

foreach (var (a, b) in new[] { (0, 0), (0, 1), (1, 0), (1, 1) })
{
    int or = Step(a + b - 0.5);
    int and = Step(a + b - 1.5);
    int xor = Step(or - and - 0.5);
    Console.WriteLine($"{a} {b} -> OR={or} AND={and} XOR={xor}");
}`,
      output: `0 0 -> OR=0 AND=0 XOR=0
0 1 -> OR=1 AND=0 XOR=1
1 0 -> OR=1 AND=0 XOR=1
1 1 -> OR=1 AND=1 XOR=0`,
    },
    { type: 'h', text: { en: 'Example 4: Compare activation functions', gu: 'ઉદાહરણ 4: Activation functions સરખાવો' } },
    { type: 'p', text: { en: 'The activation function bends the straight line. **ReLU** is very common in hidden layers because it is cheap and trains well.', gu: 'Activation function સીધી રેખાને વાળે છે. **ReLU** hidden layers માં બહુ વપરાય છે કારણ કે તે સસ્તું છે અને સારી રીતે train થાય છે.' } },
    {
      type: 'code',
      code: `double Sigmoid(double z) => 1 / (1 + Math.Exp(-z));
double Relu(double z) => Math.Max(0, z);

Console.WriteLine("    z  sigmoid  tanh   ReLU");
foreach (double z in new[] { -4.0, -1.0, 0.0, 1.0, 4.0 })
{
    Console.WriteLine($"{z,5:F1}  {Sigmoid(z),7:F2}  {Math.Tanh(z),5:F2}  {Relu(z),4:F1}");
}`,
      output: `    z  sigmoid  tanh   ReLU
 -4.0     0.02  -1.00   0.0
 -1.0     0.27  -0.76   0.0
  0.0     0.50   0.00   0.0
  1.0     0.73   0.76   1.0
  4.0     0.98   1.00   4.0`,
    },
    { type: 'h', text: { en: 'Example 5: Train a network with backpropagation', gu: 'ઉદાહરણ 5: Backpropagation થી network train કરો' } },
    { type: 'p', text: { en: 'Now the network learns XOR by itself: 2 inputs, 3 hidden neurons, 1 output. Watch the loss fall.', gu: 'હવે network જાતે XOR શીખે છે: 2 inputs, 3 hidden neurons, 1 output. Loss ઘટતો જુઓ.' } },
    {
      type: 'code',
      code: `double Sigmoid(double z) => 1 / (1 + Math.Exp(-z));

var data = new (double A, double B, double Target)[] { (0, 0, 0), (0, 1, 1), (1, 0, 1), (1, 1, 0) };
var random = new Random(7);
double Next() => random.NextDouble() * 2 - 1;

var h = new double[3][];
for (int i = 0; i < 3; i++) h[i] = new[] { Next(), Next(), Next() };
double[] o = { Next(), Next(), Next(), Next() };

for (int epoch = 1; epoch <= 10000; epoch++)
{
    double loss = 0;
    foreach (var (a, b, target) in data)
    {
        var hidden = h.Select(n => Sigmoid(n[0] * a + n[1] * b + n[2])).ToArray();
        double output = Sigmoid(o[0] * hidden[0] + o[1] * hidden[1] + o[2] * hidden[2] + o[3]);
        loss += Math.Pow(output - target, 2) / data.Length;

        double outDelta = (output - target) * output * (1 - output);
        for (int i = 0; i < 3; i++)
        {
            double hiddenDelta = outDelta * o[i] * hidden[i] * (1 - hidden[i]);
            h[i][0] -= 0.5 * hiddenDelta * a;
            h[i][1] -= 0.5 * hiddenDelta * b;
            h[i][2] -= 0.5 * hiddenDelta;
            o[i] -= 0.5 * outDelta * hidden[i];
        }
        o[3] -= 0.5 * outDelta;
    }

    if (epoch == 1 || epoch % 2500 == 0)
        Console.WriteLine($"epoch {epoch}: loss {loss:F4}");
}

foreach (var (a, b, _) in data)
{
    var hidden = h.Select(n => Sigmoid(n[0] * a + n[1] * b + n[2])).ToArray();
    double output = Sigmoid(o[0] * hidden[0] + o[1] * hidden[1] + o[2] * hidden[2] + o[3]);
    Console.WriteLine($"{a} XOR {b} = {output:F2}");
}`,
      output: `epoch 1: loss 0.3033
epoch 2500: loss 0.0023
epoch 5000: loss 0.0008
epoch 7500: loss 0.0004
epoch 10000: loss 0.0003
0 XOR 0 = 0.01
0 XOR 1 = 0.98
1 XOR 0 = 0.98
1 XOR 1 = 0.02`,
    },
    { type: 'tip', text: { en: 'Large language models use the same ideas: weights, layers, loss and backpropagation. The difference is mainly the design (transformers) and the huge scale.', gu: 'Large language models પણ આ જ વિચાર વાપરે છે: weights, layers, loss અને backpropagation. મુખ્ય તફાવત design (transformers) અને વિશાળ કદનો છે.' } },
  ],
  questions: [],
};

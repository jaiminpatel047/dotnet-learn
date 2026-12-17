import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-tokens-embeddings',
  title: { en: 'Tokens and Embeddings', gu: 'Tokens અને Embeddings' },
  summary: { en: 'Text is cut into tokens, and each piece of meaning is stored as a list of numbers.', gu: 'Text ને tokens માં કાપવામાં આવે છે, અને અર્થ સંખ્યાઓની યાદી તરીકે સચવાય છે.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'A **token** is a small piece of text: a whole word, part of a word, a space or a punctuation mark. An **embedding** is a list of numbers (a **vector**) that represents the meaning of a token or a longer text.', gu: '**Token** એ text નો નાનો ટુકડો છે: આખો શબ્દ, શબ્દનો ભાગ, space કે વિરામચિહ્ન. **Embedding** એ સંખ્યાઓની યાદી (**vector**) છે, જે token કે લાંબા text નો અર્થ દર્શાવે છે.' } },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'A neural network can only calculate with numbers. Tokens turn text into numbered pieces, and embeddings place texts with similar meaning close together, even when they share no words.', gu: 'Neural network ફક્ત સંખ્યાઓ પર ગણતરી કરી શકે છે. Tokens text ને નંબર વાળા ટુકડામાં ફેરવે છે, અને embeddings સરખા અર્થ વાળા text ને પાસે પાસે મૂકે છે, ભલે તેમાં એક પણ શબ્દ સરખો ન હોય.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'Think of a city map. Every shop has a position given by two numbers. Shops that are near each other on the map are easy to find together. Embeddings are a map of meaning with hundreds or thousands of numbers instead of two.', gu: 'શહેરનો નકશો વિચારો. દરેક દુકાનનું સ્થાન બે સંખ્યાથી નક્કી થાય છે. નકશા પર નજીકની દુકાનો સાથે શોધવી સહેલી છે. Embeddings એ અર્થનો નકશો છે, જેમાં બે ને બદલે સેંકડો કે હજારો સંખ્યાઓ હોય છે.' } },
    { type: 'h', text: { en: 'How they work', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A **tokenizer** splits text using a fixed vocabulary and gives each token an ID. Every model family has its own tokenizer.', gu: '**Tokenizer** નક્કી vocabulary વડે text ના ટુકડા કરે છે અને દરેક token ને ID આપે છે. દરેક model family નું પોતાનું tokenizer હોય છે.' },
        { en: 'Common words are often one token. Rare words and many non-English scripts need more tokens.', gu: 'સામાન્ય શબ્દો ઘણી વાર એક token હોય છે. ઓછા વપરાતા શબ્દો અને ઘણી non-English લિપિઓને વધુ tokens જોઈએ છે.' },
        { en: 'An **embedding model** reads text and returns a vector of a fixed size.', gu: '**Embedding model** text વાંચે છે અને નક્કી size નો vector આપે છે.' },
        { en: '**Cosine similarity** compares the direction of two vectors. Closer to 1 means more similar.', gu: '**Cosine similarity** બે vectors ની દિશા સરખાવે છે. 1 ની જેટલું નજીક તેટલું વધુ સરખું.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Count tokens to control cost and input size. Use embeddings for search, grouping, recommendations and finding duplicates.', gu: 'ખર્ચ અને input નું કદ સંભાળવા tokens ગણો. Search, grouping, recommendations અને duplicates શોધવા embeddings વાપરો.' },
        { en: 'Assuming 1 word is 1 token. Count with the tokenizer or the API of the model you use.', gu: '1 શબ્દ એટલે 1 token માની લેવું. તમે જે model વાપરો તેના tokenizer કે API થી ગણો.' },
        { en: 'Comparing vectors made by two different embedding models. Their numbers mean different things.', gu: 'બે અલગ embedding models ના vectors સરખાવવા. તેમની સંખ્યાઓનો અર્થ અલગ હોય છે.' },
        { en: 'Expecting similarity to mean truth. "Payment succeeded" and "payment failed" can be very close.', gu: 'Similarity ને સાચાપણું માનવું. "Payment succeeded" અને "payment failed" બહુ નજીક હોઈ શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Words, characters and tokens', gu: 'ઉદાહરણ 1: શબ્દો, characters અને tokens' } },
    { type: 'p', text: { en: 'Before the real tokenizer, see how different simple ways of counting are. A common rough guess for English is about 4 characters per token.', gu: 'સાચા tokenizer પહેલાં, ગણવાની સાદી રીતો કેટલી અલગ છે તે જુઓ. English માટે સામાન્ય મોટો અંદાજ લગભગ 4 characters દીઠ 1 token છે.' } },
    {
      type: 'code',
      code: `string text = "Tokenization is surprisingly interesting.";

int words = text.Split(' ', StringSplitOptions.RemoveEmptyEntries).Length;
int characters = text.Length;

Console.WriteLine($"Words: {words}");
Console.WriteLine($"Characters: {characters}");
Console.WriteLine($"Rough token guess: {(int)Math.Ceiling(characters / 4.0)}");`,
      output: `Words: 4
Characters: 41
Rough token guess: 11`,
    },
    { type: 'h', text: { en: 'Example 2: A tiny subword tokenizer', gu: 'ઉદાહરણ 2: નાનું subword tokenizer' } },
    { type: 'p', text: { en: 'We take the longest piece from the vocabulary that fits, then continue. Unknown letters get a special ID.', gu: 'Vocabulary માંથી બંધ બેસતો સૌથી લાંબો ટુકડો લઈએ છીએ, પછી આગળ વધીએ છીએ. અજાણ્યા અક્ષરને ખાસ ID મળે છે.' } },
    {
      type: 'code',
      code: `var vocab = new Dictionary<string, int>
{
    ["play"] = 1, ["ing"] = 2, ["ed"] = 3, ["er"] = 4, ["re"] = 5, [" "] = 6,
};

List<string> Tokenize(string text)
{
    var tokens = new List<string>();
    int start = 0;
    while (start < text.Length)
    {
        int length = text.Length - start;
        while (length > 1 && !vocab.ContainsKey(text.Substring(start, length))) length--;
        tokens.Add(text.Substring(start, length));
        start += length;
    }
    return tokens;
}

foreach (var input in new[] { "playing", "replayed", "player zz" })
{
    var tokens = Tokenize(input);
    var ids = tokens.Select(t => vocab.GetValueOrDefault(t, 0));
    Console.WriteLine($"{input}: [{string.Join("|", tokens)}] ids {string.Join(",", ids)}");
}`,
      output: `playing: [play|ing] ids 1,2
replayed: [re|play|ed] ids 5,1,3
player zz: [play|er| |z|z] ids 1,4,6,0,0`,
    },
    { type: 'h', text: { en: 'Example 3: Learn the vocabulary by merging', gu: 'ઉદાહરણ 3: જોડીને vocabulary શીખો' } },
    { type: 'p', text: { en: 'Many tokenizers use an idea called **byte pair encoding (BPE)**: start with single letters and keep merging the most frequent neighbouring pair.', gu: 'ઘણા tokenizers **byte pair encoding (BPE)** નો વિચાર વાપરે છે: એક એક અક્ષરથી શરૂ કરો અને સૌથી વધુ વાર સાથે આવતી જોડીને જોડતા રહો.' } },
    {
      type: 'code',
      code: `var words = new[] { "low", "lower", "lowest", "slow" }
    .Select(w => w.Select(c => c.ToString()).ToList())
    .ToList();

for (int round = 1; round <= 3; round++)
{
    var pairs = words
        .SelectMany(w => w.Zip(w.Skip(1)))
        .GroupBy(p => p)
        .OrderByDescending(g => g.Count())
        .First();
    var (left, right) = pairs.Key;

    foreach (var word in words)
    {
        for (int i = 0; i < word.Count - 1; i++)
        {
            if (word[i] == left && word[i + 1] == right)
            {
                word[i] = left + right;
                word.RemoveAt(i + 1);
            }
        }
    }

    Console.WriteLine($"merge {round}: {left} + {right} (seen {pairs.Count()} times)");
}

foreach (var word in words) Console.WriteLine(string.Join(" ", word));`,
      output: `merge 1: l + o (seen 4 times)
merge 2: lo + w (seen 4 times)
merge 3: low + e (seen 2 times)
low
lowe r
lowe s t
s low`,
    },
    { type: 'h', text: { en: 'Example 4: Cosine similarity', gu: 'ઉદાહરણ 4: Cosine similarity' } },
    { type: 'p', text: { en: 'These small vectors are made by hand. The three numbers stand for "animal", "vehicle" and "size".', gu: 'આ નાના vectors હાથે બનાવ્યા છે. ત્રણ સંખ્યાઓ "પ્રાણી", "વાહન" અને "કદ" દર્શાવે છે.' } },
    {
      type: 'code',
      code: `double Cosine(double[] a, double[] b)
{
    double dot = a.Zip(b, (x, y) => x * y).Sum();
    double lengthA = Math.Sqrt(a.Sum(x => x * x));
    double lengthB = Math.Sqrt(b.Sum(x => x * x));
    return dot / (lengthA * lengthB);
}

double[] cat = { 0.9, 0.0, 0.2 };
double[] dog = { 0.9, 0.0, 0.3 };
double[] truck = { 0.0, 0.9, 0.8 };

Console.WriteLine($"cat vs dog:   {Cosine(cat, dog):F3}");
Console.WriteLine($"cat vs truck: {Cosine(cat, truck):F3}");
Console.WriteLine($"dog vs truck: {Cosine(dog, truck):F3}");`,
      output: `cat vs dog:   0.995
cat vs truck: 0.144
dog vs truck: 0.210`,
    },
    { type: 'h', text: { en: 'Example 5: Search by meaning', gu: 'ઉદાહરણ 5: અર્થ પરથી શોધ' } },
    { type: 'p', text: { en: 'A real embedding model is trained. Here a small word list plays that role, so you can see why meaning search finds text that keyword search misses.', gu: 'સાચું embedding model trained હોય છે. અહીં નાની શબ્દ યાદી તે કામ કરે છે, જેથી સમજાય કે અર્થ આધારિત search તે text કેમ શોધે છે જે keyword search ચૂકી જાય છે.' } },
    {
      type: 'code',
      code: `var meaning = new Dictionary<string, int>
{
    ["refund"] = 0, ["money"] = 0, ["payment"] = 0,
    ["password"] = 1, ["login"] = 1, ["signin"] = 1,
    ["delivery"] = 2, ["parcel"] = 2, ["shipping"] = 2,
};

double[] Embed(string text)
{
    var v = new double[3];
    foreach (var word in text.ToLower().Split(' '))
        if (meaning.TryGetValue(word, out int topic)) v[topic]++;
    return v;
}

double Cosine(double[] a, double[] b)
{
    double length = Math.Sqrt(a.Sum(x => x * x)) * Math.Sqrt(b.Sum(x => x * x));
    return length == 0 ? 0 : a.Zip(b, (x, y) => x * y).Sum() / length;
}

string[] articles = { "Reset your password", "Track your parcel", "How to get a refund" };
string query = "I want my money back";

var queryVector = Embed(query);
foreach (var article in articles.OrderByDescending(a => Cosine(queryVector, Embed(a))))
{
    int shared = article.ToLower().Split(' ').Intersect(query.ToLower().Split(' ')).Count();
    Console.WriteLine($"{Cosine(queryVector, Embed(article)):F2}  shared words {shared}  {article}");
}`,
      output: `1.00  shared words 0  How to get a refund
0.00  shared words 0  Reset your password
0.00  shared words 0  Track your parcel`,
    },
    { type: 'p', text: { en: 'The refund article wins although it shares no word with the question.', gu: 'Refund વાળો article જીતે છે, ભલે પ્રશ્ન સાથે તેનો એક પણ શબ્દ સરખો નથી.' } },
    { type: 'tip', text: { en: 'Store which embedding model made each vector. If you change the model, you must create all vectors again.', gu: 'કયા embedding model એ vector બનાવ્યો તે સાચવો. Model બદલો તો બધા vectors ફરી બનાવવા પડે.' } },
  ],
  questions: [],
};

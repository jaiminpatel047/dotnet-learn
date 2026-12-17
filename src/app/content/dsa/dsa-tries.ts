import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-tries',
  title: { en: 'Tries', gu: 'Tries (prefix tree)' },
  summary: { en: 'A tree of letters that finds words and prefixes very quickly.', gu: 'અક્ષરોનું tree, જે words અને prefixes ખૂબ ઝડપથી શોધે છે.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **trie** (say "try"), also called a prefix tree, stores words letter by letter. Words that start the same way **share** the same path. A mark on a node says "a word ends here".',
        gu: '**Trie** ("ટ્રાય" બોલાય), જેને prefix tree પણ કહે છે, words ને અક્ષર પ્રમાણે રાખે છે. સરખી રીતે શરૂ થતા words એક જ રસ્તો **share** કરે છે. Node પરની નિશાની કહે છે કે "અહીં word પૂરો થાય છે".',
      },
    },
    {
      type: 'p',
      text: {
        en: 'For `car`, `cat` and `cow`: the root has `c`, under it are `a` and `o`, under `a` are `r` and `t`, and under `o` is `w`.',
        gu: '`car`, `cat` અને `cow` માટે: root નીચે `c`, તેની નીચે `a` અને `o`, `a` નીચે `r` અને `t`, અને `o` નીચે `w`.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A `HashSet` can tell if a full word exists, but it cannot list all words that start with "ca" without checking every word. A trie walks two letters and is already at the right place.',
        gu: '`HashSet` કહી શકે કે આખો word છે કે નહીં, પણ "ca" થી શરૂ થતા બધા words આપવા તેને દરેક word તપાસવો પડે. Trie બે અક્ષર ચાલીને સીધું સાચી જગ્યાએ પહોંચે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a dictionary you first go to the first letter, then the second, then the third. You never read the words starting with other letters.',
        gu: 'Dictionary માં તમે પહેલા અક્ષર પર જાઓ છો, પછી બીજા, પછી ત્રીજા. બીજા અક્ષરોથી શરૂ થતા words તમે વાંચતા જ નથી.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Each node keeps a dictionary from a letter to the next node, and a `bool` for the end of a word. `L` below is the length of the word or prefix.',
        gu: 'દરેક node અક્ષરથી આગળના node ની dictionary અને word પૂરો થયાનો `bool` રાખે છે. નીચે `L` એટલે word કે prefix ની લંબાઈ.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Operation', gu: 'કામ' },
        { en: 'Time', gu: 'Time' },
      ],
      rows: [
        [{ en: 'Add a word', gu: 'Word ઉમેરવો' }, { en: 'O(L)', gu: 'O(L)' }],
        [{ en: 'Find a word or a prefix', gu: 'Word કે prefix શોધવો' }, { en: 'O(L)', gu: 'O(L)' }],
        [{ en: 'Space for all words', gu: 'બધા words માટે space' }, { en: 'O(total letters)', gu: 'O(કુલ અક્ષરો)' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for auto-complete, spell check, and matching the longest prefix such as phone codes.', gu: 'Auto-complete, spell check, અને phone codes જેવા સૌથી લાંબા prefix match માટે વાપરો.' },
        { en: '**Mistake**: forgetting the end mark. Then "car" looks like a word only because "cart" was added.', gu: '**ભૂલ**: end mark ભૂલી જવો. પછી ફક્ત "cart" ઉમેર્યો હોય તો પણ "car" word લાગે છે.' },
        { en: '**Mistake**: mixing capital and small letters. Change the text to one case first.', gu: '**ભૂલ**: capital અને small અક્ષરો ભેળવવા. પહેલાં text ને એક જ case માં બદલો.' },
        { en: 'A trie uses a lot of memory. For only exact matches a `HashSet` is simpler.', gu: 'Trie ઘણી memory વાપરે છે. ફક્ત exact match જોઈએ તો `HashSet` સરળ છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Add and find words', gu: 'ઉદાહરણ 1: Words ઉમેરો અને શોધો' } },
    {
      type: 'p',
      text: {
        en: '`Add` creates missing nodes. `Contains` follows the letters and then checks the end mark. Both are O(L).',
        gu: '`Add` ખૂટતા nodes બનાવે છે. `Contains` અક્ષરો પર ચાલે છે અને પછી end mark તપાસે છે. બંને O(L) છે.',
      },
    },
    {
      type: 'code',
      code: `var root = new Node();

Add("cart");
Add("cat");

foreach (var word in new[] { "cat", "car", "cart", "dog" })
{
    Console.WriteLine($"{word}: {Contains(word)}");
}

void Add(string word)
{
    var node = root;
    foreach (var letter in word)
    {
        if (!node.Next.ContainsKey(letter)) node.Next[letter] = new Node();
        node = node.Next[letter];
    }
    node.IsWord = true;
}

bool Contains(string word)
{
    var node = root;
    foreach (var letter in word)
    {
        if (!node.Next.TryGetValue(letter, out var child)) return false;
        node = child;
    }
    return node.IsWord;
}

class Node
{
    public Dictionary<char, Node> Next = new();
    public bool IsWord;
}`,
      output: `cat: True
car: False
cart: True
dog: False`,
    },
    { type: 'h', text: { en: 'Example 2: Word or only a prefix?', gu: 'ઉદાહરણ 2: Word છે કે ફક્ત prefix?' } },
    {
      type: 'p',
      text: {
        en: 'One `Find` method walks the path. The result tells three cases apart. Each check is O(L).',
        gu: 'એક `Find` method રસ્તા પર ચાલે છે. પરિણામ ત્રણ સ્થિતિ જુદી પાડે છે. દરેક check O(L) છે.',
      },
    },
    {
      type: 'code',
      code: `var root = new Node();
foreach (var word in new[] { "apple", "app", "banana" })
{
    var node = root;
    foreach (var c in word)
    {
        node.Next.TryAdd(c, new Node());
        node = node.Next[c];
    }
    node.IsWord = true;
}

foreach (var text in new[] { "app", "ban", "cat" })
{
    var node = Find(text);
    var answer = node == null ? "nothing" : node.IsWord ? "a word" : "only a prefix";
    Console.WriteLine($"{text}: {answer}");
}

Node? Find(string text)
{
    Node? node = root;
    foreach (var c in text)
    {
        node = node.Next.GetValueOrDefault(c);
        if (node == null) return null;
    }
    return node;
}

class Node
{
    public Dictionary<char, Node> Next = new();
    public bool IsWord;
}`,
      output: `app: a word
ban: only a prefix
cat: nothing`,
    },
    { type: 'h', text: { en: 'Example 3: Auto-complete', gu: 'ઉદાહરણ 3: Auto-complete' } },
    {
      type: 'p',
      text: {
        en: 'Walk to the prefix, then collect every word below it. A `SortedDictionary` keeps the suggestions in alphabetical order. The time is O(L) plus the size of the part we collect.',
        gu: 'Prefix સુધી ચાલો, પછી તેની નીચેના બધા words ભેગા કરો. `SortedDictionary` suggestions ને alphabet ક્રમમાં રાખે છે. Time O(L) વત્તા ભેગા કરાતા ભાગનું કદ.',
      },
    },
    {
      type: 'code',
      code: `var trie = new Trie();
foreach (var city in new[] { "surat", "surendranagar", "sidhpur", "vadodara", "surajpur" })
{
    trie.Add(city);
}

Console.WriteLine(string.Join(", ", trie.Suggest("sur")));
Console.WriteLine(string.Join(", ", trie.Suggest("va")));
Console.WriteLine($"Matches for x: {trie.Suggest("x").Count}");

class Node
{
    public SortedDictionary<char, Node> Next = new();
    public bool IsWord;
}

class Trie
{
    private readonly Node root = new();

    public void Add(string word)
    {
        var node = root;
        foreach (var c in word)
        {
            if (!node.Next.ContainsKey(c)) node.Next[c] = new Node();
            node = node.Next[c];
        }
        node.IsWord = true;
    }

    public List<string> Suggest(string prefix)
    {
        var found = new List<string>();
        var node = root;
        foreach (var c in prefix)
        {
            if (!node.Next.TryGetValue(c, out var child)) return found;
            node = child;
        }
        Collect(node, prefix, found);
        return found;
    }

    private void Collect(Node node, string text, List<string> found)
    {
        if (node.IsWord) found.Add(text);
        foreach (var pair in node.Next)
        {
            Collect(pair.Value, text + pair.Key, found);
        }
    }
}`,
      output: `surajpur, surat, surendranagar
vadodara
Matches for x: 0`,
    },
    { type: 'h', text: { en: 'Example 4: Count words with a prefix', gu: 'ઉદાહરણ 4: Prefix વાળા words ગણો' } },
    {
      type: 'p',
      text: {
        en: 'Store a counter in each node and increase it while adding. Then "how many words start with this?" is answered in O(L), without visiting the words.',
        gu: 'દરેક node માં counter રાખો અને ઉમેરતી વખતે વધારો. પછી "આનાથી કેટલા words શરૂ થાય?" નો જવાબ words જોયા વગર O(L) માં મળે છે.',
      },
    },
    {
      type: 'code',
      code: `var root = new Node();
string[] searches = { "phone", "phone cover", "photo frame", "pen", "pencil box" };

foreach (var search in searches)
{
    var node = root;
    foreach (var c in search)
    {
        node.Next.TryAdd(c, new Node());
        node = node.Next[c];
        node.Count++;
    }
}

foreach (var prefix in new[] { "p", "ph", "pho", "pen", "tv" })
{
    Console.WriteLine($"{prefix}: {CountOf(prefix)}");
}

int CountOf(string prefix)
{
    var node = root;
    foreach (var c in prefix)
    {
        if (!node.Next.TryGetValue(c, out var child)) return 0;
        node = child;
    }
    return node.Count;
}

class Node
{
    public Dictionary<char, Node> Next = new();
    public int Count;
}`,
      output: `p: 5
ph: 3
pho: 3
pen: 2
tv: 0`,
    },
    { type: 'h', text: { en: 'Example 5: Longest matching phone code', gu: 'ઉદાહરણ 5: સૌથી લાંબો phone code match' } },
    {
      type: 'p',
      text: {
        en: 'A telecom system picks a rate by the **longest** prefix of the number. We walk the digits and remember the last node that had a rate. It is O(L), no matter how many codes are stored.',
        gu: 'Telecom system number ના **સૌથી લાંબા** prefix પ્રમાણે rate પસંદ કરે છે. આપણે digits પર ચાલીએ છીએ અને rate વાળો છેલ્લો node યાદ રાખીએ છીએ. કેટલા પણ codes હોય, તે O(L) છે.',
      },
    },
    {
      type: 'code',
      code: `var root = new Node();
Add("91", "India");
Add("9179", "India - Gujarat plan");
Add("1", "USA and Canada");
Add("44", "United Kingdom");

foreach (var number in new[] { "917900000000", "912200000000", "442000000000", "810000000000" })
{
    Console.WriteLine($"{number}: {Lookup(number)}");
}

void Add(string code, string plan)
{
    var node = root;
    foreach (var digit in code)
    {
        node.Next.TryAdd(digit, new Node());
        node = node.Next[digit];
    }
    node.Plan = plan;
}

string Lookup(string number)
{
    var node = root;
    var best = "no plan";

    foreach (var digit in number)
    {
        if (!node.Next.TryGetValue(digit, out var child)) break;
        node = child;
        best = node.Plan ?? best;
    }

    return best;
}

class Node
{
    public Dictionary<char, Node> Next = new();
    public string? Plan;
}`,
      output: `917900000000: India - Gujarat plan
912200000000: India
442000000000: United Kingdom
810000000000: no plan`,
    },
    {
      type: 'tip',
      text: {
        en: 'The word "prefix" in a problem is a strong hint to use a trie.',
        gu: 'Problem માં "prefix" શબ્દ આવે તો trie વાપરવાનો મજબૂત સંકેત છે.',
      },
    },
  ],
  questions: [],
};

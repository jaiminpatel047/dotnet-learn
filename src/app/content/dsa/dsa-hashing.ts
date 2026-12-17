import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-hashing',
  title: { en: 'Hashing', gu: 'Hashing' },
  summary: {
    en: 'Find a value almost instantly by turning its key into a position.',
    gu: 'Key ને સ્થાનમાં ફેરવીને value લગભગ તરત શોધો.',
  },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Hashing** turns a key, such as a name, into a number. That number picks a **bucket** where the value is kept. In C#, `Dictionary<TKey, TValue>` stores key and value pairs, and `HashSet<T>` stores unique values.',
        gu: '**Hashing** એક key ને, જેમ કે નામને, નંબરમાં ફેરવે છે. તે નંબર એક **bucket** પસંદ કરે છે જ્યાં value રહે છે. C# માં `Dictionary<TKey, TValue>` key અને value ની જોડી રાખે છે, અને `HashSet<T>` ફક્ત અલગ-અલગ values રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Searching a list one by one is O(n). A hash table finds a key in **O(1) on average**, whether it holds ten items or ten lakh.',
        gu: 'યાદીમાં એક-એક કરીને શોધવું O(n) છે. Hash table માં key **સરેરાશ O(1)** માં મળે છે, ભલે દસ items હોય કે દસ લાખ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a school office, files are kept in drawers by the first letter of the name. To find Meera you open only the M drawer, not every drawer. If many names start with M, that drawer gets crowded.',
        gu: 'School ની office માં files નામના પહેલા અક્ષર પ્રમાણે ખાનામાં રાખે છે. Meera ની file માટે ફક્ત M નું ખાનું ખોલો, બધાં નહીં. M થી શરૂ થતાં નામ ઘણાં હોય તો તે ખાનું ભરાઈ જાય.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A **hash function** turns the key into a number.', gu: '**Hash function** key ને નંબરમાં ફેરવે છે.' },
        { en: 'The remainder after dividing by the number of buckets gives the bucket.', gu: 'Buckets ની સંખ્યા વડે ભાગતાં જે શેષ વધે તે bucket બતાવે છે.' },
        { en: 'Two keys can land in the same bucket. This is a **collision**, and the table keeps both and compares the keys.', gu: 'બે keys એક જ bucket માં આવી શકે. તેને **collision** કહે છે. Table બંને રાખે છે અને keys સરખાવે છે.' },
        { en: 'With many collisions, the worst case is O(n). A good hash function makes this rare.', gu: 'બહુ collisions થાય તો worst case O(n) થાય. સારું hash function આવું ભાગ્યે જ થવા દે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for lookup by key, counting, and finding duplicates. It costs extra memory: O(n) space.', gu: 'Key થી શોધવા, ગણતરી કરવા અને duplicates શોધવા વાપરો. તેમાં વધારાની memory લાગે છે: O(n) space.' },
        { en: 'Reading a missing key with `dict[key]` throws `KeyNotFoundException`. Use `TryGetValue`.', gu: 'ન હોય તેવી key `dict[key]` થી વાંચશો તો `KeyNotFoundException` આવે. `TryGetValue` વાપરો.' },
        { en: 'Do not depend on the order of items in a `Dictionary`. If you need sorted keys, use `SortedDictionary`.', gu: '`Dictionary` માં items ના ક્રમ પર આધાર ન રાખો. Sort કરેલી keys જોઈતી હોય તો `SortedDictionary` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Dictionary basics', gu: 'ઉદાહરણ 1: Dictionary ની શરૂઆત' } },
    {
      type: 'p',
      text: {
        en: 'Adding, updating and reading by key are all O(1) on average.',
        gu: 'Key થી ઉમેરવું, બદલવું અને વાંચવું બધું સરેરાશ O(1) છે.',
      },
    },
    {
      type: 'code',
      code: `var ages = new Dictionary<string, int>
{
    ["Asha"] = 21,
    ["Ravi"] = 24
};

ages["Meera"] = 19;
ages["Ravi"] = 25;

Console.WriteLine(ages["Ravi"]);
Console.WriteLine(ages.Count);

if (ages.TryGetValue("Kiran", out int age))
{
    Console.WriteLine(age);
}
else
{
    Console.WriteLine("Kiran not found");
}`,
      output: `25
3
Kiran not found`,
    },
    { type: 'h', text: { en: 'Example 2: Find duplicates with HashSet', gu: 'ઉદાહરણ 2: HashSet થી duplicates શોધો' } },
    {
      type: 'p',
      text: {
        en: '`Add` returns `false` when the value is already present. Time is **O(n)** and space is **O(n)**. Comparing every pair would be O(n²).',
        gu: 'Value પહેલેથી હોય તો `Add` `false` પાછું આપે છે. Time **O(n)** અને space **O(n)**. દરેક જોડી સરખાવવી O(n²) થાય.',
      },
    },
    {
      type: 'code',
      code: `int[] rolls = { 4, 9, 2, 4, 7, 9 };
var seen = new HashSet<int>();

foreach (int roll in rolls)
{
    if (!seen.Add(roll))
    {
        Console.WriteLine($"Duplicate: {roll}");
    }
}

Console.WriteLine($"Unique count: {seen.Count}");`,
      output: `Duplicate: 4
Duplicate: 9
Unique count: 4`,
    },
    { type: 'h', text: { en: 'Example 3: First letter that does not repeat', gu: 'ઉદાહરણ 3: પહેલો ન દોહરાતો અક્ષર' } },
    {
      type: 'p',
      text: {
        en: 'First count every letter, then read the word again in order. Two passes are still **O(n)** time.',
        gu: 'પહેલાં દરેક અક્ષર ગણો, પછી શબ્દ ફરી ક્રમમાં વાંચો. બે વાર ફરવું પણ **O(n)** time જ છે.',
      },
    },
    {
      type: 'code',
      code: `string word = "swiss";
var counts = new Dictionary<char, int>();

foreach (char c in word)
{
    counts[c] = counts.GetValueOrDefault(c) + 1;
}

foreach (char c in word)
{
    if (counts[c] == 1)
    {
        Console.WriteLine($"First unique: {c}");
        break;
    }
}`,
      output: `First unique: w`,
    },
    { type: 'h', text: { en: 'Example 4: Build tiny buckets yourself', gu: 'ઉદાહરણ 4: નાના buckets જાતે બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'This toy hash adds the character codes and takes the remainder by 4. `ab` and `ba` have the same total, so they collide. Real hash functions mix the bits much better.',
        gu: 'આ રમકડા જેવું hash characters ના code ઉમેરીને 4 વડે શેષ લે છે. `ab` અને `ba` નો સરવાળો સરખો છે, એટલે collision થાય છે. સાચાં hash functions bits ને ઘણી સારી રીતે ભેળવે છે.',
      },
    },
    {
      type: 'code',
      code: `var buckets = new List<string>[4];

for (int i = 0; i < buckets.Length; i++)
{
    buckets[i] = new List<string>();
}

foreach (string key in new[] { "ab", "ba", "cat", "dog" })
{
    int index = Hash(key);
    buckets[index].Add(key);
    Console.WriteLine($"{key} goes to bucket {index}");
}

Console.WriteLine($"Bucket 3 holds: {string.Join(", ", buckets[3])}");

int Hash(string key)
{
    return key.Sum(c => c) % 4;
}`,
      output: `ab goes to bucket 3
ba goes to bucket 3
cat goes to bucket 0
dog goes to bucket 2
Bucket 3 holds: ab, ba`,
    },
    { type: 'h', text: { en: 'Example 5: Two items that fit a gift budget', gu: 'ઉદાહરણ 5: Gift ના budget માં બેસતી બે items' } },
    {
      type: 'p',
      text: {
        en: 'Find two prices that add up exactly to the budget. For each price we ask: have we already seen the missing amount? Time **O(n)**, space **O(n)**.',
        gu: 'બે એવી કિંમત શોધો જેનો સરવાળો બરાબર budget થાય. દરેક કિંમત વખતે પૂછીએ: ખૂટતી રકમ પહેલાં જોઈ છે? Time **O(n)**, space **O(n)**.',
      },
    },
    {
      type: 'code',
      code: `string[] items = { "Pen", "Book", "Bag", "Bottle" };
int[] prices = { 50, 250, 600, 350 };
int budget = 600;

var seen = new Dictionary<int, int>();

for (int i = 0; i < prices.Length; i++)
{
    int needed = budget - prices[i];

    if (seen.TryGetValue(needed, out int j))
    {
        Console.WriteLine($"{items[j]} + {items[i]} = {budget}");
        break;
    }

    seen[prices[i]] = i;
}`,
      output: `Book + Bottle = 600`,
    },
    {
      type: 'tip',
      text: {
        en: 'When you see a loop inside a loop that is only searching for something, try a `Dictionary` or `HashSet`.',
        gu: 'ફક્ત કંઈક શોધવા માટે loop ની અંદર loop દેખાય, તો `Dictionary` કે `HashSet` અજમાવો.',
      },
    },
  ],
  questions: [],
};

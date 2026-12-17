import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-bloom-filters',
  title: { en: 'Bloom Filters', gu: 'Bloom Filters' },
  summary: { en: 'A very small structure that can say "definitely not here" or "maybe here".', gu: 'ખૂબ નાનું માળખું, જે કહી શકે કે "ચોક્કસ નથી" અથવા "કદાચ છે".' },
  difficulty: 'Hard',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **Bloom filter** remembers a set of items using only an array of bits. It does not store the items. It answers one question: "have I seen this?"',
        gu: '**Bloom filter** ફક્ત bits ના array થી items ના સમૂહને યાદ રાખે છે. તે items સાચવતું નથી. તે એક પ્રશ્નનો જવાબ આપે છે: "મેં આ જોયું છે?"',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Keeping millions of names in memory is expensive, and asking the database for things that do not exist wastes work. A Bloom filter rejects most of those questions using about 10 bits per item for a 1% error rate.',
        gu: 'લાખો નામ memory માં રાખવા મોંઘું છે અને અસ્તિત્વમાં ન હોય તેવી વસ્તુઓ database ને પૂછવી વ્યર્થ છે. 1% error rate માટે item દીઠ લગભગ 10 bits વાપરીને Bloom filter આવા મોટાભાગના પ્રશ્નો ત્યાં જ અટકાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A watchman remembers only that visitors wore "something red and a cap". If you have neither, you surely did not visit. If you have both, maybe you did, or maybe two other visitors together made that memory.',
        gu: 'ચોકીદાર ફક્ત એટલું યાદ રાખે છે કે મુલાકાતીઓએ "કંઈક લાલ અને ટોપી" પહેરી હતી. તમારી પાસે તે ન હોય તો તમે ચોક્કસ આવ્યા નથી. બંને હોય તો કદાચ આવ્યા હો, અથવા બીજા બે મુલાકાતીઓએ મળીને તે યાદ બનાવી હોય.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Start with `m` bits, all 0.', gu: '`m` bits લો, બધા 0.' },
        { en: '**Add**: pass the item through `k` hash functions and set those `k` bits to 1.', gu: '**Add**: item ને `k` hash functions માંથી પસાર કરો અને તે `k` bits ને 1 કરો.' },
        { en: '**Check**: if any of those bits is 0, the item was never added. If all are 1, it was probably added.', gu: '**Check**: તેમાંથી કોઈ પણ bit 0 હોય તો item કદી ઉમેરાઈ નથી. બધા 1 હોય તો કદાચ ઉમેરાઈ છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Answer', gu: 'જવાબ' },
        { en: 'Can it be wrong?', gu: 'ખોટો હોઈ શકે?' },
      ],
      rows: [
        [{ en: 'Not present', gu: 'નથી' }, { en: 'No. There are no false negatives.', gu: 'ના. False negative થતા નથી.' }],
        [{ en: 'Maybe present', gu: 'કદાચ છે' }, { en: 'Yes. This is a **false positive**.', gu: 'હા. તેને **false positive** કહે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'To skip disk or database reads for keys that do not exist. Many storage engines do this.', gu: 'અસ્તિત્વમાં ન હોય તેવી keys માટે disk કે database read ટાળવા. ઘણા storage engines આમ કરે છે.' },
        { en: 'To avoid processing the same web address twice in a crawler, when missing a few is acceptable.', gu: 'Crawler માં એક જ web address બે વાર process ન કરવા, જ્યારે થોડા છૂટી જાય તે ચાલે.' },
        { en: 'Redis offers it with the `BF.ADD` and `BF.EXISTS` commands.', gu: 'Redis તેને `BF.ADD` અને `BF.EXISTS` commands થી આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Treating "maybe" as "yes". Always confirm with the real data when the answer matters.', gu: '"કદાચ" ને "હા" ગણવું. જવાબ મહત્ત્વનો હોય તો અસલ data થી ખાતરી કરો.' },
        { en: 'Trying to delete an item by clearing bits. Those bits may belong to other items too. A counting Bloom filter is needed for that.', gu: 'Bits સાફ કરીને item delete કરવાનો પ્રયાસ. એ bits બીજી items ના પણ હોઈ શકે. તેના માટે counting Bloom filter જોઈએ.' },
        { en: 'Adding far more items than planned. The bits fill up and almost every answer becomes "maybe".', gu: 'ધાર્યા કરતાં ઘણી વધુ items ઉમેરવી. Bits ભરાઈ જાય છે અને લગભગ દરેક જવાબ "કદાચ" થઈ જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Follow the bits', gu: 'ઉદાહરણ 1: Bits ને અનુસરો' } },
    {
      type: 'p',
      text: {
        en: 'A small picture with 10 bits and 2 hash functions. The positions are chosen for illustration.',
        gu: '10 bits અને 2 hash functions વાળું નાનું ચિત્ર. સ્થાનો સમજાવવા માટે પસંદ કર્યા છે.',
      },
    },
    {
      type: 'code',
      code: `position    0 1 2 3 4 5 6 7 8 9

empty       0 0 0 0 0 0 0 0 0 0
add "cat"   0 1 0 0 0 0 1 0 0 0    hashes -> 1, 6
add "dog"   0 1 0 1 0 0 1 0 1 0    hashes -> 3, 8

check "cow"   hashes -> 1, 4   bit 4 is 0  -> definitely not present
check "hen"   hashes -> 6, 8   both are 1  -> maybe present (false positive)`,
    },
    { type: 'h', text: { en: 'Example 2: A Bloom filter in C#', gu: 'ઉદાહરણ 2: C# માં Bloom filter' } },
    {
      type: 'p',
      text: {
        en: 'We use our own FNV-style hash, because `string.GetHashCode()` gives a different value in every run.',
        gu: 'આપણે પોતાનું FNV પ્રકારનું hash વાપરીએ છીએ, કારણ કે `string.GetHashCode()` દરેક run માં અલગ value આપે છે.',
      },
    },
    {
      type: 'code',
      code: `var bits = new bool[64];

foreach (string name in new[] { "asha", "ravi", "meera" })
{
    foreach (int position in Positions(name))
    {
        bits[position] = true;
    }
}

foreach (string name in new[] { "asha", "ravi", "kiran" })
{
    bool maybe = Positions(name).All(p => bits[p]);
    Console.WriteLine($"{name}: {(maybe ? "maybe present" : "definitely not")}");
}

IEnumerable<int> Positions(string text)
{
    for (int seed = 1; seed <= 3; seed++)
    {
        uint hash = 2166136261 + (uint)seed * 1000003;
        foreach (char c in text)
        {
            hash = (hash ^ c) * 16777619;
        }
        yield return (int)((hash ^ (hash >> 16)) % (uint)bits.Length);
    }
}`,
      output: `asha: maybe present
ravi: maybe present
kiran: definitely not`,
    },
    {
      type: 'p',
      text: {
        en: 'Adding and checking take `O(k)` time, and memory stays `O(m)` bits however long the names are.',
        gu: 'Add અને check માં `O(k)` સમય લાગે છે, અને નામ ગમે તેટલાં લાંબાં હોય memory `O(m)` bits જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Measure false positives', gu: 'ઉદાહરણ 3: False positive માપો' } },
    {
      type: 'p',
      text: {
        en: 'We add 1000 keys, then ask about 10000 keys that were never added, with a small and a large filter.',
        gu: '1000 keys ઉમેરીએ છીએ, પછી કદી ન ઉમેરેલી 10000 keys વિશે નાના અને મોટા filter ને પૂછીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `foreach (int size in new[] { 4_000, 10_000, 20_000 })
{
    var bits = new bool[size];

    for (int i = 0; i < 1000; i++)
    {
        foreach (int p in Positions($"user-{i}", size)) bits[p] = true;
    }

    int falsePositives = 0;
    for (int i = 0; i < 10_000; i++)
    {
        if (Positions($"guest-{i}", size).All(p => bits[p])) falsePositives++;
    }

    Console.WriteLine($"{size / 1000,2} bits per key: {falsePositives / 100.0:F1}% false positives");
}

IEnumerable<int> Positions(string text, int size)
{
    ulong hash = 14695981039346656037;
    foreach (char c in text)
    {
        hash = (hash ^ c) * 1099511628211;
    }
    hash ^= hash >> 33;
    hash *= 0xff51afd7ed558ccd;
    hash ^= hash >> 33;

    uint first = (uint)hash;
    uint second = (uint)(hash >> 32) | 1;

    for (uint i = 0; i < 3; i++)
    {
        yield return (int)((first + i * second) % (uint)size);
    }
}`,
      output: ` 4 bits per key: 14.4% false positives
10 bits per key: 1.8% false positives
20 bits per key: 0.3% false positives`,
    },
    {
      type: 'p',
      text: {
        en: 'More bits per key means fewer false positives. Here two numbers from one hash are combined to make 3 positions.',
        gu: 'Key દીઠ વધુ bits એટલે ઓછા false positive. અહીં એક hash ના બે numbers ભેગા કરીને 3 સ્થાન બનાવ્યા છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Choose the size', gu: 'ઉદાહરણ 4: કદ નક્કી કરો' } },
    {
      type: 'p',
      text: {
        en: 'For `n` items and a wanted error rate `p`, the standard formulas are `m = -n ln(p) / (ln 2)^2` bits and `k = (m / n) ln 2` hash functions.',
        gu: '`n` items અને જોઈતા error rate `p` માટે પ્રમાણભૂત સૂત્રો છે: `m = -n ln(p) / (ln 2)^2` bits અને `k = (m / n) ln 2` hash functions.',
      },
    },
    {
      type: 'code',
      code: `int n = 1_000_000;

foreach (double p in new[] { 0.1, 0.01, 0.001 })
{
    double m = -n * Math.Log(p) / (Math.Log(2) * Math.Log(2));
    int k = (int)Math.Round(m / n * Math.Log(2));
    Console.WriteLine($"error {p * 100}%: {m / 8 / 1024 / 1024:F2} MB, {k} hashes");
}`,
      output: `error 10%: 0.57 MB, 3 hashes
error 1%: 1.14 MB, 7 hashes
error 0.1%: 1.71 MB, 10 hashes`,
    },
    {
      type: 'p',
      text: {
        en: 'A million items with a 1% error rate fit in a little over 1 MB, far less than storing the strings themselves.',
        gu: '1% error rate સાથે દસ લાખ items 1 MB થી થોડી વધુ જગ્યામાં સમાય છે, જે strings સાચવવા કરતાં ઘણી ઓછી છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Protect the database', gu: 'ઉદાહરણ 5: Database ને બચાવો' } },
    {
      type: 'p',
      text: {
        en: 'Requests for ids that do not exist pass through a cache and hit the database. This is called **cache penetration**. A filter of real ids stops most of them.',
        gu: 'અસ્તિત્વમાં ન હોય તેવા ids ની requests cache માંથી પસાર થઈ database પર પહોંચે છે. આને **cache penetration** કહે છે. અસલ ids નું filter મોટાભાગની રોકી દે છે.',
      },
    },
    {
      type: 'code',
      code: `var database = Enumerable.Range(1, 1000).ToDictionary(id => id, id => $"product {id}");
var bits = new bool[8_192];

foreach (int id in database.Keys)
{
    foreach (int p in Positions(id)) bits[p] = true;
}

int databaseCalls = 0;
int found = 0;

for (int id = 901; id <= 2000; id++)
{
    if (!Positions(id).All(p => bits[p])) continue;

    databaseCalls++;
    if (database.ContainsKey(id)) found++;
}

Console.WriteLine("Requests: 1100");
Console.WriteLine($"Real products found: {found}");
Console.WriteLine($"Useless database calls: {databaseCalls - found}");

IEnumerable<int> Positions(int id)
{
    ulong hash = (ulong)id * 0x9E3779B97F4A7C15;
    for (int i = 0; i < 4; i++)
    {
        yield return (int)((hash >> (i * 13)) & 8191);
    }
}`,
      output: `Requests: 1100
Real products found: 100
Useless database calls: 9`,
    },
    {
      type: 'p',
      text: {
        en: 'Of the 1000 ids that do not exist, only 9 got through to the database. Those are the false positives, and the database still gives the correct answer for them.',
        gu: 'અસ્તિત્વમાં ન હોય તેવા 1000 ids માંથી ફક્ત 9 database સુધી પહોંચ્યા. એ false positive છે, અને database તેમના માટે પણ સાચો જવાબ જ આપે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Use a Bloom filter only where a "maybe" costs a little extra work and never a wrong result.',
        gu: 'Bloom filter ત્યાં જ વાપરો જ્યાં "કદાચ" થી થોડું વધારાનું કામ થાય પણ ખોટું પરિણામ કદી ન આવે.',
      },
    },
  ],
  questions: [],
};

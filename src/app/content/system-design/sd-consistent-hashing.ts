import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-consistent-hashing',
  title: { en: 'Consistent Hashing', gu: 'Consistent Hashing' },
  summary: { en: 'Spread keys over servers so that adding or removing a server moves only a few keys.', gu: 'Keys ને servers પર એવી રીતે વહેંચો કે server ઉમેરતાં કે કાઢતાં થોડી જ keys ખસે.' },
  difficulty: 'Hard',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **hash** turns a key such as `user:42` into a number. In **consistent hashing** we imagine the numbers on a circle called the **ring**. Servers are placed on the ring, and a key belongs to the first server found moving clockwise.',
        gu: '**Hash** `user:42` જેવી key ને number માં ફેરવે છે. **Consistent hashing** માં numbers ને એક વર્તુળ પર કલ્પીએ છીએ જેને **ring** કહે છે. Servers ring પર ગોઠવાય છે, અને key ઘડિયાળની દિશામાં પહેલા મળતા server ની ગણાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The simple formula `hash % serverCount` changes the answer for most keys when the count changes. For a cache that means a flood of misses. On a ring, only the keys near the changed server move.',
        gu: 'સરળ સૂત્ર `hash % serverCount` માં server ની સંખ્યા બદલાય ત્યારે મોટાભાગની keys નો જવાબ બદલાય છે. Cache માટે એટલે misses નું પૂર. Ring માં ફક્ત બદલાયેલા server ની આસપાસની keys ખસે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of water stalls along a circular walking track. You walk forward and drink at the first stall you meet. If one stall closes, only its visitors walk on to the next stall.',
        gu: 'ગોળ walking track પર પાણીના stalls વિચારો. તમે આગળ ચાલો અને પહેલા મળતા stall પર પાણી પીઓ. એક stall બંધ થાય તો ફક્ત તેના લોકો આગળના stall સુધી જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Virtual nodes', gu: 'Virtual nodes' } },
    {
      type: 'p',
      text: {
        en: 'With one point per server, the gaps on the ring are very uneven. So each server gets many points, called **virtual nodes**. The load becomes more even, and a removed server shares its keys among many others. A stronger server can get more points.',
        gu: 'Server દીઠ એક જ point હોય તો ring પરનાં ગાળા બહુ અસમાન રહે છે. એટલે દરેક server ને ઘણા points અપાય છે, જેને **virtual nodes** કહે છે. ભાર વધુ સમાન બને છે, અને કાઢેલા server ની keys ઘણા servers માં વહેંચાય છે. મજબૂત server ને વધુ points આપી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Where it is used', gu: 'તે ક્યાં વપરાય છે' } },
    {
      type: 'list',
      items: [
        { en: 'Distributed caches, to pick the cache server for a key.', gu: 'Distributed cache માં key માટે cache server પસંદ કરવા.' },
        { en: 'Distributed databases, to place data on nodes.', gu: 'Distributed database માં data ને nodes પર મૂકવા.' },
        { en: 'Redis Cluster uses a related idea: 16384 fixed **hash slots** that are assigned to nodes.', gu: 'Redis Cluster તેને મળતો વિચાર વાપરે છે: 16384 નક્કી **hash slots** જે nodes ને સોંપાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `string.GetHashCode()` in .NET. Its value changes on every run, so different servers disagree.', gu: '.NET માં `string.GetHashCode()` વાપરવું. તેની value દરેક run માં બદલાય છે, એટલે servers સંમત થતા નથી.' },
        { en: 'Too few virtual nodes, which leaves one server with much more load.', gu: 'બહુ ઓછા virtual nodes, જેથી એક server પર ઘણો વધુ ભાર રહે.' },
        { en: 'Expecting it to fix a **hot key**. One very popular key still lives on one server.', gu: 'તેનાથી **hot key** ઉકેલાશે એમ માનવું. એક બહુ લોકપ્રિય key તો એક જ server પર રહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The ring', gu: 'ઉદાહરણ 1: Ring' } },
    {
      type: 'p',
      text: {
        en: 'A small ring with positions 0 to 99. Each key goes clockwise to the next server.',
        gu: '0 થી 99 સ્થાન વાળી નાની ring. દરેક key ઘડિયાળની દિશામાં આગળના server પર જાય છે.',
      },
    },
    {
      type: 'code',
      code: `                  0
            .-----------.
     C (80)/             \\ A (20)
          |               |
          |               |
           \\             /
            '-----------'
                 B (50)

 key at 10 -> A      key at 35 -> B
 key at 60 -> C      key at 90 -> A  (wraps past 0)`,
    },
    { type: 'h', text: { en: 'Example 2: Find the server', gu: 'ઉદાહરણ 2: Server શોધો' } },
    {
      type: 'p',
      text: {
        en: 'Take the first position that is not smaller than the key. If there is none, wrap around to the first server.',
        gu: 'Key કરતાં નાનું ન હોય તેવું પહેલું સ્થાન લો. ન મળે તો ફરીને પહેલા server પર જાઓ.',
      },
    },
    {
      type: 'code',
      code: `var ring = new SortedList<int, string> { [20] = "A", [50] = "B", [80] = "C" };

string Find(int keyPosition)
{
    foreach (var (position, server) in ring)
    {
        if (position >= keyPosition)
        {
            return server;
        }
    }

    return ring.Values[0];
}

foreach (var key in new[] { 10, 35, 60, 90 })
{
    Console.WriteLine($"key {key} -> {Find(key)}");
}`,
      output: `key 10 -> A
key 35 -> B
key 60 -> C
key 90 -> A`,
    },
    { type: 'h', text: { en: 'Example 3: Add a server', gu: 'ઉદાહરણ 3: Server ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'Server D joins at position 35. Only the keys between 20 and 35 change their owner.',
        gu: 'Server D સ્થાન 35 પર જોડાય છે. ફક્ત 20 અને 35 વચ્ચેની keys નો માલિક બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `var before = new[] { (20, "A"), (50, "B"), (80, "C") };
var after = new[] { (20, "A"), (35, "D"), (50, "B"), (80, "C") };

string Find((int Position, string Name)[] ring, int key)
{
    var match = ring.FirstOrDefault(s => s.Position >= key);
    return match.Name ?? ring[0].Name;
}

var moved = Enumerable.Range(0, 100).Count(key => Find(before, key) != Find(after, key));
Console.WriteLine($"{moved} of 100 keys moved");`,
      output: `15 of 100 keys moved`,
    },
    { type: 'h', text: { en: 'Example 4: A ring with virtual nodes', gu: 'ઉદાહરણ 4: Virtual nodes વાળી ring' } },
    {
      type: 'p',
      text: {
        en: 'We use a stable hash made from SHA256 and give each server many points. Then we remove one server and check which keys moved.',
        gu: 'આપણે SHA256 માંથી બનેલો સ્થિર hash વાપરીએ છીએ અને દરેક server ને ઘણા points આપીએ છીએ. પછી એક server કાઢીને તપાસીએ કે કઈ keys ખસી.',
      },
    },
    {
      type: 'code',
      code: `using System.Security.Cryptography;
using System.Text;

uint Hash(string text) => BitConverter.ToUInt32(SHA256.HashData(Encoding.UTF8.GetBytes(text)));

(uint Position, string Server)[] Build(params string[] servers) =>
    servers.SelectMany(s => Enumerable.Range(0, 100).Select(i => (Hash($"{s}#{i}"), s)))
           .OrderBy(point => point.Item1)
           .ToArray();

string Find((uint Position, string Server)[] ring, string key)
{
    var hash = Hash(key);
    var match = ring.FirstOrDefault(p => p.Position >= hash);
    return match.Server ?? ring[0].Server;
}

var three = Build("A", "B", "C");
var two = Build("A", "B");
var keys = Enumerable.Range(1, 1000).Select(i => $"user:{i}").ToList();

var onC = keys.Count(k => Find(three, k) == "C");
var moved = keys.Count(k => Find(three, k) != Find(two, k));

Console.WriteLine($"Keys on C: {onC}");
Console.WriteLine($"Keys moved after removing C: {moved}");`,
      output: `Keys on C: 373
Keys moved after removing C: 373`,
    },
    {
      type: 'p',
      text: {
        en: 'The two numbers are equal: only the keys of the removed server moved. Keys on A and B stayed where they were.',
        gu: 'બંને આંકડા સરખા છે: ફક્ત કાઢેલા server ની keys ખસી. A અને B ની keys ત્યાં જ રહી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Hash slots in Redis Cluster', gu: 'ઉદાહરણ 5: Redis Cluster ના hash slots' } },
    {
      type: 'p',
      text: {
        en: 'These are sample commands for a cluster. Redis computes a slot for each key. A part in `{ }` called a **hash tag** keeps related keys in the same slot.',
        gu: 'આ cluster માટેના નમૂના commands છે. Redis દરેક key નો slot ગણે છે. `{ }` માંનો ભાગ, જેને **hash tag** કહે છે, સંબંધિત keys ને એક જ slot માં રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `# which slot does a key belong to?
CLUSTER KEYSLOT user:42

# only the text inside { } is hashed, so both give the same slot
CLUSTER KEYSLOT {user:42}:cart
CLUSTER KEYSLOT {user:42}:orders

# which node owns which slots
CLUSTER SLOTS`,
    },
    {
      type: 'tip',
      text: {
        en: 'You rarely write this yourself in production. Learn it to understand what your cache or database does when nodes change.',
        gu: 'Production માં તમે આ ભાગ્યે જ જાતે લખશો. Nodes બદલાય ત્યારે તમારું cache કે database શું કરે છે તે સમજવા આ શીખો.',
      },
    },
  ],
  questions: [],
};

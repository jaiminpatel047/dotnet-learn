import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'memory-garbage-collection',
  title: { en: 'Memory and garbage collection', gu: 'Memory અને garbage collection' },
  summary: {
    en: 'Learn where your data lives and who cleans it up.',
    gu: 'તમારો data ક્યાં રહે છે અને તેને કોણ સાફ કરે છે તે શીખો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'A running program keeps its data in memory. Two important areas are the **stack** and the **heap**. The stack is like a pile of plates: the last plate put on top is removed first. The heap is like a big store room where things stay as long as someone needs them.',
        gu: 'ચાલતો program પોતાનો data memory માં રાખે છે. બે મુખ્ય ભાગ છે: **stack** અને **heap**. Stack થાળીઓની થપ્પી જેવો છે: છેલ્લે મૂકેલી થાળી પહેલાં ઊંચકાય. Heap મોટા સ્ટોર રૂમ જેવો છે, જ્યાં વસ્તુ કોઈને જરૂર હોય ત્યાં સુધી પડી રહે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Stack', gu: 'Stack' },
        { en: 'Heap', gu: 'Heap' },
      ],
      rows: [
        [
          { en: 'Holds method calls and local values.', gu: 'Method call અને local values રાખે.' },
          { en: 'Holds objects made from classes.', gu: 'Class માંથી બનેલા objects રાખે.' },
        ],
        [
          { en: 'Cleared as soon as the method ends.', gu: 'Method પૂરી થાય કે તરત ખાલી થાય.' },
          { en: 'Cleared later by the garbage collector.', gu: 'પછીથી garbage collector સાફ કરે.' },
        ],
        [
          { en: 'Very fast and small.', gu: 'ખૂબ ઝડપી અને નાનો.' },
          { en: 'Bigger, but cleaning has a cost.', gu: 'મોટો, પણ સફાઈનો ખર્ચ થાય.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Value types and reference types', gu: 'Value types અને reference types' } },
    {
      type: 'p',
      text: {
        en: 'A **value type** such as `int`, `bool` or a `struct` holds the data itself. Copying it makes a second, separate copy. A **reference type** such as a `class`, an array or a `string` holds an address of an object on the heap. Copying it copies only the address, so both names point to the same object. A value type that is a field of a class lives on the heap inside that object.',
        gu: '`int`, `bool` કે `struct` જેવા **value type** માં data પોતે જ હોય. તેની નકલ કરો તો બીજી અલગ નકલ બને. `class`, array કે `string` જેવા **reference type** માં heap પરના object નું સરનામું હોય. નકલ કરો તો ફક્ત સરનામું નકલ થાય, એટલે બંને નામ એક જ object બતાવે. Class ના field તરીકે રહેલો value type તે object ની અંદર heap પર જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'The garbage collector', gu: 'Garbage collector' } },
    {
      type: 'p',
      text: {
        en: 'The **garbage collector** (GC) is like a school cleaner. It looks for objects that nobody is using any more and frees their space. You do not delete objects yourself. Without it, you would have to free every object by hand, and one forgotten or double delete could crash the program.',
        gu: '**Garbage collector** (GC) શાળાના સફાઈ કામદાર જેવો છે. જે object હવે કોઈ વાપરતું નથી તેને શોધીને તેની જગ્યા ખાલી કરે છે. Object તમારે જાતે delete કરવા પડતા નથી. તે ન હોત તો દરેક object હાથે છોડવો પડત, અને એક પણ ભૂલાયેલું કે બે વાર થયેલું delete program ને crash કરી શકત.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'You create an object with `new`. It gets a place on the heap.', gu: 'તમે `new` થી object બનાવો. તેને heap પર જગ્યા મળે.' },
        { en: 'When the new area fills up, the GC starts a collection.', gu: 'નવા object ની જગ્યા ભરાય ત્યારે GC સફાઈ શરૂ કરે.' },
        { en: 'It starts from the **roots** (local variables, static fields) and marks every object it can reach.', gu: 'તે **roots** (local variable, static field) થી શરૂ કરીને પહોંચી શકાય તેવા દરેક object પર નિશાન કરે.' },
        { en: 'Objects with no mark are garbage, and their space is freed.', gu: 'નિશાન વગરના object કચરો છે, તેમની જગ્યા ખાલી થાય.' },
        { en: 'The remaining objects are moved close together, so free space stays in one piece.', gu: 'બાકીના object પાસે પાસે ખસેડાય, જેથી ખાલી જગ્યા એક સાથે રહે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The GC sorts objects by age into **generations**. New objects start in Gen 0. Objects that survive a cleaning move to Gen 1, and then to Gen 2. Young objects are checked often, old objects rarely.',
        gu: 'GC objects ને ઉંમર પ્રમાણે **generations** માં વહેંચે છે. નવા object Gen 0 માં હોય. સફાઈમાં બચી જાય તે Gen 1 માં, અને પછી Gen 2 માં જાય. નવા object વારંવાર ચકાસાય, જૂના ભાગ્યે જ.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Area', gu: 'ભાગ' },
        { en: 'What lives there', gu: 'ત્યાં શું રહે' },
      ],
      rows: [
        [
          { en: 'Gen 0', gu: 'Gen 0' },
          { en: 'Brand new objects. Cleaned very often and very fast.', gu: 'તદ્દન નવા object. ખૂબ વારંવાર અને ઝડપથી સાફ થાય.' },
        ],
        [
          { en: 'Gen 1', gu: 'Gen 1' },
          { en: 'Survivors of one cleaning. A waiting room.', gu: 'એક સફાઈમાં બચેલા. વચ્ચેનો waiting room.' },
        ],
        [
          { en: 'Gen 2', gu: 'Gen 2' },
          { en: 'Long living objects. Cleaning this is the costliest.', gu: 'લાંબું જીવતા object. આની સફાઈ સૌથી મોંઘી.' },
        ],
        [
          { en: 'Large Object Heap', gu: 'Large Object Heap' },
          { en: 'Very big objects, from 85,000 bytes.', gu: '85,000 byte કે વધુના બહુ મોટા object.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Memory leaks can still happen', gu: 'Memory leak છતાં પણ થઈ શકે' } },
    {
      type: 'p',
      text: {
        en: 'The GC removes only objects that nothing points to. If you keep adding items to a `static` list and never remove them, they stay forever. It is like never throwing away old newspapers.',
        gu: 'GC ફક્ત એવા object હટાવે છે જેની તરફ કોઈ reference ન હોય. `static` list માં item ઉમેરતા જ રહો અને કાઢો નહીં, તો તે કાયમ રહે. જૂના છાપા કદી ફેંકવા જ નહીં, એના જેવું.',
      },
    },
    { type: 'h', text: { en: 'When should you care?', gu: 'ક્યારે ધ્યાન આપવું?' } },
    {
      type: 'p',
      text: {
        en: 'In small programs the GC does everything and you need not think about it. Pay attention when a server runs for days and its memory only goes up, when a loop creates millions of small objects, or when you work with very large arrays.',
        gu: 'નાના program માં GC બધું સંભાળે છે, વિચારવાની જરૂર નથી. Server દિવસો સુધી ચાલે અને memory વધતી જ જાય, loop લાખો નાના object બનાવે, કે બહુ મોટા array સાથે કામ હોય ત્યારે ધ્યાન આપો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Be careful with `static` collections that only grow.', gu: 'ફક્ત વધતા જ રહે તેવા `static` collection થી સાવધ રહો.' },
        { en: 'Unsubscribe from events when you are done.', gu: 'કામ પતે એટલે event માંથી unsubscribe કરો.' },
        { en: 'Dispose files, connections and streams.', gu: 'File, connection અને stream ને dispose કરો.' },
        { en: 'Calling `GC.Collect` yourself. It usually makes the program slower.', gu: 'જાતે `GC.Collect` call કરવું. તેથી program સામાન્ય રીતે ધીમો પડે.' },
        { en: 'Thinking that setting a variable to `null` frees memory at once. It does not.', gu: '`null` મૂકવાથી memory તરત ખાલી થાય એમ માનવું. એવું થતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Copy a value or copy a reference', gu: 'ઉદાહરણ 1: Value ની નકલ કે reference ની નકલ' } },
    {
      type: 'p',
      text: {
        en: 'We copy a number and an object, then change the copy. Only the object change is seen from both names.',
        gu: 'આપણે એક number અને એક object ની નકલ કરીને નકલ બદલીએ છીએ. ફક્ત object નો ફેરફાર બંને નામથી દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `int marks = 50;
int copy = marks;
copy = 90;
Console.WriteLine($"marks = {marks}, copy = {copy}");

var first = new Bag { Books = 2 };
var second = first;
second.Books = 5;
Console.WriteLine($"first = {first.Books}, second = {second.Books}");

class Bag
{
    public int Books { get; set; }
}`,
      output: `marks = 50, copy = 90
first = 5, second = 5`,
    },
    {
      type: 'p',
      text: {
        en: '`var second = first;` does not make a second bag. There is one bag on the heap and two variables pointing to it.',
        gu: '`var second = first;` થી બીજી bag બનતી નથી. Heap પર bag એક જ છે અને તેને બતાવતા variable બે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Watch an object grow old', gu: 'ઉદાહરણ 2: Object ને મોટો થતો જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'We keep one object alive and force two collections. Each time it survives, it moves to an older generation.',
        gu: 'આપણે એક object જીવતો રાખીને બે વાર સફાઈ કરાવીએ છીએ. દર વખતે બચે એટલે તે જૂની generation માં જાય છે.',
      },
    },
    {
      type: 'code',
      code: `var student = new object();
Console.WriteLine(GC.GetGeneration(student));

GC.Collect();
Console.WriteLine(GC.GetGeneration(student));

GC.Collect();
Console.WriteLine(GC.GetGeneration(student));`,
      output: `0
1
2`,
    },
    {
      type: 'p',
      text: {
        en: '`GC.Collect` is used here only to learn. Do not call it in real applications. The GC knows the right time better than we do.',
        gu: 'અહીં `GC.Collect` ફક્ત શીખવા માટે વાપર્યું છે. સાચી application માં તે call ન કરો. સાચો સમય GC આપણા કરતાં વધુ સારી રીતે જાણે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: An object nobody holds is removed', gu: 'ઉદાહરણ 3: કોઈ ન પકડે તે object હટી જાય' } },
    {
      type: 'p',
      text: {
        en: 'A `WeakReference` watches an object without keeping it alive. After the method ends nothing else holds the object, so the GC removes it.',
        gu: '`WeakReference` object ને જીવતો રાખ્યા વગર તેના પર નજર રાખે છે. Method પૂરી થયા પછી object ને કોઈ પકડતું નથી, એટલે GC તેને હટાવે છે.',
      },
    },
    {
      type: 'code',
      code: `WeakReference Create()
{
    var paper = new byte[1000];
    return new WeakReference(paper);
}

var watcher = Create();
Console.WriteLine($"Before cleaning: {watcher.IsAlive}");

GC.Collect();
Console.WriteLine($"After cleaning: {watcher.IsAlive}");`,
      output: `Before cleaning: True
After cleaning: False`,
    },
    {
      type: 'p',
      text: {
        en: 'The object is created inside a separate method so that no local variable keeps pointing to it.',
        gu: 'Object અલગ method ની અંદર બનાવ્યો છે, જેથી કોઈ local variable તેને પકડી ન રાખે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A static list that holds on', gu: 'ઉદાહરણ 4: છોડે નહીં તેવી static list' } },
    {
      type: 'p',
      text: {
        en: 'The same kind of object stays alive when a `static` list points to it. Only after we clear the list can the GC remove it.',
        gu: '`static` list object ને પકડી રાખે ત્યારે તે જીવતો રહે છે. List ખાલી કર્યા પછી જ GC તેને હટાવી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `var watcher = Store.Add();

GC.Collect();
Console.WriteLine($"In the list: {watcher.IsAlive}");

Store.Items.Clear();
GC.Collect();
Console.WriteLine($"After Clear: {watcher.IsAlive}");

static class Store
{
    public static List<byte[]> Items { get; } = [];

    public static WeakReference Add()
    {
        var data = new byte[1000];
        Items.Add(data);
        return new WeakReference(data);
    }
}`,
      output: `In the list: True
After Clear: False`,
    },
    { type: 'h', text: { en: 'Example 5: The forgotten event', gu: 'ઉદાહરણ 5: ભૂલાયેલો event' } },
    {
      type: 'p',
      text: {
        en: 'A school bell lives for the whole day. Every screen that listens to it is held by the bell until the screen unsubscribes. This is the most common leak in real applications.',
        gu: 'શાળાનો ઘંટ આખો દિવસ રહે છે. તેને સાંભળતી દરેક screen unsubscribe ન કરે ત્યાં સુધી ઘંટ તેને પકડી રાખે છે. સાચી application માં આ સૌથી સામાન્ય leak છે.',
      },
    },
    {
      type: 'code',
      code: `var bell = new Bell();

var leaky = Open(bell, unsubscribe: false);
var clean = Open(bell, unsubscribe: true);
GC.Collect();

Console.WriteLine($"Forgot to unsubscribe, still alive: {leaky.IsAlive}");
Console.WriteLine($"Unsubscribed, still alive: {clean.IsAlive}");
bell.Ring();

static WeakReference Open(Bell bell, bool unsubscribe)
{
    var screen = new Screen();
    bell.Rang += screen.OnRang;

    if (unsubscribe)
    {
        bell.Rang -= screen.OnRang;
    }

    return new WeakReference(screen);
}

class Bell
{
    public event EventHandler? Rang;

    public void Ring()
    {
        Rang?.Invoke(this, EventArgs.Empty);
    }
}

class Screen
{
    private readonly byte[] picture = new byte[100_000];

    public void OnRang(object? sender, EventArgs e)
    {
        Console.WriteLine($"Forgotten screen still reacts ({picture.Length} bytes)");
    }
}`,
      output: `Forgot to unsubscribe, still alive: True
Unsubscribed, still alive: False
Forgotten screen still reacts (100000 bytes)`,
    },
    {
      type: 'list',
      items: [
        { en: '`+=` makes the bell point to the screen. `-=` removes that pointer.', gu: '`+=` થી ઘંટ screen તરફ reference રાખે છે. `-=` તે reference કાઢે છે.' },
        { en: '`bell.Ring()` shows the problem: the screen we thought was gone still answers.', gu: '`bell.Ring()` સમસ્યા બતાવે છે: જે screen ગઈ એમ માન્યું હતું તે હજી જવાબ આપે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Remember one sentence: an object stays as long as something can still reach it.',
        gu: 'એક વાક્ય યાદ રાખો: જ્યાં સુધી object સુધી પહોંચી શકાય ત્યાં સુધી તે રહે છે.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What are the generations in the .NET garbage collector?', gu: '.NET garbage collector માં generations શું છે?' },
      a: {
        en: 'Gen 0 is for new objects, Gen 1 is for objects that survived once, and Gen 2 is for long living objects. Large objects go to a separate Large Object Heap that is collected with Gen 2.',
        gu: 'Gen 0 નવા object માટે, Gen 1 એક વાર બચી ગયેલા માટે, અને Gen 2 લાંબું જીવતા object માટે. મોટા object અલગ Large Object Heap માં જાય છે, જે Gen 2 સાથે સાફ થાય છે.',
      },
    },
    {
      q: { en: 'Can a .NET application have a memory leak?', gu: 'શું .NET application માં memory leak થઈ શકે?' },
      a: {
        en: 'Yes. If an object is still referenced, for example by a static list or an event handler, the GC cannot remove it even when we no longer need it.',
        gu: 'હા. Object નો reference હજી હોય, જેમ કે static list કે event handler માં, તો જરૂર ન હોવા છતાં GC તેને હટાવી શકતો નથી.',
      },
    },
  ],
};

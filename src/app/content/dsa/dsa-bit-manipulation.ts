import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-bit-manipulation',
  title: { en: 'Bit Manipulation', gu: 'Bit Manipulation' },
  summary: {
    en: 'Work directly with the 0s and 1s of a number to store flags and solve some problems very cheaply.',
    gu: 'Flags સાચવવા અને કેટલાક પ્રશ્નો બહુ સસ્તામાં ઉકેલવા સંખ્યાના 0 અને 1 સાથે સીધું કામ કરો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A computer stores a number as **bits**, each 0 or 1. The number 13 is `1101`: 8 + 4 + 0 + 1. Bit manipulation means reading and changing these bits with special operators.',
        gu: 'Computer સંખ્યાને **bits** રૂપે રાખે છે, દરેક 0 કે 1. સંખ્યા 13 એટલે `1101`: 8 + 4 + 0 + 1. Bit manipulation એટલે ખાસ operators થી આ bits વાંચવા અને બદલવા.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One `int` can hold 32 yes/no values. Bit operations take **O(1)** time and are used in permissions, compression, networking and graphics.',
        gu: 'એક `int` માં 32 હા/ના values રહી શકે છે. Bit operations **O(1)** time લે છે અને permissions, compression, networking અને graphics માં વપરાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a switch board with a row of switches. Each switch is on or off. The whole row can be written down as one number, and you can flip one switch without touching the others.',
        gu: 'એક હારમાં switches વાળું switch board વિચારો. દરેક switch ચાલુ કે બંધ છે. આખી હાર એક સંખ્યા તરીકે લખી શકાય, અને બીજાને અડ્યા વગર એક switch બદલી શકાય.',
      },
    },
    { type: 'h', text: { en: 'The operators', gu: 'Operators' } },
    {
      type: 'table',
      head: [
        { en: 'Operator', gu: 'Operator' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`&` AND', gu: '`&` AND' }, { en: '1 only if both are 1', gu: 'બંને 1 હોય તો જ 1' }],
        [{ en: '`|` OR', gu: '`|` OR' }, { en: '1 if either is 1', gu: 'કોઈ એક 1 હોય તો 1' }],
        [{ en: '`^` XOR', gu: '`^` XOR' }, { en: '1 if they differ', gu: 'બંને જુદા હોય તો 1' }],
        [{ en: '`~` NOT', gu: '`~` NOT' }, { en: 'Flips every bit', gu: 'દરેક bit ઊલટો' }],
        [{ en: '`<<` and `>>`', gu: '`<<` અને `>>`' }, { en: 'Shift bits left or right', gu: 'Bits ડાબે કે જમણે ખસેડે' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for flags, sets of up to 64 items, and "everything appears twice except one" puzzles.', gu: 'Flags, 64 સુધીની items ના sets, અને "એક સિવાય બધું બે વાર આવે" જેવા કોયડા માટે વાપરો.' },
        { en: '`==` binds tighter than `&`. Write `(x & mask) == 0` with brackets.', gu: '`==` ને `&` કરતાં પહેલાં ગણવામાં આવે છે. Brackets સાથે `(x & mask) == 0` લખો.' },
        { en: 'Clever bit tricks are hard to read. Use them only where they help, and name them well.', gu: 'ચાલાક bit tricks વાંચવી અઘરી છે. મદદ કરે ત્યાં જ વાપરો અને સારું નામ આપો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: See the bits', gu: 'ઉદાહરણ 1: Bits જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`Convert.ToString(value, 2)` shows a number in binary. Shifting left by one doubles it, shifting right halves it.',
        gu: '`Convert.ToString(value, 2)` સંખ્યાને binary માં બતાવે છે. એક bit ડાબે ખસેડતાં સંખ્યા બમણી અને જમણે ખસેડતાં અડધી થાય છે.',
      },
    },
    {
      type: 'code',
      code: `int a = 12;
int b = 10;

Show("a", a);
Show("b", b);
Show("a & b", a & b);
Show("a | b", a | b);
Show("a ^ b", a ^ b);
Show("a << 1", a << 1);
Show("a >> 1", a >> 1);

void Show(string name, int value)
{
    Console.WriteLine($"{name,-7} {Convert.ToString(value, 2).PadLeft(5, '0')} = {value}");
}`,
      output: `a       01100 = 12
b       01010 = 10
a & b   01000 = 8
a | b   01110 = 14
a ^ b   00110 = 6
a << 1  11000 = 24
a >> 1  00110 = 6`,
    },
    { type: 'h', text: { en: 'Example 2: Check, set, clear and toggle one bit', gu: 'ઉદાહરણ 2: એક bit તપાસો, ચાલુ, બંધ અને બદલો' } },
    {
      type: 'p',
      text: {
        en: '`1 << n` is a **mask** with only bit `n` on. Bits are counted from 0 on the right. Every operation is **O(1)**.',
        gu: '`1 << n` એવો **mask** છે જેમાં ફક્ત bit `n` ચાલુ છે. Bits જમણેથી 0 થી ગણાય છે. દરેક operation **O(1)** છે.',
      },
    },
    {
      type: 'code',
      code: `int lights = 0;

lights |= 1 << 0;
lights |= 1 << 3;
Print("Set 0 and 3");

Console.WriteLine($"Is 3 on? {(lights & (1 << 3)) != 0}");

lights &= ~(1 << 0);
Print("Clear 0");

lights ^= 1 << 2;
Print("Toggle 2");

lights ^= 1 << 2;
Print("Toggle 2");

void Print(string action)
{
    Console.WriteLine($"{action}: {Convert.ToString(lights, 2).PadLeft(4, '0')}");
}`,
      output: `Set 0 and 3: 1001
Is 3 on? True
Clear 0: 1000
Toggle 2: 1100
Toggle 2: 1000`,
    },
    { type: 'h', text: { en: 'Example 3: Count the 1s and test a power of two', gu: 'ઉદાહરણ 3: 1 ગણો અને power of two ચકાસો' } },
    {
      type: 'p',
      text: {
        en: '`x & (x - 1)` removes the lowest 1 bit. So the loop runs once per 1 bit. A power of two has exactly one 1 bit. .NET also has `BitOperations.PopCount`.',
        gu: '`x & (x - 1)` સૌથી નીચેનો 1 bit કાઢે છે. એટલે loop દરેક 1 bit માટે એક વાર ચાલે છે. Power of two માં બરાબર એક 1 bit હોય છે. .NET માં `BitOperations.PopCount` પણ છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Numerics;

foreach (int number in new[] { 7, 16, 100 })
{
    int ones = 0;

    for (int x = number; x != 0; x &= x - 1)
    {
        ones++;
    }

    bool powerOfTwo = number > 0 && (number & (number - 1)) == 0;

    Console.WriteLine($"{number}: ones {ones}, built-in {BitOperations.PopCount((uint)number)}, power of two {powerOfTwo}");
}`,
      output: `7: ones 3, built-in 3, power of two False
16: ones 1, built-in 1, power of two True
100: ones 3, built-in 3, power of two False`,
    },
    { type: 'h', text: { en: 'Example 4: Find the one without a pair', gu: 'ઉદાહરણ 4: જોડી વગરની સંખ્યા શોધો' } },
    {
      type: 'p',
      text: {
        en: 'XOR of a number with itself is 0, and XOR with 0 changes nothing. So XOR of the whole list leaves only the single item. **O(n)** time, **O(1)** space.',
        gu: 'સંખ્યાનો પોતાની સાથે XOR 0 થાય છે, અને 0 સાથે XOR કંઈ બદલતું નથી. એટલે આખી list નો XOR ફક્ત એકલી item બાકી રાખે છે. **O(n)** time, **O(1)** space.',
      },
    },
    {
      type: 'code',
      code: `int[] scans = { 104, 231, 555, 104, 809, 231, 809 };
int single = 0;

foreach (var badge in scans)
{
    single ^= badge;
}

Console.WriteLine($"Badge {single} entered but did not leave");`,
      output: `Badge 555 entered but did not leave`,
    },
    {
      type: 'p',
      text: {
        en: 'This only works when **every other** item appears an even number of times.',
        gu: 'આ ત્યારે જ કામ કરે છે જ્યારે **બાકીની દરેક** item બેકી સંખ્યામાં આવે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: User permissions with [Flags]', gu: 'ઉદાહરણ 5: [Flags] થી user permissions' } },
    {
      type: 'p',
      text: {
        en: 'Each permission takes one bit, so many permissions fit in one number in a database column. The server must always check permissions itself and never trust the value sent by a browser.',
        gu: 'દરેક permission એક bit લે છે, એટલે ઘણી permissions database ના એક column ની એક સંખ્યામાં સમાય છે. Server એ permissions હંમેશા જાતે ચકાસવી અને browser માંથી આવેલી value પર ભરોસો ન કરવો.',
      },
    },
    {
      type: 'code',
      code: `var role = Permission.View | Permission.Edit;
Console.WriteLine($"{role} = {(int)role}");

Console.WriteLine($"Can edit: {role.HasFlag(Permission.Edit)}");
Console.WriteLine($"Can delete: {role.HasFlag(Permission.Delete)}");

role |= Permission.Delete;
role &= ~Permission.Edit;
Console.WriteLine($"{role} = {(int)role}");

var loaded = (Permission)11;
Console.WriteLine($"Loaded from database: {loaded}");

[Flags]
enum Permission
{
    None = 0,
    View = 1 << 0,
    Edit = 1 << 1,
    Delete = 1 << 2,
    Export = 1 << 3,
}`,
      output: `View, Edit = 3
Can edit: True
Can delete: False
View, Delete = 5
Loaded from database: View, Edit, Export`,
    },
    {
      type: 'tip',
      text: {
        en: 'Write masks as `1 << 4` rather than `16`. The bit position is then easy to read.',
        gu: 'Mask ને `16` ને બદલે `1 << 4` લખો. ત્યારે bit નું સ્થાન સહેલાઈથી વંચાય છે.',
      },
    },
  ],
  questions: [],
};

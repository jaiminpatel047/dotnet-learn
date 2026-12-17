import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'performance-span',
  title: { en: 'Performance and Span<T>', gu: 'Performance અને Span<T>' },
  summary: {
    en: 'Work with parts of data without making copies.',
    gu: 'નકલ બનાવ્યા વગર data ના ભાગ સાથે કામ કરો.',
  },
  difficulty: 'Hard',
  minutes: 19,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'To show your friend one paragraph, you do not photocopy the page. You put your finger on it. A **Span<T>** is that finger: a window over memory that already exists, with no copy.',
        gu: 'મિત્રને એક ફકરો બતાવવા તમે પાનાની ઝેરોક્ષ નથી કઢાવતા, આંગળી મૂકીને બતાવો છો. **Span<T>** એ આંગળી છે: પહેલેથી હાજર memory પર નાની બારી, કોઈ નકલ વગર.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'Methods such as `Substring` or `Skip(...).ToArray()` make a **new** object every time. Each new object takes heap space, and the garbage collector must clean it later. In a loop that runs millions of times this becomes real slowness.',
        gu: '`Substring` કે `Skip(...).ToArray()` જેવી method દર વખતે **નવો** object બનાવે છે. દરેક નવો object heap પર જગ્યા લે, અને garbage collector ને પછી સાફ કરવો પડે. લાખો વાર ચાલતા loop માં આ સાચી ધીમાશ બને છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'A span holds only two things: where the window **starts** and how **long** it is. Making a smaller window of a window is therefore almost free. `AsSpan(1, 3)` means start at index 1 and take 3 items. Ranges such as `[..4]` and `[8..]` work too.',
        gu: 'Span માં ફક્ત બે વસ્તુ હોય: બારી ક્યાંથી **શરૂ** થાય અને કેટલી **લાંબી** છે. એટલે બારીની અંદર નાની બારી બનાવવી લગભગ મફત છે. `AsSpan(1, 3)` એટલે index 1 થી શરૂ કરી 3 item લો. `[..4]` અને `[8..]` જેવી range પણ ચાલે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Use it for', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [
          { en: '`Span<T>`', gu: '`Span<T>`' },
          { en: 'Read and change a window inside normal methods.', gu: 'સામાન્ય method માં બારી વાંચવા અને બદલવા.' },
        ],
        [
          { en: '`ReadOnlySpan<T>`', gu: '`ReadOnlySpan<T>`' },
          { en: 'Read only. Used for strings.', gu: 'ફક્ત વાંચવા. String માટે વપરાય.' },
        ],
        [
          { en: '`Memory<T>`', gu: '`Memory<T>`' },
          { en: 'A window that can be stored and used across `await`.', gu: 'સાચવી શકાય અને `await` ની પાર વાપરી શકાય તેવી બારી.' },
        ],
        [
          { en: '`ArrayPool<T>`', gu: '`ArrayPool<T>`' },
          { en: 'Borrow a big array and return it.', gu: 'મોટો array ઉછીનો લઈ પાછો આપવા.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'The limits', gu: 'મર્યાદાઓ' } },
    {
      type: 'list',
      items: [
        { en: '`Span<T>` lives only on the stack. It cannot be a field of a normal class.', gu: '`Span<T>` ફક્ત stack પર રહે છે. તે સામાન્ય class નું field ન બની શકે.' },
        { en: 'It cannot be kept across an `await`. Use `Memory<T>` there.', gu: 'તેને `await` ની પાર રાખી શકાય નહીં. ત્યાં `Memory<T>` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it, and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it in code that runs very often: parsing text, reading files, handling network bytes.', gu: 'બહુ વારંવાર ચાલતા કોડમાં વાપરો: text parsing, file વાંચવી, network byte સંભાળવા.' },
        { en: 'Forgetting that changing a span changes the original data.', gu: 'ભૂલી જવું કે span બદલો તો મૂળ data બદલાય છે.' },
        { en: 'Using `stackalloc` with a large or user given size. The stack is small and the program crashes.', gu: 'મોટી કે user એ આપેલી size સાથે `stackalloc` વાપરવું. Stack નાનો છે, program crash થાય.' },
        { en: 'Not returning a rented array, or using it after returning it.', gu: 'ઉછીનો array પાછો ન આપવો, કે પાછો આપ્યા પછી વાપરવો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Measure before you optimise. Use **BenchmarkDotNet** to compare, and fix slow database calls first.',
        gu: 'Optimise કરતા પહેલાં માપો. સરખામણી માટે **BenchmarkDotNet** વાપરો, અને ધીમી database call પહેલાં સુધારો.',
      },
    },
    { type: 'h', text: { en: 'Example 1: A window over an array', gu: 'ઉદાહરણ 1: Array પર બારી' } },
    {
      type: 'p',
      text: {
        en: 'The window shows the middle three numbers. Changing the span changes the real array, because both look at the same memory.',
        gu: 'બારી વચ્ચેના ત્રણ number બતાવે છે. Span બદલતા સાચો array બદલાય છે, કારણ કે બંને એક જ memory જુએ છે.',
      },
    },
    {
      type: 'code',
      code: `int[] numbers = [1, 2, 3, 4, 5];

Span<int> middle = numbers.AsSpan(1, 3);
middle[0] = 20;

int total = 0;
foreach (int number in middle)
{
    total += number;
}

Console.WriteLine(numbers[1]);
Console.WriteLine(total);`,
      output: `20
27`,
    },
    { type: 'h', text: { en: 'Example 2: Read a date without new strings', gu: 'ઉદાહરણ 2: નવી string વગર તારીખ વાંચો' } },
    {
      type: 'p',
      text: {
        en: '`Substring` would make three new strings. A span only points to the characters, and `int.Parse` can read a span directly.',
        gu: '`Substring` ત્રણ નવી string બનાવત. Span ફક્ત અક્ષરો તરફ ઇશારો કરે છે, અને `int.Parse` span સીધું વાંચી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `string date = "2026-12-11";
ReadOnlySpan<char> text = date.AsSpan();

int year = int.Parse(text[..4]);
int month = int.Parse(text[5..7]);
int day = int.Parse(text[8..]);

Console.WriteLine($"{day}/{month}/{year}");`,
      output: '11/12/2026',
    },
    { type: 'h', text: { en: 'Example 3: A small buffer on the stack', gu: 'ઉદાહરણ 3: Stack પર નાનું buffer' } },
    {
      type: 'p',
      text: {
        en: '`stackalloc` takes space on the stack. It disappears when the method ends, so the garbage collector has nothing to clean.',
        gu: '`stackalloc` stack પર જગ્યા લે છે. Method પૂરી થતા તે ગાયબ થાય, એટલે garbage collector ને કશું સાફ કરવું પડતું નથી.',
      },
    },
    {
      type: 'code',
      code: `Span<int> squares = stackalloc int[4];

for (int i = 0; i < squares.Length; i++)
{
    squares[i] = i * i;
}

foreach (int square in squares)
{
    Console.WriteLine(square);
}`,
      output: `0
1
4
9`,
    },
    { type: 'h', text: { en: 'Example 4: Add up a line of prices', gu: 'ઉદાહરણ 4: ભાવની line નો સરવાળો' } },
    {
      type: 'p',
      text: {
        en: '`string.Split` creates an array and a string for each part. The span version of `Split` gives only the positions of the parts.',
        gu: '`string.Split` એક array અને દરેક ભાગ માટે string બનાવે છે. Span વાળું `Split` ફક્ત ભાગની જગ્યા (range) આપે છે.',
      },
    },
    {
      type: 'code',
      code: `ReadOnlySpan<char> line = "120,45,300,35";
int total = 0;
int count = 0;

foreach (Range part in line.Split(','))
{
    total += int.Parse(line[part]);
    count++;
}

Console.WriteLine($"{count} items, total {total}");`,
      output: '4 items, total 500',
    },
    { type: 'h', text: { en: 'Example 5: Read data in chunks with a rented array', gu: 'ઉદાહરણ 5: ઉછીના array થી ટુકડે ટુકડે વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'This is how large files are processed. We borrow one array from `ArrayPool`, fill it again and again, and return it at the end. Because we `await`, we use `Memory<T>`.',
        gu: 'મોટી file આ રીતે process થાય છે. `ArrayPool` માંથી એક array ઉછીનો લઈ વારંવાર ભરીએ અને છેલ્લે પાછો આપીએ છીએ. `await` છે, એટલે `Memory<T>` વાપરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using System.Buffers;

byte[] fileData = new byte[10_000];
Array.Fill(fileData, (byte)1);
using var stream = new MemoryStream(fileData);

byte[] rented = ArrayPool<byte>.Shared.Rent(4096);
try
{
    Memory<byte> buffer = rented.AsMemory(0, 4096);
    int total = 0;
    int read;

    while ((read = await stream.ReadAsync(buffer)) > 0)
    {
        int sum = Sum(buffer.Span[..read]);
        total += sum;
        Console.WriteLine($"Chunk of {read} bytes");
    }

    Console.WriteLine($"Total: {total}");
}
finally
{
    ArrayPool<byte>.Shared.Return(rented);
}

static int Sum(ReadOnlySpan<byte> data)
{
    int sum = 0;
    foreach (byte value in data)
    {
        sum += value;
    }

    return sum;
}`,
      output: `Chunk of 4096 bytes
Chunk of 4096 bytes
Chunk of 1808 bytes
Total: 10000`,
    },
    {
      type: 'list',
      items: [
        { en: '`Rent` may give a bigger array than you asked for, so we slice exactly 4096.', gu: '`Rent` માગ્યા કરતાં મોટો array આપી શકે, એટલે બરાબર 4096 નો ભાગ લીધો છે.' },
        { en: 'Only the first `read` bytes are new data in each round.', gu: 'દરેક ચક્કરમાં પહેલા `read` byte જ નવો data છે.' },
        { en: '`finally` returns the array even if reading fails.', gu: 'વાંચવું fail થાય તો પણ `finally` array પાછો આપે છે.' },
      ],
    },
  ],
  questions: [
    {
      q: { en: 'Why does `Span<T>` improve performance?', gu: '`Span<T>` થી performance કેમ સુધરે છે?' },
      a: {
        en: 'It slices arrays, strings or stack memory without copying or allocating on the heap, so the garbage collector has less work.',
        gu: 'તે heap પર નવી જગ્યા લીધા કે નકલ કર્યા વગર array, string કે stack memory ના ભાગ કરે છે, એટલે garbage collector નું કામ ઘટે છે.',
      },
    },
    {
      q: { en: 'What is the difference between `Span<T>` and `Memory<T>`?', gu: '`Span<T>` અને `Memory<T>` માં શું ફરક છે?' },
      a: {
        en: '`Span<T>` is a `ref struct` limited to the stack. `Memory<T>` can be stored on the heap and used in async code, and gives a span through its `Span` property.',
        gu: '`Span<T>` એ `ref struct` છે અને stack પૂરતું મર્યાદિત છે. `Memory<T>` heap પર રાખી શકાય, async કોડમાં વાપરી શકાય અને તેની `Span` property થી span મળે.',
      },
    },
  ],
};

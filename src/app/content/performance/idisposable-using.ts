import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'idisposable-using',
  title: { en: 'IDisposable and using', gu: 'IDisposable અને using' },
  summary: {
    en: 'Give back files and connections as soon as you finish.',
    gu: 'કામ પતે કે તરત file અને connection પાછા આપો.',
  },
  difficulty: 'Medium',
  minutes: 15,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'When you borrow a library book, you return it so that others can read it. Files, database connections and network sockets are also borrowed things. The GC cleans memory, but it does not know **when** you finished with these. The `IDisposable` interface has one method, `Dispose`, which means "I am done, release it now".',
        gu: 'Library માંથી પુસ્તક લાવો તો વાંચીને પાછું આપો, જેથી બીજા વાંચી શકે. File, database connection અને network socket પણ ઉછીની વસ્તુ છે. GC memory સાફ કરે છે, પણ તમારું કામ **ક્યારે** પત્યું તે જાણતો નથી. `IDisposable` interface માં એક જ method છે, `Dispose`, જેનો અર્થ છે "મારું કામ પત્યું, હવે છોડી દો".',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ છે?' } },
    {
      type: 'p',
      text: {
        en: 'These things are limited. A database allows only a certain number of open connections. A file left open may not be readable by another program, and text you wrote may still be waiting in a buffer. If you wait for the GC, the release may happen very late or only when the program ends.',
        gu: 'આ વસ્તુઓ મર્યાદિત છે. Database અમુક સંખ્યા સુધી જ ખુલ્લા connection આપે. ખુલ્લી રહેલી file કદાચ બીજો program વાંચી ન શકે, અને લખેલું text હજી buffer માં પડ્યું હોય. GC ની રાહ જુઓ તો release બહુ મોડું થાય કે program બંધ થાય ત્યારે જ થાય.',
      },
    },
    { type: 'h', text: { en: 'How using works', gu: 'using કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: '`using` calls `Dispose` for you at the end of the block, **even if an exception happens**. Behind the scenes it is a `try` and `finally`. These two pieces of code do the same job.',
        gu: 'Block પૂરો થાય ત્યારે `using` જાતે `Dispose` call કરે છે, **exception આવે તો પણ**. અંદરખાને તે `try` અને `finally` જ છે. આ બંને કોડ એક જ કામ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using (var reader = new StreamReader("note.txt"))
{
    Console.WriteLine(reader.ReadLine());
}

StreamReader same = new StreamReader("note.txt");
try
{
    Console.WriteLine(same.ReadLine());
}
finally
{
    same.Dispose();
}`,
    },
    { type: 'h', text: { en: 'Two ways to write it', gu: 'લખવાની બે રીત' } },
    {
      type: 'table',
      head: [
        { en: 'Form', gu: 'રીત' },
        { en: 'When Dispose runs', gu: 'Dispose ક્યારે ચાલે' },
      ],
      rows: [
        [
          { en: '`using (...) { }` block', gu: '`using (...) { }` block' },
          { en: 'At the closing brace of the block.', gu: 'Block નો કૌંસ બંધ થાય ત્યારે.' },
        ],
        [
          { en: '`using var` declaration', gu: '`using var` declaration' },
          { en: 'When the surrounding method or block ends.', gu: 'આસપાસની method કે block પૂરો થાય ત્યારે.' },
        ],
        [
          { en: '`await using`', gu: '`await using`' },
          { en: 'Same moment, but it awaits `DisposeAsync`.', gu: 'એ જ સમયે, પણ `DisposeAsync` ની await કરે.' },
        ],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'When several objects are declared with `using var`, they are disposed in **reverse order**, like removing your shoes first and socks after.',
        gu: '`using var` થી ઘણા object બનાવ્યા હોય તો dispose **ઊલટા ક્રમમાં** થાય છે, જેમ કે પહેલાં બૂટ કાઢો અને પછી મોજાં.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'The class you create implements `IDisposable`: streams, readers, writers, database connections.', gu: 'તમે બનાવેલી class `IDisposable` implement કરે છે: stream, reader, writer, database connection.' },
        { en: 'Your own class holds such an object in a field. Then your class should be disposable too.', gu: 'તમારી class આવો object field માં રાખે છે. તો તમારી class પણ disposable હોવી જોઈએ.' },
        { en: 'You subscribe to an event and want to unsubscribe at a clear moment.', gu: 'Event subscribe કર્યો છે અને નક્કી સમયે unsubscribe કરવું છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Calling `Dispose` by hand without `finally`. An exception then skips it.', gu: '`finally` વગર હાથે `Dispose` call કરવું. Exception આવે તો તે રહી જાય.' },
        { en: 'Using an object after it is disposed. It throws `ObjectDisposedException`.', gu: 'Dispose થયા પછી object વાપરવો. `ObjectDisposedException` આવે.' },
        { en: 'Disposing something you did not create, such as an injected service.', gu: 'જે તમે બનાવ્યું નથી તે dispose કરવું, જેમ કે injected service.' },
        { en: 'Creating a new `HttpClient` in `using` for every request. Reuse it or use `IHttpClientFactory`.', gu: 'દરેક request માટે `using` માં નવો `HttpClient` બનાવવો. એક જ ફરી વાપરો કે `IHttpClientFactory` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The using block', gu: 'ઉદાહરણ 1: using block' } },
    {
      type: 'p',
      text: {
        en: 'We make our own disposable pen. Watch when "closed" is printed: at the end of the block, before "Done".',
        gu: 'આપણે પોતાની disposable pen બનાવીએ છીએ. "closed" ક્યારે છપાય છે તે જુઓ: block પૂરો થતા, "Done" પહેલાં.',
      },
    },
    {
      type: 'code',
      code: `using (var pen = new Pen("Blue"))
{
    pen.Write();
}

Console.WriteLine("Done");

class Pen(string color) : IDisposable
{
    public void Write()
    {
        Console.WriteLine($"Writing with {color}");
    }

    public void Dispose()
    {
        Console.WriteLine($"{color} pen closed");
    }
}`,
      output: `Writing with Blue
Blue pen closed
Done`,
    },
    { type: 'h', text: { en: 'Example 2: using var and reverse order', gu: 'ઉદાહરણ 2: using var અને ઊલટો ક્રમ' } },
    {
      type: 'p',
      text: {
        en: 'Without braces, both objects are closed when the method ends. The one opened last is closed first.',
        gu: 'કૌંસ વગર, method પૂરી થાય ત્યારે બંને object બંધ થાય છે. છેલ્લે ખૂલેલો પહેલાં બંધ થાય.',
      },
    },
    {
      type: 'code',
      code: `void Run()
{
    using var first = new Room("First");
    using var second = new Room("Second");
    Console.WriteLine("Working");
}

Run();

class Room(string name) : IDisposable
{
    public void Dispose()
    {
        Console.WriteLine($"{name} closed");
    }
}`,
      output: `Working
Second closed
First closed`,
    },
    { type: 'h', text: { en: 'Example 3: Dispose even when things go wrong', gu: 'ઉદાહરણ 3: ગરબડ થાય તો પણ Dispose' } },
    {
      type: 'p',
      text: {
        en: 'An error happens in the middle of the block. The tap is still closed, and only after that the `catch` runs.',
        gu: 'Block ની વચ્ચે error આવે છે. છતાં નળ બંધ થાય છે, અને તે પછી જ `catch` ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `try
{
    using var tap = new Tap();
    Console.WriteLine("Filling the bucket");
    throw new InvalidOperationException("Bucket has a hole");
}
catch (InvalidOperationException ex)
{
    Console.WriteLine($"Caught: {ex.Message}");
}

class Tap : IDisposable
{
    public void Dispose()
    {
        Console.WriteLine("Tap closed");
    }
}`,
      output: `Filling the bucket
Tap closed
Caught: Bucket has a hole`,
    },
    { type: 'h', text: { en: 'Example 4: Write and read a real file', gu: 'ઉદાહરણ 4: સાચી file લખો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'The writer must be closed before we read, so we give it its own block. Closing also pushes the buffered text into the file.',
        gu: 'વાંચતા પહેલાં writer બંધ થવો જોઈએ, એટલે તેને અલગ block આપ્યો છે. બંધ થતી વખતે buffer નું text file માં લખાઈ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `using (var writer = new StreamWriter("note.txt"))
{
    writer.WriteLine("Hello file");
}

using var reader = new StreamReader("note.txt");
Console.WriteLine(reader.ReadLine());`,
      output: 'Hello file',
    },
    { type: 'h', text: { en: 'Example 5: await using with a connection', gu: 'ઉદાહરણ 5: Connection સાથે await using' } },
    {
      type: 'p',
      text: {
        en: 'A pretend database connection closes asynchronously. It also refuses to work after it is closed, which is how real classes protect themselves.',
        gu: 'એક નકલી database connection asynchronous રીતે બંધ થાય છે. બંધ થયા પછી તે કામ કરવાની ના પણ પાડે છે. સાચી class પોતાને આ રીતે જ સાચવે છે.',
      },
    },
    {
      type: 'code',
      code: `var kept = new Connection();

await using (kept)
{
    await kept.SaveAsync("Asha");
    await kept.SaveAsync("Ravi");
}

try
{
    await kept.SaveAsync("Meena");
}
catch (ObjectDisposedException)
{
    Console.WriteLine("Cannot save: connection is closed");
}

class Connection : IAsyncDisposable
{
    private bool closed;

    public async Task SaveAsync(string name)
    {
        ObjectDisposedException.ThrowIf(closed, this);
        await Task.Delay(10);
        Console.WriteLine($"Saved {name}");
    }

    public async ValueTask DisposeAsync()
    {
        if (closed)
        {
            return;
        }

        await Task.Delay(10);
        closed = true;
        Console.WriteLine("Connection closed");
    }
}`,
      output: `Saved Asha
Saved Ravi
Connection closed
Cannot save: connection is closed`,
    },
    {
      type: 'list',
      items: [
        { en: '`await using` calls `DisposeAsync` and waits for it to finish.', gu: '`await using` `DisposeAsync` call કરીને તે પૂરું થાય ત્યાં સુધી રાહ જુએ છે.' },
        { en: 'The `closed` check makes a second `DisposeAsync` call harmless.', gu: '`closed` ની તપાસથી `DisposeAsync` બીજી વાર call થાય તો પણ નુકસાન નથી.' },
        { en: 'We keep the variable outside only to show the error. Normally write `await using var`.', gu: 'Error બતાવવા માટે જ variable બહાર રાખ્યો છે. સામાન્ય રીતે `await using var` લખો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Simple rule: if you created it and it has `Dispose`, put `using` in front of it.',
        gu: 'સાદો નિયમ: તમે બનાવ્યું હોય અને તેમાં `Dispose` હોય, તો આગળ `using` મૂકો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the difference between `Dispose` and a finalizer?', gu: '`Dispose` અને finalizer માં શું ફરક છે?' },
      a: {
        en: 'We call `Dispose` ourselves, so release happens at a known time. A finalizer is called by the GC at an unknown time and it makes cleanup slower. It is only a safety net for unmanaged resources.',
        gu: '`Dispose` આપણે call કરીએ છીએ, એટલે release નક્કી સમયે થાય. Finalizer GC અનિશ્ચિત સમયે ચલાવે છે અને સફાઈ ધીમી પડે છે. તે ફક્ત unmanaged resource માટેની safety net છે.',
      },
    },
    {
      q: { en: 'Should you dispose a service injected by dependency injection?', gu: 'Dependency injection થી મળેલી service ને dispose કરવી જોઈએ?' },
      a: {
        en: 'No. The DI container created it, so the container disposes it at the end of its lifetime.',
        gu: 'ના. તે DI container એ બનાવી છે, એટલે lifetime પૂરો થાય ત્યારે container જ dispose કરે.',
      },
    },
  ],
};

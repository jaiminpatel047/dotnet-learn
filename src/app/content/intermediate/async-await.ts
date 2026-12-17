import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'async-await',
  title: { en: 'async and await', gu: 'async અને await' },
  summary: {
    en: 'Wait for slow work without blocking everything.',
    gu: 'બધું અટકાવ્યા વગર ધીમા કામની રાહ જુઓ.',
  },
  difficulty: 'Hard',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What is async and await?', gu: 'async અને await એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: 'Some work is slow: reading a file, calling a website, asking a database. With **async** and **await**, the program does not sit frozen while waiting. Think of making tea: while the water boils, you wash the cups.',
        gu: 'અમુક કામ ધીમા હોય છે: file વાંચવી, website ને call કરવો, database ને પૂછવું. **async** અને **await** થી program રાહ જોતાં થંભી જતો નથી. ચા બનાવવા જેવું: પાણી ઉકળે ત્યાં સુધી તમે કપ ધોઈ લો.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'A **thread** is a worker that runs your code. If a worker just stands waiting for a database, it can do nothing else. A desktop screen freezes, and a web server runs out of free workers. With `await` the worker goes off to do other things and the method continues when the answer arrives.',
        gu: '**Thread** એટલે તમારો કોડ ચલાવતો કારીગર. કારીગર database ની રાહમાં ઊભો રહે તો બીજું કંઈ ન કરી શકે. Desktop ની screen થંભી જાય અને web server પાસે ખાલી કારીગર ખૂટી પડે. `await` થી કારીગર બીજું કામ કરવા જાય છે અને જવાબ આવે ત્યારે method આગળ ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'The words you need', gu: 'જરૂરી શબ્દો' } },
    {
      type: 'list',
      items: [
        { en: 'A `Task` is a promise that some work will finish.', gu: '`Task` એટલે કામ પૂરું થશે તેવું વચન.' },
        { en: '`Task<T>` also gives a result of type `T`.', gu: '`Task<T>` સાથે `T` type નું પરિણામ પણ મળે.' },
        { en: '`await` waits for the task without blocking the thread.', gu: '`await` thread ને રોક્યા વગર task ની રાહ જુએ છે.' },
        { en: 'A method that uses `await` must be marked `async`.', gu: '`await` વાપરતી method પર `async` લખવું પડે.' },
        { en: 'By custom, the name of such a method ends with `Async`.', gu: 'રિવાજ પ્રમાણે આવી method નું નામ `Async` થી પૂરું થાય.' },
      ],
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે?' } },
    {
      type: 'list',
      items: [
        { en: 'Calling an `async` method starts it right away. It runs normally until the first `await` that has to wait.', gu: '`async` method call કરતાં જ શરૂ થાય છે. રાહ જોવી પડે તેવા પહેલા `await` સુધી સામાન્ય રીતે ચાલે છે.' },
        { en: 'At that point it returns a `Task` to the caller.', gu: 'ત્યાં તે call કરનારને `Task` પાછું આપે છે.' },
        { en: 'The caller may do other work, or `await` the task.', gu: 'Call કરનાર બીજું કામ કરી શકે, અથવા task ને `await` કરી શકે.' },
        { en: 'When the slow work finishes, the method continues after the `await`.', gu: 'ધીમું કામ પૂરું થાય ત્યારે method `await` પછીથી આગળ ચાલે છે.' },
        { en: 'The returned value or the thrown error comes out of the `await`.', gu: 'પરિણામ કે error `await` માંથી બહાર આવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Which tool when', gu: 'ક્યારે શું વાપરવું?' } },
    {
      type: 'table',
      head: [
        { en: 'Need', gu: 'જરૂર' },
        { en: 'Use', gu: 'વાપરો' },
      ],
      rows: [
        [{ en: 'One slow job.', gu: 'એક ધીમું કામ.' }, { en: '`await`', gu: '`await`' }],
        [{ en: 'Many independent jobs, need all results.', gu: 'ઘણાં સ્વતંત્ર કામ, બધાં પરિણામ જોઈએ.' }, { en: '`Task.WhenAll`', gu: '`Task.WhenAll`' }],
        [{ en: 'Whichever finishes first.', gu: 'જે પહેલું પૂરું થાય તે.' }, { en: '`Task.WhenAny`', gu: '`Task.WhenAny`' }],
        [{ en: 'Stop work that is no longer needed.', gu: 'બિનજરૂરી બનેલું કામ રોકવું.' }, { en: '`CancellationToken`', gu: '`CancellationToken`' }],
        [{ en: 'Heavy calculation off the current thread.', gu: 'ભારે ગણતરી હાલના thread થી દૂર.' }, { en: '`Task.Run`', gu: '`Task.Run`' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `await`. The code moves on before the work is done and errors can go unnoticed.', gu: '`await` ભૂલી જવું. કામ પૂરું થાય તે પહેલાં કોડ આગળ વધે અને error ધ્યાન બહાર રહે.' },
        { en: 'Awaiting independent jobs one after another, which adds all the waiting times together.', gu: 'સ્વતંત્ર કામને એક પછી એક await કરવાં, જેથી બધો રાહ જોવાનો સમય ઉમેરાય.' },
        { en: 'Using `async void`. The caller cannot wait for it or catch its errors.', gu: '`async void` વાપરવું. Call કરનાર તેની રાહ જોઈ શકે નહીં કે error પકડી શકે નહીં.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Do not use `.Result` or `.Wait()` on a task. They block the thread and can freeze the program. Use `await`.',
        gu: 'Task પર `.Result` કે `.Wait()` ન વાપરો. તે thread રોકે છે અને program અટકી શકે. `await` વાપરો.',
      },
    },

    { type: 'h', text: { en: 'Example 1: Making tea', gu: 'ઉદાહરણ 1: ચા બનાવવી' } },
    {
      type: 'p',
      text: {
        en: '`Task.Delay` stands for slow work. While the water heats, the cups get washed.',
        gu: '`Task.Delay` ધીમા કામની જગ્યાએ છે. પાણી ગરમ થાય ત્યાં સુધી કપ ધોવાય છે.',
      },
    },
    {
      type: 'code',
      code: `async Task<string> MakeTeaAsync()
{
    Console.WriteLine("Water on the gas");
    await Task.Delay(1000);
    return "Tea is ready";
}

Task<string> tea = MakeTeaAsync();
Console.WriteLine("Washing cups");
Console.WriteLine(await tea);`,
      output: `Water on the gas
Washing cups
Tea is ready`,
    },

    { type: 'h', text: { en: 'Example 2: Many tasks together', gu: 'ઉદાહરણ 2: ઘણા task એકસાથે' } },
    {
      type: 'p',
      text: {
        en: 'If jobs do not depend on each other, start them all and use `Task.WhenAll`. Three 1-second jobs then take about 1 second, not 3.',
        gu: 'કામ એકબીજા પર આધારિત ન હોય તો બધા શરૂ કરો અને `Task.WhenAll` વાપરો. પછી 1-1 second ના ત્રણ કામ 3 નહીં, આશરે 1 second માં થાય.',
      },
    },
    {
      type: 'code',
      code: `async Task<string> CookAsync(string dish)
{
    await Task.Delay(1000);
    return $"{dish} done";
}

string[] results = await Task.WhenAll(
    CookAsync("Rice"),
    CookAsync("Dal"),
    CookAsync("Roti"));

foreach (var result in results)
{
    Console.WriteLine(result);
}`,
      output: `Rice done
Dal done
Roti done`,
    },
    {
      type: 'p',
      text: {
        en: 'The results come back in the order you listed the tasks, not the order in which they finished.',
        gu: 'પરિણામ task પૂરાં થવાના ક્રમમાં નહીં, પણ તમે લખેલા ક્રમમાં મળે છે.',
      },
    },

    { type: 'h', text: { en: 'Example 3: Errors in async code', gu: 'ઉદાહરણ 3: Async કોડમાં error' } },
    {
      type: 'p',
      text: {
        en: 'An error inside an async method is thrown again at the `await`, so a normal `try` / `catch` works.',
        gu: 'Async method ની error `await` પર ફરી throw થાય છે, એટલે સામાન્ય `try` / `catch` ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `async Task PayAsync(int amount)
{
    await Task.Delay(500);

    if (amount <= 0)
    {
        throw new InvalidOperationException("Amount must be more than zero");
    }
}

try
{
    await PayAsync(0);
}
catch (InvalidOperationException error)
{
    Console.WriteLine(error.Message);
}`,
      output: 'Amount must be more than zero',
    },

    { type: 'h', text: { en: 'Example 4: Give up after a time limit', gu: 'ઉદાહરણ 4: સમય મર્યાદા પછી છોડી દો' } },
    {
      type: 'p',
      text: {
        en: 'A `CancellationTokenSource` with a time limit asks slow work to stop. The method must pass the token on.',
        gu: 'સમય મર્યાદા વાળો `CancellationTokenSource` ધીમા કામને અટકવા કહે છે. Method એ token આગળ આપવો પડે.',
      },
    },
    {
      type: 'code',
      code: `async Task<string> DownloadAsync(int milliseconds, CancellationToken token)
{
    await Task.Delay(milliseconds, token);
    return "Downloaded";
}

async Task TryDownloadAsync(int milliseconds)
{
    using var source = new CancellationTokenSource(1000);

    try
    {
        Console.WriteLine(await DownloadAsync(milliseconds, source.Token));
    }
    catch (OperationCanceledException)
    {
        Console.WriteLine("Too slow, cancelled");
    }
}

await TryDownloadAsync(100);
await TryDownloadAsync(5000);`,
      output: `Downloaded
Too slow, cancelled`,
    },

    { type: 'h', text: { en: 'Example 5: Build a dashboard', gu: 'ઉદાહરણ 5: Dashboard તૈયાર કરો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic flow: first find the user (needed by everything else), then load two independent things together, and keep one failing part from spoiling the page.',
        gu: 'વાસ્તવિક પ્રવાહ: પહેલાં user શોધો (બાકી બધાને તેની જરૂર છે), પછી બે સ્વતંત્ર વસ્તુ સાથે load કરો અને એક ભાગ નિષ્ફળ જાય તો આખું page ન બગડવા દો.',
      },
    },
    {
      type: 'code',
      code: `async Task<int> GetUserIdAsync(string name)
{
    await Task.Delay(200);
    return name.Length;
}

async Task<int> GetOrderCountAsync(int userId)
{
    await Task.Delay(300);
    return userId * 2;
}

async Task<string> GetOfferAsync(int userId)
{
    await Task.Delay(100);
    throw new InvalidOperationException("offer service is down");
}

async Task<string> SafeOfferAsync(int userId)
{
    try
    {
        return await GetOfferAsync(userId);
    }
    catch (InvalidOperationException error)
    {
        Console.WriteLine($"Warning: {error.Message}");
        return "No offer today";
    }
}

int id = await GetUserIdAsync("Meena");

Task<int> ordersTask = GetOrderCountAsync(id);
Task<string> offerTask = SafeOfferAsync(id);

await Task.WhenAll(ordersTask, offerTask);

Console.WriteLine($"User: {id}");
Console.WriteLine($"Orders: {await ordersTask}");
Console.WriteLine($"Offer: {await offerTask}");`,
      output: `Warning: offer service is down
User: 5
Orders: 10
Offer: No offer today`,
    },
    {
      type: 'list',
      items: [
        { en: '`GetUserIdAsync` is awaited first because the next calls need the id.', gu: 'પછીના calls ને id જોઈએ છે, એટલે `GetUserIdAsync` પહેલાં await થાય છે.' },
        { en: 'Both tasks are started before waiting, so they run at the same time.', gu: 'રાહ જોતાં પહેલાં બંને task શરૂ થાય છે, એટલે એક જ સમયે ચાલે છે.' },
        { en: 'Awaiting a finished task again simply gives its result.', gu: 'પૂરું થયેલું task ફરી await કરો તો સીધું પરિણામ મળે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Use "async all the way": if a method awaits something, make its callers async too.',
        gu: '"async ઠેઠ સુધી" રાખો: method કંઈક await કરે તો તેને call કરનારને પણ async બનાવો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Does `async` create a new thread?', gu: 'શું `async` નવો thread બનાવે છે?' },
      a: {
        en: 'No. `await` frees the current thread while waiting. A new thread is not needed for waiting on files or network. `Task.Run` is used to move CPU work to another thread.',
        gu: 'ના. `await` રાહ જોતી વખતે હાલના thread ને છૂટો કરે છે. File કે network ની રાહ માટે નવા thread ની જરૂર નથી. CPU નું કામ બીજા thread પર મોકલવા `Task.Run` વપરાય.',
      },
    },
    {
      q: { en: 'Why should you avoid `async void`?', gu: '`async void` કેમ ટાળવું?' },
      a: {
        en: 'The caller cannot await it or catch its errors. Use `async Task`. `async void` is only for event handlers.',
        gu: 'Call કરનાર તેને await કરી શકતો નથી કે તેની error પકડી શકતો નથી. `async Task` વાપરો. `async void` ફક્ત event handler માટે છે.',
      },
    },
  ],
};

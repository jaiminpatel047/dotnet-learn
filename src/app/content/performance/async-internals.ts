import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'async-internals',
  title: { en: 'Async Internals and Parallel Work', gu: 'Async ની અંદરની રીત અને Parallel કામ' },
  summary: {
    en: 'The state machine behind await, Task and Thread, thread pool starvation, parallel loops and cancellation.',
    gu: 'await પાછળનું state machine, Task અને Thread, thread pool starvation, parallel loops અને cancellation.',
  },
  difficulty: 'Hard',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'You already know how to write `async` and `await`. Here we look **inside**: the compiler turns an `async` method into a **state machine**, an object that remembers where it stopped and can continue later on any free thread.',
        gu: '`async` અને `await` લખતાં તમને આવડે છે. અહીં આપણે **અંદર** જોઈએ છીએ: compiler `async` method ને **state machine** બનાવે છે, એટલે એવો object જે ક્યાં અટક્યો હતો તે યાદ રાખે છે અને પછી કોઈ પણ ખાલી thread પર આગળ વધી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તે કેમ જોઈએ' } },
    {
      type: 'p',
      text: {
        en: 'The hardest production problems look like this: CPU is low, the database is fine, yet requests wait for 30 seconds. Very often the cause is **blocked threads**. You can only find it if you know what `await` really does.',
        gu: 'Production ના સૌથી અઘરા problems આવા દેખાય છે: CPU ઓછું, database બરાબર, છતાં requests 30 સેકન્ડ રાહ જુએ છે. ઘણી વાર કારણ **block થયેલા threads** હોય છે. `await` ખરેખર શું કરે છે તે જાણો તો જ તે શોધી શકો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A waiter takes your order, gives it to the kitchen, and serves other tables. A note on the order says which table and what comes next. A bad waiter stands at the kitchen door until your food is ready. With 10 such waiters, the 11th table gets no service even though the cooks are free.',
        gu: 'Waiter તમારો order લે છે, રસોડામાં આપે છે અને બીજાં table સંભાળે છે. Order ની ચિઠ્ઠીમાં લખેલું હોય છે કે કયું table અને હવે શું કરવાનું. ખરાબ waiter ખોરાક તૈયાર થાય ત્યાં સુધી રસોડાના દરવાજે ઊભો રહે છે. આવા 10 waiter હોય તો રસોઈયા નવરા હોવા છતાં 11મા table ને service મળતી નથી.',
      },
    },
    { type: 'h', text: { en: 'The state machine, step by step', gu: 'State machine, પગલું દર પગલું' } },
    {
      type: 'list',
      items: [
        { en: 'The compiler creates a type that holds the **local variables** as fields, plus a number called the **state**.', gu: 'Compiler એક type બનાવે છે જે **local variables** ને fields તરીકે અને **state** નામનો નંબર રાખે છે.' },
        { en: 'Calling the method runs it **synchronously** on the caller thread until the first `await` of a task that is not finished.', gu: 'Method call કરતાં તે caller ના thread પર **synchronously** ચાલે છે, પૂરા ન થયેલા task ના પહેલા `await` સુધી.' },
        { en: 'There it saves the state, registers a **continuation** ("call me again when done") and returns a `Task` to the caller. The thread is free.', gu: 'ત્યાં તે state સાચવે છે, **continuation** નોંધે છે ("પૂરું થાય ત્યારે મને ફરી બોલાવો") અને caller ને `Task` પાછું આપે છે. Thread છૂટો થાય છે.' },
        { en: 'When the awaited work ends, a thread calls `MoveNext` again and jumps to the saved state.', gu: 'રાહ જોવાતું કામ પૂરું થાય ત્યારે કોઈ thread ફરી `MoveNext` call કરે છે અને સાચવેલી state પર પહોંચે છે.' },
        { en: 'The last line, or an exception, completes the returned `Task`.', gu: 'છેલ્લી line, અથવા exception, પાછું આપેલું `Task` પૂરું કરે છે.' },
        { en: 'If the awaited task is **already finished**, there is no pause at all.', gu: 'રાહ જોવાતું task **પહેલેથી પૂરું** હોય તો કોઈ અટકાવ થતો જ નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Task is not Thread', gu: 'Task એ Thread નથી' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Thread', gu: 'Thread' },
        { en: 'Task', gu: 'Task' },
      ],
      rows: [
        [
          { en: 'What it is', gu: 'તે શું છે' },
          { en: 'A real worker that runs code.', gu: 'Code ચલાવતો ખરો worker.' },
          { en: 'A promise that some work will finish.', gu: 'કોઈ કામ પૂરું થશે તેવું વચન.' },
        ],
        [
          { en: 'Cost', gu: 'ખર્ચ' },
          { en: 'Heavy, with its own stack.', gu: 'ભારે, પોતાનો stack હોય છે.' },
          { en: 'A small object.', gu: 'નાનો object.' },
        ],
        [
          { en: 'While waiting for I/O', gu: 'I/O ની રાહ વખતે' },
          { en: 'A blocked thread does nothing but is still taken.', gu: 'Block થયેલો thread કંઈ કરતો નથી છતાં રોકાયેલો રહે છે.' },
          { en: 'An I/O task needs **no thread** while it waits.', gu: 'I/O task ને રાહ વખતે **કોઈ thread જોઈતો નથી**.' },
        ],
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Kind of work', gu: 'કામનો પ્રકાર' },
        { en: 'Use', gu: 'વાપરો' },
      ],
      rows: [
        [{ en: 'Waiting for database, HTTP or file', gu: 'Database, HTTP કે file ની રાહ' }, { en: '`await` an async API, `Task.WhenAll` for many.', gu: 'Async API ને `await` કરો, ઘણાં માટે `Task.WhenAll`.' }],
        [{ en: 'Many async calls with a limit', gu: 'મર્યાદા સાથે ઘણા async calls' }, { en: '`Parallel.ForEachAsync` with `MaxDegreeOfParallelism`.', gu: '`MaxDegreeOfParallelism` સાથે `Parallel.ForEachAsync`.' }],
        [{ en: 'Heavy CPU calculation on many items', gu: 'ઘણી items પર ભારે CPU ગણતરી' }, { en: '`Parallel.For`, `Parallel.ForEach` or PLINQ.', gu: '`Parallel.For`, `Parallel.ForEach` અથવા PLINQ.' }],
      ],
    },
    { type: 'h', text: { en: 'Thread pool starvation', gu: 'Thread pool starvation' } },
    {
      type: 'p',
      text: {
        en: 'Tasks run on the **thread pool**, a shared group of threads. It keeps about one thread per CPU core ready and adds more only **slowly**. If your code blocks them with `.Result`, `.Wait()` or `Thread.Sleep`, new work queues up. This is **starvation**.',
        gu: 'Tasks **thread pool** પર ચાલે છે, એટલે threads નો સહિયારો સમૂહ. તે લગભગ દરેક CPU core દીઠ એક thread તૈયાર રાખે છે અને વધુ threads **ધીમે ધીમે** ઉમેરે છે. તમારો code `.Result`, `.Wait()` કે `Thread.Sleep` થી તેમને block કરે તો નવું કામ કતારમાં અટકે છે. આ **starvation** છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'Signs: low CPU, growing response time, and a growing thread count.', gu: 'લક્ષણો: ઓછું CPU, વધતો response time અને વધતી thread સંખ્યા.' },
        { en: 'Watch it with `dotnet-counters monitor` and look at the thread pool queue length and thread count.', gu: '`dotnet-counters monitor` થી thread pool queue length અને thread count પર નજર રાખો.' },
        { en: 'Fix: be **async all the way**. Raising the minimum thread count only delays the problem.', gu: 'ઉપાય: **છેક સુધી async** રહો. Minimum thread count વધારવાથી problem ફક્ત મોડો થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Cancellation', gu: 'Cancellation' } },
    {
      type: 'p',
      text: {
        en: 'Cancellation in .NET is **cooperative**. A `CancellationTokenSource` sends the signal, the code that holds the `CancellationToken` must check it or pass it on. Nothing is killed by force. In ASP.NET Core, a `CancellationToken` parameter of an action is cancelled when the client goes away.',
        gu: '.NET માં cancellation **સહકારથી** ચાલે છે. `CancellationTokenSource` signal મોકલે છે, અને `CancellationToken` ધરાવતા code એ તે તપાસવો કે આગળ આપવો પડે. કંઈ જબરદસ્તી બંધ થતું નથી. ASP.NET Core માં client જતો રહે ત્યારે action નો `CancellationToken` parameter cancel થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Calling `.Result` or `.Wait()` on async code in a web request.', gu: 'Web request માં async code પર `.Result` કે `.Wait()` call કરવું.' },
        { en: '`async void` outside event handlers: the caller cannot await it and an exception can crash the process.', gu: 'Event handler સિવાય `async void`: caller તેને await કરી શકતો નથી અને exception process બંધ કરી શકે છે.' },
        { en: 'Wrapping an I/O call in `Task.Run` inside ASP.NET Core. It only moves work from one pool thread to another.', gu: 'ASP.NET Core માં I/O call ને `Task.Run` માં વીંટવું. તે કામ ફક્ત એક pool thread થી બીજા પર ખસેડે છે.' },
        { en: 'Passing an `async` lambda to `Parallel.ForEach`. Use `Parallel.ForEachAsync`.', gu: '`Parallel.ForEach` ને `async` lambda આપવી. `Parallel.ForEachAsync` વાપરો.' },
        { en: 'Using the same `DbContext` in several parallel tasks.', gu: 'અનેક parallel tasks માં એક જ `DbContext` વાપરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The method runs until the first real wait', gu: 'ઉદાહરણ 1: Method પહેલી ખરી રાહ સુધી ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: 'We control the moment the work finishes with a `TaskCompletionSource`. Look at the order of the lines.',
        gu: 'કામ ક્યારે પૂરું થાય તે આપણે `TaskCompletionSource` થી નક્કી કરીએ છીએ. Lines નો ક્રમ જુઓ.',
      },
    },
    {
      type: 'code',
      code: `var kitchen = new TaskCompletionSource<string>();

Console.WriteLine("1. Caller calls the method");
Task order = ServeAsync();
Console.WriteLine($"3. Caller got a task back. Completed: {order.IsCompleted}");

kitchen.SetResult("Dosa");
await order;
Console.WriteLine($"5. Completed: {order.IsCompleted}");

async Task ServeAsync()
{
    Console.WriteLine("2. Inside the method, before await");
    string dish = await kitchen.Task;
    Console.WriteLine($"4. Method continues with {dish}");
}`,
      output: `1. Caller calls the method
2. Inside the method, before await
3. Caller got a task back. Completed: False
4. Method continues with Dosa
5. Completed: True`,
    },
    { type: 'h', text: { en: 'Example 2: Write the state machine by hand', gu: 'ઉદાહરણ 2: State machine જાતે લખો' } },
    {
      type: 'p',
      text: {
        en: 'This is a very simple version of what the compiler generates. The `state` field tells `MoveNext` where to continue, and the local variable `first` has become a field. The real generated code is more optimised and also handles exceptions and the execution context.',
        gu: 'Compiler જે બનાવે છે તેનું આ ઘણું સાદું રૂપ છે. `state` field `MoveNext` ને કહે છે કે ક્યાંથી આગળ વધવું, અને local variable `first` field બની ગયો છે. ખરો generated code વધુ optimised હોય છે અને exceptions તથા execution context પણ સંભાળે છે.',
      },
    },
    {
      type: 'code',
      code: `var a = new TaskCompletionSource<int>();
var b = new TaskCompletionSource<int>();

var machine = new AddMachine(a.Task, b.Task);
machine.MoveNext();
Console.WriteLine("Returned to caller");

a.SetResult(10);
b.SetResult(32);

Console.WriteLine($"Result: {await machine.Result}");

class AddMachine(Task<int> firstTask, Task<int> secondTask)
{
    private readonly TaskCompletionSource<int> done = new();
    private int state;
    private int first;

    public Task<int> Result => done.Task;

    public void MoveNext()
    {
        Console.WriteLine($"MoveNext in state {state}");

        if (state == 0)
        {
            state = 1;
            if (!firstTask.IsCompleted)
            {
                firstTask.GetAwaiter().OnCompleted(MoveNext);
                return;
            }
        }

        if (state == 1)
        {
            first = firstTask.GetAwaiter().GetResult();
            state = 2;
            if (!secondTask.IsCompleted)
            {
                secondTask.GetAwaiter().OnCompleted(MoveNext);
                return;
            }
        }

        done.SetResult(first + secondTask.GetAwaiter().GetResult());
    }
}`,
      output: `MoveNext in state 0
Returned to caller
MoveNext in state 1
MoveNext in state 2
Result: 42`,
    },
    { type: 'h', text: { en: 'Example 3: Waiting without blocking threads', gu: 'ઉદાહરણ 3: Threads block કર્યા વગર રાહ' } },
    {
      type: 'p',
      text: {
        en: 'A thousand tasks wait at the same gate. If each waiting task held a thread we would need a thousand threads. With `await`, none is held.',
        gu: 'એક હજાર tasks એક જ દરવાજે રાહ જુએ છે. દરેક રાહ જોતું task thread રોકી રાખે તો હજાર threads જોઈએ. `await` સાથે એક પણ રોકાતો નથી.',
      },
    },
    {
      type: 'code',
      code: `var gate = new TaskCompletionSource();
int waiting = 0;

var tasks = Enumerable.Range(1, 1000).Select(async i =>
{
    Interlocked.Increment(ref waiting);
    await gate.Task;
    return i;
}).ToList();

Console.WriteLine($"Waiting tasks: {waiting}");
Console.WriteLine($"Fewer than 100 pool threads: {ThreadPool.ThreadCount < 100}");

gate.SetResult();
int[] results = await Task.WhenAll(tasks);
Console.WriteLine($"Sum: {results.Sum()}");`,
      output: `Waiting tasks: 1000
Fewer than 100 pool threads: True
Sum: 500500`,
    },
    {
      type: 'p',
      text: {
        en: 'Change `await gate.Task` to `gate.Task.Wait()` inside `Task.Run` and the picture changes completely: every waiting item now needs its own thread, and the pool adds them slowly.',
        gu: '`Task.Run` ની અંદર `await gate.Task` ને બદલે `gate.Task.Wait()` લખો તો ચિત્ર સાવ બદલાય છે: દરેક રાહ જોતી item ને પોતાનો thread જોઈએ, અને pool તે ધીમે ધીમે ઉમેરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: CPU work and limited async work', gu: 'ઉદાહરણ 4: CPU કામ અને મર્યાદિત async કામ' } },
    {
      type: 'p',
      text: {
        en: '`Parallel.For` splits CPU work across cores. `Parallel.ForEachAsync` runs async work but never more than the limit. We add with `Interlocked` because many threads write the same variable.',
        gu: '`Parallel.For` CPU કામ cores વચ્ચે વહેંચે છે. `Parallel.ForEachAsync` async કામ ચલાવે છે પણ મર્યાદાથી વધુ કદી નહીં. ઘણા threads એક જ variable લખે છે એટલે `Interlocked` થી ઉમેરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `long primes = 0;
Parallel.For(2, 10_000, n =>
{
    if (IsPrime(n))
    {
        Interlocked.Increment(ref primes);
    }
});
Console.WriteLine($"Primes below 10000: {primes}");

int running = 0;
int peak = 0;
var gate = new Lock();
var options = new ParallelOptions { MaxDegreeOfParallelism = 3 };

await Parallel.ForEachAsync(Enumerable.Range(1, 12), options, async (id, ct) =>
{
    int now = Interlocked.Increment(ref running);
    lock (gate)
    {
        peak = Math.Max(peak, now);
    }
    await Task.Delay(50, ct);
    Interlocked.Decrement(ref running);
});
Console.WriteLine($"Never more than 3 at once: {peak <= 3}");

static bool IsPrime(int n)
{
    for (int d = 2; d * d <= n; d++)
    {
        if (n % d == 0)
        {
            return false;
        }
    }
    return true;
}`,
      output: `Primes below 10000: 1229
Never more than 3 at once: True`,
    },
    { type: 'h', text: { en: 'Example 5: An import job that can be cancelled', gu: 'ઉદાહરણ 5: Cancel થઈ શકે તેવું import કામ' } },
    {
      type: 'p',
      text: {
        en: 'A realistic job has two reasons to stop: the user presses cancel, or it takes too long. A **linked** token source joins both. Here the "user" cancels after the third row.',
        gu: 'વાસ્તવિક કામ અટકવાનાં બે કારણ હોય છે: user cancel દબાવે, અથવા બહુ સમય લાગે. **Linked** token source બંનેને જોડે છે. અહીં "user" ત્રીજી row પછી cancel કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using var userCancel = new CancellationTokenSource();
using var timeout = new CancellationTokenSource(TimeSpan.FromSeconds(30));
using var linked = CancellationTokenSource.CreateLinkedTokenSource(userCancel.Token, timeout.Token);

int saved = 0;

try
{
    await ImportAsync(10, linked.Token);
}
catch (OperationCanceledException) when (userCancel.IsCancellationRequested)
{
    Console.WriteLine($"Cancelled by user after {saved} rows");
}
catch (OperationCanceledException)
{
    Console.WriteLine($"Timed out after {saved} rows");
}

async Task ImportAsync(int rows, CancellationToken ct)
{
    for (int row = 1; row <= rows; row++)
    {
        ct.ThrowIfCancellationRequested();
        await Task.Delay(10, ct);
        saved++;
        Console.WriteLine($"Saved row {row}");

        if (row == 3)
        {
            userCancel.Cancel();
        }
    }
}`,
      output: `Saved row 1
Saved row 2
Saved row 3
Cancelled by user after 3 rows`,
    },
    {
      type: 'list',
      items: [
        { en: 'Rows already saved stay saved. If that is not acceptable, use a transaction.', gu: 'સાચવાઈ ગયેલી rows સચવાયેલી રહે છે. તે ન ચાલે તો transaction વાપરો.' },
        { en: 'Dispose token sources, especially ones with a timeout.', gu: 'Token sources ને dispose કરો, ખાસ કરીને timeout વાળા.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Simple rule: **async for waiting, parallel for calculating, and a token for stopping.**',
        gu: 'સાદો નિયમ: **રાહ માટે async, ગણતરી માટે parallel, અને અટકાવવા માટે token.**',
      },
    },
  ],
  questions: [],
};

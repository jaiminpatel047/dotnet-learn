import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-api-streaming',
  title: { en: 'Streaming Responses', gu: 'Streaming responses' },
  summary: { en: 'Show the answer word by word, in the console and from an ASP.NET Core endpoint.', gu: 'જવાબ થોડો થોડો બતાવો, console માં અને ASP.NET Core endpoint માંથી.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Normally you wait until the whole answer is ready. With **streaming**, the API sends the answer in small pieces while Claude is still writing it.',
        gu: 'સામાન્ય રીતે આખો જવાબ તૈયાર થાય ત્યાં સુધી રાહ જોવી પડે છે. **Streaming** માં Claude લખતો હોય ત્યારે જ API જવાબ નાના ટુકડાઓમાં મોકલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'The user sees something quickly and does not think the app is stuck.', gu: 'User ને ઝડપથી કંઈક દેખાય છે અને app અટકી ગઈ છે એવું લાગતું નથી.' },
        { en: 'Long answers do not hit the HTTP request timeout. Use streaming when `MaxTokens` is large.', gu: 'લાંબા જવાબમાં HTTP request timeout થતો નથી. `MaxTokens` મોટો હોય ત્યારે streaming વાપરો.' },
        { en: 'The user can stop early, and you can cancel the request.', gu: 'User વચ્ચે રોકી શકે છે અને તમે request cancel કરી શકો છો.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a wedding feast, dishes are served one by one as they are ready. Nobody waits until the whole meal is on the plate. Total cooking time is the same, but you start eating much sooner.',
        gu: 'લગ્નના જમણવારમાં વાનગીઓ તૈયાર થાય તેમ એક પછી એક પીરસાય છે. આખું ભોજન થાળીમાં આવે ત્યાં સુધી કોઈ રાહ જોતું નથી. રાંધવાનો કુલ સમય એ જ છે, પણ જમવાનું ઘણું વહેલું શરૂ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: 'You call `CreateStreaming` instead of `Create` and read the events with `await foreach`. The events come in a fixed order.',
        gu: 'તમે `Create` ની જગ્યાએ `CreateStreaming` call કરો અને `await foreach` થી events વાંચો. Events નક્કી ક્રમમાં આવે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Event', gu: 'Event' },
        { en: 'C# method', gu: 'C# method' },
        { en: 'What it carries', gu: 'તેમાં શું હોય' },
      ],
      rows: [
        [{ en: 'message start', gu: 'message start' }, { en: '`TryPickStart`', gu: '`TryPickStart`' }, { en: 'Message details and input token count.', gu: 'Message ની વિગત અને input tokens.' }],
        [{ en: 'content block start', gu: 'content block start' }, { en: '`TryPickContentBlockStart`', gu: '`TryPickContentBlockStart`' }, { en: 'A new block begins (text, thinking, tool).', gu: 'નવો block શરૂ થાય (text, thinking, tool).' }],
        [{ en: 'content block delta', gu: 'content block delta' }, { en: '`TryPickContentBlockDelta`', gu: '`TryPickContentBlockDelta`' }, { en: 'The next small piece. Most events are these.', gu: 'આગળનો નાનો ટુકડો. મોટા ભાગના events આ હોય છે.' }],
        [{ en: 'content block stop', gu: 'content block stop' }, { en: '`TryPickContentBlockStop`', gu: '`TryPickContentBlockStop`' }, { en: 'The block is finished.', gu: 'Block પૂરો થયો.' }],
        [{ en: 'message delta', gu: 'message delta' }, { en: '`TryPickDelta`', gu: '`TryPickDelta`' }, { en: 'The stop reason and output tokens.', gu: 'Stop reason અને output tokens.' }],
        [{ en: 'message stop', gu: 'message stop' }, { en: '`TryPickStop`', gu: '`TryPickStop`' }, { en: 'The end.', gu: 'અંત.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'For a web page, your server reads the stream from Claude and forwards each piece to the browser using **Server-Sent Events (SSE)**: a normal HTTP response that stays open and sends lines starting with `data:`.',
        gu: 'Web page માટે તમારું server Claude માંથી stream વાંચે છે અને દરેક ટુકડો **Server-Sent Events (SSE)** થી browser ને મોકલે છે: સામાન્ય HTTP response જે ખુલ્લો રહે છે અને `data:` થી શરૂ થતી lines મોકલે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use it when a person is waiting and watching, or when the answer is long. For a background job that needs one complete result, a normal call is simpler, and for thousands of jobs a batch is cheaper.',
        gu: 'કોઈ માણસ રાહ જોઈને બેઠો હોય કે જવાબ લાંબો હોય ત્યારે વાપરો. એક પૂરું પરિણામ જોઈતું background કામ હોય તો સામાન્ય call સહેલો છે, અને હજારો કામ માટે batch સસ્તું પડે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `Console.WriteLine` for each piece. The answer breaks into many lines. Use `Console.Write`.', gu: 'દરેક ટુકડા માટે `Console.WriteLine` વાપરવું. જવાબ ઘણી lines માં તૂટી જાય. `Console.Write` વાપરો.' },
        { en: 'Forgetting that the stop reason arrives only near the end, in the message delta.', gu: 'ભૂલી જવું કે stop reason છેક અંતમાં message delta માં આવે છે.' },
        { en: 'Forgetting to flush the web response, so the browser gets everything at once.', gu: 'Web response flush કરવાનું ભૂલવું, એટલે browser ને બધું એક સાથે મળે.' },
        { en: 'Not catching errors in the middle of a stream. The SDK does not retry a stream that has already started.', gu: 'Stream ની વચ્ચે આવતી errors catch ન કરવી. શરૂ થઈ ગયેલી stream ને SDK ફરી અજમાવતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Stream to the console', gu: 'ઉદાહરણ 1: Console માં stream' } },
    {
      type: 'p',
      text: {
        en: 'We keep only the text pieces and print them as they arrive.',
        gu: 'આપણે ફક્ત text ના ટુકડા લઈએ છીએ અને આવે તેમ print કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

var parameters = new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 64000,
    Messages = [new UserMessageParam { Content = "Write a short poem about monsoon." }],
};

await foreach (var streamEvent in client.Messages.CreateStreaming(parameters))
{
    if (streamEvent.TryPickContentBlockDelta(out var delta) &&
        delta.Delta.TryPickText(out var text))
    {
        Console.Write(text.Text);
    }
}

Console.WriteLine();`,
    },
    { type: 'h', text: { en: 'Example 2: Collect the full text and the stop reason', gu: 'ઉદાહરણ 2: આખું text અને stop reason ભેગા કરો' } },
    {
      type: 'p',
      text: {
        en: 'Often you want to show the pieces **and** save the whole answer at the end.',
        gu: 'ઘણી વાર ટુકડા બતાવવા પણ હોય **અને** અંતે આખો જવાબ સાચવવો પણ હોય.',
      },
    },
    {
      type: 'code',
      code: `using System.Text;
using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();
var fullText = new StringBuilder();
string? stopReason = null;
long outputTokens = 0;

var parameters = new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 64000,
    Messages = [new UserMessageParam { Content = "Give me 5 tips to learn C#." }],
};

await foreach (var streamEvent in client.Messages.CreateStreaming(parameters))
{
    if (streamEvent.TryPickContentBlockDelta(out var block) &&
        block.Delta.TryPickText(out var text))
    {
        Console.Write(text.Text);
        fullText.Append(text.Text);
    }
    else if (streamEvent.TryPickDelta(out var message))
    {
        stopReason = message.Delta.StopReason?.Raw();
        outputTokens = message.Usage.OutputTokens;
    }
}

Console.WriteLine();
Console.WriteLine($"Characters: {fullText.Length}");
Console.WriteLine($"Stop reason: {stopReason}");
Console.WriteLine($"Output tokens: {outputTokens}");`,
    },
    { type: 'h', text: { en: 'Example 3: Show that Claude is thinking, and allow cancel', gu: 'ઉદાહરણ 3: Claude વિચારે છે તે બતાવો અને cancel કરવા દો' } },
    {
      type: 'p',
      text: {
        en: 'Thinking can take a while. We print the thinking summary first. Pressing `Ctrl + C` cancels the request through a `CancellationToken`.',
        gu: 'વિચારવામાં થોડો સમય લાગી શકે. પહેલાં thinking નો સારાંશ print કરીએ છીએ. `Ctrl + C` દબાવવાથી `CancellationToken` દ્વારા request cancel થાય છે.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();
using var cancel = new CancellationTokenSource();

Console.CancelKeyPress += (_, e) =>
{
    e.Cancel = true;
    cancel.Cancel();
};

var parameters = new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 64000,
    Thinking = new ThinkingConfigAdaptive { Display = Display.Summarized },
    Messages = [new UserMessageParam { Content = "Plan a 3 day trip to Kutch." }],
};

try
{
    await foreach (var streamEvent in client.Messages.CreateStreaming(parameters, cancel.Token))
    {
        if (!streamEvent.TryPickContentBlockDelta(out var block))
        {
            continue;
        }

        if (block.Delta.TryPickThinking(out var thinking))
        {
            Console.ForegroundColor = ConsoleColor.DarkGray;
            Console.Write(thinking.Thinking);
        }
        else if (block.Delta.TryPickText(out var text))
        {
            Console.ResetColor();
            Console.Write(text.Text);
        }
    }
}
catch (OperationCanceledException)
{
    Console.WriteLine("\\nStopped by user.");
}
finally
{
    Console.ResetColor();
}`,
    },
    { type: 'h', text: { en: 'Example 4: Stream from an ASP.NET Core endpoint', gu: 'ઉદાહરણ 4: ASP.NET Core endpoint માંથી stream' } },
    {
      type: 'p',
      text: {
        en: 'In a `dotnet new web` project on .NET 10 or later, return an `IAsyncEnumerable<string>` with `TypedResults.ServerSentEvents`. ASP.NET Core sends each piece to the browser as soon as it is ready.',
        gu: '.NET 10 કે નવા version ના `dotnet new web` project માં `IAsyncEnumerable<string>` ને `TypedResults.ServerSentEvents` થી return કરો. દરેક ટુકડો તૈયાર થતાં જ ASP.NET Core browser ને મોકલે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Runtime.CompilerServices;
using Anthropic;
using Anthropic.Models.Messages;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton(new AnthropicClient());
var app = builder.Build();

app.MapGet("/chat", (string question, AnthropicClient client, CancellationToken token) =>
    TypedResults.ServerSentEvents(Ask(client, question, token)));

app.Run();

static async IAsyncEnumerable<string> Ask(
    AnthropicClient client,
    string question,
    [EnumeratorCancellation] CancellationToken token)
{
    var parameters = new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 64000,
        Messages = [new UserMessageParam { Content = question }],
    };

    await foreach (var streamEvent in client.Messages.CreateStreaming(parameters, token))
    {
        if (streamEvent.TryPickContentBlockDelta(out var block) &&
            block.Delta.TryPickText(out var text))
        {
            yield return text.Text;
        }
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'In the browser, `new EventSource("/chat?question=hello")` receives the pieces in `onmessage`. `EventSource` reconnects when the response ends, so call `close()` when the answer is complete. Example 5 sends a clear "done" event for this.',
        gu: 'Browser માં `new EventSource("/chat?question=hello")` ટુકડા `onmessage` માં મેળવે છે. Response પૂરો થાય ત્યારે `EventSource` ફરી જોડાય છે, એટલે જવાબ પૂરો થાય ત્યારે `close()` call કરો. તે માટે ઉદાહરણ 5 ચોખ્ખો "done" event મોકલે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A safer endpoint with done and error events', gu: 'ઉદાહરણ 5: Done અને error events વાળો વધુ સલામત endpoint' } },
    {
      type: 'p',
      text: {
        en: 'This `POST` endpoint writes SSE itself. Each piece is turned into JSON so that line breaks inside the text do not break the format. The browser also learns whether the answer finished, was cut, or failed.',
        gu: 'આ `POST` endpoint SSE જાતે લખે છે. દરેક ટુકડાને JSON બનાવાય છે, જેથી text ની અંદરના line break થી format ન તૂટે. Browser ને એ પણ ખબર પડે છે કે જવાબ પૂરો થયો, કપાયો કે નિષ્ફળ ગયો.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;
using Anthropic;
using Anthropic.Exceptions;
using Anthropic.Models.Messages;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton(new AnthropicClient());
var app = builder.Build();

app.MapPost("/chat", async (ChatRequest request, AnthropicClient client, HttpContext http, ILogger<Program> logger) =>
{
    if (string.IsNullOrWhiteSpace(request.Question) || request.Question.Length > 4000)
    {
        http.Response.StatusCode = 400;
        return;
    }

    var token = http.RequestAborted;
    http.Response.ContentType = "text/event-stream";
    http.Response.Headers.CacheControl = "no-cache";

    async Task Send(string eventName, object data)
    {
        await http.Response.WriteAsync($"event: {eventName}\\ndata: {JsonSerializer.Serialize(data)}\\n\\n", token);
        await http.Response.Body.FlushAsync(token);
    }

    var parameters = new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 64000,
        Messages = [new UserMessageParam { Content = request.Question }],
    };

    try
    {
        string? stopReason = null;

        await foreach (var streamEvent in client.Messages.CreateStreaming(parameters, token))
        {
            if (streamEvent.TryPickContentBlockDelta(out var block) &&
                block.Delta.TryPickText(out var text))
            {
                await Send("text", new { text = text.Text });
            }
            else if (streamEvent.TryPickDelta(out var message))
            {
                stopReason = message.Delta.StopReason?.Raw();
            }
        }

        await Send("done", new { stopReason });
    }
    catch (OperationCanceledException) when (token.IsCancellationRequested)
    {
        logger.LogInformation("The browser closed the connection.");
    }
    catch (Exception ex) when (ex is AnthropicException or HttpRequestException)
    {
        logger.LogError(ex, "Claude stream failed");
        await Send("error", new { message = "Something went wrong. Please try again." });
    }
});

app.Run();

public record ChatRequest(string Question);`,
    },
    {
      type: 'list',
      items: [
        { en: '`EventSource` can only send `GET`. For this `POST` endpoint, read the response in the browser with `fetch` and its body reader.', gu: '`EventSource` ફક્ત `GET` મોકલી શકે છે. આ `POST` endpoint માટે browser માં `fetch` અને તેના body reader થી response વાંચો.' },
        { en: 'The real error goes to the log. The user sees only a simple message.', gu: 'સાચી error log માં જાય છે. User ને ફક્ત સાદો message દેખાય છે.' },
        { en: '`http.RequestAborted` cancels the Claude call when the user leaves, so you stop paying for unread text.', gu: 'User જતો રહે તો `http.RequestAborted` Claude નો call cancel કરે છે, એટલે ન વંચાતા text ના પૈસા બંધ થાય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If text still arrives all at once in production, check your reverse proxy. Some proxies hold (buffer) the response until it is complete.',
        gu: 'Production માં text હજુ એક સાથે આવે તો reverse proxy તપાસો. કેટલીક proxy response પૂરો થાય ત્યાં સુધી રોકી (buffer) રાખે છે.',
      },
    },
  ],
  questions: [],
};

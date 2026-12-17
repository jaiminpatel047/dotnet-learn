import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-api-start',
  title: { en: 'Claude API: First Request', gu: 'Claude API: પહેલી request' },
  summary: { en: 'Get access, install the C# SDK and send your first message to Claude.', gu: 'Access મેળવો, C# SDK install કરો અને Claude ને પહેલો message મોકલો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'The **Claude API** lets your own program talk to Claude. Your code sends a **request** with a question, and Claude sends back a **response** with the answer. An **SDK** is a ready-made library that does the HTTP work for you. For C# we use the official `Anthropic` NuGet package.',
        gu: '**Claude API** થી તમારો પોતાનો program Claude સાથે વાત કરી શકે છે. તમારો code સવાલ સાથે **request** મોકલે છે અને Claude જવાબ સાથે **response** પાછો મોકલે છે. **SDK** એ તૈયાર library છે જે HTTP નું કામ તમારા માટે કરે છે. C# માટે આપણે official `Anthropic` NuGet package વાપરીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The chat app is for people. The API is for **programs**. With the API you can add a help box to your website, summarise tickets every night, or read invoices without anyone copying and pasting.',
        gu: 'Chat app માણસો માટે છે. API **programs** માટે છે. API થી તમે website માં help box ઉમેરી શકો, રોજ રાત્રે tickets નો સારાંશ બનાવી શકો, કે કોઈ copy-paste કર્યા વગર invoices વાંચી શકો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a food delivery order. You send an order slip (the request), the kitchen prepares the food (Claude thinks and writes), and a parcel comes back (the response) with a bill (the tokens you used). Your account details prove who is ordering.',
        gu: 'ખાવાનું online order કરવા જેવું. તમે order ની ચિઠ્ઠી મોકલો છો (request), રસોડું ખાવાનું બનાવે છે (Claude વિચારે અને લખે છે), અને bill સાથે parcel પાછું આવે છે (response અને વપરાયેલા tokens). તમારી account ની વિગત બતાવે છે કે order કોણ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Getting access', gu: 'Access કેવી રીતે મળે' } },
    {
      type: 'list',
      items: [
        { en: 'Create an account in the **Claude Console** at `platform.claude.com`. It is separate from the claude.ai chat account.', gu: '`platform.claude.com` પર **Claude Console** માં account બનાવો. તે claude.ai chat account થી અલગ છે.' },
        { en: 'The API is billed by usage, so the account needs **credits** (look under Billing).', gu: 'API નું bill વપરાશ પ્રમાણે આવે છે, એટલે account માં **credits** જોઈએ (Billing માં જુઓ).' },
        { en: 'On your own computer, the easiest way is to sign in with the `ant` command line tool: `ant auth login`. No key to copy.', gu: 'તમારા પોતાના computer પર સૌથી સહેલો રસ્તો `ant` command line tool થી sign in કરવાનો છે: `ant auth login`. કોઈ key copy કરવાની નથી.' },
        { en: 'The other way, used on servers, is an **API key** created in the Console and stored in the `ANTHROPIC_API_KEY` environment variable.', gu: 'બીજો રસ્તો, જે server પર વપરાય છે, તે Console માં **API key** બનાવીને `ANTHROPIC_API_KEY` environment variable માં રાખવાનો છે.' },
      ],
    },
    { type: 'h', text: { en: 'Parts of a request', gu: 'Request ના ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`Model`', gu: '`Model`' }, { en: 'Which Claude model answers, for example `claude-opus-5-5`.', gu: 'કયો Claude model જવાબ આપશે, જેમ કે `claude-opus-5-5`.' }],
        [{ en: '`MaxTokens`', gu: '`MaxTokens`' }, { en: 'The longest answer allowed, counted in tokens.', gu: 'જવાબની સૌથી વધુ લંબાઈ, tokens માં.' }],
        [{ en: '`Messages`', gu: '`Messages`' }, { en: 'The conversation: what the user said and what Claude replied.', gu: 'વાતચીત: user એ શું કહ્યું અને Claude એ શું જવાબ આપ્યો.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A **token** is a small piece of text, often a part of a word. You pay for the tokens you send and the tokens you receive. The response holds a list of **content blocks**. A block can be text, thinking, or a request to use a tool, so your code picks the type it wants.',
        gu: '**Token** એ text નો નાનો ટુકડો છે, ઘણી વાર શબ્દનો એક ભાગ. તમે મોકલો તે અને તમને મળે તે tokens ના પૈસા લાગે છે. Response માં **content blocks** ની યાદી હોય છે. Block text, thinking કે tool વાપરવાની વિનંતી હોઈ શકે, એટલે તમારો code જોઈતો type પસંદ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use the API when software must get an answer by itself: chat inside your app, summaries, sorting emails, reading documents. For your own one-time question, the chat app is enough.',
        gu: 'Software ને જાતે જવાબ મેળવવો હોય ત્યારે API વાપરો: app ની અંદર chat, સારાંશ, emails ને જૂથમાં ગોઠવવા, documents વાંચવા. તમારા પોતાના એક વખતના સવાલ માટે chat app પૂરતી છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing the API key inside the code and pushing it to git. Anyone who sees it can spend your money.', gu: 'API key code માં લખીને git પર push કરવી. જે કોઈ જુએ તે તમારા પૈસા વાપરી શકે.' },
        { en: 'Calling the API from browser JavaScript. The key would be visible to every visitor. Call it from your server.', gu: 'Browser ના JavaScript માંથી API call કરવી. Key દરેક મુલાકાતીને દેખાય. Server પરથી call કરો.' },
        { en: 'Setting `MaxTokens` very small. The answer gets cut in the middle. Thinking tokens count inside it too.', gu: '`MaxTokens` ખૂબ નાનો રાખવો. જવાબ અધવચ્ચે કપાઈ જાય. Thinking ના tokens પણ તેમાં ગણાય છે.' },
        { en: 'Leaving an old `ANTHROPIC_API_KEY` set. It is used instead of your `ant auth login` sign-in.', gu: 'જૂનું `ANTHROPIC_API_KEY` set રહેવા દેવું. તે તમારા `ant auth login` sign-in ની જગ્યાએ વપરાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Create a project and sign in', gu: 'ઉદાહરણ 1: Project બનાવો અને sign in કરો' } },
    {
      type: 'p',
      text: {
        en: 'Run these in a terminal. Use **either** the sign-in **or** the API key, not both. The text `your-key-here` is only a placeholder.',
        gu: 'આ commands terminal માં ચલાવો. Sign-in **અથવા** API key, બેમાંથી એક જ વાપરો. `your-key-here` ફક્ત જગ્યા બતાવવા માટે છે.',
      },
    },
    {
      type: 'code',
      code: `dotnet new console -n ClaudeHello
cd ClaudeHello
dotnet add package Anthropic

# Option A (your own computer): sign in through the browser
ant auth login

# Option B (PowerShell): use an API key for this terminal window
$env:ANTHROPIC_API_KEY = "your-key-here"

dotnet run`,
    },
    {
      type: 'p',
      text: {
        en: 'The `ant` tool is installed separately. See the Claude API docs for how to install it on your system.',
        gu: '`ant` tool અલગથી install થાય છે. તમારા system પર કેવી રીતે install કરવું તે Claude API docs માં જુઓ.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Your first message', gu: 'ઉદાહરણ 2: તમારો પહેલો message' } },
    {
      type: 'p',
      text: {
        en: 'Put this in `Program.cs`. `new AnthropicClient()` finds your key or sign-in by itself.',
        gu: 'આ `Program.cs` માં મૂકો. `new AnthropicClient()` તમારી key કે sign-in જાતે શોધી લે છે.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

var response = await client.Messages.Create(new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 16000,
    Messages = [new UserMessageParam { Content = "What is an API? Answer in two lines." }],
});

foreach (var block in response.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Claude writes a new answer every time, so your words will differ. A sample reply: "An API is a set of rules that lets one program ask another for data or work. It is like a waiter between you and the kitchen."',
        gu: 'Claude દર વખતે નવો જવાબ લખે છે, એટલે તમારા શબ્દો અલગ હશે. નમૂનાનો જવાબ: "An API is a set of rules that lets one program ask another for data or work. It is like a waiter between you and the kitchen."',
      },
    },
    { type: 'h', text: { en: 'Example 3: Ask from the keyboard and see the tokens', gu: 'ઉદાહરણ 3: Keyboard થી પૂછો અને tokens જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`response.Usage` tells you how many tokens went in and came out. This is what you pay for.',
        gu: '`response.Usage` બતાવે છે કે કેટલા tokens ગયા અને આવ્યા. પૈસા આના લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

Console.Write("Your question: ");
string question = Console.ReadLine() ?? "";

if (string.IsNullOrWhiteSpace(question))
{
    Console.WriteLine("Please type a question.");
    return;
}

var response = await client.Messages.Create(new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 16000,
    Messages = [new UserMessageParam { Content = question }],
});

foreach (var block in response.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}

Console.WriteLine($"Input tokens: {response.Usage.InputTokens}");
Console.WriteLine($"Output tokens: {response.Usage.OutputTokens}");`,
    },
    { type: 'h', text: { en: 'Example 4: Handle a wrong or missing key', gu: 'ઉદાહરણ 4: ખોટી કે ન મળતી key સંભાળો' } },
    {
      type: 'p',
      text: {
        en: 'The SDK throws a clear exception type for each kind of problem. Catch the exact types first and the general one last.',
        gu: 'SDK દરેક પ્રકારની મુશ્કેલી માટે અલગ exception type throw કરે છે. ચોક્કસ types પહેલાં catch કરો અને સામાન્ય type છેલ્લે.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Exceptions;
using Anthropic.Models.Messages;

AnthropicClient client = new();

try
{
    var response = await client.Messages.Create(new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 16000,
        Messages = [new UserMessageParam { Content = "Say hello." }],
    });

    Console.WriteLine($"Connected. Reply used {response.Usage.OutputTokens} tokens.");
}
catch (AnthropicUnauthorizedException)
{
    Console.WriteLine("Sign in again or check ANTHROPIC_API_KEY.");
}
catch (AnthropicNotFoundException)
{
    Console.WriteLine("Check the model name.");
}
catch (AnthropicApiException ex)
{
    Console.WriteLine($"API error: {ex.StatusCode}");
}
catch (AnthropicIOException)
{
    Console.WriteLine("Network problem. Check your internet connection.");
}`,
    },
    { type: 'h', text: { en: 'Example 5: A reusable service in ASP.NET Core', gu: 'ઉદાહરણ 5: ASP.NET Core માં ફરી વાપરી શકાય તેવી service' } },
    {
      type: 'p',
      text: {
        en: 'In a web app, create **one** client and share it through dependency injection. The model name comes from configuration, so you can change it without changing code. First run `dotnet new web` and add the `Anthropic` package.',
        gu: 'Web app માં **એક જ** client બનાવો અને dependency injection થી બધે વાપરો. Model નું નામ configuration માંથી આવે છે, એટલે code બદલ્યા વગર બદલી શકાય. પહેલાં `dotnet new web` ચલાવો અને `Anthropic` package ઉમેરો.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSingleton(new AnthropicClient());
builder.Services.AddScoped<HelpDeskService>();
var app = builder.Build();

app.MapPost("/ask", async (AskRequest request, HelpDeskService helpDesk, CancellationToken token) =>
{
    if (string.IsNullOrWhiteSpace(request.Question) || request.Question.Length > 2000)
    {
        return Results.BadRequest("Send a question of 1 to 2000 characters.");
    }

    string answer = await helpDesk.AskAsync(request.Question, token);
    return Results.Ok(new { answer });
});

app.Run();

public record AskRequest(string Question);

public class HelpDeskService(AnthropicClient client, IConfiguration config)
{
    public async Task<string> AskAsync(string question, CancellationToken token)
    {
        var response = await client.Messages.Create(new MessageCreateParams
        {
            Model = config["Claude:Model"] ?? "claude-opus-5-5",
            MaxTokens = 16000,
            Messages = [new UserMessageParam { Content = question }],
        }, token);

        return string.Join("", response.Content.Select(b => b.Value).OfType<TextBlock>().Select(t => t.Text));
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The length check stops very large questions that would cost a lot.', gu: 'લંબાઈની તપાસ ખૂબ મોટા સવાલ રોકે છે, જેનો ખર્ચ ઘણો થાય.' },
        { en: 'The `CancellationToken` stops the call if the user closes the page.', gu: 'User page બંધ કરે તો `CancellationToken` call રોકી દે છે.' },
        { en: 'A real public endpoint also needs login and rate limiting.', gu: 'સાચા public endpoint માં login અને rate limiting પણ જોઈએ.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Model names and prices change over time. Check the Claude API docs at `platform.claude.com/docs` before you ship.',
        gu: 'Model ના નામ અને ભાવ સમય સાથે બદલાય છે. App બહાર પાડતાં પહેલાં `platform.claude.com/docs` પર Claude API docs જુઓ.',
      },
    },
  ],
  questions: [],
};

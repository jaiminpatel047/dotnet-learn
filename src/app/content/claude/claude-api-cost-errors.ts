import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-api-cost-errors',
  title: { en: 'Cost, Caching, Batches and Errors', gu: 'ખર્ચ, caching, batches અને errors' },
  summary: { en: 'Count tokens, pay less, choose a model and handle failures well.', gu: 'Tokens ગણો, ઓછા પૈસા ભરો, model પસંદ કરો અને નિષ્ફળતા સારી રીતે સંભાળો.' },
  difficulty: 'Hard',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'You pay per **token**: one price for input and a higher price for output. This lesson is about keeping the bill small and the app strong when something goes wrong.',
        gu: 'પૈસા **token** પ્રમાણે લાગે છે: input નો એક ભાવ અને output નો વધુ ભાવ. આ lesson bill નાનું રાખવા અને કંઈક બગડે ત્યારે app મજબૂત રાખવા વિશે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One test call costs very little. The same call a million times is a real bill. Networks also fail and limits are reached, so a production app must expect errors.',
        gu: 'એક test call નો ખર્ચ બહુ ઓછો. એ જ call દસ લાખ વાર થાય તો મોટું bill. Network પણ બગડે છે અને મર્યાદા પૂરી થાય છે, એટલે production app એ errors ની તૈયારી રાખવી પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like an electricity bill. You read the meter (usage), use a smaller appliance for small jobs (a smaller model), run heavy work at the cheap time (batches), and keep a plan for power cuts (retries and error handling).',
        gu: 'વીજળીના bill જેવું. Meter વાંચો (usage), નાના કામ માટે નાનું સાધન વાપરો (નાનો model), ભારે કામ સસ્તા સમયે કરો (batches), અને light જાય તેની તૈયારી રાખો (retries અને error handling).',
      },
    },
    { type: 'h', text: { en: 'Choosing a model', gu: 'Model પસંદ કરવો' } },
    {
      type: 'table',
      head: [
        { en: 'Model', gu: 'Model' },
        { en: 'Price per million tokens (input / output)', gu: 'દસ લાખ tokens નો ભાવ (input / output)' },
        { en: 'Good for', gu: 'શેના માટે સારો' },
      ],
      rows: [
        [{ en: '`claude-fable-5-2`', gu: '`claude-fable-5-2`' }, { en: '$8 / $40', gu: '$8 / $40' }, { en: 'The most demanding reasoning and long agent work.', gu: 'સૌથી અઘરો તર્ક અને લાંબું agent કામ.' }],
        [{ en: '`claude-opus-5-5`', gu: '`claude-opus-5-5`' }, { en: '$4 / $20', gu: '$4 / $20' }, { en: 'The default in this course. Strong all-round.', gu: 'આ course નો default. બધાં કામમાં મજબૂત.' }],
        [{ en: '`claude-sonnet-5-5`', gu: '`claude-sonnet-5-5`' }, { en: '$2 / $10', gu: '$2 / $10' }, { en: 'Everyday work where speed matters.', gu: 'ઝડપ જોઈએ તેવાં રોજિંદા કામ.' }],
        [{ en: '`claude-haiku-5-5`', gu: '`claude-haiku-5-5`' }, { en: '$0.10 / $0.50 (short prompts)', gu: '$0.10 / $0.50 (ટૂંકા prompt)' }, { en: 'Very large volumes of simple work.', gu: 'ખૂબ મોટી સંખ્યામાં સહેલાં કામ.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'These names and prices are from the time of writing and **will change**. Check the official pricing page. Before moving to a cheaper model, also try lower **effort**, and test both on your own real questions.',
        gu: 'આ નામ અને ભાવ લખાણના સમયના છે અને **બદલાશે**. Official pricing page જુઓ. સસ્તા model પર જતાં પહેલાં ઓછો **effort** પણ અજમાવો, અને બંનેને તમારા સાચા સવાલ પર test કરો.',
      },
    },
    { type: 'h', text: { en: 'Three ways to pay less', gu: 'ઓછા પૈસા ભરવાની ત્રણ રીત' } },
    {
      type: 'list',
      items: [
        { en: '**Send less**: short system prompt, only the needed history and documents.', gu: '**ઓછું મોકલો**: ટૂંકો system prompt, ફક્ત જરૂરી history અને documents.' },
        { en: '**Prompt caching**: mark the part that repeats. Later requests read it at a small part of the input price. Writing the cache costs a little more than normal input, and by default it lives 5 minutes.', gu: '**Prompt caching**: જે ભાગ વારંવાર આવે તેને mark કરો. પછીની requests તેને input ભાવના નાના ભાગમાં વાંચે છે. Cache લખવાનો ભાવ સામાન્ય input થી થોડો વધુ છે, અને default માં તે 5 મિનિટ રહે છે.' },
        { en: '**Batches**: send many requests together and collect later, at **50 percent** of the price. Most finish within an hour, but it can take up to 24 hours.', gu: '**Batches**: ઘણી requests એક સાથે મોકલો અને પછી પરિણામ લો, **50 ટકા** ભાવે. મોટા ભાગની એક કલાકમાં પતે છે, પણ 24 કલાક સુધી લાગી શકે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Caching works on the **start** of the request (tools, then system, then messages). If one character there changes, for example a current time in the system prompt, the cache is missed. Very short prompts are not cached at all.',
        gu: 'Caching request ની **શરૂઆત** પર કામ કરે છે (પહેલાં tools, પછી system, પછી messages). ત્યાં એક અક્ષર પણ બદલાય, જેમ કે system prompt માં હાલનો સમય, તો cache મળતું નથી. ખૂબ ટૂંકા prompt cache થતા જ નથી.',
      },
    },
    { type: 'h', text: { en: 'Errors and retries', gu: 'Errors અને retries' } },
    {
      type: 'table',
      head: [
        { en: 'Status', gu: 'Status' },
        { en: 'Meaning', gu: 'અર્થ' },
        { en: 'What to do', gu: 'શું કરવું' },
      ],
      rows: [
        [{ en: '400', gu: '400' }, { en: 'The request is wrong.', gu: 'Request ખોટી છે.' }, { en: 'Fix the code. Retrying will not help.', gu: 'Code સુધારો. ફરી મોકલવાથી ફાયદો નથી.' }],
        [{ en: '401 / 403', gu: '401 / 403' }, { en: 'Bad credential or not allowed.', gu: 'ખોટી ઓળખ કે પરવાનગી નથી.' }, { en: 'Check the key and settings.', gu: 'Key અને settings તપાસો.' }],
        [{ en: '404', gu: '404' }, { en: 'Unknown model or address.', gu: 'અજાણ્યો model કે address.' }, { en: 'Check the model name.', gu: 'Model નું નામ તપાસો.' }],
        [{ en: '429', gu: '429' }, { en: 'Too many requests, or spend limit.', gu: 'ઘણી requests, કે ખર્ચની મર્યાદા.' }, { en: 'Slow down or raise limits.', gu: 'ધીમા પડો કે મર્યાદા વધારો.' }],
        [{ en: '500 / 529', gu: '500 / 529' }, { en: 'Server problem or too busy.', gu: 'Server ની મુશ્કેલી કે વધુ ભાર.' }, { en: 'Try again later.', gu: 'થોડી વાર પછી પ્રયાસ કરો.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The SDK **already retries** errors where retrying can help, 2 times by default. Do not write your own retry loop around it. Change `MaxRetries` instead.',
        gu: 'જ્યાં ફરી પ્રયાસથી ફાયદો થાય ત્યાં SDK **પોતે retry કરે છે**, default માં 2 વાર. તેની આસપાસ પોતાની retry loop ન લખો. તેના બદલે `MaxRetries` બદલો.',
      },
    },
    { type: 'h', text: { en: 'When to use what', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'A user waiting on the screen needs a normal or streaming call. Night jobs belong in batches. A long document or system prompt asked about many times belongs in the cache.',
        gu: 'Screen સામે રાહ જોતા user માટે સામાન્ય કે streaming call. રાતનાં કામ batches માં. વારંવાર પુછાતો લાંબો document કે system prompt cache માં.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Guessing token counts from the number of words, or using a tool made for another AI model.', gu: 'શબ્દો ગણીને tokens નો અંદાજ લગાવવો, કે બીજા AI model નું tool વાપરવું.' },
        { en: 'Thinking caching works without checking `CacheReadInputTokens`.', gu: '`CacheReadInputTokens` તપાસ્યા વગર માની લેવું કે caching ચાલે છે.' },
        { en: 'Matching batch results by position. They can arrive in any order, so use `CustomID`.', gu: 'Batch નાં પરિણામ ક્રમથી મેળવવાં. તે કોઈ પણ ક્રમમાં આવી શકે, એટલે `CustomID` વાપરો.' },
        { en: 'Showing the raw error to the user instead of logging it.', gu: 'Error log કરવાને બદલે સીધી user ને બતાવવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Count tokens before sending', gu: 'ઉદાહરણ 1: મોકલતાં પહેલાં tokens ગણો' } },
    {
      type: 'p',
      text: {
        en: 'The token counting call tells you the input size without creating an answer. We turn it into an estimated cost using the Opus 5.5 input price from the table.',
        gu: 'Token counting call જવાબ બનાવ્યા વગર input નું કદ કહે છે. Table ના Opus 5.5 input ભાવથી આપણે અંદાજિત ખર્ચ કાઢીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

string article = File.ReadAllText("article.txt");

MessageTokensCount count = await client.Messages.CountTokens(new MessageCountTokensParams
{
    Model = "claude-opus-5-5",
    Messages = [new UserMessageParam { Content = $"Summarise this:\\n{article}" }],
});

decimal inputPricePerMillion = 4.00m;
decimal cost = count.InputTokens * inputPricePerMillion / 1_000_000m;

Console.WriteLine($"Input tokens: {count.InputTokens}");
Console.WriteLine($"Estimated input cost: {cost:0.000000} USD");`,
    },
    { type: 'h', text: { en: 'Example 2: Cache a long system prompt', gu: 'ઉદાહરણ 2: લાંબો system prompt cache કરો' } },
    {
      type: 'p',
      text: {
        en: 'The rule book is sent with `CacheControl`. Run both questions within 5 minutes. The first normally writes the cache and the second reads it.',
        gu: 'નિયમોની ચોપડી `CacheControl` સાથે મોકલાય છે. બંને સવાલ 5 મિનિટની અંદર ચલાવો. સામાન્ય રીતે પહેલો cache લખે છે અને બીજો વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

string ruleBook = File.ReadAllText("rules.txt");

foreach (string question in new[] { "Can I work from home?", "What are the office timings?" })
{
    var response = await client.Messages.Create(new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 16000,
        System = new List<TextBlockParam>
        {
            new() { Text = ruleBook, CacheControl = new CacheControlEphemeral() },
        },
        Messages = [new UserMessageParam { Content = question }],
    });

    Console.WriteLine($"Normal input: {response.Usage.InputTokens}");
    Console.WriteLine($"Written to cache: {response.Usage.CacheCreationInputTokens}");
    Console.WriteLine($"Read from cache: {response.Usage.CacheReadInputTokens}");
}`,
    },
    {
      type: 'p',
      text: {
        en: 'If both cache numbers stay 0, the text is probably too short to be cached.',
        gu: 'બંને cache આંકડા 0 રહે તો લખાણ કદાચ cache થવા માટે ખૂબ ટૂંકું છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Process many items with a batch', gu: 'ઉદાહરણ 3: Batch થી ઘણી items' } },
    {
      type: 'p',
      text: {
        en: 'Each request gets a `CustomID` so we can match its result. We check every minute until the batch has `ended`.',
        gu: 'દરેક request ને `CustomID` આપીએ છીએ જેથી પરિણામ મેળવી શકાય. Batch `ended` થાય ત્યાં સુધી દર મિનિટે તપાસીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;
using Anthropic.Models.Messages.Batches;

AnthropicClient client = new();

var reviews = new Dictionary<string, string>
{
    ["review-1"] = "The food was cold and late.",
    ["review-2"] = "Loved the dhokla, will order again.",
};

var batch = await client.Messages.Batches.Create(new BatchCreateParams
{
    Requests = reviews.Select(review => new Request
    {
        CustomID = review.Key,
        Params = new()
        {
            Model = "claude-opus-5-5",
            MaxTokens = 16000,
            Messages =
            [
                new UserMessageParam { Content = $"Reply with one word, positive or negative: {review.Value}" },
            ],
        },
    }).ToList(),
});

while (batch.ProcessingStatus != "ended")
{
    await Task.Delay(TimeSpan.FromMinutes(1));
    batch = await client.Messages.Batches.Retrieve(batch.ID);
}

await foreach (var item in client.Messages.Batches.ResultsStreaming(batch.ID))
{
    if (item.Result.TryPickSucceeded(out var ok))
    {
        foreach (var text in ok.Message.Content.Select(b => b.Value).OfType<TextBlock>())
        {
            Console.WriteLine($"{item.CustomID}: {text.Text}");
        }
    }
    else
    {
        Console.WriteLine($"{item.CustomID}: not completed");
    }
}`,
    },
    { type: 'h', text: { en: 'Example 4: Timeouts, retries and typed errors', gu: 'ઉદાહરણ 4: Timeout, retries અને typed errors' } },
    {
      type: 'p',
      text: {
        en: 'Set the limits once on the client, then catch from the most specific exception to the most general one.',
        gu: 'મર્યાદા client પર એક વાર set કરો, પછી સૌથી ચોક્કસ exception થી સૌથી સામાન્ય તરફ catch કરો.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Exceptions;
using Anthropic.Models.Messages;

AnthropicClient client = new()
{
    MaxRetries = 4,
    Timeout = TimeSpan.FromMinutes(2),
};

try
{
    var response = await client.Messages.Create(new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 16000,
        Messages = [new UserMessageParam { Content = "Give me one productivity tip." }],
    });

    foreach (var block in response.Content)
    {
        if (block.TryPickText(out var text))
        {
            Console.WriteLine(text.Text);
        }
    }
}
catch (AnthropicBadRequestException ex)
{
    Console.WriteLine($"Fix the request: {ex.Message}");
}
catch (AnthropicRateLimitException)
{
    Console.WriteLine("Still rate limited after retries. Try again later.");
}
catch (Anthropic5xxException)
{
    Console.WriteLine("The service is busy or has a problem.");
}
catch (AnthropicApiException ex)
{
    Console.WriteLine($"Other API error: {ex.StatusCode}");
}
catch (AnthropicIOException)
{
    Console.WriteLine("Could not reach the API.");
}
catch (TaskCanceledException)
{
    Console.WriteLine("The request timed out.");
}`,
    },
    { type: 'h', text: { en: 'Example 5: A production wrapper with fallback and cost log', gu: 'ઉદાહરણ 5: Fallback અને ખર્ચના log સાથે production wrapper' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes Claude declines a request (`refusal`). With **fallbacks** set to the default, the API can serve it again on a recommended model inside the same call. This option is on the **beta** messages path. The class also logs the estimated cost of every call.',
        gu: 'ક્યારેક Claude request નકારે છે (`refusal`). **Fallbacks** ને default પર રાખો તો API એ જ call માં ભલામણ કરેલા model પર ફરી અજમાવી શકે છે. આ option **beta** messages path પર છે. Class દરેક call નો અંદાજિત ખર્ચ પણ log કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Beta.Messages;

var claude = new ClaudeGateway(new AnthropicClient());
Console.WriteLine(await claude.AskAsync("Write a polite payment reminder."));

public class ClaudeGateway(AnthropicClient client)
{
    public async Task<string> AskAsync(string prompt)
    {
        var response = await client.Beta.Messages.Create(new MessageCreateParams
        {
            Model = "claude-opus-5-5",
            MaxTokens = 16000,
            Betas = ["server-side-fallback-2026-07-01"],
            Fallbacks = new Default(),
            Messages = [new BetaUserMessageParam { Content = prompt }],
        });

        decimal cost = (response.Usage.InputTokens * 4.00m + response.Usage.OutputTokens * 20.00m) / 1_000_000m;
        Console.WriteLine($"[log] in {response.Usage.InputTokens}, out {response.Usage.OutputTokens}, about {cost:0.0000} USD");

        if (response.StopReason == "refusal")
        {
            return "We cannot help with this request.";
        }

        var answer = "";
        foreach (var block in response.Content)
        {
            if (block.TryPickText(out var text))
            {
                answer += text.Text;
            }
        }

        return answer;
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The price numbers are written here for learning. In a real app, keep them in configuration, and note that a fallback model has its own price.', gu: 'ભાવ શીખવા માટે અહીં લખ્યા છે. સાચી app માં configuration માં રાખો, અને ધ્યાન રાખો કે fallback model નો પોતાનો ભાવ હોય છે.' },
        { en: 'Fallbacks work on the Claude API but not on every cloud platform.', gu: 'Fallbacks Claude API પર ચાલે છે, પણ દરેક cloud platform પર નહીં.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Set a spending limit and watch the usage page in the Claude Console from the first day.',
        gu: 'પહેલા દિવસથી Claude Console માં ખર્ચની મર્યાદા રાખો અને usage page જોતા રહો.',
      },
    },
  ],
  questions: [],
};

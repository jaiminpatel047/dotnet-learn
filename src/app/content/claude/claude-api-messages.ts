import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-api-messages',
  title: { en: 'Messages, History and Thinking', gu: 'Messages, history અને thinking' },
  summary: { en: 'Give Claude a role, keep a conversation, read why it stopped and control how hard it thinks.', gu: 'Claude ને role આપો, વાતચીત યાદ રાખો, તે કેમ અટક્યો તે વાંચો અને તે કેટલું વિચારે તે નક્કી કરો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Almost everything goes through one call, **Messages**. You send a list of turns: `user` turns and `assistant` turns. Beside the list you can send a **system prompt**, which holds standing instructions such as the role, the tone and the rules.',
        gu: 'લગભગ બધું એક જ call થી થાય છે, **Messages**. તમે વાતના વારા (turns) ની યાદી મોકલો છો: `user` turns અને `assistant` turns. યાદી ઉપરાંત **system prompt** મોકલી શકાય, જેમાં કાયમી સૂચનાઓ હોય છે, જેમ કે role, બોલવાની રીત અને નિયમો.',
      },
    },
    { type: 'h', text: { en: 'Why we need history', gu: 'History ની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The API is **stateless**. Claude does not remember your last request. If you want it to remember, your program must send the old turns again together with the new one.',
        gu: 'API **stateless** છે. Claude ને તમારી છેલ્લી request યાદ રહેતી નથી. યાદ રખાવવું હોય તો તમારા program એ જૂના turns નવા turn સાથે ફરી મોકલવા પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Imagine a doctor who forgets every visit. You carry your file each time. The file is the **history**, and the hospital rules on the wall are the **system prompt**.',
        gu: 'એવા doctor ની કલ્પના કરો જે દરેક મુલાકાત ભૂલી જાય છે. તમે દર વખતે તમારી file સાથે લઈ જાઓ છો. File એ **history** છે, અને દીવાલ પર લખેલા hospital ના નિયમો **system prompt** છે.',
      },
    },
    { type: 'h', text: { en: 'Why did Claude stop?', gu: 'Claude કેમ અટક્યો?' } },
    {
      type: 'p',
      text: {
        en: 'Every response has a `StopReason`. Check it before you trust the answer.',
        gu: 'દરેક response માં `StopReason` હોય છે. જવાબ પર ભરોસો કરતાં પહેલાં તે તપાસો.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Stop reason', gu: 'Stop reason' },
        { en: 'Meaning and what to do', gu: 'અર્થ અને શું કરવું' },
      ],
      rows: [
        [{ en: '`end_turn`', gu: '`end_turn`' }, { en: 'Claude finished. Use the answer.', gu: 'Claude નું કામ પૂરું. જવાબ વાપરો.' }],
        [{ en: '`max_tokens`', gu: '`max_tokens`' }, { en: 'The answer was cut. Raise `MaxTokens`.', gu: 'જવાબ કપાઈ ગયો. `MaxTokens` વધારો.' }],
        [{ en: '`stop_sequence`', gu: '`stop_sequence`' }, { en: 'It wrote one of your stop words.', gu: 'તમે આપેલો stop શબ્દ લખાયો.' }],
        [{ en: '`tool_use`', gu: '`tool_use`' }, { en: 'Claude wants you to run a tool and send the result.', gu: 'Claude ઇચ્છે છે કે તમે tool ચલાવીને પરિણામ મોકલો.' }],
        [{ en: '`pause_turn`', gu: '`pause_turn`' }, { en: 'A long server tool paused. Send the reply back to continue.', gu: 'લાંબું server tool થોભ્યું. આગળ ચલાવવા જવાબ પાછો મોકલો.' }],
        [{ en: '`refusal`', gu: '`refusal`' }, { en: 'Claude declined. Show a polite message and read `StopDetails`.', gu: 'Claude એ ના પાડી. નમ્ર message બતાવો અને `StopDetails` વાંચો.' }],
        [{ en: '`model_context_window_exceeded`', gu: '`model_context_window_exceeded`' }, { en: 'The conversation is full. Treat the answer as cut.', gu: 'વાતચીતની જગ્યા ભરાઈ ગઈ. જવાબ અધૂરો ગણો.' }],
      ],
    },
    { type: 'h', text: { en: 'Thinking and effort', gu: 'Thinking અને effort' } },
    {
      type: 'p',
      text: {
        en: 'Before answering, Claude can **think**: it works through the problem first. With **adaptive thinking**, Claude decides when and how much to think. On `claude-opus-5-5` thinking is always on. You control the depth with **effort**: `low`, `medium` (the default on this model), `high`, `xhigh` or `max`. More effort can give better answers, but it takes more time and tokens.',
        gu: 'જવાબ આપતાં પહેલાં Claude **think** કરી શકે છે: તે પહેલાં સવાલ પર વિચારે છે. **Adaptive thinking** માં ક્યારે અને કેટલું વિચારવું તે Claude જાતે નક્કી કરે છે. `claude-opus-5-5` માં thinking હંમેશા ચાલુ હોય છે. ઊંડાઈ **effort** થી નક્કી થાય છે: `low`, `medium` (આ model માં default), `high`, `xhigh` કે `max`. વધુ effort થી સારો જવાબ મળી શકે, પણ સમય અને tokens વધુ લાગે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'Thinking tokens are billed as output and count inside `MaxTokens`.', gu: 'Thinking tokens નું bill output તરીકે થાય છે અને તે `MaxTokens` માં ગણાય છે.' },
        { en: 'The thinking text is hidden by default. Ask for a **summary** with `Display.Summarized`.', gu: 'Thinking નું લખાણ default માં છુપાયેલું હોય છે. **સારાંશ** જોવા `Display.Summarized` વાપરો.' },
        { en: 'Old code that sets `temperature` or a thinking budget (`budget_tokens`) does not belong on current models. Use effort.', gu: '`temperature` કે thinking budget (`budget_tokens`) set કરતો જૂનો code નવા models માટે નથી. Effort વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'When to use what', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Put things that stay the same in the system prompt. Put the real question in a user turn. Use low effort for simple sorting or short answers, and high effort for hard reasoning and code.',
        gu: 'જે કાયમ સરખું રહે તે system prompt માં મૂકો. સાચો સવાલ user turn માં મૂકો. સહેલા વર્ગીકરણ કે ટૂંકા જવાબ માટે ઓછો effort, અને અઘરા તર્ક કે code માટે વધુ effort વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Sending only the new question and wondering why Claude forgot the earlier one.', gu: 'ફક્ત નવો સવાલ મોકલવો અને પછી વિચારવું કે Claude જૂનો કેમ ભૂલી ગયો.' },
        { en: 'Saving only the text of a reply into history. Send back **all content blocks**, including thinking blocks, unchanged.', gu: 'History માં જવાબનું ફક્ત text રાખવું. Thinking blocks સહિત **બધા content blocks** બદલ્યા વગર પાછા મોકલો.' },
        { en: 'Letting history grow forever. Every turn is sent and paid for again.', gu: 'History ને અનંત વધવા દેવી. દરેક turn ફરી મોકલાય છે અને તેના પૈસા ફરી લાગે છે.' },
        { en: 'Trying to write the start of Claude\'s answer yourself (prefill). Current models reject it.', gu: 'Claude ના જવાબની શરૂઆત જાતે લખવાનો પ્રયાસ (prefill). નવા models તે સ્વીકારતા નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A system prompt', gu: 'ઉદાહરણ 1: System prompt' } },
    {
      type: 'p',
      text: {
        en: 'The `System` text gives Claude a role and limits. The user does not have to repeat it.',
        gu: '`System` નું લખાણ Claude ને role અને મર્યાદા આપે છે. User એ તે ફરી કહેવું પડતું નથી.',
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
    System = "You are a patient C# teacher. Use simple English. Keep answers under 80 words.",
    Messages = [new UserMessageParam { Content = "What is an interface?" }],
});

foreach (var block in response.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}`,
    },
    { type: 'h', text: { en: 'Example 2: Keep the conversation', gu: 'ઉદાહરણ 2: વાતચીત જાળવો' } },
    {
      type: 'p',
      text: {
        en: 'A console chat. After each reply we add Claude\'s whole reply to the list. `block.Json` copies each block exactly as it came.',
        gu: 'Console chat. દરેક જવાબ પછી Claude નો આખો જવાબ યાદીમાં ઉમેરીએ છીએ. `block.Json` દરેક block જેવો આવ્યો તેવો જ copy કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();
List<MessageParam> history = [];

while (true)
{
    Console.Write("You: ");
    string? input = Console.ReadLine();
    if (string.IsNullOrWhiteSpace(input))
    {
        break;
    }

    history.Add(new UserMessageParam { Content = input });

    var response = await client.Messages.Create(new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 16000,
        Messages = history,
    });

    foreach (var block in response.Content)
    {
        if (block.TryPickText(out var text))
        {
            Console.WriteLine($"Claude: {text.Text}");
        }
    }

    history.Add(new AssistantMessageParam
    {
        Content = response.Content.Select(b => new ContentBlockParam(b.Json)).ToList(),
    });
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Type "My name is Asha" and then "What is my name?". Claude can answer only because both turns were sent.',
        gu: '"My name is Asha" લખો અને પછી "What is my name?". બંને turns મોકલાયા છે એટલે જ Claude જવાબ આપી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Check the stop reason', gu: 'ઉદાહરણ 3: Stop reason તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'We keep `MaxTokens` small on purpose, so a long answer may be cut. The code tells the user what happened.',
        gu: 'આપણે જાણી જોઈને `MaxTokens` નાનો રાખ્યો છે, એટલે લાંબો જવાબ કપાઈ શકે. Code user ને જણાવે છે કે શું થયું.',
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
    MaxTokens = 300,
    Messages = [new UserMessageParam { Content = "Explain the history of computers in detail." }],
});

foreach (var block in response.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}

if (response.StopReason == "max_tokens")
{
    Console.WriteLine("[The answer was cut. Raise MaxTokens.]");
}
else if (response.StopReason == "refusal")
{
    Console.WriteLine($"[Claude declined. Category: {response.StopDetails?.Category}]");
}
else
{
    Console.WriteLine("[Complete answer]");
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Thinking also uses this limit, so with a very small value you may even get no text at all.',
        gu: 'Thinking પણ આ મર્યાદા વાપરે છે, એટલે ખૂબ નાની value હોય તો કદાચ text જ ન મળે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Control effort and see a thinking summary', gu: 'ઉદાહરણ 4: Effort નક્કી કરો અને thinking નો સારાંશ જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'A puzzle needs reasoning, so we ask for high effort and a readable summary of the thinking.',
        gu: 'કોયડા માટે તર્ક જોઈએ, એટલે વધુ effort અને thinking નો વાંચી શકાય તેવો સારાંશ માંગીએ છીએ.',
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
    Thinking = new ThinkingConfigAdaptive { Display = Display.Summarized },
    OutputConfig = new OutputConfig { Effort = Effort.High },
    Messages =
    [
        new UserMessageParam
        {
            Content = "A bat and a ball cost 110 rupees. The bat costs 100 rupees more than the ball. What does the ball cost?",
        },
    ],
});

foreach (var block in response.Content)
{
    if (block.TryPickThinking(out var thinking))
    {
        Console.WriteLine($"[thinking] {thinking.Thinking}");
    }
    else if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The correct answer is 5 rupees, but the wording of the reply will differ each time. With a very easy question Claude may skip the thinking block.',
        gu: 'સાચો જવાબ 5 રૂપિયા છે, પણ જવાબના શબ્દો દર વખતે અલગ હશે. ખૂબ સહેલા સવાલમાં Claude thinking block છોડી પણ દે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A support chat class', gu: 'ઉદાહરણ 5: Support chat class' } },
    {
      type: 'p',
      text: {
        en: 'A realistic class that holds one conversation, handles a cut or declined answer, and does not save a bad turn into history.',
        gu: 'એક વાસ્તવિક class જે એક વાતચીત સાચવે છે, કપાયેલો કે નકારેલો જવાબ સંભાળે છે, અને ખરાબ turn ને history માં રાખતો નથી.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

var chat = new SupportChat(new AnthropicClient());

Console.WriteLine(await chat.SendAsync("My order 4512 has not arrived."));
Console.WriteLine(await chat.SendAsync("What was my order number?"));

public class SupportChat(AnthropicClient client)
{
    private const string Rules =
        "You are a support agent for a book shop. Be polite and short. " +
        "If you do not know something, say so. Never promise a refund.";

    private readonly List<MessageParam> history = [];

    public async Task<string> SendAsync(string userText)
    {
        List<MessageParam> attempt = [.. history, new UserMessageParam { Content = userText }];

        var response = await client.Messages.Create(new MessageCreateParams
        {
            Model = "claude-opus-5-5",
            MaxTokens = 16000,
            System = Rules,
            OutputConfig = new OutputConfig { Effort = Effort.Low },
            Messages = attempt,
        });

        if (response.StopReason == "refusal")
        {
            return "Sorry, I cannot help with that. A person from our team will contact you.";
        }

        if (response.StopReason == "max_tokens")
        {
            return "The answer became too long. Please ask a smaller question.";
        }

        history.Add(new UserMessageParam { Content = userText });
        history.Add(new AssistantMessageParam
        {
            Content = response.Content.Select(b => new ContentBlockParam(b.Json)).ToList(),
        });

        return string.Join("", response.Content.Select(b => b.Value).OfType<TextBlock>().Select(t => t.Text));
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Use one `SupportChat` object for each user. Never share history between users.', gu: 'દરેક user માટે અલગ `SupportChat` object વાપરો. Users વચ્ચે history કદી વહેંચશો નહીં.' },
        { en: 'The history here lives in memory. A real app saves it in a database.', gu: 'અહીં history memory માં રહે છે. સાચી app તેને database માં સાચવે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The API can also retry a declined request on another model for you (the **fallbacks** option). The cost and errors lesson shows it.',
        gu: 'નકારેલી request ને API બીજા model પર ફરી અજમાવી શકે છે (**fallbacks** option). ખર્ચ અને errors વાળા lesson માં તે બતાવ્યું છે.',
      },
    },
  ],
  questions: [],
};

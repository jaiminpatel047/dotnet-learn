import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-intro',
  title: { en: 'Meet Claude', gu: 'Claude ને ઓળખો' },
  summary: { en: 'What Claude is, how a developer uses it, and why you must check its answers.', gu: 'Claude શું છે, developer તેને કેવી રીતે વાપરે છે, અને તેના જવાબ કેમ ચકાસવા પડે.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Claude** is an AI assistant made by the company **Anthropic**. You write a request in normal language, called a **prompt**, and Claude writes a reply. It can explain code, write code, find bugs, summarize documents and answer questions.',
        gu: '**Claude** એ **Anthropic** કંપનીનો બનાવેલો AI assistant છે. તમે સામાન્ય ભાષામાં વિનંતી લખો છો, જેને **prompt** કહે છે, અને Claude જવાબ લખે છે. તે code સમજાવી શકે, code લખી શકે, bugs શોધી શકે, documents નો સારાંશ આપી શકે અને પ્રશ્નોના જવાબ આપી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why developers use it', gu: 'Developers તેને કેમ વાપરે છે' } },
    {
      type: 'p',
      text: {
        en: 'A developer spends a lot of time reading old code, searching for the meaning of an error and writing repeated code. Claude can do a first draft of this work quickly, so you get more time to think and to check.',
        gu: 'Developer નો ઘણો સમય જૂનો code વાંચવામાં, error નો અર્થ શોધવામાં અને એકનો એક code લખવામાં જાય છે. Claude આ કામનો પહેલો draft ઝડપથી બનાવી શકે, એટલે તમને વિચારવા અને ચકાસવા વધુ સમય મળે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a very well-read new colleague. They know many languages and tools, but on the first day they do not know your project, your customers or your rules. If you explain well, you get good help. And you still review their work before it goes live.',
        gu: 'એક ખૂબ ભણેલા નવા સહકર્મીની કલ્પના કરો. તેને ઘણી languages અને tools આવડે છે, પણ પહેલા દિવસે તમારો project, તમારા customers કે તમારા નિયમો ખબર નથી. તમે સારી રીતે સમજાવો તો સારી મદદ મળે. અને છતાં live કરતાં પહેલાં તમે તેનું કામ તપાસો છો.',
      },
    },
    { type: 'h', text: { en: 'The model family', gu: 'Model family' } },
    {
      type: 'p',
      text: {
        en: 'A **model** is the "brain" that produces the reply. Claude comes in several families. A more capable model usually costs more and takes more time.',
        gu: '**Model** એ જવાબ બનાવનારું "મગજ" છે. Claude ની ઘણી families છે. વધુ સક્ષમ model સામાન્ય રીતે વધુ મોંઘું હોય છે અને વધુ સમય લે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Family', gu: 'Family' },
        { en: 'Good for', gu: 'શેના માટે સારું' },
      ],
      rows: [
        [{ en: 'Fable', gu: 'Fable' }, { en: 'The most demanding reasoning and very long tasks.', gu: 'સૌથી અઘરું reasoning અને ખૂબ લાંબાં કામ.' }],
        [{ en: 'Opus', gu: 'Opus' }, { en: 'Hard coding and knowledge work. A good default.', gu: 'અઘરું coding અને જ્ઞાનનું કામ. સારો default.' }],
        [{ en: 'Sonnet', gu: 'Sonnet' }, { en: 'Balance of speed and ability for everyday work.', gu: 'રોજના કામ માટે ઝડપ અને ક્ષમતાનું સંતુલન.' }],
        [{ en: 'Haiku', gu: 'Haiku' }, { en: 'Fast and low cost, for many small jobs.', gu: 'ઝડપી અને સસ્તું, ઘણાં નાનાં કામ માટે.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Model names, versions and prices change often. Before you build something, check the current list in the official Claude documentation.',
        gu: 'Model નાં નામ, versions અને ભાવ વારંવાર બદલાય છે. કંઈ બનાવતા પહેલાં official Claude documentation માં હાલની યાદી જુઓ.',
      },
    },
    { type: 'h', text: { en: 'Three ways a developer uses Claude', gu: 'Developer Claude ને ત્રણ રીતે વાપરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Way', gu: 'રીત' },
        { en: 'What happens', gu: 'શું થાય છે' },
        { en: 'Use it when', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [
          { en: 'Claude app', gu: 'Claude app' },
          { en: 'You chat in the browser, desktop or mobile app and paste what is needed.', gu: 'Browser, desktop કે mobile app માં chat કરો અને જરૂરી વસ્તુ paste કરો.' },
          { en: 'Learning, ideas, small code questions.', gu: 'શીખવા, વિચારો અને code ના નાના પ્રશ્નો માટે.' },
        ],
        [
          { en: 'Claude Code', gu: 'Claude Code' },
          { en: 'A coding agent that reads your project, edits files and runs commands.', gu: 'તમારો project વાંચતો, files બદલતો અને commands ચલાવતો coding agent.' },
          { en: 'Real work inside a project.', gu: 'Project ની અંદરના ખરા કામ માટે.' },
        ],
        [
          { en: 'Claude API', gu: 'Claude API' },
          { en: 'Your own program sends a request and gets the reply.', gu: 'તમારો પોતાનો program request મોકલે અને જવાબ મેળવે.' },
          { en: 'Adding AI features to your app.', gu: 'તમારી app માં AI features ઉમેરવા.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'How it works, simply', gu: 'સરળ રીતે, તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'You send text, and sometimes files or images. Together this is the **context**.', gu: 'તમે text, અને ક્યારેક files કે images મોકલો છો. આ બધું મળીને **context** કહેવાય.' },
        { en: 'Text is handled in small pieces called **tokens**. API usage is billed by tokens.', gu: 'Text ને **tokens** નામના નાના ટુકડામાં વાંચવામાં આવે છે. API નું billing tokens પ્રમાણે થાય છે.' },
        { en: 'The model writes the reply piece by piece, so the same question can give a differently worded answer next time.', gu: 'Model જવાબ ટુકડે ટુકડે લખે છે, એટલે એ જ પ્રશ્નનો જવાબ બીજી વાર જુદા શબ્દોમાં આવી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Limits you must remember', gu: 'યાદ રાખવા જેવી મર્યાદાઓ' } },
    {
      type: 'list',
      items: [
        { en: 'It can be **wrong while sounding sure**. It may invent a method, a setting or a package that does not exist.', gu: 'તે **પૂરા વિશ્વાસથી ખોટું** કહી શકે. અસ્તિત્વમાં ન હોય એવી method, setting કે package બનાવી કાઢે.' },
        { en: 'Its knowledge stops at some date. New library versions may be unknown to it unless you give it the documentation or a search tool.', gu: 'તેનું જ્ઞાન એક તારીખ સુધીનું છે. Documentation કે search tool ન આપો તો library નાં નવાં versions તેને ખબર ન હોય.' },
        { en: 'It only knows about your project what it can see.', gu: 'તમારા project વિશે તે એટલું જ જાણે છે જેટલું તે જોઈ શકે.' },
        { en: 'The API does not remember your earlier requests by itself. Your program sends the conversation history again.', gu: 'API તમારી અગાઉની requests પોતે યાદ રાખતું નથી. તમારો program વાતચીતનો history ફરી મોકલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'How to check an answer', gu: 'જવાબ કેવી રીતે ચકાસવો' } },
    {
      type: 'list',
      items: [
        { en: 'Build the code and run it. Do not judge it only by reading.', gu: 'Code build કરીને ચલાવો. ફક્ત વાંચીને નક્કી ન કરો.' },
        { en: 'Test normal values and edge values such as zero, empty and very large.', gu: 'સામાન્ય values સાથે zero, ખાલી અને ખૂબ મોટી values પણ test કરો.' },
        { en: 'Open the official documentation for important facts.', gu: 'મહત્વની હકીકતો માટે official documentation ખોલો.' },
        { en: 'Ask Claude why. If you cannot explain a line, do not ship it.', gu: 'Claude ને "કેમ" પૂછો. કોઈ line તમે સમજાવી ન શકો તો તેને ship ન કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Copying code into your project without running it.', gu: 'ચલાવ્યા વગર code project માં copy કરવો.' },
        { en: 'Asking about "my error" without pasting the error.', gu: 'Error paste કર્યા વગર "મારી error" વિશે પૂછવું.' },
        { en: 'Pasting passwords or API keys into a chat.', gu: 'Chat માં passwords કે API keys paste કરવી.' },
        { en: 'Letting it do all the thinking, so you stop learning.', gu: 'બધું વિચારવાનું તેના પર છોડવું, જેથી તમે શીખતા બંધ થાઓ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first question in the app', gu: 'ઉદાહરણ 1: App માં પહેલો પ્રશ્ન' } },
    {
      type: 'p',
      text: {
        en: 'Open the Claude app and type this. It says who you are and how you want the answer.',
        gu: 'Claude app ખોલીને આ લખો. તેમાં તમે કોણ છો અને જવાબ કેવો જોઈએ તે કહ્યું છે.',
      },
    },
    {
      type: 'code',
      code: `I am a beginner learning C#.
Explain what a List<T> is using one example from a school,
then show 5 lines of code. Keep it short.`,
    },
    {
      type: 'p',
      text: {
        en: 'The reply will be worded differently each time. A good reply explains a list as something like a class register and shows `Add` and a `foreach` loop.',
        gu: 'જવાબના શબ્દો દર વખતે જુદા હશે. સારો જવાબ list ને class ના હાજરીપત્રક જેવું સમજાવશે અને `Add` તથા `foreach` loop બતાવશે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Start Claude Code', gu: 'ઉદાહરણ 2: Claude Code શરૂ કરો' } },
    {
      type: 'p',
      text: {
        en: 'These are Windows **PowerShell** commands. The first one installs Claude Code, so open a new terminal after it finishes. You need a Claude subscription or a Claude Console account to log in.',
        gu: 'આ Windows **PowerShell** ની commands છે. પહેલી command Claude Code install કરે છે, એટલે તે પૂરી થાય પછી નવું terminal ખોલો. Login કરવા Claude subscription કે Claude Console account જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `# Install (Windows PowerShell)
irm https://claude.ai/install.ps1 | iex

# In a new terminal: check the installation
claude --version

# Go to your project and start a session
cd MyShop
claude`,
    },
    {
      type: 'p',
      text: {
        en: 'Inside the session you can type `explain this project`. Install commands can change, so check `code.claude.com/docs` if one fails.',
        gu: 'Session ની અંદર તમે `explain this project` લખી શકો. Install commands બદલાઈ શકે, એટલે command fail થાય તો `code.claude.com/docs` જુઓ.',
      },
    },
    { type: 'h', text: { en: 'Example 3: One question from the terminal', gu: 'ઉદાહરણ 3: Terminal માંથી એક પ્રશ્ન' } },
    {
      type: 'p',
      text: {
        en: '`claude -p` answers once and then exits. You can also send the output of another command into it.',
        gu: '`claude -p` એક વાર જવાબ આપીને બંધ થાય છે. બીજી command નું output પણ તેમાં મોકલી શકાય.',
      },
    },
    {
      type: 'code',
      code: `claude -p "what does the dotnet restore command do?"

# Send build errors to Claude
dotnet build | claude -p "explain the first error in simple words"`,
    },
    { type: 'h', text: { en: 'Example 4: Call Claude from C#', gu: 'ઉદાહરણ 4: C# માંથી Claude ને બોલાવો' } },
    {
      type: 'p',
      text: {
        en: 'First run `dotnet new console` and `dotnet add package Anthropic`. Put your API key in the `ANTHROPIC_API_KEY` environment variable, never in the code. API calls are paid.',
        gu: 'પહેલાં `dotnet new console` અને `dotnet add package Anthropic` ચલાવો. API key `ANTHROPIC_API_KEY` environment variable માં રાખો, code માં કદી નહીં. API calls ના પૈસા લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Beta.Messages;

AnthropicClient client = new(); // reads ANTHROPIC_API_KEY

var response = await client.Beta.Messages.Create(new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 16000,
    Betas = ["server-side-fallback-2026-07-01"],
    Fallbacks = new Default(),
    Messages = [new BetaUserMessageParam { Content = "Explain async and await in 3 lines." }],
});

if (response.StopReason == "refusal")
{
    Console.WriteLine("Claude declined this request.");
    return;
}

foreach (var text in response.Content.Select(b => b.Value).OfType<BetaTextBlock>())
{
    Console.WriteLine(text.Text);
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The reply is a list of **content blocks**. We print only the text blocks.', gu: 'જવાબ **content blocks** ની યાદી છે. આપણે ફક્ત text blocks print કરીએ છીએ.' },
        { en: '`Fallbacks` asks the API to try a suitable other model if a safety check declines the request. It is a beta feature.', gu: 'Safety check request નકારે તો `Fallbacks` API ને બીજું યોગ્ય model અજમાવવા કહે છે. આ beta feature છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Check code before you trust it', gu: 'ઉદાહરણ 5: ભરોસો કરતાં પહેલાં code ચકાસો' } },
    {
      type: 'p',
      text: {
        en: 'Suppose an assistant gave you `IsLeapYear` as `year % 4 == 0`. It looks right. A small test with known answers shows the problem.',
        gu: 'ધારો કે assistant એ `IsLeapYear` માટે `year % 4 == 0` આપ્યું. તે સાચું લાગે છે. જાણીતા જવાબો સાથેનો નાનો test ભૂલ બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `var cases = new (int Year, bool Expected)[]
{
    (2024, true),
    (2025, false),
    (1900, false),
    (2000, true),
};

foreach (var (year, expected) in cases)
{
    bool actual = IsLeapYear(year);
    string result = actual == expected ? "OK" : "WRONG";
    Console.WriteLine($"{year}: {actual} {result}");
}

bool IsLeapYear(int year) => year % 4 == 0;`,
      output: `2024: True OK
2025: False OK
1900: True WRONG
2000: True OK`,
    },
    {
      type: 'p',
      text: {
        en: 'The correct rule is `year % 4 == 0 && year % 100 != 0 || year % 400 == 0`. In real .NET code use the built-in `DateTime.IsLeapYear`.',
        gu: 'સાચો નિયમ `year % 4 == 0 && year % 100 != 0 || year % 400 == 0` છે. ખરા .NET code માં તૈયાર `DateTime.IsLeapYear` વાપરો.',
      },
    },
  ],
  questions: [],
};

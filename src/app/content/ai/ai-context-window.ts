import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-context-window',
  title: { en: 'Context Window', gu: 'Context Window' },
  summary: { en: 'The limited amount of text a model can work with at one time, and how to use it well.', gu: 'Model એક સમયે જેટલા મર્યાદિત text સાથે કામ કરી શકે તે, અને તેને સારી રીતે વાપરવાની રીત.' },
  difficulty: 'Easy',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: 'The **context window** is the maximum number of tokens a model can handle in one request: your instructions, the history, documents, tool results and the answer it writes.', gu: '**Context window** એટલે model એક request માં વધુમાં વધુ જેટલા tokens સંભાળી શકે: તમારી instructions, history, documents, tool results અને તે જે જવાબ લખે તે.' } },
    { type: 'h', text: { en: 'Why it matters', gu: 'તે કેમ મહત્વનું છે' } },
    { type: 'p', text: { en: 'A chat model API usually remembers nothing between calls. Your program sends the history again each time, so long chats grow, cost more, answer slower and can finally stop fitting. Sizes differ between models and change often, so check the documentation of your model.', gu: 'Chat model API સામાન્ય રીતે બે calls વચ્ચે કંઈ યાદ રાખતી નથી. તમારો program દર વખતે history ફરી મોકલે છે, એટલે લાંબી chat વધતી જાય છે, મોંઘી અને ધીમી થાય છે અને અંતે સમાતી નથી. Model પ્રમાણે size અલગ હોય છે અને વારંવાર બદલાય છે, એટલે તમારા model ના documentation જુઓ.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'It is like a study table. Only what is on the table can be read right now. A bigger table holds more, but a crowded table makes it harder to find the important page.', gu: 'તે ભણવાના table જેવું છે. Table પર જે છે તે જ અત્યારે વાંચી શકાય. મોટા table પર વધુ સમાય, પણ ભીડ વાળા table પર મહત્વનું પાનું શોધવું અઘરું બને છે.' } },
    { type: 'h', text: { en: 'What fills the window', gu: 'Window શાનાથી ભરાય છે' } },
    {
      type: 'code',
      code: `|<----------------------- context window ----------------------->|
| system prompt | tools | documents | history | new question | answer |
                                                              ^ reserve space`,
    },
    { type: 'h', text: { en: 'Ways to manage it', gu: 'સંભાળવાની રીતો' } },
    {
      type: 'table',
      head: [{ en: 'Method', gu: 'રીત' }, { en: 'Good for', gu: 'શા માટે સારું' }, { en: 'Risk', gu: 'જોખમ' }],
      rows: [
        [{ en: 'Keep recent messages', gu: 'તાજા messages રાખો' }, { en: 'Simple chats.', gu: 'સાદી chats.' }, { en: 'Old facts are lost.', gu: 'જૂની હકીકતો ખોવાય.' }],
        [{ en: 'Summarise old messages', gu: 'જૂના messages નો સારાંશ' }, { en: 'Long conversations.', gu: 'લાંબી વાતચીત.' }, { en: 'Details can be dropped.', gu: 'વિગતો છૂટી શકે.' }],
        [{ en: 'Retrieve only needed parts', gu: 'જરૂરી ભાગ જ શોધો' }, { en: 'Large document sets.', gu: 'મોટા document સંગ્રહ.' }, { en: 'Search can miss.', gu: 'Search ચૂકી શકે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Filling the whole window with input and leaving no room for the answer.', gu: 'આખી window input થી ભરી દેવી અને જવાબ માટે જગ્યા ન છોડવી.' },
        { en: 'Sending every document "just in case". More text can make the answer worse.', gu: '"કદાચ કામ આવે" એમ માની બધા documents મોકલવા. વધુ text જવાબ ખરાબ કરી શકે.' },
        { en: 'Cutting history in the middle of a message or separating a tool call from its result.', gu: 'History ને message ની વચ્ચેથી કાપવી કે tool call ને તેના result થી અલગ કરવું.' },
        { en: 'Confusing context with training. What you send is not learned for next time.', gu: 'Context ને training સમજવું. તમે જે મોકલો છો તે આગળ માટે શીખાતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Estimate the size', gu: 'ઉદાહરણ 1: Size નો અંદાજ' } },
    { type: 'p', text: { en: 'A rough guess of 4 characters per token is fine for early English estimates. It is wrong for code and many languages, so use the token counter of your provider for real limits.', gu: 'શરૂઆતના English અંદાજ માટે 4 characters દીઠ 1 token ચાલે. Code અને ઘણી ભાષાઓ માટે તે ખોટો પડે છે, એટલે સાચી limit માટે તમારા provider નો token counter વાપરો.' } },
    {
      type: 'code',
      code: `int Estimate(string text) => (text.Length + 3) / 4;

string system = "You are a helpful support assistant.";
string question = "How do I reset my password?";
string manual = new string('x', 8000);

Console.WriteLine($"system:   {Estimate(system)} tokens");
Console.WriteLine($"question: {Estimate(question)} tokens");
Console.WriteLine($"manual:   {Estimate(manual)} tokens");`,
      output: `system:   9 tokens
question: 7 tokens
manual:   2000 tokens`,
    },
    { type: 'h', text: { en: 'Example 2: Make a budget', gu: 'ઉદાહરણ 2: Budget બનાવો' } },
    { type: 'p', text: { en: 'Reserve room for the answer first, then see what is left for documents. The numbers are only for this exercise.', gu: 'પહેલાં જવાબ માટે જગ્યા અનામત રાખો, પછી documents માટે શું બચે છે તે જુઓ. સંખ્યાઓ ફક્ત આ અભ્યાસ માટે છે.' } },
    {
      type: 'code',
      code: `int window = 8000;
var used = new (string Part, int Tokens)[]
{
    ("system prompt", 600), ("tools", 900), ("history", 2500), ("reserved answer", 2000),
};

foreach (var (part, tokens) in used)
    Console.WriteLine($"{part,-16}{tokens,5}");

int left = window - used.Sum(u => u.Tokens);
Console.WriteLine($"{"left for docs",-16}{left,5}");
Console.WriteLine(left < 0 ? "Too big: trim the history" : "Fits");`,
      output: `system prompt     600
tools             900
history          2500
reserved answer  2000
left for docs    2000
Fits`,
    },
    { type: 'h', text: { en: 'Example 3: A sliding window', gu: 'ઉદાહરણ 3: Sliding window' } },
    { type: 'p', text: { en: 'Walk from the newest message backwards and keep messages while they fit. The system prompt is always kept.', gu: 'સૌથી નવા message થી પાછળ જાઓ અને સમાય ત્યાં સુધી messages રાખો. System prompt હંમેશા રહે છે.' } },
    {
      type: 'code',
      code: `var history = new (string Text, int Tokens)[]
{
    ("My name is Asha", 300), ("Order 1001 is late", 400), ("It was a blue bag", 500),
    ("Can I change the address?", 350), ("Use my office address", 250),
};

int budget = 1200;
int systemTokens = 100;
int used = systemTokens;
var kept = new List<string>();

foreach (var message in history.Reverse())
{
    if (used + message.Tokens > budget) break;
    used += message.Tokens;
    kept.Insert(0, message.Text);
}

Console.WriteLine($"Kept {kept.Count} of {history.Length} messages, {used}/{budget} tokens");
foreach (var text in kept) Console.WriteLine($"- {text}");`,
      output: `Kept 3 of 5 messages, 1200/1200 tokens
- It was a blue bag
- Can I change the address?
- Use my office address`,
    },
    { type: 'p', text: { en: 'The name and the order number are gone. The next example fixes that.', gu: 'નામ અને order number જતા રહ્યા. આગળનું ઉદાહરણ તે સુધારે છે.' } },
    { type: 'h', text: { en: 'Example 4: Keep the important facts', gu: 'ઉદાહરણ 4: મહત્વની હકીકતો જાળવો' } },
    { type: 'p', text: { en: 'Before dropping old messages, store what matters in a short note. In a real app you can ask the model to write this summary.', gu: 'જૂના messages છોડતાં પહેલાં મહત્વની વાત ટૂંકી નોંધમાં સાચવો. સાચી app માં આ સારાંશ model પાસે લખાવી શકો.' } },
    {
      type: 'code',
      code: `var history = new List<string>
{
    "name=Asha", "Hello!", "order=1001", "The bag is blue",
    "Thanks", "Please use my office address", "When will it arrive?",
};
int keepLast = 2;

var old = history.Take(history.Count - keepLast).ToList();
var facts = old.Where(m => m.Contains('=')).ToList();

var context = new List<string> { "Known facts: " + string.Join(", ", facts) };
context.AddRange(history.TakeLast(keepLast));

foreach (var line in context) Console.WriteLine(line);
Console.WriteLine($"{history.Count} messages became {context.Count} lines");`,
      output: `Known facts: name=Asha, order=1001
Please use my office address
When will it arrive?
7 messages became 3 lines`,
    },
    { type: 'h', text: { en: 'Example 5: Choose documents for the budget', gu: 'ઉદાહરણ 5: Budget માટે documents પસંદ કરો' } },
    { type: 'p', text: { en: 'Give each document a relevance score, take the best ones that fit, and drop weak matches even if there is space.', gu: 'દરેક document ને relevance score આપો, સમાય તેવા શ્રેષ્ઠ લો, અને જગ્યા હોય તો પણ નબળા match છોડો.' } },
    {
      type: 'code',
      code: `var docs = new (string Name, double Score, int Tokens)[]
{
    ("refund-policy", 0.92, 900), ("full-handbook", 0.75, 5000),
    ("refund-faq", 0.81, 600), ("holiday-list", 0.12, 200), ("payment-times", 0.64, 700),
};

int budget = 2500;
int used = 0;

foreach (var doc in docs.OrderByDescending(d => d.Score))
{
    bool take = doc.Score >= 0.5 && used + doc.Tokens <= budget;
    if (take) used += doc.Tokens;
    Console.WriteLine($"{(take ? "take" : "skip")} {doc.Name,-14} score {doc.Score:F2} tokens {doc.Tokens}");
}

Console.WriteLine($"Used {used} of {budget}");`,
      output: `take refund-policy  score 0.92 tokens 900
take refund-faq     score 0.81 tokens 600
skip full-handbook  score 0.75 tokens 5000
take payment-times  score 0.64 tokens 700
skip holiday-list   score 0.12 tokens 200
Used 2200 of 2500`,
    },
    { type: 'tip', text: { en: 'Send what the model needs for this question, not everything you have. Log token usage so you can see the window filling up.', gu: 'તમારી પાસે જે બધું છે તે નહીં, આ પ્રશ્ન માટે model ને જે જોઈએ તે મોકલો. Token વપરાશ log કરો જેથી window ભરાતી દેખાય.' } },
  ],
  questions: [],
};

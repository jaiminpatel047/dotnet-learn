import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-hallucinations',
  title: { en: 'Hallucinations', gu: 'Hallucinations' },
  summary: { en: 'A model can state false things with full confidence, so ground it, let it say "I do not know" and verify.', gu: 'Model ખોટી વાત પૂરા આત્મવિશ્વાસથી કહી શકે, એટલે તેને source આપો, "ખબર નથી" કહેવા દો અને તપાસો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **hallucination** is an answer that sounds right but is false or made up: a fake date, a method that does not exist, a quote nobody said.',
        gu: '**Hallucination** એટલે સાચો લાગતો પણ ખોટો કે ઉપજાવેલો જવાબ: ખોટી તારીખ, અસ્તિત્વમાં ન હોય તેવી method, કોઈએ ન કહેલું અવતરણ.',
      },
    },
    { type: 'h', text: { en: 'Why it happens', gu: 'તે કેમ થાય છે' } },
    {
      type: 'p',
      text: {
        en: 'A language model produces **likely text**, not looked-up facts. When it lacks knowledge, a likely-sounding guess still comes out, in the same confident style.',
        gu: 'Language model શોધેલાં તથ્યો નહીં, **સંભવિત text** બનાવે છે. જાણકારી ન હોય તો પણ સાચો લાગતો અંદાજ એ જ આત્મવિશ્વાસવાળી શૈલીમાં બહાર આવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Ask some people for directions and they never say "I do not know". They point somewhere firmly. You can walk a long way before finding out.',
        gu: 'અમુક લોકોને રસ્તો પૂછો તો કદી "ખબર નથી" ન કહે. ભારપૂર્વક કોઈ દિશા બતાવી દે. ખબર પડે ત્યાં સુધી ઘણું ચાલી નાખો.',
      },
    },
    { type: 'h', text: { en: 'Where the risk is high', gu: 'જોખમ ક્યાં વધારે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Situation', gu: 'પરિસ્થિતિ' },
        { en: 'Typical error', gu: 'સામાન્ય ભૂલ' },
      ],
      rows: [
        [{ en: 'Recent events', gu: 'તાજી ઘટનાઓ' }, { en: 'Old facts given as current.', gu: 'જૂની માહિતી નવી ગણીને આપવી.' }],
        [{ en: 'Rare libraries', gu: 'ઓછી જાણીતી libraries' }, { en: 'Invented classes or package names.', gu: 'ઉપજાવેલા class કે package નામ.' }],
        [{ en: 'Exact details', gu: 'ચોક્કસ વિગતો' }, { en: 'Wrong numbers, links and citations.', gu: 'ખોટા આંકડા, links અને સંદર્ભ.' }],
        [{ en: 'Leading questions', gu: 'દોરવણીવાળા પ્રશ્નો' }, { en: 'Agreeing with a false assumption.', gu: 'ખોટી ધારણા સાથે સંમત થવું.' }],
      ],
    },
    { type: 'h', text: { en: 'How to reduce it', gu: 'કેવી રીતે ઘટાડવું' } },
    {
      type: 'list',
      items: [
        { en: 'Give the source text in the prompt, often found with RAG.', gu: 'Prompt માં source text આપો, જે ઘણી વાર RAG થી મળે છે.' },
        { en: 'Say what to do when the answer is missing.', gu: 'જવાબ ન મળે ત્યારે શું કરવું તે કહો.' },
        { en: 'Ask for quotes or references, then check them in code.', gu: 'અવતરણ કે સંદર્ભ માંગો, પછી code થી તપાસો.' },
        { en: 'Use tools for live data and calculation.', gu: 'તાજા data અને ગણતરી માટે tools વાપરો.' },
        { en: 'Keep a person in the loop for medical, legal and money decisions.', gu: 'Medical, કાનૂની અને પૈસાના નિર્ણયોમાં માણસ રાખો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Believing a fluent answer because it is fluent.', gu: 'જવાબ સરસ લખાયેલો છે એટલે સાચો માનવો.' },
        { en: 'Asking the model "are you sure?" and treating the reply as proof.', gu: 'Model ને "તને ખાતરી છે?" પૂછીને જવાબને પુરાવો માનવો.' },
        { en: 'Assuming RAG removes the problem. It lowers it.', gu: 'RAG થી સમસ્યા દૂર થાય એમ ધારવું. તે ફક્ત ઘટાડે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A trap question', gu: 'ઉદાહરણ 1: જાળવાળો પ્રશ્ન' } },
    {
      type: 'p',
      text: {
        en: 'The first prompt assumes something that may not exist. The second leaves room to disagree.',
        gu: 'પહેલો prompt એવું ધારે છે જે કદાચ ન પણ હોય. બીજો અસંમત થવાની જગ્યા આપે છે.',
      },
    },
    {
      type: 'code',
      code: `Risky:
  Show me how to use the string.ReverseWords() method in C#.

Safer:
  Is there a built-in method in C# that reverses the order of words?
  If there is none, say so and show how to write it.`,
    },
    { type: 'h', text: { en: 'Example 2: Ground the answer', gu: 'ઉદાહરણ 2: જવાબને source પર રાખો' } },
    {
      type: 'p',
      text: {
        en: 'Tell the model to use only the given text, and give it an exact way out.',
        gu: 'Model ને આપેલું text જ વાપરવા કહો, અને બહાર નીકળવાનો ચોક્કસ રસ્તો આપો.',
      },
    },
    {
      type: 'code',
      code: `Answer using only the text inside <document>.
If the answer is not there, reply exactly: NOT_FOUND
After the answer, copy the sentence you used.

<document>
Leave policy: staff get 12 casual leaves each year.
Unused casual leaves do not carry forward.
</document>

Question: How many sick leaves do staff get?`,
    },
    {
      type: 'p',
      text: {
        en: 'A good reply here is `NOT_FOUND`, and your program can show "Please ask HR".',
        gu: 'અહીં સારો જવાબ `NOT_FOUND` છે, અને program "HR ને પૂછો" બતાવી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Check the quoted sentence', gu: 'ઉદાહરણ 3: અવતરણ તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'If the model says it copied a sentence, your code can prove it.',
        gu: 'Model વાક્ય copy કર્યાનું કહે તો તમારો code તે ચકાસી શકે.',
      },
    },
    {
      type: 'code',
      code: `string source = "Staff get 12 casual leaves each year. Unused leaves do not carry forward.";

string[] quotes =
{
    "Staff get 12 casual leaves each year.",
    "Staff get 10 sick leaves each year.",
};

foreach (var quote in quotes)
{
    bool found = source.Contains(quote, StringComparison.OrdinalIgnoreCase);
    Console.WriteLine($"{(found ? "VERIFIED" : "REJECTED")}: {quote}");
}`,
      output: `VERIFIED: Staff get 12 casual leaves each year.
REJECTED: Staff get 10 sick leaves each year.`,
    },
    { type: 'h', text: { en: 'Example 4: Check names against real data', gu: 'ઉદાહરણ 4: નામ સાચા data સાથે સરખાવો' } },
    {
      type: 'p',
      text: {
        en: 'Never act on an id, column or package name just because the model wrote it.',
        gu: 'Model એ લખ્યું એટલે જ કોઈ id, column કે package નામ પર કામ ન કરો.',
      },
    },
    {
      type: 'code',
      code: `var realColumns = new HashSet<string>(StringComparer.OrdinalIgnoreCase)
{
    "Id", "Name", "CreatedDate", "Total",
};

string[] modelColumns = { "Name", "Total", "CustomerRating" };

var unknown = modelColumns.Where(c => !realColumns.Contains(c)).ToList();

Console.WriteLine(unknown.Count == 0
    ? "Query can be built"
    : $"Unknown column(s): {string.Join(", ", unknown)}");`,
      output: `Unknown column(s): CustomerRating`,
    },
    { type: 'h', text: { en: 'Example 5: Know when not to answer', gu: 'ઉદાહરણ 5: ક્યારે જવાબ ન આપવો' } },
    {
      type: 'p',
      text: {
        en: 'A help bot first searches the documents. If nothing relevant is found, it does not ask the model at all. The scores are sample values.',
        gu: 'Help bot પહેલાં documents શોધે છે. સંબંધિત કંઈ ન મળે તો model ને પૂછતો જ નથી. Scores નમૂનારૂપ છે.',
      },
    },
    {
      type: 'code',
      code: `var questions = new (string Text, string BestDoc, double Score)[]
{
    ("How do I reset my password?", "account-help.md", 0.86),
    ("Who will win the next match?", "account-help.md", 0.18),
};

const double Minimum = 0.55;

foreach (var q in questions)
{
    if (q.Score < Minimum)
    {
        Console.WriteLine($"{q.Text} -> I do not have that information.");
        continue;
    }

    Console.WriteLine($"{q.Text} -> answer from {q.BestDoc}, show the link");
}`,
      output: `How do I reset my password? -> answer from account-help.md, show the link
Who will win the next match? -> I do not have that information.`,
    },
    {
      type: 'tip',
      text: {
        en: 'Show users the source next to the answer. It lets them check, and it reminds them that the answer can be wrong.',
        gu: 'જવાબની બાજુમાં source બતાવો. User તપાસી શકે, અને યાદ રહે કે જવાબ ખોટો હોઈ શકે.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-rag',
  title: { en: 'RAG (Retrieval Augmented Generation)', gu: 'RAG (Retrieval Augmented Generation)' },
  summary: { en: 'Find the right pieces of your own documents and give them to the model before it answers.', gu: 'તમારા documents ના યોગ્ય ભાગ શોધો અને જવાબ પહેલાં model ને આપો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: '**RAG** means **Retrieval Augmented Generation**. Your program first **retrieves** relevant text from your data, adds it to the prompt, and then the model **generates** an answer from it.', gu: '**RAG** એટલે **Retrieval Augmented Generation**. તમારો program પહેલાં તમારા data માંથી સંબંધિત text **retrieve** કરે છે, prompt માં ઉમેરે છે, પછી model તેના પરથી જવાબ **generate** કરે છે.' } },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    { type: 'p', text: { en: 'A model does not know your leave policy or yesterday’s price list. RAG gives it current, private facts without training it again, and lets you show the **source** of an answer.', gu: 'Model ને તમારી leave policy કે ગઈ કાલની price list ખબર નથી. RAG તેને ફરી train કર્યા વગર તાજી અને ખાનગી હકીકતો આપે છે, અને જવાબનો **source** બતાવવા દે છે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'It is an open-book exam. The student does not memorise the whole book. The student opens the right page and then writes the answer in their own words.', gu: 'તે open-book પરીક્ષા છે. વિદ્યાર્થી આખું પુસ્તક ગોખતો નથી. તે યોગ્ય પાનું ખોલે છે અને પછી પોતાના શબ્દોમાં જવાબ લખે છે.' } },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'code',
      code: `Prepare (once, and again when documents change)
  documents -> chunks -> embeddings -> store

Answer (for every question)
  question -> embedding -> find closest chunks -> prompt with chunks -> model -> answer + sources`,
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Questions over manuals, policies, tickets or a knowledge base that changes.', gu: 'બદલાતા manuals, policies, tickets કે knowledge base પરના પ્રશ્નો.' },
        { en: 'If all your text is small, put it all in the prompt. If you need totals or exact filters, query the database.', gu: 'બધું text નાનું હોય તો આખું prompt માં મૂકો. સરવાળા કે ચોક્કસ filter જોઈએ તો database query કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Chunks that are so small they lose meaning, or so big they bury the answer.', gu: 'એટલા નાના chunks કે અર્થ ખોવાય, કે એટલા મોટા કે જવાબ દટાઈ જાય.' },
        { en: 'Retrieving documents the user is not allowed to see. Filter by permission before the model sees anything.', gu: 'User ને જોવાની મંજૂરી ન હોય તેવા documents retrieve કરવા. Model કંઈ જુએ તે પહેલાં permission થી filter કરો.' },
        { en: 'Blaming the model when the search returned the wrong text. Test retrieval separately.', gu: 'Search એ ખોટું text આપ્યું હોય ત્યારે model ને દોષ આપવો. Retrieval અલગથી test કરો.' },
        { en: 'Believing RAG removes hallucination. It lowers it, but answers still need checks.', gu: 'RAG hallucination દૂર કરે છે એમ માનવું. તે ઘટાડે છે, પણ જવાબ તપાસવા તો પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The idea in ten lines', gu: 'ઉદાહરણ 1: દસ lines માં વિચાર' } },
    { type: 'p', text: { en: 'Find a matching note with plain keyword search and place it in the prompt. This is already RAG in its simplest form.', gu: 'સાદા keyword search થી મળતી નોંધ શોધો અને prompt માં મૂકો. આ જ RAG નું સૌથી સાદું રૂપ છે.' } },
    {
      type: 'code',
      code: `string[] notes =
{
    "Leave: each employee gets 12 casual leaves per year.",
    "Travel: bus and train tickets are paid back within 30 days.",
};
string question = "How many casual leaves do I get?";

var best = notes.MaxBy(n => question.ToLower().Split(' ', '?').Count(w => w.Length > 3 && n.ToLower().Contains(w)));

Console.WriteLine("Answer using only this note.");
Console.WriteLine($"Note: {best}");
Console.WriteLine($"Question: {question}");`,
      output: `Answer using only this note.
Note: Leave: each employee gets 12 casual leaves per year.
Question: How many casual leaves do I get?`,
    },
    { type: 'h', text: { en: 'Example 2: Split a document into chunks', gu: 'ઉદાહરણ 2: Document ને chunks માં વહેંચો' } },
    { type: 'p', text: { en: 'Neighbouring chunks share a few words (**overlap**), so a sentence on the border is not lost. Real systems often split by headings and paragraphs too.', gu: 'પાસપાસેના chunks થોડા શબ્દો વહેંચે છે (**overlap**), જેથી હદ પરનું વાક્ય ખોવાય નહીં. સાચી systems ઘણી વાર headings અને paragraphs થી પણ વહેંચે છે.' } },
    {
      type: 'code',
      code: `string text = "Refunds are allowed within 7 days of delivery. The item must be unused and in its box. Money returns to the same card in 5 working days.";

var words = text.Split(' ');
int size = 10, overlap = 3;

for (int start = 0, number = 1; start < words.Length; start += size - overlap, number++)
{
    var chunk = words.Skip(start).Take(size);
    Console.WriteLine($"{number}: {string.Join(" ", chunk)}");
    if (start + size >= words.Length) break;
}`,
      output: `1: Refunds are allowed within 7 days of delivery. The item
2: delivery. The item must be unused and in its box.
3: in its box. Money returns to the same card in
4: same card in 5 working days.`,
    },
    { type: 'h', text: { en: 'Example 3: Rank chunks by similarity', gu: 'ઉદાહરણ 3: Similarity થી chunks ને ક્રમ આપો' } },
    { type: 'p', text: { en: 'Word counts make a simple vector, and cosine similarity ranks the chunks. An embedding model would also match different words with the same meaning.', gu: 'શબ્દોની ગણતરી સાદો vector બનાવે છે, અને cosine similarity chunks ને ક્રમ આપે છે. Embedding model સરખા અર્થ વાળા અલગ શબ્દો પણ મેળવી શકે.' } },
    {
      type: 'code',
      code: `Dictionary<string, int> Vector(string text) => text.ToLower()
    .Split(new[] { ' ', '.', '?', ',' }, StringSplitOptions.RemoveEmptyEntries)
    .GroupBy(w => w)
    .ToDictionary(g => g.Key, g => g.Count());

double Cosine(Dictionary<string, int> a, Dictionary<string, int> b)
{
    double dot = a.Sum(p => p.Value * b.GetValueOrDefault(p.Key));
    double length = Math.Sqrt(a.Values.Sum(v => v * v)) * Math.Sqrt(b.Values.Sum(v => v * v));
    return length == 0 ? 0 : dot / length;
}

string[] chunks =
{
    "Refunds are allowed within 7 days of delivery.",
    "Delivery takes 3 days in cities.",
    "Our office is closed on Sunday.",
};
var query = Vector("How many days for refunds after delivery?");

foreach (var chunk in chunks.OrderByDescending(c => Cosine(query, Vector(c))))
    Console.WriteLine($"{Cosine(query, Vector(chunk)):F2}  {chunk}");`,
      output: `0.40  Refunds are allowed within 7 days of delivery.
0.31  Delivery takes 3 days in cities.
0.00  Our office is closed on Sunday.`,
    },
    { type: 'h', text: { en: 'Example 4: A grounded prompt with sources', gu: 'ઉદાહરણ 4: Source સાથેનો grounded prompt' } },
    { type: 'p', text: { en: 'Number the sources, ask for citations and tell the model what to do when the answer is missing. If nothing scores high enough, do not call the model at all.', gu: 'Sources ને નંબર આપો, citations માંગો અને જવાબ ન હોય ત્યારે શું કરવું તે model ને કહો. કંઈ પૂરતો score ન મેળવે તો model ને call જ ન કરો.' } },
    {
      type: 'code',
      code: `string? BuildPrompt(string question, (string Source, string Text, double Score)[] found)
{
    var good = found.Where(f => f.Score >= 0.4).ToList();
    if (good.Count == 0) return null;

    var sources = good.Select((f, i) => $"[{i + 1}] ({f.Source}) {f.Text}");
    return "Answer only from the sources and cite them like [1].\\n"
        + "If the answer is not there, say you do not know.\\n"
        + string.Join("\\n", sources)
        + $"\\nQuestion: {question}";
}

var prompt = BuildPrompt("What is the refund period?", new[]
{
    ("refund.md", "Refunds are allowed within 7 days.", 0.82),
    ("office.md", "The office is closed on Sunday.", 0.05),
});
var none = BuildPrompt("Who won the match?", new[] { ("office.md", "Closed on Sunday.", 0.02) });

Console.WriteLine(prompt);
Console.WriteLine("---");
Console.WriteLine(none ?? "No good source. Reply: I do not know.");`,
      output: `Answer only from the sources and cite them like [1].
If the answer is not there, say you do not know.
[1] (refund.md) Refunds are allowed within 7 days.
Question: What is the refund period?
---
No good source. Reply: I do not know.`,
    },
    { type: 'h', text: { en: 'Example 5: A small pipeline with permissions', gu: 'ઉદાહરણ 5: Permission વાળી નાની pipeline' } },
    { type: 'p', text: { en: 'Each chunk remembers its company (**tenant**). The filter runs before ranking, so one company can never retrieve the text of another.', gu: 'દરેક chunk પોતાની company (**tenant**) યાદ રાખે છે. Filter ranking પહેલાં ચાલે છે, એટલે એક company બીજીનું text કદી retrieve કરી શકતી નથી.' } },
    {
      type: 'code',
      code: `var index = new Index();
index.Add("alpha", "alpha/leave.md", "Casual leave is 12 days per year.");
index.Add("beta", "beta/leave.md", "Casual leave is 20 days per year.");
index.Add("alpha", "alpha/travel.md", "Travel bills are paid in 30 days.");

foreach (var tenant in new[] { "alpha", "beta", "gamma" })
{
    var hit = index.Search(tenant, "casual leave days");
    Console.WriteLine(hit is null ? $"{tenant}: no source found" : $"{tenant}: {hit.Text} ({hit.Source})");
}

record Chunk(string Tenant, string Source, string Text);

class Index
{
    private readonly List<Chunk> chunks = new();

    public void Add(string tenant, string source, string text) => chunks.Add(new(tenant, source, text));

    public Chunk? Search(string tenant, string question)
    {
        var words = question.ToLower().Split(' ');
        return chunks
            .Where(c => c.Tenant == tenant)
            .Select(c => (Chunk: c, Score: words.Count(w => c.Text.ToLower().Contains(w))))
            .Where(x => x.Score > 0)
            .OrderByDescending(x => x.Score)
            .Select(x => x.Chunk)
            .FirstOrDefault();
    }
}`,
      output: `alpha: Casual leave is 12 days per year. (alpha/leave.md)
beta: Casual leave is 20 days per year. (beta/leave.md)
gamma: no source found`,
    },
    { type: 'tip', text: { en: 'Keep a list of real questions with the chunk that should be found. Run it after every change to chunking or embeddings.', gu: 'સાચા પ્રશ્નોની યાદી રાખો, સાથે કયો chunk મળવો જોઈએ તે. Chunking કે embeddings માં દરેક ફેરફાર પછી તે ચલાવો.' } },
  ],
  questions: [],
};

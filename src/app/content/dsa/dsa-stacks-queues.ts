import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-stacks-queues',
  title: { en: 'Stacks and Queues', gu: 'Stacks અને Queues' },
  summary: {
    en: 'Two simple structures that control which item comes out next.',
    gu: 'બે સાદાં structures જે નક્કી કરે છે કે આગળ કઈ item બહાર આવશે.',
  },
  difficulty: 'Easy',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **stack** is **LIFO**: last in, first out. A **queue** is **FIFO**: first in, first out. In C# they are `Stack<T>` and `Queue<T>`.',
        gu: '**Stack** **LIFO** છે: છેલ્લે આવે તે પહેલાં જાય. **Queue** **FIFO** છે: પહેલાં આવે તે પહેલાં જાય. C# માં તે `Stack<T>` અને `Queue<T>` છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Undo, the browser back button and method calls need the newest item first. Print jobs, support tickets and message processing need the oldest item first.',
        gu: 'Undo, browser નું back button અને method calls માં સૌથી નવી item પહેલાં જોઈએ. Print jobs, support tickets અને message processing માં સૌથી જૂની item પહેલાં જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A pile of plates is a stack: you take the top plate, which was put last. A line at a ticket counter is a queue: the person who came first is served first.',
        gu: 'થાળીઓની થપ્પી stack છે: ઉપરની થાળી લો છો, જે છેલ્લે મુકાઈ હતી. Ticket counter ની લાઇન queue છે: જે પહેલાં આવ્યું તેનો વારો પહેલાં.',
      },
    },
    { type: 'h', text: { en: 'The operations', gu: 'મુખ્ય operations' } },
    {
      type: 'table',
      head: [
        { en: 'Action', gu: 'કામ' },
        { en: 'Stack', gu: 'Stack' },
        { en: 'Queue', gu: 'Queue' },
        { en: 'Time', gu: 'Time' },
      ],
      rows: [
        [{ en: 'Add', gu: 'ઉમેરો' }, { en: '`Push`', gu: '`Push`' }, { en: '`Enqueue`', gu: '`Enqueue`' }, { en: 'O(1) average', gu: 'સરેરાશ O(1)' }],
        [{ en: 'Remove', gu: 'કાઢો' }, { en: '`Pop`', gu: '`Pop`' }, { en: '`Dequeue`', gu: '`Dequeue`' }, { en: 'O(1)', gu: 'O(1)' }],
        [{ en: 'Look without removing', gu: 'કાઢ્યા વગર જુઓ' }, { en: '`Peek`', gu: '`Peek`' }, { en: '`Peek`', gu: '`Peek`' }, { en: 'O(1)', gu: 'O(1)' }],
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use a stack for "go back" and matching pairs. Use a queue for "take turns" and level-by-level search.', gu: '"પાછા જવું" અને જોડી મેળવવા માટે stack વાપરો. "વારા પ્રમાણે" અને level પ્રમાણે શોધ માટે queue વાપરો.' },
        { en: '`Pop`, `Dequeue` and `Peek` on an empty collection throw an error. Check `Count` or use `TryPop` and `TryDequeue`.', gu: 'ખાલી collection પર `Pop`, `Dequeue` કે `Peek` error આપે છે. `Count` ચકાસો અથવા `TryPop` અને `TryDequeue` વાપરો.' },
        { en: 'Using `list.RemoveAt(0)` as a queue is O(n) each time. Use `Queue<T>`.', gu: 'Queue તરીકે `list.RemoveAt(0)` વાપરવું દર વખતે O(n) છે. `Queue<T>` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Stack basics', gu: 'ઉદાહરણ 1: Stack ની શરૂઆત' } },
    {
      type: 'p',
      text: {
        en: 'The last page visited comes out first.',
        gu: 'છેલ્લે જોયેલું page પહેલું બહાર આવે છે.',
      },
    },
    {
      type: 'code',
      code: `var history = new Stack<string>();

history.Push("Home");
history.Push("Courses");
history.Push("Lesson");

Console.WriteLine($"Now on: {history.Peek()}");
history.Pop();
Console.WriteLine($"After back: {history.Peek()}");
Console.WriteLine($"Pages left: {history.Count}");`,
      output: `Now on: Lesson
After back: Courses
Pages left: 2`,
    },
    { type: 'h', text: { en: 'Example 2: Queue basics', gu: 'ઉદાહરણ 2: Queue ની શરૂઆત' } },
    {
      type: 'p',
      text: {
        en: 'Tokens are served in the order they arrived.',
        gu: 'Tokens આવ્યા હોય તે જ ક્રમમાં વારો આવે છે.',
      },
    },
    {
      type: 'code',
      code: `var counter = new Queue<string>();

counter.Enqueue("Token 1");
counter.Enqueue("Token 2");
counter.Enqueue("Token 3");

while (counter.TryDequeue(out string? token))
{
    Console.WriteLine($"Serving {token}, waiting {counter.Count}");
}`,
      output: `Serving Token 1, waiting 2
Serving Token 2, waiting 1
Serving Token 3, waiting 0`,
    },
    { type: 'h', text: { en: 'Example 3: Are the brackets balanced?', gu: 'ઉદાહરણ 3: Brackets બરાબર બંધ થયા છે?' } },
    {
      type: 'p',
      text: {
        en: 'Push every opening bracket. A closing one must match the top of the stack. **O(n)** time and space.',
        gu: 'દરેક ખૂલતું bracket push કરો. બંધ થતું bracket stack ની ટોચ સાથે મળવું જોઈએ. **O(n)** time અને space.',
      },
    },
    {
      type: 'code',
      code: `Console.WriteLine(IsBalanced("{ [ (a + b) * 2 ] }"));
Console.WriteLine(IsBalanced("(a + b]"));
Console.WriteLine(IsBalanced("((x)"));

bool IsBalanced(string text)
{
    var open = new Stack<char>();

    foreach (char c in text)
    {
        if (c == '(') open.Push(')');
        else if (c == '[') open.Push(']');
        else if (c == '{') open.Push('}');
        else if (c == ')' || c == ']' || c == '}')
        {
            if (!open.TryPop(out char expected) || expected != c)
            {
                return false;
            }
        }
    }

    return open.Count == 0;
}`,
      output: `True
False
False`,
    },
    { type: 'h', text: { en: 'Example 4: Shortest path between friends', gu: 'ઉદાહરણ 4: મિત્રો વચ્ચે સૌથી ટૂંકો રસ્તો' } },
    {
      type: 'p',
      text: {
        en: 'A queue explores people one level at a time, called **breadth-first search**, so the first time we reach someone is by the fewest steps. With `V` people and `E` friendships, time is **O(V + E)** and space is **O(V)**.',
        gu: 'Queue લોકોને એક પછી એક level પ્રમાણે તપાસે છે. તેને **breadth-first search** કહે છે, એટલે કોઈ સુધી પહેલી વાર પહોંચીએ તે સૌથી ઓછા steps માં હોય છે. `V` લોકો અને `E` મિત્રતા હોય તો time **O(V + E)** અને space **O(V)**.',
      },
    },
    {
      type: 'code',
      code: `var friends = new Dictionary<string, string[]>
{
    ["Asha"] = new[] { "Ravi", "Meera" },
    ["Ravi"] = new[] { "Kiran" },
    ["Meera"] = new[] { "Kiran" },
    ["Kiran"] = new[] { "Dev" },
    ["Dev"] = Array.Empty<string>()
};

var steps = new Dictionary<string, int> { ["Asha"] = 0 };
var toVisit = new Queue<string>();
toVisit.Enqueue("Asha");

while (toVisit.Count > 0)
{
    string person = toVisit.Dequeue();
    Console.WriteLine($"{person}: {steps[person]} steps");

    foreach (string friend in friends[person])
    {
        if (steps.TryAdd(friend, steps[person] + 1))
        {
            toVisit.Enqueue(friend);
        }
    }
}`,
      output: `Asha: 0 steps
Ravi: 1 steps
Meera: 1 steps
Kiran: 2 steps
Dev: 3 steps`,
    },
    { type: 'h', text: { en: 'Example 5: Undo and redo in an editor', gu: 'ઉદાહરણ 5: Editor માં undo અને redo' } },
    {
      type: 'p',
      text: {
        en: 'Two stacks are enough. Undo moves a word to the redo stack, redo moves it back, and typing something new clears redo. Each undo or redo is **O(1)**.',
        gu: 'બે stacks પૂરતાં છે. Undo શબ્દને redo stack પર મૂકે છે, redo તેને પાછો લાવે છે, અને નવું લખવાથી redo ખાલી થાય છે. દરેક undo કે redo **O(1)** છે.',
      },
    },
    {
      type: 'code',
      code: `var done = new Stack<string>();
var undone = new Stack<string>();

Type("Jay");
Type("Shree");
Type("Krishna");
Undo();
Undo();
Redo();
Type("Ram");
Redo();

void Type(string word)
{
    done.Push(word);
    undone.Clear();
    Show("type");
}

void Undo()
{
    if (done.TryPop(out string? word)) undone.Push(word);
    Show("undo");
}

void Redo()
{
    if (undone.TryPop(out string? word)) done.Push(word);
    Show("redo");
}

void Show(string action)
{
    Console.WriteLine($"{action}: {string.Join(" ", done.Reverse())}");
}`,
      output: `type: Jay
type: Jay Shree
type: Jay Shree Krishna
undo: Jay Shree
undo: Jay
redo: Jay Shree
type: Jay Shree Ram
redo: Jay Shree Ram`,
    },
    {
      type: 'tip',
      text: {
        en: 'Ask one question: do I need the newest item or the oldest one? Newest means stack, oldest means queue.',
        gu: 'એક સવાલ પૂછો: મને સૌથી નવી item જોઈએ કે સૌથી જૂની? નવી એટલે stack, જૂની એટલે queue.',
      },
    },
  ],
  questions: [],
};

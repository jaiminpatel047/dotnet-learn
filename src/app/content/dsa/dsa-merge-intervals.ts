import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'dsa-merge-intervals',
  title: { en: 'Merge Intervals', gu: 'Merge Intervals' },
  summary: {
    en: 'Sort ranges by their start, then combine, compare or find gaps between them in one pass.',
    gu: 'Ranges ને શરૂઆત પ્રમાણે sort કરો, પછી એક જ ફેરામાં તેમને જોડો, સરખાવો કે વચ્ચેની ખાલી જગ્યા શોધો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **interval** is a range with a start and an end, such as a meeting from 10 to 11. The merge intervals pattern works with many such ranges that may **overlap**.',
        gu: '**Interval** એટલે શરૂઆત અને અંતવાળી range, જેમ કે 10 થી 11 ની meeting. Merge intervals pattern આવી ઘણી ranges સાથે કામ કરે છે જે એકબીજા પર **overlap** થઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Comparing every range with every other range takes O(n²). After **sorting by start**, a range can only overlap the block we are currently building, so one pass is enough: **O(n log n)** in total.',
        gu: 'દરેક range ને બીજી દરેક સાથે સરખાવવામાં O(n²) લાગે છે. **શરૂઆત પ્રમાણે sort** કર્યા પછી range ફક્ત હાલ બનતા block પર જ overlap થઈ શકે, એટલે એક ફેરો પૂરતો છે: કુલ **O(n log n)**.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You paint a wall in strips and some strips cover each other. To know how much wall is painted, you do not add the strips. You first join the covered parts into larger patches.',
        gu: 'તમે દીવાલ પર પટ્ટા રંગો છો અને કેટલાક પટ્ટા એકબીજા પર આવે છે. કેટલી દીવાલ રંગાઈ તે જાણવા પટ્ટા સીધા ઉમેરાય નહીં. પહેલાં ઢંકાયેલા ભાગ જોડીને મોટા ટુકડા બનાવો.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Two ranges overlap when `a.Start <= b.End` **and** `b.Start <= a.End`.', gu: 'બે ranges ત્યારે overlap થાય જ્યારે `a.Start <= b.End` **અને** `b.Start <= a.End` હોય.' },
        { en: 'Sort by start. If the next start is inside the current block, stretch the end: `Math.Max(end, next.End)`.', gu: 'શરૂઆત પ્રમાણે sort કરો. આગળની શરૂઆત હાલના block ની અંદર હોય તો અંત લંબાવો: `Math.Max(end, next.End)`.' },
        { en: 'Otherwise the current block is finished, and a new one starts.', gu: 'નહીંતર હાલનો block પૂરો થયો અને નવો શરૂ થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Use it for calendars, room bookings, free time and combining busy periods.', gu: 'Calendar, room booking, ખાલી સમય અને busy સમયગાળા જોડવા માટે વાપરો.' },
        { en: 'Forgetting to sort first gives wrong blocks.', gu: 'પહેલાં sort કરવાનું ભૂલી જવાથી ખોટા blocks બને છે.' },
        { en: 'Writing `end = next.End` shrinks the block when the next range sits fully inside it. Use `Math.Max`.', gu: '`end = next.End` લખવાથી આગળની range આખી અંદર હોય ત્યારે block નાનો થઈ જાય છે. `Math.Max` વાપરો.' },
        { en: 'Decide whether touching ranges (10-11 and 11-12) count as overlapping. It changes `<` to `<=`.', gu: 'અડીને આવેલી ranges (10-11 અને 11-12) overlap ગણાય કે નહીં તે નક્કી કરો. તેનાથી `<` કે `<=` બદલાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Do two bookings clash?', gu: 'ઉદાહરણ 1: બે booking ટકરાય છે?' } },
    {
      type: 'p',
      text: {
        en: 'Here a meeting may start exactly when another ends, so we use `<`. **O(1)** time and space.',
        gu: 'અહીં એક meeting પૂરી થાય તે જ ક્ષણે બીજી શરૂ થઈ શકે છે, એટલે `<` વાપરીએ છીએ. **O(1)** time અને space.',
      },
    },
    {
      type: 'code',
      code: `var first = (Start: 10, End: 12);

foreach (var other in new[] { (Start: 11, End: 13), (Start: 12, End: 14), (Start: 8, End: 17) })
{
    bool clash = first.Start < other.End && other.Start < first.End;
    Console.WriteLine($"{other.Start}-{other.End}: {(clash ? "clash" : "ok")}");
}`,
      output: `11-13: clash
12-14: ok
8-17: clash`,
    },
    { type: 'h', text: { en: 'Example 2: Merge all overlapping ranges', gu: 'ઉદાહરણ 2: Overlap થતી બધી ranges જોડો' } },
    {
      type: 'p',
      text: {
        en: 'This is the core of the pattern. **O(n log n)** time for sorting, **O(n)** space for the result.',
        gu: 'આ pattern નો મુખ્ય ભાગ છે. Sort માટે **O(n log n)** time, પરિણામ માટે **O(n)** space.',
      },
    },
    {
      type: 'code',
      code: `var ranges = new[] { (8, 10), (1, 3), (15, 18), (2, 6), (9, 12), (16, 17) };
var merged = new List<(int Start, int End)>();

foreach (var (start, end) in ranges.OrderBy(r => r.Item1))
{
    if (merged.Count > 0 && start <= merged[^1].End)
    {
        merged[^1] = (merged[^1].Start, Math.Max(merged[^1].End, end));
    }
    else
    {
        merged.Add((start, end));
    }
}

Console.WriteLine(string.Join(" ", merged.Select(r => $"[{r.Start},{r.End}]")));
Console.WriteLine($"Covered: {merged.Sum(r => r.End - r.Start)}");`,
      output: `[1,6] [8,12] [15,18]
Covered: 12`,
    },
    { type: 'h', text: { en: 'Example 3: Insert one new range', gu: 'ઉદાહરણ 3: એક નવી range ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'The list is already sorted and has no overlaps, so we need no sorting. Copy the ranges before, swallow the overlapping ones, copy the rest. **O(n)** time.',
        gu: 'List પહેલેથી sorted છે અને overlap નથી, એટલે sort કરવું પડતું નથી. પહેલાંની ranges copy કરો, overlap થતી ranges ને સમાવો, બાકીની copy કરો. **O(n)** time.',
      },
    },
    {
      type: 'code',
      code: `var booked = new[] { (Start: 1, End: 2), (Start: 4, End: 6), (Start: 8, End: 9), (Start: 12, End: 14) };
var added = (Start: 5, End: 10);

var result = new List<(int Start, int End)>();
int i = 0;

while (i < booked.Length && booked[i].End < added.Start)
{
    result.Add(booked[i++]);
}

while (i < booked.Length && booked[i].Start <= added.End)
{
    added = (Math.Min(added.Start, booked[i].Start), Math.Max(added.End, booked[i].End));
    i++;
}

result.Add(added);

while (i < booked.Length)
{
    result.Add(booked[i++]);
}

Console.WriteLine(string.Join(" ", result.Select(r => $"[{r.Start},{r.End}]")));`,
      output: `[1,2] [4,10] [12,14]`,
    },
    { type: 'h', text: { en: 'Example 4: Find free slots in a work day', gu: 'ઉદાહરણ 4: કામના દિવસમાં ખાલી સમય શોધો' } },
    {
      type: 'p',
      text: {
        en: 'The office is open from 9:00 to 18:00. Track how far the day is already busy. Every jump before the next meeting is a free slot. **O(n log n)** time.',
        gu: 'Office 9:00 થી 18:00 ખુલ્લી છે. દિવસ ક્યાં સુધી busy છે તે નોંધતા જાઓ. આગળની meeting પહેલાંનો દરેક ગાળો ખાલી slot છે. **O(n log n)** time.',
      },
    },
    {
      type: 'code',
      code: `var meetings = new[]
{
    (From: new TimeOnly(13, 0), To: new TimeOnly(14, 0)),
    (From: new TimeOnly(9, 30), To: new TimeOnly(11, 0)),
    (From: new TimeOnly(10, 30), To: new TimeOnly(11, 30)),
    (From: new TimeOnly(16, 0), To: new TimeOnly(17, 15)),
};

var busyUntil = new TimeOnly(9, 0);
var closing = new TimeOnly(18, 0);

foreach (var (from, to) in meetings.OrderBy(m => m.From))
{
    if (from > busyUntil)
    {
        Print(busyUntil, from);
    }

    if (to > busyUntil)
    {
        busyUntil = to;
    }
}

if (busyUntil < closing)
{
    Print(busyUntil, closing);
}

void Print(TimeOnly from, TimeOnly to)
{
    Console.WriteLine($"Free {from:HH:mm} - {to:HH:mm} ({(to - from).TotalMinutes} min)");
}`,
      output: `Free 09:00 - 09:30 (30 min)
Free 11:30 - 13:00 (90 min)
Free 14:00 - 16:00 (120 min)
Free 17:15 - 18:00 (45 min)`,
    },
    { type: 'h', text: { en: 'Example 5: When are both people free?', gu: 'ઉદાહરણ 5: બંને વ્યક્તિ ક્યારે free છે?' } },
    {
      type: 'p',
      text: {
        en: 'Both lists are sorted free periods. The common part starts at the later start and ends at the earlier end. Then move past whichever ends first. **O(n + m)** time.',
        gu: 'બંને lists sorted ખાલી સમયની છે. સામાન્ય ભાગ મોડી શરૂઆતથી શરૂ થાય અને વહેલા અંતે પૂરો થાય. પછી જે પહેલાં પૂરી થાય તેને છોડીને આગળ વધો. **O(n + m)** time.',
      },
    },
    {
      type: 'code',
      code: `var asha = new[] { (From: 9, To: 11), (From: 13, To: 16), (From: 17, To: 19) };
var ravi = new[] { (From: 10, To: 14), (From: 15, To: 18) };

int i = 0;
int j = 0;

while (i < asha.Length && j < ravi.Length)
{
    int from = Math.Max(asha[i].From, ravi[j].From);
    int to = Math.Min(asha[i].To, ravi[j].To);

    if (from < to)
    {
        Console.WriteLine($"Both free: {from}:00 - {to}:00");
    }

    if (asha[i].To < ravi[j].To)
    {
        i++;
    }
    else
    {
        j++;
    }
}`,
      output: `Both free: 10:00 - 11:00
Both free: 13:00 - 14:00
Both free: 15:00 - 16:00
Both free: 17:00 - 18:00`,
    },
    {
      type: 'tip',
      text: {
        en: 'Draw the ranges as lines on paper, ordered by start. The merge rule becomes easy to see.',
        gu: 'Ranges ને શરૂઆતના ક્રમમાં કાગળ પર લીટી તરીકે દોરો. Merge નો નિયમ સહેલાઈથી દેખાશે.',
      },
    },
  ],
  questions: [],
};

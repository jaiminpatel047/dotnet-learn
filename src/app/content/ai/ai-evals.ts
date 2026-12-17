import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-evals',
  title: { en: 'Evals', gu: 'Evals' },
  summary: { en: 'Evals are repeatable tests that score how well your AI feature works, so changes are judged by numbers.', gu: 'Evals ફરી ફરી ચલાવી શકાય તેવા tests છે જે AI feature કેટલું સારું ચાલે તે માપે છે, જેથી ફેરફાર આંકડાથી મપાય.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **eval** runs a set of example inputs through your AI feature and **scores** the outputs. It is testing for software whose answers are not identical every time.',
        gu: '**Eval** ઉદાહરણ inputs નો સમૂહ તમારા AI feature માં ચલાવીને outputs ને **score** આપે છે. જેના જવાબ દર વખતે સરખા નથી હોતા તેવા software નું testing છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'You change one line in a prompt and three answers look better. What about the other 200 cases? Without evals you are guessing, and you cannot safely upgrade the model.',
        gu: 'Prompt ની એક line બદલો અને ત્રણ જવાબ સારા દેખાય. બાકીના 200 કેસનું શું? Evals વગર તમે અનુમાન કરો છો, અને model સલામત રીતે બદલી શકતા નથી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A school does not judge a student by one question in the corridor. It gives the same exam paper with a marking scheme, so results can be compared.',
        gu: 'School વિદ્યાર્થીને ચાલતાં પૂછેલા એક પ્રશ્નથી નથી મૂલવતી. તે ગુણ યોજના સાથે એક જ પ્રશ્નપત્ર આપે છે, જેથી પરિણામ સરખાવી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Ways to score', gu: 'Score આપવાની રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Grader', gu: 'Grader' },
        { en: 'Good for', gu: 'શેના માટે સારું' },
      ],
      rows: [
        [{ en: 'Code check', gu: 'Code check' }, { en: 'Exact label, valid JSON, number in range.', gu: 'ચોક્કસ label, valid JSON, range માં સંખ્યા.' }],
        [{ en: 'Model as judge', gu: 'Model judge તરીકે' }, { en: 'Tone, helpfulness, faithfulness to a source.', gu: 'Tone, ઉપયોગીપણું, source ને વફાદારી.' }],
        [{ en: 'Human review', gu: 'માણસની તપાસ' }, { en: 'Truth of last resort, and checking the judge.', gu: 'છેલ્લો આધાર, અને judge ની તપાસ.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Before you ship, and on every prompt, model or retrieval change.', gu: 'Release પહેલાં, અને દરેક prompt, model કે retrieval ફેરફાર વખતે.' },
        { en: 'Add every real failure from production as a new case.', gu: 'Production ની દરેક સાચી નિષ્ફળતા નવા case રૂપે ઉમેરો.' },
        { en: 'Even 20 good cases are far better than none.', gu: '20 સારા cases પણ શૂન્ય કરતાં ઘણા સારા.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Testing only easy, happy cases.', gu: 'ફક્ત સહેલા, સીધા cases test કરવા.' },
        { en: 'Looking only at the average, which hides one badly failing group.', gu: 'ફક્ત average જોવી, જે એક ખરાબ નીવડતા સમૂહને છુપાવે.' },
        { en: 'Trusting a model judge that nobody compared with human marks.', gu: 'માણસના ગુણ સાથે ક્યારેય ન સરખાવેલા model judge પર ભરોસો.' },
        { en: 'Running once. Outputs vary, so repeat important cases.', gu: 'એક જ વાર ચલાવવું. Output બદલાય છે, એટલે અગત્યના cases ફરી ચલાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A small test set', gu: 'ઉદાહરણ 1: નાનો test set' } },
    {
      type: 'p',
      text: {
        en: 'Each case has an input and what you expect. Include hard and strange inputs.',
        gu: 'દરેક case માં input અને અપેક્ષા હોય છે. અઘરા અને વિચિત્ર inputs પણ રાખો.',
      },
    },
    {
      type: 'code',
      code: `[
  { "id": 1, "input": "I was charged twice",        "expected": "billing" },
  { "id": 2, "input": "App closes when I log in",   "expected": "bug" },
  { "id": 3, "input": "mane paisa pacha joiye che", "expected": "billing" },
  { "id": 4, "input": "Can you add dark mode?",     "expected": "feature" },
  { "id": 5, "input": "",                           "expected": "other" }
]`,
    },
    { type: 'h', text: { en: 'Example 2: Score with code', gu: 'ઉદાહરણ 2: Code થી score' } },
    {
      type: 'p',
      text: {
        en: 'The `actual` values stand for what a model returned.',
        gu: '`actual` values model ના જવાબની જગ્યાએ છે.',
      },
    },
    {
      type: 'code',
      code: `var cases = new (int Id, string Expected, string Actual)[]
{
    (1, "billing", "billing"),
    (2, "bug", "Bug"),
    (3, "billing", "other"),
    (4, "feature", "feature"),
    (5, "other", "other"),
};

int passed = 0;

foreach (var c in cases)
{
    bool ok = string.Equals(c.Expected, c.Actual.Trim(), StringComparison.OrdinalIgnoreCase);

    if (ok)
    {
        passed++;
    }
    else
    {
        Console.WriteLine($"Failed case {c.Id}: expected {c.Expected}, got {c.Actual}");
    }
}

Console.WriteLine($"Passed {passed}/{cases.Length} ({100 * passed / cases.Length}%)");`,
      output: `Failed case 3: expected billing, got other
Passed 4/5 (80%)`,
    },
    { type: 'h', text: { en: 'Example 3: Precision and recall', gu: 'ઉદાહરણ 3: Precision અને recall' } },
    {
      type: 'p',
      text: {
        en: 'For spotting fraud, one accuracy number misleads. **Precision**: of those flagged, how many were really fraud. **Recall**: of the real fraud, how many were caught.',
        gu: 'Fraud પકડવામાં ફક્ત accuracy ગેરમાર્ગે દોરે છે. **Precision**: flag કરેલામાંથી ખરેખર fraud કેટલા. **Recall**: ખરા fraud માંથી કેટલા પકડાયા.',
      },
    },
    {
      type: 'code',
      code: `bool[] isFraud = { true, true, true, true, false, false, false, false, false, false };
bool[] flagged = { true, true, false, false, true, false, false, false, false, false };

int hit = 0;
int falseAlarm = 0;
int missed = 0;

for (int i = 0; i < isFraud.Length; i++)
{
    if (flagged[i] && isFraud[i]) hit++;
    if (flagged[i] && !isFraud[i]) falseAlarm++;
    if (!flagged[i] && isFraud[i]) missed++;
}

int correct = isFraud.Zip(flagged).Count(p => p.First == p.Second);

Console.WriteLine($"Accuracy:  {100 * correct / isFraud.Length}%");
Console.WriteLine($"Precision: {100 * hit / (hit + falseAlarm)}%");
Console.WriteLine($"Recall:    {100 * hit / (hit + missed)}%");`,
      output: `Accuracy:  70%
Precision: 66%
Recall:    50%`,
    },
    {
      type: 'p',
      text: {
        en: '70% accuracy sounds fine, yet half of the fraud was missed. The percentages are rounded down.',
        gu: '70% accuracy સારી લાગે, છતાં અડધો fraud ચૂકી ગયો. ટકા નીચે round કર્યા છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A model as judge', gu: 'ઉદાહરણ 4: Model ને judge બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Give the judge a clear rubric with yes or no questions. Vague requests like "rate 1 to 10" give unstable scores.',
        gu: 'Judge ને હા-ના પ્રશ્નોવાળી સ્પષ્ટ rubric આપો. "1 થી 10 માં ગુણ આપો" જેવી અસ્પષ્ટ વિનંતીથી score બદલાતા રહે છે.',
      },
    },
    {
      type: 'code',
      code: `You are grading a support reply.

<policy>Refunds are possible within 7 days of delivery.</policy>
<question>Can I return it after 20 days?</question>
<reply>{the reply being tested}</reply>

Answer each with yes or no, and give one short reason:
1. Does the reply agree with the policy?
2. Does it avoid promising anything the policy does not allow?
3. Is it polite?

Return JSON: {"agrees": "", "noFalsePromise": "", "polite": "", "reason": ""}`,
    },
    { type: 'h', text: { en: 'Example 5: A release gate', gu: 'ઉદાહરણ 5: Release gate' } },
    {
      type: 'p',
      text: {
        en: 'Compare the new version with the current one, group by group, and block the release if any group got worse.',
        gu: 'નવા version ને ચાલુ version સાથે સમૂહ પ્રમાણે સરખાવો, અને કોઈ સમૂહ બગડ્યો હોય તો release રોકો.',
      },
    },
    {
      type: 'code',
      code: `var results = new (string Group, int Total, int OldPass, int NewPass)[]
{
    ("english", 50, 44, 49),
    ("gujarati", 20, 17, 13),
    ("angry customers", 10, 8, 9),
};

bool release = true;

foreach (var r in results)
{
    int change = r.NewPass - r.OldPass;
    Console.WriteLine($"{r.Group}: {r.OldPass}/{r.Total} -> {r.NewPass}/{r.Total} ({change:+0;-0;0})");

    if (change < 0)
    {
        release = false;
    }
}

Console.WriteLine($"Total: {results.Sum(r => r.OldPass)} -> {results.Sum(r => r.NewPass)}");
Console.WriteLine(release ? "Release" : "Blocked: a group got worse");`,
      output: `english: 44/50 -> 49/50 (+5)
gujarati: 17/20 -> 13/20 (-4)
angry customers: 8/10 -> 9/10 (+1)
Total: 69 -> 71
Blocked: a group got worse`,
    },
    {
      type: 'tip',
      text: {
        en: 'The total went up while Gujarati users got worse. Always look at groups, not only the total.',
        gu: 'Total વધ્યો પણ Gujarati users માટે બગડ્યું. ફક્ત total નહીં, સમૂહ પણ હંમેશા જુઓ.',
      },
    },
  ],
  questions: [],
};

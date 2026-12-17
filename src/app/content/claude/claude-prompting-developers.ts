import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-prompting-developers',
  title: { en: 'Prompts for developers', gu: 'Developers માટે prompts' },
  summary: { en: 'Ready patterns for debugging, code review, tests, refactoring and learning.', gu: 'Debugging, code review, tests, refactoring અને શીખવા માટે તૈયાર રીતો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Developers ask for the same kinds of help again and again. Each kind needs its own information. This lesson gives a **pattern** for each, which you can copy and fill in.',
        gu: 'Developers વારંવાર એક જ પ્રકારની મદદ માંગે છે. દરેક પ્રકારને પોતાની અલગ માહિતી જોઈએ. આ lesson દરેક માટે એક **pattern** આપે છે, જેને copy કરીને ભરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: '"It does not work" can mean a hundred things. A good developer prompt saves the back and forth, and it tells Claude how to know that the job is done.',
        gu: '"નથી ચાલતું" ના સો અર્થ થઈ શકે. સારો developer prompt વારંવારની પૂછપરછ બચાવે છે, અને કામ પૂરું થયું તે કેવી રીતે જાણવું તે Claude ને કહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A doctor does not treat "I feel bad". The doctor asks where it hurts, since when, and what you already tried. A bug report to Claude is the same.',
        gu: 'ડૉક્ટર ફક્ત "મજા નથી" પરથી સારવાર નથી કરતા. ક્યાં દુખે છે, ક્યારથી, અને તમે શું અજમાવ્યું તે પૂછે છે. Claude ને bug report પણ એવો જ આપવો.',
      },
    },
    { type: 'h', text: { en: 'What to include', gu: 'શું સામેલ કરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Task', gu: 'કામ' },
        { en: 'Give Claude', gu: 'Claude ને આપો' },
        { en: 'Ask for', gu: 'શું માંગો' },
      ],
      rows: [
        [{ en: 'Debugging', gu: 'Debugging' }, { en: 'Error, stack trace, code, expected and actual result.', gu: 'Error, stack trace, code, અપેક્ષિત અને મળેલું પરિણામ.' }, { en: 'The root cause first, then the fix.', gu: 'પહેલાં મૂળ કારણ, પછી fix.' }],
        [{ en: 'Code review', gu: 'Code review' }, { en: 'The diff and what it should do.', gu: 'Diff અને તેણે શું કરવું જોઈએ.' }, { en: 'Real problems, ordered by seriousness.', gu: 'ખરી સમસ્યાઓ, ગંભીરતાના ક્રમમાં.' }],
        [{ en: 'Tests', gu: 'Tests' }, { en: 'The method, the rules, the test framework.', gu: 'Method, નિયમો, test framework.' }, { en: 'Named cases including edges.', gu: 'Edge cases સાથે નામવાળા cases.' }],
        [{ en: 'Refactoring', gu: 'Refactoring' }, { en: 'The code and what hurts about it.', gu: 'Code અને તેમાં શું તકલીફ છે.' }, { en: 'Same behaviour, small steps.', gu: 'એ જ વર્તન, નાનાં steps.' }],
        [{ en: 'Learning', gu: 'Learning' }, { en: 'What you already know.', gu: 'તમને પહેલેથી શું આવડે છે.' }, { en: 'Explanation, then a question back to you.', gu: 'સમજૂતી, પછી તમને સામો પ્રશ્ન.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works in practice', gu: 'વ્યવહારમાં તે કેવી રીતે ચાલે' } },
    {
      type: 'list',
      items: [
        { en: 'In the Claude app, paste the code and the error into the message.', gu: 'Claude app માં code અને error message માં paste કરો.' },
        { en: 'In Claude Code, name the file or type `@` and its path. Claude can read the project itself.', gu: 'Claude Code માં file નું નામ લખો કે `@` સાથે તેનો path લખો. Claude project પોતે વાંચી શકે છે.' },
        { en: 'Give a **check** that says pass or fail, such as `dotnet test`. Then ask to see the output.', gu: 'Pass કે fail બતાવે એવો **check** આપો, જેમ કે `dotnet test`. પછી તેનું output બતાવવા કહો.' },
        { en: 'For a big change, ask for a **plan** first. In Claude Code you can use plan mode.', gu: 'મોટા ફેરફાર માટે પહેલાં **plan** માંગો. Claude Code માં plan mode વાપરી શકાય.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Pasting only the last line of an error and cutting the stack trace.', gu: 'Stack trace કાપીને error ની ફક્ત છેલ્લી line paste કરવી.' },
        { en: 'Accepting a fix that only hides the error, for example an empty `catch`.', gu: 'Error ને ફક્ત છુપાવતો fix સ્વીકારવો, જેમ કે ખાલી `catch`.' },
        { en: 'Letting a failing test be deleted or changed just to make it pass.', gu: 'Fail થતો test pass કરાવવા તેને delete કે બદલવા દેવો.' },
        { en: 'Mixing refactoring and a new feature in one change, so nothing is easy to review.', gu: 'એક જ ફેરફારમાં refactoring અને નવું feature ભેળવવું, જેથી review અઘરું બને.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Add the line "if you are not sure, say so and tell me what to check". It helps you separate facts from guesses.',
        gu: '"ખાતરી ન હોય તો કહો અને શું ચકાસવું તે જણાવો" એ line ઉમેરો. તેનાથી હકીકત અને અનુમાન અલગ પાડવામાં મદદ મળે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Debugging', gu: 'ઉદાહરણ 1: Debugging' } },
    {
      type: 'p',
      text: {
        en: 'Give the symptom, the evidence and what "fixed" means.',
        gu: 'લક્ષણ, પુરાવો અને "fix થયું" એટલે શું તે આપો.',
      },
    },
    {
      type: 'code',
      code: `This endpoint fails only for new customers.

<error>
System.NullReferenceException: Object reference not set to an instance of an object.
   at OrderService.GetTotal(Int32 customerId) in OrderService.cs:line 24
</error>

<code>
var customer = await db.Customers
    .Include(c => c.Orders)
    .FirstOrDefaultAsync(c => c.Id == customerId);
return customer.Orders.Sum(o => o.Amount);
</code>

Expected: a new customer gets total 0.
Explain the root cause first, then show the smallest fix.
Do not just wrap it in try/catch.`,
    },
    {
      type: 'p',
      text: {
        en: 'A good reply (a sample, wording will vary) says that `FirstOrDefaultAsync` returns `null` when no row is found, and asks what should happen when the customer does not exist at all.',
        gu: 'સારો જવાબ (નમૂનો, શબ્દો બદલાશે) કહેશે કે row ન મળે ત્યારે `FirstOrDefaultAsync` `null` આપે છે, અને customer હોય જ નહીં તો શું કરવું તે પૂછશે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Code review', gu: 'ઉદાહરણ 2: Code review' } },
    {
      type: 'p',
      text: {
        en: 'Tell the reviewer what to look for and what to skip. These are two Claude Code terminal commands.',
        gu: 'Reviewer ને શું જોવું અને શું છોડવું તે કહો. આ Claude Code ની બે terminal commands છે.',
      },
    },
    {
      type: 'code',
      code: `# Review the changes on your branch
git diff main | claude -p "Review this diff. The goal was to add a discount to invoices. Report only bugs and security problems, most serious first, with file and line. Skip style."

# Check only one risk
git diff main | claude -p "Does any new query build SQL by joining user input into a string?"`,
    },
    {
      type: 'p',
      text: {
        en: 'A reviewer that is asked to find problems tends to find something. Check each point yourself before you change the code.',
        gu: 'જેને સમસ્યા શોધવા કહ્યું હોય તે reviewer કંઈક તો શોધી જ કાઢે. Code બદલતા પહેલાં દરેક મુદ્દો જાતે ચકાસો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Writing tests', gu: 'ઉદાહરણ 3: Tests લખાવવા' } },
    {
      type: 'p',
      text: {
        en: 'Give the **rules**, not only the code. Tests written only from the code may agree with its bugs.',
        gu: 'ફક્ત code નહીં, **નિયમો** પણ આપો. ફક્ત code જોઈને લખેલા tests તેની bugs સાથે પણ સહમત થઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `Write xUnit tests for ApplyDiscount(decimal amount, int percent).

Business rules:
- percent must be 0 to 50, otherwise ArgumentOutOfRangeException
- the result is rounded to 2 decimals
- a negative amount is not allowed

Use [Theory] with [InlineData] where it fits.
Include the edges 0, 50 and 51.
Do not change the method. If a test fails, tell me which rule it breaks.`,
    },
    { type: 'h', text: { en: 'Example 4: Safe refactoring', gu: 'ઉદાહરણ 4: સુરક્ષિત refactoring' } },
    {
      type: 'p',
      text: {
        en: '**Refactoring** means changing the shape of code without changing what it does. Say that clearly, and ask for tests before the change.',
        gu: '**Refactoring** એટલે code શું કરે છે તે બદલ્યા વગર તેની રચના બદલવી. આ સ્પષ્ટ કહો, અને ફેરફાર પહેલાં tests માંગો.',
      },
    },
    {
      type: 'code',
      code: `@Services/InvoiceService.cs

CalculateTotal is 120 lines and hard to read.

1. First write tests that lock in its current behaviour, and run them.
2. Then split it into smaller methods, without changing behaviour.
3. Keep all public method signatures the same.
4. Run dotnet test and show me the output.

If you see something that looks like a bug, list it. Do not fix it now.`,
    },
    {
      type: 'p',
      text: {
        en: 'The `@` path is how you include a file in a Claude Code message. In the app, paste the code instead.',
        gu: 'Claude Code ના message માં file સામેલ કરવા `@` સાથે path લખાય છે. App માં તેની જગ્યાએ code paste કરો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Learning, not only copying', gu: 'ઉદાહરણ 5: ફક્ત copy નહીં, શીખો' } },
    {
      type: 'p',
      text: {
        en: 'Ask Claude to act as a teacher, so that you do the thinking.',
        gu: 'Claude ને શિક્ષક તરીકે વર્તવા કહો, જેથી વિચારવાનું કામ તમે કરો.',
      },
    },
    {
      type: 'code',
      code: `I want to learn dependency injection in ASP.NET Core.
I know classes and interfaces, nothing about DI.

Teach me in small steps:
- explain one idea with a daily life example
- show a few lines of code
- then ask me one question and wait for my answer

Do not move ahead until my answer is right.`,
    },
    {
      type: 'p',
      text: {
        en: 'Afterwards, close the chat and write the code from memory. That tells you what you really learned.',
        gu: 'પછી chat બંધ કરીને યાદશક્તિથી code લખો. તમે ખરેખર શું શીખ્યા તે ત્યારે ખબર પડશે.',
      },
    },
  ],
  questions: [],
};

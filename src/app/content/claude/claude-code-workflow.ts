import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-code-workflow',
  title: { en: 'Explore, plan, code, verify', gu: 'Explore, plan, code, verify' },
  summary: {
    en: 'A safe way of working: understand first, agree on a plan, build, prove it works, then commit.',
    gu: 'કામ કરવાની સલામત રીત: પહેલાં સમજો, plan નક્કી કરો, બનાવો, ચાલે છે તે સાબિત કરો, પછી commit કરો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'It is a habit of four steps. **Explore**: Claude reads the code and explains it. **Plan**: it proposes what to change. **Code**: it makes the change. **Verify**: it runs something that clearly says pass or fail.',
        gu: 'આ ચાર પગલાંની ટેવ છે. **Explore**: Claude code વાંચીને સમજાવે. **Plan**: શું બદલવું તે સૂચવે. **Code**: ફેરફાર કરે. **Verify**: એવું કંઈક ચલાવે જે સ્પષ્ટ pass કે fail કહે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If Claude starts editing at once, it may solve the wrong problem very neatly. And without a check, "it looks done" is the only proof. Then **you** become the tester.',
        gu: 'Claude તરત edit કરવા લાગે તો ખોટી સમસ્યાને બહુ સુંદર રીતે ઉકેલી શકે. અને check ન હોય તો "થઈ ગયું લાગે છે" એ જ પુરાવો છે. પછી tester **તમારે** બનવું પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A tailor first takes measurements, then shows you the design, then cuts the cloth, then does a trial fitting. Cutting first and asking later wastes the cloth.',
        gu: 'દરજી પહેલાં માપ લે છે, પછી design બતાવે છે, પછી કાપડ કાપે છે, પછી trial કરાવે છે. પહેલાં કાપીને પછી પૂછે તો કાપડ બગડે.',
      },
    },
    { type: 'h', text: { en: 'Plan mode', gu: 'Plan mode' } },
    {
      type: 'p',
      text: {
        en: 'In **plan mode** Claude researches and writes a plan before editing your files. Start it with `Shift+Tab`, with `/plan`, or with `claude --permission-mode plan`. When the plan is ready you can approve it (choosing auto or manual approval of edits) or keep planning.',
        gu: '**Plan mode** માં Claude તમારી files edit કરતાં પહેલાં તપાસ કરીને plan લખે છે. `Shift+Tab`, `/plan` અથવા `claude --permission-mode plan` થી શરૂ કરો. Plan તૈયાર થાય પછી તમે approve કરી શકો (auto અથવા દરેક edit ની manual મંજૂરી) અથવા planning ચાલુ રાખી શકો.',
      },
    },
    { type: 'h', text: { en: 'Choosing how careful to be', gu: 'કેટલી કાળજી રાખવી' } },
    {
      type: 'table',
      head: [
        { en: 'Task', gu: 'કામ' },
        { en: 'What to do', gu: 'શું કરવું' },
      ],
      rows: [
        [{ en: 'Fix a spelling mistake', gu: 'Spelling ની ભૂલ ઠીક કરવી' }, { en: 'Just ask. A plan is not needed.', gu: 'સીધું કહો. Plan ની જરૂર નથી.' }],
        [{ en: 'Change one method', gu: 'એક method બદલવી' }, { en: 'Name the file and the check to run.', gu: 'File નું નામ અને ચલાવવાનો check કહો.' }],
        [{ en: 'Feature across many files', gu: 'ઘણી files વાળું feature' }, { en: 'Explore and plan first.', gu: 'પહેલાં explore અને plan કરો.' }],
      ],
    },
    { type: 'h', text: { en: 'Keeping the session healthy', gu: 'Session સારી રાખવી' } },
    {
      type: 'list',
      items: [
        { en: '`/clear` starts a fresh conversation. Use it when you switch to an unrelated task.', gu: '`/clear` નવી વાતચીત શરૂ કરે છે. બીજા અલગ કામ પર જાઓ ત્યારે વાપરો.' },
        { en: '`/compact` summarizes a long conversation to free space.', gu: '`/compact` લાંબી વાતચીતનો સારાંશ કરીને જગ્યા ખાલી કરે છે.' },
        { en: '`/rewind` goes back to an earlier point. It does not replace Git.', gu: '`/rewind` પહેલાંના કોઈ બિંદુ પર પાછા લઈ જાય છે. તે Git ની જગ્યા લેતું નથી.' },
        { en: 'Press `Esc` to stop Claude when it goes the wrong way.', gu: 'Claude ખોટી દિશામાં જાય તો રોકવા `Esc` દબાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Asking for a big feature in one line with no plan.', gu: 'Plan વગર એક line માં મોટું feature માંગવું.' },
        { en: 'Accepting "all tests pass" without seeing the command output.', gu: 'Command નું output જોયા વગર "બધા tests pass" માની લેવું.' },
        { en: 'Doing ten unrelated tasks in one long conversation.', gu: 'એક જ લાંબી વાતચીતમાં દસ અલગ અલગ કામ કરવાં.' },
        { en: 'Committing or merging without reading the diff yourself.', gu: 'Diff જાતે વાંચ્યા વગર commit કે merge કરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Explore before touching', gu: 'ઉદાહરણ 1: હાથ લગાડતાં પહેલાં સમજો' } },
    {
      type: 'p',
      text: {
        en: 'Ask Claude to read and explain. Say clearly that nothing should change yet.',
        gu: 'Claude ને વાંચીને સમજાવવા કહો. સ્પષ્ટ કહો કે હમણાં કશું બદલવાનું નથી.',
      },
    },
    {
      type: 'code',
      code: `Read the code that handles student fee payment.
Trace one request from the controller to the database.
List the files involved. Do not edit anything yet.`,
    },
    {
      type: 'p',
      text: {
        en: 'For a very large codebase you can add "use a subagent for this", so the many file reads do not fill your main conversation.',
        gu: 'બહુ મોટા codebase માટે "આ માટે subagent વાપર" ઉમેરો, જેથી ઘણી files નું વાંચન તમારી મુખ્ય વાતચીત ન ભરે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Ask for a plan', gu: 'ઉદાહરણ 2: Plan માંગો' } },
    {
      type: 'p',
      text: {
        en: 'Enter plan mode from the prompt with `/plan` followed by the task.',
        gu: 'Prompt માંથી `/plan` પછી કામ લખીને plan mode માં જાઓ.',
      },
    },
    {
      type: 'code',
      code: `/plan add a late fee of 2% per month to unpaid student fees. Reuse the existing FeeService. List the files to change, the edge cases and the tests you will add.`,
    },
    {
      type: 'p',
      text: {
        en: 'Read the plan like a code review. Is the 2% simple or compound interest? Which date counts as late? Correct it now, because fixing a plan is cheaper than fixing code.',
        gu: 'Plan ને code review ની જેમ વાંચો. 2% સાદું વ્યાજ છે કે ચક્રવૃદ્ધિ? કઈ તારીખ પછી late ગણાય? હમણાં જ સુધારો, કારણ કે code કરતાં plan સુધારવો સસ્તો છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Code with a check', gu: 'ઉદાહરણ 3: Check સાથે code' } },
    {
      type: 'p',
      text: {
        en: 'Give Claude the pass or fail test and ask for proof.',
        gu: 'Claude ને pass-fail વાળો check આપો અને પુરાવો માંગો.',
      },
    },
    {
      type: 'code',
      code: `Implement the plan.
First write a test for these cases and show that it fails:
- paid on time: late fee 0
- 1 month late on 1000: late fee 20
Then write the code, run dotnet test and keep going until it passes.
Do not change or delete existing tests. Show me the test output.`,
    },
    {
      type: 'p',
      text: {
        en: 'The numbers make the requirement exact. "Do not delete existing tests" stops the easy but wrong way of making tests pass.',
        gu: 'આંકડા જરૂરિયાતને ચોક્કસ બનાવે છે. "જૂના tests delete ન કરો" tests pass કરવાનો સહેલો પણ ખોટો રસ્તો બંધ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Review and commit', gu: 'ઉદાહરણ 4: Review અને commit' } },
    {
      type: 'p',
      text: {
        en: 'Look at the changes before they become history. `/code-review` asks a fresh reviewer to check the diff.',
        gu: 'ફેરફાર history બને તે પહેલાં જુઓ. `/code-review` નવા reviewer પાસે diff તપાસાવે છે.',
      },
    },
    {
      type: 'code',
      code: `/diff
/code-review
create a new branch called feature/late-fee
commit only the late fee changes with a clear message`,
    },
    {
      type: 'p',
      text: {
        en: 'Send each line as a separate message. In Manual mode you see the exact `git` commands before they run.',
        gu: 'દરેક line અલગ message તરીકે મોકલો. Manual mode માં `git` commands ચાલતાં પહેલાં તમને દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Open a pull request', gu: 'ઉદાહરણ 5: Pull request ખોલો' } },
    {
      type: 'p',
      text: {
        en: 'With the GitHub CLI (`gh`) installed and signed in, Claude can create the pull request.',
        gu: 'GitHub CLI (`gh`) install અને sign in હોય તો Claude pull request બનાવી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `push this branch and create a pull request into main.
In the description write: what changed, why, how it was tested,
and any risk the reviewer should look at.
Do not merge it.`,
    },
    {
      type: 'list',
      items: [
        { en: 'Read the description. You are responsible for what it claims.', gu: 'Description વાંચો. તેમાં લખેલા દાવાની જવાબદારી તમારી છે.' },
        { en: 'Let a human teammate and your CI pipeline have the last word.', gu: 'છેલ્લો નિર્ણય team ના માણસ અને CI pipeline નો રહેવા દો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The most useful line you can add to any request is how to check the result.',
        gu: 'કોઈ પણ request માં સૌથી કામની line છે: પરિણામ કેવી રીતે તપાસવું.',
      },
    },
  ],
  questions: [],
};

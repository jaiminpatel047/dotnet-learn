import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-code-memory',
  title: { en: 'CLAUDE.md and memory', gu: 'CLAUDE.md અને memory' },
  summary: {
    en: 'Tell Claude your project rules once, so you do not repeat them in every session.',
    gu: 'Project ના નિયમો એક વાર કહો, જેથી દરેક session માં ફરી કહેવા ન પડે.',
  },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Every session starts with an empty memory of your earlier chats. Two things carry knowledge forward. **CLAUDE.md** is a Markdown file where **you** write instructions. **Auto memory** is notes that **Claude** writes for itself from your corrections and preferences.',
        gu: 'દરેક session શરૂ થાય ત્યારે Claude ને જૂની વાતો યાદ નથી હોતી. બે વસ્તુ માહિતી આગળ લઈ જાય છે. **CLAUDE.md** એ Markdown file છે જેમાં **તમે** સૂચનાઓ લખો છો. **Auto memory** એ નોંધો છે જે **Claude** તમારા સુધારા અને પસંદગી પરથી જાતે લખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without it you type the same things again and again: "we use xUnit", "do not edit the Migrations folder", "run the tests like this". Written once, they are read at the start of every session.',
        gu: 'એ વગર તમે એ જ વાતો વારંવાર લખો છો: "અમે xUnit વાપરીએ છીએ", "Migrations folder ને હાથ ન લગાડો", "tests આ રીતે ચલાવો". એક વાર લખો એટલે દરેક session ની શરૂઆતમાં વંચાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'CLAUDE.md is the sheet you give a new employee on the first day: office rules and how we do things. Auto memory is the small notebook that employee keeps after you correct them.',
        gu: 'CLAUDE.md એટલે નવા કર્મચારીને પહેલા દિવસે આપેલો કાગળ: office ના નિયમો અને કામ કરવાની રીત. Auto memory એટલે તમે ભૂલ સુધારો પછી તે કર્મચારી પોતાની નાની diary માં લખે તે.',
      },
    },
    { type: 'h', text: { en: 'Where the files live', gu: 'Files ક્યાં રહે છે' } },
    {
      type: 'table',
      head: [
        { en: 'File', gu: 'File' },
        { en: 'Who it is for', gu: 'કોના માટે' },
      ],
      rows: [
        [{ en: '`./CLAUDE.md` or `./.claude/CLAUDE.md`', gu: '`./CLAUDE.md` અથવા `./.claude/CLAUDE.md`' }, { en: 'The whole team. Commit it to Git.', gu: 'આખી team. Git માં commit કરો.' }],
        [{ en: '`./CLAUDE.local.md`', gu: '`./CLAUDE.local.md`' }, { en: 'Only you, in this project. Add it to `.gitignore`.', gu: 'ફક્ત તમે, આ project માં. `.gitignore` માં ઉમેરો.' }],
        [{ en: '`~/.claude/CLAUDE.md`', gu: '`~/.claude/CLAUDE.md`' }, { en: 'Only you, in all projects.', gu: 'ફક્ત તમે, બધા projects માં.' }],
        [{ en: 'Managed CLAUDE.md', gu: 'Managed CLAUDE.md' }, { en: 'Everyone in an organization, installed by IT.', gu: 'Organization ના બધા લોકો, IT દ્વારા મુકાય છે.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Claude Code reads `CLAUDE.md` from the folder you start in and the folders above it. The files are **added together**, not replaced.', gu: 'Claude Code તમે શરૂ કરેલા folder અને તેની ઉપરના folders માંથી `CLAUDE.md` વાંચે છે. Files **એકબીજામાં ઉમેરાય** છે, બદલાતી નથી.' },
        { en: 'A `CLAUDE.md` in a subfolder is loaded later, when Claude works with files there.', gu: 'Subfolder ની `CLAUDE.md` પછી load થાય છે, જ્યારે Claude ત્યાંની files પર કામ કરે.' },
        { en: 'If a project has `AGENTS.md` and no `CLAUDE.md`, recent versions read `AGENTS.md`.', gu: 'Project માં `AGENTS.md` હોય અને `CLAUDE.md` ન હોય, તો નવાં versions `AGENTS.md` વાંચે છે.' },
        { en: 'It is **guidance, not a lock**. To really block an action, use permission rules or hooks.', gu: 'તે **માર્ગદર્શન છે, તાળું નથી**. કોઈ કામ ખરેખર રોકવું હોય તો permission rules અથવા hooks વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'What to write', gu: 'શું લખવું' } },
    {
      type: 'p',
      text: {
        en: 'Write what Claude cannot easily find by reading the code: build and test commands, team decisions, traps, and mistakes you had to correct twice. Keep it short. The docs suggest under 200 lines per file.',
        gu: 'Code વાંચીને Claude સહેલાઈથી ન જાણી શકે તે લખો: build અને test commands, team ના નિર્ણયો, છેતરી જાય તેવી બાબતો અને બે વાર સુધારવી પડેલી ભૂલો. ટૂંકું રાખો. Docs દરેક file 200 lines થી ઓછી રાખવાનું સૂચવે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A very long file. Important lines get lost and every session costs more.', gu: 'ખૂબ લાંબી file. અગત્યની lines ખોવાઈ જાય છે અને દરેક session મોંઘી પડે છે.' },
        { en: 'Vague rules like "write good code". Write something you can check.', gu: '"સારો code લખો" જેવા અસ્પષ્ટ નિયમો. ચકાસી શકાય તેવું લખો.' },
        { en: 'Two rules that fight each other in two different files.', gu: 'બે જુદી files માં એકબીજાથી ઊલટા નિયમો.' },
        { en: 'Putting passwords or connection strings in it. The file is shared and sent to the model.', gu: 'તેમાં passwords કે connection strings લખવા. File share થાય છે અને model ને મોકલાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Create a first CLAUDE.md', gu: 'ઉદાહરણ 1: પહેલી CLAUDE.md બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'Inside a session, `/init` studies your project and writes a starting file. If one already exists, it suggests improvements.',
        gu: 'Session ની અંદર `/init` તમારો project તપાસીને શરૂઆતની file લખે છે. File પહેલેથી હોય તો સુધારા સૂચવે છે.',
      },
    },
    {
      type: 'code',
      code: `/init`,
    },
    {
      type: 'p',
      text: {
        en: 'Read the result and **delete** what Claude could work out by itself. What remains is the useful part.',
        gu: 'પરિણામ વાંચો અને Claude જાતે સમજી શકે તેવું **કાઢી નાખો**. જે બચે તે જ કામનું છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: A short project file for .NET', gu: 'ઉદાહરણ 2: .NET માટે ટૂંકી project file' } },
    {
      type: 'p',
      text: {
        en: 'Short headings and exact commands work best. This file goes in the root of the repository.',
        gu: 'ટૂંકાં headings અને ચોક્કસ commands સૌથી સારાં ચાલે છે. આ file repository ના root માં મૂકો.',
      },
    },
    {
      type: 'code',
      code: `# Commands
- Build: dotnet build
- All tests: dotnet test
- One test class: dotnet test --filter FullyQualifiedName~StudentServiceTests

# Conventions
- Controllers call services. Controllers never use DbContext directly.
- Every async method that does I/O takes a CancellationToken.

# Gotchas
- Never edit files under Migrations/ by hand.
- Integration tests need the DB_CONNECTION environment variable.`,
    },
    {
      type: 'p',
      text: {
        en: 'Notice the style: "Controllers never use DbContext directly" can be checked. "Keep the code clean" cannot.',
        gu: 'રીત ધ્યાનથી જુઓ: "Controllers DbContext સીધું ન વાપરે" ચકાસી શકાય. "Code સ્વચ્છ રાખો" ન ચકાસી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Your own private preferences', gu: 'ઉદાહરણ 3: તમારી પોતાની ખાનગી પસંદગીઓ' } },
    {
      type: 'p',
      text: {
        en: 'Things only you care about should not go in the team file. Put them in `CLAUDE.local.md` and ignore that file in Git.',
        gu: 'ફક્ત તમને લાગુ પડતી વાતો team ની file માં ન મૂકો. તેને `CLAUDE.local.md` માં લખો અને Git માં ignore કરો.',
      },
    },
    {
      type: 'code',
      code: `# CLAUDE.local.md (add this file name to .gitignore)
- My local API runs on http://localhost:5080
- Use the test student with id 1001 when trying endpoints.
- Explain changes to me in simple English.`,
    },
    { type: 'h', text: { en: 'Example 4: Imports and rules for one folder', gu: 'ઉદાહરણ 4: Imports અને એક folder માટેના નિયમો' } },
    {
      type: 'p',
      text: {
        en: 'A rule file in `.claude/rules/` with `paths` is loaded only when Claude works on matching files, so it does not fill the memory all the time. Save this as `.claude/rules/controllers.md`.',
        gu: '`.claude/rules/` માં `paths` વાળી rule file ત્યારે જ load થાય છે જ્યારે Claude મેળ ખાતી files પર કામ કરે, એટલે તે હંમેશા memory ભરતી નથી. આને `.claude/rules/controllers.md` તરીકે save કરો.',
      },
    },
    {
      type: 'code',
      code: `---
paths:
  - "src/**/Controllers/**/*.cs"
---
- Return ActionResult<T>, not plain objects.
- Validate the request before calling a service.

<!-- Separate file: a line like this inside CLAUDE.md imports another file
     Error format: @docs/api-errors.md
-->`,
    },
    {
      type: 'p',
      text: {
        en: 'In `CLAUDE.md`, `@path` pulls in another file. A relative path starts from the file that contains the import. Imported text still takes space, so it organizes your notes but does not make them smaller.',
        gu: '`CLAUDE.md` માં `@path` બીજી file અંદર લાવે છે. Relative path import લખેલી file થી ગણાય છે. Import થયેલું લખાણ પણ જગ્યા રોકે છે, એટલે તેનાથી ગોઠવણી સુધરે છે પણ કદ ઘટતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Let Claude remember, then check', gu: 'ઉદાહરણ 5: Claude ને યાદ રાખવા દો, પછી તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'Type these one at a time. A "remember" request goes to auto memory. Ask for CLAUDE.md by name if the whole team needs it.',
        gu: 'આ એક પછી એક લખો. "Remember" વાળી વાત auto memory માં જાય છે. આખી team ને જોઈએ તો CLAUDE.md નું નામ લઈને કહો.',
      },
    },
    {
      type: 'code',
      code: `remember that the integration tests need a local Redis server
add to CLAUDE.md: run dotnet test before every commit
/memory
/context all`,
    },
    {
      type: 'list',
      items: [
        { en: '`/memory` opens your memory files and turns auto memory on or off.', gu: '`/memory` memory files ખોલે છે અને auto memory ચાલુ-બંધ કરે છે.' },
        { en: '`/context all` shows which memory files were really loaded.', gu: '`/context all` ખરેખર કઈ memory files load થઈ તે બતાવે છે.' },
        { en: 'Auto memory stays on your machine. It is not shared with teammates.', gu: 'Auto memory તમારા computer પર જ રહે છે. Team સાથે share થતી નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If you correct Claude for the same thing a second time, that sentence belongs in CLAUDE.md.',
        gu: 'એક જ બાબતે Claude ને બીજી વાર સુધારવું પડે, તો તે વાક્ય CLAUDE.md માં લખી દો.',
      },
    },
  ],
  questions: [],
};

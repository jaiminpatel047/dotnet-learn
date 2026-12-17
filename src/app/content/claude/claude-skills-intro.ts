import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-skills-intro',
  title: { en: 'What are Claude Skills?', gu: 'Claude Skills શું છે?' },
  summary: {
    en: 'Teach Claude a task once, and let it load that knowledge only when needed.',
    gu: 'Claude ને કામ એક વાર શીખવો, અને જરૂર પડે ત્યારે જ તે જ્ઞાન load થવા દો.',
  },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **skill** (also called an Agent Skill) is a folder with a file named `SKILL.md` inside. The file says **what** the skill is for and **how** to do the task. The folder can also hold extra documents, templates and scripts.',
        gu: '**Skill** (Agent Skill પણ કહે છે) એટલે એક folder, જેમાં `SKILL.md` નામની file હોય. આ file કહે છે કે skill **શેના માટે** છે અને કામ **કેવી રીતે** કરવું. Folder માં વધારાના documents, templates અને scripts પણ રાખી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Why it is better than repeating a long prompt', gu: 'લાંબો prompt વારંવાર લખવા કરતાં સારું કેમ' } },
    {
      type: 'list',
      items: [
        { en: '**Write once**: no more copying the same long text from a notes file.', gu: '**એક વાર લખો**: notes file માંથી એ જ લાંબું લખાણ વારંવાર copy કરવું નહીં.' },
        { en: '**Automatic**: Claude can pick the skill by itself when your request matches it.', gu: '**આપમેળે**: તમારી request મળતી હોય તો Claude જાતે skill પસંદ કરી શકે.' },
        { en: '**Same result for everyone**: the team follows one written procedure.', gu: '**બધા માટે એકસરખું**: આખી team એક જ લખેલી પ્રક્રિયા અનુસરે.' },
        { en: '**Improves over time**: when something goes wrong, you fix the file one time.', gu: '**સમય સાથે સુધરે**: કંઈ ખોટું થાય તો file એક વાર સુધારો.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a library. You do not read every book each morning. You look at the **titles** on the shelf, take out the one you need, read it, and open its **appendix** only if the chapter tells you to. Skills work the same way.',
        gu: 'Library વિચારો. તમે રોજ સવારે બધાં પુસ્તકો વાંચતા નથી. છાજલી પરનાં **titles** જુઓ છો, જોઈતું પુસ્તક કાઢો છો, વાંચો છો, અને chapter કહે તો જ તેનું **appendix** ખોલો છો. Skills પણ આમ જ કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'How Claude loads a skill: progressive disclosure', gu: 'Claude skill કેવી રીતે load કરે છે: progressive disclosure' } },
    {
      type: 'p',
      text: {
        en: '**Progressive disclosure** means showing information step by step. The **context window** is the limited space Claude can read at one time, so it matters what goes into it.',
        gu: '**Progressive disclosure** એટલે માહિતી તબક્કાવાર બતાવવી. **Context window** એટલે Claude એક સમયે વાંચી શકે તેટલી મર્યાદિત જગ્યા, એટલે તેમાં શું જાય છે તે મહત્વનું છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Level', gu: 'Level' },
        { en: 'What is loaded', gu: 'શું load થાય' },
        { en: 'When', gu: 'ક્યારે' },
      ],
      rows: [
        [{ en: '1', gu: '1' }, { en: 'Only the name and description.', gu: 'ફક્ત name અને description.' }, { en: 'At the start of a session.', gu: 'Session ની શરૂઆતમાં.' }],
        [{ en: '2', gu: '2' }, { en: 'The full text of `SKILL.md`.', gu: '`SKILL.md` નું પૂરું લખાણ.' }, { en: 'When the skill is used.', gu: 'Skill વપરાય ત્યારે.' }],
        [{ en: '3', gu: '3' }, { en: 'Extra files. For scripts, only their output.', gu: 'વધારાની files. Scripts માટે ફક્ત output.' }, { en: 'Only if the task needs them.', gu: 'કામને જરૂર હોય તો જ.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'So Claude decides using the **description**. It compares your request with the descriptions it has seen, and if one fits, it loads that skill. This is why a clear description is so important.',
        gu: 'એટલે Claude નો નિર્ણય **description** પરથી થાય છે. તે તમારી request ને જોયેલાં descriptions સાથે સરખાવે છે, અને કોઈ બંધ બેસે તો તે skill load કરે છે. એટલે જ સ્પષ્ટ description ખૂબ જરૂરી છે.',
      },
    },
    { type: 'h', text: { en: 'Skills compared with other features', gu: 'બીજી સુવિધાઓ સાથે skills ની સરખામણી' } },
    {
      type: 'table',
      head: [
        { en: 'Feature', gu: 'સુવિધા' },
        { en: 'What it gives Claude', gu: 'Claude ને શું આપે' },
        { en: 'When to use', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: '**CLAUDE.md**', gu: '**CLAUDE.md**' }, { en: 'Facts and rules, loaded in every session.', gu: 'હકીકતો અને નિયમો, દરેક session માં load.' }, { en: 'Things Claude must always know.', gu: 'Claude ને હંમેશા ખબર હોવી જોઈએ તે.' }],
        [{ en: '**Skill**', gu: '**Skill**' }, { en: 'A procedure or reference, loaded on demand.', gu: 'પ્રક્રિયા કે reference, જરૂર પડ્યે load.' }, { en: 'Tasks you do sometimes.', gu: 'ક્યારેક કરવાનાં કામ.' }],
        [{ en: '**Slash command**', gu: '**Slash command**' }, { en: 'A way to start something by typing `/name`.', gu: '`/name` લખીને કંઈક શરૂ કરવાની રીત.' }, { en: 'In Claude Code, every skill you can invoke works as one.', gu: 'Claude Code માં તમે ચલાવી શકો તેવી દરેક skill આ રીતે ચાલે છે.' }],
        [{ en: '**MCP server**', gu: '**MCP server**' }, { en: 'New tools and access to outside systems.', gu: 'નવાં tools અને બહારની systems સુધી પહોંચ.' }, { en: 'Claude needs a database, issue tracker or browser.', gu: 'Claude ને database, issue tracker કે browser જોઈએ.' }],
        [{ en: '**Subagent**', gu: '**Subagent**' }, { en: 'A separate worker with its own context.', gu: 'પોતાના context વાળો અલગ કામદાર.' }, { en: 'A big side task that would fill your conversation.', gu: 'વાતચીત ભરી દે તેવું મોટું બાજુનું કામ.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'In short: **MCP gives hands, a skill gives know-how**. They work well together.',
        gu: 'ટૂંકમાં: **MCP હાથ આપે છે, skill આવડત આપે છે**. બંને સાથે સારું કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'When to use a skill', gu: 'Skill ક્યારે વાપરવી' } },
    {
      type: 'list',
      items: [
        { en: 'You have pasted the same instructions three times.', gu: 'એક જ સૂચના ત્રણ વાર paste કરી હોય.' },
        { en: 'A part of CLAUDE.md has grown from a fact into a long procedure.', gu: 'CLAUDE.md નો કોઈ ભાગ હકીકતમાંથી લાંબી પ્રક્રિયા બની ગયો હોય.' },
        { en: 'A task has your own rules that Claude cannot guess.', gu: 'કોઈ કામમાં તમારા પોતાના નિયમો હોય જે Claude ધારી ન શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Making a skill for something Claude already does well.', gu: 'Claude પહેલેથી સારી રીતે કરે છે તેના માટે skill બનાવવી.' },
        { en: 'Putting an always-needed rule in a skill. It may not be loaded when you need it.', gu: 'હંમેશા જોઈતો નિયમ skill માં મૂકવો. જરૂર વખતે તે load ન પણ થાય.' },
        { en: 'Thinking a skill is a guarantee. It is guidance. For a rule that must never break, use a hook or a permission rule.', gu: 'Skill ને ગેરંટી માનવી. તે માર્ગદર્શન છે. કદી ન તૂટવો જોઈએ તેવા નિયમ માટે hook કે permission rule વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The long prompt you keep typing', gu: 'ઉદાહરણ 1: વારંવાર લખાતો લાંબો prompt' } },
    {
      type: 'p',
      text: {
        en: 'This works, but you must type or paste it every single time.',
        gu: 'આ ચાલે છે, પણ દરેક વખતે લખવું કે paste કરવું પડે છે.',
      },
    },
    {
      type: 'code',
      code: `Write a commit message for my staged changes.
First line: type and short summary, under 60 characters.
Types allowed: feat, fix, refactor, docs, test.
Then a blank line, then say WHY we made the change.
Do not commit. Only show me the message.`,
    },
    { type: 'h', text: { en: 'Example 2: The same prompt saved as a skill', gu: 'ઉદાહરણ 2: એ જ prompt skill તરીકે' } },
    {
      type: 'p',
      text: {
        en: 'Saved as `~/.claude/skills/commit-message/SKILL.md`. The part between the `---` lines is for **finding** the skill. The rest is for **doing** the task.',
        gu: '`~/.claude/skills/commit-message/SKILL.md` તરીકે save કરેલી. `---` lines વચ્ચેનો ભાગ skill **શોધવા** માટે છે. બાકીનો ભાગ કામ **કરવા** માટે.',
      },
    },
    {
      type: 'code',
      code: `---
name: commit-message
description: Writes a commit message in our team format. Use when the user asks for a commit message or is about to commit.
---

Write a commit message for the staged changes.

- First line: type and short summary, under 60 characters.
- Types allowed: feat, fix, refactor, docs, test.
- Then a blank line, then explain why the change was made.

Do not commit. Only show the message.`,
    },
    {
      type: 'p',
      text: {
        en: 'Now you can type `/commit-message`, or simply say "give me a commit message" and Claude can choose the skill by itself.',
        gu: 'હવે તમે `/commit-message` લખી શકો, અથવા ફક્ત "give me a commit message" કહો અને Claude જાતે skill પસંદ કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: See which skills Claude knows', gu: 'ઉદાહરણ 3: Claude કઈ skills જાણે છે તે જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Type these one at a time inside Claude Code. The first is a normal question, the second shows how much space things use in the context window.',
        gu: 'Claude Code માં આ એક પછી એક લખો. પહેલો સામાન્ય પ્રશ્ન છે, બીજો બતાવે છે કે context window માં કોણ કેટલી જગ્યા વાપરે છે.',
      },
    },
    {
      type: 'code',
      code: `What skills are available?

/context`,
    },
    {
      type: 'p',
      text: {
        en: 'In `/context`, the Skills row is the size of the level 1 list. It stays small because the full skill texts are not in it.',
        gu: '`/context` માં Skills ની હરોળ level 1 ની યાદીનું કદ છે. તે નાની રહે છે કારણ કે તેમાં skills નું પૂરું લખાણ નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: CLAUDE.md or a skill?', gu: 'ઉદાહરણ 4: CLAUDE.md કે skill?' } },
    {
      type: 'p',
      text: {
        en: 'The same project needs both. A short rule goes in CLAUDE.md. A long procedure used once in a while goes in a skill.',
        gu: 'એક જ project ને બંને જોઈએ. ટૂંકો નિયમ CLAUDE.md માં. ક્યારેક વપરાતી લાંબી પ્રક્રિયા skill માં.',
      },
    },
    {
      type: 'code',
      code: `# File: CLAUDE.md  (read in every session)

- This is a .NET Web API. Run tests with: dotnet test
- Use async methods for database calls.


# File: .claude/skills/release-notes/SKILL.md  (read only when needed)

---
name: release-notes
description: Writes release notes from git history. Use when preparing a release.
---

1. Ask for the last release tag if the user did not give it.
2. Read the commits since that tag.
3. Group them under New, Fixed and Breaking changes.
4. Write for end users. Leave out internal refactoring.`,
    },
    { type: 'h', text: { en: 'Example 5: A project that uses all the pieces', gu: 'ઉદાહરણ 5: બધા ભાગ વાપરતો project' } },
    {
      type: 'p',
      text: {
        en: 'A realistic folder layout. Each file has one clear job.',
        gu: 'એક વાસ્તવિક folder ગોઠવણી. દરેક file નું એક સ્પષ્ટ કામ છે.',
      },
    },
    {
      type: 'code',
      code: `SchoolApi/
├── CLAUDE.md                      # facts: build, test, coding rules
├── .mcp.json                      # tools: connect to outside systems
├── .claude/
│   ├── skills/
│   │   ├── release-notes/
│   │   │   └── SKILL.md           # know-how: how we write release notes
│   │   └── bug-report/
│   │       ├── SKILL.md           # know-how: how we investigate a bug
│   │       └── template.md        # extra file, read only when needed
│   └── agents/
│       └── test-runner.md         # subagent: runs tests in its own context
└── SchoolApi.csproj`,
    },
    {
      type: 'list',
      items: [
        { en: 'Start with CLAUDE.md. Add a skill when you notice you repeat yourself.', gu: 'CLAUDE.md થી શરૂ કરો. પુનરાવર્તન દેખાય ત્યારે skill ઉમેરો.' },
        { en: 'You do not need every piece. Many projects only have CLAUDE.md and two or three skills.', gu: 'દરેક ભાગ જરૂરી નથી. ઘણા projects માં ફક્ત CLAUDE.md અને બે-ત્રણ skills હોય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Skills follow an open format, but each product adds or limits some settings. Check the official docs for the product you use.',
        gu: 'Skills એક ખુલ્લું format અનુસરે છે, પણ દરેક product અમુક settings ઉમેરે કે મર્યાદિત કરે છે. તમે વાપરો છો તે product ના official docs જુઓ.',
      },
    },
  ],
  questions: [],
};

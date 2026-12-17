import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-skills-writing',
  title: { en: 'Write skills that work well', gu: 'સારી રીતે ચાલતી skills લખો' },
  summary: {
    en: 'Better descriptions and instructions, arguments, tool settings, and testing.',
    gu: 'વધુ સારાં descriptions અને સૂચનાઓ, arguments, tool settings અને testing.',
  },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What this lesson is about', gu: 'આ lesson શેના વિશે છે' } },
    {
      type: 'p',
      text: {
        en: 'Any `SKILL.md` can be saved. A **good** one is picked at the right time and followed correctly. That depends on two things: the **description** (when) and the **body** (how).',
        gu: 'કોઈ પણ `SKILL.md` save થઈ શકે. **સારી** skill સાચા સમયે પસંદ થાય છે અને બરાબર અનુસરાય છે. તે બે બાબતો પર આધાર રાખે છે: **description** (ક્યારે) અને **body** (કેવી રીતે).',
      },
    },
    { type: 'h', text: { en: 'Why it matters', gu: 'તે કેમ મહત્વનું છે' } },
    {
      type: 'p',
      text: {
        en: 'A weak skill fails silently. It is never loaded, or it is loaded for the wrong work, or it fills the context with text Claude did not need.',
        gu: 'નબળી skill ચૂપચાપ નિષ્ફળ જાય છે. તે કદી load થતી નથી, અથવા ખોટા કામ માટે load થાય છે, અથવા બિનજરૂરી લખાણથી context ભરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You are briefing a clever new colleague. You do not explain what a computer is. You tell them the things only your team knows, and you are strict only where a mistake would be costly.',
        gu: 'તમે હોશિયાર નવા સાથીને કામ સમજાવો છો. Computer શું છે તે સમજાવતા નથી. ફક્ત તમારી team જ જાણે છે તે કહો છો, અને ભૂલ મોંઘી પડે ત્યાં જ કડક રહો છો.',
      },
    },
    { type: 'h', text: { en: 'A good description', gu: 'સારી description' } },
    {
      type: 'list',
      items: [
        { en: 'Say **what** it does and **when** to use it.', gu: 'તે **શું** કરે છે અને **ક્યારે** વાપરવી તે લખો.' },
        { en: 'Write in the third person: "Creates...", not "I can help you...".', gu: 'ત્રીજા પુરુષમાં લખો: "Creates...", "I can help you..." નહીં.' },
        { en: 'Use the words a user would really type, such as "migration", "endpoint" or ".csproj".', gu: 'User ખરેખર લખે તે શબ્દો વાપરો, જેમ કે "migration", "endpoint" કે ".csproj".' },
        { en: 'Put the main use first. Long descriptions can be cut off in the list Claude sees.', gu: 'મુખ્ય ઉપયોગ પહેલાં લખો. Claude જુએ છે તે યાદીમાં લાંબી description કપાઈ શકે.' },
      ],
    },
    { type: 'h', text: { en: 'A good body', gu: 'સારો body' } },
    {
      type: 'list',
      items: [
        { en: 'Be short. The official advice is to stay under 500 lines.', gu: 'ટૂંકું લખો. Official સલાહ છે કે 500 lines થી ઓછું રાખો.' },
        { en: 'Put the most important rules near the top.', gu: 'સૌથી મહત્વના નિયમો ઉપર રાખો.' },
        { en: 'Use numbered steps for work that has an order.', gu: 'ક્રમવાળા કામ માટે નંબરવાળાં પગલાં વાપરો.' },
        { en: 'Give one default way, not five choices.', gu: 'પાંચ વિકલ્પ નહીં, એક default રીત આપો.' },
        { en: 'Say what the result should look like, and how to check it.', gu: 'પરિણામ કેવું દેખાવું જોઈએ અને કેવી રીતે તપાસવું તે લખો.' },
        { en: 'Give freedom where many answers are fine. Be exact where one wrong step breaks things.', gu: 'ઘણા જવાબ ચાલે ત્યાં છૂટ આપો. એક ખોટા પગલાથી નુકસાન થાય ત્યાં ચોક્કસ રહો.' },
      ],
    },
    { type: 'h', text: { en: 'Frontmatter fields in Claude Code', gu: 'Claude Code માં frontmatter fields' } },
    {
      type: 'table',
      head: [
        { en: 'Field', gu: 'Field' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`description`', gu: '`description`' }, { en: 'Used by Claude to decide when to load the skill.', gu: 'Skill ક્યારે load કરવી તે નક્કી કરવા Claude વાપરે.' }],
        [{ en: '`when_to_use`', gu: '`when_to_use`' }, { en: 'Extra trigger phrases, added to the description.', gu: 'વધારાના trigger શબ્દો, description માં ઉમેરાય.' }],
        [{ en: '`argument-hint`, `arguments`', gu: '`argument-hint`, `arguments`' }, { en: 'A hint in the menu, and names for the arguments.', gu: 'Menu માં સંકેત, અને arguments નાં નામ.' }],
        [{ en: '`disable-model-invocation`', gu: '`disable-model-invocation`' }, { en: '`true` means only you can start it.', gu: '`true` એટલે ફક્ત તમે ચલાવી શકો.' }],
        [{ en: '`user-invocable`', gu: '`user-invocable`' }, { en: '`false` hides it from the `/` menu; only Claude uses it.', gu: '`false` તેને `/` menu માંથી છુપાવે; ફક્ત Claude વાપરે.' }],
        [{ en: '`allowed-tools`', gu: '`allowed-tools`' }, { en: 'Tools that run without a permission question while the skill is active.', gu: 'Skill ચાલતી હોય ત્યારે પૂછ્યા વગર ચાલતાં tools.' }],
        [{ en: '`disallowed-tools`', gu: '`disallowed-tools`' }, { en: 'Tools taken away while the skill is active.', gu: 'Skill ચાલતી હોય ત્યારે દૂર કરાતાં tools.' }],
        [{ en: '`model`, `effort`', gu: '`model`, `effort`' }, { en: 'Choose the model or how hard Claude thinks.', gu: 'Model અથવા Claude કેટલું વિચારે તે પસંદ કરો.' }],
        [{ en: '`context`, `agent`, `background`', gu: '`context`, `agent`, `background`' }, { en: '`context: fork` runs the skill in a separate subagent.', gu: '`context: fork` skill ને અલગ subagent માં ચલાવે.' }],
        [{ en: '`paths`', gu: '`paths`' }, { en: 'File patterns that limit when it activates.', gu: 'તે ક્યારે સક્રિય થાય તે મર્યાદિત કરતા file patterns.' }],
        [{ en: '`hooks`, `shell`', gu: '`hooks`, `shell`' }, { en: 'Hooks for this skill, and which shell runs `!` commands.', gu: 'આ skill ના hooks, અને `!` commands કયા shell માં ચાલે.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'All of these are optional in Claude Code, and the list can grow. Field names must be spelled exactly; unknown ones are ignored without an error. claude.ai and the API accept a much smaller set.',
        gu: 'Claude Code માં આ બધાં વૈકલ્પિક છે, અને યાદી વધી શકે. Field નાં નામ બરાબર લખવાં; અજાણ્યાં fields error વગર અવગણાય છે. claude.ai અને API ઘણાં ઓછાં fields સ્વીકારે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking `allowed-tools` blocks other tools. It only **pre-approves** the listed ones. Use `disallowed-tools` or permission rules to block.', gu: '`allowed-tools` બીજાં tools રોકે છે એમ માનવું. તે ફક્ત યાદીનાં tools ને **અગાઉથી મંજૂરી** આપે છે. રોકવા `disallowed-tools` કે permission rules વાપરો.' },
        { en: 'Writing `allowed_tools` or `allowedTools` in frontmatter. It is silently ignored.', gu: 'Frontmatter માં `allowed_tools` કે `allowedTools` લખવું. તે ચૂપચાપ અવગણાય છે.' },
        { en: 'Long explanations of things Claude already knows.', gu: 'Claude પહેલેથી જાણે છે તે બાબતોની લાંબી સમજૂતી.' },
        { en: 'Dates and version rules that will become old.', gu: 'જૂની થઈ જાય તેવી તારીખો અને version ના નિયમો.' },
        { en: 'Two skills with almost the same description. Claude may pick the wrong one.', gu: 'લગભગ સરખી description વાળી બે skills. Claude ખોટી પસંદ કરી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Weak and strong descriptions', gu: 'ઉદાહરણ 1: નબળી અને મજબૂત description' } },
    {
      type: 'p',
      text: {
        en: 'Compare these. Only the second one tells Claude what words to watch for.',
        gu: 'આ બંને સરખાવો. ફક્ત બીજી Claude ને કહે છે કે કયા શબ્દો પર ધ્યાન રાખવું.',
      },
    },
    {
      type: 'code',
      code: `# Weak
description: Helps with errors

# Strong
description: Finds the cause of a .NET exception from a stack trace or log file. Use when the user pastes an exception, mentions a crash, or reports a 500 error.`,
    },
    { type: 'h', text: { en: 'Example 2: Named arguments', gu: 'ઉદાહરણ 2: નામવાળાં arguments' } },
    {
      type: 'p',
      text: {
        en: 'With `arguments`, each value gets a name. Save this as `.claude/skills/new-entity/SKILL.md`.',
        gu: '`arguments` થી દરેક value ને નામ મળે છે. આને `.claude/skills/new-entity/SKILL.md` તરીકે save કરો.',
      },
    },
    {
      type: 'code',
      code: `---
name: new-entity
description: Adds a new EF Core entity class and registers it in the DbContext.
argument-hint: "[EntityName] [properties]"
arguments: [entity, properties]
---

Create an entity class named $entity with these properties: $properties

1. Copy the style of an existing entity in this project.
2. Add a DbSet for $entity to the DbContext.
3. Run dotnet build. Do not create a migration.`,
    },
    {
      type: 'p',
      text: {
        en: 'Call it as `/new-entity Course "Title, Credits, StartDate"`. Quotes keep several words together as one argument. You can also use `$ARGUMENTS` for everything, or `$0` and `$1` for the first and second value.',
        gu: '`/new-entity Course "Title, Credits, StartDate"` તરીકે બોલાવો. Quotes ઘણા શબ્દોને એક argument તરીકે સાથે રાખે છે. બધું એકસાથે લેવા `$ARGUMENTS`, અથવા પહેલી અને બીજી value માટે `$0` અને `$1` પણ વાપરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A look-only skill', gu: 'ઉદાહરણ 3: ફક્ત જોનારી skill' } },
    {
      type: 'p',
      text: {
        en: 'This skill checks NuGet packages. It may run the listing command freely, and the file editing tools are removed.',
        gu: 'આ skill NuGet packages તપાસે છે. તે listing command છૂટથી ચલાવી શકે, અને file બદલનારાં tools દૂર કરાયાં છે.',
      },
    },
    {
      type: 'code',
      code: `---
name: package-check
description: Reports outdated and vulnerable NuGet packages. Use when the user asks about package updates or security of dependencies.
allowed-tools: Bash(dotnet list package *)
disallowed-tools: Edit Write
---

1. Run: dotnet list package --outdated
2. Run: dotnet list package --vulnerable
3. Show a table: package, current version, latest version, risk.
4. Put vulnerable packages first.

Do not update anything. Suggest the commands and stop.`,
    },
    {
      type: 'p',
      text: {
        en: 'This limits the editing tools, but a shell command can still change files. For real protection use permission rules.',
        gu: 'આ editing tools ને મર્યાદિત કરે છે, પણ shell command હજી files બદલી શકે. સાચી સુરક્ષા માટે permission rules વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Run a research skill in a subagent', gu: 'ઉદાહરણ 4: Research skill ને subagent માં ચલાવો' } },
    {
      type: 'p',
      text: {
        en: '`context: fork` sends the work to a separate subagent. It can read many files, and only its answer comes back to your conversation.',
        gu: '`context: fork` કામને અલગ subagent ને સોંપે છે. તે ઘણી files વાંચી શકે, અને ફક્ત તેનો જવાબ તમારી વાતચીતમાં પાછો આવે છે.',
      },
    },
    {
      type: 'code',
      code: `---
name: impact-report
description: Lists everything affected by changing a class or method. Use before a rename or a signature change.
argument-hint: "[class or method name]"
context: fork
agent: Explore
background: false
---

Find every place that uses $ARGUMENTS in this solution.

Report:
- Each file and line, grouped by project.
- Which usages are in tests.
- What could break if the signature changes.`,
    },
    {
      type: 'list',
      items: [
        { en: 'The subagent does **not** see your chat history, so the instructions must be complete on their own.', gu: 'Subagent ને તમારી chat history **દેખાતી નથી**, એટલે સૂચનાઓ પોતાનામાં પૂરી હોવી જોઈએ.' },
        { en: '`agent: Explore` is a built-in agent type made for searching code.', gu: '`agent: Explore` code શોધવા માટેનો built-in agent પ્રકાર છે.' },
        { en: '`background: false` makes Claude wait for the report.', gu: '`background: false` થી Claude report ની રાહ જુએ છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Test and improve a skill', gu: 'ઉદાહરણ 5: Skill ને test કરો અને સુધારો' } },
    {
      type: 'p',
      text: {
        en: 'Write your test cases before you polish the text. Run each one in a fresh session, then ask for fixes based on what really went wrong. The first lines below install an optional official plugin that can automate this.',
        gu: 'લખાણ ચમકાવતાં પહેલાં test cases લખો. દરેક નવા session માં ચલાવો, પછી ખરેખર જે ખોટું થયું તેના આધારે સુધારા માગો. નીચેની પહેલી line એક વૈકલ્પિક official plugin install કરે છે જે આ કામ આપમેળે કરી શકે.',
      },
    },
    {
      type: 'code',
      code: `/plugin install skill-creator@claude-plugins-official

Test 1: "The API returns 500 when I save a student."
  Expect: the skill loads and asks for the stack trace or log.
Test 2: a pasted NullReferenceException
  Expect: names the file and line, and gives one likely cause.
Test 3: "How do I add logging?"
  Expect: the skill does NOT load.

Then, after a bad result, tell Claude:
"In test 2 you guessed the cause without opening the file.
Change the find-exception skill so this does not happen again,
and keep the change short."`,
    },
    {
      type: 'list',
      items: [
        { en: 'Also compare with the skill turned off. If the result is the same, the skill is not helping.', gu: 'Skill બંધ રાખીને પણ સરખાવો. પરિણામ સરખું હોય તો skill મદદ કરતી નથી.' },
        { en: 'Test with each model you plan to use. A smaller model may need more detail.', gu: 'તમે વાપરવાના હો તે દરેક model સાથે test કરો. નાના model ને વધુ વિગત જોઈ શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Claude reads the skill text when it is used, and does not read the file again on later turns. If you edit a skill during a session, call it again.',
        gu: 'Skill વપરાય ત્યારે Claude તેનું લખાણ વાંચે છે, અને પછીના turns માં file ફરી વાંચતો નથી. Session દરમિયાન skill બદલો તો તેને ફરી બોલાવો.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-code-skills',
  title: { en: 'Slash commands and skills', gu: 'Slash commands અને skills' },
  summary: {
    en: 'Use built-in commands and save your own repeated instructions as skills.',
    gu: 'Built-in commands વાપરો અને વારંવારની સૂચનાઓને skill તરીકે save કરો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **slash command** starts with `/`, for example `/clear`. Some are built in. A **skill** is your own instruction file named `SKILL.md`. You run it with `/skill-name`, and Claude can also pick it up by itself when your request matches it. Older custom commands in `.claude/commands/` are now part of skills and still work.',
        gu: '**Slash command** `/` થી શરૂ થાય છે, જેમ કે `/clear`. કેટલીક built-in છે. **Skill** એ `SKILL.md` નામની તમારી સૂચના file છે. તેને `/skill-name` થી ચલાવો, અને request તેને મળતી હોય તો Claude જાતે પણ વાપરી શકે. `.claude/commands/` ની જૂની custom commands હવે skills નો ભાગ છે અને હજી ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If you paste the same checklist again and again, save it once. A skill is also cheaper than CLAUDE.md for long procedures, because its full text is loaded only when it is used.',
        gu: 'એક જ checklist વારંવાર paste કરતા હો તો તેને એક વાર save કરો. લાંબી પ્રક્રિયા માટે skill, CLAUDE.md કરતાં સસ્તી છે, કારણ કે તેનું પૂરું લખાણ વપરાય ત્યારે જ load થાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'CLAUDE.md is the rule board on the kitchen wall that everyone sees all day. A skill is a recipe card in the drawer: you take it out only when you cook that dish.',
        gu: 'CLAUDE.md એટલે રસોડાની દીવાલ પરનું નિયમોનું board, જે આખો દિવસ દેખાય. Skill એટલે ખાનામાં મૂકેલું recipe card: તે વાનગી બનાવો ત્યારે જ કાઢો.',
      },
    },
    { type: 'h', text: { en: 'Useful built-in commands', gu: 'કામની built-in commands' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'Use', gu: 'ઉપયોગ' },
      ],
      rows: [
        [{ en: '`/help`', gu: '`/help`' }, { en: 'Show help and commands.', gu: 'મદદ અને commands બતાવે.' }],
        [{ en: '`/clear`', gu: '`/clear`' }, { en: 'Start a new conversation.', gu: 'નવી વાતચીત શરૂ કરે.' }],
        [{ en: '`/compact`', gu: '`/compact`' }, { en: 'Summarize to free space.', gu: 'સારાંશ કરીને જગ્યા ખાલી કરે.' }],
        [{ en: '`/diff`', gu: '`/diff`' }, { en: 'See the changes in your working tree.', gu: 'Working tree ના ફેરફાર બતાવે.' }],
        [{ en: '`/permissions`', gu: '`/permissions`' }, { en: 'View and edit permission rules.', gu: 'Permission rules જુએ અને બદલે.' }],
        [{ en: '`/usage`', gu: '`/usage`' }, { en: 'See cost and plan limits.', gu: 'ખર્ચ અને plan limits બતાવે.' }],
        [{ en: '`/security-review`', gu: '`/security-review`' }, { en: 'Check branch changes for security problems.', gu: 'Branch ના ફેરફારમાં security તકલીફ તપાસે.' }],
      ],
    },
    { type: 'h', text: { en: 'How a skill works', gu: 'Skill કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A project skill is `.claude/skills/<name>/SKILL.md`. Commit it to share with the team.', gu: 'Project skill `.claude/skills/<name>/SKILL.md` માં હોય છે. Team સાથે share કરવા commit કરો.' },
        { en: 'A personal skill is `~/.claude/skills/<name>/SKILL.md` and works in all your projects.', gu: 'Personal skill `~/.claude/skills/<name>/SKILL.md` માં હોય છે અને બધા projects માં ચાલે છે.' },
        { en: 'The top part between `---` lines is called **frontmatter**. `description` tells Claude when to use the skill.', gu: '`---` lines વચ્ચેના ઉપરના ભાગને **frontmatter** કહે છે. `description` Claude ને કહે છે કે skill ક્યારે વાપરવી.' },
        { en: 'Below it you write the instructions in normal Markdown.', gu: 'તેની નીચે સામાન્ય Markdown માં સૂચનાઓ લખો.' },
        { en: 'Type `/` to see all commands and skills available to you.', gu: 'ઉપલબ્ધ બધી commands અને skills જોવા `/` લખો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A weak `description` such as "helper". Claude then does not know when to use it.', gu: '"helper" જેવી નબળી `description`. પછી Claude ને ખબર પડતી નથી કે ક્યારે વાપરવી.' },
        { en: 'Letting Claude start a deploy or release skill by itself. Add `disable-model-invocation: true`.', gu: 'Deploy કે release skill Claude ને જાતે ચલાવવા દેવી. `disable-model-invocation: true` ઉમેરો.' },
        { en: 'Writing the command name in the middle of a sentence. Put it at the start of the message.', gu: 'Command નું નામ વાક્યની વચ્ચે લખવું. તેને message ની શરૂઆતમાં મૂકો.' },
        { en: 'Using a skill from the internet without reading it. It can run commands.', gu: 'Internet પરથી લીધેલી skill વાંચ્યા વગર વાપરવી. તે commands ચલાવી શકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Built-in commands in a session', gu: 'ઉદાહરણ 1: Session માં built-in commands' } },
    {
      type: 'p',
      text: {
        en: 'Send one command per message.',
        gu: 'એક message માં એક command મોકલો.',
      },
    },
    {
      type: 'code',
      code: `/help
/diff
/compact keep the decisions about the database design
/clear`,
    },
    {
      type: 'p',
      text: {
        en: 'Text after a command is given to it. Here `/compact` is told what must stay in the summary.',
        gu: 'Command પછીનું લખાણ તેને મળે છે. અહીં `/compact` ને કહ્યું છે કે સારાંશમાં શું રાખવું.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Your first skill', gu: 'ઉદાહરણ 2: તમારી પહેલી skill' } },
    {
      type: 'p',
      text: {
        en: 'Save this as `.claude/skills/explain-simple/SKILL.md`, then type `/explain-simple` followed by a file name.',
        gu: 'આને `.claude/skills/explain-simple/SKILL.md` તરીકે save કરો, પછી `/explain-simple` અને file નું નામ લખો.',
      },
    },
    {
      type: 'code',
      code: `---
name: explain-simple
description: Explains code to a beginner. Use when the user asks for a simple explanation.
---

Explain the code the user points to.
1. Start with one sentence: what is it for?
2. Compare it with something from daily life.
3. Walk through it step by step in simple words.
Do not change any file.`,
    },
    { type: 'h', text: { en: 'Example 3: A skill with an argument', gu: 'ઉદાહરણ 3: Argument વાળી skill' } },
    {
      type: 'p',
      text: {
        en: '`$ARGUMENTS` is replaced by whatever you type after the skill name. Save this as `.claude/skills/new-endpoint/SKILL.md`.',
        gu: 'Skill ના નામ પછી તમે જે લખો તે `$ARGUMENTS` ની જગ્યાએ આવે છે. આને `.claude/skills/new-endpoint/SKILL.md` તરીકે save કરો.',
      },
    },
    {
      type: 'code',
      code: `---
name: new-endpoint
description: Adds a new Web API endpoint the way this project does it.
argument-hint: "[what the endpoint should do]"
---

Add an endpoint for: $ARGUMENTS

Follow these steps:
1. Find a similar controller and copy its style.
2. Put the logic in a service, not in the controller.
3. Register new services in Program.cs.
4. Add a test, then run dotnet test.`,
    },
    {
      type: 'p',
      text: {
        en: 'Typing `/new-endpoint list students of one class` sends the instructions with your sentence filled in.',
        gu: '`/new-endpoint list students of one class` લખો તો તમારું વાક્ય ભરીને સૂચનાઓ મોકલાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Put live command output in a skill', gu: 'ઉદાહરણ 4: Skill માં command નું તાજું output' } },
    {
      type: 'p',
      text: {
        en: 'A line with an exclamation mark and a command in backticks runs **before** Claude reads the skill. The output takes the place of the line.',
        gu: 'ઉદ્ગાર ચિહ્ન અને backticks માં command વાળી line, Claude skill વાંચે તે **પહેલાં** ચાલે છે. તેની જગ્યાએ output આવે છે.',
      },
    },
    {
      type: 'code',
      code: `---
name: review-changes
description: Reviews uncommitted changes for bugs. Use before committing.
allowed-tools: Bash(git diff *)
---

## Current changes

!\`git diff HEAD\`

## Instructions

Summarize the changes in three bullet points.
Then list real bugs and security risks only. Skip style comments.`,
    },
    {
      type: 'p',
      text: {
        en: '`allowed-tools` lets this command run without a question while the skill is in use. Give only the narrow permission you need.',
        gu: '`allowed-tools` skill ચાલતી હોય ત્યારે આ command પૂછ્યા વગર ચાલવા દે છે. જેટલી જરૂર હોય તેટલી જ સાંકડી permission આપો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A skill only you can start', gu: 'ઉદાહરણ 5: ફક્ત તમે ચલાવી શકો તે skill' } },
    {
      type: 'p',
      text: {
        en: 'Work that changes things outside your code, such as a database, should start only when you ask. Save this as `.claude/skills/add-migration/SKILL.md`.',
        gu: 'Database જેવી code બહારની વસ્તુ બદલતું કામ તમે કહો ત્યારે જ શરૂ થવું જોઈએ. આને `.claude/skills/add-migration/SKILL.md` તરીકે save કરો.',
      },
    },
    {
      type: 'code',
      code: `---
name: add-migration
description: Creates an EF Core migration and updates the local database.
disable-model-invocation: true
argument-hint: "[MigrationName]"
---

1. Stop and ask if the connection string does not point to a local database.
2. Run: dotnet ef migrations add $ARGUMENTS
3. Show me the generated Up and Down methods and wait for my yes.
4. Run: dotnet ef database update
Never run this against a production database.`,
    },
    {
      type: 'p',
      text: {
        en: 'The written warnings guide Claude, but they are not a lock. Keep production passwords away from your development machine.',
        gu: 'લખેલી ચેતવણીઓ Claude ને માર્ગ બતાવે છે, પણ તાળું નથી. Production ના passwords તમારા development computer થી દૂર રાખો.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Facts that are always true go in CLAUDE.md. Step-by-step procedures go in a skill.',
        gu: 'હંમેશા સાચી રહેતી હકીકતો CLAUDE.md માં. પગલાંવાર પ્રક્રિયાઓ skill માં.',
      },
    },
  ],
  questions: [],
};

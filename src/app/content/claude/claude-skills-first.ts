import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-skills-first',
  title: { en: 'Create your first skill', gu: 'તમારી પહેલી skill બનાવો' },
  summary: {
    en: 'Make a folder, write SKILL.md, run it, and check that it triggers.',
    gu: 'Folder બનાવો, SKILL.md લખો, ચલાવો, અને તે trigger થાય છે કે નહીં તપાસો.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What we will build', gu: 'આપણે શું બનાવીશું' } },
    {
      type: 'p',
      text: {
        en: 'We will build a skill called `standup-note`. Many teams have a short daily meeting where each person says what they did. This skill writes that note from your git commits. You need Claude Code installed and a project that uses git.',
        gu: 'આપણે `standup-note` નામની skill બનાવીશું. ઘણી teams રોજ ટૂંકી meeting કરે છે જેમાં દરેક જણ પોતે શું કર્યું તે કહે છે. આ skill તમારા git commits પરથી તે note લખે છે. Claude Code install હોવું અને git વાળો project જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Why start small', gu: 'નાનાથી શરૂ કેમ કરવું' } },
    {
      type: 'p',
      text: {
        en: 'A tiny skill that works teaches you the whole cycle: **create, run, check, improve**. After that, a big skill is the same cycle with more text.',
        gu: 'ચાલતી નાની skill આખું ચક્ર શીખવે છે: **બનાવો, ચલાવો, તપાસો, સુધારો**. પછી મોટી skill એટલે એ જ ચક્ર, ફક્ત લખાણ વધારે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like writing a note for a house helper. The **label** on the note says when to read it ("when guests come"), and the **body** says what to do. If the label is unclear, the note stays in the drawer.',
        gu: 'તે ઘરના મદદનીશ માટે ચિઠ્ઠી લખવા જેવું છે. ચિઠ્ઠી પરનું **label** કહે છે કે ક્યારે વાંચવી ("મહેમાન આવે ત્યારે"), અને **અંદરનું લખાણ** કહે છે કે શું કરવું. Label અસ્પષ્ટ હોય તો ચિઠ્ઠી ખાનામાં જ પડી રહે.',
      },
    },
    { type: 'h', text: { en: 'Where the folder goes', gu: 'Folder ક્યાં મૂકવું' } },
    {
      type: 'table',
      head: [
        { en: 'Place', gu: 'જગ્યા' },
        { en: 'Path', gu: 'Path' },
        { en: 'Who gets it', gu: 'કોને મળે' },
      ],
      rows: [
        [{ en: 'Personal', gu: 'Personal' }, { en: '`~/.claude/skills/<name>/SKILL.md`', gu: '`~/.claude/skills/<name>/SKILL.md`' }, { en: 'You, in all your projects.', gu: 'તમને, બધા projects માં.' }],
        [{ en: 'Project', gu: 'Project' }, { en: '`.claude/skills/<name>/SKILL.md`', gu: '`.claude/skills/<name>/SKILL.md`' }, { en: 'Anyone who works in that repository.', gu: 'તે repository માં કામ કરનાર બધાને.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: '`~` means your home folder. On Windows that is usually `C:/Users/<your name>`. The file name must be exactly `SKILL.md`.',
        gu: '`~` એટલે તમારું home folder. Windows પર સામાન્ય રીતે `C:/Users/<your name>`. File નું નામ બરાબર `SKILL.md` જ હોવું જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'The two parts of SKILL.md', gu: 'SKILL.md ના બે ભાગ' } },
    {
      type: 'list',
      items: [
        { en: '**Frontmatter**: settings written in YAML between two `---` lines. It must be at the very top of the file.', gu: '**Frontmatter**: બે `---` lines વચ્ચે YAML માં લખેલાં settings. તે file ની એકદમ ઉપર હોવું જોઈએ.' },
        { en: '`name` is the command name. In Claude Code, if you leave it out, the folder name is used.', gu: '`name` એ command નું નામ છે. Claude Code માં તે ન લખો તો folder નું નામ વપરાય છે.' },
        { en: '`description` says what the skill does and when to use it.', gu: '`description` કહે છે કે skill શું કરે છે અને ક્યારે વાપરવી.' },
        { en: '**Body**: normal Markdown with your instructions.', gu: '**Body**: તમારી સૂચનાઓ વાળું સામાન્ય Markdown.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Creating `.claude/skills/standup-note.md`. A skill needs its **own folder** with `SKILL.md` inside.', gu: '`.claude/skills/standup-note.md` બનાવવી. Skill ને `SKILL.md` વાળું **પોતાનું folder** જોઈએ.' },
        { en: 'Putting a blank line or a heading above the first `---`.', gu: 'પહેલા `---` ની ઉપર ખાલી line કે heading મૂકવું.' },
        { en: 'Broken YAML. The skill may still run by name, but Claude cannot read your description, so it will not trigger by itself.', gu: 'ખોટું YAML. Skill નામથી કદાચ ચાલે, પણ Claude description વાંચી શકતો નથી, એટલે જાતે trigger થતી નથી.' },
        { en: 'Testing only with `/standup-note`. That does not prove Claude would pick it by itself.', gu: 'ફક્ત `/standup-note` થી test કરવું. તેનાથી સાબિત થતું નથી કે Claude જાતે તેને પસંદ કરશે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Create the folder and file', gu: 'ઉદાહરણ 1: Folder અને file બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'We make a personal skill, so it works in every project. Use the lines for your terminal.',
        gu: 'આપણે personal skill બનાવીએ છીએ, એટલે દરેક project માં ચાલે. તમારા terminal પ્રમાણેની lines વાપરો.',
      },
    },
    {
      type: 'code',
      code: `# macOS, Linux or Git Bash
mkdir -p ~/.claude/skills/standup-note
touch ~/.claude/skills/standup-note/SKILL.md

# Windows PowerShell
New-Item -ItemType Directory -Force "$HOME/.claude/skills/standup-note"
New-Item -ItemType File "$HOME/.claude/skills/standup-note/SKILL.md"`,
    },
    { type: 'h', text: { en: 'Example 2: The smallest useful SKILL.md', gu: 'ઉદાહરણ 2: સૌથી નાની કામની SKILL.md' } },
    {
      type: 'p',
      text: {
        en: 'Open the file in your editor, paste this and save.',
        gu: 'Editor માં file ખોલો, આ paste કરો અને save કરો.',
      },
    },
    {
      type: 'code',
      code: `---
name: standup-note
description: Writes a short daily standup note from recent git commits. Use when the user asks for a standup note or asks what they did yesterday.
---

Write a standup note from the user's recent git commits.

Use exactly these three headings:
- Done
- Next
- Blocked

Keep each point to one line, in plain words.
If you do not know something for Next or Blocked, ask. Do not invent it.`,
    },
    { type: 'h', text: { en: 'Example 3: Call the skill two ways', gu: 'ઉદાહરણ 3: Skill ને બે રીતે બોલાવો' } },
    {
      type: 'p',
      text: {
        en: 'Start Claude Code inside a git project. First call the skill by name. Then, in a new session, ask in your own words.',
        gu: 'Git project ની અંદર Claude Code શરૂ કરો. પહેલાં skill ને નામથી બોલાવો. પછી નવા session માં તમારા શબ્દોમાં પૂછો.',
      },
    },
    {
      type: 'code',
      code: `/standup-note

/clear

What did I work on yesterday? I have standup in five minutes.`,
    },
    {
      type: 'list',
      items: [
        { en: 'The first way always runs the skill.', gu: 'પહેલી રીત હંમેશા skill ચલાવે છે.' },
        { en: 'The second way works only if Claude matches your sentence with the description. When it does, you can see the skill being used in the transcript.', gu: 'બીજી રીત ત્યારે જ ચાલે જ્યારે Claude તમારા વાક્યને description સાથે જોડે. આમ થાય ત્યારે transcript માં skill વપરાતી દેખાય છે.' },
        { en: 'A new skill is normally noticed without a restart. If it is missing, run `/reload-skills`.', gu: 'નવી skill સામાન્ય રીતે restart વગર દેખાય છે. ન દેખાય તો `/reload-skills` ચલાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Check that it triggers', gu: 'ઉદાહરણ 4: તે trigger થાય છે કે નહીં તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'Try sentences that **should** use the skill and sentences that **should not**. Use a fresh session for each (`/clear`), so an earlier answer does not help.',
        gu: 'Skill **વાપરવી જોઈએ** તેવાં અને **ન વાપરવી જોઈએ** તેવાં વાક્યો અજમાવો. દરેક માટે નવું session (`/clear`) રાખો, જેથી આગળનો જવાબ મદદ ન કરે.',
      },
    },
    {
      type: 'code',
      code: `Should use the skill:
  Give me my standup note.
  What did I finish since yesterday?
  Summarise my recent work for the team meeting.

Should NOT use the skill:
  Explain how git rebase works.
  Write a unit test for StudentService.`,
    },
    {
      type: 'p',
      text: {
        en: 'If it does not trigger, ask `What skills are available?` to see if it is listed. For YAML problems, start with `claude --debug`, or in your terminal run `claude plugin validate ~/.claude/skills` (needs a recent Claude Code version).',
        gu: 'Trigger ન થાય તો `What skills are available?` પૂછીને જુઓ કે તે યાદીમાં છે કે નહીં. YAML ની તકલીફ માટે `claude --debug` થી શરૂ કરો, અથવા terminal માં `claude plugin validate ~/.claude/skills` ચલાવો (નવું Claude Code version જોઈએ).',
      },
    },
    { type: 'h', text: { en: 'Example 5: A better version with real data', gu: 'ઉદાહરણ 5: સાચા data વાળું વધુ સારું version' } },
    {
      type: 'p',
      text: {
        en: 'The line starting with `!` runs the command **before** Claude reads the skill, and the output replaces the line. Claude now starts with real commits instead of having to ask for them.',
        gu: '`!` થી શરૂ થતી line નું command, Claude skill વાંચે તે **પહેલાં** ચાલે છે, અને line ની જગ્યાએ output આવે છે. હવે Claude પાસે શરૂઆતથી જ સાચા commits હોય છે.',
      },
    },
    {
      type: 'code',
      code: `---
name: standup-note
description: Writes a short daily standup note from recent git commits. Use when the user asks for a standup note, a daily update, or what they did yesterday.
allowed-tools: Bash(git log *)
---

## Recent commits

!\`git log --since="3 days ago" --date=short --pretty=format:"%ad %an: %s"\`

## Instructions

Write a standup note from the commits above.

- Headings: Done, Next, Blocked.
- One line per point, in plain words a manager understands.
- Join small commits about the same thing into one line.
- If there are no commits, say so. Do not invent work.`,
    },
    {
      type: 'list',
      items: [
        { en: 'We look back 3 days so that Monday still includes Friday.', gu: 'આપણે 3 દિવસ પાછળ જોઈએ છીએ, જેથી સોમવારે શુક્રવાર પણ આવે.' },
        { en: '`allowed-tools` lets `git log` run without asking you while the skill is active.', gu: '`allowed-tools` skill ચાલતી હોય ત્યારે `git log` ને પૂછ્યા વગર ચાલવા દે છે.' },
        { en: 'If the command fails, for example outside a git project, the skill does not run.', gu: 'Command fail થાય, જેમ કે git project ની બહાર, તો skill ચાલતી નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'You can also ask Claude: "create a skill from what we just did". Then read the file yourself and remove anything you do not need.',
        gu: 'તમે Claude ને આમ પણ કહી શકો: "create a skill from what we just did". પછી file જાતે વાંચો અને બિનજરૂરી ભાગ કાઢો.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-code-hooks-agents',
  title: { en: 'Hooks and subagents', gu: 'Hooks અને subagents' },
  summary: {
    en: 'Run your own checks automatically with hooks, and hand side tasks to subagents.',
    gu: 'Hooks થી તમારા checks આપમેળે ચલાવો, અને બાજુનાં કામ subagents ને સોંપો.',
  },
  difficulty: 'Hard',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **hook** is a command that Claude Code runs by itself at a fixed moment, for example before a file is edited or when Claude finishes. A **subagent** is a helper with its own instructions, tools and separate memory space. It does one job and reports back.',
        gu: '**Hook** એ command છે જેને Claude Code નક્કી કરેલા સમયે જાતે ચલાવે છે, જેમ કે file edit થતાં પહેલાં અથવા Claude કામ પૂરું કરે ત્યારે. **Subagent** એ પોતાની સૂચનાઓ, tools અને અલગ memory વાળો સહાયક છે. તે એક કામ કરીને અહેવાલ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'An instruction in CLAUDE.md is followed most of the time, but Claude decides. A hook runs **every time**, because Claude Code runs it, not the model. Subagents solve another problem: a big search can fill your conversation with text you never need again.',
        gu: 'CLAUDE.md ની સૂચના મોટા ભાગે પળાય છે, પણ નિર્ણય Claude નો હોય છે. Hook **દરેક વખતે** ચાલે છે, કારણ કે તેને model નહીં પણ Claude Code ચલાવે છે. Subagents બીજી સમસ્યા ઉકેલે છે: મોટી શોધ તમારી વાતચીતને ફરી કામ ન આવે તેવા લખાણથી ભરી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A hook is the metal detector at a mall door: it checks everyone, whether the guard remembers or not. A subagent is a colleague you send to the record room. He reads fifty files and comes back with the three lines you needed.',
        gu: 'Hook એટલે mall ના દરવાજાનું metal detector: guard ને યાદ હોય કે નહીં, દરેકની તપાસ થાય. Subagent એટલે record room માં મોકલેલો સાથી. તે પચાસ files વાંચીને તમને જોઈતી ત્રણ lines લઈ આવે.',
      },
    },
    { type: 'h', text: { en: 'Common hook events', gu: 'સામાન્ય hook events' } },
    {
      type: 'table',
      head: [
        { en: 'Event', gu: 'Event' },
        { en: 'When it runs', gu: 'ક્યારે ચાલે' },
      ],
      rows: [
        [{ en: '`SessionStart`', gu: '`SessionStart`' }, { en: 'A session begins or resumes.', gu: 'Session શરૂ કે ફરી ચાલુ થાય ત્યારે.' }],
        [{ en: '`PreToolUse`', gu: '`PreToolUse`' }, { en: 'Before a tool runs. It can block the action.', gu: 'Tool ચાલતાં પહેલાં. તે કામ રોકી શકે.' }],
        [{ en: '`PostToolUse`', gu: '`PostToolUse`' }, { en: 'After a tool succeeds.', gu: 'Tool સફળ થયા પછી.' }],
        [{ en: '`Notification`', gu: '`Notification`' }, { en: 'Claude Code sends a notification.', gu: 'Claude Code notification મોકલે ત્યારે.' }],
        [{ en: '`Stop`', gu: '`Stop`' }, { en: 'Claude finishes responding.', gu: 'Claude જવાબ પૂરો કરે ત્યારે.' }],
      ],
    },
    { type: 'h', text: { en: 'How a hook works', gu: 'Hook કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'You add a `hooks` block to a settings file. A `matcher` such as `Edit|Write` picks the tools.', gu: 'Settings file માં `hooks` block ઉમેરો. `Edit|Write` જેવો `matcher` tools પસંદ કરે છે.' },
        { en: 'Claude Code sends details as JSON to the command on standard input.', gu: 'Claude Code વિગત JSON રૂપે command ને standard input પર મોકલે છે.' },
        { en: 'Exit code `0` means no objection. Exit code `2` blocks, and the error text is given to Claude. Some events cannot be blocked.', gu: 'Exit code `0` એટલે વાંધો નથી. Exit code `2` રોકે છે અને error નું લખાણ Claude ને મળે છે. કેટલાક events રોકી શકાતા નથી.' },
        { en: 'Other exit codes usually let the action continue. For a strict guard add `"onFailure": "block"`.', gu: 'બીજા exit codes માં કામ મોટે ભાગે આગળ ચાલે છે. કડક પહેરા માટે `"onFailure": "block"` ઉમેરો.' },
        { en: 'Type `/hooks` to see the active hooks.', gu: 'ચાલુ hooks જોવા `/hooks` લખો.' },
      ],
    },
    { type: 'h', text: { en: 'How a subagent works', gu: 'Subagent કેવી રીતે ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: 'Claude Code has built-in subagents, such as **Explore** for searching code and **Plan** for planning. You can also write your own as a Markdown file in `.claude/agents/` (project) or `~/.claude/agents/` (all projects). `name` and `description` are required. Claude delegates based on the description.',
        gu: 'Claude Code માં built-in subagents છે, જેમ કે code શોધવા **Explore** અને planning માટે **Plan**. તમે `.claude/agents/` (project) અથવા `~/.claude/agents/` (બધા projects) માં Markdown file લખીને પોતાનો પણ બનાવી શકો. `name` અને `description` ફરજિયાત છે. Claude description જોઈને કામ સોંપે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using exit code `1` to block. Use `2`.', gu: 'રોકવા માટે exit code `1` વાપરવો. `2` વાપરો.' },
        { en: 'Forgetting that a hook on `Edit|Write` does not see files changed by shell commands.', gu: '`Edit|Write` વાળો hook shell command થી બદલાયેલી files જોતો નથી તે ભૂલવું.' },
        { en: 'Running hooks from a project you do not trust. Hooks are real commands on your computer.', gu: 'ભરોસો ન હોય તેવા project ના hooks ચલાવવા. Hooks તમારા computer પર ચાલતી સાચી commands છે.' },
        { en: 'Giving a reviewer subagent permission to edit when it only needs to read.', gu: 'ફક્ત વાંચવાની જરૂર હોય તેવા reviewer subagent ને edit ની permission આપવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A notification on Windows', gu: 'ઉદાહરણ 1: Windows પર notification' } },
    {
      type: 'p',
      text: {
        en: 'This hook from the docs shows a message box when Claude is waiting for you. Add it to `~/.claude/settings.json`.',
        gu: 'Docs નો આ hook, Claude તમારી રાહ જુએ ત્યારે message box બતાવે છે. તેને `~/.claude/settings.json` માં ઉમેરો.',
      },
    },
    {
      type: 'code',
      code: `{
  "hooks": {
    "Notification": [
      {
        "matcher": "",
        "hooks": [
          {
            "type": "command",
            "command": "powershell.exe -Command \\"[System.Reflection.Assembly]::LoadWithPartialName('System.Windows.Forms'); [System.Windows.Forms.MessageBox]::Show('Claude Code needs your attention', 'Claude Code')\\""
          }
        ]
      }
    ]
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The empty `matcher` means every notification type. The box may open behind your terminal window.',
        gu: 'ખાલી `matcher` એટલે દરેક પ્રકારની notification. Box તમારી terminal window ની પાછળ ખૂલી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Do not finish with a broken build', gu: 'ઉદાહરણ 2: Build તૂટેલું હોય તો કામ પૂરું ન થાય' } },
    {
      type: 'p',
      text: {
        en: 'A `Stop` hook in `.claude/settings.json`. If `dotnet build` fails, the errors go to Claude and it continues working. This command uses Bash syntax, so on Windows it needs Git for Windows.',
        gu: '`.claude/settings.json` માં `Stop` hook. `dotnet build` fail થાય તો errors Claude ને મળે છે અને તે કામ ચાલુ રાખે છે. આ command Bash ની રીતે લખેલી છે, એટલે Windows પર Git for Windows જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `{
  "hooks": {
    "Stop": [
      {
        "hooks": [
          { "type": "command", "command": "dotnet build 1>&2 || exit 2" }
        ]
      }
    ]
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: '`1>&2` sends the compiler output to the error stream, which is what Claude receives. Claude Code has a limit so a Stop hook cannot loop forever.',
        gu: '`1>&2` compiler નું output error stream માં મોકલે છે, અને Claude ને તે જ મળે છે. Stop hook હંમેશા ફર્યા ન કરે તે માટે Claude Code માં મર્યાદા છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Protect a file', gu: 'ઉદાહરણ 3: File સુરક્ષિત રાખો' } },
    {
      type: 'p',
      text: {
        en: 'First save this PowerShell script as `.claude/hooks/protect-files.ps1`. It reads the JSON, checks the file path and blocks the production settings file.',
        gu: 'પહેલાં આ PowerShell script ને `.claude/hooks/protect-files.ps1` તરીકે save કરો. તે JSON વાંચે છે, file path તપાસે છે અને production settings file રોકે છે.',
      },
    },
    {
      type: 'code',
      code: `# .claude/hooks/protect-files.ps1
$data = [Console]::In.ReadToEnd() | ConvertFrom-Json
$path = $data.tool_input.file_path

if ($path -like '*appsettings.Production.json') {
    [Console]::Error.WriteLine("Blocked: $path is protected. Ask the user to edit it.")
    exit 2
}

exit 0

# Then register it in .claude/settings.json:
# {
#   "hooks": {
#     "PreToolUse": [
#       {
#         "matcher": "Edit|Write",
#         "hooks": [
#           {
#             "type": "command",
#             "command": "powershell.exe",
#             "args": ["-NoProfile", "-ExecutionPolicy", "Bypass", "-File",
#                      "\${CLAUDE_PROJECT_DIR}/.claude/hooks/protect-files.ps1"],
#             "onFailure": "block"
#           }
#         ]
#       }
#     ]
#   }
# }`,
    },
    {
      type: 'list',
      items: [
        { en: 'The lines after "Then register it" are comments in the script. Copy that JSON, without the `#` marks, into the settings file.', gu: '"Then register it" પછીની lines script માં comments છે. તે JSON, `#` કાઢીને, settings file માં copy કરો.' },
        { en: '`onFailure` needs a recent Claude Code version.', gu: '`onFailure` માટે નવું Claude Code version જોઈએ.' },
        { en: 'Shell commands could still change the file, so also add a deny rule for it.', gu: 'Shell commands હજી file બદલી શકે, એટલે તેના માટે deny rule પણ ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: A read-only reviewer subagent', gu: 'ઉદાહરણ 4: ફક્ત વાંચતો reviewer subagent' } },
    {
      type: 'p',
      text: {
        en: 'Save this as `.claude/agents/dotnet-reviewer.md`. The `tools` list gives it no way to edit files.',
        gu: 'આને `.claude/agents/dotnet-reviewer.md` તરીકે save કરો. `tools` ની યાદી તેને files edit કરવા દેતી નથી.',
      },
    },
    {
      type: 'code',
      code: `---
name: dotnet-reviewer
description: Reviews C# changes for bugs and security problems. Use after code changes.
tools: Read, Grep, Glob
model: sonnet
---

You are a senior .NET reviewer.
Look for: missing await, N+1 database queries, SQL injection,
missing authorization and secrets written in code.
Report each finding with file, line and a short reason.
Do not report style preferences. If you find nothing, say so.`,
    },
    {
      type: 'p',
      text: {
        en: '`model` is optional. It accepts short names such as `sonnet`, `opus`, `haiku` or `inherit`. Available models change, so check the docs.',
        gu: '`model` વૈકલ્પિક છે. તેમાં `sonnet`, `opus`, `haiku` કે `inherit` જેવાં ટૂંકાં નામ ચાલે. ઉપલબ્ધ models બદલાતા રહે છે, એટલે docs જોઈ લો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Use subagents in your work', gu: 'ઉદાહરણ 5: કામમાં subagents વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'Just ask in plain words. Send these as separate messages.',
        gu: 'સાદા શબ્દોમાં કહો. આ અલગ અલગ messages તરીકે મોકલો.',
      },
    },
    {
      type: 'code',
      code: `use a subagent to find every place where we send email, and list file names only

use the dotnet-reviewer agent to review my uncommitted changes

run two subagents in parallel: one checks the Controllers folder
and one checks the Services folder for missing CancellationToken`,
    },
    {
      type: 'p',
      text: {
        en: 'Replies are different every run. A subagent returns a summary, so verify important claims in the real files. Several agents also use more tokens.',
        gu: 'જવાબ દરેક વખતે જુદા હોય છે. Subagent સારાંશ આપે છે, એટલે અગત્યના દાવા સાચી files માં ચકાસો. ઘણા agents વધુ tokens પણ વાપરે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Use a hook for a rule with no exceptions. Use CLAUDE.md for a preference.',
        gu: 'અપવાદ વગરના નિયમ માટે hook વાપરો. પસંદગી માટે CLAUDE.md વાપરો.',
      },
    },
  ],
  questions: [],
};

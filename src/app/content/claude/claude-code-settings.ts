import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-code-settings',
  title: { en: 'Settings, permission rules and team safety', gu: 'Settings, permission rules અને team ની સલામતી' },
  summary: {
    en: 'Control what Claude Code may run and read, for yourself and for a whole team.',
    gu: 'Claude Code શું ચલાવી અને વાંચી શકે તે નક્કી કરો, તમારા માટે અને આખી team માટે.',
  },
  difficulty: 'Hard',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Settings** are JSON files that change how Claude Code behaves. The most important part is **permissions**: rules that say what is allowed, what needs a question and what is forbidden.',
        gu: '**Settings** એ JSON files છે જે Claude Code નું વર્તન બદલે છે. સૌથી અગત્યનો ભાગ **permissions** છે: શું કરવાની છૂટ છે, શું પૂછવું પડે અને શું બંધ છે તેના નિયમો.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Too many questions make people press "Yes" without reading. Too much freedom risks a wrong command or a leaked secret. Rules let the safe things run quietly and stop the dangerous ones.',
        gu: 'બહુ સવાલો આવે તો લોકો વાંચ્યા વગર "Yes" દબાવે છે. બહુ છૂટ હોય તો ખોટી command કે secret બહાર જવાનું જોખમ રહે છે. Rules સલામત કામ ચૂપચાપ ચાલવા દે છે અને જોખમી કામ રોકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In an office, anyone may use the water cooler (allow), spending money needs the manager\'s signature (ask), and nobody opens the locker room without the key holder (deny).',
        gu: 'Office માં પાણી કોઈ પણ પી શકે (allow), પૈસા ખર્ચવા manager ની સહી જોઈએ (ask), અને locker room કોઈ ખોલી ન શકે (deny).',
      },
    },
    { type: 'h', text: { en: 'The settings files', gu: 'Settings files' } },
    {
      type: 'table',
      head: [
        { en: 'File (highest priority first)', gu: 'File (સૌથી વધુ priority પહેલાં)' },
        { en: 'Who it affects', gu: 'કોને લાગુ પડે' },
      ],
      rows: [
        [{ en: 'Managed settings', gu: 'Managed settings' }, { en: 'Everyone in the organization.', gu: 'Organization ના બધા.' }],
        [{ en: '`.claude/settings.local.json`', gu: '`.claude/settings.local.json`' }, { en: 'Only you, in this project. Not committed.', gu: 'ફક્ત તમે, આ project માં. Commit ન કરો.' }],
        [{ en: '`.claude/settings.json`', gu: '`.claude/settings.json`' }, { en: 'The team. Committed to Git.', gu: 'Team. Git માં commit થાય.' }],
        [{ en: '`~/.claude/settings.json`', gu: '`~/.claude/settings.json`' }, { en: 'Only you, in all projects.', gu: 'ફક્ત તમે, બધા projects માં.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'For a single value, the higher file wins. A command line option such as `--settings` sits just below managed settings. Lists such as `permissions.allow` are **combined** from all files. On Windows, `~` is your user folder.',
        gu: 'એક value વાળી setting માં ઉપરની file જીતે છે. `--settings` જેવો command line option managed settings ની તરત નીચે આવે છે. `permissions.allow` જેવી lists બધી files માંથી **ભેગી** થાય છે. Windows પર `~` એટલે તમારું user folder.',
      },
    },
    { type: 'h', text: { en: 'How rules work', gu: 'Rules કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A rule is `Tool` or `Tool(pattern)`, for example `Bash(dotnet test *)` or `Read(./.env)`.', gu: 'Rule `Tool` અથવા `Tool(pattern)` રૂપે હોય છે, જેમ કે `Bash(dotnet test *)` કે `Read(./.env)`.' },
        { en: 'The order is **deny, then ask, then allow**. An allow rule cannot make an exception to a deny rule.', gu: 'ક્રમ છે **deny, પછી ask, પછી allow**. Allow rule, deny rule માં અપવાદ બનાવી શકતો નથી.' },
        { en: '`*` matches any text. `Bash(git log *)` is narrow, `Bash(git *)` allows every git command.', gu: '`*` કોઈ પણ લખાણ સાથે મેળ ખાય છે. `Bash(git log *)` સાંકડો છે, `Bash(git *)` દરેક git command ની છૂટ આપે છે.' },
        { en: 'File rules use `Read(path)` and `Edit(path)`.', gu: 'Files માટે `Read(path)` અને `Edit(path)` rules વપરાય છે.' },
        { en: 'PowerShell commands have their own rules, such as `PowerShell(Remove-Item *)`.', gu: 'PowerShell commands ના પોતાના rules હોય છે, જેમ કે `PowerShell(Remove-Item *)`.' },
      ],
    },
    { type: 'h', text: { en: 'Permission modes', gu: 'Permission modes' } },
    {
      type: 'table',
      head: [
        { en: 'Mode', gu: 'Mode' },
        { en: 'Use it when', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: '`default` (Manual)', gu: '`default` (Manual)' }, { en: 'Learning, or sensitive code.', gu: 'શીખતી વખતે, અથવા સંવેદનશીલ code.' }],
        [{ en: '`acceptEdits`', gu: '`acceptEdits`' }, { en: 'You will review the edits afterwards with Git.', gu: 'Edits પછીથી Git માં તપાસવાના હોય.' }],
        [{ en: '`plan`', gu: '`plan`' }, { en: 'You want a plan before any edit.', gu: 'Edit પહેલાં plan જોઈએ.' }],
        [{ en: '`auto`', gu: '`auto`' }, { en: 'Longer tasks. A safety model checks actions, but it is not a guarantee.', gu: 'લાંબાં કામ. Safety model તપાસે છે, પણ ખાતરી નથી.' }],
        [{ en: '`dontAsk`', gu: '`dontAsk`' }, { en: 'Scripts: anything not already approved is refused.', gu: 'Scripts: પહેલેથી મંજૂર ન હોય તે બધું નકારાય.' }],
        [{ en: '`bypassPermissions`', gu: '`bypassPermissions`' }, { en: 'Only in a throwaway container or virtual machine.', gu: 'ફક્ત કાઢી નાખી શકાય તેવા container કે virtual machine માં.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Allowing `Bash` or `Bash(git *)` just to stop the questions.', gu: 'સવાલો બંધ કરવા `Bash` કે `Bash(git *)` ને allow કરવું.' },
        { en: 'Thinking a deny rule is a perfect wall. A script or another form of the same command can get around it. Use the sandbox (`/sandbox`, on macOS, Linux and WSL2) and least privilege for real protection.', gu: 'Deny rule ને પાકી દીવાલ માનવી. Script કે એ જ command નું બીજું રૂપ તેને પાર કરી શકે. સાચા રક્ષણ માટે sandbox (`/sandbox`, macOS, Linux અને WSL2 પર) અને ઓછામાં ઓછું access વાપરો.' },
        { en: 'Writing comments or a trailing comma in a settings file. It must be strict JSON.', gu: 'Settings file માં comment કે છેલ્લો વધારાનો comma લખવો. તે ચોખ્ખું JSON હોવું જોઈએ.' },
        { en: 'Using `bypassPermissions` on your own laptop.', gu: 'તમારા પોતાના laptop પર `bypassPermissions` વાપરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Personal settings', gu: 'ઉદાહરણ 1: Personal settings' } },
    {
      type: 'p',
      text: {
        en: 'Put this in `~/.claude/settings.json` to start every session in Manual mode and never read `.env` files.',
        gu: 'દરેક session Manual mode માં શરૂ કરવા અને `.env` files ક્યારેય ન વાંચવા આને `~/.claude/settings.json` માં મૂકો.',
      },
    },
    {
      type: 'code',
      code: `{
  "$schema": "https://json.schemastore.org/claude-code-settings.json",
  "permissions": {
    "defaultMode": "default",
    "deny": [
      "Read(./.env)",
      "Read(./.env.*)"
    ]
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: '`$schema` gives autocomplete in editors like VS Code. `/status` inside a session shows which settings files were loaded.',
        gu: '`$schema` થી VS Code જેવા editors માં autocomplete મળે છે. Session માં `/status` બતાવે છે કે કઈ settings files load થઈ.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Shared rules for a .NET team', gu: 'ઉદાહરણ 2: .NET team માટે shared rules' } },
    {
      type: 'p',
      text: {
        en: 'Commit this as `.claude/settings.json`. Build and test run quietly, pushing asks, and secret files are blocked.',
        gu: 'આને `.claude/settings.json` તરીકે commit કરો. Build અને test ચૂપચાપ ચાલે, push પૂછે, અને secret files બંધ રહે.',
      },
    },
    {
      type: 'code',
      code: `{
  "permissions": {
    "allow": [
      "Bash(dotnet build *)",
      "Bash(dotnet test *)"
    ],
    "ask": [
      "Bash(git push *)",
      "Bash(dotnet ef database update *)"
    ],
    "deny": [
      "Read(**/appsettings.Production.json)",
      "Read(./secrets/**)"
    ]
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Deny and ask rules work at once for teammates. Allow rules from a project start working only after the person accepts the trust question for that folder.',
        gu: 'Deny અને ask rules team ના સભ્યો માટે તરત લાગુ પડે છે. Project ના allow rules, વ્યક્તિ તે folder ને trust કરે પછી જ ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Your own extras for one project', gu: 'ઉદાહરણ 3: એક project માટે તમારા વધારાના rules' } },
    {
      type: 'p',
      text: {
        en: 'In `.claude/settings.local.json` you add what only you need. Because lists are combined, the team rules still apply.',
        gu: '`.claude/settings.local.json` માં ફક્ત તમને જોઈતું ઉમેરો. Lists ભેગી થતી હોવાથી team ના rules પણ લાગુ રહે છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "permissions": {
    "allow": [
      "Bash(git log *)",
      "Bash(dotnet format *)"
    ]
  }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'If you create this file by hand, add it to `.gitignore` yourself.', gu: 'આ file હાથે બનાવો તો તેને `.gitignore` માં જાતે ઉમેરો.' },
        { en: '"Yes, and don\'t ask again" for a command also writes its rule here.', gu: 'Command માટે "Yes, and don\'t ask again" નો rule પણ અહીં લખાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Choose a mode when you start', gu: 'ઉદાહરણ 4: શરૂ કરતી વખતે mode પસંદ કરો' } },
    {
      type: 'p',
      text: {
        en: 'The flag changes the mode for one session only. Inside a session use `Shift+Tab`, and `/permissions` to see the rules.',
        gu: 'આ flag ફક્ત એક session નો mode બદલે છે. Session ની અંદર `Shift+Tab` વાપરો, અને rules જોવા `/permissions`.',
      },
    },
    {
      type: 'code',
      code: `claude --permission-mode plan          # look and plan first
claude --permission-mode default       # ask before edits and commands
claude --permission-mode acceptEdits   # accept file edits automatically`,
    },
    {
      type: 'p',
      text: {
        en: 'Setting `auto` or `bypassPermissions` as `defaultMode` inside a project file has no effect, so a repository cannot quietly give itself more freedom that way.',
        gu: 'Project file માં `defaultMode` તરીકે `auto` કે `bypassPermissions` લખવાની કોઈ અસર નથી, એટલે repository આ રીતે ચૂપચાપ વધુ છૂટ લઈ શકતી નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Organization rules', gu: 'ઉદાહરણ 5: Organization ના rules' } },
    {
      type: 'p',
      text: {
        en: 'An administrator can deliver **managed settings** that developers cannot override. This one switches off the bypass mode and blocks some risky actions.',
        gu: 'Administrator એવી **managed settings** મોકલી શકે જેને developers બદલી ન શકે. આ bypass mode બંધ કરે છે અને કેટલાંક જોખમી કામ રોકે છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "permissions": {
    "disableBypassPermissionsMode": "disable",
    "deny": [
      "Read(**/.env)",
      "Bash(git push --force *)",
      "PowerShell(git push --force *)"
    ]
  }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The force push rules match only commands written that way, for example not `git push origin main --force`. Protect important branches on your Git server too.', gu: 'Force push ના rules એ જ રીતે લખેલી command પકડે છે, જેમ કે `git push origin main --force` ન પકડાય. Git server પર અગત્યની branches પણ protect કરો.' },
        { en: 'Team habits matter: review diffs, review changes to `.claude/` and `.mcp.json`, and keep production secrets off development machines.', gu: 'Team ની ટેવો અગત્યની છે: diffs તપાસો, `.claude/` અને `.mcp.json` ના ફેરફાર તપાસો, અને production secrets development computers પર ન રાખો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Settings keys and modes change between versions. Check `code.claude.com/docs` before rolling rules out to a team.',
        gu: 'Settings keys અને modes version પ્રમાણે બદલાય છે. Team માં લાગુ કરતાં પહેલાં `code.claude.com/docs` જોઈ લો.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-code-start',
  title: { en: 'Claude Code: Getting started', gu: 'Claude Code: શરૂઆત કરો' },
  summary: {
    en: 'Install Claude Code, sign in, run your first session and understand permissions.',
    gu: 'Claude Code install કરો, sign in કરો, પહેલી session ચલાવો અને permissions સમજો.',
  },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Claude Code** is a coding assistant that works inside your project. You type what you want in plain language. It can read your files, change them, run commands and use Git. It runs in the terminal, and also in a desktop app, on the web, in VS Code and in JetBrains IDEs. This course uses the terminal.',
        gu: '**Claude Code** તમારા project ની અંદર કામ કરતું coding assistant છે. તમે સાદી ભાષામાં લખો કે શું જોઈએ છે. તે તમારી files વાંચી શકે, બદલી શકે, commands ચલાવી શકે અને Git વાપરી શકે. તે terminal માં ચાલે છે, અને desktop app, web, VS Code અને JetBrains IDE માં પણ. આ course માં આપણે terminal વાપરીશું.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'In a normal chat window you copy code in and copy the answer back. Claude Code skips that. It finds the right files itself, makes the change, runs the build and reads the errors.',
        gu: 'સામાન્ય chat window માં તમે code copy કરીને મૂકો છો અને જવાબ પાછો copy કરો છો. Claude Code માં એની જરૂર નથી. તે જાતે સાચી files શોધે છે, ફેરફાર કરે છે, build ચલાવે છે અને errors વાંચે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A chat assistant is like asking a mechanic on the phone: you describe the sound and he guesses. Claude Code is the mechanic standing in your garage. He can open the bonnet and check, but a good one still asks you before replacing an expensive part.',
        gu: 'Chat assistant એટલે mechanic ને phone પર પૂછવું: તમે અવાજ વર્ણવો અને તે અંદાજ લગાવે. Claude Code એટલે તમારા garage માં ઊભેલો mechanic. તે bonnet ખોલીને તપાસી શકે છે, પણ સારો mechanic મોંઘો ભાગ બદલતાં પહેલાં તમને પૂછે છે.',
      },
    },
    { type: 'h', text: { en: 'What you need', gu: 'શું જોઈએ' } },
    {
      type: 'list',
      items: [
        { en: 'A supported system: Windows, macOS or Linux, with internet.', gu: 'Supported system: Windows, macOS અથવા Linux, internet સાથે.' },
        { en: 'A paid Claude plan or a Claude Console (API) account. The free claude.ai plan does not include Claude Code. Cloud providers such as Amazon Bedrock also work.', gu: 'Paid Claude plan અથવા Claude Console (API) account. Free claude.ai plan માં Claude Code મળતું નથી. Amazon Bedrock જેવા cloud providers પણ ચાલે છે.' },
        { en: 'On Windows, **Git for Windows** is recommended. Without it Claude Code uses PowerShell to run commands.', gu: 'Windows પર **Git for Windows** રાખવું સારું. તે ન હોય તો Claude Code commands ચલાવવા PowerShell વાપરે છે.' },
        { en: 'Plans and requirements change. Check the official docs at `code.claude.com/docs`.', gu: 'Plans અને requirements બદલાતા રહે છે. Official docs `code.claude.com/docs` જોઈ લો.' },
      ],
    },
    { type: 'h', text: { en: 'How permissions work', gu: 'Permissions કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'The **permission mode** decides what Claude may do without asking you. Press `Shift+Tab` during a session to change it. New terminal sessions in recent versions start in **auto** mode, so as a beginner you may want to switch to **Manual** and read each request.',
        gu: '**Permission mode** નક્કી કરે છે કે Claude તમને પૂછ્યા વગર શું કરી શકે. Session દરમિયાન mode બદલવા `Shift+Tab` દબાવો. નવાં versions માં terminal session **auto** mode માં શરૂ થાય છે, એટલે શીખતી વખતે **Manual** પર રાખીને દરેક request વાંચવી સારી.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Mode', gu: 'Mode' },
        { en: 'What happens', gu: 'શું થાય છે' },
      ],
      rows: [
        [{ en: 'Manual (`default`)', gu: 'Manual (`default`)' }, { en: 'Reading is free. Edits and most commands ask you first.', gu: 'વાંચવા માટે પૂછતું નથી. Edit અને મોટા ભાગની commands માટે પહેલાં પૂછે છે.' }],
        [{ en: 'Accept edits (`acceptEdits`)', gu: 'Accept edits (`acceptEdits`)' }, { en: 'File edits are accepted automatically. Other commands can still ask.', gu: 'File edits આપમેળે સ્વીકારાય છે. બીજી commands માટે હજી પૂછી શકે.' }],
        [{ en: 'Plan (`plan`)', gu: 'Plan (`plan`)' }, { en: 'Claude studies the code and proposes a plan before editing.', gu: 'Claude code સમજીને edit કરતાં પહેલાં plan આપે છે.' }],
        [{ en: 'Auto (`auto`)', gu: 'Auto (`auto`)' }, { en: 'Works without routine questions. A safety model checks risky actions. It can be wrong.', gu: 'રોજના સવાલો વગર કામ કરે છે. જોખમી કામ એક safety model તપાસે છે. તે ભૂલ પણ કરી શકે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Understanding a project you have never seen.', gu: 'ક્યારેય ન જોયેલો project સમજવો હોય.' },
        { en: 'Fixing a bug when you have the error message.', gu: 'Error message હાથમાં હોય અને bug ઠીક કરવો હોય.' },
        { en: 'Writing tests, refactoring and other repeated work.', gu: 'Tests લખવા, refactoring અને બીજું વારંવારનું કામ.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Starting `claude` in the wrong folder. Go into your project folder first.', gu: 'ખોટા folder માં `claude` ચાલુ કરવું. પહેલાં project folder માં જાઓ.' },
        { en: 'A vague request like "fix it". Say what is broken and what you expect.', gu: '"આ ઠીક કર" જેવી અસ્પષ્ટ વાત. શું બગડ્યું છે અને શું અપેક્ષા છે તે કહો.' },
        { en: 'Pressing "Yes" without reading the command.', gu: 'Command વાંચ્યા વગર "Yes" દબાવવું.' },
        { en: 'Working without Git, so you cannot easily undo changes.', gu: 'Git વગર કામ કરવું, જેથી ફેરફાર સહેલાઈથી પાછા ન લઈ શકાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Install on Windows', gu: 'ઉદાહરણ 1: Windows પર install' } },
    {
      type: 'p',
      text: {
        en: 'Open **PowerShell** (the prompt starts with `PS`) and run the official installer. The WinGet line is another choice.',
        gu: '**PowerShell** ખોલો (prompt `PS` થી શરૂ થાય છે) અને official installer ચલાવો. WinGet વાળી line બીજો વિકલ્પ છે.',
      },
    },
    {
      type: 'code',
      code: `# Windows PowerShell (recommended)
irm https://claude.ai/install.ps1 | iex

# or with WinGet (does not update itself)
winget install Anthropic.ClaudeCode`,
    },
    {
      type: 'p',
      text: {
        en: 'On macOS, Linux or WSL the command is `curl -fsSL https://claude.ai/install.sh | bash`. Run only one install method.',
        gu: 'macOS, Linux અથવા WSL પર command છે `curl -fsSL https://claude.ai/install.sh | bash`. કોઈ એક જ રીત વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Check the installation', gu: 'ઉદાહરણ 2: Installation તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'Open a **new** terminal window, then check the version and run the health check.',
        gu: '**નવી** terminal window ખોલો, પછી version જુઓ અને health check ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `claude --version
claude doctor`,
    },
    {
      type: 'p',
      text: {
        en: '`claude --version` prints a version number. `claude doctor` shows information about the installation and settings problems. If `claude` is not recognized, the install folder is not on your PATH.',
        gu: '`claude --version` version number બતાવે છે. `claude doctor` installation અને settings ની તકલીફો બતાવે છે. `claude` ઓળખાય નહીં તો install folder તમારા PATH માં નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: First session and sign in', gu: 'ઉદાહરણ 3: પહેલી session અને sign in' } },
    {
      type: 'p',
      text: {
        en: 'Go to your project and start Claude Code in Manual mode. The first time, it opens the browser so you can sign in.',
        gu: 'તમારા project માં જાઓ અને Claude Code ને Manual mode માં શરૂ કરો. પહેલી વાર તે sign in માટે browser ખોલે છે.',
      },
    },
    {
      type: 'code',
      code: `cd C:\\Projects\\StudentApi
claude --permission-mode default`,
    },
    {
      type: 'list',
      items: [
        { en: 'If it asks whether you trust this folder, say yes only for code you know.', gu: 'Folder પર trust કરો છો કે કેમ પૂછે, તો જાણીતા code માટે જ હા કહો.' },
        { en: '`/help` shows commands, `/login` switches account, `/exit` closes the session.', gu: '`/help` commands બતાવે, `/login` account બદલે, `/exit` session બંધ કરે.' },
        { en: '`claude -c` continues the last conversation in this folder.', gu: '`claude -c` આ folder ની છેલ્લી વાતચીત આગળ ચલાવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Ask about your project', gu: 'ઉદાહરણ 4: તમારા project વિશે પૂછો' } },
    {
      type: 'p',
      text: {
        en: 'Start with questions. They are safe because Claude only needs to read. Type these one at a time.',
        gu: 'સવાલોથી શરૂ કરો. તે સલામત છે કારણ કે Claude ને ફક્ત વાંચવું પડે છે. આ એક પછી એક લખો.',
      },
    },
    {
      type: 'code',
      code: `what does this project do?
explain the folder structure
where is the entry point, and which services are registered there?`,
    },
    {
      type: 'p',
      text: {
        en: 'The replies depend on your code and will differ each time. Compare one answer with the real file to learn how far to trust it.',
        gu: 'જવાબ તમારા code પર આધારિત છે અને દરેક વખતે જુદો હોઈ શકે. એક જવાબને સાચી file સાથે સરખાવો, જેથી કેટલો ભરોસો કરવો તે સમજાય.',
      },
    },
    { type: 'h', text: { en: 'Example 5: First change with approval', gu: 'ઉદાહરણ 5: મંજૂરી સાથે પહેલો ફેરફાર' } },
    {
      type: 'p',
      text: {
        en: 'Give one small, clear task with a way to check it.',
        gu: 'એક નાનું, સ્પષ્ટ કામ આપો અને તેને ચકાસવાની રીત પણ કહો.',
      },
    },
    {
      type: 'code',
      code: `Add a GET /health endpoint in Program.cs that returns { "status": "ok" }.
Do not change anything else.
Then run dotnet build and show me the result.`,
    },
    {
      type: 'list',
      items: [
        { en: 'In Manual mode you see the change before it is saved. Read it, then approve or reject.', gu: 'Manual mode માં save થતાં પહેલાં ફેરફાર દેખાય છે. વાંચો, પછી approve અથવા reject કરો.' },
        { en: 'It asks again before running `dotnet build`. "Yes, and don\'t ask again" saves a rule, so use it only for safe commands.', gu: '`dotnet build` ચલાવતાં પહેલાં ફરી પૂછે છે. "Yes, and don\'t ask again" rule save કરે છે, એટલે સલામત commands માટે જ વાપરો.' },
        { en: 'Afterwards check the difference yourself with `git diff` or `/diff`.', gu: 'પછી `git diff` અથવા `/diff` થી ફેરફાર જાતે તપાસો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Commit your work before a big request. Then any result you do not like is easy to throw away.',
        gu: 'મોટું કામ સોંપતાં પહેલાં commit કરો. પછી ન ગમતું પરિણામ સહેલાઈથી કાઢી શકાય.',
      },
    },
  ],
  questions: [],
};

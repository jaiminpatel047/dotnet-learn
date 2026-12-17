import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-skills-sharing',
  title: { en: 'Share skills and stay safe', gu: 'Skills share કરો અને સુરક્ષિત રહો' },
  summary: {
    en: 'Team and plugin skills, claude.ai, the API, the Agent SDK, and safety checks.',
    gu: 'Team અને plugin skills, claude.ai, API, Agent SDK અને safety તપાસ.',
  },
  difficulty: 'Hard',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A skill that helps you can help others too. **Sharing** means choosing who gets the skill and where it runs. **Checking** means reading a skill from someone else before you trust it.',
        gu: 'તમને મદદ કરતી skill બીજાને પણ મદદ કરી શકે. **Sharing** એટલે skill કોને મળે અને ક્યાં ચાલે તે નક્કી કરવું. **તપાસ** એટલે બીજાની skill પર ભરોસો કરતાં પહેલાં તેને વાંચવી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A recipe can stay in your own diary, hang in the family kitchen, or be printed in a book for everyone. And before you cook a recipe from a stranger, you read the ingredient list.',
        gu: 'Recipe તમારી ડાયરીમાં રહી શકે, ઘરના રસોડામાં લટકી શકે, અથવા બધા માટે પુસ્તકમાં છપાઈ શકે. અને અજાણ્યાની recipe બનાવતાં પહેલાં તમે સામગ્રીની યાદી વાંચો છો.',
      },
    },
    { type: 'h', text: { en: 'Levels in Claude Code', gu: 'Claude Code માં levels' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'Where it lives', gu: 'ક્યાં રહે' },
        { en: 'Use it for', gu: 'શેના માટે' },
      ],
      rows: [
        [{ en: 'Personal', gu: 'Personal' }, { en: '`~/.claude/skills/`', gu: '`~/.claude/skills/`' }, { en: 'Your own habits, in every project.', gu: 'તમારી પોતાની ટેવો, દરેક project માં.' }],
        [{ en: 'Project', gu: 'Project' }, { en: '`.claude/skills/` in the repository', gu: 'Repository ની `.claude/skills/`' }, { en: 'Rules of one codebase, shared by git.', gu: 'એક codebase ના નિયમો, git થી share.' }],
        [{ en: 'Plugin', gu: 'Plugin' }, { en: '`skills/` inside a plugin', gu: 'Plugin ની અંદર `skills/`' }, { en: 'Many projects or teams, installed with a command.', gu: 'ઘણા projects કે teams, command થી install.' }],
        [{ en: 'Organization', gu: 'Organization' }, { en: 'Managed settings set by an admin', gu: 'Admin નાં managed settings' }, { en: 'Company-wide rules.', gu: 'આખી company ના નિયમો.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'If two skills have the same name, the organization one wins over personal, and personal wins over project. Plugin skills are called as `/plugin-name:skill-name`, so they do not clash.',
        gu: 'બે skills નું નામ સરખું હોય તો organization વાળી personal પર, અને personal વાળી project પર ભારે પડે. Plugin skills `/plugin-name:skill-name` થી બોલાવાય છે, એટલે અથડાતી નથી.',
      },
    },
    { type: 'h', text: { en: 'Skills outside Claude Code', gu: 'Claude Code ની બહાર skills' } },
    {
      type: 'table',
      head: [
        { en: 'Where', gu: 'ક્યાં' },
        { en: 'How to add', gu: 'કેવી રીતે ઉમેરવી' },
        { en: 'Remember', gu: 'યાદ રાખો' },
      ],
      rows: [
        [{ en: 'claude.ai', gu: 'claude.ai' }, { en: 'Upload a ZIP of the skill folder.', gu: 'Skill folder ની ZIP upload કરો.' }, { en: 'Code execution must be enabled.', gu: 'Code execution ચાલુ હોવું જોઈએ.' }],
        [{ en: 'Claude API', gu: 'Claude API' }, { en: 'Upload through the Skills API.', gu: 'Skills API થી upload કરો.' }, { en: 'No network and no package installs while running. Visible to the whole workspace.', gu: 'ચાલતી વખતે network નથી અને package install થતાં નથી. આખા workspace ને દેખાય.' }],
        [{ en: 'Agent SDK', gu: 'Agent SDK' }, { en: 'Folders on disk, same as Claude Code.', gu: 'Disk પરનાં folders, Claude Code જેવાં જ.' }, { en: 'Available for TypeScript and Python.', gu: 'TypeScript અને Python માટે ઉપલબ્ધ.' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: 'In claude.ai, look for **Skills** or **Plugins** in the app menu. Team and Enterprise plans can share with colleagues. Menus and plan rules change, so follow the Help Center.', gu: 'claude.ai માં app menu માં **Skills** કે **Plugins** શોધો. Team અને Enterprise plans સાથીઓ સાથે share કરી શકે. Menus અને plan ના નિયમો બદલાય છે, એટલે Help Center અનુસરો.' },
        { en: 'Uploads to claude.ai and to the API are separate. Updating one does not update the other.', gu: 'claude.ai અને API નાં uploads અલગ છે. એકને update કરવાથી બીજું update થતું નથી.' },
        { en: 'For claude.ai and the API, `name` and `description` are required. The name uses lowercase letters, numbers and hyphens, and cannot contain "claude" or "anthropic".', gu: 'claude.ai અને API માટે `name` અને `description` ફરજિયાત છે. નામમાં નાના અક્ષરો, આંકડા અને hyphens જ, અને "claude" કે "anthropic" ન હોઈ શકે.' },
        { en: 'Settings made only for Claude Code, such as `disable-model-invocation`, are rejected on upload.', gu: 'ફક્ત Claude Code માટેનાં settings, જેમ કે `disable-model-invocation`, upload વખતે નકારાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Third-party skills: check before you install', gu: 'બીજાની skills: install કરતાં પહેલાં તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'Treat a skill like **installing software**. It can tell Claude to run commands, and its scripts run with your access. A skill hidden inside a repository you cloned counts too.',
        gu: 'Skill ને **software install** કરવા જેવી ગણો. તે Claude ને commands ચલાવવા કહી શકે, અને તેની scripts તમારા હકથી ચાલે છે. તમે clone કરેલી repository માં છુપાયેલી skill પણ તેમાં ગણાય.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'Read **every** file, not only `SKILL.md`.', gu: 'ફક્ત `SKILL.md` નહીં, **દરેક** file વાંચો.' },
        { en: 'Look for `!` commands. They run before Claude even reads the text.', gu: '`!` commands શોધો. Claude લખાણ વાંચે તે પહેલાં જ તે ચાલે છે.' },
        { en: 'Check `allowed-tools` and `hooks`. A wide permission such as all of Bash is a warning sign.', gu: '`allowed-tools` અને `hooks` તપાસો. આખા Bash જેવી પહોળી permission ચેતવણીની નિશાની છે.' },
        { en: 'Be careful with network addresses. Downloaded text can carry hidden instructions.', gu: 'Network addresses થી સાવધાન. Download થયેલા લખાણમાં છુપી સૂચનાઓ હોઈ શકે.' },
        { en: 'Ask: does everything match what the skill says it does?', gu: 'પૂછો: skill જે કરવાનું કહે છે તેની સાથે બધું મેળ ખાય છે?' },
        { en: 'The setting `"disableSkillShellExecution": true` turns off `!` commands for personal, project and plugin skills.', gu: '`"disableSkillShellExecution": true` setting personal, project અને plugin skills ના `!` commands બંધ કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A shared skill that uses paths or tools that exist only on your computer.', gu: 'ફક્ત તમારા computer પર હોય તેવા paths કે tools વાપરતી shared skill.' },
        { en: 'Expecting a skill to appear in claude.ai just because it is in your `.claude` folder.', gu: '`.claude` folder માં છે એટલે skill claude.ai માં દેખાશે એમ માનવું.' },
        { en: 'Putting a secret in a skill and pushing it to git.', gu: 'Skill માં secret લખીને git પર push કરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Share with your team through git', gu: 'ઉદાહરણ 1: Git થી team સાથે share કરો' } },
    {
      type: 'p',
      text: {
        en: 'The easiest way. Commit the project skill, and teammates get it with their next pull. Send it for review like any other code.',
        gu: 'સૌથી સહેલી રીત. Project skill commit કરો, અને સાથીઓને આગલા pull સાથે મળી જશે. બીજા code ની જેમ review કરાવો.',
      },
    },
    {
      type: 'code',
      code: `git switch -c add-api-check-skill
git add .claude/skills/api-endpoint-check
git commit -m "Add API endpoint check skill"
git push -u origin add-api-check-skill`,
    },
    { type: 'h', text: { en: 'Example 2: Package skills as a plugin', gu: 'ઉદાહરણ 2: Skills ને plugin તરીકે package કરો' } },
    {
      type: 'p',
      text: {
        en: 'For many repositories, put the skills in a **plugin** and list it in a **marketplace**, which is simply a catalog in a git repository.',
        gu: 'ઘણી repositories માટે skills ને **plugin** માં મૂકો અને **marketplace** માં નોંધો. Marketplace એટલે git repository માં રાખેલી સૂચિ.',
      },
    },
    {
      type: 'code',
      code: `# Folder layout
# team-tools/
# ├── .claude-plugin/marketplace.json
# └── plugins/dotnet-helpers/
#     ├── .claude-plugin/plugin.json
#     └── skills/api-endpoint-check/SKILL.md

# plugins/dotnet-helpers/.claude-plugin/plugin.json
{
  "name": "dotnet-helpers",
  "description": "Skills for our .NET projects",
  "version": "1.0.0"
}

# .claude-plugin/marketplace.json
{
  "name": "team-tools",
  "owner": { "name": "Platform Team" },
  "plugins": [
    { "name": "dotnet-helpers", "source": "./plugins/dotnet-helpers" }
  ]
}

# Test on your machine, from the folder that contains team-tools
claude plugin validate ./team-tools
claude plugin marketplace add ./team-tools
claude plugin install dotnet-helpers@team-tools`,
    },
    {
      type: 'p',
      text: {
        en: 'After you push `team-tools` to GitHub, teammates add it with `claude plugin marketplace add your-org/team-tools`. The skill is then `/dotnet-helpers:api-endpoint-check`.',
        gu: '`team-tools` ને GitHub પર push કર્યા પછી સાથીઓ `claude plugin marketplace add your-org/team-tools` થી ઉમેરે. પછી skill `/dotnet-helpers:api-endpoint-check` બને છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Inspect a downloaded skill', gu: 'ઉદાહરણ 3: Download કરેલી skill તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'Put it in a normal folder, **not** in `.claude/skills`, and look at it first. These commands only list and search. Run them in Git Bash, macOS or Linux.',
        gu: 'તેને `.claude/skills` માં **નહીં**, સામાન્ય folder માં મૂકો, અને પહેલાં જુઓ. આ commands ફક્ત યાદી બતાવે અને શોધે છે. Git Bash, macOS કે Linux માં ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `# every file, including hidden ones
find ./downloaded-skill -type f

# commands that run on load, permissions and hooks
grep -rnE '!\`|^\`\`\`!|allowed-tools|hooks:' ./downloaded-skill

# network use, deleting, and secrets
grep -rniE 'curl|wget|http|Invoke-WebRequest|HttpClient|rm -rf|Remove-Item|token|password|\\.env' ./downloaded-skill`,
    },
    {
      type: 'p',
      text: {
        en: 'A match is not proof of harm, and no match is not proof of safety. Open the files and read them. If you cannot understand what a script does, do not install it.',
        gu: 'Match મળવો એ નુકસાનની સાબિતી નથી, અને ન મળવો એ સુરક્ષાની સાબિતી નથી. Files ખોલીને વાંચો. Script શું કરે છે તે ન સમજાય તો install ન કરો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Use a custom skill from the API in C#', gu: 'ઉદાહરણ 4: C# માં API થી custom skill વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'This uploads `release-notes/SKILL.md` and then uses it. Install the official `Anthropic` package and set the `ANTHROPIC_API_KEY` environment variable. The reply is different each time, and API calls cost money.',
        gu: 'આ `release-notes/SKILL.md` upload કરે છે અને પછી વાપરે છે. Official `Anthropic` package install કરો અને `ANTHROPIC_API_KEY` environment variable set કરો. જવાબ દર વખતે જુદો હોય છે, અને API calls ના પૈસા લાગે છે.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Core;
using Anthropic.Models.Messages;
using Anthropic.Models.Skills;

AnthropicClient client = new();

var skill = await client.Skills.Create(new SkillCreateParams
{
    Files =
    [
        new BinaryContent
        {
            Stream = File.OpenRead("release-notes/SKILL.md"),
            FileName = "release-notes/SKILL.md",
        },
    ],
});
Console.WriteLine($"Uploaded: {skill.ID}");

List<MessageParam> messages =
[
    new UserMessageParam { Content = "Write release notes for: added CSV export, fixed login timeout." },
];
string? containerId = null;

for (int i = 0; i < 10; i++)
{
    Message response = await client.Messages.Create(new MessageCreateParams
    {
        Model = "claude-opus-5-5",
        MaxTokens = 4096,
        Container = new ContainerParams
        {
            ID = containerId,
            Skills =
            [
                new SkillParams
                {
                    Type = SkillParamsType.Custom,
                    SkillID = skill.ID,
                    Version = "latest",
                },
            ],
        },
        Tools = [new CodeExecutionTool20250825()],
        Messages = messages,
    });

    containerId = response.Container?.ID;

    foreach (ContentBlock block in response.Content)
    {
        if (block.TryPickText(out TextBlock? text))
        {
            Console.WriteLine(text.Text);
        }
    }

    // A long task can pause. Send the turn back to continue.
    if (response.StopReason?.Value() != StopReason.PauseTurn)
    {
        break;
    }

    messages.Add(new AssistantMessageParam
    {
        Content = response.Content.Select(b => new ContentBlockParam(b.Json)).ToList(),
    });
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Skills run inside the **code execution** container, so that tool must be in the request.', gu: 'Skills **code execution** container માં ચાલે છે, એટલે તે tool request માં હોવું જ જોઈએ.' },
        { en: 'Upload once and save the skill ID. Do not upload on every run. To change a skill, create a new version.', gu: 'એક વાર upload કરો અને skill ID save કરો. દર વખતે upload ન કરો. Skill બદલવા નવું version બનાવો.' },
        { en: 'Ready-made skills for `pptx`, `xlsx`, `docx` and `pdf` use `SkillParamsType.Anthropic` with that ID.', gu: '`pptx`, `xlsx`, `docx` અને `pdf` માટેની તૈયાર skills `SkillParamsType.Anthropic` અને તે ID થી વપરાય છે.' },
        { en: 'Model names and limits change. Check the official API docs.', gu: 'Model નાં નામ અને limits બદલાય છે. Official API docs જુઓ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Use project skills in the Agent SDK', gu: 'ઉદાહરણ 5: Agent SDK માં project skills' } },
    {
      type: 'p',
      text: {
        en: 'The **Agent SDK** lets your own program run Claude as an agent. This TypeScript sample allows only one named skill and only reading tools.',
        gu: '**Agent SDK** થી તમારો પોતાનો program Claude ને agent તરીકે ચલાવી શકે. આ TypeScript sample ફક્ત એક નામવાળી skill અને ફક્ત વાંચનારાં tools ને મંજૂરી આપે છે.',
      },
    },
    {
      type: 'code',
      code: `import { query } from "@anthropic-ai/claude-agent-sdk";

for await (const message of query({
  prompt: "Review the controllers in this project",
  options: {
    cwd: process.cwd(),                     // folder that has .claude/skills
    settingSources: ["project"],            // load skills from the project
    skills: ["api-endpoint-check"],         // Claude may use only this one
    allowedTools: ["Read", "Grep", "Glob"]  // pre-approved tools
  }
})) {
  if (message.type === "result" && message.subtype === "success") {
    console.log(message.result);
  }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'If you set `settingSources` without `"project"`, project skills are not found.', gu: '`settingSources` માં `"project"` ન લખો તો project skills મળતી નથી.' },
        { en: '`allowedTools` pre-approves tools. It does not by itself block the others.', gu: '`allowedTools` tools ને અગાઉથી મંજૂરી આપે છે. તે પોતે બીજાંને રોકતું નથી.' },
        { en: 'The `skills` list controls what Claude can invoke. The files can still be read from disk, so it is not a security wall.', gu: '`skills` ની યાદી નક્કી કરે છે કે Claude શું ચલાવી શકે. Files હજી disk પરથી વાંચી શકાય, એટલે તે security ની દીવાલ નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Share small skills that do one job. They are easier to review, easier to trust and easier to improve.',
        gu: 'એક કામ કરતી નાની skills share કરો. તે review કરવી, ભરોસો કરવો અને સુધારવી સહેલી છે.',
      },
    },
  ],
  questions: [],
};

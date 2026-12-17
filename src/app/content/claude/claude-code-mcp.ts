import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-code-mcp',
  title: { en: 'Connecting MCP servers', gu: 'MCP servers જોડવા' },
  summary: {
    en: 'Give Claude Code access to outside tools such as GitHub, Notion or a database.',
    gu: 'Claude Code ને GitHub, Notion કે database જેવાં બહારનાં tools સાથે જોડો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**MCP** (Model Context Protocol) is a standard way to connect an AI tool to other systems. An **MCP server** is a small program or web service that offers **tools**, for example "read an issue" or "run a query". Claude Code connects to it and can call those tools.',
        gu: '**MCP** (Model Context Protocol) એ AI tool ને બીજી systems સાથે જોડવાની standard રીત છે. **MCP server** એ નાનો program કે web service છે જે **tools** આપે છે, જેમ કે "issue વાંચો" કે "query ચલાવો". Claude Code તેની સાથે જોડાઈને એ tools વાપરી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Much of the information you need is not in the code: tickets, documents, database tables. Without MCP you copy and paste it. With MCP Claude fetches it. If a system already has a good command line tool, such as `gh` for GitHub, that is often enough.',
        gu: 'ઘણી જરૂરી માહિતી code માં હોતી નથી: tickets, documents, database tables. MCP વગર તમે copy-paste કરો છો. MCP સાથે Claude જાતે લાવે છે. કોઈ system પાસે સારું command line tool હોય, જેમ કે GitHub માટે `gh`, તો ઘણી વાર તે પૂરતું છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'MCP is like a USB port. Pen drive, keyboard and printer are different things, but they plug in the same way. Each MCP server is one more device plugged into Claude.',
        gu: 'MCP એ USB port જેવું છે. Pen drive, keyboard અને printer જુદી વસ્તુઓ છે, પણ એક જ રીતે જોડાય છે. દરેક MCP server એટલે Claude માં લગાવેલું એક વધુ device.',
      },
    },
    { type: 'h', text: { en: 'Two kinds of connection', gu: 'બે પ્રકારનાં જોડાણ' } },
    {
      type: 'table',
      head: [
        { en: 'Transport', gu: 'Transport' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`http`', gu: '`http`' }, { en: 'A remote server on the internet. Recommended for remote services.', gu: 'Internet પરનો remote server. Remote services માટે આ સૂચવાય છે.' }],
        [{ en: '`stdio`', gu: '`stdio`' }, { en: 'A program that runs on your own computer.', gu: 'તમારા પોતાના computer પર ચાલતો program.' }],
      ],
    },
    { type: 'h', text: { en: 'Scopes: who gets the server', gu: 'Scopes: server કોને મળે' } },
    {
      type: 'table',
      head: [
        { en: 'Scope', gu: 'Scope' },
        { en: 'Who can use it', gu: 'કોણ વાપરી શકે' },
      ],
      rows: [
        [{ en: '`local` (default)', gu: '`local` (default)' }, { en: 'Only you, only in this project.', gu: 'ફક્ત તમે, ફક્ત આ project માં.' }],
        [{ en: '`project`', gu: '`project`' }, { en: 'The team, through a `.mcp.json` file in Git.', gu: 'Team, Git માં રાખેલી `.mcp.json` file દ્વારા.' }],
        [{ en: '`user`', gu: '`user`' }, { en: 'Only you, in all projects.', gu: 'ફક્ત તમે, બધા projects માં.' }],
      ],
    },
    { type: 'h', text: { en: 'Stay safe', gu: 'સલામત રહો' } },
    {
      type: 'list',
      items: [
        { en: 'Connect only servers you trust. A server runs code or receives your data.', gu: 'ભરોસાપાત્ર servers જ જોડો. Server code ચલાવે છે અથવા તમારો data મેળવે છે.' },
        { en: 'Text fetched from outside may contain hidden instructions. This is called **prompt injection**.', gu: 'બહારથી આવતા લખાણમાં છુપી સૂચનાઓ હોઈ શકે. તેને **prompt injection** કહે છે.' },
        { en: 'Give the smallest access possible, for example a read-only database user.', gu: 'શક્ય તેટલું ઓછું access આપો, જેમ કે read-only database user.' },
        { en: 'Never write tokens inside `.mcp.json`. Use environment variables.', gu: '`.mcp.json` માં token ક્યારેય ન લખો. Environment variables વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `--` before the program of a stdio server.', gu: 'stdio server ના program પહેલાં `--` ભૂલી જવું.' },
        { en: 'Thinking `claude mcp add` tested your password. It only saves the setting.', gu: '`claude mcp add` એ password ચકાસ્યો એમ માનવું. તે ફક્ત setting save કરે છે.' },
        { en: 'Adding many servers you do not use. They take space in the conversation.', gu: 'ન વપરાતા ઘણા servers ઉમેરવા. તે વાતચીતમાં જગ્યા રોકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Add a remote server', gu: 'ઉદાહરણ 1: Remote server ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'Run this in your normal terminal, not inside the Claude session. The words are: transport, a name you choose, and the address.',
        gu: 'આ તમારા સામાન્ય terminal માં ચલાવો, Claude session ની અંદર નહીં. ક્રમ છે: transport, તમે પસંદ કરેલું નામ, અને address.',
      },
    },
    {
      type: 'code',
      code: `claude mcp add --transport http notion https://mcp.notion.com/mcp`,
    },
    {
      type: 'p',
      text: {
        en: 'Then start `claude`, type `/mcp` and sign in to the service if it asks.',
        gu: 'પછી `claude` શરૂ કરો, `/mcp` લખો અને પૂછે તો service માં sign in કરો.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Add a local server', gu: 'ઉદાહરણ 2: Local server ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'This is the example style from the docs. Everything after `--` is the command that starts the server. `YOUR_KEY` is a placeholder.',
        gu: 'આ docs ના ઉદાહરણની રીત છે. `--` પછીનું બધું server શરૂ કરવાની command છે. `YOUR_KEY` ફક્ત placeholder છે.',
      },
    },
    {
      type: 'code',
      code: `claude mcp add --env AIRTABLE_API_KEY=YOUR_KEY --transport stdio airtable \\
  -- npx -y airtable-mcp-server`,
    },
    {
      type: 'p',
      text: {
        en: 'It needs Node.js for `npx`. The backslash continues the line in Bash. In PowerShell, type the whole command on one line.',
        gu: '`npx` માટે Node.js જોઈએ. Backslash Bash માં line આગળ લંબાવે છે. PowerShell માં આખી command એક જ line માં લખો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: List, inspect and remove', gu: 'ઉદાહરણ 3: યાદી, વિગત અને કાઢવું' } },
    {
      type: 'p',
      text: {
        en: 'These commands manage what you have added.',
        gu: 'આ commands ઉમેરેલા servers સંભાળે છે.',
      },
    },
    {
      type: 'code',
      code: `claude mcp list            # all servers and their status
claude mcp get notion      # details of one server
claude mcp remove notion   # remove it`,
    },
    {
      type: 'p',
      text: {
        en: 'Inside a session, `/mcp` shows the status of each server and lets you turn one off without removing it.',
        gu: 'Session ની અંદર `/mcp` દરેક server ની સ્થિતિ બતાવે છે અને કાઢ્યા વગર બંધ પણ કરવા દે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Share a server with the team', gu: 'ઉદાહરણ 4: Team સાથે server share કરો' } },
    {
      type: 'p',
      text: {
        en: 'Put `.mcp.json` in the project root and commit it. `${MY_GITHUB_PAT}` is read from each developer\'s own environment, so no secret goes into Git.',
        gu: '`.mcp.json` project ના root માં મૂકીને commit કરો. `${MY_GITHUB_PAT}` દરેક developer ના પોતાના environment માંથી વંચાય છે, એટલે Git માં કોઈ secret જતું નથી.',
      },
    },
    {
      type: 'code',
      code: `{
  "mcpServers": {
    "github": {
      "type": "http",
      "url": "https://api.githubcopilot.com/mcp/",
      "headers": {
        "Authorization": "Bearer \${MY_GITHUB_PAT}"
      }
    }
  }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Claude Code asks each person to approve project servers before using them in an interactive session.', gu: 'Interactive session માં project servers વાપરતાં પહેલાં Claude Code દરેક વ્યક્તિની મંજૂરી માંગે છે.' },
        { en: 'Non-interactive runs (`claude -p`) cannot ask, so review this file carefully.', gu: 'Non-interactive run (`claude -p`) પૂછી શકતું નથી, એટલે આ file ધ્યાનથી તપાસો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: A read-only database with permission rules', gu: 'ઉદાહરણ 5: Permission rules સાથે read-only database' } },
    {
      type: 'p',
      text: {
        en: 'This `.mcp.json` starts a PostgreSQL server called `db`. The connection string comes from the `DB_READONLY_DSN` environment variable, which should use a database user that can only read, on a development database.',
        gu: 'આ `.mcp.json` `db` નામનો PostgreSQL server શરૂ કરે છે. Connection string `DB_READONLY_DSN` environment variable માંથી આવે છે. તેમાં development database નો ફક્ત વાંચી શકે તેવો user રાખો.',
      },
    },
    {
      type: 'code',
      code: `{
  "mcpServers": {
    "db": {
      "type": "stdio",
      "command": "npx",
      "args": ["-y", "@bytebase/dbhub", "--dsn", "\${DB_READONLY_DSN}"]
    }
  }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Tool names look like `mcp__db__<tool>`. In permission rules, `mcp__db__*` means every tool of this server.', gu: 'Tool નાં નામ `mcp__db__<tool>` જેવાં હોય છે. Permission rules માં `mcp__db__*` એટલે આ server ના બધા tools.' },
        { en: 'Add a rule to `ask` if you want to see every query, or to `deny` to switch the server off for a project.', gu: 'દરેક query જોવી હોય તો rule `ask` માં મૂકો, અથવા project માટે server બંધ કરવા `deny` માં મૂકો.' },
        { en: 'Then you can ask: "which columns does the students table have?"', gu: 'પછી તમે પૂછી શકો: "students table માં કઈ columns છે?"' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The real safety is the read-only database user. A rule or a sentence in a prompt is not enough on its own.',
        gu: 'સાચી સલામતી read-only database user છે. ફક્ત rule કે prompt નું વાક્ય પૂરતું નથી.',
      },
    },
  ],
  questions: [],
};

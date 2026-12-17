import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-environment',
  title: { en: 'Environment Variables', gu: 'Environment Variables' },
  summary: { en: 'Named values that programs read to know how to behave.', gu: 'નામ વાળી values, જે વાંચીને programs કેવી રીતે વર્તવું તે નક્કી કરે છે.' },
  difficulty: 'Easy',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **environment variable** is a name and a text value, such as `HOME=/home/asha`, that lives with a process. Every child process gets a copy.',
        gu: '**Environment variable** એટલે નામ અને text value, જેમ કે `HOME=/home/asha`, જે process સાથે રહે છે. દરેક child process ને તેની copy મળે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'The same program must run on your laptop, on a test server and in production. Settings such as the database address change, so we keep them outside the code.',
        gu: 'એક જ program તમારા laptop, test server અને production પર ચાલવો જોઈએ. Database નું સરનામું જેવી settings બદલાય છે, એટલે તેને કોડની બહાર રાખીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A driver follows the same driving rules everywhere, but reads a slip saying today\'s route and timing. The program is the driver, and the variables are the slip.',
        gu: 'Driver બધે સરખા નિયમો પાળે છે, પણ આજના route અને સમયની ચિઠ્ઠી વાંચે છે. Program એ driver છે અને variables એ ચિઠ્ઠી.',
      },
    },
    { type: 'h', text: { en: 'Common variables', gu: 'સામાન્ય variables' } },
    {
      type: 'table',
      head: [
        { en: 'Variable', gu: 'Variable' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`PATH`', gu: '`PATH`' }, { en: 'Folders where the shell looks for commands, separated by `:`.', gu: 'જ્યાં shell commands શોધે છે તે folders, `:` થી અલગ.' }],
        [{ en: '`HOME`', gu: '`HOME`' }, { en: 'Your home folder.', gu: 'તમારું home folder.' }],
        [{ en: '`USER`', gu: '`USER`' }, { en: 'Your user name.', gu: 'તમારું user name.' }],
        [{ en: '`LANG`', gu: '`LANG`' }, { en: 'Language and character set.', gu: 'ભાષા અને character set.' }],
        [{ en: '`ASPNETCORE_ENVIRONMENT`', gu: '`ASPNETCORE_ENVIRONMENT`' }, { en: 'Tells ASP.NET Core: Development, Staging or Production.', gu: 'ASP.NET Core ને જણાવે છે: Development, Staging કે Production.' }],
      ],
    },
    { type: 'h', text: { en: 'Shell variable or environment variable', gu: 'Shell variable કે environment variable' } },
    {
      type: 'list',
      items: [
        { en: '`NAME=value` creates a **shell variable**. Only the current shell sees it.', gu: '`NAME=value` **shell variable** બનાવે છે. ફક્ત હાલનું shell તેને જુએ છે.' },
        { en: '`export NAME` makes it an **environment variable**, so child programs get it.', gu: '`export NAME` તેને **environment variable** બનાવે છે, એટલે child programs ને મળે છે.' },
        { en: 'It lasts only for that session. To keep it, add the `export` line to `~/.bashrc` or `~/.profile`.', gu: 'તે ફક્ત તે session સુધી રહે છે. કાયમ રાખવા `export` line `~/.bashrc` કે `~/.profile` માં ઉમેરો.' },
        { en: 'A child can never change the variables of its parent.', gu: 'Child કદી parent ના variables બદલી શકતો નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Spaces around `=`. `NAME = value` runs a command called `NAME`.', gu: '`=` ની આસપાસ space રાખવી. `NAME = value` `NAME` નામનો command ચલાવે છે.' },
        { en: 'Writing `export PATH=/opt/tools/bin`. This replaces the whole `PATH`. Keep `$PATH` in the new value.', gu: '`export PATH=/opt/tools/bin` લખવું. તે આખો `PATH` બદલી નાખે છે. નવી value માં `$PATH` રાખો.' },
        { en: 'Committing a `.env` file with passwords to git. Add it to `.gitignore`.', gu: 'Passwords વાળી `.env` file git માં commit કરવી. તેને `.gitignore` માં ઉમેરો.' },
        { en: 'Printing all variables into logs. Some of them can be secrets.', gu: 'બધા variables logs માં print કરવા. તેમાં secrets હોઈ શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Set and read', gu: 'ઉદાહરણ 1: Set કરો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Use `$` to read a value. The `:-` part gives a default when the variable is empty or missing.',
        gu: 'Value વાંચવા `$` વાપરો. Variable ખાલી કે ગેરહાજર હોય ત્યારે `:-` વાળો ભાગ default આપે છે.',
      },
    },
    {
      type: 'code',
      code: `city="Surat"
echo "Hello from $city"
echo "Port: \${PORT:-8080}"`,
      output: `Hello from Surat
Port: 8080`,
    },
    { type: 'h', text: { en: 'Example 2: Why export matters', gu: 'ઉદાહરણ 2: export કેમ જરૂરી છે' } },
    {
      type: 'p',
      text: {
        en: '`bash -c` starts a child shell. It sees the variable only after `export`.',
        gu: '`bash -c` child shell શરૂ કરે છે. `export` પછી જ તે variable જુએ છે.',
      },
    },
    {
      type: 'code',
      code: `APP_NAME="Shop"
bash -c 'echo "child sees: [$APP_NAME]"'
export APP_NAME
bash -c 'echo "child sees: [$APP_NAME]"'`,
      output: `child sees: []
child sees: [Shop]`,
    },
    { type: 'h', text: { en: 'Example 3: Set a value for one command only', gu: 'ઉદાહરણ 3: ફક્ત એક command માટે value' } },
    {
      type: 'p',
      text: {
        en: 'Put the assignment in front of the command. The value exists only for that run.',
        gu: 'Command ની આગળ assignment લખો. Value ફક્ત તે એક વાર માટે રહે છે.',
      },
    },
    {
      type: 'code',
      code: `LOG_LEVEL=Debug bash -c 'echo "inside: $LOG_LEVEL"'
echo "after: [\${LOG_LEVEL}]"`,
      output: `inside: Debug
after: []`,
    },
    { type: 'h', text: { en: 'Example 4: Add a folder to PATH', gu: 'ઉદાહરણ 4: PATH માં folder ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'We create our own command in a `tools` folder, add the folder to `PATH` and call it by name.',
        gu: 'આપણે `tools` folder માં પોતાનો command બનાવીએ, folder ને `PATH` માં ઉમેરીએ અને નામથી બોલાવીએ.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p tools
printf '#!/usr/bin/env bash\\necho "deploy started"\\n' > tools/deploy-demo
chmod +x tools/deploy-demo

export PATH="$PWD/tools:$PATH"
deploy-demo`,
      output: `deploy started`,
    },
    {
      type: 'p',
      text: {
        en: '`command -v deploy-demo` shows which file will run. The shell takes the first match in `PATH`, from left to right.',
        gu: '`command -v deploy-demo` બતાવે છે કે કઈ file ચાલશે. Shell `PATH` માં ડાબેથી જમણે પહેલો match લે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Configure an ASP.NET Core app', gu: 'ઉદાહરણ 5: ASP.NET Core app configure કરો' } },
    {
      type: 'p',
      text: {
        en: 'Keep settings in a `.env` file. `set -a` exports everything that is loaded. In .NET, two underscores `__` mean a nested key, so `ConnectionStrings__Default` becomes `ConnectionStrings:Default`.',
        gu: 'Settings ને `.env` file માં રાખો. `set -a` load થતી દરેક વસ્તુ export કરે છે. .NET માં બે underscore `__` નો અર્થ nested key છે, એટલે `ConnectionStrings__Default` એ `ConnectionStrings:Default` બને છે.',
      },
    },
    {
      type: 'code',
      code: `cat > app.env <<'EOF'
ASPNETCORE_ENVIRONMENT=Staging
ConnectionStrings__Default="Server=db.example.com;Database=Shop;Password=<your-password>"
EOF
chmod 600 app.env

set -a
. ./app.env
set +a

env | grep '^ASPNETCORE_'`,
      output: `ASPNETCORE_ENVIRONMENT=Staging`,
    },
    {
      type: 'tip',
      text: {
        en: '`chmod 600` lets only the owner read the file. For real production secrets, prefer a secret store over plain files.',
        gu: '`chmod 600` થી ફક્ત માલિક file વાંચી શકે. Production ના ખરા secrets માટે સાદી files ને બદલે secret store વાપરો.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-bash-scripting',
  title: { en: 'Bash Scripting', gu: 'Bash Scripting' },
  summary: { en: 'Put many commands in a file and run them as one program.', gu: 'ઘણા commands એક file માં લખીને એક program તરીકે ચલાવો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Bash** is the program that reads your commands in the terminal. A **script** is a text file with those commands, plus variables, conditions and loops.',
        gu: '**Bash** એ terminal માં તમારા commands વાંચતો program છે. **Script** એ એવી text file છે જેમાં તે commands સાથે variables, conditions અને loops હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Deploying, taking backups and cleaning logs need the same steps every time. Typing them by hand leads to missed steps. A script does them the same way every time.',
        gu: 'Deploy, backup અને log સફાઈમાં દર વખતે એ જ પગલાં હોય છે. હાથે type કરવાથી પગલું રહી જાય છે. Script દર વખતે સરખી રીતે કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A recipe card lists the steps in order, with notes like "if the dough is dry, add water". Anyone can follow it and get the same dish. A script is a recipe for the computer.',
        gu: 'Recipe card માં પગલાં ક્રમમાં હોય છે, સાથે "લોટ સૂકો લાગે તો પાણી ઉમેરો" જેવી નોંધ. કોઈ પણ તે પાળીને એ જ વાનગી બનાવી શકે. Script એ computer માટેની recipe છે.',
      },
    },
    { type: 'h', text: { en: 'Building blocks', gu: 'મુખ્ય ભાગો' } },
    {
      type: 'table',
      head: [
        { en: 'Syntax', gu: 'Syntax' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`#!/usr/bin/env bash`', gu: '`#!/usr/bin/env bash`' }, { en: 'First line (**shebang**). Says Bash should run the file.', gu: 'પહેલી line (**shebang**). File Bash થી ચલાવવાનું કહે છે.' }],
        [{ en: '`$1`, `$#`', gu: '`$1`, `$#`' }, { en: 'First argument, and number of arguments.', gu: 'પહેલો argument, અને arguments ની સંખ્યા.' }],
        [{ en: '`$(command)`', gu: '`$(command)`' }, { en: 'Use the output of a command as a value.', gu: 'Command ના output ને value તરીકે વાપરો.' }],
        [{ en: '`$?`', gu: '`$?`' }, { en: 'Exit code of the last command. 0 means success.', gu: 'છેલ્લા command નો exit code. 0 એટલે સફળ.' }],
        [{ en: '`[[ ... ]]`', gu: '`[[ ... ]]`' }, { en: 'Test a condition.', gu: 'Condition તપાસો.' }],
        [{ en: '`set -euo pipefail`', gu: '`set -euo pipefail`' }, { en: 'Stop on errors, unset variables and failed pipes.', gu: 'Error, set ન થયેલા variable અને નિષ્ફળ pipe પર અટકો.' }],
      ],
    },
    { type: 'h', text: { en: 'How to run a script', gu: 'Script કેવી રીતે ચલાવવી' } },
    {
      type: 'list',
      items: [
        { en: 'Run `bash myscript.sh`, or make it executable with `chmod +x myscript.sh` and run `./myscript.sh`.', gu: '`bash myscript.sh` ચલાવો, અથવા `chmod +x myscript.sh` થી executable બનાવીને `./myscript.sh` ચલાવો.' },
        { en: 'Use `bash -n myscript.sh` to check the syntax without running it.', gu: 'ચલાવ્યા વગર syntax તપાસવા `bash -n myscript.sh` વાપરો.' },
        { en: 'Use `bash -x myscript.sh` to print every command as it runs. It helps in debugging.', gu: 'દરેક command ચાલે તેમ print કરવા `bash -x myscript.sh` વાપરો. Debugging માં મદદ થાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Bash is great for gluing commands together. When you need complex data structures or heavy logic, write a C# program instead.',
        gu: 'Commands જોડવા માટે Bash ઉત્તમ છે. જટિલ data structures કે ભારે logic જોઈએ ત્યારે C# program લખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Not quoting variables. Write `"$file"`, or a name with spaces breaks into pieces.', gu: 'Variables ને quotes ન કરવા. `"$file"` લખો, નહીં તો space વાળું નામ ટુકડા થઈ જાય છે.' },
        { en: 'Forgetting spaces inside `[[ ]]`. `[[$a == 1]]` is an error.', gu: '`[[ ]]` ની અંદર space ભૂલવી. `[[$a == 1]]` error છે.' },
        { en: 'Saving the file with Windows line endings (CRLF). Linux then reports strange `\\r` errors.', gu: 'File ને Windows ના line endings (CRLF) સાથે સાચવવી. પછી Linux વિચિત્ર `\\r` errors આપે છે.' },
        { en: 'Using `rm -rf "$dir/"` when `dir` may be empty. Check the variable first.', gu: '`dir` ખાલી હોઈ શકે ત્યારે `rm -rf "$dir/"` વાપરવું. પહેલાં variable તપાસો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A first script', gu: 'ઉદાહરણ 1: પહેલી script' } },
    {
      type: 'p',
      text: {
        en: 'It greets the name given as the first argument.',
        gu: 'તે પહેલા argument તરીકે આપેલા નામને આવકારે છે.',
      },
    },
    {
      type: 'code',
      code: `cat > hello.sh <<'EOF'
#!/usr/bin/env bash
name="\${1:-friend}"
echo "Hello, $name"
EOF

bash hello.sh Meera
bash hello.sh`,
      output: `Hello, Meera
Hello, friend`,
    },
    { type: 'h', text: { en: 'Example 2: A condition', gu: 'ઉદાહરણ 2: Condition' } },
    {
      type: 'p',
      text: {
        en: '`-f` is true when a file exists. `-s` is true when it is not empty.',
        gu: 'File હોય તો `-f` true થાય છે. તે ખાલી ન હોય તો `-s` true થાય છે.',
      },
    },
    {
      type: 'code',
      code: `file="notes.txt"
touch "$file"

if [[ ! -f "$file" ]]; then
  echo "missing"
elif [[ -s "$file" ]]; then
  echo "has content"
else
  echo "empty"
fi`,
      output: `empty`,
    },
    { type: 'h', text: { en: 'Example 3: Loop over files', gu: 'ઉદાહરણ 3: Files પર loop' } },
    {
      type: 'p',
      text: {
        en: '`*.log` expands to all matching names. We count the lines of each file and keep a total.',
        gu: '`*.log` મેળ ખાતા બધા નામમાં ફેરવાય છે. આપણે દરેક file ની lines ગણીને કુલ રાખીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `printf 'a\\nb\\n' > api.log
printf 'c\\n' > web.log

total=0
for file in *.log; do
  lines=$(wc -l < "$file")
  echo "$file: $lines"
  total=$((total + lines))
done
echo "total: $total"`,
      output: `api.log: 2
web.log: 1
total: 3`,
    },
    { type: 'h', text: { en: 'Example 4: Functions and exit codes', gu: 'ઉદાહરણ 4: Functions અને exit codes' } },
    {
      type: 'p',
      text: {
        en: 'A function reads its arguments as `$1`, `$2`. `return 0` means success, so it can be used directly in `if`.',
        gu: 'Function પોતાના arguments `$1`, `$2` તરીકે વાંચે છે. `return 0` એટલે સફળ, તેથી તે સીધું `if` માં વપરાય.',
      },
    },
    {
      type: 'code',
      code: `is_port() {
  [[ "$1" =~ ^[0-9]+$ ]] && (( $1 >= 1 && $1 <= 65535 ))
}

for value in 8080 70000 abc; do
  if is_port "$value"; then
    echo "$value is a valid port"
  else
    echo "$value is not valid"
  fi
done`,
      output: `8080 is a valid port
70000 is not valid
abc is not valid`,
    },
    { type: 'h', text: { en: 'Example 5: A backup script', gu: 'ઉદાહરણ 5: Backup script' } },
    {
      type: 'p',
      text: {
        en: 'A realistic script: it checks its input, makes a dated archive and keeps only the newest 7.',
        gu: 'એક વાસ્તવિક script: તે input તપાસે છે, તારીખ વાળું archive બનાવે છે અને ફક્ત નવા 7 રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `#!/usr/bin/env bash
set -euo pipefail

source_dir="\${1:?usage: backup.sh <source-folder> <backup-folder>}"
backup_dir="\${2:?usage: backup.sh <source-folder> <backup-folder>}"

if [[ ! -d "$source_dir" ]]; then
  echo "no such folder: $source_dir" >&2
  exit 1
fi

mkdir -p "$backup_dir"
archive="$backup_dir/backup-$(date +%Y%m%d-%H%M%S).tar.gz"

tar -czf "$archive" -C "$source_dir" .
echo "created $archive"

ls -1t "$backup_dir"/backup-*.tar.gz | tail -n +8 | xargs -r rm --`,
    },
    {
      type: 'list',
      items: [
        { en: '`${1:?message}` stops with the message if the argument is missing.', gu: 'Argument ન હોય તો `${1:?message}` message બતાવીને અટકે છે.' },
        { en: '`>&2` sends the error text to stderr.', gu: '`>&2` error text ને stderr માં મોકલે છે.' },
        { en: '`tail -n +8` gives everything from the 8th newest file onwards, and those are deleted.', gu: '`tail -n +8` 8મી નવી file થી આગળની બધી આપે છે, અને તે delete થાય છે.' },
      ],
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-grep',
  title: { en: 'grep', gu: 'grep (લખાણ શોધવું)' },
  summary: { en: 'Find the lines that contain a word or pattern, in one file or many.', gu: 'એક કે ઘણી files માં શબ્દ કે pattern વાળી lines શોધો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`grep` reads text line by line and prints the lines that **match** a pattern. The pattern can be a simple word or a **regular expression**.',
        gu: '`grep` લખાણને line પ્રમાણે વાંચે છે અને pattern સાથે **match** થતી lines છાપે છે. Pattern સાદો શબ્દ કે **regular expression** હોઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Searching thousands of log lines or source files by eye is impossible. `grep` finds the error, the setting or the method name in a second.',
        gu: 'હજારો log lines કે source files આંખથી શોધવી અશક્ય છે. `grep` error, setting કે method નું નામ એક ક્ષણમાં શોધે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like running your finger down an attendance register and reading aloud only the rows that say "absent".',
        gu: 'હાજરી પત્રક પર આંગળી ફેરવીને ફક્ત "ગેરહાજર" લખેલી lines વાંચવા જેવું છે.',
      },
    },
    { type: 'h', text: { en: 'Useful options', gu: 'ઉપયોગી options' } },
    {
      type: 'table',
      head: [
        { en: 'Option', gu: 'Option' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`-i`', gu: '`-i`' }, { en: 'Ignore capital and small letters.', gu: 'Capital-small નો ફરક અવગણો.' }],
        [{ en: '`-n`', gu: '`-n`' }, { en: 'Show line numbers.', gu: 'Line નંબર બતાવો.' }],
        [{ en: '`-v`', gu: '`-v`' }, { en: 'Show lines that do **not** match.', gu: 'Match **ન** થતી lines બતાવો.' }],
        [{ en: '`-c`', gu: '`-c`' }, { en: 'Count matching lines.', gu: 'Match થતી lines ગણો.' }],
        [{ en: '`-r`', gu: '`-r`' }, { en: 'Search inside all files of a folder.', gu: 'Folder ની બધી files માં શોધો.' }],
        [{ en: '`-l`', gu: '`-l`' }, { en: 'Show only file names.', gu: 'ફક્ત file નાં નામ બતાવો.' }],
        [{ en: '`-E`', gu: '`-E`' }, { en: 'Extended patterns such as `a|b` and `+`.', gu: '`a|b` અને `+` જેવા extended patterns.' }],
        [{ en: '`-A 2`, `-B 2`', gu: '`-A 2`, `-B 2`' }, { en: 'Also show 2 lines after or before.', gu: 'પછીની કે પહેલાંની 2 lines પણ બતાવો.' }],
      ],
    },
    { type: 'h', text: { en: 'Small pattern symbols', gu: 'Pattern ના નાનાં ચિહ્નો' } },
    {
      type: 'list',
      items: [
        { en: '`^` means start of the line and `$` means end of the line.', gu: '`^` એટલે line ની શરૂઆત અને `$` એટલે line નો અંત.' },
        { en: '`.` means any one character and `[0-9]` means any one digit.', gu: '`.` એટલે કોઈ પણ એક અક્ષર અને `[0-9]` એટલે કોઈ પણ એક અંક.' },
        { en: '`*` means the previous item zero or more times.', gu: '`*` એટલે આગળની વસ્તુ શૂન્ય કે વધુ વાર.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Not quoting the pattern. The shell may change `*` or split words before `grep` sees them.', gu: 'Pattern ને quotes માં ન મૂકવો. `grep` જુએ તે પહેલાં shell `*` બદલી કે શબ્દો તોડી શકે.' },
        { en: 'Forgetting that `.` matches any character. Use `-F` to search plain text.', gu: '`.` કોઈ પણ અક્ષર સાથે match થાય છે તે ભૂલવું. સાદું લખાણ શોધવા `-F` વાપરો.' },
        { en: 'Forgetting `-r` when searching a folder.', gu: 'Folder શોધતી વખતે `-r` ભૂલી જવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Find a word', gu: 'ઉદાહરણ 1: શબ્દ શોધો' } },
    {
      type: 'p',
      text: {
        en: 'By default the search is case sensitive. `-i` accepts any case.',
        gu: 'સામાન્ય રીતે શોધ case sensitive હોય છે. `-i` કોઈ પણ case સ્વીકારે છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/grep1
cd ~/practice/grep1
printf '%s\\n' "Mango juice" "apple pie" "mango shake" "Banana" > menu.txt

grep "mango" menu.txt
echo "--- ignore case ---"
grep -i "mango" menu.txt`,
      output: `mango shake
--- ignore case ---
Mango juice
mango shake`,
    },
    { type: 'h', text: { en: 'Example 2: Numbers, counts and the opposite', gu: 'ઉદાહરણ 2: નંબર, ગણતરી અને ઊલટું' } },
    {
      type: 'p',
      text: {
        en: 'Use the same file to see `-n`, `-c` and `-v`.',
        gu: 'એ જ file પર `-n`, `-c` અને `-v` જુઓ.',
      },
    },
    {
      type: 'code',
      code: `grep -n -i "mango" menu.txt
grep -c -i "mango" menu.txt
grep -v -i "mango" menu.txt`,
      output: `1:Mango juice
3:mango shake
2
apple pie
Banana`,
    },
    { type: 'h', text: { en: 'Example 3: Skip comments in a config file', gu: 'ઉદાહરણ 3: Config file ની comments છોડો' } },
    {
      type: 'p',
      text: {
        en: 'The pattern `^#|^$` matches lines that start with `#` or are empty. With `-v` only the real settings remain.',
        gu: '`^#|^$` pattern `#` થી શરૂ થતી કે ખાલી lines સાથે match થાય છે. `-v` સાથે ફક્ત સાચી settings બાકી રહે છે.',
      },
    },
    {
      type: 'code',
      code: `printf '%s\\n' "# server settings" "port=8080" "" "# limits" "workers=4" > app.conf

grep -Ev '^#|^$' app.conf`,
      output: `port=8080
workers=4`,
    },
    { type: 'h', text: { en: 'Example 4: Search a whole project', gu: 'ઉદાહરણ 4: આખા project માં શોધો' } },
    {
      type: 'p',
      text: {
        en: 'Find every `TODO` in the source folder. `-r` goes into subfolders and `--include` limits the file type.',
        gu: 'Source folder માં દરેક `TODO` શોધો. `-r` subfolders માં જાય છે અને `--include` file નો પ્રકાર મર્યાદિત કરે છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p src/api
echo "// TODO: validate input" > src/api/Order.cs
echo "// TODO: add tests"      > src/Cart.cs
echo "TODO list"               > src/notes.md

grep -rn --include='*.cs' "TODO" src | sort`,
      output: `src/Cart.cs:1:// TODO: add tests
src/api/Order.cs:1:// TODO: validate input`,
    },
    { type: 'h', text: { en: 'Example 5: Which IP causes most login failures?', gu: 'ઉદાહરણ 5: કયો IP સૌથી વધુ login fail કરે છે?' } },
    {
      type: 'p',
      text: {
        en: 'A realistic security check: keep the failed lines, cut out only the IP address with `-o`, then count each one.',
        gu: 'એક વાસ્તવિક security તપાસ: fail થયેલી lines રાખો, `-o` થી ફક્ત IP address કાઢો, પછી દરેકને ગણો.',
      },
    },
    {
      type: 'code',
      code: `printf '%s\\n' \\
  "FAILED login from 192.0.2.10" \\
  "OK login from 192.0.2.25" \\
  "FAILED login from 192.0.2.44" \\
  "FAILED login from 192.0.2.10" \\
  "FAILED login from 192.0.2.10" > auth.log

grep "FAILED" auth.log \\
  | grep -oE '[0-9]+(\\.[0-9]+){3}' \\
  | sort | uniq -c | sort -rn \\
  | awk '{print $2, $1}'`,
      output: `192.0.2.10 3
192.0.2.44 1`,
    },
    {
      type: 'list',
      items: [
        { en: 'Each `|` passes the output of one command to the next.', gu: 'દરેક `|` એક command નું output પછીના command ને આપે છે.' },
        { en: '`uniq -c` counts only neighbouring lines, so we `sort` first.', gu: '`uniq -c` ફક્ત બાજુ-બાજુની lines ગણે છે, એટલે પહેલાં `sort` કરીએ છીએ.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Build a long pipeline one step at a time and check the output after each step.',
        gu: 'લાંબી pipeline એક-એક પગલે બનાવો અને દરેક પગલા પછી output તપાસો.',
      },
    },
  ],
  questions: [],
};

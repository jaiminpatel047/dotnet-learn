import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-find',
  title: { en: 'find', gu: 'find (files શોધવી)' },
  summary: { en: 'Search for files by name, type, size or age and act on them.', gu: 'નામ, પ્રકાર, size કે ઉંમર પ્રમાણે files શોધો અને તેમના પર કામ કરો.' },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`find` walks through a folder and all its subfolders and prints every item that passes your **tests**. `grep` searches inside files, while `find` searches for the files themselves.',
        gu: '`find` folder અને તેના બધા subfolders માં ફરે છે અને તમારા **tests** પાસ કરતી દરેક વસ્તુ છાપે છે. `grep` files ની અંદર શોધે છે, જ્યારે `find` files ને જ શોધે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'You may need the config file whose folder you forgot, all logs older than a week, or the large files filling a disk.',
        gu: 'ક્યાં છે તે ભૂલી ગયેલી config file, એક અઠવાડિયાથી જૂના બધા logs, કે disk ભરી દેતી મોટી files શોધવી પડી શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like asking a librarian to check every shelf and bring all books that are about cooking, bigger than 300 pages and added last month.',
        gu: 'Librarian ને દરેક shelf તપાસીને રસોઈની, 300 પાનાથી મોટી અને ગયા મહિને આવેલી બધી books લાવવાનું કહેવા જેવું છે.',
      },
    },
    { type: 'h', text: { en: 'How a find command is built', gu: 'find command કેવી રીતે બને છે' } },
    {
      type: 'p',
      text: {
        en: 'The order is: `find` **where** then **tests** then **action**. For example `find /var/log -name "*.log" -print`. If you give no action, the result is printed.',
        gu: 'ક્રમ આ છે: `find` **ક્યાં**, પછી **tests**, પછી **action**. જેમ કે `find /var/log -name "*.log" -print`. Action ન આપો તો પરિણામ છપાય છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Test or action', gu: 'Test કે action' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`-name "*.txt"`', gu: '`-name "*.txt"`' }, { en: 'Match the file name. `-iname` ignores case.', gu: 'File નું નામ match કરે. `-iname` case અવગણે.' }],
        [{ en: '`-type f` / `-type d`', gu: '`-type f` / `-type d`' }, { en: 'Only files, or only folders.', gu: 'ફક્ત files, અથવા ફક્ત folders.' }],
        [{ en: '`-size +100M`', gu: '`-size +100M`' }, { en: 'Bigger than 100 MB.', gu: '100 MB થી મોટી.' }],
        [{ en: '`-mtime +7`', gu: '`-mtime +7`' }, { en: 'Changed more than 7 full days ago.', gu: '7 પૂરા દિવસથી પહેલાં બદલાયેલી.' }],
        [{ en: '`-maxdepth 1`', gu: '`-maxdepth 1`' }, { en: 'Do not go into subfolders.', gu: 'Subfolders માં ન જાય.' }],
        [{ en: '`-exec cmd {} +`', gu: '`-exec cmd {} +`' }, { en: 'Run a command on the results.', gu: 'પરિણામો પર command ચલાવે.' }],
        [{ en: '`-delete`', gu: '`-delete`' }, { en: 'Delete the results. Permanent.', gu: 'પરિણામો delete કરે. કાયમ માટે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `-name *.log` without quotes. The shell expands it before `find` runs.', gu: 'Quotes વગર `-name *.log` લખવું. `find` ચાલે તે પહેલાં shell તેને ખોલી નાખે છે.' },
        { en: 'Putting `-delete` first. `find` reads from left to right, so it deletes before testing. Keep it **last**.', gu: '`-delete` પહેલાં મૂકવું. `find` ડાબેથી જમણે વાંચે છે, એટલે test પહેલાં જ delete થાય. તેને **છેલ્લે** રાખો.' },
        { en: 'Deleting without first running the same command without `-delete`.', gu: '`-delete` વગર એ જ command પહેલાં ચલાવ્યા વગર delete કરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Find by name', gu: 'ઉદાહરણ 1: નામથી શોધો' } },
    {
      type: 'p',
      text: {
        en: 'We make a small project and look for all `.json` files. `sort` keeps the order steady.',
        gu: 'આપણે નાનો project બનાવીને બધી `.json` files શોધીએ છીએ. `sort` ક્રમ સ્થિર રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/find1/app/config ~/practice/find1/app/logs
cd ~/practice/find1
touch app/package.json app/config/db.json app/config/App.JSON app/logs/api.log

find app -name "*.json" | sort
echo "--- any case ---"
find app -iname "*.json" | sort`,
      output: `app/config/db.json
app/package.json
--- any case ---
app/config/App.JSON
app/config/db.json
app/package.json`,
    },
    { type: 'h', text: { en: 'Example 2: Only folders or only files', gu: 'ઉદાહરણ 2: ફક્ત folders કે ફક્ત files' } },
    {
      type: 'p',
      text: {
        en: '`-mindepth 1` leaves out the starting folder itself.',
        gu: '`-mindepth 1` શરૂઆતના folder ને જ છોડી દે છે.',
      },
    },
    {
      type: 'code',
      code: `find app -mindepth 1 -type d | sort
echo "--- files at top level only ---"
find app -maxdepth 1 -type f`,
      output: `app/config
app/logs
--- files at top level only ---
app/package.json`,
    },
    { type: 'h', text: { en: 'Example 3: Find large files', gu: 'ઉદાહરણ 3: મોટી files શોધો' } },
    {
      type: 'p',
      text: {
        en: '`-size +1k` means bigger than 1 KiB. Use `M` or `G` for big searches.',
        gu: '`-size +1k` એટલે 1 KiB થી મોટી. મોટી શોધ માટે `M` કે `G` વાપરો.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p data
head -c 5000 /dev/zero > data/big.bin
head -c 200  /dev/zero > data/small.bin

find data -type f -size +1k`,
      output: `data/big.bin`,
    },
    { type: 'h', text: { en: 'Example 4: Run a command on the results', gu: 'ઉદાહરણ 4: પરિણામો પર command ચલાવો' } },
    {
      type: 'p',
      text: {
        en: '`{}` stands for the found files and `+` gives many of them to one command. Here we search for text only inside `.conf` files.',
        gu: '`{}` એટલે મળેલી files અને `+` ઘણી files એક જ command ને આપે છે. અહીં ફક્ત `.conf` files ની અંદર લખાણ શોધીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p etc-demo
echo "port=80"   > etc-demo/web.conf
echo "port=5432" > etc-demo/db.conf
echo "port=9999" > etc-demo/notes.txt

find etc-demo -name "*.conf" -exec grep -H "port" {} + | sort`,
      output: `etc-demo/db.conf:port=5432
etc-demo/web.conf:port=80`,
    },
    { type: 'h', text: { en: 'Example 5: Clean up old logs safely', gu: 'ઉદાહરણ 5: જૂના logs સલામત રીતે સાફ કરો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: delete `.log` files older than 7 days. First list them, check the list, and only then add `-delete`.',
        gu: 'એક વાસ્તવિક કામ: 7 દિવસથી જૂની `.log` files delete કરો. પહેલાં list કરો, યાદી તપાસો, અને પછી જ `-delete` ઉમેરો.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p logs
touch -d "30 days ago" logs/old1.log logs/old2.log logs/old.txt
touch logs/today.log

# step 1: look
find logs -type f -name "*.log" -mtime +7 | sort

# step 2: delete the same set
find logs -type f -name "*.log" -mtime +7 -delete
ls -1 logs`,
      output: `logs/old1.log
logs/old2.log
old.txt
today.log`,
    },
    {
      type: 'tip',
      text: {
        en: 'Searching from `/` shows many `Permission denied` messages. Start from the smallest folder you can.',
        gu: '`/` થી શોધવાથી ઘણા `Permission denied` messages આવે છે. શક્ય તેટલા નાના folder થી શરૂ કરો.',
      },
    },
  ],
  questions: [],
};

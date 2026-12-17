import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-create',
  title: { en: 'mkdir and touch', gu: 'mkdir અને touch' },
  summary: { en: 'Create folders and empty files from the terminal.', gu: 'Terminal થી folders અને ખાલી files બનાવો.' },
  difficulty: 'Easy',
  minutes: 10,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`mkdir` (make directory) creates a new folder. `touch` creates an empty file, or, if the file already exists, only updates its **modified time**.',
        gu: '`mkdir` (make directory) નવું folder બનાવે છે. `touch` ખાલી file બનાવે છે, અથવા file પહેલેથી હોય તો ફક્ત તેનો **modified time** બદલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેમની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Every new project needs a folder structure and some starting files. In scripts, these commands set up the places where output, logs and backups will go.',
        gu: 'દરેક નવા project ને folder ની રચના અને થોડી શરૂઆતની files જોઈએ. Scripts માં આ commands output, logs અને backups માટેની જગ્યા તૈયાર કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '`mkdir` is making a new folder in your file cabinet. `touch` is putting a blank page in it, or stamping today on a page that is already there.',
        gu: '`mkdir` એટલે કબાટમાં નવી file-folder બનાવવી. `touch` એટલે તેમાં કોરો કાગળ મૂકવો, અથવા હાજર કાગળ પર આજની તારીખનો stamp મારવો.',
      },
    },
    { type: 'h', text: { en: 'Useful forms', gu: 'ઉપયોગી સ્વરૂપો' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`mkdir reports`', gu: '`mkdir reports`' }, { en: 'Creates one folder.', gu: 'એક folder બનાવે છે.' }],
        [{ en: '`mkdir -p a/b/c`', gu: '`mkdir -p a/b/c`' }, { en: 'Creates all missing parent folders. No error if they exist.', gu: 'ખૂટતા બધા parent folders બનાવે છે. પહેલેથી હોય તો error નથી.' }],
        [{ en: '`mkdir -v name`', gu: '`mkdir -v name`' }, { en: 'Prints what was created.', gu: 'શું બન્યું તે છાપે છે.' }],
        [{ en: '`touch a.txt b.txt`', gu: '`touch a.txt b.txt`' }, { en: 'Creates several empty files.', gu: 'એક સાથે ઘણી ખાલી files બનાવે છે.' }],
        [{ en: '`touch -d "2026-01-01" a.txt`', gu: '`touch -d "2026-01-01" a.txt`' }, { en: 'Sets a chosen modified time.', gu: 'પસંદ કરેલો modified time મૂકે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'Brace expansion', gu: 'Brace expansion' } },
    {
      type: 'p',
      text: {
        en: 'The shell can write many names for you. `file{1,2,3}.txt` becomes three names, and `{1..5}` becomes the numbers 1 to 5. This is done by **Bash**, before the command runs.',
        gu: 'Shell તમારા માટે ઘણાં નામ લખી શકે છે. `file{1,2,3}.txt` ત્રણ નામ બને છે, અને `{1..5}` 1 થી 5 સંખ્યા બને છે. આ કામ command ચાલતાં પહેલાં **Bash** કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '`mkdir a/b/c` fails when `a` does not exist. Add `-p`.', gu: '`a` ન હોય તો `mkdir a/b/c` fail થાય છે. `-p` ઉમેરો.' },
        { en: '`mkdir My Project` makes two folders. Use quotes: `mkdir "My Project"`.', gu: '`mkdir My Project` બે folders બનાવે છે. Quotes વાપરો: `mkdir "My Project"`.' },
        { en: 'Thinking `touch` empties a file. It does not change the content.', gu: '`touch` file ખાલી કરે છે એમ માનવું. તે content બદલતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One folder and one file', gu: 'ઉદાહરણ 1: એક folder અને એક file' } },
    {
      type: 'p',
      text: {
        en: 'Make a folder, go inside and create an empty file.',
        gu: 'Folder બનાવો, અંદર જાઓ અને ખાલી file બનાવો.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/make1
cd ~/practice/make1
mkdir notes
touch notes/todo.txt

ls -1 notes
wc -c < notes/todo.txt     # size in bytes`,
      output: `todo.txt
0`,
    },
    { type: 'h', text: { en: 'Example 2: Nested folders with -p', gu: 'ઉદાહરણ 2: -p થી અંદર-અંદર folders' } },
    {
      type: 'p',
      text: {
        en: '`-v` shows each folder as it is created.',
        gu: '`-v` દરેક folder બને તેમ બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/make2
cd ~/practice/make2
mkdir -pv school/class10/maths`,
      output: `mkdir: created directory 'school'
mkdir: created directory 'school/class10'
mkdir: created directory 'school/class10/maths'`,
    },
    { type: 'h', text: { en: 'Example 3: Many names at once', gu: 'ઉદાહરણ 3: એક સાથે ઘણાં નામ' } },
    {
      type: 'p',
      text: {
        en: 'Use braces to create a set of numbered files and month folders.',
        gu: 'Braces થી નંબર વાળી files અને મહિનાના folders બનાવો.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/make3
cd ~/practice/make3
touch day{1..3}.log
mkdir {jan,feb,mar}

ls -1`,
      output: `day1.log
day2.log
day3.log
feb
jan
mar`,
    },
    { type: 'h', text: { en: 'Example 4: touch changes only the time', gu: 'ઉદાહરણ 4: touch ફક્ત time બદલે છે' } },
    {
      type: 'p',
      text: {
        en: 'We give a file an old date, then touch it. The text inside stays the same, but the date becomes new.',
        gu: 'આપણે file ને જૂની તારીખ આપીએ છીએ, પછી touch કરીએ છીએ. અંદરનું લખાણ એ જ રહે છે, પણ તારીખ નવી થાય છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/make4
cd ~/practice/make4
echo "important data" > data.txt

touch -d "2020-01-01 10:00" data.txt
date -r data.txt +%Y

touch data.txt
cat data.txt
[ "$(date -r data.txt +%Y)" != "2020" ] && echo "time updated"`,
      output: `2020
important data
time updated`,
    },
    { type: 'h', text: { en: 'Example 5: Start a project skeleton', gu: 'ઉદાહરણ 5: Project નો ઢાંચો બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: create the folders and first files of a small web API project in two lines.',
        gu: 'એક વાસ્તવિક કામ: નાના web API project ના folders અને પહેલી files બે lines માં બનાવો.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/make5
cd ~/practice/make5
mkdir -p shop-api/{src,tests,docs,logs}
touch shop-api/{README.md,.gitignore} shop-api/logs/.gitkeep

find shop-api | sort`,
      output: `shop-api
shop-api/.gitignore
shop-api/README.md
shop-api/docs
shop-api/logs
shop-api/logs/.gitkeep
shop-api/src
shop-api/tests`,
    },
    {
      type: 'tip',
      text: {
        en: 'In scripts, prefer `mkdir -p`. The script can then run many times without failing.',
        gu: 'Scripts માં `mkdir -p` વાપરો. પછી script ઘણી વાર ચલાવો તો પણ fail નથી થતી.',
      },
    },
  ],
  questions: [],
};

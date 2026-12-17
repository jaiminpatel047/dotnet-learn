import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-navigation',
  title: { en: 'ls, cd, pwd', gu: 'ls, cd, pwd (ફરવું અને જોવું)' },
  summary: { en: 'Move between folders in the terminal and see what is inside them.', gu: 'Terminal માં folders વચ્ચે ફરો અને તેમાં શું છે તે જુઓ.' },
  difficulty: 'Easy',
  minutes: 12,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'The **terminal** is always standing inside one folder, called the **current working directory**. `pwd` tells you where you are, `ls` shows what is there, and `cd` takes you somewhere else.',
        gu: '**Terminal** હંમેશા કોઈ એક folder માં ઊભું હોય છે, જેને **current working directory** કહે છે. `pwd` બતાવે છે કે તમે ક્યાં છો, `ls` ત્યાં શું છે તે બતાવે છે, અને `cd` તમને બીજે લઈ જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેમની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Most servers have no mouse and no windows. These three commands are how you look around. They also protect you: check your location before you change or delete anything.',
        gu: 'મોટા ભાગના servers માં mouse કે windows હોતા નથી. આ ત્રણ commands થી જ તમે આસપાસ જુઓ છો. તે તમને બચાવે પણ છે: કંઈ બદલતાં કે delete કરતાં પહેલાં તમે ક્યાં છો તે તપાસો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You are in a large building. `pwd` is reading the room number on the door, `ls` is looking around the room, and `cd` is walking through a door into another room.',
        gu: 'તમે એક મોટા મકાનમાં છો. `pwd` એટલે દરવાજા પરનો room number વાંચવો, `ls` એટલે room માં આસપાસ જોવું, અને `cd` એટલે દરવાજામાંથી બીજા room માં જવું.',
      },
    },
    { type: 'h', text: { en: 'Useful forms', gu: 'ઉપયોગી સ્વરૂપો' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`cd folder`', gu: '`cd folder`' }, { en: 'Go into a folder.', gu: 'Folder ની અંદર જાઓ.' }],
        [{ en: '`cd ..`', gu: '`cd ..`' }, { en: 'Go one level up.', gu: 'એક level ઉપર જાઓ.' }],
        [{ en: '`cd` or `cd ~`', gu: '`cd` અથવા `cd ~`' }, { en: 'Go to your home folder.', gu: 'તમારા home folder માં જાઓ.' }],
        [{ en: '`cd -`', gu: '`cd -`' }, { en: 'Go back to the previous folder.', gu: 'અગાઉના folder માં પાછા જાઓ.' }],
        [{ en: '`ls -l`', gu: '`ls -l`' }, { en: 'Long list with permissions, owner, size and date.', gu: 'Permissions, owner, size અને date સાથેની લાંબી યાદી.' }],
        [{ en: '`ls -a`', gu: '`ls -a`' }, { en: 'Also show hidden files, whose names start with a dot.', gu: 'Hidden files પણ બતાવો, જેમનાં નામ dot થી શરૂ થાય છે.' }],
        [{ en: '`ls -lh`', gu: '`ls -lh`' }, { en: 'Long list with easy sizes like K, M and G.', gu: 'K, M, G જેવા સહેલા sizes સાથે લાંબી યાદી.' }],
        [{ en: '`ls -t`', gu: '`ls -t`' }, { en: 'Newest files first.', gu: 'સૌથી નવી files પહેલાં.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Press the `Tab` key to complete a file or folder name. It saves typing and avoids spelling mistakes.',
        gu: 'File કે folder નું નામ પૂરું કરવા `Tab` key દબાવો. Typing બચે છે અને spelling ની ભૂલ થતી નથી.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `cd..` without a space. Linux needs `cd ..`.', gu: 'Space વગર `cd..` લખવું. Linux માં `cd ..` જોઈએ.' },
        { en: 'A folder name with a space must be in quotes: `cd "My Files"`.', gu: 'Space વાળું folder નામ quotes માં લખવું પડે: `cd "My Files"`.' },
        { en: 'Using Windows back slashes. Linux paths use `/`.', gu: 'Windows ના back slash વાપરવા. Linux paths માં `/` વપરાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Where am I?', gu: 'ઉદાહરણ 1: હું ક્યાં છું?' } },
    {
      type: 'p',
      text: {
        en: 'Start in a new practice folder and ask for its name. Your home path will be different, so this output is a sample for user `asha`.',
        gu: 'નવા practice folder થી શરૂ કરો અને તેનું નામ પૂછો. તમારો home path અલગ હશે, એટલે આ output user `asha` માટેનો sample છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/nav
cd ~/practice/nav
pwd`,
      output: `/home/asha/practice/nav`,
    },
    { type: 'h', text: { en: 'Example 2: List files and hidden files', gu: 'ઉદાહરણ 2: Files અને hidden files જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'We create three items, one of them hidden. `-1` prints one name per line.',
        gu: 'આપણે ત્રણ items બનાવીએ છીએ, તેમાંથી એક hidden. `-1` દરેક line પર એક નામ છાપે છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/nav2/photos
cd ~/practice/nav2
touch notes.txt .env

ls -1
echo "--- with hidden ---"
ls -1A`,
      output: `notes.txt
photos
--- with hidden ---
.env
notes.txt
photos`,
    },
    {
      type: 'p',
      text: {
        en: '`-a` also shows `.` and `..`. `-A` shows hidden files but leaves those two out.',
        gu: '`-a` માં `.` અને `..` પણ દેખાય છે. `-A` hidden files બતાવે છે પણ આ બે છોડી દે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Go down, up and back', gu: 'ઉદાહરણ 3: નીચે, ઉપર અને પાછા જાઓ' } },
    {
      type: 'p',
      text: {
        en: '`basename "$PWD"` prints only the last part of the current path, which makes each step easy to see.',
        gu: '`basename "$PWD"` અત્યારના path નો છેલ્લો ભાગ જ છાપે છે, એટલે દરેક પગલું સ્પષ્ટ દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/shop/src/api
cd ~/practice/shop
basename "$PWD"
cd src/api
basename "$PWD"
cd ..
basename "$PWD"
cd - > /dev/null
basename "$PWD"`,
      output: `shop
api
src
api`,
    },
    { type: 'h', text: { en: 'Example 4: Read the long listing', gu: 'ઉદાહરણ 4: લાંબી યાદી વાંચો' } },
    {
      type: 'p',
      text: {
        en: '`ls -lh` shows details. The first letter tells the type: `d` for a directory and `-` for a normal file. This is a sample; dates and sizes will differ on your machine.',
        gu: '`ls -lh` વિગતો બતાવે છે. પહેલો અક્ષર પ્રકાર બતાવે છે: `d` એટલે directory અને `-` એટલે સામાન્ય file. આ sample છે; તમારા machine માં dates અને sizes અલગ હશે.',
      },
    },
    {
      type: 'code',
      code: `ls -lh`,
      output: `total 12K
drwxr-xr-x 2 asha asha 4.0K Dec 15 10:20 photos
-rw-r--r-- 1 asha asha  220 Dec 15 10:21 notes.txt
-rwxr-xr-x 1 asha asha  512 Dec 15 10:22 backup.sh`,
    },
    {
      type: 'list',
      items: [
        { en: 'Columns: permissions, link count, owner, group, size, date and name.', gu: 'Columns: permissions, link ની સંખ્યા, owner, group, size, date અને નામ.' },
        { en: 'The permission letters are explained in the chmod lesson.', gu: 'Permission ના અક્ષરો chmod ના lesson માં સમજાવ્યા છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Find the newest and biggest logs', gu: 'ઉદાહરણ 5: સૌથી નવા અને મોટા logs શોધો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: an app has a logs folder and you want the biggest file first. `-S` sorts by size. We make files of known sizes to test it.',
        gu: 'એક વાસ્તવિક કામ: app નું logs folder છે અને સૌથી મોટી file પહેલાં જોઈએ છે. `-S` size પ્રમાણે ગોઠવે છે. Test માટે આપણે જાણીતા size ની files બનાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/logs
cd ~/practice/logs
head -c 3000 /dev/zero > api.log
head -c 100  /dev/zero > auth.log
head -c 900  /dev/zero > jobs.log

ls -1S            # biggest first
ls -1S | head -n 1`,
      output: `api.log
jobs.log
auth.log
api.log`,
    },
    {
      type: 'tip',
      text: {
        en: 'Use `ls -lt` to see which file changed last. That is often the log you need during a problem.',
        gu: 'છેલ્લે કઈ file બદલાઈ તે જોવા `ls -lt` વાપરો. Problem વખતે ઘણી વાર એ જ log જોઈએ છે.',
      },
    },
  ],
  questions: [],
};

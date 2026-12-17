import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-disk-usage',
  title: { en: 'df and du', gu: 'df અને du' },
  summary: { en: 'Check how full a disk is with df, and find which folders use the space with du.', gu: 'df થી disk કેટલી ભરાઈ છે તે તપાસો, અને du થી કયા folders જગ્યા વાપરે છે તે શોધો.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`df` (disk free) reports the space of each **filesystem**: total, used and free. `du` (disk usage) adds up the space used by the files and folders you name.',
        gu: '`df` (disk free) દરેક **filesystem** ની જગ્યા બતાવે છે: કુલ, વપરાયેલી અને ખાલી. `du` (disk usage) તમે જણાવેલા files અને folders એ વાપરેલી જગ્યાનો સરવાળો કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'When a disk is full, databases stop writing, deployments fail and logs are lost. First `df` tells you which disk is full, then `du` tells you what is filling it.',
        gu: 'Disk ભરાઈ જાય ત્યારે databases લખવાનું બંધ કરે છે, deployment નિષ્ફળ જાય છે અને logs ખોવાય છે. પહેલાં `df` કહે છે કઈ disk ભરાઈ છે, પછી `du` કહે છે શેનાથી ભરાઈ છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '`df` is looking at how full the whole cupboard is. `du` is opening it and checking how much room each box takes.',
        gu: '`df` એટલે આખું કબાટ કેટલું ભરાયું છે તે જોવું. `du` એટલે કબાટ ખોલીને દરેક ડબ્બો કેટલી જગ્યા રોકે છે તે જોવું.',
      },
    },
    { type: 'h', text: { en: 'Useful options', gu: 'ઉપયોગી options' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`df -h`', gu: '`df -h`' }, { en: 'Sizes in K, M, G instead of blocks.', gu: 'Blocks ને બદલે K, M, G માં size.' }],
        [{ en: '`df -i`', gu: '`df -i`' }, { en: 'Show inodes (the count of files).', gu: 'Inodes બતાવો (files ની સંખ્યા).' }],
        [{ en: '`du -sh folder`', gu: '`du -sh folder`' }, { en: 'One total for the folder.', gu: 'Folder નો એક કુલ આંકડો.' }],
        [{ en: '`du -h --max-depth=1`', gu: '`du -h --max-depth=1`' }, { en: 'Totals one level down.', gu: 'એક level નીચે સુધીના સરવાળા.' }],
        [{ en: '`du -a`', gu: '`du -a`' }, { en: 'List files too, not only folders.', gu: 'ફક્ત folders નહીં, files પણ બતાવો.' }],
        [{ en: '`du -x`', gu: '`du -x`' }, { en: 'Stay on one filesystem.', gu: 'એક જ filesystem પર રહો.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running `du` without `sudo` on system folders. It cannot read some of them, so the total is too small.', gu: 'System folders પર `sudo` વગર `du` ચલાવવું. અમુક folders વાંચી શકાતા નથી, એટલે કુલ આંકડો ઓછો આવે.' },
        { en: 'Using `sort -n` on sizes like `2G` and `900M`. Use `sort -h`.', gu: '`2G` અને `900M` જેવી size પર `sort -n` વાપરવું. `sort -h` વાપરો.' },
        { en: 'Deleting files you do not understand, especially inside database folders.', gu: 'સમજ્યા વગર files delete કરવી, ખાસ કરીને database ના folders માં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The size of a folder', gu: 'ઉદાહરણ 1: Folder ની size' } },
    {
      type: 'p',
      text: {
        en: 'First we make a practice folder with files of known size. `-s` gives one total and `-h` makes it readable. Small differences between systems are normal.',
        gu: 'પહેલાં જાણીતી size ની files વાળું practice folder બનાવીએ. `-s` એક કુલ આંકડો આપે છે અને `-h` તેને વાંચવા લાયક બનાવે છે. અલગ systems વચ્ચે થોડો ફરક સામાન્ય છે.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p shop/logs shop/images shop/src
head -c 3000000 /dev/zero > shop/logs/app.log
head -c 500000  /dev/zero > shop/logs/old.log
head -c 1200000 /dev/zero > shop/images/logo.bin
echo 'Console.WriteLine("hi");' > shop/src/Program.cs

du -sh shop`,
      output: `4.5M	shop`,
    },
    { type: 'h', text: { en: 'Example 2: Which part is the biggest?', gu: 'ઉદાહરણ 2: સૌથી મોટો ભાગ કયો?' } },
    {
      type: 'p',
      text: {
        en: '`--max-depth=1` shows each folder directly inside, and `sort -rh` puts the biggest on top. Then `-a` includes single files.',
        gu: '`--max-depth=1` અંદરનું દરેક folder બતાવે છે, અને `sort -rh` સૌથી મોટું ઉપર મૂકે છે. પછી `-a` થી એક એક file પણ આવે છે.',
      },
    },
    {
      type: 'code',
      code: `du -h --max-depth=1 shop | sort -rh

du -ah shop | sort -rh | head -n 5`,
      output: `4.5M	shop
3.4M	shop/logs
1.2M	shop/images
1.0K	shop/src
4.5M	shop
3.4M	shop/logs
2.9M	shop/logs/app.log
1.2M	shop/images/logo.bin
1.2M	shop/images`,
    },
    { type: 'h', text: { en: 'Example 3: Leave things out and add things up', gu: 'ઉદાહરણ 3: બાદ કરો અને સરવાળો કરો' } },
    {
      type: 'p',
      text: {
        en: '`--exclude` skips matching names. `-c` adds a grand total for the folders you list.',
        gu: '`--exclude` મેળ ખાતા નામ છોડી દે છે. `-c` તમે આપેલા folders નો કુલ સરવાળો ઉમેરે છે.',
      },
    },
    {
      type: 'code',
      code: `du -sh --exclude='*.log' shop

du -sch shop/logs shop/images`,
      output: `1.2M	shop
3.4M	shop/logs
1.2M	shop/images
4.5M	total`,
    },
    {
      type: 'p',
      text: {
        en: '`du` counts the space taken on the disk, in whole blocks. `du --apparent-size` counts the bytes inside the files, so the two can differ, mostly with many tiny files.',
        gu: '`du` disk પર રોકાયેલી જગ્યા આખા blocks માં ગણે છે. `du --apparent-size` files ની અંદરના bytes ગણે છે, એટલે બંને અલગ આવી શકે, ખાસ કરીને ઘણી નાની files હોય ત્યારે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Read df, for space and for inodes', gu: 'ઉદાહરણ 4: df વાંચો, space અને inodes માટે' } },
    {
      type: 'p',
      text: {
        en: 'Every file needs one **inode**. A disk with free space can still refuse new files when all inodes are used, for example by millions of tiny session files. The output is a sample from a Linux server.',
        gu: 'દરેક file ને એક **inode** જોઈએ. ખાલી જગ્યા હોય છતાં બધા inodes વપરાઈ જાય, જેમ કે લાખો નાની session files થી, તો disk નવી file લેતી નથી. આ output Linux server નો નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `df -h / /var
df -i /var`,
      output: `Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        40G   18G   20G  48% /
/dev/sdb1       100G   71G   30G  71% /var
Filesystem      Inodes   IUsed IFree IUse% Mounted on
/dev/sdb1      6553600 6553600     0  100% /var`,
    },
    {
      type: 'p',
      text: {
        en: 'Here `/var` has 30G free but `IUse%` is 100%, so programs get the error "No space left on device".',
        gu: 'અહીં `/var` માં 30G ખાલી છે પણ `IUse%` 100% છે, એટલે programs ને "No space left on device" error મળે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Investigate a full server disk', gu: 'ઉદાહરણ 5: ભરાયેલી server disk ની તપાસ' } },
    {
      type: 'p',
      text: {
        en: 'Go down one level at a time. Sometimes `df` shows much more used space than `du`: a deleted file that a program still holds open keeps its space. The output is a sample from a server where `/var` is on the root disk.',
        gu: 'એક વખતે એક level નીચે જાઓ. ક્યારેક `df` વપરાયેલી જગ્યા `du` કરતાં ઘણી વધારે બતાવે છે: delete થયેલી file કોઈ program એ ખુલ્લી રાખી હોય તો તેની જગ્યા રોકાયેલી રહે છે. Output એવા server નો નમૂનો છે જ્યાં `/var` root disk પર જ છે.',
      },
    },
    {
      type: 'code',
      code: `df -h /                                          # 1. confirm the problem
sudo du -xh --max-depth=1 / 2>/dev/null | sort -rh | head -n 4
sudo du -xh --max-depth=1 /var 2>/dev/null | sort -rh | head -n 3

sudo lsof +L1                                    # 2. deleted but still open
journalctl --disk-usage                          # 3. size of system logs`,
      output: `Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        40G   38G  2.0G  96% /
21G	/
12G	/var
3.1G	/usr
900M	/home
12G	/var
8.0G	/var/log
2.0G	/var/lib
COMMAND  PID  USER  FD  TYPE DEVICE    SIZE/OFF NLINK NODE NAME
dotnet  4211  shop  5w  REG    8,1  18000000000     0 9123 /var/log/shop/app.log (deleted)
Archived and active journals take up 1.2G in the file system.`,
    },
    {
      type: 'list',
      items: [
        { en: 'The space of the deleted file comes back when the program closes it, usually by restarting that service at a safe time.', gu: 'Delete થયેલી file ની જગ્યા program તેને બંધ કરે ત્યારે પાછી આવે છે, સામાન્ય રીતે સલામત સમયે તે service restart કરીને.' },
        { en: 'To stop it from happening again, set up log rotation, for example with `logrotate`.', gu: 'ફરી ન થાય તે માટે log rotation ગોઠવો, જેમ કે `logrotate` થી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Set an alert at about 80% use, so you can act calmly before the disk is full.',
        gu: 'લગભગ 80% વપરાશ પર alert રાખો, જેથી disk ભરાય તે પહેલાં શાંતિથી પગલાં લઈ શકાય.',
      },
    },
  ],
  questions: [],
};

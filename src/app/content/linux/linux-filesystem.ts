import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-filesystem',
  title: { en: 'File System Hierarchy', gu: 'File System Hierarchy (ફોલ્ડરની રચના)' },
  summary: { en: 'Learn where Linux keeps programs, settings, logs and your own files.', gu: 'Linux પ્રોગ્રામ, settings, logs અને તમારી files ક્યાં રાખે છે તે શીખો.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Linux keeps every file in **one single tree**. The top of the tree is called the **root** directory and is written as `/`. There are no drive letters like `C:` or `D:`. A second disk simply appears as a folder somewhere inside this tree.',
        gu: 'Linux દરેક file ને **એક જ tree** માં રાખે છે. Tree ની ટોચને **root** directory કહે છે અને તે `/` લખાય છે. `C:` કે `D:` જેવા drive letters હોતા નથી. બીજી disk આ tree ની અંદર કોઈ folder તરીકે દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Most Linux systems follow the same layout, called the **Filesystem Hierarchy Standard**. When you log in to a new server, you already know that settings are usually in `/etc` and logs are usually in `/var/log`.',
        gu: 'મોટા ભાગની Linux systems એક સરખી રચના અનુસરે છે, જેને **Filesystem Hierarchy Standard** કહે છે. નવા server માં login કરો ત્યારે તમને પહેલેથી ખબર હોય છે કે settings સામાન્ય રીતે `/etc` માં અને logs `/var/log` માં હોય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a big hospital. There is one main gate, and inside it there are fixed places: reception, medicine store, record room and patient wards. A new doctor can find things quickly because every hospital is arranged in a similar way.',
        gu: 'એક મોટી hospital વિચારો. એક મુખ્ય દરવાજો, અને અંદર નક્કી જગ્યાઓ: reception, દવાનો store, record room અને wards. નવા doctor ને વસ્તુઓ ઝડપથી મળે છે કારણ કે દરેક hospital લગભગ એક રીતે ગોઠવાયેલી હોય છે.',
      },
    },
    { type: 'h', text: { en: 'The important directories', gu: 'મહત્વની directories' } },
    {
      type: 'table',
      head: [
        { en: 'Directory', gu: 'Directory' },
        { en: 'What lives there', gu: 'ત્યાં શું હોય છે' },
      ],
      rows: [
        [{ en: '`/home`', gu: '`/home`' }, { en: 'Personal folders of normal users, for example `/home/asha`.', gu: 'સામાન્ય users ના પોતાના folders, જેમ કે `/home/asha`.' }],
        [{ en: '`/root`', gu: '`/root`' }, { en: 'Home folder of the administrator user `root`.', gu: 'Administrator user `root` નું home folder.' }],
        [{ en: '`/etc`', gu: '`/etc`' }, { en: 'System wide configuration files.', gu: 'આખી system ની configuration files.' }],
        [{ en: '`/var`', gu: '`/var`' }, { en: 'Data that keeps changing: logs, caches, databases.', gu: 'સતત બદલાતો data: logs, caches, databases.' }],
        [{ en: '`/tmp`', gu: '`/tmp`' }, { en: 'Temporary files. They may be deleted on restart.', gu: 'Temporary files. Restart વખતે delete થઈ શકે.' }],
        [{ en: '`/usr`', gu: '`/usr`' }, { en: 'Installed programs and libraries, mostly in `/usr/bin` and `/usr/lib`.', gu: 'Install થયેલા programs અને libraries, મોટે ભાગે `/usr/bin` અને `/usr/lib` માં.' }],
        [{ en: '`/opt`', gu: '`/opt`' }, { en: 'Extra software installed as one complete folder.', gu: 'એક આખા folder તરીકે install કરેલું વધારાનું software.' }],
        [{ en: '`/dev`, `/proc`, `/sys`', gu: '`/dev`, `/proc`, `/sys`' }, { en: 'Special virtual folders for devices and live system information.', gu: 'Devices અને system ની ચાલુ માહિતી માટેના ખાસ virtual folders.' }],
      ],
    },
    { type: 'h', text: { en: 'Two kinds of paths', gu: 'બે પ્રકારના paths' } },
    {
      type: 'list',
      items: [
        { en: 'An **absolute path** starts with `/` and works from anywhere, for example `/var/log`.', gu: '**Absolute path** `/` થી શરૂ થાય છે અને ગમે ત્યાંથી કામ કરે છે, જેમ કે `/var/log`.' },
        { en: 'A **relative path** starts from the folder you are in, for example `reports/june.txt`.', gu: '**Relative path** તમે જે folder માં છો ત્યાંથી શરૂ થાય છે, જેમ કે `reports/june.txt`.' },
        { en: '`~` means your home folder, `.` means the current folder and `..` means the parent folder.', gu: '`~` એટલે તમારું home folder, `.` એટલે અત્યારનું folder અને `..` એટલે ઉપરનું folder.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Mixing up `/` (top of the tree) with `/root` (home folder of the root user).', gu: '`/` (tree ની ટોચ) અને `/root` (root user નું home folder) ને એક માનવું.' },
        { en: 'Keeping important work in `/tmp` and losing it later.', gu: 'મહત્વનું કામ `/tmp` માં રાખવું અને પછી ગુમાવવું.' },
        { en: 'Forgetting that names are **case sensitive**: `Notes.txt` and `notes.txt` are two different files.', gu: 'નામ **case sensitive** છે તે ભૂલી જવું: `Notes.txt` અને `notes.txt` બે અલગ files છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A picture of the tree', gu: 'ઉદાહરણ 1: Tree નું ચિત્ર' } },
    {
      type: 'p',
      text: {
        en: 'This small diagram shows how folders sit inside each other. Read it from the top `/` downwards.',
        gu: 'આ નાનું diagram બતાવે છે કે folders એકબીજાની અંદર કેવી રીતે છે. ઉપરના `/` થી નીચે તરફ વાંચો.',
      },
    },
    {
      type: 'code',
      code: `/
├── etc/            settings
├── home/
│   ├── asha/       files of user asha
│   └── ravi/       files of user ravi
├── var/
│   └── log/        log files
├── usr/
│   └── bin/        programs
└── tmp/            temporary files`,
    },
    { type: 'h', text: { en: 'Example 2: Look at the top of the tree', gu: 'ઉદાહરણ 2: Tree ની ટોચ જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`ls /` lists what is directly inside the root directory. The output below is a shortened sample; your system may show a few more or fewer names.',
        gu: '`ls /` root directory ની સીધી અંદર શું છે તે બતાવે છે. નીચેનું output ટૂંકાવેલો sample છે; તમારી system માં થોડાં નામ વધારે કે ઓછાં હોઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `ls /`,
      output: `bin   dev  home  media  opt   root  sbin  sys  usr
boot  etc  lib   mnt    proc  run   srv   tmp  var`,
    },
    { type: 'h', text: { en: 'Example 3: Absolute and relative paths', gu: 'ઉદાહરણ 3: Absolute અને relative paths' } },
    {
      type: 'p',
      text: {
        en: 'We create a small practice folder and read the same file in two ways.',
        gu: 'આપણે નાનું practice folder બનાવીએ છીએ અને એક જ file બે રીતે વાંચીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/fs/docs
cd ~/practice/fs
echo "Hello Linux" > docs/hello.txt

cat docs/hello.txt              # relative path
cat ~/practice/fs/docs/hello.txt   # full path from home
cd docs
cat ../docs/hello.txt           # go up, then down`,
      output: `Hello Linux
Hello Linux
Hello Linux`,
    },
    { type: 'h', text: { en: 'Example 4: Find out what system this is', gu: 'ઉદાહરણ 4: આ કઈ system છે તે જાણો' } },
    {
      type: 'p',
      text: {
        en: 'Settings and system facts are plain text files, so normal commands can read them. The values shown are a sample from an Ubuntu system.',
        gu: 'Settings અને system ની માહિતી સાદી text files છે, એટલે સામાન્ય commands થી વાંચી શકાય. બતાવેલી values Ubuntu system નો sample છે.',
      },
    },
    {
      type: 'code',
      code: `cat /etc/hostname               # name of this computer
grep PRETTY_NAME /etc/os-release
ls /var/log | head -n 3`,
      output: `web01
PRETTY_NAME="Ubuntu 24.04 LTS"
apt
auth.log
btmp`,
    },
    { type: 'h', text: { en: 'Example 5: A server disk is getting full', gu: 'ઉદાહરણ 5: Server ની disk ભરાઈ રહી છે' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: check free space, then see which folder under `/var` is the biggest. Logs are a very common reason. The numbers are a sample.',
        gu: 'એક વાસ્તવિક કામ: ખાલી જગ્યા તપાસો, પછી `/var` નું કયું folder સૌથી મોટું છે તે જુઓ. Logs ખૂબ સામાન્ય કારણ હોય છે. આંકડા sample છે.',
      },
    },
    {
      type: 'code',
      code: `df -h /                                     # free space of the root disk
sudo du -sh /var/* 2>/dev/null | sort -rh | head -n 3`,
      output: `Filesystem      Size  Used Avail Use% Mounted on
/dev/sda1        40G   33G  5.1G  87% /
6.2G	/var/log
1.4G	/var/lib
310M	/var/cache`,
    },
    {
      type: 'list',
      items: [
        { en: '`df` shows space for a whole disk. `du` shows space used by a folder.', gu: '`df` આખી disk ની જગ્યા બતાવે છે. `du` folder એ વાપરેલી જગ્યા બતાવે છે.' },
        { en: '`sort -rh` puts the biggest size first, and `head -n 3` keeps only three lines.', gu: '`sort -rh` સૌથી મોટું size પહેલાં મૂકે છે, અને `head -n 3` ફક્ત ત્રણ lines રાખે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Remember three places first: `/etc` for settings, `/var/log` for logs and `/home` for your files.',
        gu: 'પહેલાં ત્રણ જગ્યા યાદ રાખો: settings માટે `/etc`, logs માટે `/var/log` અને તમારી files માટે `/home`.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-processes',
  title: { en: 'ps and top', gu: 'ps અને top' },
  summary: { en: 'See which programs are running and how much CPU and memory they use.', gu: 'કયા programs ચાલે છે અને કેટલું CPU અને memory વાપરે છે તે જુઓ.' },
  difficulty: 'Easy',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **process** is a running program. Each one gets a number called the **PID** (process ID). `ps` takes one photo of the processes. `top` shows a live view that refreshes again and again.',
        gu: '**Process** એટલે ચાલતો program. દરેકને એક નંબર મળે છે, જેને **PID** (process ID) કહે છે. `ps` processes નો એક ફોટો લે છે. `top` વારંવાર તાજું થતું live દૃશ્ય બતાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'When a server becomes slow, you need to know which program is using the CPU or the memory. You also need the PID before you can stop a stuck program.',
        gu: 'Server ધીમું પડે ત્યારે કયો program CPU કે memory વાપરે છે તે જાણવું પડે. અટકી ગયેલા program ને બંધ કરવા માટે પણ પહેલાં તેનો PID જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a restaurant kitchen, `ps` is like reading the order slips once. `top` is like standing at the door and watching who is busy right now.',
        gu: 'Restaurant ના રસોડામાં `ps` એટલે order ની ચિઠ્ઠીઓ એક વાર વાંચવી. `top` એટલે દરવાજે ઊભા રહીને અત્યારે કોણ વ્યસ્ત છે તે જોયા કરવું.',
      },
    },
    { type: 'h', text: { en: 'Columns you will see', gu: 'દેખાતી columns' } },
    {
      type: 'table',
      head: [
        { en: 'Column', gu: 'Column' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'PID', gu: 'PID' }, { en: 'Number of the process.', gu: 'Process નો નંબર.' }],
        [{ en: 'PPID', gu: 'PPID' }, { en: 'PID of the parent, the process that started it.', gu: 'Parent નો PID, એટલે જેણે તેને શરૂ કર્યો.' }],
        [{ en: 'USER', gu: 'USER' }, { en: 'Who owns the process.', gu: 'Process કોનો છે.' }],
        [{ en: '%CPU', gu: '%CPU' }, { en: 'CPU use. It can be above 100 on a machine with many cores.', gu: 'CPU નો વપરાશ. ઘણા cores વાળા machine પર 100 થી વધુ પણ હોઈ શકે.' }],
        [{ en: '%MEM', gu: '%MEM' }, { en: 'Share of physical memory.', gu: 'Physical memory નો હિસ્સો.' }],
        [{ en: 'RSS', gu: 'RSS' }, { en: 'Real memory in use, in KB.', gu: 'ખરેખર વપરાતી memory, KB માં.' }],
        [{ en: 'STAT', gu: 'STAT' }, { en: 'State: `R` running, `S` sleeping, `D` waiting on disk, `T` stopped, `Z` zombie.', gu: 'સ્થિતિ: `R` ચાલે છે, `S` ઊંઘે છે, `D` disk ની રાહ, `T` અટકાવેલો, `Z` zombie.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે કયું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use `ps` in scripts, or to find one program and its PID.', gu: 'Scripts માં, અથવા કોઈ એક program અને તેનો PID શોધવા `ps` વાપરો.' },
        { en: 'Use `top` to watch a slow machine. Press `P` to sort by CPU, `M` by memory, and `q` to quit.', gu: 'ધીમા machine પર નજર રાખવા `top` વાપરો. CPU પ્રમાણે ગોઠવવા `P`, memory પ્રમાણે `M`, અને બહાર નીકળવા `q` દબાવો.' },
        { en: '`htop` is a friendlier version with colours, if it is installed.', gu: '`htop` રંગો વાળું અને સહેલું version છે, જો install કરેલું હોય તો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running plain `ps` and thinking it shows everything. It shows only processes of your current terminal.', gu: 'સાદું `ps` ચલાવીને માનવું કે બધું દેખાય છે. તે ફક્ત હાલના terminal ના processes બતાવે છે.' },
        { en: 'Panicking because "free" memory is small. Linux uses spare memory as cache. Look at **available** in `free -h`.', gu: '"free" memory ઓછી જોઈને ગભરાવું. Linux વધારાની memory cache તરીકે વાપરે છે. `free -h` માં **available** જુઓ.' },
        { en: 'Finding your own `grep` command in the `ps | grep` result and treating it as the real program.', gu: '`ps | grep` ના પરિણામમાં પોતાનો જ `grep` command દેખાય અને તેને અસલી program માનવો.' },
        { en: 'Judging from one photo. CPU use changes every second, so watch it for a while.', gu: 'એક જ ફોટા પરથી નિર્ણય લેવો. CPU નો વપરાશ દર second બદલાય છે, એટલે થોડી વાર જુઓ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: List all processes', gu: 'ઉદાહરણ 1: બધા processes ની યાદી' } },
    {
      type: 'p',
      text: {
        en: '`a` means all users, `u` means show the owner and usage, `x` includes programs with no terminal. The output below is a sample.',
        gu: '`a` એટલે બધા users, `u` એટલે માલિક અને વપરાશ બતાવો, `x` એટલે terminal વગરના programs પણ. નીચેનું output ફક્ત નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `ps aux | head -n 4`,
      output: `USER   PID %CPU %MEM    VSZ   RSS TTY STAT START TIME COMMAND
root     1  0.0  0.1 167500 11800 ?   Ss   09:00 0:02 /sbin/init
root   412  0.0  0.2  72300 18400 ?   Ss   09:00 0:00 /usr/sbin/sshd -D
www    903  1.3  2.4 910200 195000 ?  Sl   09:01 0:41 dotnet Shop.dll`,
    },
    { type: 'h', text: { en: 'Example 2: Find one program', gu: 'ઉદાહરણ 2: એક program શોધો' } },
    {
      type: 'p',
      text: {
        en: 'The `[d]` trick stops `grep` from matching itself. `pgrep -a` does the same job in one command. Sample output:',
        gu: '`[d]` ની યુક્તિથી `grep` પોતાને match કરતું નથી. `pgrep -a` આ જ કામ એક command માં કરે છે. નમૂનાનું output:',
      },
    },
    {
      type: 'code',
      code: `ps aux | grep '[d]otnet'
pgrep -af dotnet`,
      output: `www    903  1.3  2.4 910200 195000 ?  Sl   09:01 0:41 dotnet Shop.dll
903 dotnet Shop.dll`,
    },
    { type: 'h', text: { en: 'Example 3: Top memory users', gu: 'ઉદાહરણ 3: સૌથી વધુ memory વાપરનારા' } },
    {
      type: 'p',
      text: {
        en: '`-e` selects every process, `-o` chooses the columns, and `--sort=-rss` puts the biggest memory first. Sample output:',
        gu: '`-e` બધા processes પસંદ કરે છે, `-o` columns નક્કી કરે છે, અને `--sort=-rss` સૌથી વધુ memory વાળાને પહેલાં મૂકે છે. નમૂનાનું output:',
      },
    },
    {
      type: 'code',
      code: `ps -eo pid,user,%cpu,rss,comm --sort=-rss | head -n 4`,
      output: `  PID USER     %CPU    RSS COMMAND
 1290 postgres  3.1 412000 postgres
  903 www       1.3 195000 dotnet
  655 root      0.2  48000 dockerd`,
    },
    { type: 'h', text: { en: 'Example 4: Watch with top', gu: 'ઉદાહરણ 4: top થી નજર રાખો' } },
    {
      type: 'p',
      text: {
        en: '`top` alone is interactive. With `-b` (batch) and `-n 1` it prints one snapshot, which you can save in a file. Sample output:',
        gu: 'ફક્ત `top` interactive છે. `-b` (batch) અને `-n 1` સાથે તે એક snapshot print કરે છે, જેને file માં સાચવી શકાય. નમૂનાનું output:',
      },
    },
    {
      type: 'code',
      code: `top -b -n 1 | head -n 5`,
      output: `top - 10:15:02 up 1:15,  1 user,  load average: 0.42, 0.35, 0.30
Tasks: 112 total,   1 running, 111 sleeping,   0 stopped,   0 zombie
%Cpu(s):  4.0 us,  1.0 sy,  0.0 ni, 94.8 id,  0.2 wa,  0.0 hi,  0.0 si
MiB Mem :   7900.0 total,   2100.0 free,   2500.0 used,   3300.0 buff/cache
MiB Swap:   2048.0 total,   2048.0 free,      0.0 used.   5100.0 avail Mem`,
    },
    {
      type: 'p',
      text: {
        en: '**Load average** shows how many processes wanted to run over the last 1, 5 and 15 minutes. Compare it with the number of CPU cores (`nproc`). A load of 8 is heavy on 2 cores and light on 32.',
        gu: '**Load average** છેલ્લી 1, 5 અને 15 minutes માં કેટલા processes ચાલવા માંગતા હતા તે બતાવે છે. તેને CPU cores ની સંખ્યા (`nproc`) સાથે સરખાવો. 8 નો load 2 cores પર ભારે છે અને 32 પર હળવો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A slow server check', gu: 'ઉદાહરણ 5: ધીમા server ની તપાસ' } },
    {
      type: 'p',
      text: {
        en: 'A short routine to run first when someone says "the site is slow".',
        gu: 'કોઈ કહે કે "site ધીમી છે" ત્યારે સૌથી પહેલાં ચલાવવાની ટૂંકી તપાસ.',
      },
    },
    {
      type: 'code',
      code: `uptime
nproc
free -h
ps -eo pid,%cpu,%mem,etime,comm --sort=-%cpu | head -n 6
top -p "$(pgrep -d, dotnet)"`,
    },
    {
      type: 'list',
      items: [
        { en: '`uptime` and `nproc` tell if the machine is overloaded.', gu: '`uptime` અને `nproc` થી ખબર પડે કે machine પર વધુ ભાર છે કે નહીં.' },
        { en: '`free -h` shows if memory is running out.', gu: '`free -h` બતાવે છે કે memory ખૂટે છે કે નહીં.' },
        { en: '`etime` shows how long each process has been running. A very small value can mean the app keeps restarting.', gu: '`etime` દરેક process કેટલા સમયથી ચાલે છે તે બતાવે છે. ખૂબ નાની value નો અર્થ app વારંવાર restart થાય છે એવો હોઈ શકે.' },
        { en: 'The last line watches only your .NET processes.', gu: 'છેલ્લી line ફક્ત તમારા .NET processes પર નજર રાખે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Look first, act later. Write down the PID and the usage before you restart anything, otherwise the clue is lost.',
        gu: 'પહેલાં જુઓ, પછી પગલું લો. કંઈ restart કરતાં પહેલાં PID અને વપરાશ નોંધી લો, નહીં તો પુરાવો જતો રહે છે.',
      },
    },
  ],
  questions: [],
};

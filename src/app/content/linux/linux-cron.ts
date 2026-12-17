import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-cron',
  title: { en: 'Cron Jobs', gu: 'Cron Jobs' },
  summary: { en: 'Run commands automatically at fixed times.', gu: 'નક્કી સમયે commands આપોઆપ ચલાવો.' },
  difficulty: 'Medium',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Cron** is a background service that runs commands on a schedule. The list of your scheduled jobs is called a **crontab** (cron table).',
        gu: '**Cron** એ background service છે જે સમયપત્રક પ્રમાણે commands ચલાવે છે. તમારા નક્કી કરેલા jobs ની યાદીને **crontab** (cron table) કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Backups, report emails and log cleaning must happen even at 2 a.m. when nobody is awake to type the command.',
        gu: 'Backup, report ના emails અને log સફાઈ રાત્રે 2 વાગ્યે પણ થવી જોઈએ, જ્યારે command type કરવા કોઈ જાગતું નથી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like a repeating alarm on your phone. You set it once, for example "every weekday at 7", and it rings by itself.',
        gu: 'આ phone ના repeat થતા alarm જેવું છે. એક વાર set કરો, જેમ કે "દર કામકાજના દિવસે 7 વાગ્યે", અને તે જાતે વાગે છે.',
      },
    },
    { type: 'h', text: { en: 'The five time fields', gu: 'સમયના પાંચ fields' } },
    {
      type: 'p',
      text: {
        en: 'Each line has five time fields and then the command, in the form `minute hour day month weekday command`.',
        gu: 'દરેક line માં સમયના પાંચ fields અને પછી command હોય છે, આ રૂપમાં: `minute hour day month weekday command`.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Position', gu: 'સ્થાન' },
        { en: 'Field', gu: 'Field' },
        { en: 'Values', gu: 'Values' },
      ],
      rows: [
        [{ en: '1', gu: '1' }, { en: 'Minute', gu: 'Minute' }, { en: '0-59', gu: '0-59' }],
        [{ en: '2', gu: '2' }, { en: 'Hour', gu: 'કલાક' }, { en: '0-23', gu: '0-23' }],
        [{ en: '3', gu: '3' }, { en: 'Day of month', gu: 'મહિનાનો દિવસ' }, { en: '1-31', gu: '1-31' }],
        [{ en: '4', gu: '4' }, { en: 'Month', gu: 'મહિનો' }, { en: '1-12', gu: '1-12' }],
        [{ en: '5', gu: '5' }, { en: 'Day of week', gu: 'અઠવાડિયાનો વાર' }, { en: '0-7 (0 and 7 are Sunday)', gu: '0-7 (0 અને 7 રવિવાર)' }],
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Symbol', gu: 'Symbol' },
        { en: 'Meaning', gu: 'અર્થ' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: '`*`', gu: '`*`' }, { en: 'Every value', gu: 'દરેક value' }, { en: '`*` in hour: every hour', gu: 'Hour માં `*`: દરેક કલાકે' }],
        [{ en: '`,`', gu: '`,`' }, { en: 'A list', gu: 'યાદી' }, { en: '`1,15`: on 1 and 15', gu: '`1,15`: 1 અને 15 પર' }],
        [{ en: '`-`', gu: '`-`' }, { en: 'A range', gu: 'Range' }, { en: '`1-5`: Monday to Friday', gu: '`1-5`: સોમવાર થી શુક્રવાર' }],
        [{ en: '`/`', gu: '`/`' }, { en: 'Steps', gu: 'પગલાં' }, { en: '`*/10`: every 10th', gu: '`*/10`: દર 10મે' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use cron for jobs on one Linux machine. If a job belongs inside your application and needs retries and a dashboard, look at a background service or a library such as Hangfire.',
        gu: 'એક Linux machine પરના jobs માટે cron વાપરો. Job તમારી application નો ભાગ હોય અને retries તથા dashboard જોઈએ, તો background service કે Hangfire જેવી library જુઓ.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Expecting your usual `PATH` and variables. Cron starts with a very small environment, so use full paths.', gu: 'રોજનો `PATH` અને variables મળશે એમ માનવું. Cron ખૂબ નાના environment સાથે શરૂ થાય છે, એટલે full paths વાપરો.' },
        { en: 'Writing `* 2 * * *` for "daily at 2". It runs every minute from 2:00 to 2:59. Write `0 2 * * *`.', gu: '"રોજ 2 વાગ્યે" માટે `* 2 * * *` લખવું. તે 2:00 થી 2:59 દર minute ચાલે છે. `0 2 * * *` લખો.' },
        { en: 'Not saving the output, so you never learn why a job failed.', gu: 'Output ન સાચવવું, એટલે job કેમ નિષ્ફળ ગયો તે કદી ખબર ન પડે.' },
        { en: 'Forgetting the server time zone. It is often UTC, which is 5 hours 30 minutes behind India.', gu: 'Server નો time zone ભૂલવો. તે ઘણી વાર UTC હોય છે, જે ભારતથી 5 કલાક 30 minutes પાછળ છે.' },
        { en: 'An unescaped `%` in a crontab line. Cron treats it as a new line, so write `\\%`.', gu: 'Crontab line માં escape વગરનો `%`. Cron તેને નવી line ગણે છે, એટલે `\\%` લખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Edit your crontab', gu: 'ઉદાહરણ 1: તમારું crontab edit કરો' } },
    {
      type: 'p',
      text: {
        en: 'These are the three commands you need. Be careful: `crontab -r` removes the whole table without asking.',
        gu: 'આ ત્રણ commands જોઈશે. સાવધાન: `crontab -r` પૂછ્યા વગર આખું table કાઢી નાખે છે.',
      },
    },
    {
      type: 'code',
      code: `crontab -l    # list my jobs
crontab -e    # edit my jobs in an editor
crontab -l > crontab-backup.txt`,
    },
    { type: 'h', text: { en: 'Example 2: Read common schedules', gu: 'ઉદાહરણ 2: સામાન્ય schedules વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Read from left to right: minute, hour, day, month, weekday.',
        gu: 'ડાબેથી જમણે વાંચો: minute, કલાક, દિવસ, મહિનો, વાર.',
      },
    },
    {
      type: 'code',
      code: `*/5 * * * *     every 5 minutes
0 * * * *       at minute 0 of every hour
30 2 * * *      every day at 02:30
0 9 * * 1-5     09:00, Monday to Friday
0 0 1 * *       midnight on the 1st of every month
15 6,18 * * 0   06:15 and 18:15 on Sunday`,
    },
    { type: 'h', text: { en: 'Example 3: See what cron sees', gu: 'ઉદાહરણ 3: Cron શું જુએ છે તે તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'A script that works in your terminal but fails in cron usually has an environment problem. `env -i` runs a command with an empty environment, close to what cron gives.',
        gu: 'Terminal માં ચાલે પણ cron માં નિષ્ફળ જાય એવી script માં સામાન્ય રીતે environment ની સમસ્યા હોય છે. `env -i` ખાલી environment સાથે command ચલાવે છે, જે cron જેવું છે.',
      },
    },
    {
      type: 'code',
      code: `export GREETING="hello"
bash -c 'echo "normal: [$GREETING]"'
env -i /bin/bash -c 'echo "empty env: [$GREETING]"'`,
      output: `normal: [hello]
empty env: []`,
    },
    { type: 'h', text: { en: 'Example 4: A job with a log', gu: 'ઉદાહરણ 4: Log સાથેનો job' } },
    {
      type: 'p',
      text: {
        en: 'Set the variables at the top, use full paths and send both output and errors to a log file.',
        gu: 'ઉપર variables set કરો, full paths વાપરો અને output તથા errors બંને log file માં મોકલો.',
      },
    },
    {
      type: 'code',
      code: `SHELL=/bin/bash
PATH=/usr/local/bin:/usr/bin:/bin

30 2 * * * /opt/shop/scripts/backup.sh /opt/shop/data /var/backups/shop >> /var/log/shop/backup.log 2>&1`,
    },
    {
      type: 'p',
      text: {
        en: 'The script must be executable (`chmod +x`), and your user must be able to write to the log folder.',
        gu: 'Script executable હોવી જોઈએ (`chmod +x`), અને તમારો user log folder માં લખી શકતો હોવો જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Stop two copies running together', gu: 'ઉદાહરણ 5: બે copies એકસાથે ચાલતી અટકાવો' } },
    {
      type: 'p',
      text: {
        en: 'If a job runs every 5 minutes but sometimes takes 8, two copies overlap. `flock -n` takes a lock and skips the run when the lock is busy.',
        gu: 'Job દર 5 minutes ચાલે પણ ક્યારેક 8 minutes લે, તો બે copies એકસાથે ચાલે. `flock -n` lock લે છે અને lock વ્યસ્ત હોય તો તે વારો છોડી દે છે.',
      },
    },
    {
      type: 'code',
      code: `*/5 * * * * /usr/bin/flock -n /tmp/sync.lock /opt/shop/scripts/sync.sh >> /var/log/shop/sync.log 2>&1
0 3 * * * /usr/bin/find /var/log/shop -name '*.log' -mtime +30 -delete
@reboot /opt/shop/scripts/warmup.sh`,
    },
    {
      type: 'list',
      items: [
        { en: 'Line 2 removes logs older than 30 days.', gu: 'બીજી line 30 દિવસથી જૂના logs કાઢે છે.' },
        { en: '`@reboot` runs once each time the machine starts.', gu: '`@reboot` machine શરૂ થાય ત્યારે દર વખતે એક વાર ચાલે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Run the exact command by hand first. Then test with `*/1 * * * *`, check the log, and only after that set the real schedule.',
        gu: 'પહેલાં એ જ command હાથે ચલાવો. પછી `*/1 * * * *` થી test કરો, log તપાસો, અને ત્યાર પછી જ ખરું schedule મૂકો.',
      },
    },
  ],
  questions: [],
};

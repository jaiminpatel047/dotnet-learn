import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-persistence-memory',
  title: { en: 'Persistence and Memory', gu: 'Persistence અને Memory' },
  summary: { en: 'Keep data after a restart, and decide what happens when memory is full.', gu: 'Restart પછી data સાચવો, અને memory ભરાય ત્યારે શું થાય તે નક્કી કરો.' },
  difficulty: 'Medium',
  minutes: 24,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Redis keeps data in **RAM**, which is fast but is emptied when the machine restarts. **Persistence** writes the data to disk. **Eviction** is how Redis removes keys when it reaches its memory limit.',
        gu: 'Redis data **RAM** માં રાખે છે, જે ઝડપી છે પણ machine restart થાય ત્યારે ખાલી થઈ જાય છે. **Persistence** data ને disk પર લખે છે. **Eviction** એટલે memory ની હદ આવે ત્યારે Redis key કેવી રીતે કાઢે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Losing a cache is only annoying. Losing shopping carts or a job queue is a real problem. And RAM is limited: without a plan, a full server either refuses writes or gets killed by the operating system.',
        gu: 'Cache ગુમાવવું ફક્ત અગવડ છે. Shopping cart કે job queue ગુમાવવી સાચી મુશ્કેલી છે. વળી RAM મર્યાદિત છે: આયોજન વગર ભરાયેલું server write નકારે છે અથવા operating system તેને બંધ કરી દે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '**RDB** is taking a photo of your whiteboard every few minutes. **AOF** is writing down every change in a diary, so you can redraw the board step by step. **Eviction** is a small cupboard: to put in something new, you must take out something old.',
        gu: '**RDB** એટલે થોડી થોડી વારે whiteboard નો photo લેવો. **AOF** એટલે દરેક ફેરફાર diary માં લખવો, જેથી board પગલું પગલું ફરી દોરી શકાય. **Eviction** નાના કબાટ જેવું છે: નવી વસ્તુ મૂકવા જૂની કાઢવી પડે.',
      },
    },
    { type: 'h', text: { en: 'RDB and AOF', gu: 'RDB અને AOF' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'RDB snapshot', gu: 'RDB snapshot' },
        { en: 'AOF log', gu: 'AOF log' },
      ],
      rows: [
        [{ en: 'What is saved', gu: 'શું સચવાય' }, { en: 'The whole dataset at one moment', gu: 'એક ક્ષણનો આખો data' }, { en: 'Every write command', gu: 'દરેક write command' }],
        [{ en: 'Possible data loss', gu: 'કેટલો data જઈ શકે' }, { en: 'Everything since the last snapshot', gu: 'છેલ્લા snapshot પછીનું બધું' }, { en: 'About 1 second with `everysec`', gu: '`everysec` સાથે લગભગ 1 second' }],
        [{ en: 'File and restart', gu: 'File અને restart' }, { en: 'Compact, loads fast', gu: 'નાની, ઝડપથી load' }, { en: 'Bigger, replay takes longer', gu: 'મોટી, replay માં વધુ સમય' }],
        [{ en: 'Default', gu: 'Default' }, { en: 'On', gu: 'ચાલુ' }, { en: 'Off (`appendonly no`)', gu: 'બંધ (`appendonly no`)' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'For a snapshot Redis starts a child process (`fork`) that writes `dump.rdb`, while the main process keeps serving.', gu: 'Snapshot માટે Redis child process (`fork`) શરૂ કરે છે જે `dump.rdb` લખે છે, અને main process કામ ચાલુ રાખે છે.' },
        { en: 'The default rule is `save 3600 1 300 100 60 10000`: after 1 hour if 1 key changed, after 5 minutes if 100 changed, after 1 minute if 10000 changed.', gu: 'Default નિયમ `save 3600 1 300 100 60 10000` છે: 1 key બદલાય તો 1 કલાકે, 100 બદલાય તો 5 minute એ, 10000 બદલાય તો 1 minute એ.' },
        { en: '`appendfsync` can be `always` (safest, slowest), `everysec` (the usual choice) or `no` (the operating system decides).', gu: '`appendfsync` `always` (સૌથી સલામત, ધીમું), `everysec` (સામાન્ય પસંદગી) અથવા `no` (operating system નક્કી કરે) હોઈ શકે.' },
        { en: 'Redis rewrites the AOF in the background so it does not grow forever. With both on, Redis loads the AOF at start.', gu: 'AOF કાયમ ન વધે તે માટે Redis તેને background માં ફરી લખે છે. બંને ચાલુ હોય તો start વખતે Redis AOF load કરે છે.' },
        { en: '`maxmemory` sets the limit (`0` means no limit) and `maxmemory-policy` decides what to remove. The default policy is `noeviction`.', gu: '`maxmemory` હદ નક્કી કરે છે (`0` એટલે હદ નહીં) અને `maxmemory-policy` શું કાઢવું તે. Default policy `noeviction` છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Policy', gu: 'Policy' },
        { en: 'What it removes', gu: 'શું કાઢે છે' },
      ],
      rows: [
        [{ en: '`noeviction`', gu: '`noeviction`' }, { en: 'Nothing. New writes get an error.', gu: 'કંઈ નહીં. નવા write ને error મળે.' }],
        [{ en: '`allkeys-lru`', gu: '`allkeys-lru`' }, { en: 'Keys not used for the longest time. A good cache default.', gu: 'સૌથી લાંબા સમયથી ન વપરાયેલી key. Cache માટે સારી પસંદ.' }],
        [{ en: '`allkeys-lfu`', gu: '`allkeys-lfu`' }, { en: 'Keys used least often.', gu: 'સૌથી ઓછી વાર વપરાતી key.' }],
        [{ en: '`allkeys-lrm`', gu: '`allkeys-lrm`' }, { en: 'Keys not changed for the longest time (Redis 8.6+).', gu: 'સૌથી લાંબા સમયથી ન બદલાયેલી key (Redis 8.6+).' }],
        [{ en: '`allkeys-random`', gu: '`allkeys-random`' }, { en: 'Any keys at random.', gu: 'ગમે તે key, random.' }],
        [{ en: '`volatile-lru`, `volatile-lfu`, `volatile-lrm`, `volatile-random`', gu: '`volatile-lru`, `volatile-lfu`, `volatile-lrm`, `volatile-random`' }, { en: 'Same ideas, but only keys that have a TTL.', gu: 'એ જ રીત, પણ ફક્ત TTL વાળી key.' }],
        [{ en: '`volatile-ttl`', gu: '`volatile-ttl`' }, { en: 'Keys that will expire soonest.', gu: 'જે key સૌથી જલ્દી expire થવાની હોય.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Persistence is not a backup. If you delete data by mistake, the deletion is saved too. Copy snapshot files to another machine regularly and test restoring them.',
        gu: 'Persistence એ backup નથી. ભૂલથી data delete કરો તો તે પણ સચવાય છે. Snapshot file નિયમિત બીજી machine પર copy કરો અને restore કરીને ચકાસો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Setting no `maxmemory` on a cache server.', gu: 'Cache server પર `maxmemory` ન મૂકવું.' },
        { en: 'Using a `volatile-` policy while keys have no TTL. It then behaves like `noeviction`.', gu: 'Key પર TTL ન હોય છતાં `volatile-` policy વાપરવી. તો તે `noeviction` જેવું વર્તે છે.' },
        { en: 'Giving Redis all the RAM. The snapshot child and buffers need free memory too.', gu: 'બધી RAM Redis ને આપી દેવી. Snapshot child અને buffer ને પણ ખાલી memory જોઈએ.' },
        { en: 'Turning on AOF only by editing the config file and restarting a server that has data. First run `CONFIG SET appendonly yes`, wait for the rewrite, then update the file.', gu: 'Data વાળા server માં ફક્ત config file બદલી restart કરીને AOF ચાલુ કરવું. પહેલાં `CONFIG SET appendonly yes` ચલાવો, rewrite પૂરું થવા દો, પછી file બદલો.' },
        { en: 'Running a Docker container without a volume. The files vanish with the container.', gu: 'Volume વગર Docker container ચલાવવું. Container સાથે file પણ ગાયબ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Look at the current settings', gu: 'ઉદાહરણ 1: હાલની settings જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'On a fresh server with default settings you should see these values. A server set up by someone else may differ.',
        gu: 'Default settings વાળા નવા server પર આ value દેખાવી જોઈએ. બીજા કોઈએ ગોઠવેલું server અલગ હોઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `CONFIG GET save
CONFIG GET appendonly
CONFIG GET maxmemory-policy`,
      output: `1) "save"
2) "3600 1 300 100 60 10000"
1) "appendonly"
2) "no"
1) "maxmemory-policy"
2) "noeviction"`,
    },
    { type: 'h', text: { en: 'Example 2: Take a snapshot now', gu: 'ઉદાહરણ 2: હમણાં snapshot લો' } },
    {
      type: 'p',
      text: {
        en: '`BGSAVE` saves in the background. Avoid `SAVE` on a live server because it blocks everyone until it finishes.',
        gu: '`BGSAVE` background માં save કરે છે. Live server પર `SAVE` ટાળો કારણ કે તે પૂરું થાય ત્યાં સુધી બધાને રોકે છે.',
      },
    },
    {
      type: 'code',
      code: `SET city Surat
BGSAVE
LASTSAVE`,
      output: `OK
Background saving started
(integer) <time of the last save, as a Unix timestamp>`,
    },
    {
      type: 'p',
      text: {
        en: 'The last reply is a number that depends on your clock. When it changes, the new snapshot is complete.',
        gu: 'છેલ્લો જવાબ તમારી ઘડિયાળ પર આધારિત નંબર છે. તે બદલાય એટલે નવો snapshot પૂરો થયો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Turn on AOF safely', gu: 'ઉદાહરણ 3: AOF સલામત રીતે ચાલુ કરો' } },
    {
      type: 'p',
      text: {
        en: 'Turn it on while the server runs, then write the change to the config file.',
        gu: 'Server ચાલતું હોય ત્યારે ચાલુ કરો, પછી ફેરફાર config file માં લખો.',
      },
    },
    {
      type: 'code',
      code: `CONFIG SET appendonly yes
CONFIG SET appendfsync everysec
INFO persistence
CONFIG REWRITE`,
      output: `OK
OK
# Persistence
...
aof_enabled:1
aof_rewrite_in_progress:0
aof_last_bgrewrite_status:ok
...
OK`,
    },
    {
      type: 'p',
      text: {
        en: 'The `INFO` reply is shortened. `CONFIG REWRITE` works only if the server was started with a config file; otherwise it returns an error.',
        gu: '`INFO` નો જવાબ ટૂંકાવ્યો છે. Server config file સાથે શરૂ થયું હોય તો જ `CONFIG REWRITE` ચાલે; નહીં તો error આપે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Watch noeviction refuse a write', gu: 'ઉદાહરણ 4: noeviction write નકારે તે જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'On a **test server only**, set a tiny limit of 1 byte. Reading still works, but writing fails. Then remove the limit.',
        gu: '**ફક્ત test server** પર 1 byte ની નાની હદ મૂકો. વાંચવાનું ચાલે છે, પણ લખવાનું નિષ્ફળ જાય છે. પછી હદ કાઢી નાખો.',
      },
    },
    {
      type: 'code',
      code: `SET city Surat
CONFIG SET maxmemory 1
GET city
SET town Anand
CONFIG SET maxmemory 0`,
      output: `OK
OK
"Surat"
(error) OOM command not allowed when used memory > 'maxmemory'.
OK`,
    },
    { type: 'h', text: { en: 'Example 5: Config for a cache and for important data', gu: 'ઉદાહરણ 5: Cache અને મહત્વના data માટે config' } },
    {
      type: 'p',
      text: {
        en: 'Two kinds of data need two kinds of settings, so real projects often run two Redis instances.',
        gu: 'બે પ્રકારના data ને બે પ્રકારની settings જોઈએ, એટલે સાચા project માં ઘણી વાર બે Redis instance ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `# redis-cache.conf : data can be rebuilt from the database
maxmemory 2gb
maxmemory-policy allkeys-lru
save ""
appendonly no

# redis-queue.conf : data must not be lost or silently removed
maxmemory 2gb
maxmemory-policy noeviction
save 3600 1 300 100 60 10000
appendonly yes
appendfsync everysec
dir /data`,
    },
    {
      type: 'list',
      items: [
        { en: '`save ""` turns snapshots off.', gu: '`save ""` snapshot બંધ કરે છે.' },
        { en: 'With `noeviction`, alert when memory passes about 75 percent, long before writes start failing.', gu: '`noeviction` સાથે, write નિષ્ફળ થાય તેના ઘણા પહેલાં, memory લગભગ 75 ટકા પાર કરે ત્યારે alert આપો.' },
        { en: 'Keep `/data` on a persistent disk or volume.', gu: '`/data` ને કાયમી disk કે volume પર રાખો.' },
      ],
    },
  ],
  questions: [],
};

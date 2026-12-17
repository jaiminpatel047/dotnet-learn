import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-replication-cluster',
  title: { en: 'Replication, Sentinel and Cluster', gu: 'Replication, Sentinel અને Cluster' },
  summary: { en: 'Stay online when a server fails, and grow beyond one machine.', gu: 'Server બગડે તો પણ ચાલુ રહો, અને એક machine થી આગળ વધો.' },
  difficulty: 'Hard',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'list',
      items: [
        { en: '**Replication**: a **primary** server accepts writes and **replicas** keep copies of its data.', gu: '**Replication**: **primary** server write સ્વીકારે છે અને **replica** તેના data ની નકલ રાખે છે.' },
        { en: '**Sentinel**: watcher processes that promote a replica when the primary dies. This is called **failover**.', gu: '**Sentinel**: નજર રાખતા process જે primary બંધ થાય તો replica ને primary બનાવે છે. આને **failover** કહે છે.' },
        { en: '**Cluster**: the data is split across several primaries, each with its own replicas. Splitting is called **sharding**.', gu: '**Cluster**: data ઘણા primary માં વહેંચાય છે, દરેકને પોતાના replica હોય છે. આ વહેંચણીને **sharding** કહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'With one Redis server, a hardware fault stops your app, and the data cannot be bigger than that machine\'s RAM.',
        gu: 'એક જ Redis server હોય તો hardware ખામીથી app અટકે છે, અને data તે machine ની RAM કરતાં મોટો થઈ શકતો નથી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Replication is a student copying the class notes of another. Sentinel is the school committee that picks a new class monitor when the old one is absent. Cluster is a library with several cupboards, where the first letters of a book tell you which cupboard holds it.',
        gu: 'Replication એટલે એક વિદ્યાર્થી બીજાની notes ઉતારે. Sentinel એટલે monitor ગેરહાજર હોય ત્યારે નવો monitor પસંદ કરતી સમિતિ. Cluster એટલે ઘણા કબાટ વાળી library, જ્યાં પુસ્તકના પહેલા અક્ષરથી કબાટ ખબર પડે.',
      },
    },
    { type: 'h', text: { en: 'Which setup', gu: 'કઈ ગોઠવણી' } },
    {
      type: 'table',
      head: [
        { en: 'Setup', gu: 'ગોઠવણી' },
        { en: 'Automatic failover', gu: 'આપમેળે failover' },
        { en: 'Splits data', gu: 'Data વહેંચે' },
        { en: 'Use when', gu: 'ક્યારે' },
      ],
      rows: [
        [{ en: 'Primary and replica', gu: 'Primary અને replica' }, { en: 'No', gu: 'ના' }, { en: 'No', gu: 'ના' }, { en: 'A standby copy or extra reads', gu: 'વધારાની નકલ કે વધારે read' }],
        [{ en: 'With Sentinel', gu: 'Sentinel સાથે' }, { en: 'Yes', gu: 'હા' }, { en: 'No', gu: 'ના' }, { en: 'Data fits one machine, must stay up', gu: 'Data એક machine માં સમાય, ચાલુ રહેવું જરૂરી' }],
        [{ en: 'Cluster', gu: 'Cluster' }, { en: 'Yes', gu: 'હા' }, { en: 'Yes', gu: 'હા' }, { en: 'Data or write load too big for one machine', gu: 'Data કે write load એક machine માટે મોટો' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Replication is **asynchronous**: the primary replies first and sends the change afterwards. A failover can lose the last few writes.', gu: 'Replication **asynchronous** છે: primary પહેલાં જવાબ આપે છે અને ફેરફાર પછી મોકલે છે. Failover માં છેલ્લા થોડા write ગુમાઈ શકે.' },
        { en: 'Run at least **three** Sentinels on separate machines. The **quorum** is how many must agree that the primary is down; a majority of Sentinels must also be reachable to start the failover.', gu: 'અલગ machine પર ઓછામાં ઓછા **ત્રણ** Sentinel ચલાવો. **Quorum** એટલે primary બંધ છે તે પર કેટલાએ સંમત થવું; failover શરૂ કરવા Sentinel ની બહુમતી પણ ઉપલબ્ધ હોવી જોઈએ.' },
        { en: 'Cluster has **16384 hash slots**. A key goes to slot `CRC16(key) mod 16384`, and each primary owns a range of slots.', gu: 'Cluster માં **16384 hash slot** છે. Key `CRC16(key) mod 16384` slot માં જાય છે, અને દરેક primary પાસે slot ની એક range હોય છે.' },
        { en: 'A **hash tag** is the part inside `{ }`. Only that part is hashed, so `{user:1}:name` and `{user:1}:cart` share a slot.', gu: '**Hash tag** એટલે `{ }` ની અંદરનો ભાગ. ફક્ત તે ભાગ hash થાય છે, એટલે `{user:1}:name` અને `{user:1}:cart` એક જ slot માં રહે છે.' },
        { en: 'Commands that touch many keys, transactions and scripts work in a cluster only when all keys are in one slot.', gu: 'ઘણી key વાળા command, transaction અને script cluster માં ત્યારે જ ચાલે જ્યારે બધી key એક slot માં હોય.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A replica is not a backup: `FLUSHALL` on the primary empties the replicas too.',
        gu: 'Replica એ backup નથી: primary પર `FLUSHALL` replica પણ ખાલી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Reading from a replica right after writing and expecting the new value.', gu: 'લખ્યા પછી તરત replica માંથી વાંચી નવી value ની અપેક્ષા રાખવી.' },
        { en: 'Putting all keys under one hash tag such as `{app}`. Everything lands on one node.', gu: 'બધી key એક hash tag, જેમ કે `{app}`, માં મૂકવી. બધું એક node પર જાય છે.' },
        { en: 'Running all nodes on one physical machine and calling it highly available.', gu: 'બધા node એક જ physical machine પર ચલાવીને તેને highly available કહેવું.' },
        { en: 'Connecting the app directly to the primary address when using Sentinel. After failover that address is wrong.', gu: 'Sentinel વાપરતી વખતે app ને સીધા primary address સાથે જોડવી. Failover પછી તે address ખોટું પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A primary and a replica', gu: 'ઉદાહરણ 1: એક primary અને એક replica' } },
    {
      type: 'p',
      text: {
        en: 'A practice setup with Docker Compose. No ports are published, so only containers in this project can reach Redis. A real deployment also needs passwords.',
        gu: 'Docker Compose વાળી practice ગોઠવણી. કોઈ port publish નથી, એટલે ફક્ત આ project ના container Redis સુધી પહોંચે. સાચા deployment માં password પણ જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
services:
  primary:
    image: redis:8
  replica:
    image: redis:8
    command: ["redis-server", "--replicaof", "primary", "6379"]
    depends_on:
      - primary

# in the terminal
docker compose up -d
docker compose exec primary redis-cli SET city Surat
docker compose exec replica redis-cli GET city
docker compose exec replica redis-cli SET city Anand`,
      output: `OK
"Surat"
(error) READONLY You can't write against a read only replica.`,
    },
    {
      type: 'p',
      text: {
        en: 'Only the replies from `redis-cli` are shown. The replica is read-only by default.',
        gu: 'ફક્ત `redis-cli` ના જવાબ બતાવ્યા છે. Replica default રૂપે read-only હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Check the link and wait for a copy', gu: 'ઉદાહરણ 2: Link તપાસો અને નકલની રાહ જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Run these on the primary. `WAIT 1 1000` waits up to 1000 ms until at least 1 replica has received the earlier writes.',
        gu: 'આ primary પર ચલાવો. `WAIT 1 1000` વધુમાં વધુ 1000 ms રાહ જુએ છે, જ્યાં સુધી ઓછામાં ઓછા 1 replica ને પહેલાંના write મળે.',
      },
    },
    {
      type: 'code',
      code: `INFO replication
SET order:1 paid
WAIT 1 1000`,
      output: `# Replication
role:master
connected_slaves:1
...
OK
(integer) 1`,
    },
    {
      type: 'p',
      text: {
        en: 'The `INFO` reply is shortened and still uses the older words master and slave. `WAIT` reduces the risk of loss but does not make Redis strongly consistent.',
        gu: '`INFO` નો જવાબ ટૂંકાવ્યો છે અને હજી જૂના શબ્દો master અને slave વાપરે છે. `WAIT` data ગુમાવવાનું જોખમ ઘટાડે છે પણ Redis ને strongly consistent બનાવતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Configure Sentinel', gu: 'ઉદાહરણ 3: Sentinel ગોઠવો' } },
    {
      type: 'p',
      text: {
        en: 'Put this file on each of the three Sentinel machines and start it with `redis-sentinel sentinel.conf`. Then ask any Sentinel who the primary is.',
        gu: 'આ file ત્રણેય Sentinel machine પર મૂકો અને `redis-sentinel sentinel.conf` થી શરૂ કરો. પછી કોઈ પણ Sentinel ને પૂછો કે primary કોણ છે.',
      },
    },
    {
      type: 'code',
      code: `# sentinel.conf
port 26379
sentinel monitor mymaster 10.0.0.11 6379 2
sentinel auth-pass mymaster <your-password>
sentinel down-after-milliseconds mymaster 5000
sentinel failover-timeout mymaster 60000

# redis-cli -p 26379
SENTINEL GET-MASTER-ADDR-BY-NAME mymaster`,
      output: `1) "10.0.0.11"
2) "6379"`,
    },
    {
      type: 'p',
      text: {
        en: '`mymaster` is the name of this group and `2` is the quorum. The addresses are examples. Sentinel itself must also be protected with a password and a firewall.',
        gu: '`mymaster` આ group નું નામ છે અને `2` quorum છે. Address ઉદાહરણ છે. Sentinel ને પણ password અને firewall થી સાચવવું પડે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Hash slots and hash tags in a cluster', gu: 'ઉદાહરણ 4: Cluster માં hash slot અને hash tag' } },
    {
      type: 'p',
      text: {
        en: 'Six servers started with `cluster-enabled yes` can form 3 primaries and 3 replicas. Connect with `redis-cli -c` so it follows redirects.',
        gu: '`cluster-enabled yes` સાથે શરૂ કરેલા છ server 3 primary અને 3 replica બનાવી શકે. `redis-cli -c` થી connect કરો જેથી તે redirect અનુસરે.',
      },
    },
    {
      type: 'code',
      code: `# create once, from the terminal
redis-cli --cluster create n1:6379 n2:6379 n3:6379 n4:6379 n5:6379 n6:6379 --cluster-replicas 1 --askpass

# redis-cli -c
CLUSTER KEYSLOT user:1:name
CLUSTER KEYSLOT user:1:cart
CLUSTER KEYSLOT {user:1}:name
CLUSTER KEYSLOT {user:1}:cart
MGET user:1:name user:1:cart
MSET {user:1}:name Asha {user:1}:cart pen
MGET {user:1}:name {user:1}:cart`,
      output: `(integer) 12440
(integer) 6211
(integer) 10778
(integer) 10778
(error) CROSSSLOT Keys in request don't hash to the same slot
OK
1) "Asha"
2) "pen"`,
    },
    {
      type: 'p',
      text: {
        en: 'Replies are shown for the second part. `redis-cli` may also print a "Redirected" line when the slot lives on another node.',
        gu: 'બીજા ભાગના જવાબ બતાવ્યા છે. Slot બીજા node પર હોય ત્યારે `redis-cli` "Redirected" વાળી line પણ બતાવી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Connect from .NET', gu: 'ઉદાહરણ 5: .NET થી connect કરો' } },
    {
      type: 'p',
      text: {
        en: '`StackExchange.Redis` understands both setups. For Sentinel you list the Sentinels and the group name. For Cluster you list some nodes and it discovers the rest.',
        gu: '`StackExchange.Redis` બંને ગોઠવણી સમજે છે. Sentinel માટે Sentinel ની યાદી અને group નું નામ આપો. Cluster માટે થોડા node આપો અને બાકીના તે જાતે શોધે છે.',
      },
    },
    {
      type: 'code',
      code: `using StackExchange.Redis;

var password = Environment.GetEnvironmentVariable("REDIS_PASSWORD");

var sentinelSetup = ConfigurationOptions.Parse("s1:26379,s2:26379,s3:26379,serviceName=mymaster");
sentinelSetup.Password = password;

var clusterSetup = ConfigurationOptions.Parse("n1:6379,n2:6379,n3:6379");
clusterSetup.Password = password;

var useCluster = args.Contains("cluster");
var redis = await ConnectionMultiplexer.ConnectAsync(useCluster ? clusterSetup : sentinelSetup);
var db = redis.GetDatabase();

await db.StringSetAsync("{user:1}:name", "Asha");

var fresh = await db.StringGetAsync("{user:1}:name");
var maybeOld = await db.StringGetAsync("{user:1}:name", CommandFlags.PreferReplica);

Console.WriteLine($"{fresh} / {maybeOld}");`,
    },
    {
      type: 'list',
      items: [
        { en: 'Normal reads go to the primary. `CommandFlags.PreferReplica` spreads read load but may return old data.', gu: 'સામાન્ય read primary પર જાય છે. `CommandFlags.PreferReplica` read load વહેંચે છે પણ જૂનો data આપી શકે.' },
        { en: 'During a failover some commands fail for a few seconds, so handle errors and retry safe operations.', gu: 'Failover દરમિયાન થોડી second કેટલાક command નિષ્ફળ જાય છે, એટલે error સંભાળો અને સલામત કામ ફરી પ્રયત્ન કરો.' },
      ],
    },
  ],
  questions: [],
};

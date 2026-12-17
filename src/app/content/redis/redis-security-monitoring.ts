import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-security-monitoring',
  title: { en: 'Security and Monitoring', gu: 'Security અને Monitoring' },
  summary: { en: 'Lock the doors of your Redis server and watch its health.', gu: 'તમારા Redis server ના દરવાજા બંધ રાખો અને તેની તબિયત પર નજર રાખો.' },
  difficulty: 'Medium',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Security** decides who can reach Redis, who they are and what they may do. **Monitoring** shows whether it is healthy: speed, memory and errors.',
        gu: '**Security** નક્કી કરે છે કે Redis સુધી કોણ પહોંચી શકે, તે કોણ છે અને શું કરી શકે. **Monitoring** બતાવે છે કે તે તંદુરસ્ત છે કે નહીં: ઝડપ, memory અને error.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A Redis server open to the internet without a password can be found quickly by automated scanners. The data can be read or erased, and the machine itself can be put at risk. And without monitoring, you learn about a full memory only from angry users.',
        gu: 'Password વગર internet પર ખુલ્લું Redis server automated scanner ઝડપથી શોધી લે છે. Data વંચાઈ કે ભૂંસાઈ શકે, અને machine પણ જોખમમાં આવે. અને monitoring વગર memory ભરાયાની ખબર ગુસ્સે થયેલા user પાસેથી જ પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'The firewall is the compound wall, the ACL user is an ID card that opens only certain rooms, TLS is a sealed envelope, and monitoring is the regular health checkup.',
        gu: 'Firewall એ compound ની દીવાલ છે, ACL user અમુક જ ઓરડા ખોલતું ID card છે, TLS બંધ કવર છે, અને monitoring નિયમિત health checkup છે.',
      },
    },
    { type: 'h', text: { en: 'Layers of protection', gu: 'રક્ષણના સ્તર' } },
    {
      type: 'table',
      head: [
        { en: 'Layer', gu: 'સ્તર' },
        { en: 'What to do', gu: 'શું કરવું' },
      ],
      rows: [
        [{ en: 'Network', gu: 'Network' }, { en: 'Private network, `bind` to needed addresses, firewall, keep `protected-mode yes`.', gu: 'Private network, જરૂરી address પર જ `bind`, firewall, `protected-mode yes` રાખો.' }],
        [{ en: 'Identity', gu: 'ઓળખ' }, { en: 'One ACL user per app with a long random password; turn the `default` user off.', gu: 'દરેક app માટે એક ACL user લાંબા random password સાથે; `default` user બંધ કરો.' }],
        [{ en: 'Permissions', gu: 'પરવાનગી' }, { en: 'Allow only the needed commands, keys and channels.', gu: 'ફક્ત જરૂરી command, key અને channel ની છૂટ આપો.' }],
        [{ en: 'Encryption', gu: 'Encryption' }, { en: 'TLS for traffic that leaves the machine.', gu: 'Machine બહાર જતા traffic માટે TLS.' }],
        [{ en: 'System', gu: 'System' }, { en: 'Run as a non-root user and install updates.', gu: 'Non-root user તરીકે ચલાવો અને update install કરો.' }],
      ],
    },
    { type: 'h', text: { en: 'What to watch', gu: 'શેના પર નજર રાખવી' } },
    {
      type: 'table',
      head: [
        { en: 'Value from `INFO`', gu: '`INFO` ની value' },
        { en: 'Warning sign', gu: 'ચેતવણીનો સંકેત' },
      ],
      rows: [
        [{ en: '`used_memory` against `maxmemory`', gu: '`used_memory` અને `maxmemory`' }, { en: 'Close to the limit', gu: 'હદની નજીક' }],
        [{ en: '`keyspace_hits` and `keyspace_misses`', gu: '`keyspace_hits` અને `keyspace_misses`' }, { en: 'Hit ratio of a cache falling', gu: 'Cache નો hit ratio ઘટવો' }],
        [{ en: '`evicted_keys`', gu: '`evicted_keys`' }, { en: 'Rising fast', gu: 'ઝડપથી વધવું' }],
        [{ en: '`connected_clients`, `rejected_connections`', gu: '`connected_clients`, `rejected_connections`' }, { en: 'Sudden jump, or any rejection', gu: 'અચાનક ઉછાળો, કે કોઈ પણ rejection' }],
        [{ en: '`mem_fragmentation_ratio`', gu: '`mem_fragmentation_ratio`' }, { en: 'Stays well above 1.5 on a large dataset', gu: 'મોટા data પર સતત 1.5 થી ઘણું ઉપર' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Hit ratio = hits divided by (hits + misses). Watch the trend over days, not one single reading.',
        gu: 'Hit ratio = hits ને (hits + misses) વડે ભાગો. એક reading નહીં, દિવસો દરમિયાનનું વલણ જુઓ.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Publishing port 6379 with Docker on a public server.', gu: 'Public server પર Docker થી port 6379 publish કરવો.' },
        { en: 'Using the same all-powerful user for the app and the administrator.', gu: 'App અને administrator માટે એક જ સર્વશક્તિમાન user વાપરવો.' },
        { en: 'Writing passwords in source code or typing them on the command line, where they stay in shell history.', gu: 'Source code માં password લખવો કે command line પર type કરવો, જ્યાં તે shell history માં રહી જાય.' },
        { en: 'Leaving `MONITOR` running in production. It slows the server and prints the data of users.', gu: 'Production માં `MONITOR` ચાલુ રાખવું. તે server ધીમું કરે છે અને user નો data છાપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Close the network doors', gu: 'ઉદાહરણ 1: Network ના દરવાજા બંધ કરો' } },
    {
      type: 'p',
      text: {
        en: 'Listen only where needed. Here Redis accepts connections from the same machine and one private address, which is an example.',
        gu: 'જરૂર હોય ત્યાં જ સાંભળો. અહીં Redis એ જ machine અને એક private address પરથી connection સ્વીકારે છે; address ઉદાહરણ છે.',
      },
    },
    {
      type: 'code',
      code: `# redis.conf
bind 127.0.0.1 10.0.0.11
protected-mode yes
port 6379
aclfile /etc/redis/users.acl`,
    },
    {
      type: 'p',
      text: {
        en: 'Add a firewall rule that allows only your app servers to reach port 6379. The ACL file must exist before Redis starts.',
        gu: 'એવો firewall rule ઉમેરો કે ફક્ત તમારા app server port 6379 સુધી પહોંચે. Redis શરૂ થાય તે પહેલાં ACL file હોવી જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 2: A limited user for the app', gu: 'ઉદાહરણ 2: App માટે મર્યાદિત user' } },
    {
      type: 'p',
      text: {
        en: 'Run this as an administrator. The app may read and write only keys and channels starting with `shop:`, and no dangerous commands such as `FLUSHALL` or `KEYS`.',
        gu: 'આ administrator તરીકે ચલાવો. App ફક્ત `shop:` થી શરૂ થતી key અને channel વાંચી-લખી શકે, અને `FLUSHALL` કે `KEYS` જેવા જોખમી command નહીં.',
      },
    },
    {
      type: 'code',
      code: `ACL SETUSER shop-app on "><your-password>" ~shop:* &shop:* +@read +@write +@connection -@dangerous
ACL DRYRUN shop-app SET shop:cart:1 pen
ACL DRYRUN shop-app GET payroll:1
ACL DRYRUN shop-app FLUSHALL
ACL SAVE`,
      output: `OK
OK
"<message saying this user may not access the key>"
"<message saying this user may not run flushall>"
OK`,
    },
    {
      type: 'list',
      items: [
        { en: 'Replace `<your-password>` with a long random one. `ACL GENPASS` can create it.', gu: '`<your-password>` ની જગ્યાએ લાંબો random password મૂકો. `ACL GENPASS` તે બનાવી શકે.' },
        { en: 'The exact wording of the refusal depends on the version, so it is shown as a placeholder.', gu: 'ના પાડવાના ચોક્કસ શબ્દો version પર આધારિત છે, એટલે placeholder બતાવ્યું છે.' },
        { en: 'After you have a separate admin user and have tested it, disable the default one with `ACL SETUSER default off`.', gu: 'અલગ admin user બનાવીને ચકાસ્યા પછી `ACL SETUSER default off` થી default user બંધ કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 3: Encrypt with TLS', gu: 'ઉદાહરણ 3: TLS થી encrypt કરો' } },
    {
      type: 'p',
      text: {
        en: 'Turn the plain port off and open a TLS port. The certificate files come from your certificate authority.',
        gu: 'સાદો port બંધ કરો અને TLS port ખોલો. Certificate file તમારી certificate authority પાસેથી આવે છે.',
      },
    },
    {
      type: 'code',
      code: `# redis.conf
port 0
tls-port 6379
tls-cert-file /etc/redis/tls/redis.crt
tls-key-file /etc/redis/tls/redis.key
tls-ca-cert-file /etc/redis/tls/ca.crt
tls-auth-clients yes

# connect from the terminal
redis-cli --tls --cacert ca.crt --cert client.crt --key client.key -h redis.example.internal --user shop-app --askpass`,
    },
    {
      type: 'p',
      text: {
        en: '`tls-auth-clients yes` also demands a certificate from the client. `--askpass` asks for the password without showing or saving it. In .NET add `ssl=true` to the connection settings.',
        gu: '`tls-auth-clients yes` client પાસે પણ certificate માંગે છે. `--askpass` password બતાવ્યા કે સાચવ્યા વગર પૂછે છે. .NET માં connection settings માં `ssl=true` ઉમેરો.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Find slow commands', gu: 'ઉદાહરણ 4: ધીમા command શોધો' } },
    {
      type: 'p',
      text: {
        en: 'The **slow log** keeps commands that took longer than a limit, given in microseconds. 10000 means 10 milliseconds.',
        gu: '**Slow log** એવા command રાખે છે જેમણે હદ કરતાં વધુ સમય લીધો; હદ microsecond માં અપાય છે. 10000 એટલે 10 millisecond.',
      },
    },
    {
      type: 'code',
      code: `CONFIG SET slowlog-log-slower-than 10000
SLOWLOG RESET
SLOWLOG GET 1`,
      output: `OK
OK
1) 1) (integer) <entry id>
   2) (integer) <unix time>
   3) (integer) <duration in microseconds>
   4) 1) "KEYS"
      2) "*"
   5) "10.0.0.21:<port>"
   6) "<client name>"`,
    },
    {
      type: 'p',
      text: {
        en: 'The entry is an illustration of what you might see later. A usual fix is to replace `KEYS` with `SCAN`, or to break one huge key into smaller ones.',
        gu: 'આ entry પછી શું દેખાઈ શકે તેનું ઉદાહરણ છે. સામાન્ય ઉપાય `KEYS` ની જગ્યાએ `SCAN` વાપરવું, અથવા એક વિશાળ key ને નાની key માં વહેંચવી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A health and memory check', gu: 'ઉદાહરણ 5: તબિયત અને memory ની તપાસ' } },
    {
      type: 'p',
      text: {
        en: 'A routine you can follow when the app feels slow or memory keeps growing. Use an admin or monitoring user.',
        gu: 'App ધીમી લાગે કે memory વધતી રહે ત્યારે અનુસરવાની રીત. Admin કે monitoring user વાપરો.',
      },
    },
    {
      type: 'code',
      code: `# at the redis-cli prompt
INFO memory
INFO stats
INFO clients
MEMORY DOCTOR
MEMORY USAGE shop:cart:1

# in the terminal
redis-cli --user admin --askpass --memkeys
redis-cli --user admin --askpass --bigkeys`,
    },
    {
      type: 'list',
      items: [
        { en: '`INFO` gives the numbers from the table above. `MEMORY USAGE` returns the bytes used by one key.', gu: '`INFO` ઉપરના table ની સંખ્યા આપે છે. `MEMORY USAGE` એક key વાપરે તે byte આપે છે.' },
        { en: '`--memkeys` finds keys that use the most memory, `--bigkeys` the keys with the most elements. Both walk the keys with `SCAN`; run them at a quiet time.', gu: '`--memkeys` સૌથી વધુ memory વાપરતી key શોધે છે, `--bigkeys` સૌથી વધુ element વાળી key. બંને `SCAN` થી key તપાસે છે; શાંત સમયે ચલાવો.' },
        { en: 'For graphs and alerts, send these numbers to a tool such as Prometheus with Grafana, or look at them in Redis Insight.', gu: 'Graph અને alert માટે આ સંખ્યા Prometheus અને Grafana જેવા tool માં મોકલો, અથવા Redis Insight માં જુઓ.' },
      ],
    },
  ],
  questions: [],
};

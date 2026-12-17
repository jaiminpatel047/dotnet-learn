import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-network-commands',
  title: { en: 'curl, ping and netstat/ss', gu: 'curl, ping અને netstat/ss' },
  summary: { en: 'Check whether a server is reachable, listening and answering.', gu: 'Server સુધી પહોંચાય છે, તે સાંભળે છે અને જવાબ આપે છે કે નહીં તે તપાસો.' },
  difficulty: 'Medium',
  minutes: 19,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`ping` asks "can I reach that machine?". `ss` shows which **ports** are open on your machine. `curl` sends a real HTTP request and shows the answer. `netstat` is the older form of `ss`.',
        gu: '`ping` પૂછે છે "તે machine સુધી પહોંચાય છે?". `ss` તમારા machine પર કયા **ports** ખુલ્લા છે તે બતાવે છે. `curl` ખરી HTTP request મોકલીને જવાબ બતાવે છે. `netstat` એ `ss` નું જૂનું રૂપ છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: '"The API is not working" can mean many things. These commands show which layer is broken: the name, the network, the port or the application.',
        gu: '"API ચાલતી નથી" ના ઘણા અર્થ હોઈ શકે. આ commands બતાવે છે કે કયું સ્તર બગડ્યું છે: નામ, network, port કે application.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Visiting a shop: first check the road reaches it (`ping`), then whether the shutter is up (`ss` on the server), and finally ask for an item and see the reply (`curl`).',
        gu: 'દુકાને જવું હોય તો: પહેલાં રસ્તો પહોંચે છે તે જુઓ (`ping`), પછી shutter ખુલ્લું છે કે નહીં (server પર `ss`), અને છેલ્લે વસ્તુ માંગીને જવાબ જુઓ (`curl`).',
      },
    },
    { type: 'h', text: { en: 'Which tool answers what', gu: 'કયું tool કયો જવાબ આપે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Question', gu: 'સવાલ' },
        { en: 'Command', gu: 'Command' },
      ],
      rows: [
        [{ en: 'What IP is behind this name?', gu: 'આ નામ પાછળ કયો IP છે?' }, { en: '`getent hosts`, `dig`', gu: '`getent hosts`, `dig`' }],
        [{ en: 'Is the machine reachable?', gu: 'Machine સુધી પહોંચાય છે?' }, { en: '`ping`', gu: '`ping`' }],
        [{ en: 'Is my app listening?', gu: 'મારી app સાંભળે છે?' }, { en: '`ss -tlnp`', gu: '`ss -tlnp`' }],
        [{ en: 'Does the API answer correctly?', gu: 'API સાચો જવાબ આપે છે?' }, { en: '`curl`', gu: '`curl`' }],
      ],
    },
    { type: 'h', text: { en: 'Reading the errors', gu: 'Errors કેવી રીતે વાંચવી' } },
    {
      type: 'list',
      items: [
        { en: '**Could not resolve host**: a DNS or spelling problem.', gu: '**Could not resolve host**: DNS કે spelling ની સમસ્યા.' },
        { en: '**Connection refused**: the machine answered, but nothing listens on that port.', gu: '**Connection refused**: machine એ જવાબ આપ્યો, પણ તે port પર કોઈ સાંભળતું નથી.' },
        { en: '**Connection timed out**: no answer at all. Often a firewall or a wrong address.', gu: '**Connection timed out**: કોઈ જવાબ જ નહીં. ઘણી વાર firewall કે ખોટું સરનામું.' },
        { en: '**HTTP 500**: the network is fine, the application has failed.', gu: '**HTTP 500**: network બરાબર છે, application નિષ્ફળ ગઈ છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Deciding a server is down because `ping` fails. Many servers block ping but serve HTTP normally.', gu: '`ping` નિષ્ફળ જાય એટલે server બંધ છે એમ માનવું. ઘણા servers ping રોકે છે પણ HTTP બરાબર આપે છે.' },
        { en: 'Listening on `127.0.0.1` and expecting other machines to connect.', gu: '`127.0.0.1` પર સાંભળીને બીજા machines જોડાશે એવી આશા રાખવી.' },
        { en: 'Using `curl -k` to silence certificate errors and leaving it in scripts. It removes the protection of HTTPS.', gu: 'Certificate errors દબાવવા `curl -k` વાપરીને scripts માં રહેવા દેવું. તે HTTPS નું રક્ષણ કાઢી નાખે છે.' },
        { en: 'Probing machines you do not own. Test only your own systems or ones you have permission for.', gu: 'પોતાના ન હોય તેવા machines તપાસવા. ફક્ત પોતાના કે જેની પરવાનગી હોય તે systems જ test કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: ping your own machine', gu: 'ઉદાહરણ 1: પોતાના machine ને ping' } },
    {
      type: 'p',
      text: {
        en: '`127.0.0.1` is always your own computer. `-c 2` sends two packets and stops. Sample output:',
        gu: '`127.0.0.1` હંમેશા તમારું પોતાનું computer છે. `-c 2` બે packets મોકલીને અટકે છે. નમૂનાનું output:',
      },
    },
    {
      type: 'code',
      code: `ping -c 2 127.0.0.1`,
      output: `PING 127.0.0.1 (127.0.0.1) 56(84) bytes of data.
64 bytes from 127.0.0.1: icmp_seq=1 ttl=64 time=0.031 ms
64 bytes from 127.0.0.1: icmp_seq=2 ttl=64 time=0.045 ms

--- 127.0.0.1 ping statistics ---
2 packets transmitted, 2 received, 0% packet loss, time 1001ms`,
    },
    {
      type: 'p',
      text: {
        en: '`time` is the round trip in milliseconds. On Windows the option is `-n` instead of `-c`.',
        gu: '`time` એ જઈને પાછા આવવાનો સમય milliseconds માં છે. Windows પર `-c` ને બદલે `-n` વપરાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: See what is listening', gu: 'ઉદાહરણ 2: કોણ સાંભળે છે તે જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`-t` TCP, `-l` listening, `-n` numbers instead of names, `-p` the program. `sudo` is needed to see programs of other users. Sample output:',
        gu: '`-t` TCP, `-l` listening, `-n` નામને બદલે નંબર, `-p` program. બીજા users ના programs જોવા `sudo` જોઈએ. નમૂનાનું output:',
      },
    },
    {
      type: 'code',
      code: `sudo ss -tlnp
sudo netstat -tlnp    # older systems`,
      output: `State   Local Address:Port   Process
LISTEN  0.0.0.0:22           users:(("sshd",pid=412,fd=3))
LISTEN  127.0.0.1:5432       users:(("postgres",pid=1290,fd=5))
LISTEN  0.0.0.0:8080         users:(("dotnet",pid=903,fd=210))`,
    },
    {
      type: 'p',
      text: {
        en: '`0.0.0.0` accepts connections from any network card. The database here listens only on `127.0.0.1`, which is safer.',
        gu: '`0.0.0.0` કોઈ પણ network card પરથી connections સ્વીકારે છે. અહીં database ફક્ત `127.0.0.1` પર સાંભળે છે, જે વધુ સુરક્ષિત છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Look at an HTTP answer with curl', gu: 'ઉદાહરણ 3: curl થી HTTP જવાબ જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`-i` shows the status line and headers along with the body. `-v` shows the whole conversation, which helps with TLS problems.',
        gu: '`-i` body સાથે status line અને headers બતાવે છે. `-v` આખી વાતચીત બતાવે છે, જે TLS ની સમસ્યામાં મદદ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `curl -i http://localhost:8080/health
curl -I https://example.com        # headers only
curl -v https://example.com
curl -sL -o page.html https://example.com`,
    },
    { type: 'h', text: { en: 'Example 4: Send JSON to an API', gu: 'ઉદાહરણ 4: API ને JSON મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'Keep the token in a variable so it is not written in the script. `--fail-with-body` makes curl return an error code for 4xx and 5xx.',
        gu: 'Token ને variable માં રાખો એટલે script માં લખાય નહીં. `--fail-with-body` થી 4xx અને 5xx માટે curl error code આપે છે.',
      },
    },
    {
      type: 'code',
      code: `curl --fail-with-body -X POST http://localhost:8080/api/orders \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $API_TOKEN" \\
  -d '{"productId": 7, "quantity": 2}'`,
    },
    { type: 'h', text: { en: 'Example 5: A health check script', gu: 'ઉદાહરણ 5: Health check script' } },
    {
      type: 'p',
      text: {
        en: '`-w` prints chosen details. The script reads only the status code and gives a clear result.',
        gu: '`-w` પસંદ કરેલી વિગતો print કરે છે. Script ફક્ત status code વાંચીને સ્પષ્ટ પરિણામ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `#!/usr/bin/env bash
url="\${1:-http://localhost:8080/health}"

code=$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$url")

if [[ "$code" == "200" ]]; then
  echo "healthy"
elif [[ "$code" == "000" ]]; then
  echo "no response from $url"
  exit 1
else
  echo "unhealthy, status $code"
  exit 1
fi`,
    },
    {
      type: 'list',
      items: [
        { en: '`000` means no HTTP answer came: refused, timed out or name not found.', gu: '`000` એટલે કોઈ HTTP જવાબ આવ્યો નથી: refused, timeout કે નામ ન મળ્યું.' },
        { en: '`--max-time` stops the script from waiting for ever.', gu: '`--max-time` script ને અનંત રાહ જોતાં અટકાવે છે.' },
        { en: 'Add `%{time_total}` to `-w` to see how long the request took.', gu: 'Request માં કેટલો સમય લાગ્યો તે જોવા `-w` માં `%{time_total}` ઉમેરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Check in order: name, reach, port, then HTTP. Each step that works removes one suspect.',
        gu: 'ક્રમમાં તપાસો: નામ, પહોંચ, port, પછી HTTP. સફળ થતું દરેક પગલું એક શંકા દૂર કરે છે.',
      },
    },
  ],
  questions: [],
};

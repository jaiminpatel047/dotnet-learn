import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-high-availability',
  title: { en: 'High Availability', gu: 'High Availability' },
  summary: { en: 'Keep the system usable almost all the time by removing single points of failure and switching over quickly.', gu: 'Single point of failure દૂર કરીને અને ઝડપથી switch over કરીને system ને લગભગ હંમેશા વાપરવા લાયક રાખો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**High availability** (HA) means the system is up and answering for a very high share of the time. A **single point of failure** is any one part whose failure stops everything. HA work is mostly finding those parts and adding a spare.',
        gu: '**High availability** (HA) એટલે system ખૂબ મોટા ભાગના સમય માટે ચાલુ હોય અને જવાબ આપતી હોય. **Single point of failure** એવો કોઈ એક ભાગ છે જે બગડે તો બધું અટકે. HA નું કામ મુખ્યત્વે એવા ભાગો શોધીને વધારાનો ભાગ ઉમેરવાનું છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Disks die, servers restart for patches and a whole data center can lose power. If a shop is down during a festival sale, the customers go somewhere else.',
        gu: 'Disks બગડે છે, patch માટે servers restart થાય છે અને આખા data center ની વીજળી જઈ શકે છે. તહેવારના sale વખતે shop બંધ હોય તો customers બીજે જતા રહે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A hospital has a main power line and a generator. The generator is useless if nobody tests it or if it needs an hour to start. A spare counts only when the switch to it really works.',
        gu: 'Hospital માં મુખ્ય વીજ line અને generator બંને હોય છે. Generator ને કોઈ test ન કરે અથવા ચાલુ થતાં કલાક લાગે તો તે નકામું છે. Spare ત્યારે જ કામનો જ્યારે તેના પર switch ખરેખર થાય.',
      },
    },
    { type: 'h', text: { en: 'Counting the nines', gu: 'Nines ની ગણતરી' } },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Availability', gu: 'Availability' }, { en: 'Share of time the system works, such as 99.9%.', gu: 'System કામ કરે તે સમયનો ભાગ, જેમ કે 99.9%.' }],
        [{ en: 'RTO', gu: 'RTO' }, { en: 'How long you may take to recover.', gu: 'Recover થવા માટે વધુમાં વધુ કેટલો સમય ચાલે.' }],
        [{ en: 'RPO', gu: 'RPO' }, { en: 'How much recent data you may lose.', gu: 'તાજેતરનો કેટલો data ગુમાવવો ચાલે.' }],
      ],
    },
    { type: 'h', text: { en: 'Ways to keep a spare', gu: 'Spare રાખવાની રીતો' } },
    {
      type: 'list',
      items: [
        { en: '**Active-active**: all copies serve traffic. If one dies, the others take its share, so they need free capacity.', gu: '**Active-active**: બધી copies traffic સંભાળે છે. એક બંધ થાય તો બાકીની તેનો ભાગ લે છે, એટલે તેમનામાં ફાજલ capacity જોઈએ.' },
        { en: '**Active-passive**: one serves, the other waits. Simpler for data, but the switch takes time.', gu: '**Active-passive**: એક સેવા આપે છે, બીજું રાહ જુએ છે. Data માટે સરળ, પણ switch માં સમય લાગે છે.' },
        { en: 'Put the copies in different zones or buildings, so that one accident cannot take both.', gu: 'Copies ને અલગ zones કે buildings માં રાખો, જેથી એક અકસ્માત બંનેને ન લઈ જાય.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Two app servers but only one database or one load balancer.', gu: 'App server બે, પણ database કે load balancer એક જ.' },
        { en: 'Never practising failover, and finding out during a real outage that it does not work.', gu: 'Failover નો કદી અભ્યાસ ન કરવો, અને સાચા outage વખતે ખબર પડવી કે તે ચાલતું નથી.' },
        { en: 'Thinking replication is a backup. A wrong `DELETE` is copied to every replica.', gu: 'Replication ને backup માનવું. ખોટું `DELETE` દરેક replica માં પણ copy થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: What the nines mean', gu: 'ઉદાહરણ 1: Nines નો અર્થ' } },
    {
      type: 'p',
      text: {
        en: 'This turns a percentage into allowed downtime in a 30 day month.',
        gu: 'આ percentage ને 30 દિવસના મહિનામાં ચાલે તેટલા downtime માં ફેરવે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Globalization;

double minutesInMonth = 30 * 24 * 60;

foreach (var percent in new[] { 99.0, 99.9, 99.99, 99.999 })
{
    var down = minutesInMonth * (100 - percent) / 100;
    var text = down.ToString("0.0", CultureInfo.InvariantCulture);
    Console.WriteLine($"{percent.ToString(CultureInfo.InvariantCulture)}% -> {text} minutes down");
}`,
      output: `99% -> 432.0 minutes down
99.9% -> 43.2 minutes down
99.99% -> 4.3 minutes down
99.999% -> 0.4 minutes down`,
    },
    { type: 'h', text: { en: 'Example 2: Chains and spares', gu: 'ઉદાહરણ 2: સાંકળ અને spares' } },
    {
      type: 'p',
      text: {
        en: 'If a request needs every part (series), the numbers multiply and get worse. If any one copy is enough (parallel), the chance of all failing together gets very small. This assumes failures are independent.',
        gu: 'Request ને દરેક ભાગ જોઈતો હોય (series) તો આંકડા ગુણાય છે અને ઘટે છે. કોઈ એક copy પૂરતી હોય (parallel) તો બધી સાથે બગડવાની શક્યતા ખૂબ નાની થાય છે. અહીં માની લીધું છે કે failures એકબીજાથી સ્વતંત્ર છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Globalization;

double Series(params double[] parts) => parts.Aggregate(1.0, (all, a) => all * a);
double Parallel(double one, int copies) => 1 - Math.Pow(1 - one, copies);
string Show(double a) => (a * 100).ToString("0.000", CultureInfo.InvariantCulture) + "%";

Console.WriteLine($"lb, app, db in a chain: {Show(Series(0.999, 0.99, 0.995))}");
Console.WriteLine($"two app servers: {Show(Parallel(0.99, 2))}");
Console.WriteLine($"all layers doubled: {Show(Series(Parallel(0.999, 2), Parallel(0.99, 2), Parallel(0.995, 2)))}");`,
      output: `lb, app, db in a chain: 98.406%
two app servers: 99.990%
all layers doubled: 99.987%`,
    },
    { type: 'h', text: { en: 'Example 3: A standby server in nginx', gu: 'ઉદાહરણ 3: nginx માં standby server' } },
    {
      type: 'p',
      text: {
        en: 'The `backup` server gets traffic only when the main ones are unavailable. After 3 failed attempts nginx skips a server for 10 seconds.',
        gu: '`backup` server ને traffic ત્યારે જ મળે જ્યારે મુખ્ય servers ઉપલબ્ધ ન હોય. 3 નિષ્ફળ પ્રયાસ પછી nginx તે server ને 10 second માટે છોડી દે છે.',
      },
    },
    {
      type: 'code',
      code: `upstream shop_api {
    server 10.0.1.11:8080 max_fails=3 fail_timeout=10s;
    server 10.0.2.11:8080 max_fails=3 fail_timeout=10s;
    server 10.0.3.11:8080 backup;
}

server {
    listen 80;
    server_name shop.example.com;

    location / {
        proxy_pass http://shop_api;
        proxy_next_upstream error timeout http_502 http_503;
        proxy_connect_timeout 2s;
    }
}`,
    },
    { type: 'h', text: { en: 'Example 4: Failover with a lease', gu: 'ઉદાહરણ 4: Lease વડે failover' } },
    {
      type: 'p',
      text: {
        en: 'Only one node may be primary. It holds a **lease** that it must renew. The growing **term** number lets storage reject an old primary that wakes up late, which prevents **split brain**. Time is a plain number here.',
        gu: 'Primary ફક્ત એક node હોઈ શકે. તેની પાસે **lease** હોય છે જે તેણે renew કરવો પડે છે. વધતા જતા **term** number થી storage મોડા જાગેલા જૂના primary ને ના પાડે છે, અને **split brain** અટકે છે. અહીં સમય સાદો number છે.',
      },
    },
    {
      type: 'code',
      code: `var lease = new Lease();
var storage = new Storage();

var termA = lease.TryTake("node-a", now: 0);
Console.WriteLine(storage.Write(termA!.Value, "order 1"));

Console.WriteLine($"node-b at t=5: {lease.TryTake("node-b", now: 5)?.ToString() ?? "lease busy"}");

// node-a freezes and does not renew
var termB = lease.TryTake("node-b", now: 12);
Console.WriteLine($"node-b at t=12: term {termB}");
Console.WriteLine(storage.Write(termB!.Value, "order 2"));
Console.WriteLine(storage.Write(termA.Value, "order 3"));

class Lease
{
    private string? owner;
    private int expiresAt;
    private int term;

    public int? TryTake(string node, int now)
    {
        if (owner is not null && owner != node && now < expiresAt)
        {
            return null;
        }

        if (owner != node || now >= expiresAt)
        {
            term++;
        }

        owner = node;
        expiresAt = now + 10;
        return term;
    }
}

class Storage
{
    private int newestTerm;

    public string Write(int term, string data)
    {
        if (term < newestTerm)
        {
            return $"{data}: rejected, old term {term}";
        }

        newestTerm = term;
        return $"{data}: saved in term {term}";
    }
}`,
      output: `order 1: saved in term 1
node-b at t=5: lease busy
node-b at t=12: term 2
order 2: saved in term 2
order 3: rejected, old term 1`,
    },
    { type: 'h', text: { en: 'Example 5: A plan for a shop', gu: 'ઉદાહરણ 5: Shop માટે plan' } },
    {
      type: 'p',
      text: {
        en: 'Walk through every box and ask "what if this one dies?". Each layer here has an answer.',
        gu: 'દરેક box પર જઈને પૂછો "આ બંધ થાય તો?". અહીં દરેક layer પાસે જવાબ છે.',
      },
    },
    {
      type: 'code',
      code: `                    DNS
                     |
          Load balancer pair (managed)
              /                \\
      Zone 1                    Zone 2
   api server x2             api server x2
   cache primary             cache replica
   database primary ----->   database standby
                   synchronous copy
              \\                /
        backups stored in another region

Dies: one api server  -> others take the traffic
Dies: database primary -> standby is promoted (RPO near 0)
Dies: whole region     -> restore from backup (RTO in hours)`,
    },
    {
      type: 'tip',
      text: {
        en: 'Each extra nine costs much more than the one before. Ask the business how much downtime it can really accept, then design for that.',
        gu: 'દરેક વધારાનો nine પહેલા કરતાં ઘણો મોંઘો પડે છે. Business ને પૂછો કે ખરેખર કેટલો downtime ચાલે, પછી તે મુજબ design કરો.',
      },
    },
  ],
  questions: [],
};

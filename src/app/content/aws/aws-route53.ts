import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-route53',
  title: { en: 'Amazon Route 53', gu: 'Amazon Route 53' },
  summary: { en: 'Point your domain name to your AWS application and steer traffic with DNS.', gu: 'તમારું domain name AWS application તરફ વાળો અને DNS થી traffic ને દિશા આપો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Amazon Route 53** is the DNS service of AWS. It can register domain names, answer DNS queries for them, and check whether your endpoints are healthy.',
        gu: '**Amazon Route 53** એ AWS ની DNS service છે. તે domain name register કરી શકે, તેના DNS query ના જવાબ આપી શકે, અને તમારા endpoint healthy છે કે નહીં તે તપાસી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'AWS resources get long names such as `shop-alb-123456.ap-south-1.elb.amazonaws.com`, and their IP addresses can change. Users want `example.com`.',
        gu: 'AWS resources ને `shop-alb-123456.ap-south-1.elb.amazonaws.com` જેવા લાંબા નામ મળે છે, અને તેમના IP address બદલાઈ શકે. Users ને `example.com` જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like a phone directory that is also a receptionist: it finds the number for a name, and if one desk is closed it gives you another one.',
        gu: 'તે phone directory જેવું છે જે receptionist પણ છે: નામ પરથી number શોધે, અને એક desk બંધ હોય તો બીજો આપે.',
      },
    },
    { type: 'h', text: { en: 'Key ideas', gu: 'મુખ્ય વિચારો' } },
    {
      type: 'list',
      items: [
        { en: 'A **hosted zone** holds the records of one domain. A **public** zone answers the internet; a **private** zone answers only inside chosen VPCs.', gu: '**Hosted zone** એક domain ના records રાખે છે. **Public** zone internet ને જવાબ આપે; **private** zone ફક્ત પસંદ કરેલા VPC ની અંદર.' },
        { en: 'An **alias record** is a Route 53 feature that points to AWS resources such as a load balancer. It follows their IP changes.', gu: '**Alias record** એ Route 53 નું feature છે જે load balancer જેવા AWS resource તરફ point કરે છે. તેના IP બદલાય તો આપમેળે અનુસરે છે.' },
        { en: 'A `CNAME` cannot sit on the bare domain (`example.com`); an alias record can.', gu: '`CNAME` ખાલી domain (`example.com`) પર ન મૂકી શકાય; alias record મૂકી શકાય.' },
        { en: 'DNS answers are cached for their **TTL**, so a change is not seen by everyone at once.', gu: 'DNS ના જવાબ **TTL** સુધી cache થાય છે, એટલે ફેરફાર બધાને એકસાથે નથી દેખાતો.' },
      ],
    },
    { type: 'h', text: { en: 'Routing policies', gu: 'Routing policy' } },
    {
      type: 'table',
      head: [
        { en: 'Policy', gu: 'Policy' },
        { en: 'The answer depends on', gu: 'જવાબ શેના પર આધાર રાખે' },
      ],
      rows: [
        [{ en: 'Simple', gu: 'Simple' }, { en: 'Nothing: one fixed record.', gu: 'કંઈ નહીં: એક નક્કી record.' }],
        [{ en: 'Weighted', gu: 'Weighted' }, { en: 'Shares you set, such as 90 and 10.', gu: 'તમે નક્કી કરેલા ભાગ, જેમ કે 90 અને 10.' }],
        [{ en: 'Failover', gu: 'Failover' }, { en: 'Whether the primary is healthy.', gu: 'Primary healthy છે કે નહીં.' }],
        [{ en: 'Latency', gu: 'Latency' }, { en: 'Which Region gives the lowest delay.', gu: 'કયા Region થી સૌથી ઓછો delay મળે.' }],
        [{ en: 'Geolocation', gu: 'Geolocation' }, { en: 'Where the user is.', gu: 'User ક્યાં છે.' }],
        [{ en: 'Multivalue answer', gu: 'Multivalue answer' }, { en: 'Returns several healthy records.', gu: 'ઘણા healthy records પાછા આપે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Creating a hosted zone but leaving the domain pointed at other **name servers**, so nothing changes.', gu: 'Hosted zone બનાવવું પણ domain બીજા **name server** પર જ રાખવું, એટલે કંઈ બદલાતું નથી.' },
        { en: 'Expecting instant failover. Health check time plus cached TTL both add delay.', gu: 'તરત failover ની અપેક્ષા. Health check નો સમય અને cache થયેલો TTL બંને વિલંબ ઉમેરે છે.' },
        { en: 'Leaving a record that points to a deleted resource. Someone else may be able to take it over, so remove old records.', gu: 'Delete થયેલા resource તરફ point કરતો record રહેવા દેવો. કોઈ બીજું તેનો કબજો લઈ શકે, એટલે જૂના records કાઢો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: From name to application', gu: 'ઉદાહરણ 1: નામથી application સુધી' } },
    {
      type: 'p',
      text: {
        en: 'DNS only tells the browser where to go. The web traffic itself does not pass through Route 53.',
        gu: 'DNS ફક્ત browser ને કહે છે ક્યાં જવું. Web traffic પોતે Route 53 માંથી પસાર થતો નથી.',
      },
    },
    {
      type: 'code',
      code: `1. Browser asks DNS:  where is example.com?
2. Route 53:          alias -> load balancer, here are its IPs
3. Browser -> load balancer -> web app   (HTTPS)`,
    },
    { type: 'h', text: { en: 'Example 2: Point the bare domain at a load balancer', gu: 'ઉદાહરણ 2: ખાલી domain ને load balancer તરફ વાળો' } },
    {
      type: 'p',
      text: {
        en: 'Save this as `alias.json` and run `aws route53 change-resource-record-sets --hosted-zone-id <your-zone-id> --change-batch file://alias.json`. The inner `HostedZoneId` belongs to the load balancer, not to your zone; `aws elbv2 describe-load-balancers` shows it as `CanonicalHostedZoneId`.',
        gu: 'આને `alias.json` તરીકે save કરો અને `aws route53 change-resource-record-sets --hosted-zone-id <your-zone-id> --change-batch file://alias.json` ચલાવો. અંદરનો `HostedZoneId` load balancer નો છે, તમારા zone નો નહીં; `aws elbv2 describe-load-balancers` તેને `CanonicalHostedZoneId` તરીકે બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "Changes": [
    {
      "Action": "UPSERT",
      "ResourceRecordSet": {
        "Name": "example.com",
        "Type": "A",
        "AliasTarget": {
          "HostedZoneId": "ZALBZONEEXAMPLE",
          "DNSName": "shop-alb-123456.ap-south-1.elb.amazonaws.com",
          "EvaluateTargetHealth": true
        }
      }
    }
  ]
}`,
    },
    { type: 'h', text: { en: 'Example 3: Try a new version on 10% of users', gu: 'ઉદાહરણ 3: નવું version 10% users પર અજમાવો' } },
    {
      type: 'p',
      text: {
        en: 'Two **weighted** records share a name. Each needs its own `SetIdentifier`.',
        gu: 'બે **weighted** records નું નામ એક જ છે. દરેકને પોતાનો `SetIdentifier` જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `{
  "Changes": [
    {
      "Action": "UPSERT",
      "ResourceRecordSet": {
        "Name": "api.example.com",
        "Type": "A",
        "SetIdentifier": "current",
        "Weight": 90,
        "TTL": 60,
        "ResourceRecords": [{ "Value": "192.0.2.10" }]
      }
    },
    {
      "Action": "UPSERT",
      "ResourceRecordSet": {
        "Name": "api.example.com",
        "Type": "A",
        "SetIdentifier": "new",
        "Weight": 10,
        "TTL": 60,
        "ResourceRecords": [{ "Value": "192.0.2.20" }]
      }
    }
  ]
}`,
    },
    { type: 'h', text: { en: 'Example 4: What weights mean', gu: 'ઉદાહરણ 4: Weight નો અર્થ' } },
    {
      type: 'p',
      text: {
        en: 'A record gets its weight divided by the total weight. This model uses a fixed seed pattern instead of chance, so the result is easy to check.',
        gu: 'Record ને તેનો weight ભાગ્યા કુલ weight જેટલો ભાગ મળે છે. આ model random ને બદલે નક્કી pattern વાપરે છે, જેથી પરિણામ સહેલાઈથી ચકાસી શકાય.',
      },
    },
    {
      type: 'code',
      code: `var records = new (string Name, int Weight)[] { ("current", 90), ("new", 10) };
int total = records.Sum(r => r.Weight);
var hits = records.ToDictionary(r => r.Name, _ => 0);

for (int query = 0; query < 1000; query++)
{
    int ticket = query % total;

    foreach (var record in records)
    {
        if (ticket < record.Weight)
        {
            hits[record.Name]++;
            break;
        }
        ticket -= record.Weight;
    }
}

foreach (var record in records)
{
    Console.WriteLine($"{record.Name}: {hits[record.Name]} of 1000");
}`,
      output: `current: 900 of 1000
new: 100 of 1000`,
    },
    {
      type: 'p',
      text: {
        en: 'In real life the split is only approximate, because resolvers cache one answer and many users may share a resolver.',
        gu: 'વાસ્તવમાં વહેંચણી આશરે જ થાય છે, કારણ કે resolver એક જવાબ cache કરે છે અને ઘણા users એક resolver વાપરી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Fail over to a backup site', gu: 'ઉદાહરણ 5: Backup site પર failover' } },
    {
      type: 'p',
      text: {
        en: 'A health check watches the primary. When it fails, Route 53 answers with the secondary, for example a simple "we will be back" page.',
        gu: 'Health check primary પર નજર રાખે છે. તે નિષ્ફળ જાય તો Route 53 secondary નો જવાબ આપે છે, જેમ કે સાદું "અમે જલ્દી પાછા આવીશું" page.',
      },
    },
    {
      type: 'code',
      code: `aws route53 create-health-check --caller-reference shop-check-001 \\
  --health-check-config '{
    "Type": "HTTPS",
    "FullyQualifiedDomainName": "primary.example.com",
    "Port": 443,
    "ResourcePath": "/health",
    "RequestInterval": 30,
    "FailureThreshold": 3
  }'

# then create two records with the same name, "www.example.com":
#   primary:   "Failover": "PRIMARY",   "SetIdentifier": "main",
#              "HealthCheckId": "<id returned above>"
#   secondary: "Failover": "SECONDARY", "SetIdentifier": "backup"`,
    },
    {
      type: 'tip',
      text: {
        en: 'Hosted zones, health checks and queries are charged. Delete practice zones and checks when you finish.',
        gu: 'Hosted zone, health check અને query નો ખર્ચ થાય છે. Practice પૂરી થાય એટલે zone અને check delete કરો.',
      },
    },
  ],
  questions: [],
};

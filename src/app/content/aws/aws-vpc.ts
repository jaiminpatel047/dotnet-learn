import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-vpc',
  title: { en: 'Amazon VPC', gu: 'Amazon VPC' },
  summary: { en: 'Build your own private network in AWS and decide what can reach what.', gu: 'AWS માં પોતાનું private network બનાવો અને નક્કી કરો કે કોણ કોના સુધી પહોંચી શકે.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **VPC** (Virtual Private Cloud) is your own isolated network inside an AWS Region. You choose its IP address range, cut it into **subnets** and control the traffic.',
        gu: '**VPC** (Virtual Private Cloud) એ AWS Region ની અંદરનું તમારું પોતાનું અલગ network છે. તમે તેની IP address range પસંદ કરો, તેને **subnet** માં વહેંચો અને traffic control કરો.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A database should not be reachable from the internet, while a load balancer must be. A VPC lets you put each one in the right place.',
        gu: 'Database internet પરથી પહોંચી શકાય તેવું ન હોવું જોઈએ, જ્યારે load balancer પહોંચી શકાય તેવું હોવું જ જોઈએ. VPC થી દરેકને યોગ્ય જગ્યાએ મૂકી શકાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a gated office campus. The reception is open to visitors, the record room is inside with no door to the street, and guards check who goes where.',
        gu: 'દરવાજાવાળું office campus વિચારો. Reception મુલાકાતીઓ માટે ખુલ્લું છે, record room અંદર છે અને રસ્તા પર તેનો દરવાજો નથી, અને guard તપાસે છે કે કોણ ક્યાં જાય.',
      },
    },
    { type: 'h', text: { en: 'The pieces', gu: 'ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Piece', gu: 'ભાગ' },
        { en: 'Job', gu: 'કામ' },
      ],
      rows: [
        [{ en: 'Subnet', gu: 'Subnet' }, { en: 'A slice of the address range, inside exactly one AZ.', gu: 'Address range નો ટુકડો, બરાબર એક AZ ની અંદર.' }],
        [{ en: 'Route table', gu: 'Route table' }, { en: 'Says where traffic leaving a subnet goes.', gu: 'Subnet માંથી નીકળતો traffic ક્યાં જાય તે કહે છે.' }],
        [{ en: 'Internet gateway', gu: 'Internet gateway' }, { en: 'The door between the VPC and the internet.', gu: 'VPC અને internet વચ્ચેનો દરવાજો.' }],
        [{ en: 'NAT gateway', gu: 'NAT gateway' }, { en: 'Lets private servers start connections out, without accepting connections in.', gu: 'Private server બહાર connection શરૂ કરી શકે, પણ બહારથી અંદર ન આવી શકે.' }],
        [{ en: 'VPC endpoint', gu: 'VPC endpoint' }, { en: 'A private path to AWS services such as S3.', gu: 'S3 જેવી AWS service સુધીનો private રસ્તો.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A subnet is **public** only because its route table has a direct route to an internet gateway. Without that route it is private.',
        gu: 'Subnet ફક્ત એટલા માટે **public** છે કે તેના route table માં internet gateway નો સીધો route છે. એ route ન હોય તો તે private છે.',
      },
    },
    { type: 'h', text: { en: 'Two layers of firewall', gu: 'Firewall ના બે સ્તર' } },
    {
      type: 'table',
      head: [
        { en: '', gu: '' },
        { en: 'Security group', gu: 'Security group' },
        { en: 'Network ACL', gu: 'Network ACL' },
      ],
      rows: [
        [{ en: 'Protects', gu: 'કોને બચાવે' }, { en: 'A resource (network interface).', gu: 'Resource (network interface).' }, { en: 'A whole subnet.', gu: 'આખું subnet.' }],
        [{ en: 'Rules', gu: 'નિયમ' }, { en: 'Allow only.', gu: 'ફક્ત allow.' }, { en: 'Allow and deny, checked in number order.', gu: 'Allow અને deny, નંબરના ક્રમમાં ચકાસાય.' }],
        [{ en: 'Reply traffic', gu: 'જવાબનો traffic' }, { en: 'Allowed automatically (**stateful**).', gu: 'આપમેળે allow (**stateful**).' }, { en: 'Needs its own rule (**stateless**).', gu: 'અલગ નિયમ જોઈએ (**stateless**).' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Choosing an address range that is too small, or that overlaps your office network or another VPC you want to connect.', gu: 'બહુ નાની address range લેવી, અથવા office network કે જોડવાના બીજા VPC સાથે overlap થતી range લેવી.' },
        { en: 'Forgetting that a **NAT gateway** is charged per hour and per GB even in a test account. Delete unused ones.', gu: '**NAT gateway** test account માં પણ કલાક અને GB પ્રમાણે ખર્ચ લે છે તે ભૂલી જવું. ન વપરાતા delete કરો.' },
        { en: 'Putting a database in a public subnet.', gu: 'Database ને public subnet માં મૂકવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A usual two-zone layout', gu: 'ઉદાહરણ 1: બે zone ની સામાન્ય ગોઠવણ' } },
    {
      type: 'p',
      text: {
        en: 'Only the load balancer and NAT gateway live in public subnets. Application and database stay private.',
        gu: 'ફક્ત load balancer અને NAT gateway public subnet માં રહે છે. Application અને database private રહે છે.',
      },
    },
    {
      type: 'code',
      code: `VPC 10.0.0.0/16
                 AZ a                          AZ b
public    10.0.1.0/24                   10.0.2.0/24
          load balancer, NAT gateway    load balancer
app       10.0.11.0/24 (private)        10.0.12.0/24 (private)
          web app                       web app
data      10.0.21.0/24 (private)        10.0.22.0/24 (private)
          database primary              database standby`,
    },
    { type: 'h', text: { en: 'Example 2: Usable addresses in a subnet', gu: 'ઉદાહરણ 2: Subnet માં વાપરી શકાય તેવા address' } },
    {
      type: 'p',
      text: {
        en: 'AWS keeps **5 addresses** in every subnet (the first four and the last one). Subnets can be from `/16` to `/28`.',
        gu: 'AWS દરેક subnet માં **5 address** પોતાની પાસે રાખે છે (પહેલા ચાર અને છેલ્લું). Subnet `/16` થી `/28` સુધી હોઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `foreach (int prefix in new[] { 16, 20, 24, 28 })
{
    int total = 1 << (32 - prefix);
    Console.WriteLine($"/{prefix}: {total} total, {total - 5} usable");
}`,
      output: `/16: 65536 total, 65531 usable
/20: 4096 total, 4091 usable
/24: 256 total, 251 usable
/28: 16 total, 11 usable`,
    },
    { type: 'h', text: { en: 'Example 3: Public and private route tables', gu: 'ઉદાહરણ 3: Public અને private route table' } },
    {
      type: 'p',
      text: {
        en: 'The most specific matching route wins. `local` covers traffic inside the VPC; `0.0.0.0/0` means everything else.',
        gu: 'સૌથી ચોક્કસ મળતો route લાગુ પડે છે. `local` VPC ની અંદરના traffic માટે છે; `0.0.0.0/0` એટલે બાકીનું બધું.',
      },
    },
    {
      type: 'code',
      code: `Public subnet route table
Destination      Target
10.0.0.0/16      local
0.0.0.0/0        internet gateway (igw-...)

Private subnet route table
Destination      Target
10.0.0.0/16      local
0.0.0.0/0        NAT gateway (nat-...)`,
    },
    { type: 'h', text: { en: 'Example 4: Chain security groups', gu: 'ઉદાહરણ 4: Security group ની સાંકળ' } },
    {
      type: 'p',
      text: {
        en: 'A rule can name another security group as the source instead of IP addresses. The internet reaches only the load balancer, only the load balancer reaches the app, and only the app reaches SQL Server.',
        gu: 'Rule માં IP address ને બદલે બીજા security group ને source તરીકે લખી શકાય. Internet ફક્ત load balancer સુધી, ફક્ત load balancer app સુધી, અને ફક્ત app SQL Server સુધી પહોંચે છે.',
      },
    },
    {
      type: 'code',
      code: `ALB_SG=sg-0aaaaaaaaaaaaaaa1
APP_SG=sg-0bbbbbbbbbbbbbbb2
DB_SG=sg-0ccccccccccccccc3

aws ec2 authorize-security-group-ingress --group-id "$ALB_SG" \\
  --protocol tcp --port 443 --cidr 0.0.0.0/0

aws ec2 authorize-security-group-ingress --group-id "$APP_SG" \\
  --protocol tcp --port 8080 --source-group "$ALB_SG"

aws ec2 authorize-security-group-ingress --group-id "$DB_SG" \\
  --protocol tcp --port 1433 --source-group "$APP_SG"`,
    },
    { type: 'h', text: { en: 'Example 5: A private server cannot reach the internet', gu: 'ઉદાહરણ 5: Private server internet સુધી પહોંચતું નથી' } },
    {
      type: 'p',
      text: {
        en: 'Check the path step by step. The last command also adds a free gateway endpoint, so that S3 traffic skips the NAT gateway.',
        gu: 'રસ્તો એક પછી એક પગલે તપાસો. છેલ્લો command મફત gateway endpoint પણ ઉમેરે છે, જેથી S3 નો traffic NAT gateway માંથી ન જાય.',
      },
    },
    {
      type: 'code',
      code: `# 1. Does the private subnet have a 0.0.0.0/0 route to a NAT gateway?
aws ec2 describe-route-tables \\
  --filters Name=association.subnet-id,Values=subnet-0private000000000
# (an empty result means the subnet uses the main route table)

# 2. Is the NAT gateway "available", and in a PUBLIC subnet?
aws ec2 describe-nat-gateways --nat-gateway-ids nat-0123456789abcdef0

# 3. Do the security group (outbound) and network ACL (both ways) allow it?

# Send S3 traffic privately, without the NAT gateway
aws ec2 create-vpc-endpoint --vpc-id vpc-0123456789abcdef0 \\
  --service-name com.amazonaws.ap-south-1.s3 \\
  --route-table-ids rtb-0123456789abcdef0`,
    },
  ],
  questions: [],
};

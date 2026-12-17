import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-ec2',
  title: { en: 'Amazon EC2', gu: 'Amazon EC2' },
  summary: { en: 'Rent virtual servers in the AWS cloud and pay for them while you use them.', gu: 'AWS cloud માં virtual server ભાડે લો અને વાપરો તેટલો જ ખર્ચ આપો.' },
  difficulty: 'Easy',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What is AWS?', gu: 'AWS શું છે?' } },
    {
      type: 'p',
      text: {
        en: '**AWS** (Amazon Web Services) is a cloud provider. Instead of buying computers, you rent servers, storage, databases and networks over the internet, and you can give them back when you are done.',
        gu: '**AWS** (Amazon Web Services) એક cloud provider છે. Computer ખરીદવાને બદલે તમે internet પરથી server, storage, database અને network ભાડે લો છો, અને કામ પૂરું થાય એટલે પાછા આપી શકો છો.',
      },
    },
    { type: 'h', text: { en: 'Regions and Availability Zones', gu: 'Region અને Availability Zone' } },
    {
      type: 'list',
      items: [
        { en: 'A **Region** is a separate geographic area, for example `ap-south-1` (Mumbai). Resources are not copied between Regions unless you ask.', gu: '**Region** એક અલગ ભૌગોલિક વિસ્તાર છે, જેમ કે `ap-south-1` (Mumbai). તમે કહો નહીં ત્યાં સુધી resources એક Region થી બીજામાં copy થતા નથી.' },
        { en: 'An **Availability Zone** (AZ) is an isolated location inside a Region, such as `ap-south-1a`. Each Region has several.', gu: '**Availability Zone** (AZ) એ Region ની અંદરની અલગ જગ્યા છે, જેમ કે `ap-south-1a`. દરેક Region માં ઘણી હોય છે.' },
        { en: 'Pick a Region near your users, and check which laws apply to your data.', gu: 'તમારા users ની નજીકનું Region પસંદ કરો, અને તમારા data પર કયા કાયદા લાગે છે તે તપાસો.' },
      ],
    },
    { type: 'h', text: { en: 'What is EC2?', gu: 'EC2 શું છે?' } },
    {
      type: 'p',
      text: {
        en: '**EC2** (Elastic Compute Cloud) gives you virtual servers, called **instances**. You choose the operating system and size, and you manage what runs inside.',
        gu: '**EC2** (Elastic Compute Cloud) તમને virtual server આપે છે, જેને **instance** કહે છે. Operating system અને size તમે પસંદ કરો છો, અને અંદર શું ચાલે તે તમે સંભાળો છો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Buying your own server is like buying a car. EC2 is like renting one: choose a small or big model, drive it for an hour or a year, and return it. You still have to drive it yourself.',
        gu: 'પોતાનું server ખરીદવું એ ગાડી ખરીદવા જેવું છે. EC2 ગાડી ભાડે લેવા જેવું છે: નાનું કે મોટું model પસંદ કરો, એક કલાક કે એક વર્ષ ચલાવો, અને પાછી આપો. ચલાવવાની તો તમારે જ છે.',
      },
    },
    { type: 'h', text: { en: 'The parts you choose', gu: 'તમે પસંદ કરો તે ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'AMI', gu: 'AMI' }, { en: 'The disk image the server starts from (OS and software).', gu: 'જે disk image થી server શરૂ થાય (OS અને software).' }],
        [{ en: 'Instance type', gu: 'Instance type' }, { en: 'How much CPU, memory and network you get.', gu: 'કેટલું CPU, memory અને network મળે.' }],
        [{ en: 'EBS volume', gu: 'EBS volume' }, { en: 'The network disk of the server.', gu: 'Server ની network disk.' }],
        [{ en: 'Security group', gu: 'Security group' }, { en: 'A firewall that says which traffic is allowed.', gu: 'કયો traffic આવી શકે તે નક્કી કરતું firewall.' }],
        [{ en: 'IAM role', gu: 'IAM role' }, { en: 'Permissions for the programs on the server.', gu: 'Server પરના programs ની permissions.' }],
        [{ en: 'User data', gu: 'User data' }, { en: 'A script that runs on the first boot.', gu: 'પહેલા boot વખતે ચાલતી script.' }],
      ],
    },
    { type: 'h', text: { en: 'Ways to pay', gu: 'ચુકવણીની રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Option', gu: 'Option' },
        { en: 'Good for', gu: 'ક્યારે સારું' },
      ],
      rows: [
        [{ en: 'On-Demand', gu: 'On-Demand' }, { en: 'Pay for what you run, no promise.', gu: 'જેટલું ચલાવો તેટલું ભરો, કોઈ વચન નહીં.' }],
        [{ en: 'Savings Plans / Reserved', gu: 'Savings Plans / Reserved' }, { en: 'Steady use; you commit for 1 or 3 years for a discount.', gu: 'સતત વપરાશ; discount માટે 1 કે 3 વર્ષનું commitment.' }],
        [{ en: 'Spot', gu: 'Spot' }, { en: 'Much cheaper spare capacity that AWS can take back. For work that can stop and resume.', gu: 'વધારાની capacity ઘણી સસ્તી, પણ AWS પાછી લઈ શકે. અટકીને ફરી ચાલી શકે તેવા કામ માટે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use EC2 when you need control over the OS, run software that wants a full server, or move an existing application to the cloud. If you only want to run small pieces of code, look at AWS Lambda first.',
        gu: 'OS પર control જોઈએ, આખું server માંગતું software ચલાવવું હોય, કે હાલની application cloud પર લાવવી હોય ત્યારે EC2 વાપરો. ફક્ત નાના code ના ટુકડા ચલાવવા હોય તો પહેલાં AWS Lambda જુઓ.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Opening SSH (port 22) or RDP (port 3389) to the whole internet (`0.0.0.0/0`).', gu: 'SSH (port 22) કે RDP (port 3389) આખા internet (`0.0.0.0/0`) માટે ખુલ્લો રાખવો.' },
        { en: 'Forgetting test instances. A running instance costs money even when idle.', gu: 'Test instance ભૂલી જવા. ચાલુ instance કામ વગર પણ પૈસા લે છે.' },
        { en: 'Thinking **stop** makes everything free. EBS volumes and public IPv4 addresses you still hold can be charged.', gu: '**Stop** કરવાથી બધું મફત થાય એમ માનવું. EBS volume અને તમારી પાસે રાખેલા public IPv4 address નો ખર્ચ ચાલુ રહી શકે.' },
        { en: 'Running a production website on a single instance in one AZ.', gu: 'Production website એક જ AZ માં એક જ instance પર ચલાવવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One Region, two zones', gu: 'ઉદાહરણ 1: એક Region, બે zone' } },
    {
      type: 'p',
      text: {
        en: 'Put copies of your application in two zones. If one zone has a problem, the other keeps working.',
        gu: 'Application ની copy બે zone માં રાખો. એક zone માં તકલીફ થાય તો બીજું ચાલુ રહે.',
      },
    },
    {
      type: 'code',
      code: `Region: ap-south-1 (Mumbai)
|
+-- AZ ap-south-1a
|     +-- EC2 web-1   (serving users)
|
+-- AZ ap-south-1b
      +-- EC2 web-2   (serving users)`,
    },
    { type: 'h', text: { en: 'Example 2: Read an instance type name', gu: 'ઉદાહરણ 2: Instance type નું નામ વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'A name like `m7g.large` has parts: family, generation, extra letters and size. This small program splits it.',
        gu: '`m7g.large` જેવા નામમાં ભાગ હોય છે: family, generation, વધારાના અક્ષર અને size. આ નાનો program તેને છૂટું પાડે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.RegularExpressions;

foreach (var name in new[] { "t3.micro", "m7g.large", "c7i.2xlarge" })
{
    var m = Regex.Match(name, @"^([a-z]+)(\\d+)([a-z-]*)\\.(\\w+)$");
    var extra = m.Groups[3].Value == "" ? "-" : m.Groups[3].Value;

    Console.WriteLine($"{name}: family={m.Groups[1].Value} generation={m.Groups[2].Value} extra={extra} size={m.Groups[4].Value}");
}`,
      output: `t3.micro: family=t generation=3 extra=- size=micro
m7g.large: family=m generation=7 extra=g size=large
c7i.2xlarge: family=c generation=7 extra=i size=2xlarge`,
    },
    {
      type: 'p',
      text: {
        en: 'Roughly: `t` is burstable and cheap, `m` is general purpose, `c` favours CPU and `r` favours memory. In `m7g`, `g` means an AWS Graviton (ARM) processor, so your software must run on ARM.',
        gu: 'ટૂંકમાં: `t` burstable અને સસ્તું, `m` સામાન્ય કામ માટે, `c` CPU માટે અને `r` memory માટે. `m7g` માં `g` એટલે AWS Graviton (ARM) processor, એટલે તમારું software ARM પર ચાલવું જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Launch an instance with the CLI', gu: 'ઉદાહરણ 3: CLI થી instance launch કરો' } },
    {
      type: 'p',
      text: {
        en: 'All IDs are placeholders. This command creates a real server that costs money, so terminate it after practice.',
        gu: 'બધા ID placeholder છે. આ command સાચું server બનાવે છે જેનો ખર્ચ થાય છે, એટલે practice પછી તેને terminate કરો.',
      },
    },
    {
      type: 'code',
      code: `aws ec2 run-instances \\
  --region ap-south-1 \\
  --image-id ami-0123456789abcdef0 \\
  --instance-type t3.micro \\
  --subnet-id subnet-0123456789abcdef0 \\
  --security-group-ids sg-0123456789abcdef0 \\
  --metadata-options HttpTokens=required \\
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=web-1}]'`,
    },
    {
      type: 'p',
      text: {
        en: '`HttpTokens=required` forces the safer version 2 of the instance metadata service, which hands out the role credentials.',
        gu: '`HttpTokens=required` instance metadata service નું વધુ સુરક્ષિત version 2 ફરજિયાત કરે છે, જ્યાંથી role ના credentials મળે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Set up the server with user data', gu: 'ઉદાહરણ 4: User data થી server તૈયાર કરો' } },
    {
      type: 'p',
      text: {
        en: 'Save this as `setup.sh` and add `--user-data file://setup.sh` to the launch command. It suits Amazon Linux, runs as root and runs on the first boot.',
        gu: 'આને `setup.sh` તરીકે save કરો અને launch command માં `--user-data file://setup.sh` ઉમેરો. તે Amazon Linux માટે છે, root તરીકે ચાલે છે અને પહેલા boot પર ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `#!/bin/bash
set -euxo pipefail

dnf install -y nginx
echo "Hello from $(hostname)" > /usr/share/nginx/html/index.html
systemctl enable --now nginx`,
    },
    {
      type: 'tip',
      text: {
        en: 'Never put passwords or access keys in user data. Anyone who can read the instance settings can read it.',
        gu: 'User data માં password કે access key ક્યારેય ન મૂકો. જે instance ની settings વાંચી શકે તે તેને પણ વાંચી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Stop a dev server at night', gu: 'ઉદાહરણ 5: Dev server રાત્રે બંધ કરો' } },
    {
      type: 'p',
      text: {
        en: 'A developer server used 10 hours a day on 22 working days does not need to run all month.',
        gu: 'મહિનાના 22 કામના દિવસે રોજ 10 કલાક વપરાતા developer server ને આખો મહિનો ચાલુ રાખવાની જરૂર નથી.',
      },
    },
    {
      type: 'code',
      code: `int always = 24 * 30;
int officeHours = 10 * 22;
double saved = 100.0 * (always - officeHours) / always;

Console.WriteLine($"Always on: {always} hours");
Console.WriteLine($"Office hours only: {officeHours} hours");
Console.WriteLine($"Compute hours saved: {saved:F0}%");`,
      output: `Always on: 720 hours
Office hours only: 220 hours
Compute hours saved: 69%`,
    },
    {
      type: 'list',
      items: [
        { en: '`aws ec2 stop-instances --instance-ids <id>` keeps the EBS disk, and you can start it again. The automatic public IP changes.', gu: '`aws ec2 stop-instances --instance-ids <id>` માં EBS disk રહે છે અને ફરી start કરી શકાય. Automatic public IP બદલાઈ જાય છે.' },
        { en: '`aws ec2 terminate-instances --instance-ids <id>` deletes the server for ever. By default the root disk is deleted too.', gu: '`aws ec2 terminate-instances --instance-ids <id>` server ને કાયમ માટે delete કરે છે. Default રીતે root disk પણ delete થાય છે.' },
      ],
    },
  ],
  questions: [],
};

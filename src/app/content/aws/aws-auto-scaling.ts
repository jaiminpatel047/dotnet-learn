import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-auto-scaling',
  title: { en: 'EC2 Auto Scaling', gu: 'EC2 Auto Scaling' },
  summary: { en: 'Add and remove EC2 servers automatically and replace the broken ones.', gu: 'EC2 server આપમેળે ઉમેરો, ઘટાડો અને બગડેલા બદલો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Amazon EC2 Auto Scaling** manages a group of identical instances. It keeps the number you want, replaces unhealthy ones, and can change the number when the load changes. The feature itself has no extra fee; you pay for the instances and other resources.',
        gu: '**Amazon EC2 Auto Scaling** એકસરખા instance ના group ને સંભાળે છે. તમને જોઈએ તેટલી સંખ્યા રાખે છે, unhealthy ને બદલે છે, અને load બદલાય ત્યારે સંખ્યા બદલી શકે છે. આ feature નો અલગ ખર્ચ નથી; instance અને બીજા resources નો ખર્ચ આપો છો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A supermarket opens more billing counters when queues grow and closes them when the shop is quiet. If a cashier falls sick, a replacement takes the counter.',
        gu: 'Supermarket માં line લાંબી થાય ત્યારે વધુ billing counter ખૂલે છે અને ભીડ ઘટે ત્યારે બંધ થાય છે. કોઈ cashier બીમાર પડે તો બીજો તેની જગ્યા લે છે.',
      },
    },
    { type: 'h', text: { en: 'The pieces', gu: 'ભાગ' } },
    {
      type: 'list',
      items: [
        { en: 'A **launch template** says how to build a server: AMI, instance type, security group, role, user data.', gu: '**Launch template** કહે છે server કેવી રીતે બનાવવું: AMI, instance type, security group, role, user data.' },
        { en: 'An **Auto Scaling group** has a **minimum**, **maximum** and **desired** number, and subnets in several zones.', gu: '**Auto Scaling group** માં **minimum**, **maximum** અને **desired** સંખ્યા હોય છે, અને ઘણા zone ના subnet.' },
        { en: 'A **health check** decides when to replace a server. EC2 status checks are on by default; load balancer checks must be turned on.', gu: '**Health check** નક્કી કરે છે ક્યારે server બદલવું. EC2 status check default રીતે ચાલુ છે; load balancer ના check ચાલુ કરવા પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Ways to scale', gu: 'Scale કરવાની રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'રીત' },
        { en: 'How it works', gu: 'કેવી રીતે ચાલે' },
      ],
      rows: [
        [{ en: 'Target tracking', gu: 'Target tracking' }, { en: 'Hold a metric near a value, like a thermostat.', gu: 'Thermostat ની જેમ metric ને એક value આસપાસ રાખે.' }],
        [{ en: 'Step scaling', gu: 'Step scaling' }, { en: 'Bigger alarm breach, bigger change.', gu: 'Alarm વધુ ઓળંગાય તો વધુ ફેરફાર.' }],
        [{ en: 'Scheduled', gu: 'Scheduled' }, { en: 'Change at known times.', gu: 'જાણીતા સમયે ફેરફાર.' }],
        [{ en: 'Predictive', gu: 'Predictive' }, { en: 'Forecasts from past patterns and scales early.', gu: 'પહેલાંની pattern પરથી અંદાજ લગાવી વહેલું scale કરે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Saving files or login sessions on the server. It can be terminated at any time, so keep state outside.', gu: 'Files કે login session server પર રાખવા. Server ગમે ત્યારે terminate થઈ શકે, એટલે state બહાર રાખો.' },
        { en: 'Stopping or changing one instance by hand. The group replaces it, and your change is lost.', gu: 'કોઈ એક instance હાથથી stop કે બદલવું. Group તેને બદલી નાખે છે અને તમારો ફેરફાર જાય છે.' },
        { en: 'A health check grace period shorter than the start-up time, so new servers are killed before they are ready.', gu: 'Health check grace period start થવાના સમય કરતાં ટૂંકો રાખવો, એટલે નવા server તૈયાર થાય તે પહેલાં જ બંધ થાય.' },
        { en: 'No sensible maximum, so a traffic flood or a bug can create a large bill.', gu: 'યોગ્ય maximum ન રાખવું, એટલે traffic નો ધસારો કે bug મોટું bill બનાવી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A launch template', gu: 'ઉદાહરણ 1: Launch template' } },
    {
      type: 'p',
      text: {
        en: 'Save the settings once. Every new server is built from them. IDs are placeholders.',
        gu: 'Settings એક વાર save કરો. દરેક નવું server તેમાંથી બને છે. ID placeholder છે.',
      },
    },
    {
      type: 'code',
      code: `aws ec2 create-launch-template --launch-template-name shop-web \\
  --launch-template-data '{
    "ImageId": "ami-0123456789abcdef0",
    "InstanceType": "t3.small",
    "SecurityGroupIds": ["sg-0bbbbbbbbbbbbbbb2"],
    "IamInstanceProfile": { "Name": "shop-web" },
    "MetadataOptions": { "HttpTokens": "required" }
  }'`,
    },
    { type: 'h', text: { en: 'Example 2: A group behind a load balancer', gu: 'ઉદાહરણ 2: Load balancer પાછળ group' } },
    {
      type: 'p',
      text: {
        en: 'Two to six servers across two zones. `ELB` health checks make the group replace a server that the load balancer finds unhealthy.',
        gu: 'બે zone માં બે થી છ server. `ELB` health check થી load balancer ને unhealthy લાગતું server group બદલી નાખે છે.',
      },
    },
    {
      type: 'code',
      code: `aws autoscaling create-auto-scaling-group \\
  --auto-scaling-group-name shop-web \\
  --launch-template 'LaunchTemplateName=shop-web,Version=$Latest' \\
  --min-size 2 --max-size 6 --desired-capacity 2 \\
  --vpc-zone-identifier "subnet-0app00000000000a,subnet-0app00000000000b" \\
  --target-group-arns '<web-target-group-arn>' \\
  --health-check-type ELB \\
  --health-check-grace-period 180`,
    },
    { type: 'h', text: { en: 'Example 3: Keep CPU near 50%', gu: 'ઉદાહરણ 3: CPU 50% આસપાસ રાખો' } },
    {
      type: 'p',
      text: {
        en: 'With **target tracking** you give only the metric and the target. AWS creates and manages the alarms.',
        gu: '**Target tracking** માં તમે ફક્ત metric અને target આપો છો. Alarm AWS બનાવે અને સંભાળે છે.',
      },
    },
    {
      type: 'code',
      code: `aws autoscaling put-scaling-policy \\
  --auto-scaling-group-name shop-web \\
  --policy-name cpu-50 \\
  --policy-type TargetTrackingScaling \\
  --estimated-instance-warmup 120 \\
  --target-tracking-configuration '{
    "PredefinedMetricSpecification": {
      "PredefinedMetricType": "ASGAverageCPUUtilization"
    },
    "TargetValue": 50.0
  }'`,
    },
    { type: 'h', text: { en: 'Example 4: The idea behind the numbers', gu: 'ઉદાહરણ 4: સંખ્યા પાછળનો વિચાર' } },
    {
      type: 'p',
      text: {
        en: 'This is a simplified calculation, not the exact AWS algorithm: scale the count by how far the metric is from the target, round up, and stay between minimum and maximum.',
        gu: 'આ સરળ ગણતરી છે, AWS નું ચોક્કસ algorithm નથી: metric target થી કેટલું દૂર છે તે પ્રમાણે સંખ્યા બદલો, ઉપર round કરો, અને minimum અને maximum વચ્ચે રહો.',
      },
    },
    {
      type: 'code',
      code: `int Desired(int current, double cpu, double target) =>
    Math.Clamp((int)Math.Ceiling(current * cpu / target), 2, 6);

Console.WriteLine(Desired(2, 90, 50));
Console.WriteLine(Desired(4, 50, 50));
Console.WriteLine(Desired(4, 20, 50));
Console.WriteLine(Desired(5, 95, 50));`,
      output: `4
4
2
6`,
    },
    {
      type: 'p',
      text: {
        en: 'In the last line the formula asks for 10, but the maximum of 6 holds it back. Real target tracking also scales in more gently than it scales out.',
        gu: 'છેલ્લી line માં formula 10 માંગે છે, પણ 6 નું maximum રોકે છે. ખરું target tracking scale out કરતાં scale in વધુ ધીમે કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Office hours and safe updates', gu: 'ઉદાહરણ 5: Office નો સમય અને સુરક્ષિત update' } },
    {
      type: 'p',
      text: {
        en: 'Raise the minimum before the working day, lower it in the evening, and replace servers gradually after you publish a new launch template version.',
        gu: 'કામનો દિવસ શરૂ થાય તે પહેલાં minimum વધારો, સાંજે ઘટાડો, અને launch template નું નવું version બનાવ્યા પછી server ધીમે ધીમે બદલો.',
      },
    },
    {
      type: 'code',
      code: `aws autoscaling put-scheduled-update-group-action \\
  --auto-scaling-group-name shop-web --scheduled-action-name morning \\
  --recurrence "30 8 * * MON-FRI" --time-zone "Asia/Kolkata" \\
  --min-size 4

aws autoscaling put-scheduled-update-group-action \\
  --auto-scaling-group-name shop-web --scheduled-action-name evening \\
  --recurrence "0 20 * * MON-FRI" --time-zone "Asia/Kolkata" \\
  --min-size 2

aws autoscaling start-instance-refresh \\
  --auto-scaling-group-name shop-web \\
  --preferences '{"MinHealthyPercentage": 90, "InstanceWarmup": 120}'`,
    },
    {
      type: 'tip',
      text: {
        en: 'To delete the servers of a practice group, delete the group (or set minimum and desired to 0). Terminating instances by hand only makes new ones.',
        gu: 'Practice group ના server કાઢવા group delete કરો (કે minimum અને desired 0 કરો). હાથથી instance terminate કરવાથી નવા બને છે.',
      },
    },
  ],
  questions: [],
};

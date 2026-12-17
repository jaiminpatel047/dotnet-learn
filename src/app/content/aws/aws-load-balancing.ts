import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-load-balancing',
  title: { en: 'Elastic Load Balancing', gu: 'Elastic Load Balancing' },
  summary: { en: 'Let AWS share traffic across healthy servers in several Availability Zones.', gu: 'AWS ને ઘણા Availability Zone ના સાજા servers વચ્ચે traffic વહેંચવા દો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Elastic Load Balancing** (ELB) is the managed load balancer of AWS. It gives clients one address, sends each request to a healthy **target** (instance, container, IP address or Lambda function), and scales itself as traffic changes.',
        gu: '**Elastic Load Balancing** (ELB) એ AWS નું managed load balancer છે. તે client ને એક address આપે છે, દરેક request સાજા **target** (instance, container, IP address કે Lambda function) પર મોકલે છે, અને traffic પ્રમાણે જાતે scale થાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At a big hospital, the help desk reads why you came and sends you to the right department, and to a doctor who is present today.',
        gu: 'મોટી hospital માં help desk તમે કેમ આવ્યા છો તે સમજીને યોગ્ય વિભાગમાં, અને આજે હાજર હોય તેવા doctor પાસે મોકલે છે.',
      },
    },
    { type: 'h', text: { en: 'Which type to choose', gu: 'કયો type પસંદ કરવો' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Works at', gu: 'કયા સ્તરે' },
        { en: 'Use it for', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: 'Application (ALB)', gu: 'Application (ALB)' }, { en: 'Layer 7: HTTP, HTTPS, gRPC', gu: 'Layer 7: HTTP, HTTPS, gRPC' }, { en: 'Websites and APIs; route by path or host.', gu: 'Website અને API; path કે host પ્રમાણે routing.' }],
        [{ en: 'Network (NLB)', gu: 'Network (NLB)' }, { en: 'Layer 4: TCP, UDP, TLS', gu: 'Layer 4: TCP, UDP, TLS' }, { en: 'Very high traffic, low delay, static IP per zone.', gu: 'ખૂબ વધુ traffic, ઓછો delay, zone દીઠ static IP.' }],
        [{ en: 'Gateway (GWLB)', gu: 'Gateway (GWLB)' }, { en: 'Layer 3', gu: 'Layer 3' }, { en: 'Sending traffic through firewall appliances.', gu: 'Traffic ને firewall appliance માંથી પસાર કરવા.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The older **Classic Load Balancer** is a previous generation; do not choose it for new work.',
        gu: 'જૂનું **Classic Load Balancer** અગાઉની પેઢીનું છે; નવા કામ માટે તે પસંદ ન કરો.',
      },
    },
    { type: 'h', text: { en: 'The parts of an ALB', gu: 'ALB ના ભાગ' } },
    {
      type: 'list',
      items: [
        { en: 'A **listener** waits on a protocol and port, for example HTTPS on 443.', gu: '**Listener** કોઈ protocol અને port પર રાહ જુએ છે, જેમ કે 443 પર HTTPS.' },
        { en: '**Rules** on the listener are checked by priority; a **default rule** catches the rest.', gu: 'Listener ના **rule** priority પ્રમાણે ચકાસાય છે; બાકીનું **default rule** પકડે છે.' },
        { en: 'A **target group** is a set of targets with its own **health check**.', gu: '**Target group** એ targets નો સમૂહ છે, જેનો પોતાનો **health check** હોય છે.' },
        { en: 'For HTTPS, a free public certificate from AWS Certificate Manager (ACM) can be attached to the listener.', gu: 'HTTPS માટે AWS Certificate Manager (ACM) નું મફત public certificate listener સાથે જોડી શકાય.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'The health check path needs a login or redirects, so it does not return `200` and the targets look unhealthy.', gu: 'Health check path login માંગે કે redirect કરે, એટલે `200` ન મળે અને targets unhealthy દેખાય.' },
        { en: 'The instance security group does not allow traffic from the load balancer security group.', gu: 'Instance નું security group load balancer ના security group નો traffic allow ન કરે.' },
        { en: 'Thinking unhealthy targets never get traffic. If **all** targets in a group are unhealthy, an ALB **fails open** and sends requests to all of them.', gu: 'Unhealthy target ને traffic ક્યારેય નથી મળતો એમ માનવું. Group ના **બધા** target unhealthy હોય તો ALB **fail open** થાય છે અને બધાને requests મોકલે છે.' },
        { en: 'Leaving test load balancers running. They are charged per hour even with no traffic.', gu: 'Test load balancer ચાલુ છોડી દેવા. Traffic વગર પણ કલાક પ્રમાણે ખર્ચ થાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Listener, rules and target groups', gu: 'ઉદાહરણ 1: Listener, rule અને target group' } },
    {
      type: 'p',
      text: {
        en: 'One load balancer can serve two different applications.',
        gu: 'એક load balancer બે અલગ application ને સંભાળી શકે.',
      },
    },
    {
      type: 'code',
      code: `ALB  shop.example.com
|
+-- Listener HTTP :80    -> redirect to HTTPS
|
+-- Listener HTTPS :443
      |-- rule 10: path /api/*  -> target group "api"  (port 8080)
      |-- default:              -> target group "web"  (port 80)`,
    },
    { type: 'h', text: { en: 'Example 2: Create it with the CLI', gu: 'ઉદાહરણ 2: CLI થી બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'An ALB needs subnets in at least two zones. IDs and ARNs (AWS resource names) in angle brackets are placeholders.',
        gu: 'ALB ને ઓછામાં ઓછા બે zone ના subnet જોઈએ. Angle bracket માંના ID અને ARN (AWS resource ના નામ) placeholder છે.',
      },
    },
    {
      type: 'code',
      code: `aws elbv2 create-load-balancer --name shop-alb --type application \\
  --subnets subnet-0public000000000a subnet-0public000000000b \\
  --security-groups sg-0aaaaaaaaaaaaaaa1

aws elbv2 create-target-group --name shop-web \\
  --protocol HTTP --port 80 --vpc-id vpc-0123456789abcdef0 \\
  --health-check-path /health

aws elbv2 create-listener --load-balancer-arn '<alb-arn>' \\
  --protocol HTTPS --port 443 \\
  --certificates CertificateArn='<acm-certificate-arn>' \\
  --default-actions Type=forward,TargetGroupArn='<web-target-group-arn>'`,
    },
    { type: 'h', text: { en: 'Example 3: Route by path', gu: 'ઉદાહરણ 3: Path પ્રમાણે routing' } },
    {
      type: 'p',
      text: {
        en: 'Add a rule that sends API calls to their own target group. A lower priority number is checked first.',
        gu: 'API call ને તેના પોતાના target group પર મોકલતો rule ઉમેરો. નાનો priority નંબર પહેલાં ચકાસાય છે.',
      },
    },
    {
      type: 'code',
      code: `aws elbv2 create-rule --listener-arn '<https-listener-arn>' \\
  --priority 10 \\
  --conditions Field=path-pattern,Values='/api/*' \\
  --actions Type=forward,TargetGroupArn='<api-target-group-arn>'`,
    },
    { type: 'h', text: { en: 'Example 4: How fast is a dead server noticed?', gu: 'ઉદાહરણ 4: બંધ server કેટલી ઝડપથી પકડાય?' } },
    {
      type: 'p',
      text: {
        en: 'For instance targets, an ALB by default checks every 30 seconds, needs 2 failures to mark a target unhealthy and 5 successes to mark it healthy again. These are rough times.',
        gu: 'Instance target માટે ALB default રીતે દર 30 second એ તપાસે છે, unhealthy ગણવા 2 નિષ્ફળતા અને ફરી healthy ગણવા 5 સફળતા જોઈએ. આ આશરે સમય છે.',
      },
    },
    {
      type: 'code',
      code: `(string Name, int Interval, int Unhealthy, int Healthy)[] settings =
{
    ("default", 30, 2, 5),
    ("faster", 10, 2, 3),
};

foreach (var s in settings)
{
    Console.WriteLine($"{s.Name}: out after ~{s.Interval * s.Unhealthy}s, back after ~{s.Interval * s.Healthy}s");
}`,
      output: `default: out after ~60s, back after ~150s
faster: out after ~20s, back after ~30s`,
    },
    {
      type: 'p',
      text: {
        en: 'Faster checks react sooner but can throw out a server that is only busy for a moment. Change them with `aws elbv2 modify-target-group`.',
        gu: 'ઝડપી checks વહેલી પ્રતિક્રિયા આપે છે, પણ થોડી ક્ષણ busy હોય તેવા server ને પણ કાઢી શકે. તેને `aws elbv2 modify-target-group` થી બદલો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Find out why users see errors', gu: 'ઉદાહરણ 5: Users ને error કેમ દેખાય છે તે શોધો' } },
    {
      type: 'p',
      text: {
        en: 'Ask the target group what it thinks of each target. The answer is a shortened sample.',
        gu: 'Target group ને પૂછો કે તે દરેક target વિશે શું માને છે. જવાબ ટૂંકો કરેલો sample છે.',
      },
    },
    {
      type: 'code',
      code: `aws elbv2 describe-target-health --target-group-arn '<web-target-group-arn>'

# sample output:
# {
#   "TargetHealthDescriptions": [
#     { "Target": { "Id": "i-0aaa", "Port": 80 },
#       "TargetHealth": { "State": "healthy" } },
#     { "Target": { "Id": "i-0bbb", "Port": 80 },
#       "TargetHealth": { "State": "unhealthy", "Reason": "Target.Timeout" } }
#   ]
# }`,
    },
    {
      type: 'list',
      items: [
        { en: '`502`: the target sent a broken or unexpected reply. Check the application.', gu: '`502`: target એ ખોટો કે અણધાર્યો જવાબ આપ્યો. Application તપાસો.' },
        { en: '`503`: often there are no registered targets in the target group.', gu: '`503`: ઘણી વાર target group માં કોઈ target register જ નથી.' },
        { en: '`504`: the target was too slow or could not be reached in time.', gu: '`504`: target બહુ ધીમું હતું કે સમયસર પહોંચી ન શકાયું.' },
      ],
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-iam',
  title: { en: 'AWS IAM', gu: 'AWS IAM' },
  summary: { en: 'Control who can do what with your AWS resources.', gu: 'તમારા AWS resources પર કોણ શું કરી શકે તે control કરો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**IAM** (Identity and Access Management) answers two questions for every AWS request: **who are you** (authentication) and **are you allowed to do this** (authorization).',
        gu: '**IAM** (Identity and Access Management) દરેક AWS request માટે બે પ્રશ્નના જવાબ આપે છે: **તમે કોણ છો** (authentication) અને **તમને આ કરવાની છૂટ છે** (authorization).',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'One AWS account can hold your servers, data and bill. If every person and program had full power, one mistake or one leaked key could delete everything.',
        gu: 'એક AWS account માં તમારા server, data અને bill બધું હોય છે. દરેક વ્યક્તિ અને program પાસે પૂરી સત્તા હોય, તો એક ભૂલ કે એક leak થયેલી key બધું delete કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In an office, the ID card proves who you are, and the card only opens the doors your job needs. A visitor pass works for one day and then stops. That pass is like a temporary role.',
        gu: 'Office માં ID card બતાવે છે કે તમે કોણ છો, અને તે card ફક્ત તમારા કામ માટેના દરવાજા ખોલે છે. Visitor pass એક દિવસ ચાલે અને પછી બંધ. તે pass temporary role જેવો છે.',
      },
    },
    { type: 'h', text: { en: 'The building blocks', gu: 'મુખ્ય ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Term', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Root user', gu: 'Root user' }, { en: 'The account owner with full power. Protect it with MFA and do not use it daily.', gu: 'Account નો માલિક, પૂરી સત્તા સાથે. MFA થી સુરક્ષિત કરો અને રોજ ન વાપરો.' }],
        [{ en: 'User', gu: 'User' }, { en: 'An identity with long-term credentials.', gu: 'લાંબા ગાળાના credentials વાળી identity.' }],
        [{ en: 'Group', gu: 'Group' }, { en: 'A set of users that share permissions.', gu: 'સમાન permissions વાળા users નો સમૂહ.' }],
        [{ en: 'Role', gu: 'Role' }, { en: 'Permissions that someone or something **assumes** for a while and gets temporary credentials.', gu: 'એવી permissions જે કોઈ થોડા સમય માટે **assume** કરે અને temporary credentials મેળવે.' }],
        [{ en: 'Policy', gu: 'Policy' }, { en: 'A JSON document that allows or denies actions.', gu: 'Actions ને allow કે deny કરતો JSON document.' }],
      ],
    },
    { type: 'h', text: { en: 'How a decision is made', gu: 'નિર્ણય કેવી રીતે થાય છે' } },
    {
      type: 'list',
      items: [
        { en: 'Everything is **denied by default**.', gu: 'બધું **default રીતે deny** હોય છે.' },
        { en: 'An `Allow` in a matching policy opens it.', gu: 'લાગુ પડતી policy માં `Allow` હોય તો છૂટ મળે.' },
        { en: 'An explicit `Deny` **always wins** over any `Allow`.', gu: 'સ્પષ્ટ `Deny` કોઈ પણ `Allow` પર **હંમેશા જીતે** છે.' },
        { en: 'Organization rules and permission boundaries can limit things further.', gu: 'Organization ના નિયમ અને permission boundary વધુ મર્યાદા મૂકી શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Follow **least privilege**: give only the actions and resources that are really needed. People should sign in through IAM Identity Center and programs should use roles, so that nobody needs long-lived access keys.',
        gu: '**Least privilege** અપનાવો: ખરેખર જરૂરી actions અને resources જ આપો. લોકો IAM Identity Center થી sign in કરે અને programs role વાપરે, જેથી કોઈને લાંબા ગાળાની access key જોઈએ નહીં.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `"Action": "*"` and `"Resource": "*"` to get rid of an error.', gu: 'Error દૂર કરવા `"Action": "*"` અને `"Resource": "*"` લખવું.' },
        { en: 'Committing access keys to Git or putting them in `appsettings.json`.', gu: 'Access key Git માં commit કરવી કે `appsettings.json` માં મૂકવી.' },
        { en: 'Sharing one user between several people, so you cannot tell who did what.', gu: 'એક user ઘણા લોકો વચ્ચે વાપરવો, એટલે કોણે શું કર્યું તે ખબર ન પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Read files from one bucket only', gu: 'ઉદાહરણ 1: ફક્ત એક bucket ની files વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Listing works on the bucket itself, while downloading works on objects (`/*`). So they need two statements.',
        gu: 'List કરવું bucket પર લાગે છે, જ્યારે download કરવું object (`/*`) પર. એટલે બે statement જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": "s3:ListBucket",
      "Resource": "arn:aws:s3:::example-shop-files"
    },
    {
      "Effect": "Allow",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::example-shop-files/*"
    }
  ]
}`,
    },
    { type: 'h', text: { en: 'Example 2: Explicit deny wins', gu: 'ઉદાહરણ 2: સ્પષ્ટ deny જીતે છે' } },
    {
      type: 'p',
      text: {
        en: 'This is a simplified model of the IAM decision in C#. Real IAM checks more things, but the order of the answer is the same here.',
        gu: 'આ C# માં IAM ના નિર્ણયનું સરળ model છે. સાચું IAM વધુ બાબતો ચકાસે છે, પણ અહીં જવાબનો ક્રમ એ જ છે.',
      },
    },
    {
      type: 'code',
      code: `var rules = new (string Effect, string Action, string Prefix)[]
{
    ("Allow", "s3:GetObject", "reports/"),
    ("Deny", "s3:GetObject", "reports/salary/"),
};

string Decide(string action, string key)
{
    var matches = rules.Where(r => r.Action == action && key.StartsWith(r.Prefix)).ToList();

    if (matches.Any(r => r.Effect == "Deny")) return "Denied (explicit)";
    if (matches.Any(r => r.Effect == "Allow")) return "Allowed";
    return "Denied (nothing allows it)";
}

Console.WriteLine(Decide("s3:GetObject", "reports/sales.pdf"));
Console.WriteLine(Decide("s3:GetObject", "reports/salary/dec.pdf"));
Console.WriteLine(Decide("s3:DeleteObject", "reports/sales.pdf"));`,
      output: `Allowed
Denied (explicit)
Denied (nothing allows it)`,
    },
    { type: 'h', text: { en: 'Example 3: Refuse unencrypted connections', gu: 'ઉદાહરણ 3: Encrypt વગરના connection નકારો' } },
    {
      type: 'p',
      text: {
        en: 'A **bucket policy** is attached to the resource, so it has a `Principal`. This one denies any request that does not use HTTPS. `"*"` is safe here because the effect is `Deny`.',
        gu: '**Bucket policy** resource પર લાગે છે, એટલે તેમાં `Principal` હોય છે. આ policy HTTPS વગરની દરેક request deny કરે છે. અહીં effect `Deny` છે એટલે `"*"` સુરક્ષિત છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "HttpsOnly",
      "Effect": "Deny",
      "Principal": "*",
      "Action": "s3:*",
      "Resource": [
        "arn:aws:s3:::example-shop-files",
        "arn:aws:s3:::example-shop-files/*"
      ],
      "Condition": { "Bool": { "aws:SecureTransport": "false" } }
    }
  ]
}`,
    },
    { type: 'h', text: { en: 'Example 4: A role for an EC2 server', gu: 'ઉદાહરણ 4: EC2 server માટે role' } },
    {
      type: 'p',
      text: {
        en: 'The **trust policy** (`trust.json`) says who may assume the role. The permissions policy from Example 1 (`read.json`) says what the role can do.',
        gu: '**Trust policy** (`trust.json`) કહે છે કે role કોણ assume કરી શકે. ઉદાહરણ 1 ની permissions policy (`read.json`) કહે છે કે role શું કરી શકે.',
      },
    },
    {
      type: 'code',
      code: `cat > trust.json <<'EOF'
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Principal": { "Service": "ec2.amazonaws.com" },
      "Action": "sts:AssumeRole"
    }
  ]
}
EOF

aws iam create-role --role-name shop-web --assume-role-policy-document file://trust.json
aws iam put-role-policy --role-name shop-web --policy-name read-files --policy-document file://read.json

aws iam create-instance-profile --instance-profile-name shop-web
aws iam add-role-to-instance-profile --instance-profile-name shop-web --role-name shop-web`,
    },
    {
      type: 'p',
      text: {
        en: 'Attach the **instance profile** to the server. The AWS SDK on that server then receives temporary credentials and renews them automatically.',
        gu: '**Instance profile** ને server સાથે જોડો. પછી તે server પરનો AWS SDK temporary credentials મેળવે છે અને આપમેળે renew કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Sign in safely and check who you are', gu: 'ઉદાહરણ 5: સુરક્ષિત sign in અને પોતાની ઓળખ તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'On your own computer, use single sign-on instead of saved access keys. Before a risky command, check which account and role you are using. The output is a sample.',
        gu: 'તમારા computer પર save કરેલી access key ને બદલે single sign-on વાપરો. જોખમી command પહેલાં તપાસો કે તમે કયું account અને role વાપરો છો. Output sample છે.',
      },
    },
    {
      type: 'code',
      code: `aws configure sso --profile dev
aws sso login --profile dev

aws sts get-caller-identity --profile dev
# sample output:
# {
#     "UserId": "AROAEXAMPLEID:asha",
#     "Account": "111122223333",
#     "Arn": "arn:aws:sts::111122223333:assumed-role/Developer/asha"
# }`,
    },
  ],
  questions: [],
};

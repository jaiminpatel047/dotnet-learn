import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-s3',
  title: { en: 'Amazon S3', gu: 'Amazon S3' },
  summary: { en: 'Store any number of files safely in buckets and read them over the network.', gu: 'ગમે તેટલી files bucket માં સુરક્ષિત રાખો અને network પરથી વાંચો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Amazon S3** (Simple Storage Service) is **object storage**. You put a file into a **bucket** under a name called a **key**, and later get it back using that bucket and key. The file plus its metadata is an **object**.',
        gu: '**Amazon S3** (Simple Storage Service) એ **object storage** છે. તમે file ને **bucket** માં **key** નામના નામ હેઠળ મૂકો છો, અને પછી એ bucket અને key થી પાછી મેળવો છો. File અને તેની metadata મળીને **object** બને છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A server disk can fill up or be lost with the server. S3 grows on its own, is designed for **99.999999999%** (11 nines) durability, and every server can reach the same files.',
        gu: 'Server ની disk ભરાઈ શકે કે server સાથે ગુમ થઈ શકે. S3 જાતે વધે છે, **99.999999999%** (11 nines) durability માટે બનેલું છે, અને બધા servers એ જ files સુધી પહોંચી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like a cloakroom. You hand over a bag and get a token. You do not care which shelf it sits on; the token brings back exactly that bag.',
        gu: 'તે cloakroom જેવું છે. તમે bag આપો અને token મળે. Bag કયા ખાનામાં છે તેની તમને ચિંતા નથી; token થી એ જ bag પાછી મળે છે.',
      },
    },
    { type: 'h', text: { en: 'Things to know', gu: 'જાણવા જેવી વાતો' } },
    {
      type: 'list',
      items: [
        { en: 'There are no real folders in a general purpose bucket. `photos/cat.jpg` is just a key; the `photos/` part is a **prefix**.', gu: 'General purpose bucket માં સાચા folder નથી. `photos/cat.jpg` ફક્ત એક key છે; `photos/` ભાગ **prefix** છે.' },
        { en: 'After a successful write or delete, the next read shows the new state (**strong consistency**).', gu: 'Write કે delete સફળ થાય પછીની read નવી સ્થિતિ બતાવે છે (**strong consistency**).' },
        { en: 'New buckets are private, **Block Public Access** is on, and new objects are encrypted by default.', gu: 'નવા bucket private હોય છે, **Block Public Access** ચાલુ હોય છે, અને નવા object default રીતે encrypt થાય છે.' },
        { en: '**Versioning** keeps older copies, so an accidental overwrite or delete can be undone.', gu: '**Versioning** જૂની copy સાચવે છે, એટલે ભૂલથી overwrite કે delete થયું હોય તો પાછું લાવી શકાય.' },
        { en: 'One upload request can send up to 5 GB; bigger files use **multipart upload**.', gu: 'એક upload request થી 5 GB સુધી મોકલી શકાય; મોટી files માટે **multipart upload** વપરાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Storage classes', gu: 'Storage class' } },
    {
      type: 'table',
      head: [
        { en: 'Class', gu: 'Class' },
        { en: 'Use it for', gu: 'ક્યારે વાપરવું' },
      ],
      rows: [
        [{ en: 'Standard', gu: 'Standard' }, { en: 'Files read often.', gu: 'વારંવાર વંચાતી files.' }],
        [{ en: 'Intelligent-Tiering', gu: 'Intelligent-Tiering' }, { en: 'You do not know how often they will be read.', gu: 'કેટલી વાર વંચાશે તે ખબર ન હોય.' }],
        [{ en: 'Standard-IA', gu: 'Standard-IA' }, { en: 'Rarely read, but needed at once.', gu: 'ભાગ્યે વંચાય, પણ તરત જોઈએ.' }],
        [{ en: 'Glacier Flexible / Deep Archive', gu: 'Glacier Flexible / Deep Archive' }, { en: 'Archives; you must restore them first, which takes minutes to hours.', gu: 'Archive; પહેલાં restore કરવું પડે, જેમાં મિનિટો કે કલાકો લાગે.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Cheaper classes have retrieval fees and a minimum storage period. You also pay for requests and for data going out to the internet, not only for space.',
        gu: 'સસ્તા class માં retrieval fee અને ઓછામાં ઓછો storage સમય હોય છે. ખર્ચ ફક્ત જગ્યાનો નહીં, requests અને internet પર જતા data નો પણ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Turning off Block Public Access to "make it work". Data then may be readable by anyone.', gu: '"ચાલી જાય" એ માટે Block Public Access બંધ કરવું. પછી data કોઈ પણ વાંચી શકે એમ બની શકે.' },
        { en: 'Using S3 as a database or a normal disk. You replace whole objects; you do not edit a line inside one.', gu: 'S3 ને database કે સામાન્ય disk તરીકે વાપરવું. આખું object બદલાય છે; અંદરની એક line edit થતી નથી.' },
        { en: 'Enabling versioning and never removing old versions, so the bill keeps growing.', gu: 'Versioning ચાલુ કરીને જૂના version ક્યારેય ન કાઢવા, એટલે bill વધતું રહે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Buckets, keys and prefixes', gu: 'ઉદાહરણ 1: Bucket, key અને prefix' } },
    {
      type: 'p',
      text: {
        en: 'Plan your keys like paths. It makes listing, permissions and clean-up rules easy.',
        gu: 'Key ને path ની જેમ ગોઠવો. તેનાથી list કરવું, permissions અને clean-up ના નિયમ સરળ બને છે.',
      },
    },
    {
      type: 'code',
      code: `bucket: example-shop-files
|
+-- products/101/front.jpg        <- key
+-- invoices/2026/12/INV-7.pdf
+-- logs/2026-12-15/app.log
    \\_______________/
          prefix`,
    },
    { type: 'h', text: { en: 'Example 2: Everyday CLI commands', gu: 'ઉદાહરણ 2: રોજિંદા CLI command' } },
    {
      type: 'p',
      text: {
        en: 'Bucket names must be unique, so change the example name. The listing shown in the comments is a sample.',
        gu: 'Bucket નું નામ unique હોવું જોઈએ, એટલે ઉદાહરણનું નામ બદલો. Comment માં બતાવેલું listing sample છે.',
      },
    },
    {
      type: 'code',
      code: `aws s3 mb s3://example-shop-files --region ap-south-1

aws s3 cp front.jpg s3://example-shop-files/products/101/front.jpg

aws s3 ls s3://example-shop-files/products/101/
# sample output:
# 2026-12-15 10:20:31      48213 front.jpg

aws s3 sync ./invoices s3://example-shop-files/invoices/`,
    },
    { type: 'h', text: { en: 'Example 3: Clean up with a lifecycle rule', gu: 'ઉદાહરણ 3: Lifecycle rule થી સફાઈ' } },
    {
      type: 'p',
      text: {
        en: 'Logs move to cheaper classes as they age and are deleted after one year. Apply it with `aws s3api put-bucket-lifecycle-configuration --bucket example-shop-files --lifecycle-configuration file://rules.json`. This replaces the bucket rules you had before.',
        gu: 'Logs જૂના થાય તેમ સસ્તા class માં જાય છે અને એક વર્ષ પછી delete થાય છે. તેને `aws s3api put-bucket-lifecycle-configuration --bucket example-shop-files --lifecycle-configuration file://rules.json` થી લાગુ કરો. આ bucket ના પહેલાંના rules ને બદલી નાખે છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "Rules": [
    {
      "ID": "age-out-logs",
      "Status": "Enabled",
      "Filter": { "Prefix": "logs/" },
      "Transitions": [
        { "Days": 30, "StorageClass": "STANDARD_IA" },
        { "Days": 90, "StorageClass": "GLACIER" }
      ],
      "Expiration": { "Days": 365 },
      "AbortIncompleteMultipartUpload": { "DaysAfterInitiation": 7 }
    }
  ]
}`,
    },
    { type: 'h', text: { en: 'Example 4: Share one private file for a short time', gu: 'ઉદાહરણ 4: એક private file થોડા સમય માટે share કરો' } },
    {
      type: 'p',
      text: {
        en: 'A **presigned URL** lets someone download one object without an AWS account, until it expires. The bucket stays private.',
        gu: '**Presigned URL** થી કોઈ AWS account વગર એક object download કરી શકે છે, તે expire થાય ત્યાં સુધી. Bucket private જ રહે છે.',
      },
    },
    {
      type: 'code',
      code: `aws s3 presign s3://example-shop-files/invoices/2026/12/INV-7.pdf \\
  --expires-in 600 \\
  --region ap-south-1

# sample output (shortened):
# https://example-shop-files.s3.ap-south-1.amazonaws.com/invoices/2026/12/INV-7.pdf?X-Amz-Algorithm=...&X-Amz-Expires=600&X-Amz-Signature=...`,
    },
    {
      type: 'p',
      text: {
        en: 'Anyone who has the URL can use it, so keep the time short and do not write it to logs.',
        gu: 'જેની પાસે URL છે તે તેને વાપરી શકે, એટલે સમય ટૂંકો રાખો અને તેને logs માં ન લખો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Upload from C#', gu: 'ઉદાહરણ 5: C# થી upload' } },
    {
      type: 'p',
      text: {
        en: 'Add the `AWSSDK.S3` package. The client finds credentials by itself (your local profile, or the IAM role on AWS), so there are no keys in the code.',
        gu: '`AWSSDK.S3` package ઉમેરો. Client પોતે credentials શોધે છે (તમારું local profile, કે AWS પર IAM role), એટલે code માં કોઈ key નથી.',
      },
    },
    {
      type: 'code',
      code: `using Amazon;
using Amazon.S3;
using Amazon.S3.Model;

using var s3 = new AmazonS3Client(RegionEndpoint.APSouth1);

await s3.PutObjectAsync(new PutObjectRequest
{
    BucketName = "example-shop-files",
    Key = "invoices/2026/12/INV-7.pdf",
    FilePath = "INV-7.pdf",
});

var url = await s3.GetPreSignedURLAsync(new GetPreSignedUrlRequest
{
    BucketName = "example-shop-files",
    Key = "invoices/2026/12/INV-7.pdf",
    Verb = HttpVerb.GET,
    Expires = DateTime.UtcNow.AddMinutes(10),
});

Console.WriteLine("Invoice uploaded, link is ready");`,
    },
  ],
  questions: [],
};

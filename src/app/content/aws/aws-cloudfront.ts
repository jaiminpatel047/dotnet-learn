import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'aws-cloudfront',
  title: { en: 'Amazon CloudFront', gu: 'Amazon CloudFront' },
  summary: { en: 'Deliver your site from locations close to users by caching copies of your content.', gu: 'Content ની cached copies રાખીને user ની નજીકની જગ્યાએથી site પહોંચાડો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**CloudFront** is the **CDN** (content delivery network) of AWS. It has many **edge locations** around the world. A user connects to a nearby edge, and the edge answers from its **cache** or fetches from your **origin**, such as an S3 bucket or a load balancer. Your setup is called a **distribution**.',
        gu: '**CloudFront** AWS નું **CDN** (content delivery network) છે. દુનિયાભરમાં તેનાં ઘણાં **edge locations** છે. User નજીકના edge સાથે જોડાય છે, અને edge પોતાના **cache** માંથી જવાબ આપે છે અથવા S3 bucket કે load balancer જેવા તમારા **origin** પાસેથી લાવે છે. તમારી આ ગોઠવણને **distribution** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If your server is in Mumbai, a user in London waits for every file to travel a long way. A cached copy near London arrives faster. Your origin also gets fewer requests, and you get HTTPS and protection against some attacks at the edge.',
        gu: 'Server Mumbai માં હોય તો London ના user ને દરેક file લાંબું અંતર કાપે તેની રાહ જોવી પડે. London પાસેની cached copy ઝડપથી પહોંચે. Origin પર requests પણ ઓછી આવે, અને edge પર HTTPS તથા અમુક હુમલા સામે રક્ષણ મળે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A dairy does not make you travel to the plant for milk. Shops in every area keep a fresh stock and refill it from the plant. The date on the packet decides how long it may be sold, like the **TTL** of a cached file.',
        gu: 'દૂધ લેવા dairy તમને plant સુધી બોલાવતી નથી. દરેક વિસ્તારની દુકાન તાજો stock રાખે છે અને plant માંથી ભરે છે. Packet પરની તારીખ નક્કી કરે છે કે ક્યાં સુધી વેચી શકાય, જે cached file ના **TTL** જેવું છે.',
      },
    },
    { type: 'h', text: { en: 'How caching works', gu: 'Caching કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: '**Cache hit**: the edge has a fresh copy and answers at once. **Cache miss**: it asks the origin first.', gu: '**Cache hit**: edge પાસે તાજી copy છે અને તરત જવાબ આપે છે. **Cache miss**: તે પહેલાં origin ને પૂછે છે.' },
        { en: '**TTL** (time to live) is how long a copy stays fresh. Your origin sets it with the `Cache-Control` header, within the limits of the **cache policy**.', gu: '**TTL** (time to live) એટલે copy કેટલો સમય તાજી ગણાય. Origin `Cache-Control` header થી તે નક્કી કરે છે, **cache policy** ની મર્યાદામાં.' },
        { en: 'The **cache key** is what makes two requests "the same": normally the path, plus any query strings, headers or cookies you include.', gu: '**Cache key** નક્કી કરે છે કે બે requests "સરખી" ક્યારે: સામાન્ય રીતે path, અને તમે ઉમેરેલા query strings, headers કે cookies.' },
        { en: '**Behaviors** apply different rules to different paths, such as `/api/*` and `/assets/*`.', gu: '**Behaviors** `/api/*` અને `/assets/*` જેવા જુદા paths પર જુદા નિયમો લગાડે છે.' },
        { en: 'An **invalidation** removes cached copies before the TTL ends.', gu: '**Invalidation** TTL પૂરો થાય તે પહેલાં cached copies કાઢી નાખે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use it for static websites and Angular builds, images, video and downloads, and in front of APIs for HTTPS and lower latency. A custom domain needs a certificate from AWS Certificate Manager in the `us-east-1` Region. You pay for data delivered and for requests, so watch the cost of large downloads.',
        gu: 'Static websites અને Angular builds, images, video તથા downloads માટે વાપરો, અને HTTPS તથા ઓછી latency માટે APIs ની આગળ પણ. Custom domain માટે `us-east-1` Region માં AWS Certificate Manager નું certificate જોઈએ. પહોંચાડેલા data અને requests ના પૈસા લાગે છે, એટલે મોટા downloads ના ખર્ચ પર નજર રાખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Caching a private API response, so one user sees the data of another.', gu: 'Private API response cache કરવો, જેથી એક user ને બીજાનો data દેખાય.' },
        { en: 'Making the S3 bucket public although only CloudFront needs to read it.', gu: 'ફક્ત CloudFront એ વાંચવાનું હોવા છતાં S3 bucket public કરવું.' },
        { en: 'Caching `index.html` for a day and wondering why users still see the old release.', gu: '`index.html` ને એક દિવસ cache કરવું અને પછી વિચારવું કે users ને જૂનું release કેમ દેખાય છે.' },
        { en: 'Forwarding every header and cookie, which makes almost every request a miss.', gu: 'દરેક header અને cookie આગળ મોકલવા, જેથી લગભગ દરેક request miss બને.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: First request and second request', gu: 'ઉદાહરણ 1: પહેલી અને બીજી request' } },
    {
      type: 'p',
      text: {
        en: 'The response header `X-Cache` tells you what happened at the edge.',
        gu: 'Response header `X-Cache` કહે છે કે edge પર શું થયું.',
      },
    },
    {
      type: 'code',
      code: `User A (first)                 Edge near user             Origin (S3, Mumbai)
   GET /logo.png  ----------->  not in cache  ----------->  reads the file
   <----------- response        stores a copy <-----------  200 + Cache-Control
   X-Cache: Miss from cloudfront

User B (a little later)
   GET /logo.png  ----------->  fresh copy found
   <----------- response        origin is not called
   X-Cache: Hit from cloudfront`,
    },
    { type: 'h', text: { en: 'Example 2: Cache headers for a static site', gu: 'ઉદાહરણ 2: Static site માટે cache headers' } },
    {
      type: 'p',
      text: {
        en: 'Build tools add a hash to file names, such as `main-7F3K9.js`. A new version gets a new name, so those files can be cached for a year. `index.html` keeps the same name, so it must be checked every time.',
        gu: 'Build tools file ના નામમાં hash ઉમેરે છે, જેમ કે `main-7F3K9.js`. નવા version ને નવું નામ મળે છે, એટલે તે files એક વર્ષ cache થઈ શકે. `index.html` નું નામ બદલાતું નથી, એટલે તેને દર વખતે ચકાસવું પડે.',
      },
    },
    {
      type: 'code',
      code: `# hashed assets: cache for one year
aws s3 sync dist/shop/browser s3://amzn-s3-demo-bucket \\
  --exclude index.html \\
  --cache-control "public,max-age=31536000,immutable"

# the entry page: always revalidate
aws s3 cp dist/shop/browser/index.html s3://amzn-s3-demo-bucket/index.html \\
  --cache-control "no-cache"`,
    },
    {
      type: 'p',
      text: {
        en: 'This works when the cache policy has a minimum TTL of 0. A higher minimum TTL makes CloudFront keep the file even with `no-cache`.',
        gu: 'Cache policy નો minimum TTL 0 હોય ત્યારે આ કામ કરે છે. Minimum TTL વધારે હોય તો `no-cache` હોવા છતાં CloudFront file રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Keep the bucket private', gu: 'ઉદાહરણ 3: Bucket ને private રાખો' } },
    {
      type: 'p',
      text: {
        en: '**Origin Access Control** (OAC) makes CloudFront sign its requests to S3. This bucket policy then allows reading only for your own distribution. Block Public Access stays on. The account number and distribution id are placeholders.',
        gu: '**Origin Access Control** (OAC) થી CloudFront S3 ને મોકલતી requests sign કરે છે. પછી આ bucket policy ફક્ત તમારા distribution ને વાંચવા દે છે. Block Public Access ચાલુ જ રહે છે. Account number અને distribution id placeholders છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "AllowCloudFrontReadOnly",
      "Effect": "Allow",
      "Principal": { "Service": "cloudfront.amazonaws.com" },
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::amzn-s3-demo-bucket/*",
      "Condition": {
        "StringEquals": {
          "AWS:SourceArn": "arn:aws:cloudfront::111122223333:distribution/EXAMPLEID123"
        }
      }
    }
  ]
}`,
    },
    { type: 'h', text: { en: 'Example 4: Release a new version', gu: 'ઉદાહરણ 4: નવું version release કરો' } },
    {
      type: 'p',
      text: {
        en: 'After uploading, invalidate only the files whose names did not change. Then check the headers. Upload the new assets before the new `index.html`, so the page never points to a missing file.',
        gu: 'Upload પછી ફક્ત જેમનાં નામ બદલાયાં નથી તે files invalidate કરો. પછી headers ચકાસો. નવા `index.html` પહેલાં નવા assets upload કરો, જેથી page કદી ન હોય તેવી file તરફ ન દોરે.',
      },
    },
    {
      type: 'code',
      code: `aws cloudfront create-invalidation \\
  --distribution-id EXAMPLEID123 \\
  --paths "/index.html" "/"

curl -I https://shop.example.com/index.html`,
      output: `HTTP/2 200
content-type: text/html
cache-control: no-cache
x-cache: Miss from cloudfront`,
    },
    {
      type: 'p',
      text: {
        en: 'The output is a shortened sample. For an Angular app with client-side routes, also configure CloudFront to return `index.html` for unknown paths.',
        gu: 'Output ટૂંકું કરેલું sample છે. Client-side routes વાળી Angular app માટે, અજાણ્યા paths પર `index.html` પાછું મળે તેવું CloudFront પણ ગોઠવો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Caching an ASP.NET Core API', gu: 'ઉદાહરણ 5: ASP.NET Core API નું caching' } },
    {
      type: 'p',
      text: {
        en: 'The API decides what may be shared. The product list is the same for everyone, so `s-maxage` lets the edge keep it for 60 seconds while browsers check again. Personal data is marked so that no shared cache stores it.',
        gu: 'શું વહેંચી શકાય તે API નક્કી કરે છે. Product list સૌ માટે સરખી છે, એટલે `s-maxage` edge ને તે 60 seconds રાખવા દે છે, જ્યારે browsers ફરી ચકાસે છે. વ્યક્તિગત data એવી રીતે mark થાય છે કે કોઈ shared cache તેને ન સાચવે.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

app.MapGet("/api/products", (HttpContext context) =>
{
    context.Response.Headers.CacheControl = "public, max-age=0, s-maxage=60";
    return Results.Ok(new[] { "Pen", "Notebook" });
});

app.MapGet("/api/me/orders", (HttpContext context) =>
{
    context.Response.Headers.CacheControl = "private, no-store";
    return Results.Ok(new[] { "A91" });
});

app.Run();`,
    },
    {
      type: 'tip',
      text: {
        en: 'For personal paths, do not rely on headers alone: use a behavior with caching disabled (the managed `CachingDisabled` policy), and forward only what the origin needs to check the user.',
        gu: 'વ્યક્તિગત paths માટે ફક્ત headers પર ભરોસો ન રાખો: caching બંધ હોય તેવું behavior (managed `CachingDisabled` policy) વાપરો, અને user ચકાસવા origin ને જોઈએ તેટલું જ આગળ મોકલો.',
      },
    },
  ],
  questions: [],
};

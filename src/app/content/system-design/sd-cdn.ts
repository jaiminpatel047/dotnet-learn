import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-cdn',
  title: { en: 'CDN (Content Delivery Network)', gu: 'CDN (Content Delivery Network)' },
  summary: { en: 'Serve files from a server near the user instead of from one far away server.', gu: 'દૂરના એક server ને બદલે user ની નજીકના server થી files આપો.' },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **CDN** is a network of servers in many cities. Each location is called an **edge**. Edges keep copies of your files. Your own server, which has the real files, is called the **origin**.',
        gu: '**CDN** એટલે ઘણાં શહેરોમાં ફેલાયેલા servers નું network. દરેક location ને **edge** કહે છે. Edges તમારી files ની copies રાખે છે. ખરી files વાળા તમારા server ને **origin** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'Data needs time to travel. A nearby edge answers faster than a server on another continent.', gu: 'Data ને મુસાફરીમાં સમય લાગે છે. બીજા ખંડના server કરતાં નજીકનું edge ઝડપથી જવાબ આપે છે.' },
        { en: 'The origin gets far fewer requests.', gu: 'Origin પર ઘણી ઓછી requests આવે છે.' },
        { en: 'A CDN can absorb a sudden rush of traffic and can help against DDoS attacks.', gu: 'CDN અચાનક આવતો traffic ઝીલી શકે છે અને DDoS attack સામે મદદ કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A milk company does not send every customer to its main dairy. Each area has a small shop that stocks packets. The shop refills from the dairy when its stock is finished or old.',
        gu: 'Milk company દરેક ગ્રાહકને મુખ્ય dairy પર મોકલતી નથી. દરેક વિસ્તારમાં નાની દુકાન packets રાખે છે. Stock ખૂટે કે જૂનો થાય ત્યારે દુકાન dairy માંથી ફરી ભરે છે.',
      },
    },
    { type: 'h', text: { en: 'What to put on a CDN', gu: 'CDN પર શું મૂકવું' } },
    {
      type: 'table',
      head: [
        { en: 'Content', gu: 'Content' },
        { en: 'Cache it?', gu: 'Cache કરવું?' },
      ],
      rows: [
        [{ en: 'Images, CSS, JavaScript, fonts, video', gu: 'Images, CSS, JavaScript, fonts, video' }, { en: 'Yes, this is the main use.', gu: 'હા, આ મુખ્ય ઉપયોગ છે.' }],
        [{ en: 'Public pages that change rarely', gu: 'ભાગ્યે બદલાતાં public pages' }, { en: 'Yes, with a short time limit.', gu: 'હા, ટૂંકી સમય મર્યાદા સાથે.' }],
        [{ en: 'Profile, cart, bank balance', gu: 'Profile, cart, bank balance' }, { en: 'No. It is private for one user.', gu: 'ના. તે એક user નું ખાનગી છે.' }],
      ],
    },
    { type: 'h', text: { en: 'Controlling the cache', gu: 'Cache પર કાબૂ' } },
    {
      type: 'p',
      text: {
        en: 'The origin tells browsers and edges what to do with the `Cache-Control` header. `max-age` is for how many seconds the copy stays fresh. `s-maxage` is the same but only for shared caches such as a CDN. To remove a copy before it expires you **purge** it.',
        gu: 'Origin `Cache-Control` header થી browser અને edge ને કહે છે કે શું કરવું. `max-age` એટલે copy કેટલી seconds તાજી ગણાય. `s-maxage` એ જ છે પણ ફક્ત CDN જેવા shared cache માટે. સમય પહેલાં copy કાઢવા માટે તેને **purge** કરવી પડે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Marking a private response as `public`. The CDN may then show one user the data of another.', gu: 'ખાનગી response ને `public` રાખવો. તો CDN એક user નો data બીજાને બતાવી શકે.' },
        { en: 'Long `max-age` on a file whose name never changes. Users keep the old version.', gu: 'જે file નું નામ બદલાતું નથી તેના પર લાંબો `max-age`. Users પાસે જૂનું version રહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: With and without a CDN', gu: 'ઉદાહરણ 1: CDN સાથે અને વગર' } },
    {
      type: 'p',
      text: {
        en: 'The user is in India and the origin is in the USA.',
        gu: 'User India માં છે અને origin USA માં છે.',
      },
    },
    {
      type: 'code',
      code: `Without CDN:
  User (Ahmedabad) =================== long way ===================> Origin (USA)

With CDN:
  User (Ahmedabad) ==short==> Edge (Mumbai) - - only on a miss - -> Origin (USA)`,
    },
    { type: 'h', text: { en: 'Example 2: A miss and then a hit', gu: 'ઉદાહરણ 2: પહેલાં miss, પછી hit' } },
    {
      type: 'p',
      text: {
        en: 'These are sample responses for the same image. The name of the cache header differs from one CDN to another.',
        gu: 'આ એક જ image માટેના નમૂના responses છે. Cache header નું નામ CDN પ્રમાણે અલગ હોય છે.',
      },
    },
    {
      type: 'code',
      code: `GET /images/logo.png HTTP/1.1
Host: cdn.example.com

HTTP/1.1 200 OK
Content-Type: image/png
Cache-Control: public, max-age=86400
X-Cache: MISS

--- the same request a little later ---

HTTP/1.1 200 OK
Content-Type: image/png
Cache-Control: public, max-age=86400
Age: 120
X-Cache: HIT`,
    },
    {
      type: 'p',
      text: {
        en: '`Age: 120` means the copy has been in the cache for 120 seconds.',
        gu: '`Age: 120` એટલે copy 120 seconds થી cache માં છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Checking if a copy is still correct', gu: 'ઉદાહરણ 3: Copy હજી સાચી છે કે નહીં તે તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'An **ETag** is a version label of a file. When the copy gets old, the cache asks "has it changed?" and a `304` answer saves downloading it again.',
        gu: '**ETag** એ file નું version label છે. Copy જૂની થાય ત્યારે cache પૂછે છે "બદલાયું?" અને `304` જવાબથી ફરી download બચે છે.',
      },
    },
    {
      type: 'code',
      code: `GET /css/site.css HTTP/1.1
Host: cdn.example.com
If-None-Match: "v42"

HTTP/1.1 304 Not Modified
ETag: "v42"
Cache-Control: public, max-age=3600`,
    },
    { type: 'h', text: { en: 'Example 4: File name with a hash', gu: 'ઉદાહરણ 4: Hash વાળું file name' } },
    {
      type: 'p',
      text: {
        en: 'Put a fingerprint of the content in the file name. When the content changes the name changes, so you can cache each file for a year without any purge. Build tools do this for you.',
        gu: 'File name માં content ની fingerprint મૂકો. Content બદલાય તો નામ બદલાય, એટલે purge વગર દરેક file ને એક વર્ષ cache કરી શકાય. Build tools આ કામ જાતે કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Security.Cryptography;
using System.Text;

string Fingerprint(string content) =>
    Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(content)))[..8].ToLower();

Console.WriteLine($"app.{Fingerprint("color: blue")}.css");
Console.WriteLine($"app.{Fingerprint("color: blue")}.css");
Console.WriteLine($"app.{Fingerprint("color: red")}.css");`,
      output: `app.f4f2bec7.css
app.f4f2bec7.css
app.35eac301.css`,
    },
    { type: 'h', text: { en: 'Example 5: Cache headers in ASP.NET Core', gu: 'ઉદાહરણ 5: ASP.NET Core માં cache headers' } },
    {
      type: 'p',
      text: {
        en: 'The app gives a long cache time to static files and forbids caching of private data.',
        gu: 'App static files ને લાંબો cache સમય આપે છે અને ખાનગી data ને cache કરવાની મનાઈ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `var app = WebApplication.Create(args);

app.UseStaticFiles(new StaticFileOptions
{
    OnPrepareResponse = file =>
    {
        file.Context.Response.Headers.CacheControl = "public, max-age=31536000, immutable";
    },
});

app.MapGet("/offers", (HttpResponse response) =>
{
    response.Headers.CacheControl = "public, max-age=30, s-maxage=300";
    return new[] { "Diwali sale", "Free delivery" };
});

app.MapGet("/my-orders", (HttpResponse response) =>
{
    response.Headers.CacheControl = "private, no-store";
    return new[] { "Order 101" };
});

app.Run();`,
    },
    {
      type: 'tip',
      text: {
        en: 'Use `immutable` and a one year `max-age` only for files with a hash in the name. Keep `index.html` on a short cache so that it can point to the new files.',
        gu: '`immutable` અને એક વર્ષનો `max-age` ફક્ત hash વાળા નામની files માટે વાપરો. `index.html` નો cache ટૂંકો રાખો જેથી તે નવી files બતાવી શકે.',
      },
    },
  ],
  questions: [],
};

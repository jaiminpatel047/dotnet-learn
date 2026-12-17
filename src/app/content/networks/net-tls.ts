import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-tls',
  title: { en: 'TLS / SSL', gu: 'TLS / SSL' },
  summary: { en: 'How two computers prove identity and encrypt their conversation.', gu: 'બે computers કેવી રીતે ઓળખ સાબિત કરે છે અને વાતચીત encrypt કરે છે.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**TLS** (Transport Layer Security) is a protocol that protects data travelling over a network. **SSL** is its old, broken predecessor. People still say "SSL certificate", but today it is TLS. Use **TLS 1.2 or 1.3**.',
        gu: '**TLS** (Transport Layer Security) network પર જતા data નું રક્ષણ કરતો protocol છે. **SSL** તેનું જૂનું અને તૂટેલું રૂપ છે. લોકો હજી "SSL certificate" કહે છે, પણ આજે તે TLS છે. **TLS 1.2 કે 1.3** વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: '**Secrecy**: others on the path cannot read the data.', gu: '**ગુપ્તતા**: રસ્તામાં બીજા data વાંચી શકતા નથી.' },
        { en: '**Integrity**: if someone changes the data, it is detected.', gu: '**Integrity**: કોઈ data બદલે તો ખબર પડી જાય છે.' },
        { en: '**Identity**: a certificate shows that you reached the real server and not an imposter.', gu: '**ઓળખ**: certificate બતાવે છે કે તમે સાચા server પર પહોંચ્યા છો, નકલી પર નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You visit a bank. First you check the officer\'s ID card, which was issued by an authority you trust (the **certificate**). Then you both move to a private room to talk (the **encrypted session**).',
        gu: 'તમે bank માં જાઓ છો. પહેલાં officer નું ID card જુઓ છો, જે તમે જેના પર ભરોસો કરો છો તે સંસ્થાએ આપ્યું છે (**certificate**). પછી બંને ખાનગી રૂમમાં વાત કરો છો (**encrypted session**).',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A server has a **private key** (kept secret) and a **certificate** that contains the matching **public key** and the domain name.', gu: 'Server પાસે **private key** (ગુપ્ત) અને **certificate** હોય છે, જેમાં મેળ ખાતી **public key** અને domain નામ હોય છે.' },
        { en: 'A **Certificate Authority (CA)** signs the certificate. Your system already trusts a list of CAs.', gu: '**Certificate Authority (CA)** certificate પર sign કરે છે. તમારી system પહેલેથી અમુક CAs પર ભરોસો કરે છે.' },
        { en: 'During the **handshake**, both sides agree on a temporary **shared key**, and the server proves it owns the private key.', gu: '**Handshake** દરમિયાન બંને એક કામચલાઉ **shared key** નક્કી કરે છે, અને server સાબિત કરે છે કે private key તેની પાસે છે.' },
        { en: 'After that, data is encrypted with the shared key, because this **symmetric** encryption is much faster.', gu: 'તે પછી data shared key થી encrypt થાય છે, કારણ કે આ **symmetric** encryption ઘણું ઝડપી છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use and common mistakes', gu: 'ક્યારે વાપરવું અને સામાન્ય ભૂલો' } },
    {
      type: 'p',
      text: {
        en: 'Use TLS for every connection that carries data: websites, APIs, database connections and email.',
        gu: 'Data લઈ જતા દરેક connection માટે TLS વાપરો: websites, APIs, database connections અને email.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'Letting a certificate **expire**. Automate renewal and add an alert.', gu: 'Certificate ને **expire** થવા દેવું. Renewal automate કરો અને alert મૂકો.' },
        { en: 'Turning off certificate checking in code (`return true` in a validation callback). It removes the identity protection.', gu: 'કોડમાં certificate ચકાસણી બંધ કરવી (validation callback માં `return true`). તેનાથી ઓળખનું રક્ષણ જતું રહે છે.' },
        { en: 'Committing a private key to Git. If that happens, replace the key.', gu: 'Private key Git માં commit કરવી. આવું થાય તો key બદલી નાખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The TLS 1.3 handshake', gu: 'ઉદાહરણ 1: TLS 1.3 handshake' } },
    {
      type: 'p',
      text: {
        en: 'A simplified picture. TLS 1.3 needs only one round trip before data can flow.',
        gu: 'સરળ કરેલું ચિત્ર. TLS 1.3 માં data શરૂ થાય તે પહેલાં ફક્ત એક round trip જોઈએ છે.',
      },
    },
    {
      type: 'code',
      code: `Client                                   Server
  |  ClientHello (versions, key share)  ->  |
  |  <-  ServerHello (chosen, key share)    |
  |  <-  Certificate + proof of key         |
  |  <-  Finished                           |
  |  Finished                           ->  |
  |  ===== encrypted HTTP data =====        |`,
    },
    { type: 'h', text: { en: 'Example 2: Create a test certificate', gu: 'ઉદાહરણ 2: Test certificate બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'A **self-signed** certificate is signed by its own key, so browsers do not trust it. It is fine for local learning. Run this in an empty folder.',
        gu: '**Self-signed** certificate પોતાની જ key થી sign થાય છે, એટલે browser તેના પર ભરોસો કરતું નથી. Local શીખવા માટે ચાલે. આને ખાલી folder માં ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `openssl req -x509 -newkey rsa:2048 -nodes -days 30 \\
  -keyout test.key -out test.crt \\
  -subj "/CN=test.example.com" \\
  -addext "subjectAltName=DNS:test.example.com"`,
    },
    { type: 'h', text: { en: 'Example 3: Read a certificate', gu: 'ઉદાહરણ 3: Certificate વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Check who the certificate is for, who signed it and which names it covers. For a self-signed one, subject and issuer are the same.',
        gu: 'Certificate કોના માટે છે, કોણે sign કર્યું અને કયા નામ આવરે છે તે જુઓ. Self-signed માં subject અને issuer સરખા હોય છે.',
      },
    },
    {
      type: 'code',
      code: `openssl x509 -in test.crt -noout -subject -issuer -ext subjectAltName`,
      output: `subject=CN=test.example.com
issuer=CN=test.example.com
X509v3 Subject Alternative Name:
    DNS:test.example.com`,
    },
    { type: 'h', text: { en: 'Example 4: TLS in nginx', gu: 'ઉદાહરણ 4: nginx માં TLS' } },
    {
      type: 'p',
      text: {
        en: 'A typical server block that allows only modern versions. The file paths are placeholders.',
        gu: 'ફક્ત નવા versions ને મંજૂરી આપતો સામાન્ય server block. File paths ઉદાહરણ પૂરતા છે.',
      },
    },
    {
      type: 'code',
      code: `server {
    listen 443 ssl;
    server_name test.example.com;

    ssl_certificate     /etc/nginx/certs/fullchain.pem;
    ssl_certificate_key /etc/nginx/certs/privkey.pem;
    ssl_protocols       TLSv1.2 TLSv1.3;

    location / {
        proxy_pass http://127.0.0.1:5000;
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: '`fullchain` means your certificate plus the **intermediate** certificates. If intermediates are missing, some clients fail.',
        gu: '`fullchain` એટલે તમારું certificate અને **intermediate** certificates. Intermediate ખૂટે તો અમુક clients fail થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Check expiry and name in C#', gu: 'ઉદાહરણ 5: C# માં expiry અને નામ ચકાસો' } },
    {
      type: 'p',
      text: {
        en: 'We create a certificate in memory and run the same checks a monitoring job would run: does the name match, and how many days remain.',
        gu: 'આપણે memory માં certificate બનાવીએ છીએ અને monitoring job કરે તેવી ચકાસણી કરીએ છીએ: નામ મેળ ખાય છે કે નહીં, અને કેટલા દિવસ બાકી છે.',
      },
    },
    {
      type: 'code',
      code: `using System;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;

var today = new DateTimeOffset(2030, 1, 1, 0, 0, 0, TimeSpan.Zero);

using var key = RSA.Create(2048);
var request = new CertificateRequest("CN=shop.example.com", key,
    HashAlgorithmName.SHA256, RSASignaturePadding.Pkcs1);

var names = new SubjectAlternativeNameBuilder();
names.AddDnsName("shop.example.com");
request.CertificateExtensions.Add(names.Build());

using var cert = request.CreateSelfSigned(today.AddDays(-80), today.AddDays(10));

foreach (var host in new[] { "shop.example.com", "admin.example.com" })
{
    Console.WriteLine($"{host} matches: {cert.MatchesHostname(host)}");
}

int daysLeft = (cert.NotAfter.ToUniversalTime() - today.UtcDateTime).Days;
Console.WriteLine($"Days left: {daysLeft}");
Console.WriteLine(daysLeft < 30 ? "Renew now" : "OK");`,
      output: `shop.example.com matches: True
admin.example.com matches: False
Days left: 10
Renew now`,
    },
    {
      type: 'tip',
      text: {
        en: 'TLS hides the content, but network observers can still see the server IP address, and usually the domain name in the first handshake message.',
        gu: 'TLS content છુપાવે છે, પણ network જોનારને server નું IP address અને સામાન્ય રીતે પહેલા handshake message માં domain નામ દેખાય છે.',
      },
    },
  ],
  questions: [],
};

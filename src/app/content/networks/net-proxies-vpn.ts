import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'net-proxies-vpn',
  title: { en: 'Proxies and VPN', gu: 'Proxies અને VPN' },
  summary: { en: 'Middlemen that forward requests, and encrypted tunnels into private networks.', gu: 'Requests આગળ મોકલતા વચેટિયા, અને private network માં જતી encrypted tunnel.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **proxy** is a server that sits in the middle and makes requests for someone else. A **VPN** (Virtual Private Network) builds an **encrypted tunnel** so that your computer behaves as if it is inside another network.',
        gu: '**Proxy** વચ્ચે બેસતું server છે જે બીજા વતી request કરે છે. **VPN** (Virtual Private Network) **encrypted tunnel** બનાવે છે, જેથી તમારું computer બીજા network ની અંદર હોય તેમ વર્તે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'Works for', gu: 'કોના વતી' },
        { en: 'Typical use', gu: 'સામાન્ય ઉપયોગ' },
      ],
      rows: [
        [{ en: 'Forward proxy', gu: 'Forward proxy' }, { en: 'The clients', gu: 'Clients' }, { en: 'Office web filtering and logging.', gu: 'Office માં web filtering અને logging.' }],
        [{ en: 'Reverse proxy', gu: 'Reverse proxy' }, { en: 'The servers', gu: 'Servers' }, { en: 'TLS, routing, caching in front of apps.', gu: 'Apps આગળ TLS, routing, caching.' }],
        [{ en: 'VPN', gu: 'VPN' }, { en: 'A whole device or network', gu: 'આખું device કે network' }, { en: 'Remote work, joining two offices.', gu: 'Remote work, બે office જોડવા.' }],
      ],
    },
    { type: 'h', text: { en: 'Why we need them', gu: 'તેમની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A reverse proxy lets many apps share one public address and hides the inner servers. A VPN lets staff reach private tools without opening those tools to the internet.',
        gu: 'Reverse proxy ઘણા apps ને એક public address વહેંચવા દે છે અને અંદરના servers છુપાવે છે. VPN થી staff private tools સુધી પહોંચે છે, તેમને internet પર ખોલ્યા વગર.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A proxy is a friend who goes to the shop for you. A reverse proxy is the reception desk that sends visitors to the right room. A VPN is a private covered passage from your home straight into the office.',
        gu: 'Proxy એટલે તમારા વતી દુકાને જતો મિત્ર. Reverse proxy એટલે મુલાકાતીને સાચા રૂમમાં મોકલતું reception. VPN એટલે ઘરથી સીધો office માં જતો ખાનગી ઢંકાયેલો રસ્તો.',
      },
    },
    { type: 'h', text: { en: 'How a VPN works', gu: 'VPN કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The VPN program creates a virtual network card on your device.', gu: 'VPN program તમારા device પર virtual network card બનાવે છે.' },
        { en: 'Packets for chosen routes are **encrypted and wrapped** inside other packets.', gu: 'પસંદ કરેલા routes ના packets **encrypt** થઈને બીજા packets માં **લપેટાય** છે.' },
        { en: 'The VPN server unwraps them and forwards them into the private network.', gu: 'VPN server તેને ખોલીને private network માં મોકલે છે.' },
        { en: '**Full tunnel** sends all traffic through the VPN. **Split tunnel** sends only the private ranges.', gu: '**Full tunnel** બધો traffic VPN માંથી મોકલે છે. **Split tunnel** ફક્ત private ranges.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Believing a VPN makes you anonymous. The VPN operator can see where your traffic goes, and sites can still recognise you.', gu: 'માનવું કે VPN તમને anonymous બનાવે છે. VPN ચલાવનાર જોઈ શકે કે traffic ક્યાં જાય છે, અને sites તમને ઓળખી શકે.' },
        { en: 'Trusting `X-Forwarded-For` from anyone. A client can type any value; accept it only from your own proxy.', gu: 'કોઈનું પણ `X-Forwarded-For` માની લેવું. Client કોઈ પણ value લખી શકે; ફક્ત પોતાના proxy પાસેથી સ્વીકારો.' },
        { en: 'Running an open forward proxy that anyone on the internet can use.', gu: 'એવો forward proxy ચલાવવો જે internet પર કોઈ પણ વાપરી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The three paths', gu: 'ઉદાહરણ 1: ત્રણ રસ્તા' } },
    {
      type: 'p',
      text: {
        en: 'Notice where each middleman stands.',
        gu: 'દરેક વચેટિયો ક્યાં ઊભો છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `Forward proxy:  [PCs] -> [proxy] -> internet -> [website]

Reverse proxy:  [browser] -> internet -> [proxy] -> [app 1]
                                                 -> [app 2]

VPN:            [laptop] == encrypted tunnel == [VPN server] -> [office servers]`,
    },
    { type: 'h', text: { en: 'Example 2: Use a forward proxy', gu: 'ઉદાહરણ 2: Forward proxy વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'With HTTPS the client first sends `CONNECT`. The proxy then passes encrypted bytes through and sees the host name, not the page. The proxy address is a placeholder and the exchange is a sample.',
        gu: 'HTTPS માં client પહેલાં `CONNECT` મોકલે છે. પછી proxy encrypted bytes પસાર કરે છે અને host નામ જુએ છે, page નહીં. Proxy address ઉદાહરણ પૂરતું છે અને વાતચીત નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `curl -x http://proxy.example.com:3128 https://example.com/

CONNECT example.com:443 HTTP/1.1
Host: example.com:443

HTTP/1.1 200 Connection established`,
    },
    { type: 'h', text: { en: 'Example 3: nginx as a reverse proxy', gu: 'ઉદાહરણ 3: Reverse proxy તરીકે nginx' } },
    {
      type: 'p',
      text: {
        en: 'One public name, two inner apps chosen by path. The headers tell the app who the real client was.',
        gu: 'એક public નામ, path પ્રમાણે પસંદ થતા બે અંદરના apps. Headers app ને કહે છે કે ખરો client કોણ હતો.',
      },
    },
    {
      type: 'code',
      code: `server {
    listen 80;
    server_name app.example.com;

    location /api/ {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }

    location / {
        proxy_pass http://127.0.0.1:4200;
    }
}`,
    },
    { type: 'h', text: { en: 'Example 4: Trust only your proxy in ASP.NET Core', gu: 'ઉદાહરણ 4: ASP.NET Core માં ફક્ત પોતાના proxy પર ભરોસો' } },
    {
      type: 'p',
      text: {
        en: 'Behind a proxy the app sees the proxy IP. This setup reads the forwarded headers, but only from the proxy at `10.0.0.5`.',
        gu: 'Proxy પાછળ app ને proxy નો IP દેખાય છે. આ setup forwarded headers વાંચે છે, પણ ફક્ત `10.0.0.5` વાળા proxy પાસેથી.',
      },
    },
    {
      type: 'code',
      code: `using System.Net;
using Microsoft.AspNetCore.HttpOverrides;

var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<ForwardedHeadersOptions>(options =>
{
    options.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    options.KnownProxies.Add(IPAddress.Parse("10.0.0.5"));
});

var app = builder.Build();
app.UseForwardedHeaders();
app.MapGet("/ip", (HttpContext context) => context.Connection.RemoteIpAddress?.ToString());
app.Run();`,
    },
    { type: 'h', text: { en: 'Example 5: A WireGuard VPN client', gu: 'ઉદાહરણ 5: WireGuard VPN client' } },
    {
      type: 'p',
      text: {
        en: 'A split tunnel: only the office range `10.20.0.0/16` goes through the VPN. The keys are placeholders; a real private key must never be shared or committed.',
        gu: 'Split tunnel: ફક્ત office range `10.20.0.0/16` VPN માંથી જાય છે. Keys ઉદાહરણ પૂરતી છે; સાચી private key કદી share કે commit ન કરવી.',
      },
    },
    {
      type: 'code',
      code: `[Interface]
PrivateKey = <client-private-key>
Address = 10.8.0.2/32

[Peer]
PublicKey = <server-public-key>
Endpoint = vpn.example.com:51820
AllowedIPs = 10.20.0.0/16, 10.8.0.0/24
PersistentKeepalive = 25`,
    },
    {
      type: 'tip',
      text: {
        en: 'A VPN protects the path up to the VPN server only. Keep using **HTTPS** inside it.',
        gu: 'VPN ફક્ત VPN server સુધીના રસ્તાનું રક્ષણ કરે છે. તેની અંદર પણ **HTTPS** વાપરતા રહો.',
      },
    },
  ],
  questions: [],
};

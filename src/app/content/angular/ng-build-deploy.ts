import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-build-deploy',
  title: { en: 'Build and deploy', gu: 'Build અને deploy' },
  summary: {
    en: 'Turn your project into files and put them on IIS or Nginx.',
    gu: 'તમારા project ની files બનાવો અને IIS કે Nginx પર મૂકો.',
  },
  difficulty: 'Medium',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Building** turns your TypeScript and templates into small HTML, JavaScript and CSS files. **Deploying** copies those files to a web server so that other people can open them.',
        gu: '**Build** તમારા TypeScript અને templates ને નાની HTML, JavaScript અને CSS files માં ફેરવે છે. **Deploy** એ files ને web server પર મૂકે છે જેથી બીજા લોકો ખોલી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: '`ng serve` is only for your own computer while you work. A production build is smaller, faster and has no development helpers inside.',
        gu: '`ng serve` ફક્ત કામ કરતી વખતે તમારા computer માટે છે. Production build નાનું અને ઝડપી હોય છે, અને તેમાં development ના સહાયકો હોતા નથી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You write a book with notes and rough pages on your desk. The shop receives only the clean printed book. Build is the printing, deploy is the delivery.',
        gu: 'તમે ટેબલ પર નોંધો અને કાચા કાગળ સાથે પુસ્તક લખો છો. દુકાને ફક્ત સાફ છપાયેલું પુસ્તક જાય છે. Build એટલે છાપકામ, deploy એટલે પહોંચાડવું.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '`ng build` uses the `production` configuration by default.', gu: '`ng build` default રીતે `production` configuration વાપરે છે.' },
        { en: 'The files appear in `dist/<project-name>/browser`. This folder is what you copy to the server.', gu: 'Files `dist/<project-name>/browser` માં બને છે. આ folder જ server પર copy કરવાનું છે.' },
        { en: 'File names get a code such as `main-AB12CD34.js`. When the content changes, the name changes, so old cached files are not used.', gu: 'File ના નામ સાથે `main-AB12CD34.js` જેવો code લાગે છે. સામગ્રી બદલાય તો નામ બદલાય, એટલે જૂની cache વાળી file વપરાતી નથી.' },
        { en: 'A normal Angular app (no server rendering) needs only a **static** web server. Node.js is not needed on that server.', gu: 'સામાન્ય Angular app (server rendering વગર) ને ફક્ત **static** web server જોઈએ. તે server પર Node.js ની જરૂર નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Environments', gu: 'Environments' } },
    {
      type: 'p',
      text: {
        en: 'The API address is often different on your computer and on the live server. Run `ng generate environments`: it creates two files and adds a **file replacement** to `angular.json`. In your code always import `environment`; the build picks the right file.',
        gu: 'તમારા computer અને live server પર API નું address ઘણી વાર જુદું હોય છે. `ng generate environments` ચલાવો: તે બે files બનાવે છે અને `angular.json` માં **file replacement** ઉમેરે છે. Code માં હંમેશા `environment` જ import કરો; build સાચી file પસંદ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `// src/environments/environment.ts              (used by the production build)
export const environment = { production: true, apiUrl: '/api' };

// src/environments/environment.development.ts  (used while developing)
export const environment = { production: false, apiUrl: 'http://localhost:5000/api' };

// angular.json, inside build > configurations > development
"fileReplacements": [
  {
    "replace": "src/environments/environment.ts",
    "with": "src/environments/environment.development.ts"
  }
]`,
    },
    {
      type: 'tip',
      text: {
        en: 'Everything in an Angular build can be read by anyone who opens the browser tools. Never put passwords, secret keys or connection strings in environment files. Secrets belong on the server.',
        gu: 'Angular build ની દરેક વસ્તુ browser tools ખોલનાર કોઈ પણ વાંચી શકે છે. Environment files માં passwords, secret keys કે connection strings કદી ન મૂકો. Secrets server પર જ રહેવા જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'base href and refresh', gu: 'base href અને refresh' } },
    {
      type: 'p',
      text: {
        en: '`<base href="/">` in `index.html` says from which folder the app is served. If the site is `example.com/shop/`, it must be `/shop/`, otherwise you get a white page with 404 errors. Also, a path such as `/products` is not a real file. The server must answer it with `index.html`, so that the Angular router can take over.',
        gu: '`index.html` માં `<base href="/">` કહે છે કે app કયા folder માંથી આવે છે. Site `example.com/shop/` પર હોય તો તે `/shop/` હોવું જોઈએ, નહીં તો 404 errors સાથે સફેદ page દેખાય. વળી `/products` જેવો path સાચી file નથી. Server એ તેના જવાબમાં `index.html` આપવું પડે, જેથી Angular router કામ સંભાળે.',
      },
    },
    { type: 'h', text: { en: 'IIS or Nginx', gu: 'IIS કે Nginx' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'IIS', gu: 'IIS' },
        { en: 'Nginx', gu: 'Nginx' },
      ],
      rows: [
        [{ en: 'Usually on', gu: 'સામાન્ય રીતે' }, { en: 'Windows', gu: 'Windows' }, { en: 'Linux', gu: 'Linux' }],
        [{ en: 'Settings file', gu: 'Settings file' }, { en: '`web.config`', gu: '`web.config`' }, { en: '`nginx.conf` or a site file', gu: '`nginx.conf` કે site file' }],
        [{ en: 'Send routes to index.html', gu: 'Routes ને index.html પર મોકલવા' }, { en: 'URL Rewrite module (install it)', gu: 'URL Rewrite module (install કરવું પડે)' }, { en: '`try_files`', gu: '`try_files`' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Copying the whole `dist` folder or the source code, and not the contents of the `browser` folder.', gu: '`browser` folder ની અંદરની files ને બદલે આખું `dist` કે source code copy કરવું.' },
        { en: 'The app works until you press refresh on `/products`: the fallback to `index.html` is missing.', gu: '`/products` પર refresh કરો ત્યાં સુધી app ચાલે છે: `index.html` નો fallback ખૂટે છે.' },
        { en: 'Letting the browser cache `index.html` for a long time. Users then keep seeing the old version.', gu: 'Browser ને `index.html` લાંબો સમય cache કરવા દેવી. પછી users જૂનું version જ જોયા કરે છે.' },
        { en: 'The API refuses the request because **CORS** was not set on the API for the new site address.', gu: 'નવી site ના address માટે API પર **CORS** set ન કર્યું હોય, એટલે API request નકારે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Make a production build', gu: 'ઉદાહરણ 1: Production build બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'The commands you will type most often. The project here is named `shop`.',
        gu: 'સૌથી વધુ type થતા commands. અહીં project નું નામ `shop` છે.',
      },
    },
    {
      type: 'code',
      code: `npm ci                                   # install exactly what package-lock.json says
ng build                                 # production build
ng build --configuration development     # readable build, for finding problems
ng build --base-href /shop/              # when the site lives under /shop/

# result of "ng build"
# dist/shop/browser/index.html
# dist/shop/browser/main-XXXXXXXX.js
# dist/shop/browser/styles-XXXXXXXX.css`,
    },
    {
      type: 'p',
      text: {
        en: 'The build also prints the size of every file and warns if a **budget** is crossed.',
        gu: 'Build દરેક file ની size પણ બતાવે છે અને **budget** વટે તો ચેતવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Use environment values', gu: 'ઉદાહરણ 2: Environment values વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'Here the `environment` object is written inside the example. In your project you import it from `../environments/environment`. An `InjectionToken` passes it around, which also makes testing easy.',
        gu: 'અહીં `environment` object ઉદાહરણની અંદર જ લખ્યો છે. તમારા project માં તેને `../environments/environment` માંથી import કરો. `InjectionToken` તેને બધે પહોંચાડે છે, અને તેથી testing પણ સહેલું બને છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, InjectionToken } from '@angular/core';

const environment = { production: false, apiUrl: 'http://localhost:5000/api' };

const ENVIRONMENT = new InjectionToken<typeof environment>('environment');

export const providers = [{ provide: ENVIRONMENT, useValue: environment }];

@Component({
  selector: 'app-root',
  template: \`
    <p>API: {{ env.apiUrl }}</p>
    @if (env.production) {
      <p>Live site</p>
    } @else {
      <p>Test copy, be free to try things</p>
    }
  \`,
})
export class App {
  env = inject(ENVIRONMENT);
}`,
      output: `API: http://localhost:5000/api
Test copy, be free to try things`,
    },
    { type: 'h', text: { en: 'Example 3: What base href changes', gu: 'ઉદાહરણ 3: base href શું બદલે છે' } },
    {
      type: 'p',
      text: {
        en: '`Location.prepareExternalUrl` shows the full address Angular builds. We provide `APP_BASE_HREF` here to copy the effect of `--base-href /shop/`.',
        gu: '`Location.prepareExternalUrl` Angular બનાવે તે પૂરું address બતાવે છે. `--base-href /shop/` ની અસર બતાવવા અહીં `APP_BASE_HREF` આપ્યું છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject } from '@angular/core';
import { APP_BASE_HREF, Location } from '@angular/common';

export const providers = [{ provide: APP_BASE_HREF, useValue: '/shop/' }];

@Component({
  selector: 'app-root',
  template: \`
    @for (path of paths; track path) {
      <p>{{ path }} becomes {{ location.prepareExternalUrl(path) }}</p>
    }
  \`,
})
export class App {
  location = inject(Location);
  paths = ['/products', '/cart'];
}`,
      output: `/products becomes /shop/products
/cart becomes /shop/cart`,
    },
    {
      type: 'p',
      text: {
        en: 'The same rule applies to files. Write asset paths without a leading slash, such as `images/logo.png`, so that they also move under `/shop/`.',
        gu: 'આ જ નિયમ files ને પણ લાગુ પડે છે. Asset path શરૂઆતના slash વગર લખો, જેમ કે `images/logo.png`, જેથી તે પણ `/shop/` ની નીચે જાય.',
      },
    },
    { type: 'h', text: { en: 'Example 4: web.config for IIS', gu: 'ઉદાહરણ 4: IIS માટે web.config' } },
    {
      type: 'p',
      text: {
        en: 'Install the **URL Rewrite** module, create a site that points to a folder, copy the `browser` files there and add this `web.config`. Tip: keep the file in the `public` folder of your project so every build includes it.',
        gu: '**URL Rewrite** module install કરો, folder તરફ point કરતી site બનાવો, તેમાં `browser` ની files copy કરો અને આ `web.config` મૂકો. Tip: આ file project ના `public` folder માં રાખો, જેથી દરેક build માં તે આવે.',
      },
    },
    {
      type: 'code',
      code: `<?xml version="1.0" encoding="utf-8"?>
<configuration>
  <system.webServer>
    <rewrite>
      <rules>
        <rule name="Angular routes" stopProcessing="true">
          <match url=".*" />
          <conditions logicalGrouping="MatchAll">
            <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
            <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
            <add input="{REQUEST_URI}" pattern="/api/" negate="true" />
          </conditions>
          <action type="Rewrite" url="index.html" />
        </rule>
      </rules>
    </rewrite>
  </system.webServer>

  <location path="index.html">
    <system.webServer>
      <httpProtocol>
        <customHeaders>
          <add name="Cache-Control" value="no-cache" />
        </customHeaders>
      </httpProtocol>
    </system.webServer>
  </location>
</configuration>`,
    },
    {
      type: 'list',
      items: [
        { en: 'Real files and folders are served as they are. Everything else gets `index.html`.', gu: 'સાચી files અને folders જેમ છે તેમ મળે છે. બાકી બધાને `index.html` મળે છે.' },
        { en: 'An error `500.19` right after copying often means the URL Rewrite module is not installed.', gu: 'Copy કર્યા પછી તરત `500.19` error આવે તો ઘણી વાર URL Rewrite module install ન હોય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Nginx site with an API', gu: 'ઉદાહરણ 5: API સાથે Nginx site' } },
    {
      type: 'p',
      text: {
        en: 'A realistic setup: Nginx serves the Angular files, caches the hashed files for a long time, and forwards `/api/` to a backend on the same machine.',
        gu: 'એક વાસ્તવિક ગોઠવણ: Nginx Angular files આપે છે, hash વાળી files લાંબો સમય cache કરાવે છે, અને `/api/` ને એ જ machine પરના backend પર મોકલે છે.',
      },
    },
    {
      type: 'code',
      code: `server {
    listen 80;
    server_name example.com;

    root /var/www/shop/browser;
    index index.html;

    # Angular routes
    location / {
        try_files $uri $uri/ /index.html;
    }

    # always ask again for index.html
    location = /index.html {
        add_header Cache-Control "no-cache";
    }

    # files with a hash in the name never change
    location ~* "-[A-Z0-9]{8}\\.(js|css)$" {
        add_header Cache-Control "public, max-age=31536000, immutable";
    }

    # the backend
    location /api/ {
        proxy_pass http://127.0.0.1:5000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Check the file with `nginx -t`, then apply it with `nginx -s reload`.', gu: 'File ને `nginx -t` થી તપાસો, પછી `nginx -s reload` થી લાગુ કરો.' },
        { en: 'Because the site and `/api/` share one address, no CORS setting is needed.', gu: 'Site અને `/api/` નું address એક જ હોવાથી CORS setting ની જરૂર નથી.' },
        { en: 'A live site should use **HTTPS** with a certificate. This example shows only the Angular parts.', gu: 'Live site પર certificate સાથે **HTTPS** હોવું જોઈએ. આ ઉદાહરણ ફક્ત Angular ના ભાગ બતાવે છે.' },
      ],
    },
  ],
  questions: [],
};

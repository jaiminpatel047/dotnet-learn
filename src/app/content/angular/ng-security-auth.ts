import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-security-auth',
  title: { en: 'Security and login', gu: 'Security અને login' },
  summary: {
    en: 'Build a login flow with JWT and protect your users from script injection (XSS).',
    gu: 'JWT સાથે login flow બનાવો અને તમારા users ને script injection (XSS) થી બચાવો.',
  },
  difficulty: 'Hard',
  minutes: 35,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Authentication** answers "who are you?". **Authorization** answers "what may you do?". A common way is a **JWT** (JSON Web Token): after login the server gives a signed token, and the app sends it with each API call.',
        gu: '**Authentication** પૂછે છે "તમે કોણ છો?". **Authorization** પૂછે છે "તમે શું કરી શકો?". એક સામાન્ય રીત **JWT** (JSON Web Token) છે: login પછી server સહી કરેલો token આપે છે, અને app દરેક API call સાથે તે મોકલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'An API is reachable by anyone who knows its address. Without login, anyone could read or delete data. And if an attacker manages to run a script inside your page, that script acts as your logged-in user. This is called **cross-site scripting (XSS)**.',
        gu: 'API નું address જાણનાર કોઈ પણ તેને call કરી શકે. Login વગર કોઈ પણ data વાંચી કે કાઢી શકે. અને હુમલાખોર તમારા page માં script ચલાવી શકે તો તે script તમારા login થયેલા user તરીકે વર્તે છે. આને **cross-site scripting (XSS)** કહે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At an event you show your ID at the desk once and get a wristband. After that you show only the wristband. The JWT is the wristband: whoever holds it gets in, so keep it safe, and let it expire.',
        gu: 'કોઈ કાર્યક્રમમાં તમે counter પર એક વાર ID બતાવીને wristband મેળવો છો. પછી ફક્ત wristband બતાવવાનો. JWT એ wristband છે: જેની પાસે તે હોય તે અંદર જઈ શકે, એટલે તેને સાચવો અને તેની મુદત પૂરી થવા દો.',
      },
    },
    { type: 'h', text: { en: 'The login flow', gu: 'Login flow' } },
    {
      type: 'list',
      items: [
        { en: 'The user sends name and password to the API over **HTTPS**.', gu: 'User નામ અને password **HTTPS** પર API ને મોકલે છે.' },
        { en: 'The server checks them and returns a short-lived token.', gu: 'Server તે ચકાસીને ટૂંકી મુદતનો token પાછો આપે છે.' },
        { en: 'An **interceptor** adds `Authorization: Bearer <token>` to calls to your API.', gu: '**Interceptor** તમારી API ના calls માં `Authorization: Bearer <token>` ઉમેરે છે.' },
        { en: 'The server verifies the signature and expiry on every request.', gu: 'Server દરેક request પર signature અને મુદત ચકાસે છે.' },
        { en: 'A **guard** keeps logged-out users away from private pages.', gu: '**Guard** login વગરના users ને ખાનગી pages થી દૂર રાખે છે.' },
        { en: 'On `401 Unauthorized`, clear the login and show the login page.', gu: '`401 Unauthorized` આવે તો login સાફ કરો અને login page બતાવો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A JWT is **signed, not encrypted**. Anyone who has it can read what is inside, so never put a password or private data in it. Angular must not be the one that decides whether a token is genuine; only the server can.',
        gu: 'JWT **સહી કરેલો છે, encrypt કરેલો નથી**. જેની પાસે તે હોય તે અંદરનું વાંચી શકે, એટલે તેમાં password કે ખાનગી data કદી ન મૂકો. Token ખરો છે કે નહીં તે Angular નક્કી ન કરી શકે; ફક્ત server કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'Where to keep the token', gu: 'Token ક્યાં રાખવો' } },
    {
      type: 'table',
      head: [
        { en: 'Place', gu: 'જગ્યા' },
        { en: 'Good', gu: 'ફાયદો' },
        { en: 'Risk', gu: 'જોખમ' },
      ],
      rows: [
        [{ en: 'Memory (a signal)', gu: 'Memory (signal)' }, { en: 'Gone when the tab closes', gu: 'Tab બંધ થતાં ભૂંસાય' }, { en: 'Lost on refresh', gu: 'Refresh થતાં જતો રહે' }],
        [{ en: '`localStorage`', gu: '`localStorage`' }, { en: 'Survives refresh, easy', gu: 'Refresh પછી રહે, સહેલું' }, { en: 'Any script on your page can read it', gu: 'તમારા page ની કોઈ પણ script વાંચી શકે' }],
        [{ en: '`HttpOnly` cookie set by the server', gu: 'Server એ મૂકેલી `HttpOnly` cookie' }, { en: 'JavaScript cannot read it', gu: 'JavaScript વાંચી ન શકે' }, { en: 'Needs `Secure`, `SameSite` and XSRF protection', gu: '`Secure`, `SameSite` અને XSRF રક્ષણ જોઈએ' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'For serious apps, the `HttpOnly` cookie is usually the safer choice. **XSRF** is a trick where another website makes your browser send a request with your cookie. `HttpClient` helps: when the server sets an `XSRF-TOKEN` cookie, it copies the value into an `X-XSRF-TOKEN` header on changing requests to the same origin, and the server checks it.',
        gu: 'ગંભીર apps માટે `HttpOnly` cookie સામાન્ય રીતે વધુ સલામત પસંદગી છે. **XSRF** એવી યુક્તિ છે જેમાં બીજી website તમારા browser પાસે તમારી cookie સાથે request મોકલાવે છે. `HttpClient` મદદ કરે છે: server `XSRF-TOKEN` cookie મૂકે તો તે same origin ની ફેરફાર કરતી requests માં તે value `X-XSRF-TOKEN` header માં copy કરે છે, અને server તેને ચકાસે છે.',
      },
    },
    { type: 'h', text: { en: 'How Angular protects against XSS', gu: 'Angular XSS થી કેવી રીતે બચાવે છે' } },
    {
      type: 'list',
      items: [
        { en: '`{{ value }}` always shows text. Tags in it are shown as letters, not run.', gu: '`{{ value }}` હંમેશા text બતાવે છે. તેમાંના tags અક્ષર રૂપે દેખાય છે, ચાલતા નથી.' },
        { en: '`[innerHTML]` allows simple formatting but **sanitizes**: it removes scripts and event attributes.', gu: '`[innerHTML]` સાદું formatting ચલાવે છે પણ **sanitize** કરે છે: scripts અને event attributes કાઢી નાખે છે.' },
        { en: 'Unsafe link addresses such as `javascript:` are neutralised.', gu: '`javascript:` જેવા અસલામત link address નિષ્ક્રિય કરાય છે.' },
        { en: '`DomSanitizer.bypassSecurityTrust...` **switches the protection off**. Use it only for values that your own code fully controls, never for user input.', gu: '`DomSanitizer.bypassSecurityTrust...` રક્ષણ **બંધ કરે છે**. તે ફક્ત તમારા code ના પૂરા કાબૂમાં હોય તેવી values માટે વાપરો, user input માટે કદી નહીં.' },
        { en: 'Writing to the page yourself with `element.innerHTML = ...` skips Angular protection.', gu: '`element.innerHTML = ...` થી જાતે page માં લખવાથી Angular નું રક્ષણ છૂટી જાય છે.' },
        { en: 'A **Content Security Policy** header from the server is a useful second wall.', gu: 'Server નું **Content Security Policy** header ઉપયોગી બીજી દીવાલ છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Hiding a button and thinking the action is now protected. The API must check the role.', gu: 'Button છુપાવીને માનવું કે action હવે સલામત છે. Role API એ જ ચકાસવો પડે.' },
        { en: 'Sending the token to every URL, including other websites.', gu: 'બીજી websites સહિત દરેક URL પર token મોકલવો.' },
        { en: 'Putting API secrets or private keys in Angular code or environment files. Users can read them all.', gu: 'API secrets કે private keys Angular code કે environment files માં મૂકવા. Users તે બધું વાંચી શકે.' },
        { en: 'Writing tokens or passwords to `console.log`.', gu: 'Tokens કે passwords `console.log` માં લખવા.' },
        { en: 'Using any `returnUrl` from the address bar without checking that it is a path inside your app.', gu: 'Address bar નો `returnUrl` તમારી app નો અંદરનો path છે કે નહીં તે ચકાસ્યા વગર વાપરવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Interpolation is safe', gu: 'ઉદાહરણ 1: Interpolation સલામત છે' } },
    {
      type: 'p',
      text: {
        en: 'A visitor types HTML into a comment box. With `{{ }}` it stays plain text.',
        gu: 'મુલાકાતી comment box માં HTML લખે છે. `{{ }}` સાથે તે સાદું text જ રહે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h3>Comment</h3>
    <p>{{ comment }}</p>
  \`,
})
export class App {
  comment = '<img src="x" onerror="alert(1)"> Nice post';
}`,
      output: `Comment
<img src="x" onerror="alert(1)"> Nice post`,
    },
    { type: 'h', text: { en: 'Example 2: innerHTML is sanitized', gu: 'ઉદાહરણ 2: innerHTML sanitize થાય છે' } },
    {
      type: 'p',
      text: {
        en: 'Here we want bold text to work. Angular keeps the harmless `<b>` and removes the dangerous parts.',
        gu: 'અહીં bold text ચાલે તેમ જોઈએ છે. Angular નિર્દોષ `<b>` રાખે છે અને જોખમી ભાગો કાઢી નાખે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`<div [innerHTML]="message"></div>\`,
})
export class App {
  message = '<b>Holiday</b> on Friday<script>alert(1)</script> <a href="javascript:alert(2)">details</a>';
}`,
    },
    {
      type: 'p',
      text: {
        en: 'You see **Holiday** in bold, then "on Friday" and a link "details". No alert box appears: the script is removed and the link address is made harmless. The browser console shows a warning that content was sanitized.',
        gu: '**Holiday** bold માં, પછી "on Friday" અને "details" link દેખાય છે. કોઈ alert box આવતું નથી: script કાઢી નાખી છે અને link નું address નિર્દોષ બનાવ્યું છે. Browser console માં content sanitize થયાની ચેતવણી દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A login service', gu: 'ઉદાહરણ 3: Login service' } },
    {
      type: 'p',
      text: {
        en: 'The service sends the login, keeps the token in memory and tells the screen who is logged in. The fake server stands in for ASP.NET Core.',
        gu: 'Service login મોકલે છે, token memory માં રાખે છે અને કોણ login છે તે screen ને જણાવે છે. નકલી server ASP.NET Core ની જગ્યા લે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Service, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, of, tap } from 'rxjs';

interface Session {
  name: string;
  token: string;
}

const fakeApi: HttpInterceptorFn = () =>
  of(new HttpResponse({ status: 200, body: { name: 'Asha', token: 'demo-token-not-real' } })).pipe(delay(50));

export const providers = [provideHttpClient(withInterceptors([fakeApi]))];

@Service()
class Auth {
  private http = inject(HttpClient);
  private session = signal<Session | null>(null);

  userName = computed(() => this.session()?.name ?? '');
  loggedIn = computed(() => this.session() !== null);

  login(userName: string, password: string) {
    return this.http
      .post<Session>('/api/login', { userName, password })
      .pipe(tap((session) => this.session.set(session)));
  }

  logout() {
    this.session.set(null);
  }
}

@Component({
  selector: 'app-root',
  template: \`
    @if (auth.loggedIn()) {
      <p>Welcome, {{ auth.userName() }}</p>
      <div><button (click)="auth.logout()">Log out</button></div>
    } @else {
      <div><input #user placeholder="User name" /></div>
      <div><input #pass type="password" placeholder="Password" /></div>
      <div><button (click)="login(user.value, pass.value)">Log in</button></div>
    }
  \`,
})
export class App {
  auth = inject(Auth);

  login(userName: string, password: string) {
    this.auth.login(userName, password).subscribe();
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'First you see the login boxes. Clicking Log in shows `Welcome, Asha`; Log out brings the boxes back. The fake server accepts anything; a real one checks the password.',
        gu: 'પહેલાં login boxes દેખાય છે. Log in દબાવતાં `Welcome, Asha` દેખાય છે; Log out થી boxes પાછા આવે છે. નકલી server કંઈ પણ સ્વીકારે છે; ખરું server password ચકાસે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: The auth interceptor', gu: 'ઉદાહરણ 4: Auth interceptor' } },
    {
      type: 'p',
      text: {
        en: 'The token is added only to our own API (paths starting with `/api/`). The fake server reports whether it received one.',
        gu: 'Token ફક્ત આપણી પોતાની API (`/api/` થી શરૂ થતા path) માં ઉમેરાય છે. નકલી server તેને token મળ્યો કે નહીં તે જણાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Service, inject, signal } from '@angular/core';
import { HttpClient, HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, of } from 'rxjs';

@Service()
class TokenStore {
  token = signal('demo-token-not-real');
}

const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(TokenStore).token();
  if (!token || !req.url.startsWith('/api/')) {
    return next(req);
  }
  return next(req.clone({ setHeaders: { Authorization: 'Bearer ' + token } }));
};

const fakeServer: HttpInterceptorFn = (req) => {
  const answer = req.headers.has('Authorization') ? 'token sent' : 'no token';
  return of(new HttpResponse({ status: 200, body: answer })).pipe(delay(30));
};

export const providers = [provideHttpClient(withInterceptors([authInterceptor, fakeServer]))];

@Component({
  selector: 'app-root',
  template: \`
    <p>Our API: {{ own() }}</p>
    <p>Other website: {{ other() }}</p>
  \`,
})
export class App {
  private http = inject(HttpClient);
  own = signal('...');
  other = signal('...');

  constructor() {
    this.http.get<string>('/api/marks').subscribe((t) => this.own.set(t));
    this.http.get<string>('https://weather.example.com/today').subscribe((t) => this.other.set(t));
  }
}`,
      output: `Our API: token sent
Other website: no token`,
    },
    { type: 'h', text: { en: 'Example 5: Guard, interceptor and 401 together', gu: 'ઉદાહરણ 5: Guard, interceptor અને 401 સાથે' } },
    {
      type: 'p',
      text: {
        en: 'A realistic flow: the user has an old token. The guard lets the page open, the API answers 401, and the interceptor logs the user out and shows the login page.',
        gu: 'વાસ્તવિક flow: user પાસે જૂનો token છે. Guard page ખોલવા દે છે, API 401 આપે છે, અને interceptor user ને logout કરીને login page બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Service, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpInterceptorFn, provideHttpClient, withInterceptors } from '@angular/common/http';
import { CanActivateFn, Router, RouterOutlet, provideRouter } from '@angular/router';
import { catchError, switchMap, throwError, timer } from 'rxjs';

@Service()
class Auth {
  token = signal('old-demo-token');
  notice = signal('');

  logout(reason: string) {
    this.token.set('');
    this.notice.set(reason);
  }
}

const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(Auth);
  const router = inject(Router);
  const token = auth.token();
  const request = token ? req.clone({ setHeaders: { Authorization: 'Bearer ' + token } }) : req;

  return next(request).pipe(
    catchError((error: HttpErrorResponse) => {
      if (error.status === 401) {
        auth.logout('Your session ended');
        router.navigateByUrl('/login');
      }
      return throwError(() => error);
    }),
  );
};

// pretend server: the old token is no longer accepted
const fakeServer: HttpInterceptorFn = () =>
  timer(40).pipe(switchMap(() => throwError(() => new HttpErrorResponse({ status: 401 }))));

const authGuard: CanActivateFn = () => (inject(Auth).token() ? true : inject(Router).parseUrl('/login'));

@Component({ template: \`<p>Your marks are loading</p>\` })
class Marks {
  constructor() {
    inject(HttpClient).get('/api/marks').subscribe({ error: () => {} });
  }
}

@Component({
  template: \`
    <h3>Log in</h3>
    <p>{{ auth.notice() }}</p>
  \`,
})
class Login {
  auth = inject(Auth);
}

export const providers = [
  provideHttpClient(withInterceptors([authInterceptor, fakeServer])),
  provideRouter([
    { path: 'marks', component: Marks, canActivate: [authGuard] },
    { path: 'login', component: Login },
  ]),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`<router-outlet />\`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/marks');
  }
}`,
      output: `Log in
Your session ended`,
    },
    {
      type: 'tip',
      text: {
        en: 'Keep Angular and its packages updated (`ng update`). Security fixes arrive in new versions.',
        gu: 'Angular અને તેના packages update રાખો (`ng update`). Security ના સુધારા નવા versions માં આવે છે.',
      },
    },
  ],
  questions: [],
};

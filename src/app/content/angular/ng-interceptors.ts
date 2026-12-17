import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-interceptors',
  title: { en: 'Interceptors', gu: 'Interceptors' },
  summary: {
    en: 'Write shared work for every HTTP call in one place, using small functions.',
    gu: 'દરેક HTTP call નું સહિયારું કામ નાના functions થી એક જ જગ્યાએ લખો.',
  },
  difficulty: 'Medium',
  minutes: 25,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **interceptor** is a function that every `HttpClient` request passes through on its way out, and every response passes through on its way back. It can look at them, change them, stop them or repeat them.',
        gu: '**Interceptor** એવું function છે જેમાંથી દરેક `HttpClient` request જતી વખતે અને દરેક response પાછો આવતી વખતે પસાર થાય છે. તે તેમને જોઈ શકે, બદલી શકે, રોકી શકે કે ફરી મોકલી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'An app may have 100 API calls. All of them need the same token header, the same error message and the same loading bar. Without an interceptor you copy that code 100 times and forget it somewhere.',
        gu: 'App માં 100 API calls હોઈ શકે. બધાને એક સરખું token header, એક સરખો error સંદેશ અને એક સરખો loading bar જોઈએ. Interceptor વગર તમે તે code 100 વાર copy કરો અને ક્યાંક ભૂલી જાઓ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At an office gate, a guard stamps every letter going out and checks every parcel coming in. The workers do not do this themselves. The guard is the interceptor.',
        gu: 'Office ના દરવાજે guard બહાર જતા દરેક પત્ર પર સિક્કો મારે છે અને અંદર આવતું દરેક parcel તપાસે છે. કર્મચારીઓને તે જાતે કરવું પડતું નથી. Guard એટલે interceptor.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'code',
      code: `const myInterceptor: HttpInterceptorFn = (req, next) => {
  // 1. before sending: look at or change req
  return next(req).pipe(
    // 2. after the answer: look at the response or error
  );
};

provideHttpClient(withInterceptors([first, second]));`,
    },
    {
      type: 'list',
      items: [
        { en: '`req` is the request. It **cannot be changed**; make a changed copy with `req.clone(...)`.', gu: '`req` એ request છે. તે **બદલી શકાતી નથી**; `req.clone(...)` થી બદલેલી નકલ બનાવો.' },
        { en: '`next(req)` passes it on. If you never call `next`, nothing reaches the server.', gu: '`next(req)` તેને આગળ મોકલે છે. `next` call ન કરો તો server સુધી કંઈ પહોંચતું નથી.' },
        { en: 'Requests go through the list **left to right**. Responses come back **right to left**.', gu: 'Request યાદીમાં **ડાબેથી જમણે** જાય છે. Response **જમણેથી ડાબે** પાછો આવે છે.' },
        { en: 'You may use `inject()` inside an interceptor to get a service.', gu: 'Service મેળવવા interceptor ની અંદર `inject()` વાપરી શકો.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Job', gu: 'કામ' },
        { en: 'Useful tool', gu: 'ઉપયોગી સાધન' },
      ],
      rows: [
        [{ en: 'Add a header or base URL', gu: 'Header કે base URL ઉમેરવું' }, { en: '`req.clone`', gu: '`req.clone`' }],
        [{ en: 'Handle errors in one place', gu: 'Errors એક જગ્યાએ સંભાળવા' }, { en: '`catchError`', gu: '`catchError`' }],
        [{ en: 'Loading bar', gu: 'Loading bar' }, { en: '`finalize`', gu: '`finalize`' }],
        [{ en: 'Try again after a failure', gu: 'નિષ્ફળતા પછી ફરી પ્રયત્ન' }, { en: '`retry`', gu: '`retry`' }],
        [{ en: 'Skip the work for one request', gu: 'કોઈ એક request માટે કામ છોડવું' }, { en: '`HttpContextToken`', gu: '`HttpContextToken`' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Older apps use class interceptors that implement `HttpInterceptor` and are registered with `HTTP_INTERCEPTORS`. They still work with `withInterceptorsFromDi()`, but write new ones as functions.',
        gu: 'જૂની apps `HttpInterceptor` implement કરતા class interceptors વાપરે છે, જે `HTTP_INTERCEPTORS` થી register થાય છે. તે `withInterceptorsFromDi()` થી હજી ચાલે છે, પણ નવા interceptors function રૂપે લખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing the interceptor but not adding it to `withInterceptors`. Then it never runs.', gu: 'Interceptor લખવું પણ `withInterceptors` માં ન ઉમેરવું. પછી તે કદી ચાલતું નથી.' },
        { en: 'Swallowing errors in `catchError`. The caller must still learn that the call failed, so use `throwError`.', gu: '`catchError` માં error દબાવી દેવી. Call કરનારને નિષ્ફળતાની ખબર પડવી જોઈએ, એટલે `throwError` વાપરો.' },
        { en: 'Retrying `POST` calls blindly. The same order may be saved twice.', gu: '`POST` calls આંખ મીંચીને retry કરવા. એક જ order બે વાર save થઈ શકે.' },
        { en: 'Sending your token to every website. Add it only for your own API.', gu: 'દરેક website ને તમારો token મોકલવો. ફક્ત તમારી પોતાની API માટે ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Add a header', gu: 'ઉદાહરણ 1: Header ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'The first interceptor adds a header. The second one is a fake server that reads it back, so we can see that it arrived.',
        gu: 'પહેલું interceptor header ઉમેરે છે. બીજું નકલી server છે જે તે header વાંચીને પાછું આપે છે, એટલે તે પહોંચ્યું તે દેખાય.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, of } from 'rxjs';

const addHeader: HttpInterceptorFn = (req, next) =>
  next(req.clone({ setHeaders: { 'X-App-Name': 'School' } }));

const fakeServer: HttpInterceptorFn = (req) =>
  of(new HttpResponse({ status: 200, body: 'Hello ' + req.headers.get('X-App-Name') })).pipe(delay(30));

export const providers = [provideHttpClient(withInterceptors([addHeader, fakeServer]))];

@Component({
  selector: 'app-root',
  template: \`<p>{{ answer() }}</p>\`,
})
export class App {
  private http = inject(HttpClient);
  answer = signal('Waiting');

  constructor() {
    this.http.get<string>('/api/hello').subscribe((text) => this.answer.set(text));
  }
}`,
      output: `Hello School`,
    },
    { type: 'h', text: { en: 'Example 2: See the order', gu: 'ઉદાહરણ 2: ક્રમ જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Two interceptors write to a log. Notice that the response comes back in the opposite order.',
        gu: 'બે interceptors log લખે છે. ધ્યાન આપો કે response ઊલટા ક્રમમાં પાછો આવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Service, inject, signal } from '@angular/core';
import { HttpClient, HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, of, tap } from 'rxjs';

@Service()
class Log {
  lines = signal<string[]>([]);

  add(line: string) {
    this.lines.update((list) => [...list, line]);
  }
}

function named(name: string): HttpInterceptorFn {
  return (req, next) => {
    const log = inject(Log);
    log.add(name + ' sends');
    return next(req).pipe(tap(() => log.add(name + ' receives')));
  };
}

const fakeServer: HttpInterceptorFn = () => of(new HttpResponse({ status: 200, body: 'ok' })).pipe(delay(30));

export const providers = [provideHttpClient(withInterceptors([named('A'), named('B'), fakeServer]))];

@Component({
  selector: 'app-root',
  template: \`
    <ul>
      @for (line of log.lines(); track line) {
        <li>{{ line }}</li>
      }
    </ul>
  \`,
})
export class App {
  log = inject(Log);

  constructor() {
    inject(HttpClient).get('/api/ping').subscribe();
  }
}`,
      output: `A sends
B sends
B receives
A receives`,
    },
    { type: 'h', text: { en: 'Example 3: One place for errors', gu: 'ઉદાહરણ 3: Errors માટે એક જગ્યા' } },
    {
      type: 'p',
      text: {
        en: 'The interceptor turns a status number into a message that a person can read, then passes the error on.',
        gu: 'Interceptor status number ને માણસ વાંચી શકે તેવા સંદેશમાં ફેરવે છે, પછી error આગળ મોકલે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpInterceptorFn, provideHttpClient, withInterceptors } from '@angular/common/http';
import { catchError, switchMap, throwError, timer } from 'rxjs';

const friendlyErrors: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      const message = error.status >= 500 ? 'Server problem, try later' : 'Please check your request';
      return throwError(() => new Error(message));
    }),
  );

const fakeServer: HttpInterceptorFn = () =>
  timer(30).pipe(switchMap(() => throwError(() => new HttpErrorResponse({ status: 500 }))));

export const providers = [provideHttpClient(withInterceptors([friendlyErrors, fakeServer]))];

@Component({
  selector: 'app-root',
  template: \`<p>{{ message() }}</p>\`,
})
export class App {
  private http = inject(HttpClient);
  message = signal('Loading');

  constructor() {
    this.http.get('/api/report').subscribe({
      error: (error: Error) => this.message.set(error.message),
    });
  }
}`,
      output: `Server problem, try later`,
    },
    { type: 'h', text: { en: 'Example 4: A global loading indicator', gu: 'ઉદાહરણ 4: આખી app નું loading indicator' } },
    {
      type: 'p',
      text: {
        en: 'We count the requests that are running. `finalize` runs on success, on error and on cancel, so the count never gets stuck.',
        gu: 'આપણે ચાલુ requests ગણીએ છીએ. `finalize` સફળતા, error અને cancel ત્રણેયમાં ચાલે છે, એટલે ગણતરી અટકી રહેતી નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Service, computed, inject, signal } from '@angular/core';
import { HttpClient, HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, finalize, of } from 'rxjs';

@Service()
class Loading {
  private running = signal(0);
  busy = computed(() => this.running() > 0);

  start() {
    this.running.update((n) => n + 1);
  }

  stop() {
    this.running.update((n) => n - 1);
  }
}

const trackLoading: HttpInterceptorFn = (req, next) => {
  const loading = inject(Loading);
  loading.start();
  return next(req).pipe(finalize(() => loading.stop()));
};

const fakeServer: HttpInterceptorFn = () => of(new HttpResponse({ status: 200, body: [] })).pipe(delay(80));

export const providers = [provideHttpClient(withInterceptors([trackLoading, fakeServer]))];

@Component({
  selector: 'app-root',
  template: \`
    <p>{{ loading.busy() ? 'Please wait...' : 'Ready' }}</p>
    <div><button (click)="load()">Load again</button></div>
  \`,
})
export class App {
  private http = inject(HttpClient);
  loading = inject(Loading);

  constructor() {
    this.load();
  }

  load() {
    this.http.get('/api/a').subscribe();
    this.http.get('/api/b').subscribe();
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The screen shows `Please wait...` while the two calls run and then `Ready`. Clicking Load again repeats it.',
        gu: 'બંને calls ચાલે ત્યાં સુધી screen `Please wait...` અને પછી `Ready` બતાવે છે. Load again દબાવવાથી તે ફરી થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A realistic API setup', gu: 'ઉદાહરણ 5: વાસ્તવિક API ગોઠવણ' } },
    {
      type: 'p',
      text: {
        en: 'One interceptor adds the base URL, another retries a failed `GET` once. A request can say "do not retry me" with an `HttpContextToken`. The fake server fails the first time on purpose.',
        gu: 'એક interceptor base URL ઉમેરે છે, બીજું નિષ્ફળ `GET` ને એક વાર ફરી મોકલે છે. કોઈ request `HttpContextToken` થી કહી શકે કે "મને retry ન કરો". નકલી server જાણી જોઈને પહેલી વાર નિષ્ફળ થાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpContext, HttpContextToken, HttpErrorResponse, HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, of, retry, switchMap, throwError, timer } from 'rxjs';

const NO_RETRY = new HttpContextToken<boolean>(() => false);

const baseUrl: HttpInterceptorFn = (req, next) =>
  next(req.url.startsWith('/') ? req.clone({ url: 'https://api.example.com' + req.url }) : req);

const retryOnce: HttpInterceptorFn = (req, next) => {
  if (req.method !== 'GET' || req.context.get(NO_RETRY)) {
    return next(req);
  }
  return next(req).pipe(retry({ count: 1, delay: 20 }));
};

const attempts = new Map<string, number>();

// pretend server: the first try of every URL fails
const fakeServer: HttpInterceptorFn = (req) => {
  let count = 0;
  return of(null).pipe(
    switchMap(() => {
      count = (attempts.get(req.url) ?? 0) + 1;
      attempts.set(req.url, count);
      if (count === 1) {
        return timer(20).pipe(switchMap(() => throwError(() => new HttpErrorResponse({ status: 503 }))));
      }
      return of(new HttpResponse({ status: 200, body: req.url + ' (try ' + count + ')' })).pipe(delay(20));
    }),
  );
};

export const providers = [provideHttpClient(withInterceptors([baseUrl, retryOnce, fakeServer]))];

@Component({
  selector: 'app-root',
  template: \`
    <p>{{ first() }}</p>
    <p>{{ second() }}</p>
  \`,
})
export class App {
  private http = inject(HttpClient);
  first = signal('...');
  second = signal('...');

  constructor() {
    this.http.get<string>('/students').subscribe((text) => this.first.set(text));

    this.http
      .get<string>('/fees', { context: new HttpContext().set(NO_RETRY, true) })
      .subscribe({ error: () => this.second.set('Fees failed, not retried') });
  }
}`,
      output: `https://api.example.com/students (try 2)
Fees failed, not retried`,
    },
    {
      type: 'tip',
      text: {
        en: 'Keep each interceptor small and give it one job. The order in `withInterceptors` is part of how your app behaves.',
        gu: 'દરેક interceptor નાનું રાખો અને તેને એક જ કામ આપો. `withInterceptors` માંનો ક્રમ પણ app ના વર્તનનો ભાગ છે.',
      },
    },
  ],
  questions: [],
};

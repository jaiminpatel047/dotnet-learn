import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-http-client',
  title: { en: 'HttpClient: talking to an API', gu: 'HttpClient: API સાથે વાત કરવી' },
  summary: {
    en: 'Read, add, change and delete data on a server, and show loading and error states.',
    gu: 'Server પરનો data વાંચો, ઉમેરો, બદલો અને કાઢો, અને loading તથા error ની સ્થિતિ બતાવો.',
  },
  difficulty: 'Medium',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`HttpClient` is the Angular service that sends **HTTP requests** to a server and gives you back the answer. The server can be an ASP.NET Core API, and the data usually travels as **JSON**.',
        gu: '`HttpClient` Angular ની એવી service છે જે server ને **HTTP request** મોકલે છે અને જવાબ પાછો આપે છે. Server એ ASP.NET Core API હોઈ શકે, અને data સામાન્ય રીતે **JSON** રૂપે આવ-જા કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'An Angular app runs in the browser. It cannot open your database directly, and it must not. It asks an API, and the API talks to the database. `HttpClient` turns JSON into objects for you, reports errors in one standard way, and lets you add shared behaviour with interceptors.',
        gu: 'Angular app browser માં ચાલે છે. તે તમારો database સીધો ખોલી શકતી નથી, અને ખોલવો પણ ન જોઈએ. તે API ને પૂછે છે, અને API database સાથે વાત કરે છે. `HttpClient` JSON ને object માં ફેરવી આપે છે, error એક સરખી રીતે જણાવે છે, અને interceptors થી સહિયારું કામ ઉમેરવા દે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a restaurant you do not walk into the kitchen. You tell the waiter your order, you wait, and the waiter brings food or says "sorry, it is finished". The waiter is `HttpClient`, the waiting is the **loading** state, and "sorry" is the **error** state.',
        gu: 'Restaurant માં તમે રસોડામાં જતા નથી. Waiter ને order આપો છો, રાહ જુઓ છો, અને waiter જમવાનું લાવે છે અથવા કહે છે "માફ કરજો, ખલાસ થઈ ગયું". Waiter એટલે `HttpClient`, રાહ જોવી એટલે **loading** state, અને "માફ કરજો" એટલે **error** state.',
      },
    },
    { type: 'h', text: { en: 'The four main verbs', gu: 'ચાર મુખ્ય verbs' } },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'Method' },
        { en: 'Meaning', gu: 'અર્થ' },
        { en: 'ASP.NET Core', gu: 'ASP.NET Core' },
      ],
      rows: [
        [{ en: '`get<T>(url)`', gu: '`get<T>(url)`' }, { en: 'Read data', gu: 'Data વાંચવો' }, { en: '`[HttpGet]`', gu: '`[HttpGet]`' }],
        [{ en: '`post<T>(url, body)`', gu: '`post<T>(url, body)`' }, { en: 'Add a new record', gu: 'નવો record ઉમેરવો' }, { en: '`[HttpPost]`', gu: '`[HttpPost]`' }],
        [{ en: '`put<T>(url, body)`', gu: '`put<T>(url, body)`' }, { en: 'Replace a record', gu: 'Record બદલવો' }, { en: '`[HttpPut("{id}")]`', gu: '`[HttpPut("{id}")]`' }],
        [{ en: '`delete<T>(url)`', gu: '`delete<T>(url)`' }, { en: 'Remove a record', gu: 'Record કાઢવો' }, { en: '`[HttpDelete("{id}")]`', gu: '`[HttpDelete("{id}")]`' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Register it with `provideHttpClient()` in the app providers. Recent Angular can inject `HttpClient` even without this, but you need the call to add features such as interceptors.', gu: 'App ના providers માં `provideHttpClient()` થી register કરો. નવા Angular માં તેના વગર પણ `HttpClient` inject થાય છે, પણ interceptors જેવી features ઉમેરવા આ call જોઈએ.' },
        { en: 'Get it with `inject(HttpClient)`, normally inside a service.', gu: '`inject(HttpClient)` થી મેળવો, સામાન્ય રીતે service ની અંદર.' },
        { en: 'Every method returns an **Observable**. Nothing is sent until you `subscribe`.', gu: 'દરેક method **Observable** આપે છે. તમે `subscribe` ન કરો ત્યાં સુધી કંઈ મોકલાતું નથી.' },
        { en: '`subscribe` takes `next` for success and `error` for failure. The failure is an `HttpErrorResponse` with a `status` such as 404 or 500.', gu: '`subscribe` માં સફળતા માટે `next` અને નિષ્ફળતા માટે `error` આપો. નિષ્ફળતા `HttpErrorResponse` હોય છે, જેમાં 404 કે 500 જેવો `status` હોય છે.' },
        { en: 'Save the answer in a **signal** so the screen updates by itself.', gu: 'જવાબ **signal** માં મૂકો એટલે screen આપમેળે update થાય.' },
      ],
    },
    { type: 'h', text: { en: 'The ASP.NET Core side', gu: 'ASP.NET Core બાજુ' } },
    {
      type: 'p',
      text: {
        en: 'A small API that matches the Angular code. ASP.NET Core sends property names in camelCase, so C# `Name` arrives as `name`.',
        gu: 'Angular code સાથે મેળ ખાતી નાની API. ASP.NET Core property ના નામ camelCase માં મોકલે છે, એટલે C# નું `Name` બ્રાઉઝરમાં `name` બને છે.',
      },
    },
    {
      type: 'code',
      code: `[ApiController]
[Route("api/products")]
public class ProductsController : ControllerBase
{
    private static readonly List<Product> Items = new() { new Product(1, "Pen", 10) };

    [HttpGet]
    public ActionResult<List<Product>> GetAll() => Items;

    [HttpPost]
    public ActionResult<Product> Add(Product input)
    {
        var product = input with { Id = Items.Count + 1 };
        Items.Add(product);
        return Created("api/products/" + product.Id, product);
    }
}

public record Product(int Id, string Name, decimal Price);`,
    },
    {
      type: 'tip',
      text: {
        en: 'If Angular runs on port 4200 and the API on another port, the browser blocks the call unless the API allows that origin with **CORS**. During development you can instead use the Angular dev server **proxy** (`proxy.conf.json`) and call `/api/...`.',
        gu: 'Angular port 4200 પર અને API બીજા port પર હોય, તો API **CORS** થી તે origin ને મંજૂરી ન આપે ત્યાં સુધી browser call રોકે છે. Development માં તમે Angular dev server નો **proxy** (`proxy.conf.json`) પણ વાપરી શકો અને `/api/...` call કરો.',
      },
    },
    { type: 'h', text: { en: 'httpResource', gu: 'httpResource' } },
    {
      type: 'p',
      text: {
        en: 'For **reading** data, Angular also offers `httpResource`. It gives you signals for the value, loading and error, and it fetches again when a signal used in the URL changes. It is stable in Angular 22; in versions 19 to 21 it was experimental. For POST, PUT and DELETE keep using `HttpClient`.',
        gu: 'Data **વાંચવા** માટે Angular `httpResource` પણ આપે છે. તે value, loading અને error માટે signals આપે છે, અને URL માં વપરાયેલો signal બદલાય તો ફરી data લાવે છે. Angular 22 માં તે stable છે; version 19 થી 21 માં experimental હતું. POST, PUT અને DELETE માટે `HttpClient` જ વાપરો.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use it whenever data comes from or goes to a server.', gu: 'જ્યારે data server પરથી આવે કે server પર જાય ત્યારે વાપરો.' },
        { en: 'Put the URLs and calls in a **service**. Components should only ask the service.', gu: 'URL અને calls **service** માં રાખો. Component એ ફક્ત service ને પૂછવું.' },
        { en: 'Always handle three states: **loading**, **error** and **data** (also think about "empty").', gu: 'હંમેશા ત્રણ સ્થિતિ સંભાળો: **loading**, **error** અને **data** ("ખાલી" સ્થિતિ પણ વિચારો).' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `subscribe`. The request is never sent.', gu: '`subscribe` ભૂલી જવું. Request ક્યારેય મોકલાતી નથી.' },
        { en: 'Saving the answer in a normal field. Modern Angular is zoneless and may not redraw. Use a signal.', gu: 'જવાબ સાદા field માં મૂકવો. આધુનિક Angular zoneless છે અને screen ફરી ન પણ દોરે. Signal વાપરો.' },
        { en: 'Not resetting `loading` when the call fails, so the spinner never stops.', gu: 'Call નિષ્ફળ જાય ત્યારે `loading` બંધ ન કરવું, એટલે spinner કદી અટકતું નથી.' },
        { en: 'Thinking `get<Product[]>` checks the data. It is only a promise to TypeScript; the server can still send something else.', gu: 'એમ માનવું કે `get<Product[]>` data ચકાસે છે. તે ફક્ત TypeScript માટેનો ભરોસો છે; server કંઈક બીજું પણ મોકલી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A simple GET', gu: 'ઉદાહરણ 1: સાદો GET' } },
    {
      type: 'p',
      text: {
        en: 'We read a list of fruits. The `fakeApi` interceptor plays the role of the server, so no real network is used.',
        gu: 'આપણે ફળોની યાદી વાંચીએ છીએ. `fakeApi` interceptor server ની ભૂમિકા ભજવે છે, એટલે કોઈ ખરું network વપરાતું નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, of } from 'rxjs';

const fakeApi: HttpInterceptorFn = () =>
  of(new HttpResponse({ status: 200, body: ['Mango', 'Banana', 'Apple'] })).pipe(delay(50));

export const providers = [provideHttpClient(withInterceptors([fakeApi]))];

@Component({
  selector: 'app-root',
  template: \`
    <h3>Fruits</h3>
    <ul>
      @for (fruit of fruits(); track fruit) {
        <li>{{ fruit }}</li>
      }
    </ul>
  \`,
})
export class App {
  private http = inject(HttpClient);
  fruits = signal<string[]>([]);

  constructor() {
    this.http.get<string[]>('/api/fruits').subscribe((data) => this.fruits.set(data));
  }
}`,
      output: `Fruits
Mango
Banana
Apple`,
    },
    { type: 'h', text: { en: 'Example 2: Loading and error states', gu: 'ઉદાહરણ 2: Loading અને error states' } },
    {
      type: 'p',
      text: {
        en: 'The fake server answers 404 (not found). We stop the loading message and show a friendly error with a retry button.',
        gu: 'નકલી server 404 (ન મળ્યું) જવાબ આપે છે. આપણે loading સંદેશ બંધ કરીએ છીએ અને retry button સાથે સમજાય તેવી error બતાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpInterceptorFn, provideHttpClient, withInterceptors } from '@angular/common/http';
import { switchMap, throwError, timer } from 'rxjs';

const fakeApi: HttpInterceptorFn = (req) =>
  timer(50).pipe(
    switchMap(() => throwError(() => new HttpErrorResponse({ status: 404, url: req.url }))),
  );

export const providers = [provideHttpClient(withInterceptors([fakeApi]))];

@Component({
  selector: 'app-root',
  template: \`
    <h3>Student</h3>
    @if (loading()) {
      <p>Loading...</p>
    } @else if (error()) {
      <p>{{ error() }}</p>
      <div><button (click)="load()">Retry</button></div>
    } @else {
      <p>{{ name() }}</p>
    }
  \`,
})
export class App {
  private http = inject(HttpClient);
  loading = signal(false);
  error = signal('');
  name = signal('');

  constructor() {
    this.load();
  }

  load() {
    this.loading.set(true);
    this.error.set('');

    this.http.get<{ name: string }>('/api/students/99').subscribe({
      next: (student) => {
        this.name.set(student.name);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.error.set(err.status === 404 ? 'Student not found' : 'Something went wrong');
        this.loading.set(false);
      },
    });
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The screen first shows `Loading...`, then `Student not found` and a Retry button. Clicking Retry runs `load()` again.',
        gu: 'Screen પહેલાં `Loading...` બતાવે છે, પછી `Student not found` અને Retry button. Retry દબાવવાથી `load()` ફરી ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: POST a new item', gu: 'ઉદાહરણ 3: POST થી નવી item' } },
    {
      type: 'p',
      text: {
        en: '`post` sends a body. The server returns the saved record with its new `id`, and we add it to the list.',
        gu: '`post` body મોકલે છે. Server નવા `id` સાથે save થયેલો record પાછો આપે છે, અને આપણે તેને યાદીમાં ઉમેરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, of } from 'rxjs';

interface Task {
  id: number;
  title: string;
}

const fakeApi: HttpInterceptorFn = (req) => {
  const body = req.body as { title: string };
  return of(new HttpResponse({ status: 201, body: { id: 7, title: body.title } })).pipe(delay(50));
};

export const providers = [provideHttpClient(withInterceptors([fakeApi]))];

@Component({
  selector: 'app-root',
  template: \`
    <div><input #box placeholder="New task" /> <button (click)="add(box.value)">Add</button></div>
    @for (task of tasks(); track task.id) {
      <p>{{ task.id }}. {{ task.title }}</p>
    }
  \`,
})
export class App {
  private http = inject(HttpClient);
  tasks = signal<Task[]>([]);

  constructor() {
    this.add('Buy milk');
  }

  add(title: string) {
    this.http
      .post<Task>('/api/tasks', { title })
      .subscribe((saved) => this.tasks.update((list) => [...list, saved]));
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The app adds `7. Buy milk` at start. Typing a title and clicking Add sends another POST. This fake server always gives id 7; a real one gives a new id each time.',
        gu: 'App શરૂ થતાં `7. Buy milk` ઉમેરે છે. Title લખીને Add દબાવવાથી બીજો POST જાય છે. આ નકલી server હંમેશા id 7 આપે છે; ખરું server દરેક વખતે નવો id આપે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: PUT and DELETE', gu: 'ઉદાહરણ 4: PUT અને DELETE' } },
    {
      type: 'p',
      text: {
        en: 'We change one book and delete another. The screen is changed only **after** the server says yes.',
        gu: 'આપણે એક પુસ્તક બદલીએ છીએ અને બીજું કાઢીએ છીએ. Server હા કહે **પછી જ** screen બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, signal } from '@angular/core';
import { HttpClient, HttpInterceptorFn, HttpResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, of } from 'rxjs';

interface Book {
  id: number;
  title: string;
}

const fakeApi: HttpInterceptorFn = (req) => {
  const body = req.method === 'PUT' ? req.body : null;
  return of(new HttpResponse({ status: body ? 200 : 204, body })).pipe(delay(50));
};

export const providers = [provideHttpClient(withInterceptors([fakeApi]))];

@Component({
  selector: 'app-root',
  template: \`
    <ul>
      @for (book of books(); track book.id) {
        <li>{{ book.title }}</li>
      }
    </ul>
    <p>{{ message() }}</p>
  \`,
})
export class App {
  private http = inject(HttpClient);
  books = signal<Book[]>([
    { id: 1, title: 'Maths' },
    { id: 2, title: 'Science' },
  ]);
  message = signal('');

  constructor() {
    this.rename({ id: 1, title: 'Maths Part 2' });
    this.remove(2);
  }

  rename(book: Book) {
    this.http.put<Book>('/api/books/' + book.id, book).subscribe((saved) => {
      this.books.update((list) => list.map((b) => (b.id === saved.id ? saved : b)));
    });
  }

  remove(id: number) {
    this.http.delete<void>('/api/books/' + id).subscribe(() => {
      this.books.update((list) => list.filter((b) => b.id !== id));
      this.message.set('Deleted book ' + id);
    });
  }
}`,
      output: `Maths Part 2
Deleted book 2`,
    },
    { type: 'h', text: { en: 'Example 5: A service for an ASP.NET Core API', gu: 'ઉદાહરણ 5: ASP.NET Core API માટે service' } },
    {
      type: 'p',
      text: {
        en: 'A realistic layout: the service knows the URL, `httpResource` reads the list, `HttpClient` saves, and after saving we `reload()` the list.',
        gu: 'વાસ્તવિક ગોઠવણ: service URL જાણે છે, `httpResource` યાદી વાંચે છે, `HttpClient` save કરે છે, અને save પછી આપણે યાદી `reload()` કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Service, inject, signal } from '@angular/core';
import { HttpClient, HttpInterceptorFn, HttpResponse, httpResource, provideHttpClient, withInterceptors } from '@angular/common/http';
import { delay, of } from 'rxjs';

interface Product {
  id: number;
  name: string;
  price: number;
}

// pretend server, only for this example
const db: Product[] = [{ id: 1, name: 'Pen', price: 10 }];

const fakeApi: HttpInterceptorFn = (req, next) => {
  if (req.method === 'POST') {
    const saved = { ...(req.body as Product), id: db.length + 1 };
    db.push(saved);
    return of(new HttpResponse({ status: 201, body: saved })).pipe(delay(20));
  }
  return of(new HttpResponse({ status: 200, body: [...db] })).pipe(delay(20));
};

export const providers = [provideHttpClient(withInterceptors([fakeApi]))];

@Service()
class ProductApi {
  private http = inject(HttpClient);
  private url = '/api/products';

  list() {
    return httpResource<Product[]>(() => this.url, { defaultValue: [] });
  }

  add(name: string, price: number) {
    return this.http.post<Product>(this.url, { name, price });
  }
}

@Component({
  selector: 'app-root',
  template: \`
    <h3>Products</h3>
    @if (products.error()) {
      <p>Could not load products</p>
    } @else {
      @for (p of products.value(); track p.id) {
        <p>{{ p.name }} - {{ p.price }} rupees</p>
      }
    }
    <div><button [disabled]="saving()" (click)="add()">Add notebook</button></div>
  \`,
})
export class App {
  private api = inject(ProductApi);
  products = this.api.list();
  saving = signal(false);

  add() {
    this.saving.set(true);
    this.api.add('Notebook', 40).subscribe({
      next: () => {
        this.products.reload();
        this.saving.set(false);
      },
      error: () => this.saving.set(false),
    });
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'At first you see `Pen - 10 rupees`. Clicking Add notebook sends a POST and then reads the list again, so `Notebook - 40 rupees` appears. `@Service()` is the short Angular 22 way to write an app-wide service; in older code you will see `@Injectable({ providedIn: \'root\' })`.',
        gu: 'શરૂઆતમાં `Pen - 10 rupees` દેખાય છે. Add notebook દબાવવાથી POST જાય છે અને પછી યાદી ફરી વંચાય છે, એટલે `Notebook - 40 rupees` દેખાય છે. `@Service()` એ આખી app માટેની service લખવાની Angular 22 ની ટૂંકી રીત છે; જૂના code માં `@Injectable({ providedIn: \'root\' })` દેખાશે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Older apps import `HttpClientModule` and receive services through the constructor. New apps use `provideHttpClient()` and `inject()`.',
        gu: 'જૂની apps `HttpClientModule` import કરે છે અને constructor દ્વારા service મેળવે છે. નવી apps `provideHttpClient()` અને `inject()` વાપરે છે.',
      },
    },
  ],
  questions: [],
};

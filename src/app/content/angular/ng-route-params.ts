import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-route-params',
  title: { en: 'Route parameters, resolvers and child routes', gu: 'Route parameters, resolvers અને child routes' },
  summary: {
    en: 'Pass values in the URL, receive them as inputs, load data before a page opens and nest pages.',
    gu: 'URL માં values મોકલો, તેમને input રૂપે મેળવો, page ખૂલે તે પહેલાં data લાવો અને pages ની અંદર pages બનાવો.',
  },
  difficulty: 'Medium',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A URL can carry information. In `/students/7?tab=marks`, the `7` is a **route parameter** and `tab=marks` is a **query parameter**. **Child routes** are pages shown inside another page, and a **resolver** fetches data before a page opens.',
        gu: 'URL માહિતી લઈ જઈ શકે છે. `/students/7?tab=marks` માં `7` એ **route parameter** છે અને `tab=marks` એ **query parameter** છે. **Child routes** એટલે બીજા page ની અંદર દેખાતા pages, અને **resolver** page ખૂલે તે પહેલાં data લાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'You cannot write one route for each of 5,000 students. You write one route, `students/:id`, and read the id. The link can be bookmarked and shared.',
        gu: '5,000 વિદ્યાર્થીઓ માટે દરેકનો route ન લખી શકાય. એક જ route `students/:id` લખો અને id વાંચો. Link bookmark અને share થઈ શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A postal address: the house number says **which** house (route parameter). A note such as "ring twice" only changes **how** it is handled (query parameter). Rooms inside the house are child routes.',
        gu: 'ટપાલનું સરનામું: ઘર નંબર કહે છે **કયું** ઘર (route parameter). "બે વાર bell વગાડો" જેવી નોંધ ફક્ત **કેવી રીતે** તે બદલે છે (query parameter). ઘરની અંદરના ઓરડા child routes છે.',
      },
    },
    { type: 'h', text: { en: 'Which one to use', gu: 'કયું વાપરવું' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'URL', gu: 'URL' },
        { en: 'Use for', gu: 'શા માટે' },
      ],
      rows: [
        [{ en: 'Route parameter', gu: 'Route parameter' }, { en: '`/students/7`', gu: '`/students/7`' }, { en: 'Which record', gu: 'કયો record' }],
        [{ en: 'Query parameter', gu: 'Query parameter' }, { en: '`/students?page=2`', gu: '`/students?page=2`' }, { en: 'Optional: filter, sort, page', gu: 'વૈકલ્પિક: filter, sort, page' }],
        [{ en: 'Static data', gu: 'Static data' }, { en: '`data: { heading }`', gu: '`data: { heading }`' }, { en: 'Fixed facts about a route', gu: 'Route વિશેની નક્કી બાબતો' }],
      ],
    },
    { type: 'h', text: { en: 'How to read them', gu: 'તેમને કેવી રીતે વાંચવા' } },
    {
      type: 'list',
      items: [
        { en: 'Add `withComponentInputBinding()` to `provideRouter`. Then an `input()` with the **same name** receives the route parameter, query parameter, `data` value or resolved value.', gu: '`provideRouter` માં `withComponentInputBinding()` ઉમેરો. પછી **સરખા નામ** વાળા `input()` ને route parameter, query parameter, `data` કે resolve થયેલી value મળે છે.' },
        { en: 'Without it, inject `ActivatedRoute` and read `paramMap` or `queryParamMap`.', gu: 'તેના વગર `ActivatedRoute` inject કરો અને `paramMap` કે `queryParamMap` વાંચો.' },
        { en: 'Values from the URL are always **text**. Convert with a `transform` such as `numberAttribute`.', gu: 'URL ની values હંમેશા **text** હોય છે. `numberAttribute` જેવા `transform` થી ફેરવો.' },
        { en: 'If the URL does not have the value, the input gets `undefined`, even if you gave it a default. Handle that case.', gu: 'URL માં value ન હોય તો input ને `undefined` મળે છે, ભલે તમે default આપ્યું હોય. આ સ્થિતિ સંભાળો.' },
        { en: 'A child route needs its own `<router-outlet />` in the parent component.', gu: 'Child route માટે parent component માં પોતાનું `<router-outlet />` જોઈએ.' },
        { en: 'In Angular 22, child routes inherit the parameters of their parents by default.', gu: 'Angular 22 માં child routes ને default રીતે parent ના parameters મળે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use a resolver', gu: 'Resolver ક્યારે વાપરવો' } },
    {
      type: 'p',
      text: {
        en: 'Use a resolver when the page makes no sense without the data. The user stays on the old page until it arrives. If the call is slow, it is often friendlier to open the page at once and show a loading message.',
        gu: 'Data વગર page નો કોઈ અર્થ ન હોય ત્યારે resolver વાપરો. Data આવે ત્યાં સુધી user જૂના page પર રહે છે. Call ધીમી હોય તો page તરત ખોલીને loading સંદેશ બતાવવો ઘણી વાર વધુ સારું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: "Comparing a text id with a number: `'7' === 7` is false.", gu: "Text id ને number સાથે સરખાવવો: `'7' === 7` false છે." },
        { en: 'Reading the parameter only once in the constructor. When you go from student 1 to student 2, Angular **reuses** the component. Use inputs and `computed`.', gu: 'Parameter ફક્ત constructor માં એક વાર વાંચવો. Student 1 થી 2 પર જાઓ ત્યારે Angular component **ફરી વાપરે** છે. Inputs અને `computed` વાપરો.' },
        { en: 'Reading a required input inside the constructor. It is not set yet.', gu: 'Required input constructor માં વાંચવો. ત્યારે તે હજી set થયો નથી.' },
        { en: 'Trusting the id from the URL. A user can type any number, so the server must check permission.', gu: 'URL ના id પર ભરોસો કરવો. User કોઈ પણ number type કરી શકે, એટલે server એ permission ચકાસવી જ જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A route parameter as an input', gu: 'ઉદાહરણ 1: Route parameter input રૂપે' } },
    {
      type: 'p',
      text: {
        en: 'The part `:id` in the path fills the input named `id`.',
        gu: 'Path નો `:id` ભાગ `id` નામના input ને ભરે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, input } from '@angular/core';
import { Router, RouterOutlet, provideRouter, withComponentInputBinding } from '@angular/router';

@Component({ template: \`<p>Showing student number {{ id() }}</p>\` })
class Student {
  id = input.required<string>();
}

export const providers = [
  provideRouter([{ path: 'students/:id', component: Student }], withComponentInputBinding()),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`<router-outlet />\`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/students/7');
  }
}`,
      output: `Showing student number 7`,
    },
    { type: 'h', text: { en: 'Example 2: Query parameters', gu: 'ઉદાહરણ 2: Query parameters' } },
    {
      type: 'p',
      text: {
        en: 'The page number comes from `?page=`. The transform gives page 1 when it is missing.',
        gu: 'Page number `?page=` માંથી આવે છે. તે ન હોય તો transform page 1 આપે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, input } from '@angular/core';
import { Router, RouterLink, RouterOutlet, provideRouter, withComponentInputBinding } from '@angular/router';

function toPage(value: string | undefined) {
  return Number(value) || 1;
}

@Component({
  imports: [RouterLink],
  template: \`
    <p>Page {{ page() }}</p>
    <p>Search: {{ q() ?? 'nothing' }}</p>
    <div><a routerLink="." [queryParams]="{ page: page() + 1 }" queryParamsHandling="merge">Next page</a></div>
  \`,
})
class BookList {
  page = input(1, { transform: toPage });
  q = input<string>();
}

export const providers = [
  provideRouter([{ path: 'books', component: BookList }], withComponentInputBinding()),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`<router-outlet />\`,
})
export class App {
  constructor() {
    inject(Router).navigate(['/books'], { queryParams: { page: 2, q: 'maths' } });
  }
}`,
      output: `Page 2
Search: maths
Next page`,
    },
    {
      type: 'p',
      text: {
        en: 'Clicking Next page changes only `page` to 3. `merge` keeps the search word.',
        gu: 'Next page click કરવાથી ફક્ત `page` 3 થાય છે. `merge` search શબ્દ જાળવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A resolver', gu: 'ઉદાહરણ 3: Resolver' } },
    {
      type: 'p',
      text: {
        en: 'The resolver finds the product before the page is created. The result arrives in the input named `product`.',
        gu: 'Page બને તે પહેલાં resolver product શોધે છે. પરિણામ `product` નામના input માં આવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject, input } from '@angular/core';
import { ResolveFn, Router, RouterOutlet, provideRouter, withComponentInputBinding } from '@angular/router';

interface Product {
  name: string;
  price: number;
}

const productResolver: ResolveFn<Product> = (route) => {
  const id = Number(route.paramMap.get('id'));
  // a real app would call HttpClient here
  return new Promise((done) => setTimeout(() => done({ name: 'Product ' + id, price: id * 100 }), 50));
};

@Component({
  template: \`
    <h3>{{ product().name }}</h3>
    <p>Price: {{ product().price }} rupees</p>
  \`,
})
class ProductPage {
  product = input.required<Product>();
}

export const providers = [
  provideRouter(
    [{ path: 'products/:id', component: ProductPage, resolve: { product: productResolver } }],
    withComponentInputBinding(),
  ),
];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`<router-outlet />\`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/products/3');
  }
}`,
      output: `Product 3
Price: 300 rupees`,
    },
    { type: 'h', text: { en: 'Example 4: Child routes', gu: 'ઉદાહરણ 4: Child routes' } },
    {
      type: 'p',
      text: {
        en: 'The settings page has its own menu and its own outlet. Only the lower part changes between Profile and Password.',
        gu: 'Settings page નું પોતાનું menu અને પોતાનું outlet છે. Profile અને Password વચ્ચે ફક્ત નીચેનો ભાગ બદલાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet, Routes, provideRouter } from '@angular/router';

@Component({ template: \`<p>Edit your profile here</p>\` })
class Profile {}

@Component({ template: \`<p>Change your password here</p>\` })
class Password {}

@Component({
  imports: [RouterLink, RouterOutlet],
  template: \`
    <h3>Settings</h3>
    <div><a routerLink="profile">Profile</a></div>
    <div><a routerLink="password">Password</a></div>
    <router-outlet />
  \`,
})
class Settings {}

const routes: Routes = [
  {
    path: 'settings',
    component: Settings,
    children: [
      { path: '', redirectTo: 'profile', pathMatch: 'full' },
      { path: 'profile', component: Profile },
      { path: 'password', component: Password },
    ],
  },
];

export const providers = [provideRouter(routes)];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`<router-outlet />\`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/settings');
  }
}`,
      output: `Settings
Profile
Password
Edit your profile here`,
    },
    { type: 'h', text: { en: 'Example 5: A student list and detail page', gu: 'ઉદાહરણ 5: Student યાદી અને detail page' } },
    {
      type: 'p',
      text: {
        en: 'A realistic layout: the list stays visible and the chosen student appears below. `computed` finds the student again whenever the `id` input changes.',
        gu: 'વાસ્તવિક ગોઠવણ: યાદી દેખાતી રહે છે અને પસંદ કરેલો student નીચે દેખાય છે. `id` input બદલાય ત્યારે `computed` student ફરી શોધે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, inject, input, numberAttribute } from '@angular/core';
import { Router, RouterLink, RouterOutlet, Routes, provideRouter, withComponentInputBinding } from '@angular/router';

const students = [
  { id: 1, name: 'Asha', marks: 78 },
  { id: 2, name: 'Ravi', marks: 64 },
];

@Component({
  template: \`
    @if (student(); as s) {
      <p>{{ s.name }} scored {{ s.marks }}</p>
    } @else {
      <p>Student not found</p>
    }
  \`,
})
class StudentDetail {
  id = input.required({ transform: numberAttribute });
  student = computed(() => students.find((s) => s.id === this.id()));
}

@Component({
  imports: [RouterLink, RouterOutlet],
  template: \`
    <h3>{{ heading() }}</h3>
    @for (s of all; track s.id) {
      <div><a [routerLink]="[s.id]">{{ s.name }}</a></div>
    }
    <router-outlet />
  \`,
})
class StudentList {
  heading = input<string>();
  all = students;
}

const routes: Routes = [
  {
    path: 'students',
    component: StudentList,
    data: { heading: 'Class 8 students' },
    children: [{ path: ':id', component: StudentDetail }],
  },
];

export const providers = [provideRouter(routes, withComponentInputBinding())];

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: \`<router-outlet />\`,
})
export class App {
  constructor() {
    inject(Router).navigateByUrl('/students/2');
  }
}`,
      output: `Class 8 students
Asha
Ravi
Ravi scored 64`,
    },
    {
      type: 'p',
      text: {
        en: 'Clicking Asha changes the URL to `/students/1` and the detail updates to her marks.',
        gu: 'Asha click કરવાથી URL `/students/1` થાય છે અને નીચે તેના ગુણ દેખાય છે.',
      },
    },
  ],
  questions: [],
};

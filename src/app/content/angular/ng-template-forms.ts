import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-template-forms',
  title: { en: 'Template-driven forms', gu: 'Template-driven forms' },
  summary: {
    en: 'Build forms with `ngModel` and check what the user typed.',
    gu: '`ngModel` થી forms બનાવો અને user એ શું લખ્યું તે તપાસો.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **template-driven form** is a form where you describe almost everything in the HTML template. You put `ngModel` on an input, and Angular keeps the input and your class value in step.',
        gu: '**Template-driven form** એટલે એવું form જેમાં લગભગ બધું HTML template માં લખાય છે. તમે input પર `ngModel` મૂકો છો, અને Angular input અને class ની value ને સરખી રાખે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Without help you would listen to every key press, copy the value yourself, remember whether the box was visited, and check the rules by hand. `FormsModule` does all of this for you.',
        gu: 'મદદ વગર તમારે દરેક key press સાંભળવી પડે, value જાતે copy કરવી પડે, box પર user ગયો હતો કે નહીં તે યાદ રાખવું પડે અને નિયમો જાતે તપાસવા પડે. `FormsModule` આ બધું તમારા માટે કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a paper admission form. The rules are printed next to each box: "required", "at least 10 digits". The clerk reads the box and the rule together. A template-driven form works the same way: the rule sits right on the input.',
        gu: 'કાગળનું admission form વિચારો. દરેક ખાના પાસે નિયમ છાપેલો હોય છે: "ફરજિયાત", "ઓછામાં ઓછા 10 અંક". Clerk ખાનું અને નિયમ સાથે જ વાંચે છે. Template-driven form પણ એમ જ કામ કરે છે: નિયમ સીધો input પર લખાય છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Add `FormsModule` to the `imports` of your component.', gu: 'તમારા component ના `imports` માં `FormsModule` ઉમેરો.' },
        { en: '`[(ngModel)]="name"` is **two-way binding**: typing changes `name`, and changing `name` changes the box. `name` can be a signal; write it without `()`.', gu: '`[(ngModel)]="name"` એટલે **two-way binding**: લખો તો `name` બદલાય, અને `name` બદલો તો box બદલાય. `name` signal હોઈ શકે; તેને `()` વગર લખો.' },
        { en: 'Inside a `<form>`, every `ngModel` input needs a `name` attribute.', gu: '`<form>` ની અંદર દરેક `ngModel` વાળા input ને `name` attribute જોઈએ.' },
        { en: 'Rules are plain attributes: `required`, `minlength`, `maxlength`, `pattern`, `email`.', gu: 'નિયમો સાદા attributes છે: `required`, `minlength`, `maxlength`, `pattern`, `email`.' },
        { en: '`#box="ngModel"` gives you the state of one input. `#f="ngForm"` gives you the state of the whole form.', gu: '`#box="ngModel"` એક input ની સ્થિતિ આપે છે. `#f="ngForm"` આખા form ની સ્થિતિ આપે છે.' },
      ],
    },
    { type: 'h', text: { en: 'The state of a control', gu: 'Control ની સ્થિતિ' } },
    {
      type: 'table',
      head: [
        { en: 'Property', gu: 'Property' },
        { en: 'Means', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'valid / invalid', gu: 'valid / invalid' }, { en: 'All rules pass, or some rule fails.', gu: 'બધા નિયમ પાસ, અથવા કોઈ નિયમ ફેલ.' }],
        [{ en: 'touched / untouched', gu: 'touched / untouched' }, { en: 'The user has left the box, or not yet.', gu: 'User box છોડીને આગળ ગયો, કે હજુ નહીં.' }],
        [{ en: 'dirty / pristine', gu: 'dirty / pristine' }, { en: 'The user changed the value, or not.', gu: 'User એ value બદલી, કે નહીં.' }],
        [{ en: 'errors', gu: 'errors' }, { en: 'An object that names the failed rules.', gu: 'ફેલ થયેલા નિયમોના નામ વાળો object.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use it for small, simple forms: login, search, contact, settings. For long forms, rows that are added and removed, or heavy rules, prefer reactive forms or signal forms (the next lessons).',
        gu: 'નાના અને સરળ forms માટે વાપરો: login, search, contact, settings. લાંબા forms, ઉમેરાતી-કઢાતી rows કે અઘરા નિયમો માટે reactive forms કે signal forms (આગળના lessons) વધુ સારા.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `FormsModule`. Angular then says it cannot bind to `ngModel`.', gu: '`FormsModule` ભૂલી જવું. પછી Angular કહે છે કે `ngModel` bind થઈ શકતું નથી.' },
        { en: 'Forgetting `name` on an input inside a `<form>`.', gu: '`<form>` ની અંદરના input પર `name` ભૂલી જવું.' },
        { en: 'Showing red errors as soon as the page opens. Show them only when the control is `touched`.', gu: 'Page ખૂલતાં જ લાલ errors બતાવવી. Control `touched` થાય ત્યારે જ બતાવો.' },
        { en: 'Trusting only the browser. The server must check the same rules again.', gu: 'ફક્ત browser પર ભરોસો કરવો. Server એ એ જ નિયમો ફરી તપાસવા જ જોઈએ.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'In older code you will see `[(ngModel)]` with a plain class field inside an `NgModule`. The idea is the same. In new zoneless apps, signals are the safer choice because the screen updates when a signal changes.',
        gu: 'જૂના code માં `NgModule` સાથે સાદા class field પર `[(ngModel)]` દેખાશે. વિચાર એ જ છે. નવી zoneless apps માં signals વધુ સલામત છે, કારણ કે signal બદલાય એટલે screen update થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Greet while typing', gu: 'ઉદાહરણ 1: લખતાં લખતાં સ્વાગત' } },
    {
      type: 'p',
      text: {
        en: 'One input, one signal, and `[(ngModel)]` joining them.',
        gu: 'એક input, એક signal, અને બંનેને જોડતું `[(ngModel)]`.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  template: \`
    <div><input [(ngModel)]="name" /></div>
    <p>Hello, {{ name() }}</p>
    <p>Letters: {{ name().length }}</p>
  \`,
})
export class App {
  name = signal('Asha');
}`,
      output: `Hello, Asha
Letters: 4`,
    },
    {
      type: 'p',
      text: {
        en: 'Type in the box and both lines change with every key.',
        gu: 'Box માં લખો અને દરેક key સાથે બંને lines બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Select, number and checkbox', gu: 'ઉદાહરણ 2: Select, number અને checkbox' } },
    {
      type: 'p',
      text: {
        en: '`ngModel` works with other controls too. We order tea and the bill is worked out with `computed`.',
        gu: '`ngModel` બીજા controls સાથે પણ ચાલે છે. આપણે ચા order કરીએ છીએ અને bill `computed` થી ગણાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  template: \`
    <div>
      <select [(ngModel)]="size">
        <option value="small">Small</option>
        <option value="large">Large</option>
      </select>
    </div>
    <div><input type="number" min="1" [(ngModel)]="cups" /></div>
    <div><label><input type="checkbox" [(ngModel)]="ginger" /> Ginger</label></div>

    <p>Order: {{ cups() }} {{ size() }} tea</p>
    <p>Total: {{ total() }} rupees</p>
  \`,
})
export class App {
  size = signal('small');
  cups = signal(2);
  ginger = signal(false);

  total = computed(() => {
    const price = this.size() === 'small' ? 10 : 20;
    const extra = this.ginger() ? 2 : 0;
    return (price + extra) * this.cups();
  });
}`,
    },
    {
      type: 'p',
      text: {
        en: 'At first the total is 20. Choose Large and it becomes 40. Tick Ginger and it becomes 44.',
        gu: 'શરૂઆતમાં total 20 છે. Large પસંદ કરો તો 40 થાય. Ginger tick કરો તો 44 થાય.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Show validation messages', gu: 'ઉદાહરણ 3: Validation messages બતાવો' } },
    {
      type: 'p',
      text: {
        en: '`#nameBox="ngModel"` lets the template ask what is wrong. The message appears only after the user leaves the box.',
        gu: '`#nameBox="ngModel"` થી template પૂછી શકે છે કે શું ખોટું છે. User box છોડે પછી જ message દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  template: \`
    <p>Enter your name</p>
    <div>
      <input [(ngModel)]="name" #nameBox="ngModel" required minlength="3" />
    </div>

    @if (nameBox.touched && nameBox.errors) {
      @if (nameBox.errors['required']) {
        <p class="error">Name is required</p>
      }
      @if (nameBox.errors['minlength']) {
        <p class="error">Use at least 3 letters</p>
      }
    }
  \`,
  styles: \`
    .error { color: crimson; }
  \`,
})
export class App {
  name = signal('');
}`,
      output: `Enter your name`,
    },
    {
      type: 'p',
      text: {
        en: 'Click into the box and then outside it: "Name is required" appears. Type two letters and the message changes to "Use at least 3 letters".',
        gu: 'Box માં click કરીને બહાર click કરો: "Name is required" દેખાય છે. બે અક્ષર લખો તો message બદલાઈને "Use at least 3 letters" થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Submit and reset a form', gu: 'ઉદાહરણ 4: Form submit અને reset કરો' } },
    {
      type: 'p',
      text: {
        en: '`(ngSubmit)` runs when the form is submitted. We mark all boxes as touched if something is wrong, so every message becomes visible.',
        gu: 'Form submit થાય ત્યારે `(ngSubmit)` ચાલે છે. કંઈ ખોટું હોય તો બધા boxes ને touched કરીએ છીએ, જેથી દરેક message દેખાય.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  template: \`
    <form #f="ngForm" (ngSubmit)="send(f)">
      <div><input name="email" ngModel required email #email="ngModel" placeholder="Email" /></div>
      @if (email.touched && email.invalid) {
        <p>Enter a correct email</p>
      }

      <div><textarea name="message" ngModel required #msg="ngModel" placeholder="Message"></textarea></div>
      @if (msg.touched && msg.invalid) {
        <p>Write a message</p>
      }

      <div><button type="submit">Send</button></div>
    </form>

    <p>{{ status() }}</p>
  \`,
})
export class App {
  status = signal('Nothing sent yet');

  send(f: NgForm) {
    if (f.invalid) {
      f.form.markAllAsTouched();
      this.status.set('Please fix the errors');
      return;
    }

    this.status.set('Sent from ' + f.value.email);
    f.resetForm();
  }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Here `ngModel` is written without `[( )]`. The form itself collects the values in `f.value`, using each `name` as the key.', gu: 'અહીં `ngModel` `[( )]` વગર લખ્યું છે. Form પોતે values `f.value` માં ભેગી કરે છે, અને દરેક `name` તેની key બને છે.' },
        { en: '`resetForm()` clears the values and also forgets `touched`, so the form looks new again.', gu: '`resetForm()` values ખાલી કરે છે અને `touched` પણ ભૂલી જાય છે, એટલે form ફરી નવું દેખાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Registration with your own rule', gu: 'ઉદાહરણ 5: પોતાના નિયમ સાથે registration' } },
    {
      type: 'p',
      text: {
        en: 'A realistic form. `ngModelGroup` collects related boxes together, and a small **directive** adds our own rule: the two passwords must match.',
        gu: 'એક વાસ્તવિક form. `ngModelGroup` સંબંધિત boxes ને ભેગા રાખે છે, અને એક નાનું **directive** આપણો પોતાનો નિયમ ઉમેરે છે: બંને password સરખા હોવા જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Directive, signal } from '@angular/core';
import { AbstractControl, FormsModule, NG_VALIDATORS, NgForm, ValidationErrors, Validator } from '@angular/forms';

@Directive({
  selector: '[appSamePassword]',
  providers: [{ provide: NG_VALIDATORS, useExisting: SamePassword, multi: true }],
})
export class SamePassword implements Validator {
  validate(group: AbstractControl): ValidationErrors | null {
    const first = group.get('first')?.value;
    const second = group.get('second')?.value;
    return first === second ? null : { mismatch: true };
  }
}

@Component({
  selector: 'app-root',
  imports: [FormsModule, SamePassword],
  template: \`
    <h3>Join the library</h3>
    <form #f="ngForm" (ngSubmit)="register(f)">
      <div><input name="fullName" ngModel required placeholder="Full name" /></div>

      <div ngModelGroup="password" appSamePassword #pass="ngModelGroup">
        <div><input type="password" name="first" ngModel required minlength="6" placeholder="Password" /></div>
        <div><input type="password" name="second" ngModel required placeholder="Repeat password" /></div>
        @if (pass.touched && pass.errors?.['mismatch']) {
          <p>Passwords do not match</p>
        }
      </div>

      <div><button type="submit" [disabled]="f.invalid">Register</button></div>
    </form>

    <p>Members: {{ members().length }}</p>
    <ul>
      @for (member of members(); track $index) {
        <li>{{ member }}</li>
      }
    </ul>
  \`,
})
export class App {
  members = signal(['Ravi']);

  register(f: NgForm) {
    this.members.update((list) => [...list, f.value.fullName]);
    f.resetForm();
  }
}`,
    },
    {
      type: 'list',
      items: [
        { en: '`NG_VALIDATORS` tells Angular: "this directive is a validator". `validate` returns `null` when all is well.', gu: '`NG_VALIDATORS` Angular ને કહે છે: "આ directive validator છે". બધું બરાબર હોય તો `validate` `null` return કરે છે.' },
        { en: 'The rule sits on the group, because it needs to see **both** boxes.', gu: 'નિયમ group પર મૂક્યો છે, કારણ કે તેને **બંને** boxes જોવા પડે છે.' },
        { en: 'Never store or print real passwords. This example keeps only the name.', gu: 'સાચા passwords કદી store કે print ન કરો. આ ઉદાહરણ ફક્ત નામ રાખે છે.' },
      ],
    },
  ],
  questions: [],
};

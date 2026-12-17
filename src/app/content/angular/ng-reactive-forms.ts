import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-reactive-forms',
  title: { en: 'Reactive forms', gu: 'Reactive forms' },
  summary: {
    en: 'Describe a form in TypeScript with `FormGroup`, validators and `FormArray`.',
    gu: '`FormGroup`, validators અને `FormArray` થી form ને TypeScript માં બનાવો.',
  },
  difficulty: 'Medium',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'In a **reactive form** you build the form as objects in your TypeScript class first. The template only connects each input to its object.',
        gu: '**Reactive form** માં તમે પહેલાં TypeScript class માં form ને objects તરીકે બનાવો છો. Template ફક્ત દરેક input ને તેના object સાથે જોડે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Big forms become hard to read when all rules live in the HTML. In TypeScript you get type checking, you can reuse rules, add or remove fields while the app runs, and test the form without a screen.',
        gu: 'બધા નિયમ HTML માં હોય તો મોટા forms વાંચવા અઘરા બને છે. TypeScript માં type checking મળે છે, નિયમ ફરી વાપરી શકાય, app ચાલતી હોય ત્યારે fields ઉમેરી-કાઢી શકાય, અને screen વગર form test થઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like an architect drawing a plan before building. The plan (the class) says which rooms exist and what rules they follow. The house (the template) is built to match the plan.',
        gu: 'આ બાંધકામ પહેલાં નકશો દોરવા જેવું છે. નકશો (class) કહે છે કે કયા રૂમ છે અને તેના નિયમ શું છે. ઘર (template) નકશા પ્રમાણે બને છે.',
      },
    },
    { type: 'h', text: { en: 'The building blocks', gu: 'મૂળ ટુકડા' } },
    {
      type: 'table',
      head: [
        { en: 'Class', gu: 'Class' },
        { en: 'Holds', gu: 'શું રાખે છે' },
        { en: 'In the template', gu: 'Template માં' },
      ],
      rows: [
        [{ en: 'FormControl', gu: 'FormControl' }, { en: 'One value.', gu: 'એક value.' }, { en: '`[formControl]` or `formControlName`', gu: '`[formControl]` કે `formControlName`' }],
        [{ en: 'FormGroup', gu: 'FormGroup' }, { en: 'Named controls, like an object.', gu: 'નામ વાળા controls, object જેવું.' }, { en: '`[formGroup]` or `formGroupName`', gu: '`[formGroup]` કે `formGroupName`' }],
        [{ en: 'FormArray', gu: 'FormArray' }, { en: 'A list of controls or groups.', gu: 'Controls કે groups ની યાદી.' }, { en: '`formArrayName`', gu: '`formArrayName`' }],
        [{ en: 'FormBuilder', gu: 'FormBuilder' }, { en: 'A helper that writes the three above in short form.', gu: 'ઉપરના ત્રણેય ટૂંકમાં બનાવતો helper.' }, { en: 'Not used in the template', gu: 'Template માં વપરાતો નથી' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Add `ReactiveFormsModule` to the component `imports`.', gu: 'Component ના `imports` માં `ReactiveFormsModule` ઉમેરો.' },
        { en: 'A **validator** is a function. It gets a control and returns `null` when fine, or an object that describes the error.', gu: '**Validator** એક function છે. તેને control મળે છે. બરાબર હોય તો `null`, નહીં તો error વર્ણવતો object return કરે છે.' },
        { en: 'Ready-made ones are in `Validators`: `required`, `minLength`, `min`, `max`, `email`, `pattern`.', gu: 'તૈયાર validators `Validators` માં છે: `required`, `minLength`, `min`, `max`, `email`, `pattern`.' },
        { en: '`value` skips disabled controls. `getRawValue()` includes them.', gu: '`value` માં disabled controls આવતા નથી. `getRawValue()` માં આવે છે.' },
        { en: '`valueChanges` is an Observable that sends every new value.', gu: '`valueChanges` એક Observable છે જે દરેક નવી value મોકલે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A `FormControl` is not a signal. In a zoneless app the screen refreshes after events from the template, such as typing or clicking. If your code changes the form later on its own (after a timer or a server reply), also set a signal, or read the value through `toSignal`.',
        gu: '`FormControl` signal નથી. Zoneless app માં typing કે click જેવા template events પછી screen refresh થાય છે. જો તમારો code પાછળથી પોતે form બદલે (timer કે server reply પછી), તો કોઈ signal પણ set કરો, અથવા `toSignal` થી value વાંચો.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use it for medium and large forms, dynamic rows, cross-field rules, and in most existing Angular projects. You will meet it very often at work.',
        gu: 'મધ્યમ અને મોટા forms, dynamic rows, એકથી વધુ fields ના નિયમ અને મોટાભાગના હાલના Angular projects માટે વાપરો. કામ પર તે બહુ વાર જોવા મળશે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Importing `FormsModule` but not `ReactiveFormsModule`.', gu: '`FormsModule` import કરવું પણ `ReactiveFormsModule` નહીં.' },
        { en: 'Writing a different name in `formControlName` than in the group.', gu: '`formControlName` માં group કરતાં જુદું નામ લખવું.' },
        { en: 'Putting a rule that compares two fields on one control. Put it on the **group**.', gu: 'બે fields સરખાવતો નિયમ એક control પર મૂકવો. તેને **group** પર મૂકો.' },
        { en: 'Using `reset()` and expecting empty text from a nullable control: it becomes `null`. A non-nullable control goes back to its first value.', gu: 'Nullable control પર `reset()` પછી ખાલી text ની અપેક્ષા રાખવી: તે `null` બને છે. Non-nullable control પહેલી value પર પાછો જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One FormControl', gu: 'ઉદાહરણ 1: એક FormControl' } },
    {
      type: 'p',
      text: {
        en: 'The smallest reactive form is a single control.',
        gu: 'સૌથી નાનું reactive form એટલે એક જ control.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  template: \`
    <div><input [formControl]="city" /></div>
    <p>City: {{ city.value }}</p>
    <div><button (click)="clear()">Clear</button></div>
  \`,
})
export class App {
  city = new FormControl('Surat', { nonNullable: true });

  clear() {
    this.city.setValue('');
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'The screen starts with "City: Surat". Typing changes the line. The **Clear** button empties both.',
        gu: 'Screen પર શરૂઆતમાં "City: Surat" દેખાય છે. લખવાથી line બદલાય છે. **Clear** button બંને ખાલી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: FormGroup with validators', gu: 'ઉદાહરણ 2: Validators સાથે FormGroup' } },
    {
      type: 'p',
      text: {
        en: 'A group keeps several controls together and is valid only when all of them are valid.',
        gu: 'Group ઘણા controls ને સાથે રાખે છે, અને બધા valid હોય ત્યારે જ તે valid થાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="login" (ngSubmit)="submit()">
      <div><input formControlName="email" placeholder="Email" /></div>
      @if (login.controls.email.touched && login.controls.email.invalid) {
        <p>Enter a correct email</p>
      }

      <div><input type="password" formControlName="password" placeholder="Password" /></div>
      @if (login.controls.password.touched && login.controls.password.invalid) {
        <p>At least 8 characters</p>
      }

      <div><button type="submit">Log in</button></div>
    </form>
    <p>{{ message() }}</p>
  \`,
})
export class App {
  message = signal('');

  login = new FormGroup({
    email: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.email] }),
    password: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.minLength(8)] }),
  });

  submit() {
    if (this.login.invalid) {
      this.login.markAllAsTouched();
      this.message.set('Please check the form');
      return;
    }

    this.message.set('Welcome ' + this.login.getRawValue().email);
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Press **Log in** with empty boxes: both messages appear, together with "Please check the form".',
        gu: 'ખાલી boxes સાથે **Log in** દબાવો: બંને messages અને "Please check the form" દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: FormBuilder and live values', gu: 'ઉદાહરણ 3: FormBuilder અને live values' } },
    {
      type: 'p',
      text: {
        en: '`NonNullableFormBuilder` is shorter to write. `toSignal` turns `valueChanges` into a signal, so a total can be `computed`.',
        gu: '`NonNullableFormBuilder` થી ઓછું લખવું પડે છે. `toSignal` `valueChanges` ને signal બનાવે છે, એટલે total `computed` થી ગણી શકાય.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  template: \`
    <h3>Movie tickets</h3>
    <form [formGroup]="booking">
      <div><input type="number" formControlName="adults" /></div>
      <div><input type="number" formControlName="children" /></div>
    </form>
    <p>Total: {{ total() }} rupees</p>
  \`,
})
export class App {
  private fb = inject(NonNullableFormBuilder);

  booking = this.fb.group({
    adults: [2, [Validators.required, Validators.min(1)]],
    children: [1, [Validators.min(0)]],
  });

  private value = toSignal(this.booking.valueChanges, {
    initialValue: this.booking.getRawValue(),
  });

  total = computed(() => (this.value().adults ?? 0) * 200 + (this.value().children ?? 0) * 100);
}`,
      output: `Movie tickets
Total: 500 rupees`,
    },
    {
      type: 'p',
      text: {
        en: 'Change a number and the total follows at once.',
        gu: 'સંખ્યા બદલો અને total તરત બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Your own validators', gu: 'ઉદાહરણ 4: પોતાના validators' } },
    {
      type: 'p',
      text: {
        en: 'One validator checks a single field. Another one checks two fields together, so it is placed on the group.',
        gu: 'એક validator એક field તપાસે છે. બીજો બે fields સાથે તપાસે છે, એટલે તે group પર મૂક્યો છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, inject } from '@angular/core';
import {
  AbstractControl,
  NonNullableFormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  ValidatorFn,
  Validators,
} from '@angular/forms';

function forbidden(word: string): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = String(control.value).toLowerCase();
    return value.includes(word) ? { forbidden: { word } } : null;
  };
}

function samePassword(group: AbstractControl): ValidationErrors | null {
  return group.get('password')?.value === group.get('confirm')?.value ? null : { mismatch: true };
}

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="signup">
      <div><input formControlName="username" placeholder="User name" /></div>
      @if (signup.controls.username.errors?.['forbidden']) {
        <p>The word "admin" is not allowed</p>
      }

      <div><input type="password" formControlName="password" placeholder="Password" /></div>
      <div><input type="password" formControlName="confirm" placeholder="Repeat password" /></div>
      @if (signup.errors?.['mismatch']) {
        <p>Passwords do not match</p>
      }
    </form>
    <p>Ready: {{ signup.valid ? 'yes' : 'no' }}</p>
  \`,
})
export class App {
  private fb = inject(NonNullableFormBuilder);

  signup = this.fb.group(
    {
      username: ['superadmin', [Validators.required, forbidden('admin')]],
      password: ['', Validators.required],
      confirm: ['', Validators.required],
    },
    { validators: samePassword },
  );
}`,
      output: `The word "admin" is not allowed
Ready: no`,
    },
    {
      type: 'p',
      text: {
        en: '`forbidden` is a function that **returns** a validator, so you can reuse it with any word. Change the name and type two equal passwords to see "Ready: yes".',
        gu: '`forbidden` એવું function છે જે validator **return** કરે છે, એટલે કોઈ પણ શબ્દ સાથે ફરી વાપરી શકાય. નામ બદલો અને બે સરખા password લખો તો "Ready: yes" દેખાશે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Shop bill with FormArray', gu: 'ઉદાહરણ 5: FormArray થી દુકાનનું bill' } },
    {
      type: 'p',
      text: {
        en: 'A realistic form: the shopkeeper adds and removes item rows, and the total is always up to date.',
        gu: 'એક વાસ્તવિક form: દુકાનદાર item ની rows ઉમેરે-કાઢે છે, અને total હંમેશા સાચું રહે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [ReactiveFormsModule],
  template: \`
    <h3>Shop bill</h3>
    <form [formGroup]="bill">
      <div><input formControlName="customer" placeholder="Customer name" /></div>

      <div formArrayName="items">
        @for (row of items.controls; track row; let i = $index) {
          <div [formGroupName]="i">
            <input formControlName="name" placeholder="Item" />
            <input type="number" formControlName="qty" />
            <input type="number" formControlName="price" />
            <button type="button" (click)="remove(i)">Remove</button>
          </div>
        }
      </div>

      <div><button type="button" (click)="add('', 1, 0)">Add item</button></div>
    </form>

    <p>Rows: {{ value().items?.length }}</p>
    <p>Total: {{ total() }} rupees</p>
  \`,
})
export class App {
  private fb = inject(NonNullableFormBuilder);

  bill = this.fb.group({
    customer: ['Meera', Validators.required],
    items: this.fb.array([this.row('Rice', 2, 60), this.row('Sugar', 1, 45)]),
  });

  items = this.bill.controls.items;

  value = toSignal(this.bill.valueChanges, { initialValue: this.bill.getRawValue() });

  total = computed(() =>
    (this.value().items ?? []).reduce((sum, item) => sum + (item.qty ?? 0) * (item.price ?? 0), 0),
  );

  row(name: string, qty: number, price: number) {
    return this.fb.group({
      name: [name, Validators.required],
      qty: [qty, Validators.min(1)],
      price: [price, Validators.min(0)],
    });
  }

  add(name: string, qty: number, price: number) {
    this.items.push(this.row(name, qty, price));
  }

  remove(index: number) {
    this.items.removeAt(index);
  }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The screen starts with 2 rows and "Total: 165 rupees".', gu: 'Screen પર શરૂઆતમાં 2 rows અને "Total: 165 rupees" દેખાય છે.' },
        { en: '`track row` follows the control object itself, so removing the first row does not mix up the other rows.', gu: '`track row` control object ને જ ઓળખે છે, એટલે પહેલી row કાઢતાં બીજી rows ગૂંચવાતી નથી.' },
        { en: 'Buttons that are not meant to submit need `type="button"`.', gu: 'Submit ન કરવાના buttons ને `type="button"` જોઈએ.' },
      ],
    },
  ],
  questions: [],
};

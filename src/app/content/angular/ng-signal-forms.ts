import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-signal-forms',
  title: { en: 'Signal forms', gu: 'Signal forms' },
  summary: {
    en: 'The newest way to build forms: your data is a signal, and the form follows it.',
    gu: 'Forms બનાવવાની સૌથી નવી રીત: તમારો data એક signal છે, અને form તેને અનુસરે છે.',
  },
  difficulty: 'Medium',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Signal forms** build a form around a signal that holds your data. You import them from `@angular/forms/signals`. In **Angular 22** the main API is stable (marked public API). In Angular 21 it was still experimental, so older articles may show different names.',
        gu: '**Signal forms** તમારો data રાખતા signal ની આસપાસ form બનાવે છે. તે `@angular/forms/signals` માંથી import થાય છે. **Angular 22** માં મુખ્ય API stable (public API) છે. Angular 21 માં તે experimental હતું, એટલે જૂના લેખોમાં જુદાં નામ દેખાઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Reactive forms keep their own copy of the values and use Observables. Signal forms have **one source of truth**: your signal. Types come from your data, and every state such as `valid` or `touched` is a signal too.',
        gu: 'Reactive forms values ની પોતાની copy રાખે છે અને Observables વાપરે છે. Signal forms માં **સાચો data એક જ જગ્યાએ** છે: તમારા signal માં. Types તમારા data પરથી મળે છે, અને `valid` કે `touched` જેવી દરેક સ્થિતિ પણ signal છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A shared online sheet has one copy that everyone sees. Edit a cell and all viewers see it. Your model signal is that sheet, and the form is a window onto it.',
        gu: 'Online shared sheet ની એક જ copy બધા જુએ છે. એક cell બદલો તો બધાને દેખાય. તમારો model signal તે sheet છે, અને form તેને જોવાની બારી છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'code',
      code: `const model = signal({ name: '' });     // 1. the data
const userForm = form(model, (path) => { // 2. the form and its rules
  required(path.name);
});

// 3. in the template: <input [formField]="userForm.name" />`,
    },
    {
      type: 'list',
      items: [
        { en: '`userForm.name` is the **field**. Calling it, `userForm.name()`, gives its **state**.', gu: '`userForm.name` એ **field** છે. તેને call કરો, `userForm.name()`, તો તેની **state** મળે છે.' },
        { en: 'Import the `FormField` directive in the component to use `[formField]`.', gu: '`[formField]` વાપરવા component માં `FormField` directive import કરો.' },
        { en: 'The rules are written once, in the function you pass to `form()`. This function is called the **schema**.', gu: 'નિયમો એક જ વાર, `form()` ને આપેલા function માં લખાય છે. આ function ને **schema** કહે છે.' },
        { en: 'Start every property with a real value such as `\'\'`, `0` or `false`. Do not use `undefined`.', gu: 'દરેક property ને `\'\'`, `0` કે `false` જેવી સાચી value થી શરૂ કરો. `undefined` ન વાપરો.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'State or rule', gu: 'State કે નિયમ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'value()', gu: 'value()' }, { en: 'Current value. `value.set(...)` changes the model.', gu: 'હાલની value. `value.set(...)` model બદલે છે.' }],
        [{ en: 'valid(), invalid(), errors()', gu: 'valid(), invalid(), errors()' }, { en: 'Result of the rules.', gu: 'નિયમોનું પરિણામ.' }],
        [{ en: 'touched(), dirty()', gu: 'touched(), dirty()' }, { en: 'Did the user visit or change it.', gu: 'User ગયો હતો કે બદલ્યું.' }],
        [{ en: 'required, email, min, max, minLength, maxLength, pattern', gu: 'required, email, min, max, minLength, maxLength, pattern' }, { en: 'Ready-made rules.', gu: 'તૈયાર નિયમો.' }],
        [{ en: 'validate, validateTree, validateAsync, validateHttp', gu: 'validate, validateTree, validateAsync, validateHttp' }, { en: 'Your own rules.', gu: 'તમારા પોતાના નિયમો.' }],
        [{ en: 'disabled, readonly, hidden', gu: 'disabled, readonly, hidden' }, { en: 'Rules about how a field behaves.', gu: 'Field કેવી રીતે વર્તે તેના નિયમો.' }],
        [{ en: 'applyEach, apply, applyWhen', gu: 'applyEach, apply, applyWhen' }, { en: 'Reuse rules for list items, parts, or conditions.', gu: 'List items, ભાગ કે શરત માટે નિયમ ફરી વાપરો.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use it for new forms in Angular 22 or later. Learn reactive forms too, because most existing projects use them. You do not need to rewrite old forms just to be modern.',
        gu: 'Angular 22 કે પછીના નવા forms માટે વાપરો. Reactive forms પણ શીખો, કારણ કે મોટાભાગના હાલના projects તે વાપરે છે. ફક્ત આધુનિક દેખાવા જૂના forms ફરી લખવાની જરૂર નથી.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `userForm.name.valid()`. The field must be called first: `userForm.name().valid()`.', gu: '`userForm.name.valid()` લખવું. પહેલાં field call કરવું પડે: `userForm.name().valid()`.' },
        { en: 'Adding `required` or `[disabled]` on an input that has `[formField]`. Write these as rules in the schema.', gu: '`[formField]` વાળા input પર `required` કે `[disabled]` મૂકવું. તેને schema માં નિયમ તરીકે લખો.' },
        { en: 'Putting `if` statements in the schema to read values. The schema runs only once. Read values inside the rule functions.', gu: 'Values વાંચવા schema માં `if` મૂકવું. Schema એક જ વાર ચાલે છે. Values નિયમના function ની અંદર વાંચો.' },
        { en: 'Mixing the imports: `FormField` and `form` come from `@angular/forms/signals`, not from `@angular/forms`.', gu: 'Imports ભેળવવા: `FormField` અને `form` `@angular/forms/signals` માંથી આવે છે, `@angular/forms` માંથી નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A first signal form', gu: 'ઉદાહરણ 1: પહેલું signal form' } },
    {
      type: 'p',
      text: {
        en: 'The model and the input stay in step, in both directions.',
        gu: 'Model અને input બંને દિશામાં સરખા રહે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { form, FormField } from '@angular/forms/signals';

@Component({
  selector: 'app-root',
  imports: [FormField],
  template: \`
    <div><input [formField]="profileForm.name" /></div>
    <p>Name in model: {{ model().name }}</p>
    <p>Name in field: {{ profileForm.name().value() }}</p>
    <div><button (click)="useNickname()">Use nickname</button></div>
  \`,
})
export class App {
  model = signal({ name: 'Kiran' });
  profileForm = form(this.model);

  useNickname() {
    this.profileForm.name().value.set('Kiku');
  }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Both lines start as "Kiran". The button changes the field, and the model changes with it, because they are the same data.',
        gu: 'બંને lines શરૂઆતમાં "Kiran" છે. Button field બદલે છે અને model પણ બદલાય છે, કારણ કે data એક જ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Ready-made rules and messages', gu: 'ઉદાહરણ 2: તૈયાર નિયમો અને messages' } },
    {
      type: 'p',
      text: {
        en: 'Each rule may carry its own message. The template simply loops over `errors()`.',
        gu: 'દરેક નિયમ સાથે પોતાનો message આપી શકાય. Template ફક્ત `errors()` પર loop ચલાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { email, form, FormField, min, required } from '@angular/forms/signals';

@Component({
  selector: 'app-root',
  imports: [FormField],
  template: \`
    <div><input [formField]="memberForm.email" placeholder="Email" /></div>
    @for (error of memberForm.email().errors(); track error.kind) {
      <p>{{ error.message }}</p>
    }

    <div><input type="number" [formField]="memberForm.age" /></div>
    @for (error of memberForm.age().errors(); track error.kind) {
      <p>{{ error.message }}</p>
    }

    <p>Form valid: {{ memberForm().valid() }}</p>
  \`,
})
export class App {
  model = signal({ email: '', age: 8 });

  memberForm = form(this.model, (path) => {
    required(path.email, { message: 'Email is required' });
    email(path.email, { message: 'Email is not correct' });
    min(path.age, 10, { message: 'Age must be 10 or more' });
  });
}`,
      output: `Email is required
Age must be 10 or more
Form valid: false`,
    },
    {
      type: 'p',
      text: {
        en: 'Here the errors show at once, to keep the example short. In a real form, show them only when `touched()` is true.',
        gu: 'ઉદાહરણ ટૂંકું રાખવા અહીં errors તરત બતાવી છે. સાચા form માં `touched()` true હોય ત્યારે જ બતાવો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Own rules, cross-field and hidden', gu: 'ઉદાહરણ 3: પોતાના નિયમ, બે fields અને hidden' } },
    {
      type: 'p',
      text: {
        en: '`validate` writes our own rule. `valueOf` reads another field. `hidden` hides the school name unless the user is a student.',
        gu: '`validate` થી પોતાનો નિયમ લખાય છે. `valueOf` બીજા field ની value વાંચે છે. User student ન હોય તો `hidden` school નું નામ છુપાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { form, FormField, hidden, required, validate } from '@angular/forms/signals';

@Component({
  selector: 'app-root',
  imports: [FormField],
  template: \`
    <div><input type="password" [formField]="joinForm.password" /></div>
    <div><input type="password" [formField]="joinForm.confirm" /></div>
    @for (error of joinForm.confirm().errors(); track error.kind) {
      <p>{{ error.message }}</p>
    }

    <div><label><input type="checkbox" [formField]="joinForm.student" /> I am a student</label></div>
    @if (!joinForm.school().hidden()) {
      <div><input [formField]="joinForm.school" placeholder="School name" /></div>
    } @else {
      <p>School name is not needed</p>
    }
  \`,
})
export class App {
  model = signal({ password: 'mango123', confirm: 'mango', student: false, school: '' });

  joinForm = form(this.model, (path) => {
    validate(path.confirm, ({ value, valueOf }) =>
      value() === valueOf(path.password)
        ? undefined
        : { kind: 'mismatch', message: 'Passwords do not match' },
    );

    hidden(path.school, ({ valueOf }) => !valueOf(path.student));
    required(path.school, { message: 'Enter the school name' });
  });
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'A rule returns `undefined` when all is well, or an object with a `kind` and a `message`.', gu: 'બધું બરાબર હોય તો નિયમ `undefined` return કરે છે, નહીં તો `kind` અને `message` વાળો object.' },
        { en: 'A hidden field is not validated. `hidden` does not remove the input by itself; your `@if` does that.', gu: 'Hidden field validate થતું નથી. `hidden` પોતે input કાઢતું નથી; તે કામ તમારું `@if` કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Submit and a server error', gu: 'ઉદાહરણ 4: Submit અને server error' } },
    {
      type: 'p',
      text: {
        en: 'Give `form()` a `submission` action and bind the `<form>` with `[formRoot]`. The action may return an error that is placed on a field, as a real server would do.',
        gu: '`form()` ને `submission` action આપો અને `<form>` ને `[formRoot]` થી જોડો. Action કોઈ field પર મૂકવાની error return કરી શકે, જેમ સાચું server કરે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';

@Component({
  selector: 'app-root',
  imports: [FormField, FormRoot],
  template: \`
    <form [formRoot]="signupForm">
      <div><input [formField]="signupForm.username" placeholder="User name" /></div>
      @if (signupForm.username().touched()) {
        @for (error of signupForm.username().errors(); track error.kind) {
          <p>{{ error.message }}</p>
        }
      }
      <div>
        <button type="submit" [disabled]="signupForm().submitting()">Sign up</button>
      </div>
    </form>
    <p>{{ result() }}</p>
  \`,
})
export class App {
  result = signal('');
  model = signal({ username: '' });

  signupForm = form(
    this.model,
    (path) => {
      required(path.username, { message: 'User name is required' });
    },
    {
      submission: {
        action: async (f) => {
          await new Promise((done) => setTimeout(done, 100)); // fake server

          if (f().value().username === 'ravi') {
            return { kind: 'taken', message: 'This name is taken', fieldTree: f.username };
          }

          this.result.set('Welcome ' + f().value().username);
          return undefined;
        },
      },
    },
  );
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Press **Sign up** with an empty box: the action does not run, and "User name is required" appears.', gu: 'ખાલી box સાથે **Sign up** દબાવો: action ચાલતું નથી, અને "User name is required" દેખાય છે.' },
        { en: 'Type `ravi` to get the server error. Type any other name to be welcomed.', gu: 'Server error જોવા `ravi` લખો. બીજું કોઈ નામ લખો તો સ્વાગત થાય.' },
        { en: '`submitting()` is true while the action runs, so a double click cannot send twice.', gu: 'Action ચાલતું હોય ત્યારે `submitting()` true છે, એટલે double click થી બે વાર મોકલાતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Order form with a list', gu: 'ઉદાહરણ 5: યાદી વાળું order form' } },
    {
      type: 'p',
      text: {
        en: 'For lists you only change the array in the model. `applyEach` gives every item the same rules.',
        gu: 'યાદી માટે તમારે ફક્ત model નો array બદલવાનો છે. `applyEach` દરેક item ને એક સરખા નિયમ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';
import { applyEach, form, FormField, min, required, schema } from '@angular/forms/signals';

interface Item {
  name: string;
  qty: number;
  price: number;
}

const itemSchema = schema<Item>((item) => {
  required(item.name, { message: 'Item name is required' });
  min(item.qty, 1, { message: 'Quantity must be 1 or more' });
});

@Component({
  selector: 'app-root',
  imports: [FormField],
  template: \`
    <h3>Tiffin order</h3>
    @for (item of orderForm.items; track item; let i = $index) {
      <div>
        <input [formField]="item.name" />
        <input type="number" [formField]="item.qty" />
        <input type="number" [formField]="item.price" />
        <button (click)="remove(i)">Remove</button>
      </div>
      @for (error of item().errorSummary(); track error) {
        <p>{{ error.message }}</p>
      }
    }
    <div><button (click)="add()">Add item</button></div>
    <p>Total: {{ total() }} rupees</p>
    <p>Can order: {{ orderForm().valid() ? 'yes' : 'no' }}</p>
  \`,
})
export class App {
  model = signal<{ items: Item[] }>({
    items: [
      { name: 'Thepla', qty: 4, price: 10 },
      { name: 'Chaas', qty: 2, price: 15 },
    ],
  });

  orderForm = form(this.model, (path) => {
    applyEach(path.items, itemSchema);
  });

  total = computed(() => this.model().items.reduce((sum, i) => sum + i.qty * i.price, 0));

  add() {
    this.model.update((order) => ({ items: [...order.items, { name: '', qty: 1, price: 0 }] }));
  }

  remove(index: number) {
    this.model.update((order) => ({ items: order.items.filter((_, i) => i !== index) }));
  }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'The screen starts with "Total: 70 rupees" and "Can order: yes".', gu: 'Screen પર શરૂઆતમાં "Total: 70 rupees" અને "Can order: yes" દેખાય છે.' },
        { en: '**Add item** creates an empty row, shows "Item name is required" and changes to "Can order: no".', gu: '**Add item** ખાલી row બનાવે છે, "Item name is required" બતાવે છે અને "Can order: no" થાય છે.' },
        { en: '`total` is a plain `computed` over the model. No subscribe is needed.', gu: '`total` model પરનું સાદું `computed` છે. કોઈ subscribe ની જરૂર નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Moving an old app step by step? Look at `@angular/forms/signals/compat`, which lets signal forms and reactive form controls work together.',
        gu: 'જૂની app ધીમે ધીમે બદલવી છે? `@angular/forms/signals/compat` જુઓ, તે signal forms અને reactive form controls ને સાથે ચલાવવા દે છે.',
      },
    },
  ],
  questions: [],
};

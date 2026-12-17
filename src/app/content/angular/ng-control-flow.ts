import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-control-flow',
  title: { en: 'Control flow in templates', gu: 'Templates માં control flow' },
  summary: {
    en: 'Show, hide and repeat parts of the screen with @if, @for, @switch and @let.',
    gu: '@if, @for, @switch અને @let થી screen ના ભાગ બતાવો, છુપાવો અને દોહરાવો.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Control flow** lets a template make decisions and repeat things. These blocks start with `@` and are built into Angular, so you do not need to import anything.',
        gu: '**Control flow** થી template નિર્ણય લઈ શકે અને વસ્તુઓ દોહરાવી શકે. આ blocks `@` થી શરૂ થાય છે અને Angular માં જ બનેલા છે, એટલે કંઈ import કરવું પડતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Real screens change with the data: a "Login" button or a "Logout" button, ten rows or zero rows, a loading message or the result. You cannot write fixed HTML for that.',
        gu: 'સાચા screens data પ્રમાણે બદલાય છે: "Login" કે "Logout" button, દસ rows કે એકેય નહીં, loading સંદેશ કે પરિણામ. આ માટે સ્થિર HTML લખી ન શકાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '`@if` is "if it rains, take an umbrella". `@for` is calling the roll: one line for each student. `@switch` is a lift panel: one button, one floor.',
        gu: '`@if` એટલે "વરસાદ હોય તો છત્રી લો". `@for` એટલે હાજરી પૂરવી: દરેક વિદ્યાર્થી માટે એક line. `@switch` એટલે lift નાં buttons: એક button, એક માળ.',
      },
    },
    { type: 'h', text: { en: 'The blocks', gu: 'Blocks' } },
    {
      type: 'table',
      head: [
        { en: 'Block', gu: 'Block' },
        { en: 'Job', gu: 'કામ' },
      ],
      rows: [
        [{ en: '`@if` / `@else if` / `@else`', gu: '`@if` / `@else if` / `@else`' }, { en: 'Show a part only when a condition is true.', gu: 'Condition true હોય તો જ ભાગ બતાવે.' }],
        [{ en: '`@for` / `@empty`', gu: '`@for` / `@empty`' }, { en: 'Repeat for each item. `@empty` shows when there are none.', gu: 'દરેક item માટે દોહરાવે. એકેય ન હોય તો `@empty` દેખાય.' }],
        [{ en: '`@switch` / `@case` / `@default`', gu: '`@switch` / `@case` / `@default`' }, { en: 'Choose one of many parts by one value.', gu: 'એક value પરથી ઘણામાંથી એક ભાગ પસંદ કરે.' }],
        [{ en: '`@let`', gu: '`@let`' }, { en: 'Give a name to a value inside the template.', gu: 'Template માં value ને નામ આપે.' }],
      ],
    },
    { type: 'h', text: { en: 'How track works', gu: 'track કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'In `@for`, `track` is **required**. It tells Angular how to recognise each item, usually by a unique `id`. When the list changes, Angular keeps the rows that are the same and touches only the others. This is faster and keeps what the user typed in the right row.',
        gu: '`@for` માં `track` **ફરજિયાત** છે. તે Angular ને દરેક item ઓળખવાની રીત કહે છે, સામાન્ય રીતે અનોખા `id` થી. યાદી બદલાય ત્યારે Angular સરખી rows રાખે છે અને બાકીની જ બદલે છે. તે ઝડપી છે અને user એ type કરેલું સાચી row માં રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Extra values inside @for', gu: '@for માં વધારાની values' } },
    {
      type: 'table',
      head: [
        { en: 'Name', gu: 'નામ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`$index`', gu: '`$index`' }, { en: 'Position, starting from 0.', gu: 'સ્થાન, 0 થી શરૂ.' }],
        [{ en: '`$count`', gu: '`$count`' }, { en: 'Number of items.', gu: 'Items ની સંખ્યા.' }],
        [{ en: '`$first` / `$last`', gu: '`$first` / `$last`' }, { en: 'True for the first or last item.', gu: 'પહેલી કે છેલ્લી item માટે true.' }],
        [{ en: '`$even` / `$odd`', gu: '`$even` / `$odd`' }, { en: 'True for even or odd positions.', gu: 'બેકી કે એકી સ્થાન માટે true.' }],
      ],
    },
    { type: 'h', text: { en: 'The older style', gu: 'જૂની રીત' } },
    {
      type: 'p',
      text: {
        en: 'Older code uses `*ngIf`, `*ngFor` and `[ngSwitch]`. They are deprecated since Angular 20. Use the `@` blocks in new code. The lesson on directives shows the old form so you can read it.',
        gu: 'જૂનો કોડ `*ngIf`, `*ngFor` અને `[ngSwitch]` વાપરે છે. Angular 20 થી તે deprecated છે. નવા કોડમાં `@` blocks વાપરો. વાંચી શકો તે માટે directives ના પાઠમાં જૂની રીત બતાવી છે.',
      },
    },
    { type: 'h', text: { en: 'When to hide instead of remove', gu: 'કાઢવાને બદલે ક્યારે છુપાવવું' } },
    {
      type: 'p',
      text: {
        en: '`@if` really removes the elements and creates them again later, so what was typed inside is lost. If you must keep it, hide the element with `[hidden]` instead.',
        gu: '`@if` elements ને સાચે કાઢી નાખે છે અને પછી ફરી બનાવે છે, એટલે અંદર type કરેલું જતું રહે છે. તે રાખવું હોય તો `[hidden]` થી છુપાવો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `track`. The template will not compile.', gu: '`track` ભૂલવું. Template compile નહીં થાય.' },
        { en: 'Using `track $index` for a list that is sorted or filtered. Track a unique `id`.', gu: 'Sort કે filter થતી યાદીમાં `track $index` વાપરવું. અનોખો `id` track કરો.' },
        { en: 'Tracking a value that repeats. Two equal keys cause a warning and wrong updates.', gu: 'વારંવાર આવતી value track કરવી. બે સરખી key થી warning અને ખોટા updates થાય.' },
        { en: 'Trying to give a new value to an `@let` name. It cannot be assigned from the template.', gu: '`@let` ના નામને નવી value આપવાનો પ્રયત્ન. Template માંથી તે assign ન થાય.' },
        { en: 'Writing a real `@` as text. Write `&#64;` for an email address in a template.', gu: 'સાચું `@` લખાણ તરીકે લખવું. Template માં email address માટે `&#64;` લખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: @if and @else', gu: 'ઉદાહરણ 1: @if અને @else' } },
    {
      type: 'p',
      text: {
        en: 'The result depends on the marks.',
        gu: 'પરિણામ ગુણ પર આધાર રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <div>Marks: {{ marks() }}</div>

    @if (marks() >= 70) {
      <div>Grade: Distinction</div>
    } @else if (marks() >= 35) {
      <div>Grade: Pass</div>
    } @else {
      <div>Grade: Try again</div>
    }
  \`,
})
export class App {
  protected readonly marks = signal(82);
}`,
      output: `Marks: 82
Grade: Distinction`,
    },
    { type: 'h', text: { en: 'Example 2: @for with track', gu: 'ઉદાહરણ 2: track સાથે @for' } },
    {
      type: 'p',
      text: {
        en: 'Each student has a unique `id`, so we track it. `let` gives short names to `$index` and `$count`.',
        gu: 'દરેક વિદ્યાર્થીનો અનોખો `id` છે, એટલે તે track કરીએ છીએ. `let` `$index` અને `$count` ને ટૂંકાં નામ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <ul>
      @for (s of students(); track s.id; let i = $index, total = $count) {
        <li>{{ i + 1 }} of {{ total }}: {{ s.name }}</li>
      }
    </ul>
  \`,
})
export class App {
  protected readonly students = signal([
    { id: 11, name: 'Asha' },
    { id: 12, name: 'Ravi' },
    { id: 13, name: 'Meera' },
  ]);
}`,
      output: `1 of 3: Asha
2 of 3: Ravi
3 of 3: Meera`,
    },
    { type: 'h', text: { en: 'Example 3: @empty for an empty list', gu: 'ઉદાહરણ 3: ખાલી યાદી માટે @empty' } },
    {
      type: 'p',
      text: {
        en: 'The cart starts empty. To change a signal that holds an array, make a **new** array instead of using `push`.',
        gu: 'Cart શરૂઆતમાં ખાલી છે. Array વાળા signal ને બદલવા `push` ને બદલે **નવો** array બનાવો.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h3>Cart</h3>

    @for (item of cart(); track $index) {
      <div>{{ item }}</div>
    } @empty {
      <div>Your cart is empty.</div>
    }

    <div><button (click)="add()">Add mango</button></div>
    <div><button (click)="clear()">Clear</button></div>
  \`,
})
export class App {
  protected readonly cart = signal<string[]>([]);

  protected add(): void {
    this.cart.update((items) => [...items, 'Mango']);
  }

  protected clear(): void {
    this.cart.set([]);
  }
}`,
      output: `Cart
Your cart is empty.
Add mango
Clear`,
    },
    {
      type: 'p',
      text: {
        en: '**Add mango** replaces the message with `Mango`, and each click adds one more. **Clear** brings the message back. Here `track $index` is fine, because the same name can repeat and items are only added at the end.',
        gu: '**Add mango** સંદેશની જગ્યાએ `Mango` બતાવે છે, અને દરેક click એક વધુ ઉમેરે છે. **Clear** સંદેશ પાછો લાવે છે. અહીં `track $index` ચાલે, કારણ કે એ જ નામ ફરી આવી શકે અને items ફક્ત છેડે ઉમેરાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: @switch', gu: 'ઉદાહરણ 4: @switch' } },
    {
      type: 'p',
      text: {
        en: 'An order can be in one of a few states. `@switch` shows the matching message. No `break` is needed.',
        gu: 'Order થોડી સ્થિતિઓમાંથી એકમાં હોઈ શકે. `@switch` મેળ ખાતો સંદેશ બતાવે છે. `break` ની જરૂર નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

type Status = 'placed' | 'packed' | 'delivered';

@Component({
  selector: 'app-root',
  template: \`
    <div>Status: {{ status() }}</div>

    @switch (status()) {
      @case ('placed') {
        <div>We have your order.</div>
      }
      @case ('packed') {
        <div>Your order is packed.</div>
      }
      @case ('delivered') {
        <div>Enjoy your order.</div>
      }
      @default {
        <div>Unknown status.</div>
      }
    }

    <div><button (click)="next()">Next step</button></div>
  \`,
})
export class App {
  protected readonly status = signal<Status>('packed');

  protected next(): void {
    this.status.set('delivered');
  }
}`,
      output: `Status: packed
Your order is packed.
Next step`,
    },
    {
      type: 'p',
      text: {
        en: 'Clicking **Next step** shows `Status: delivered` and `Enjoy your order.`',
        gu: '**Next step** દબાવતાં `Status: delivered` અને `Enjoy your order.` દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Fee report with @let', gu: 'ઉદાહરણ 5: @let સાથે ફી report' } },
    {
      type: 'p',
      text: {
        en: 'A realistic screen that uses everything. `@let` stores a calculated value once, so we can use it several times without repeating the calculation.',
        gu: 'બધું વાપરતો એક વાસ્તવિક screen. `@let` ગણેલી value એક વાર રાખે છે, એટલે ગણતરી દોહરાવ્યા વગર ઘણી વાર વાપરી શકાય.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h3>Fee report</h3>

    @for (s of students(); track s.id) {
      @let due = s.total - s.paid;

      @if (due > 0) {
        <div>{{ s.name }}: {{ due }} pending</div>
      } @else {
        <div>{{ s.name }}: fully paid</div>
      }
    } @empty {
      <div>No students.</div>
    }

    @let count = pending();
    <div>{{ count }} {{ count === 1 ? 'student has' : 'students have' }} pending fees.</div>
  \`,
})
export class App {
  protected readonly students = signal([
    { id: 1, name: 'Asha', total: 5000, paid: 5000 },
    { id: 2, name: 'Ravi', total: 5000, paid: 3000 },
    { id: 3, name: 'Meera', total: 6000, paid: 1000 },
  ]);

  protected readonly pending = computed(
    () => this.students().filter((s) => s.paid < s.total).length,
  );
}`,
      output: `Fee report
Asha: fully paid
Ravi: 2000 pending
Meera: 5000 pending
2 students have pending fees.`,
    },
    {
      type: 'list',
      items: [
        { en: '`@let due` exists only inside the `@for` block where it is written.', gu: '`@let due` જે `@for` block માં લખ્યું છે ફક્ત તેની અંદર જ રહે છે.' },
        { en: 'Counting is done in a `computed` signal, so the template stays simple.', gu: 'ગણતરી `computed` signal માં છે, એટલે template સાદું રહે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Always think about three cases of a list: loading, empty and filled. `@if` and `@empty` cover them neatly.',
        gu: 'યાદીની ત્રણ સ્થિતિ હંમેશાં વિચારો: loading, ખાલી અને ભરેલી. `@if` અને `@empty` તેને સરસ રીતે સંભાળે છે.',
      },
    },
  ],
  questions: [],
};

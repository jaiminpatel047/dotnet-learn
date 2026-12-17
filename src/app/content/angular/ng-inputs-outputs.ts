import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-inputs-outputs',
  title: { en: 'Inputs and Outputs', gu: 'Inputs અને Outputs' },
  summary: { en: 'Let a parent and a child component talk to each other.', gu: 'Parent અને child component ને એકબીજા સાથે વાત કરાવો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'When one component uses another in its template, the outer one is the **parent** and the inner one is the **child**. An **input** carries data from parent to child. An **output** carries a message (an event) from child to parent. A **model** works in both directions.',
        gu: 'એક component પોતાના template માં બીજાને વાપરે ત્યારે બહારનું **parent** અને અંદરનું **child** કહેવાય. **Input** parent થી child સુધી data લઈ જાય છે. **Output** child થી parent સુધી સંદેશો (event) લઈ જાય છે. **Model** બંને દિશામાં કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'We want to build one product card and use it for a hundred products. The card must receive its name and price from outside, and must be able to say "someone clicked Buy". Inputs and outputs make a component **reusable**.',
        gu: 'આપણે એક product card બનાવીને સો products માટે વાપરવું છે. Card ને નામ અને કિંમત બહારથી મળવાં જોઈએ, અને તે "કોઈએ Buy દબાવ્યું" એમ કહી શકવું જોઈએ. Inputs અને outputs component ને **વારંવાર વાપરવા લાયક** બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A parent gives a child a shopping list (**input**). The child comes back and says "the shop was closed" (**output**). A shared family notebook that both can read and write is a **model**.',
        gu: 'મમ્મી બાળકને ખરીદીની યાદી આપે છે (**input**). બાળક પાછું આવીને કહે છે "દુકાન બંધ હતી" (**output**). ઘરની એક સહિયારી નોટ, જેમાં બંને વાંચી અને લખી શકે, તે **model** છે.',
      },
    },
    { type: 'h', text: { en: 'The three tools', gu: 'ત્રણ સાધનો' } },
    {
      type: 'table',
      head: [
        { en: 'Tool', gu: 'સાધન' },
        { en: 'In the child', gu: 'Child માં' },
        { en: 'In the parent template', gu: 'Parent template માં' },
      ],
      rows: [
        [{ en: 'input()', gu: 'input()' }, { en: '`name = input(\'\')`', gu: '`name = input(\'\')`' }, { en: '`[name]="value"`', gu: '`[name]="value"`' }],
        [{ en: 'output()', gu: 'output()' }, { en: '`liked = output<string>()`', gu: '`liked = output<string>()`' }, { en: '`(liked)="onLiked($event)"`', gu: '`(liked)="onLiked($event)"`' }],
        [{ en: 'model()', gu: 'model()' }, { en: '`qty = model(1)`', gu: '`qty = model(1)`' }, { en: '`[(qty)]="count"`', gu: '`[(qty)]="count"`' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'An `input()` is a **signal**. Read it by calling it: `name()`. The child cannot change it.', gu: '`input()` એક **signal** છે. તેને call કરીને વાંચો: `name()`. Child તેને બદલી શકતું નથી.' },
        { en: '`input.required<string>()` forces the parent to pass the value, otherwise the build fails.', gu: '`input.required<string>()` parent ને value આપવા ફરજ પાડે છે, નહીં તો build fail થાય છે.' },
        { en: 'A `transform` changes the incoming value, for example `numberAttribute` turns the text `"5"` into the number `5`.', gu: '`transform` આવતી value ને બદલે છે, જેમ કે `numberAttribute` લખાણ `"5"` ને સંખ્યા `5` બનાવે છે.' },
        { en: 'An `output()` is not a signal. The child calls `emit(value)` and the parent receives it as `$event`.', gu: '`output()` signal નથી. Child `emit(value)` બોલાવે છે અને parent ને તે `$event` તરીકે મળે છે.' },
        { en: 'A `model()` is a **writable** signal. When the child calls `set` or `update`, the parent is updated too.', gu: '`model()` **લખી શકાય** તેવું signal છે. Child `set` કે `update` કરે ત્યારે parent પણ update થાય છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'In older code you will see `@Input() name` and `@Output() liked = new EventEmitter()`. They do the same job. New code uses `input()` and `output()`.',
        gu: 'જૂના કોડમાં `@Input() name` અને `@Output() liked = new EventEmitter()` દેખાશે. તે એ જ કામ કરે છે. નવા કોડમાં `input()` અને `output()` વપરાય છે.',
      },
    },
    { type: 'h', text: { en: 'When to use', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use inputs and outputs between a parent and its direct child. Use `model()` for form-like controls such as a counter, a star rating or a switch. If two components are far apart in the screen tree, put the shared data in a **service** instead of passing it through many levels.',
        gu: 'Parent અને તેના સીધા child વચ્ચે inputs અને outputs વાપરો. Counter, star rating કે switch જેવા form જેવા controls માટે `model()` વાપરો. બે components એકબીજાથી ઘણા દૂર હોય તો data ને ઘણા levels માંથી પસાર કરવાને બદલે **service** માં રાખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting `()` when reading an input. `{{ name }}` does not show the value, `{{ name() }}` does.', gu: 'Input વાંચતી વખતે `()` ભૂલવું. `{{ name }}` value બતાવતું નથી, `{{ name() }}` બતાવે છે.' },
        { en: 'Forgetting the square brackets. `name="user"` passes the text "user", while `[name]="user"` passes the value of `user`.', gu: 'ચોરસ કૌંસ ભૂલવા. `name="user"` લખાણ "user" મોકલે છે, જ્યારે `[name]="user"` `user` ની value મોકલે છે.' },
        { en: 'Trying to call `set` on an `input()`. It is read-only. Use `model()` or send an output.', gu: '`input()` પર `set` કરવાનો પ્રયાસ. તે ફક્ત વાંચવા માટે છે. `model()` વાપરો અથવા output મોકલો.' },
        { en: 'Naming an output like a browser event, such as `click`. It causes confusion. Pick names like `saved` or `removed`.', gu: 'Output નું નામ `click` જેવા browser event પર રાખવું. તેનાથી ગૂંચવણ થાય છે. `saved` કે `removed` જેવા નામ રાખો.' },
        { en: 'Changing an object received through an input (`item().price = 0`). The parent owns that data. Send an output and let the parent change it.', gu: 'Input માં મળેલું object બદલવું (`item().price = 0`). તે data નો માલિક parent છે. Output મોકલો અને parent ને બદલવા દો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Pass a name to a child', gu: 'ઉદાહરણ 1: Child ને નામ મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'One child component, used twice with different names. The third one passes nothing and gets the default.',
        gu: 'એક child component, જુદા નામ સાથે બે વાર વાપર્યું છે. ત્રીજું કંઈ મોકલતું નથી એટલે default મળે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-greeting',
  template: \`<p>Namaste, {{ name() }}!</p>\`,
})
export class Greeting {
  name = input('guest');
}

@Component({
  selector: 'app-root',
  imports: [Greeting],
  template: \`
    <app-greeting name="Asha" />
    <app-greeting [name]="friend()" />
    <app-greeting />
  \`,
})
export class App {
  friend = signal('Ravi');
}`,
      output: `Namaste, Asha!
Namaste, Ravi!
Namaste, guest!`,
    },
    { type: 'h', text: { en: 'Example 2: Required input and transform', gu: 'ઉદાહરણ 2: Required input અને transform' } },
    {
      type: 'p',
      text: {
        en: '`product` must be given. `quantity="3"` arrives as text, and `numberAttribute` turns it into a number so that the maths is correct. `computed` makes a new value from the inputs.',
        gu: '`product` આપવું ફરજિયાત છે. `quantity="3"` લખાણ તરીકે આવે છે, અને `numberAttribute` તેને સંખ્યા બનાવે છે જેથી ગણતરી સાચી થાય. `computed` inputs માંથી નવી value બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, input, numberAttribute } from '@angular/core';

@Component({
  selector: 'app-line',
  template: \`<p>{{ product() }} x {{ quantity() }} = Rs {{ total() }}</p>\`,
})
export class BillLine {
  product = input.required<string>();
  price = input(0);
  quantity = input(1, { transform: numberAttribute });
  total = computed(() => this.price() * this.quantity());
}

@Component({
  selector: 'app-root',
  imports: [BillLine],
  template: \`
    <app-line product="Pen" [price]="10" quantity="3" />
    <app-line product="Notebook" [price]="45" />
  \`,
})
export class App {}`,
      output: `Pen x 3 = Rs 30
Notebook x 1 = Rs 45`,
    },
    { type: 'h', text: { en: 'Example 3: The child sends an event', gu: 'ઉદાહરણ 3: Child event મોકલે છે' } },
    {
      type: 'p',
      text: {
        en: 'The child does not decide what a vote means. It only reports it. The parent keeps the count.',
        gu: 'Vote નું શું કરવું તે child નક્કી કરતું નથી. તે ફક્ત જાણ કરે છે. ગણતરી parent રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-vote',
  template: \`<button (click)="voted.emit(fruit())">Vote {{ fruit() }}</button>\`,
})
export class VoteButton {
  fruit = input.required<string>();
  voted = output<string>();
}

@Component({
  selector: 'app-root',
  imports: [VoteButton],
  template: \`
    <div><app-vote fruit="Mango" (voted)="count($event)" /></div>
    <div><app-vote fruit="Banana" (voted)="count($event)" /></div>
    <p>Total votes: {{ total() }}</p>
    <p>Last vote: {{ last() }}</p>
  \`,
})
export class App {
  total = signal(0);
  last = signal('none');

  count(fruit: string): void {
    this.total.update((value) => value + 1);
    this.last.set(fruit);
  }
}`,
      output: `Vote Mango
Vote Banana
Total votes: 0
Last vote: none`,
    },
    {
      type: 'p',
      text: {
        en: 'When you click **Vote Mango**, the child calls `emit(\'Mango\')`. The parent receives it as `$event`, so the total becomes 1 and the last vote becomes Mango.',
        gu: '**Vote Mango** દબાવો ત્યારે child `emit(\'Mango\')` બોલાવે છે. Parent ને તે `$event` તરીકે મળે છે, એટલે total 1 થાય છે અને last vote Mango થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Two-way binding with model()', gu: 'ઉદાહરણ 4: model() થી two-way binding' } },
    {
      type: 'p',
      text: {
        en: 'The stepper and the parent always show the same number. Notice that in `[(value)]="plates"` we pass the signal itself, without `()`.',
        gu: 'Stepper અને parent હંમેશાં એક જ સંખ્યા બતાવે છે. ધ્યાન આપો કે `[(value)]="plates"` માં આપણે `()` વગર signal પોતે જ આપીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component, model, signal } from '@angular/core';

@Component({
  selector: 'app-stepper',
  template: \`
    <button (click)="change(-1)">-</button>
    {{ value() }}
    <button (click)="change(1)">+</button>
  \`,
})
export class Stepper {
  value = model(0);

  change(step: number): void {
    this.value.update((current) => Math.max(0, current + step));
  }
}

@Component({
  selector: 'app-root',
  imports: [Stepper],
  template: \`
    <app-stepper [(value)]="plates" />
    <p>Plates ordered: {{ plates() }}</p>
    <button (click)="plates.set(0)">Reset</button>
  \`,
})
export class App {
  plates = signal(2);
}`,
    },
    {
      type: 'p',
      text: {
        en: 'At the start the screen shows 2 plates. Pressing **+** changes both numbers to 3. Pressing **Reset** in the parent also moves the stepper back to 0. Behind the scenes `model` called `value` also creates an output called `valueChange`.',
        gu: 'શરૂઆતમાં screen પર 2 plates દેખાય છે. **+** દબાવતાં બંને સંખ્યા 3 થાય છે. Parent માં **Reset** દબાવતાં stepper પણ 0 પર આવે છે. પડદા પાછળ `value` નામનું `model` `valueChange` નામનું output પણ બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A small cart', gu: 'ઉદાહરણ 5: નાનું cart' } },
    {
      type: 'p',
      text: {
        en: 'A realistic pattern: data goes **down** through inputs, events come **up** through outputs. Only the parent changes the list.',
        gu: 'એક વાસ્તવિક રીત: data inputs થી **નીચે** જાય છે, events outputs થી **ઉપર** આવે છે. યાદી ફક્ત parent બદલે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, computed, input, output, signal } from '@angular/core';

interface CartItem {
  id: number;
  name: string;
  price: number;
}

@Component({
  selector: 'app-cart-row',
  template: \`
    <div>{{ item().name }} - Rs {{ item().price }}</div>
    <div><button (click)="removed.emit(item().id)">Remove</button></div>
  \`,
})
export class CartRow {
  item = input.required<CartItem>();
  removed = output<number>();
}

@Component({
  selector: 'app-root',
  imports: [CartRow],
  template: \`
    <h3>My cart</h3>
    @for (item of items(); track item.id) {
      <app-cart-row [item]="item" (removed)="remove($event)" />
    } @empty {
      <p>Your cart is empty</p>
    }
    <p>Total: Rs {{ total() }}</p>
  \`,
})
export class App {
  items = signal<CartItem[]>([
    { id: 1, name: 'Tea', price: 120 },
    { id: 2, name: 'Sugar', price: 50 },
  ]);

  total = computed(() => this.items().reduce((sum, item) => sum + item.price, 0));

  remove(id: number): void {
    this.items.update((list) => list.filter((item) => item.id !== id));
  }
}`,
      output: `My cart
Tea - Rs 120
Remove
Sugar - Rs 50
Remove
Total: Rs 170`,
    },
    {
      type: 'p',
      text: {
        en: 'Clicking **Remove** under Tea sends the id `1` to the parent. The parent makes a new list without it, and the total changes to Rs 50 on its own.',
        gu: 'Tea નીચેનું **Remove** દબાવતાં id `1` parent ને જાય છે. Parent તે વગરની નવી યાદી બનાવે છે, અને total આપમેળે Rs 50 થાય છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Remember it as: **inputs go down, outputs go up**.',
        gu: 'આમ યાદ રાખો: **inputs નીચે જાય, outputs ઉપર આવે**.',
      },
    },
  ],
  questions: [],
};

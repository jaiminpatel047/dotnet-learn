import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-custom-directives-pipes',
  title: { en: 'Your Own Directives and Pipes', gu: 'તમારા પોતાના Directives અને Pipes' },
  summary: { en: 'Add new behaviour to elements and create your own display formats.', gu: 'Elements ને નવું વર્તન આપો અને દેખાવના પોતાના format બનાવો.' },
  difficulty: 'Hard',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **directive** is a class that adds behaviour or style to an element that already exists. It has no template of its own. A **pipe** is a class with a `transform` method that turns one value into another for display.',
        gu: '**Directive** એક class છે જે પહેલેથી હાજર element ને નવું વર્તન કે style આપે છે. તેનું પોતાનું template હોતું નથી. **Pipe** `transform` method વાળો class છે, જે બતાવવા માટે એક value ને બીજી value માં ફેરવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If ten screens need "highlight on mouse over" or "show file size as KB", copying the code ten times is painful. Write it once, give it a name, and use that name everywhere.',
        gu: 'દસ screens માં "mouse લાવતાં highlight" કે "file size KB માં બતાવો" જોઈએ, તો કોડ દસ વાર copy કરવો ત્રાસ છે. એક વાર લખો, નામ આપો, અને બધે તે નામ વાપરો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A directive is like a **sticker with a power**: stick it on any box and the box gets that power. A pipe is like a **juicer**: fruit goes in, juice comes out, and the same fruit always gives the same juice.',
        gu: 'Directive **શક્તિવાળા sticker** જેવું છે: કોઈ પણ ડબ્બા પર લગાવો એટલે ડબ્બાને તે શક્તિ મળે. Pipe **juicer** જેવું છે: ફળ નાખો, juice નીકળે, અને એક જ ફળમાંથી હંમેશાં સરખો juice.',
      },
    },
    { type: 'h', text: { en: 'Kinds of directives', gu: 'Directives ના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'What it does', gu: 'શું કરે છે' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'Component', gu: 'Component' }, { en: 'A directive with a template.', gu: 'Template વાળું directive.' }, { en: 'app-card', gu: 'app-card' }],
        [{ en: 'Attribute directive', gu: 'Attribute directive' }, { en: 'Changes the look or behaviour of an element.', gu: 'Element નો દેખાવ કે વર્તન બદલે છે.' }, { en: 'appHighlight', gu: 'appHighlight' }],
        [{ en: 'Structural directive', gu: 'Structural directive' }, { en: 'Adds or removes a piece of template.', gu: 'Template નો ટુકડો ઉમેરે કે હટાવે છે.' }, { en: '*appUnless', gu: '*appUnless' }],
      ],
    },
    { type: 'h', text: { en: 'How a directive works', gu: 'Directive કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The `selector` is usually an attribute: `[appHighlight]`. The `app` prefix avoids clashes with real HTML attributes.', gu: '`selector` સામાન્ય રીતે attribute હોય છે: `[appHighlight]`. `app` prefix સાચા HTML attributes સાથે ટક્કર અટકાવે છે.' },
        { en: 'The `host` object binds to the element it sits on: `\'[class.big]\'` for a class, `\'[style.color]\'` for a style, `\'(click)\'` for an event.', gu: '`host` object જે element પર directive છે તેની સાથે bind કરે છે: class માટે `\'[class.big]\'`, style માટે `\'[style.color]\'`, event માટે `\'(click)\'`.' },
        { en: 'It can take inputs with `input()`, and get the element with `inject(ElementRef)`.', gu: 'તે `input()` થી inputs લઈ શકે, અને `inject(ElementRef)` થી element મેળવી શકે.' },
        { en: 'Older code uses `@HostBinding` and `@HostListener`. The `host` object is the recommended way now.', gu: 'જૂના કોડમાં `@HostBinding` અને `@HostListener` વપરાય છે. હવે `host` object વાપરવાની ભલામણ છે.' },
      ],
    },
    { type: 'h', text: { en: 'Pure and impure pipes', gu: 'Pure અને impure pipes' } },
    {
      type: 'p',
      text: {
        en: 'A pipe is **pure** by default. Angular runs it again only when the input value or an argument **changes**. For arrays and objects "changes" means a **new** array or object. Pushing into the same array is not seen. An **impure** pipe (`pure: false`) runs every time the view is checked.',
        gu: 'Pipe default રીતે **pure** હોય છે. Input value કે argument **બદલાય** ત્યારે જ Angular તેને ફરી ચલાવે છે. Array અને object માટે "બદલાવું" એટલે **નવું** array કે object. એ જ array માં push કરો તો ખબર પડતી નથી. **Impure** pipe (`pure: false`) view તપાસાય ત્યારે દરેક વખતે ચાલે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Pure', gu: 'Pure' },
        { en: 'Impure', gu: 'Impure' },
      ],
      rows: [
        [{ en: 'Runs again when', gu: 'ક્યારે ફરી ચાલે' }, { en: 'Input or argument changes', gu: 'Input કે argument બદલાય' }, { en: 'Every check of the view', gu: 'View ની દરેક તપાસે' }],
        [{ en: 'Speed', gu: 'ઝડપ' }, { en: 'Fast', gu: 'ઝડપી' }, { en: 'Can make the screen slow', gu: 'Screen ધીમી કરી શકે' }],
        [{ en: 'Sees `push` on the same array', gu: 'એ જ array પર `push` દેખાય?' }, { en: 'No', gu: 'ના' }, { en: 'Yes, when the view is checked', gu: 'હા, view તપાસાય ત્યારે' }],
      ],
    },
    { type: 'h', text: { en: 'When to use', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Same behaviour on many elements: a directive.', gu: 'ઘણા elements પર સરખું વર્તન: directive.' },
        { en: 'Same display format in many places: a pure pipe.', gu: 'ઘણી જગ્યાએ સરખો દેખાવ: pure pipe.' },
        { en: 'New structure with its own HTML: a component, not a directive.', gu: 'પોતાના HTML વાળી નવી રચના: directive નહીં, component.' },
        { en: 'Filtering or sorting a long list: a `computed()` signal, not an impure pipe.', gu: 'લાંબી યાદી filter કે sort કરવી: impure pipe નહીં, `computed()` signal.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting to add the directive or pipe to `imports`.', gu: 'Directive કે pipe ને `imports` માં ઉમેરવાનું ભૂલવું.' },
        { en: 'Changing the input inside `transform`, for example sorting the original array. Make a copy first: `[...list].sort()`.', gu: '`transform` ની અંદર input જ બદલવો, જેમ કે મૂળ array sort કરવું. પહેલાં copy કરો: `[...list].sort()`.' },
        { en: 'Doing slow work or HTTP calls in an impure pipe. It runs again and again.', gu: 'Impure pipe માં ધીમું કામ કે HTTP call કરવો. તે વારંવાર ચાલે છે.' },
        { en: 'Using `push` on a list and wondering why a pure pipe does not update.', gu: 'List પર `push` કરીને વિચારવું કે pure pipe કેમ update નથી થતું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A first custom pipe', gu: 'ઉદાહરણ 1: પહેલું પોતાનું pipe' } },
    {
      type: 'p',
      text: {
        en: 'The pipe takes minutes and shows hours and minutes. The `name` in `@Pipe` is what you write in the template.',
        gu: 'આ pipe મિનિટ લઈને કલાક અને મિનિટ બતાવે છે. `@Pipe` માંનું `name` એ જ template માં લખવાનું નામ છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'duration' })
export class DurationPipe implements PipeTransform {
  transform(minutes: number): string {
    const hours = Math.floor(minutes / 60);
    const rest = minutes % 60;
    return hours + ' h ' + rest + ' min';
  }
}

@Component({
  selector: 'app-root',
  imports: [DurationPipe],
  template: \`
    <p>Movie: {{ 135 | duration }}</p>
    <p>Class: {{ 45 | duration }}</p>
  \`,
})
export class App {}`,
      output: `Movie: 2 h 15 min
Class: 0 h 45 min`,
    },
    { type: 'h', text: { en: 'Example 2: A highlight directive', gu: 'ઉદાહરણ 2: Highlight directive' } },
    {
      type: 'p',
      text: {
        en: 'The directive colours any element while the mouse is on it. The colour comes in through an input that has the same name as the selector.',
        gu: 'Mouse element પર હોય ત્યાં સુધી directive તેને રંગે છે. રંગ selector જેવા જ નામના input થી આવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Directive, input, signal } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '[style.backgroundColor]': 'active() ? appHighlight() : null',
    '(mouseenter)': 'active.set(true)',
    '(mouseleave)': 'active.set(false)',
  },
})
export class Highlight {
  appHighlight = input('khaki');
  active = signal(false);
}

@Component({
  selector: 'app-root',
  imports: [Highlight],
  template: \`
    <p appHighlight>Point at me (default colour)</p>
    <p appHighlight="lightgreen">Point at me (green)</p>
  \`,
})
export class App {}`,
      output: `Point at me (default colour)
Point at me (green)`,
    },
    {
      type: 'p',
      text: {
        en: 'Move the mouse over a line and its background changes. Move away and the colour goes.',
        gu: 'કોઈ line પર mouse લાવો એટલે તેનું background બદલાય. હટાવો એટલે રંગ જતો રહે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A structural directive', gu: 'ઉદાહરણ 3: Structural directive' } },
    {
      type: 'p',
      text: {
        en: '`*appUnless` is the opposite of "if": it shows the content when the condition is **false**. It receives the template and a container in which to place it. For everyday conditions use `@if`; this shows how such directives are made.',
        gu: '`*appUnless` "if" નું ઊલટું છે: condition **false** હોય ત્યારે content બતાવે છે. તેને template અને તે મૂકવાની જગ્યા (container) મળે છે. રોજિંદી conditions માટે `@if` વાપરો; આ ઉદાહરણ આવા directives કેવી રીતે બને છે તે બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `import {
  Component,
  Directive,
  TemplateRef,
  ViewContainerRef,
  effect,
  inject,
  input,
  signal,
} from '@angular/core';

@Directive({ selector: '[appUnless]' })
export class Unless {
  appUnless = input.required<boolean>();

  private template = inject(TemplateRef);
  private container = inject(ViewContainerRef);

  constructor() {
    effect(() => {
      this.container.clear();
      if (!this.appUnless()) {
        this.container.createEmbeddedView(this.template);
      }
    });
  }
}

@Component({
  selector: 'app-root',
  imports: [Unless],
  template: \`
    <p *appUnless="paid()">Please pay your fees</p>
    <p *appUnless="!paid()">Thank you for paying</p>
    <div><button (click)="paid.set(true)">Pay</button></div>
  \`,
})
export class App {
  paid = signal(false);
}`,
      output: `Please pay your fees
Pay`,
    },
    {
      type: 'p',
      text: {
        en: 'After you click **Pay**, the reminder disappears and the thank-you line appears.',
        gu: '**Pay** દબાવ્યા પછી યાદ અપાવતી line જતી રહે છે અને આભારની line આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Pure against impure', gu: 'ઉદાહરણ 4: Pure સામે impure' } },
    {
      type: 'p',
      text: {
        en: 'Two pipes do the same counting. After a short wait we **push** into the same array and change a signal so that the view is checked again. Only the impure pipe notices the new item.',
        gu: 'બે pipes સરખી ગણતરી કરે છે. થોડી વાર પછી આપણે એ જ array માં **push** કરીએ છીએ અને signal બદલીએ છીએ જેથી view ફરી તપાસાય. નવી item ફક્ત impure pipe ને દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Pipe, PipeTransform, afterNextRender, signal } from '@angular/core';

@Pipe({ name: 'pureCount' })
export class PureCountPipe implements PipeTransform {
  transform(list: string[]): number {
    return list.length;
  }
}

@Pipe({ name: 'impureCount', pure: false })
export class ImpureCountPipe implements PipeTransform {
  transform(list: string[]): number {
    return list.length;
  }
}

@Component({
  selector: 'app-root',
  imports: [PureCountPipe, ImpureCountPipe],
  template: \`
    <p>Status: {{ status() }}</p>
    <p>Pure pipe says: {{ fruits | pureCount }}</p>
    <p>Impure pipe says: {{ fruits | impureCount }}</p>
  \`,
})
export class App {
  fruits = ['Mango'];
  status = signal('waiting');

  constructor() {
    afterNextRender(() => {
      setTimeout(() => {
        this.fruits.push('Banana'); // same array, new item
        this.status.set('Banana added');
      }, 100);
    });
  }
}`,
      output: `Status: Banana added
Pure pipe says: 1
Impure pipe says: 2`,
    },
    {
      type: 'p',
      text: {
        en: 'The good fix is not an impure pipe. Create a new array: `this.fruits = [...this.fruits, \'Banana\']`, or better keep the list in a signal and use `update`.',
        gu: 'સાચો ઉપાય impure pipe નથી. નવું array બનાવો: `this.fruits = [...this.fruits, \'Banana\']`, અથવા વધુ સારું, list ને signal માં રાખીને `update` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A contact list with both', gu: 'ઉદાહરણ 5: બંને સાથે contact list' } },
    {
      type: 'p',
      text: {
        en: 'A realistic screen: a pure pipe hides most digits of a phone number (with an argument for how many to keep), and a directive marks favourite contacts and handles the click.',
        gu: 'એક વાસ્તવિક screen: pure pipe phone નંબરના મોટાભાગના અંક છુપાવે છે (કેટલા રાખવા તે argument થી), અને directive મનપસંદ contacts ને ચિહ્નિત કરે છે અને click સંભાળે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, Directive, Pipe, PipeTransform, input, output, signal } from '@angular/core';

@Pipe({ name: 'mask' })
export class MaskPipe implements PipeTransform {
  transform(value: string, visible = 4): string {
    const hidden = Math.max(0, value.length - visible);
    return '*'.repeat(hidden) + value.slice(hidden);
  }
}

@Directive({
  selector: '[appFavourite]',
  host: {
    '[class.favourite]': 'appFavourite()',
    '[attr.title]': 'appFavourite() ? "Favourite" : null',
    '(click)': 'toggled.emit()',
  },
})
export class Favourite {
  appFavourite = input.required<boolean>();
  toggled = output<void>();
}

interface Contact {
  name: string;
  phone: string;
  favourite: boolean;
}

@Component({
  selector: 'app-root',
  imports: [MaskPipe, Favourite],
  template: \`
    <h3>Contacts</h3>
    <ul>
      @for (contact of contacts(); track contact.name) {
        <li [appFavourite]="contact.favourite" (toggled)="toggle(contact.name)">
          {{ contact.name }}: {{ contact.phone | mask: 3 }}
        </li>
      }
    </ul>
  \`,
  styles: \`
    li { cursor: pointer; }
    li.favourite { color: darkorange; font-weight: bold; }
  \`,
})
export class App {
  contacts = signal<Contact[]>([
    { name: 'Asha', phone: '0000012345', favourite: true },
    { name: 'Ravi', phone: '0000067890', favourite: false },
  ]);

  toggle(name: string): void {
    this.contacts.update((list) =>
      list.map((c) => (c.name === name ? { ...c, favourite: !c.favourite } : c)),
    );
  }
}`,
      output: `Contacts
Asha: *******345
Ravi: *******890`,
    },
    {
      type: 'p',
      text: {
        en: 'Asha appears in orange bold. Click Ravi to make him a favourite too. Remember that masking only changes the screen. The full number is still in the browser, so real secrets must be hidden on the server.',
        gu: 'Asha કેસરી bold માં દેખાય છે. Ravi પર click કરો એટલે તે પણ મનપસંદ બને. યાદ રાખો કે masking ફક્ત screen બદલે છે. આખો નંબર હજી browser માં છે, એટલે સાચી ખાનગી માહિતી server પર જ છુપાવવી પડે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'You can attach a directive to a component automatically with `hostDirectives`, when every use of that component needs the same behaviour.',
        gu: 'કોઈ component ના દરેક ઉપયોગમાં સરખું વર્તન જોઈતું હોય, તો `hostDirectives` થી directive આપમેળે જોડી શકાય.',
      },
    },
  ],
  questions: [],
};

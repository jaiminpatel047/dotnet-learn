import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-components',
  title: { en: 'Components', gu: 'Components' },
  summary: {
    en: 'Break the screen into small reusable pieces and use one inside another.',
    gu: 'Screen ને નાના, ફરી વાપરી શકાય તેવા ભાગોમાં વહેંચો અને એકને બીજામાં વાપરો.',
  },
  difficulty: 'Easy',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **component** is one piece of the screen with its own data, HTML and style. A menu, a product card and a login box can each be a component. A component is a TypeScript class marked with `@Component`.',
        gu: '**Component** એ પોતાના data, HTML અને style વાળો screen નો એક ભાગ છે. Menu, product card અને login box દરેક component બની શકે. Component એ `@Component` લગાવેલો TypeScript class છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'A large screen becomes several small files that are easy to read.', gu: 'મોટો screen સહેલાઈથી વંચાતી નાની files બને છે.' },
        { en: 'Write once, use many times.', gu: 'એક વાર લખો, ઘણી વાર વાપરો.' },
        { en: 'A change or a bug stays in one place.', gu: 'ફેરફાર કે bug એક જ જગ્યાએ રહે છે.' },
        { en: 'Several people can work on different pieces.', gu: 'ઘણા લોકો જુદા ભાગ પર કામ કરી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Components are like building blocks in a toy set. One kind of block is made once, and you place many copies of it. Together they form a house. Each copy can be painted differently.',
        gu: 'Components રમકડાંના building blocks જેવા છે. એક પ્રકારનો block એક વાર બને છે અને તેની ઘણી copies મૂકી શકાય. બધા મળીને ઘર બને. દરેક copy જુદા રંગની હોઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Parts of the decorator', gu: 'Decorator ના ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Property', gu: 'Property' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`selector`', gu: '`selector`' }, { en: 'The tag name used to place the component.', gu: 'Component મૂકવા વપરાતું tag નું નામ.' }],
        [{ en: '`template` / `templateUrl`', gu: '`template` / `templateUrl`' }, { en: 'HTML written inside the file, or in a separate file.', gu: 'File ની અંદર કે અલગ file માં HTML.' }],
        [{ en: '`styles` / `styleUrl`', gu: '`styles` / `styleUrl`' }, { en: 'CSS for this component only.', gu: 'ફક્ત આ component નું CSS.' }],
        [{ en: '`imports`', gu: '`imports`' }, { en: 'Components, directives and pipes that the template uses.', gu: 'Template જે components, directives અને pipes વાપરે તે.' }],
      ],
    },
    { type: 'h', text: { en: 'How using a child works', gu: 'Child કેવી રીતે વપરાય છે' } },
    {
      type: 'list',
      items: [
        { en: 'Create the child class with its own `selector`.', gu: 'પોતાના `selector` સાથે child class બનાવો.' },
        { en: 'Add the child class to `imports` of the parent.', gu: 'Parent ના `imports` માં child class ઉમેરો.' },
        { en: 'Write the child tag in the parent template: `<app-card />`.', gu: 'Parent ના template માં child નું tag લખો: `<app-card />`.' },
        { en: 'Angular creates one separate object for every tag, so each copy has its own data.', gu: 'Angular દરેક tag માટે અલગ object બનાવે છે, એટલે દરેક copy નો data પોતાનો છે.' },
      ],
    },
    { type: 'h', text: { en: 'Passing data in and out', gu: 'Data અંદર આપવો અને બહાર મોકલવો' } },
    {
      type: 'p',
      text: {
        en: '`input()` lets a parent give a value to a child. `output()` lets a child tell the parent that something happened. In older code you will see the decorators `@Input()` and `@Output()` for the same job.',
        gu: '`input()` થી parent child ને value આપે છે. `output()` થી child parent ને કહે છે કે કંઈક થયું. જૂના કોડમાં આ જ કામ માટે `@Input()` અને `@Output()` decorators દેખાશે.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'Every component here is **standalone**: it lists what it needs in `imports`. Older projects grouped components inside an `NgModule` instead.',
        gu: 'અહીં દરેક component **standalone** છે: તેને જે જોઈએ તે `imports` માં લખે છે. જૂના projects components ને `NgModule` માં ભેગા કરતા.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'In Angular 22 a component is `OnPush` by default: it is checked when its inputs change, when an event happens in it, or when a signal it reads changes. So keep changing data in **signals**.',
        gu: 'Angular 22 માં component default રીતે `OnPush` છે: તેનો input બદલાય, તેમાં કોઈ event થાય, કે તે વાંચે છે તે signal બદલાય ત્યારે તે તપાસાય છે. એટલે બદલાતો data **signals** માં રાખો.',
      },
    },
    { type: 'h', text: { en: 'When to make a new component', gu: 'નવો component ક્યારે બનાવવો' } },
    {
      type: 'p',
      text: {
        en: 'Make one when the same HTML appears twice, when a part has its own job, or when a template becomes too long to read at once.',
        gu: 'એક જ HTML બે વાર આવે, કોઈ ભાગનું પોતાનું કામ હોય, કે template એક નજરે વાંચવા માટે લાંબું થાય ત્યારે બનાવો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting to add the child to `imports`. Angular then says the tag is not a known element.', gu: 'Child ને `imports` માં ઉમેરવાનું ભૂલવું. પછી Angular કહે છે કે tag ઓળખાતું નથી.' },
        { en: 'Using a selector without a prefix, like `table` or `header`, which clashes with real HTML tags. Use `app-header`.', gu: '`table` કે `header` જેવો prefix વગરનો selector વાપરવો, જે સાચા HTML tags સાથે ટકરાય. `app-header` વાપરો.' },
        { en: 'Putting the whole application into one component.', gu: 'આખી application એક જ component માં ભરવી.' },
        { en: 'Reading an input without `()`. An input made with `input()` is a signal.', gu: 'Input ને `()` વગર વાંચવો. `input()` થી બનેલો input એક signal છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One child component', gu: 'ઉદાહરણ 1: એક child component' } },
    {
      type: 'p',
      text: {
        en: 'A greeting component is placed inside the root component.',
        gu: 'એક greeting component ને root component માં મૂકીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';

@Component({
  selector: 'app-greeting',
  template: \`<div>Good morning!</div>\`,
})
class Greeting {}

@Component({
  selector: 'app-root',
  imports: [Greeting],
  template: \`<app-greeting />\`,
})
export class App {}`,
      output: 'Good morning!',
    },
    { type: 'h', text: { en: 'Example 2: Reuse the same component', gu: 'ઉદાહરણ 2: એક જ component ફરી વાપરો' } },
    {
      type: 'p',
      text: {
        en: 'The same tag is written three times. Every copy keeps its **own** count.',
        gu: 'એક જ tag ત્રણ વાર લખ્યું છે. દરેક copy પોતાની **અલગ** ગણતરી રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-vote-box',
  template: \`
    <div>Votes: {{ votes() }}</div>
    <div><button (click)="vote()">Vote</button></div>
  \`,
})
class VoteBox {
  protected readonly votes = signal(0);

  protected vote(): void {
    this.votes.update((n) => n + 1);
  }
}

@Component({
  selector: 'app-root',
  imports: [VoteBox],
  template: \`
    <app-vote-box />
    <app-vote-box />
    <app-vote-box />
  \`,
  styles: \`
    app-vote-box {
      display: block;
      margin-bottom: 8px;
    }
  \`,
})
export class App {}`,
      output: `Votes: 0
Vote
Votes: 0
Vote
Votes: 0
Vote`,
    },
    {
      type: 'p',
      text: {
        en: 'Clicking the first button changes only the first box to `Votes: 1`.',
        gu: 'પહેલું button દબાવતાં ફક્ત પહેલા box માં `Votes: 1` થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Give data with input()', gu: 'ઉદાહરણ 3: input() થી data આપો' } },
    {
      type: 'p',
      text: {
        en: 'The parent sends a name and marks to each card. `input.required` means the value must be given. `input(0)` has a default value.',
        gu: 'Parent દરેક card ને નામ અને ગુણ મોકલે છે. `input.required` એટલે value આપવી જ પડે. `input(0)` માં default value છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, input } from '@angular/core';

@Component({
  selector: 'app-student',
  template: \`<div>{{ name() }}: {{ marks() }} marks</div>\`,
})
class Student {
  readonly name = input.required<string>();
  readonly marks = input(0);
}

@Component({
  selector: 'app-root',
  imports: [Student],
  template: \`
    <app-student name="Asha" [marks]="88" />
    <app-student name="Ravi" [marks]="72" />
    <app-student name="Meera" />
  \`,
})
export class App {}`,
      output: `Asha: 88 marks
Ravi: 72 marks
Meera: 0 marks`,
    },
    {
      type: 'p',
      text: {
        en: '`name="Asha"` sends plain text. `[marks]="88"` with square brackets sends the **number** 88.',
        gu: '`name="Asha"` સાદું લખાણ મોકલે છે. ચોરસ કૌંસ વાળું `[marks]="88"` **number** 88 મોકલે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Tell the parent with output()', gu: 'ઉદાહરણ 4: output() થી parent ને જણાવો' } },
    {
      type: 'p',
      text: {
        en: 'The child does not change the total itself. It sends a message with `emit`, and the parent decides what to do. `$event` holds the value sent.',
        gu: 'Child પોતે total બદલતો નથી. તે `emit` થી સંદેશ મોકલે છે અને શું કરવું તે parent નક્કી કરે છે. મોકલેલી value `$event` માં હોય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, input, output, signal } from '@angular/core';

@Component({
  selector: 'app-item',
  template: \`<div><button (click)="chosen.emit(price())">Add {{ label() }}</button></div>\`,
})
class Item {
  readonly label = input.required<string>();
  readonly price = input.required<number>();
  readonly chosen = output<number>();
}

@Component({
  selector: 'app-root',
  imports: [Item],
  template: \`
    <app-item label="Tea" [price]="15" (chosen)="add($event)" />
    <app-item label="Samosa" [price]="20" (chosen)="add($event)" />
    <div>Bill: {{ total() }}</div>
  \`,
})
export class App {
  protected readonly total = signal(0);

  protected add(price: number): void {
    this.total.update((t) => t + price);
  }
}`,
      output: `Add Tea
Add Samosa
Bill: 0`,
    },
    {
      type: 'p',
      text: {
        en: 'Click **Add Tea** and the bill becomes `15`. Then click **Add Samosa** and it becomes `35`.',
        gu: '**Add Tea** દબાવો તો bill `15` થાય. પછી **Add Samosa** દબાવો તો `35` થાય.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A card with its own content slot', gu: 'ઉદાહરણ 5: અંદર content મૂકવાની જગ્યા વાળું card' } },
    {
      type: 'p',
      text: {
        en: 'A realistic reusable card. `<ng-content />` shows whatever the parent writes between the opening and closing tags. This is called **content projection**.',
        gu: 'એક વાસ્તવિક, ફરી વપરાય તેવું card. Parent શરૂઆત અને અંતના tag વચ્ચે જે લખે તે `<ng-content />` બતાવે છે. તેને **content projection** કહે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, input } from '@angular/core';

@Component({
  selector: 'app-card',
  template: \`
    <h3>{{ title() }}</h3>
    <ng-content />
  \`,
  styles: \`
    :host {
      display: block;
      border: 1px solid #ccc;
      border-radius: 8px;
      padding: 8px 16px;
      margin-bottom: 8px;
    }
  \`,
})
class Card {
  readonly title = input.required<string>();
}

@Component({
  selector: 'app-root',
  imports: [Card],
  template: \`
    <app-card title="Timetable">
      <div>Maths at 9</div>
      <div>Science at 10</div>
    </app-card>

    <app-card title="Homework">
      <div>Read chapter 3</div>
    </app-card>
  \`,
})
export class App {}`,
      output: `Timetable
Maths at 9
Science at 10
Homework
Read chapter 3`,
    },
    {
      type: 'p',
      text: {
        en: '`:host` means the component’s own tag. Use it to style the outside of the card.',
        gu: '`:host` એટલે component નું પોતાનું tag. Card ની બહારની style માટે તે વાપરો.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Data goes **down** with inputs, messages go **up** with outputs. Following this keeps the app easy to understand.',
        gu: 'Data inputs થી **નીચે** જાય છે, સંદેશ outputs થી **ઉપર** આવે છે. આ નિયમ પાળવાથી app સમજવી સહેલી રહે છે.',
      },
    },
  ],
  questions: [],
};

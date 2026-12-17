import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-pipes',
  title: { en: 'Built-in Pipes', gu: 'Built-in Pipes (દેખાવ બદલવો)' },
  summary: { en: 'Show dates, money and live data nicely, right in the template.', gu: 'તારીખ, પૈસા અને live data ને template માં જ સરસ રીતે બતાવો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **pipe** changes how a value **looks** on the screen. You write it with the `|` symbol inside the template: `{{ name | uppercase }}`. The value in your class stays exactly the same.',
        gu: '**Pipe** screen પર value **કેવી દેખાય** તે બદલે છે. Template માં `|` નિશાનીથી લખાય છે: `{{ name | uppercase }}`. Class માંની મૂળ value જેમ છે તેમ જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A computer stores a date as `2026-01-26T04:30:00Z` and money as `1234567.5`. People want to read `26/01/2026` and `₹12,34,567.50`. Pipes do this change in one small word, so you do not write formatting code again and again.',
        gu: 'Computer તારીખને `2026-01-26T04:30:00Z` અને પૈસાને `1234567.5` તરીકે રાખે છે. માણસને `26/01/2026` અને `₹12,34,567.50` વાંચવું ગમે છે. Pipes આ ફેરફાર એક નાના શબ્દથી કરે છે, એટલે formatting નો કોડ વારંવાર લખવો પડતો નથી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A pipe is like **spectacles**. The thing you look at does not change, only the way you see it changes.',
        gu: 'Pipe **ચશ્મા** જેવું છે. તમે જે વસ્તુ જુઓ છો તે બદલાતી નથી, ફક્ત તે દેખાવાની રીત બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: '**Import** the pipe in the component: `imports: [DatePipe]`.', gu: 'Component માં pipe **import** કરો: `imports: [DatePipe]`.' },
        { en: 'Extra settings are given after `:`, for example `date:\'dd/MM/yyyy\'`.', gu: 'વધારાની settings `:` પછી અપાય છે, જેમ કે `date:\'dd/MM/yyyy\'`.' },
        { en: 'Pipes can be **chained**: `{{ today | date:\'MMMM\' | uppercase }}`. The result goes from left to right.', gu: 'Pipes ને **જોડી** શકાય: `{{ today | date:\'MMMM\' | uppercase }}`. પરિણામ ડાબેથી જમણે આગળ વધે છે.' },
        { en: 'If the value is `null` or `undefined`, most built-in pipes show nothing.', gu: 'Value `null` કે `undefined` હોય તો મોટાભાગના built-in pipes કંઈ બતાવતા નથી.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Pipe', gu: 'Pipe' },
        { en: 'Import', gu: 'Import' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: 'uppercase, lowercase, titlecase', gu: 'uppercase, lowercase, titlecase' }, { en: 'UpperCasePipe, LowerCasePipe, TitleCasePipe', gu: 'UpperCasePipe, LowerCasePipe, TitleCasePipe' }, { en: 'Changes letter case.', gu: 'અક્ષર નાના-મોટા કરે છે.' }],
        [{ en: 'date', gu: 'date' }, { en: 'DatePipe', gu: 'DatePipe' }, { en: 'Formats date and time.', gu: 'તારીખ અને સમય ગોઠવે છે.' }],
        [{ en: 'currency', gu: 'currency' }, { en: 'CurrencyPipe', gu: 'CurrencyPipe' }, { en: 'Shows money.', gu: 'પૈસા બતાવે છે.' }],
        [{ en: 'number, percent', gu: 'number, percent' }, { en: 'DecimalPipe, PercentPipe', gu: 'DecimalPipe, PercentPipe' }, { en: 'Formats numbers.', gu: 'સંખ્યા ગોઠવે છે.' }],
        [{ en: 'json', gu: 'json' }, { en: 'JsonPipe', gu: 'JsonPipe' }, { en: 'Shows a whole object, useful while debugging.', gu: 'આખું object બતાવે છે, debugging માં ઉપયોગી.' }],
        [{ en: 'async', gu: 'async' }, { en: 'AsyncPipe', gu: 'AsyncPipe' }, { en: 'Reads an Observable or Promise.', gu: 'Observable કે Promise માંથી value વાંચે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'The date pipe and time zones', gu: 'date pipe અને time zone' } },
    {
      type: 'p',
      text: {
        en: 'The format is `value | date : format : timezone : locale`. Without a time zone, the pipe uses the time zone of the user\'s computer, so two users may see different times. For India you can write `\'+0530\'`. Prefer offsets such as `\'+0530\'` or `\'UTC\'`. Zone names such as `Asia/Kolkata` are not reliably supported by this pipe.',
        gu: 'લખવાની રીત `value | date : format : timezone : locale` છે. Time zone ન આપો તો pipe user ના computer નો time zone વાપરે છે, એટલે બે users ને જુદો સમય દેખાઈ શકે. ભારત માટે `\'+0530\'` લખી શકાય. `\'+0530\'` કે `\'UTC\'` જેવા offset વાપરવા સારા. `Asia/Kolkata` જેવા zone ના નામ આ pipe માં ભરોસાપાત્ર રીતે ચાલતા નથી.',
      },
    },
    { type: 'h', text: { en: 'When to use', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use a pipe when you only want to change the **display**. If the rest of your code also needs the changed value (to save it or calculate with it), do that work in the class, often with `computed()`.',
        gu: 'ફક્ત **દેખાવ** બદલવો હોય ત્યારે pipe વાપરો. બદલાયેલી value બાકીના કોડને પણ જોઈતી હોય (save કરવા કે ગણતરી માટે), તો તે કામ class માં કરો, ઘણી વાર `computed()` થી.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting to add the pipe to `imports`. The compiler says it cannot find a pipe with that name.', gu: 'Pipe ને `imports` માં ઉમેરવાનું ભૂલવું. Compiler કહે છે કે આ નામનું pipe મળતું નથી.' },
        { en: 'Writing `currency` without a code. The default is `USD`, so rupees would be shown as dollars.', gu: 'Code આપ્યા વગર `currency` લખવું. Default `USD` છે, એટલે રૂપિયા dollar તરીકે દેખાય.' },
        { en: 'Using `mm` for month. `MM` is **month**, `mm` is **minutes**.', gu: 'Month માટે `mm` લખવું. `MM` એટલે **મહિનો**, `mm` એટલે **મિનિટ**.' },
        { en: 'Calling a function that makes a new Observable inside the template, like `getData() | async`. Create the Observable once as a class field.', gu: 'Template માં `getData() | async` જેવું નવું Observable બનાવતું function બોલાવવું. Observable ને class field તરીકે એક જ વાર બનાવો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Older projects often import `CommonModule` to get all these pipes at once. In new code, import only the pipes you use.',
        gu: 'જૂના projects માં બધા pipes એકસાથે લેવા ઘણી વાર `CommonModule` import થાય છે. નવા કોડમાં જોઈતા pipes જ import કરો.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Change letter case', gu: 'ઉદાહરણ 1: અક્ષર નાના-મોટા કરો' } },
    {
      type: 'p',
      text: {
        en: 'The same text is shown in three ways. The signal itself never changes.',
        gu: 'એક જ લખાણ ત્રણ રીતે બતાવ્યું છે. Signal ની value કદી બદલાતી નથી.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';
import { LowerCasePipe, TitleCasePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [UpperCasePipe, LowerCasePipe, TitleCasePipe],
  template: \`
    <p>{{ city() | uppercase }}</p>
    <p>{{ city() | lowercase }}</p>
    <p>{{ city() | titlecase }}</p>
    <p>Original: {{ city() }}</p>
  \`,
})
export class App {
  city = signal('new DELHI');
}`,
      output: `NEW DELHI
new delhi
New Delhi
Original: new DELHI`,
    },
    { type: 'h', text: { en: 'Example 2: Dates with a fixed time zone', gu: 'ઉદાહરણ 2: નક્કી time zone સાથે તારીખ' } },
    {
      type: 'p',
      text: {
        en: 'We take one fixed moment (04:30 in UTC) and show it in Indian time and in UTC. Because we give the time zone, every computer shows the same result.',
        gu: 'આપણે એક નક્કી ક્ષણ (UTC માં 04:30) લઈને ભારતીય સમય અને UTC માં બતાવીએ છીએ. Time zone આપ્યો હોવાથી દરેક computer પર સરખું પરિણામ દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';
import { DatePipe, UpperCasePipe } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [DatePipe, UpperCasePipe],
  template: \`
    <p>{{ republicDay | date: 'dd/MM/yyyy' : '+0530' }}</p>
    <p>{{ republicDay | date: 'fullDate' : '+0530' }}</p>
    <p>India: {{ republicDay | date: 'hh:mm a' : '+0530' }}</p>
    <p>UTC: {{ republicDay | date: 'hh:mm a' : 'UTC' }}</p>
    <p>{{ republicDay | date: 'MMMM' : '+0530' | uppercase }}</p>
  \`,
})
export class App {
  republicDay = new Date('2026-01-26T04:30:00Z');
}`,
      output: `26/01/2026
Monday, January 26, 2026
India: 10:00 AM
UTC: 04:30 AM
JANUARY`,
    },
    { type: 'h', text: { en: 'Example 3: Rupees, numbers and percent', gu: 'ઉદાહરણ 3: રૂપિયા, સંખ્યા અને ટકા' } },
    {
      type: 'p',
      text: {
        en: '`currency:\'INR\'` adds the `₹` sign. To get Indian grouping (lakh and crore) we also register the `en-IN` locale and pass it to the pipe. `\'1.0-0\'` means at least 1 digit before the dot and no digits after it.',
        gu: '`currency:\'INR\'` `₹` નિશાની ઉમેરે છે. ભારતીય રીતે અલ્પવિરામ (લાખ અને કરોડ) માટે `en-IN` locale register કરીને pipe ને આપીએ છીએ. `\'1.0-0\'` એટલે બિંદુ પહેલાં ઓછામાં ઓછો 1 અંક અને બિંદુ પછી કોઈ અંક નહીં.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';
import { CurrencyPipe, DecimalPipe, PercentPipe, registerLocaleData } from '@angular/common';
import localeEnIn from '@angular/common/locales/en-IN';

registerLocaleData(localeEnIn);

@Component({
  selector: 'app-root',
  imports: [CurrencyPipe, DecimalPipe, PercentPipe],
  template: \`
    <p>{{ price | currency: 'INR' }}</p>
    <p>{{ price | currency: 'INR' : 'symbol' : '1.2-2' : 'en-IN' }}</p>
    <p>{{ price | currency: 'INR' : 'symbol' : '1.0-0' : 'en-IN' }}</p>
    <p>{{ distance | number: '1.1-1' }} km</p>
    <p>{{ discount | percent }}</p>
  \`,
})
export class App {
  price = 1234567.5;
  distance = 12.3456;
  discount = 0.15;
}`,
      output: `₹1,234,567.50
₹12,34,567.50
₹12,34,568
12.3 km
15%`,
    },
    {
      type: 'p',
      text: {
        en: 'If the whole app is Indian, you can set it once with providers for `LOCALE_ID` (`en-IN`) and `DEFAULT_CURRENCY_CODE` (`INR`) instead of repeating them.',
        gu: 'આખી app ભારત માટે હોય તો વારંવાર લખવાને બદલે `LOCALE_ID` (`en-IN`) અને `DEFAULT_CURRENCY_CODE` (`INR`) ના providers એક વાર સેટ કરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'Example 4: The async pipe', gu: 'ઉદાહરણ 4: async pipe' } },
    {
      type: 'p',
      text: {
        en: 'Some values arrive **later**. `async` waits for a Promise or an Observable, shows the value when it comes, and stops listening when the component is removed.',
        gu: 'કેટલીક values **પછીથી** આવે છે. `async` Promise કે Observable ની રાહ જુએ છે, value આવે ત્યારે બતાવે છે, અને component હટે ત્યારે સાંભળવાનું બંધ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';
import { AsyncPipe } from '@angular/common';
import { map, timer } from 'rxjs';

@Component({
  selector: 'app-root',
  imports: [AsyncPipe],
  template: \`
    <p>Weather: {{ weather$ | async }}</p>

    @if (user | async; as name) {
      <p>Welcome, {{ name }}</p>
    } @else {
      <p>Loading...</p>
    }
  \`,
})
export class App {
  // created once, not inside the template
  weather$ = timer(100).pipe(map(() => 'Sunny'));
  user = new Promise<string>((resolve) => setTimeout(() => resolve('Asha'), 150));
}`,
      output: `Weather: Sunny
Welcome, Asha`,
    },
    {
      type: 'p',
      text: {
        en: 'The `$` at the end of `weather$` is only a naming habit that says "this is an Observable". Another modern choice is `toSignal()` from `@angular/core/rxjs-interop`, which turns an Observable into a signal.',
        gu: '`weather$` ના છેડે `$` ફક્ત નામ રાખવાની ટેવ છે, જે કહે છે "આ Observable છે". બીજો આધુનિક રસ્તો `@angular/core/rxjs-interop` નું `toSignal()` છે, જે Observable ને signal બનાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A shop bill', gu: 'ઉદાહરણ 5: દુકાનનું bill' } },
    {
      type: 'p',
      text: {
        en: 'A realistic screen: the order arrives after a short wait, then we use `date`, `titlecase` and `currency` together. The total is **calculated in the class**, and the pipe only formats it.',
        gu: 'એક વાસ્તવિક screen: થોડી રાહ પછી order આવે છે, પછી `date`, `titlecase` અને `currency` સાથે વાપરીએ છીએ. કુલ રકમ **class માં ગણાય છે**, અને pipe ફક્ત તેને ગોઠવે છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component } from '@angular/core';
import { AsyncPipe, CurrencyPipe, DatePipe, TitleCasePipe } from '@angular/common';
import { map, timer } from 'rxjs';

interface Item {
  name: string;
  price: number;
}

interface Order {
  customer: string;
  placedOn: string;
  items: Item[];
}

@Component({
  selector: 'app-root',
  imports: [AsyncPipe, CurrencyPipe, DatePipe, TitleCasePipe],
  template: \`
    @if (order$ | async; as order) {
      <h3>Bill for {{ order.customer | titlecase }}</h3>
      <p>Date: {{ order.placedOn | date: 'd MMM yyyy, h:mm a' : '+0530' }}</p>
      <ul>
        @for (item of order.items; track item.name) {
          <li>{{ item.name }}: {{ item.price | currency: 'INR' }}</li>
        }
      </ul>
      <p>Total: {{ total(order) | currency: 'INR' }}</p>
    } @else {
      <p>Preparing your bill...</p>
    }
  \`,
})
export class App {
  order$ = timer(100).pipe(
    map(
      (): Order => ({
        customer: 'ravi patel',
        placedOn: '2026-03-14T12:45:00Z',
        items: [
          { name: 'Rice 5 kg', price: 450 },
          { name: 'Cooking oil', price: 180.5 },
        ],
      }),
    ),
  );

  total(order: Order): number {
    return order.items.reduce((sum, item) => sum + item.price, 0);
  }
}`,
      output: `Bill for Ravi Patel
Date: 14 Mar 2026, 6:15 PM
Rice 5 kg: ₹450.00
Cooking oil: ₹180.50
Total: ₹630.50`,
    },
    {
      type: 'tip',
      text: {
        en: '`@if (order$ | async; as order)` subscribes once and lets you use `order` many times inside the block.',
        gu: '`@if (order$ | async; as order)` એક જ વાર subscribe કરે છે અને block ની અંદર `order` ઘણી વાર વાપરવા દે છે.',
      },
    },
  ],
  questions: [],
};

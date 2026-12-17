import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ts-decorators',
  title: { en: 'Decorators', gu: 'Decorators' },
  summary: { en: 'Add extra behaviour to classes and their members with a short `@name` line.', gu: 'ટૂંકી `@name` line થી classes અને તેના members માં વધારાનું વર્તન ઉમેરો.' },
  difficulty: 'Hard',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **decorator** is a function that you place above a class, method or property with `@`. It runs when the class is defined and can watch, replace or set up the thing below it.',
        gu: '**Decorator** એ function છે, જેને `@` સાથે class, method કે property ની ઉપર મૂકો છો. Class define થાય ત્યારે તે ચાલે છે અને નીચેની વસ્તુને જોઈ, બદલી કે તૈયાર કરી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Logging, timing, permission checks and registration are needed in many places. A decorator writes that code once, so each method keeps only its own job. Angular uses decorators such as `@Component` and `@Injectable`.',
        gu: 'Logging, સમય માપવો, permission check અને registration ઘણી જગ્યાએ જોઈએ છે. Decorator તે code એક વાર લખે છે, એટલે દરેક method માં ફક્ત તેનું કામ રહે. Angular `@Component` અને `@Injectable` જેવા decorators વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A phone cover adds grip and protection without opening the phone. The phone still does the same calls; the cover works around it.',
        gu: 'Phone cover phone ખોલ્યા વગર પકડ અને સુરક્ષા ઉમેરે છે. Phone એ જ calls કરે છે; cover તેની આસપાસ કામ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Two kinds of decorators', gu: 'બે પ્રકારના decorators' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'About it', gu: 'તેના વિશે' },
      ],
      rows: [
        [{ en: 'Standard', gu: 'Standard' }, { en: 'Follows the JavaScript decorators proposal. Works from TypeScript 5.0 with no setting. Used in this lesson.', gu: 'JavaScript decorators proposal પ્રમાણે. TypeScript 5.0 થી setting વગર ચાલે. આ lesson માં તે જ વાપર્યા છે.' }],
        [{ en: 'Experimental (older)', gu: 'Experimental (જૂના)' }, { en: 'Needs `experimentalDecorators: true`. Has different function parameters. Many Angular projects use it.', gu: '`experimentalDecorators: true` જોઈએ. Function ના parameters અલગ હોય છે. ઘણા Angular projects તે વાપરે છે.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works and common mistakes', gu: 'કેવી રીતે ચાલે છે અને સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'A standard decorator gets two things: the **value** being decorated and a **context** object with its `name` and `kind`.', gu: 'Standard decorator ને બે વસ્તુ મળે છે: decorate થતી **value** અને તેના `name` અને `kind` વાળો **context** object.' },
        { en: 'If a method decorator returns a function, that function replaces the method.', gu: 'Method decorator function return કરે તો તે function method ની જગ્યા લે છે.' },
        { en: 'Forgetting `this`: call the original with `target.apply(this, args)`, not `target(...args)`.', gu: '`this` ભૂલવું: મૂળ method ને `target(...args)` થી નહીં, `target.apply(this, args)` થી બોલાવો.' },
        { en: 'Do not mix the two kinds. A decorator written for one does not work with the other.', gu: 'બંને પ્રકાર ભેળવશો નહીં. એક માટે લખેલો decorator બીજામાં ચાલતો નથી.' },
        { en: 'Use them for cross-cutting jobs. Hiding business rules inside decorators makes code hard to follow.', gu: 'ઘણી જગ્યાએ જરૂરી સામાન્ય કામ માટે વાપરો. Business rules decorators માં છુપાવો તો code સમજવો અઘરો બને.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A class decorator', gu: 'ઉદાહરણ 1: Class decorator' } },
    {
      type: 'p',
      text: {
        en: 'It runs once when the class is defined, even before you create an object. Here it keeps a list of reports.',
        gu: 'Object બનાવતા પહેલાં, class define થાય ત્યારે તે એક જ વાર ચાલે છે. અહીં તે reports ની યાદી રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `const registry: string[] = [];

function register(target: Function, context: ClassDecoratorContext) {
  registry.push(String(context.name));
}

@register
class SalesReport {}

@register
class StockReport {}

console.log(registry);`,
      output: `[ 'SalesReport', 'StockReport' ]`,
    },
    { type: 'h', text: { en: 'Example 2: Log every method call', gu: 'ઉદાહરણ 2: દરેક method call નો log' } },
    {
      type: 'p',
      text: {
        en: 'The decorator returns a wrapper that prints before and after the original method.',
        gu: 'Decorator એક wrapper આપે છે, જે મૂળ method પહેલાં અને પછી print કરે છે.',
      },
    },
    {
      type: 'code',
      code: `function logged<This, Args extends unknown[], Result>(
  target: (this: This, ...args: Args) => Result,
  context: ClassMethodDecoratorContext,
) {
  return function (this: This, ...args: Args): Result {
    console.log(\`-> \${String(context.name)}(\${args.join(', ')})\`);
    const result = target.apply(this, args);
    console.log(\`<- \${result}\`);
    return result;
  };
}

class Calculator {
  @logged
  add(a: number, b: number) {
    return a + b;
  }
}

new Calculator().add(2, 3);`,
      output: `-> add(2, 3)
<- 5`,
    },
    { type: 'h', text: { en: 'Example 3: A decorator with settings', gu: 'ઉદાહરણ 3: Settings વાળો decorator' } },
    {
      type: 'p',
      text: {
        en: 'To pass a setting, write a function that **returns** a decorator. This is a **decorator factory**.',
        gu: 'Setting આપવા એવું function લખો જે decorator **return** કરે. તેને **decorator factory** કહે છે.',
      },
    },
    {
      type: 'code',
      code: `function requireRole(role: string) {
  return function <This extends { role: string }, Args extends unknown[]>(
    target: (this: This, ...args: Args) => string,
    context: ClassMethodDecoratorContext<This>,
  ) {
    return function (this: This, ...args: Args): string {
      if (this.role !== role) {
        return \`\${String(context.name)}: not allowed for \${this.role}\`;
      }
      return target.apply(this, args);
    };
  };
}

class Session {
  constructor(public role: string) {}

  @requireRole('admin')
  deleteUser(id: number) {
    return \`User \${id} deleted\`;
  }
}

console.log(new Session('admin').deleteUser(7));
console.log(new Session('guest').deleteUser(7));`,
      output: `User 7 deleted
deleteUser: not allowed for guest`,
    },
    {
      type: 'tip',
      text: {
        en: 'This only shows the idea. Real permission checks must happen on the server.',
        gu: 'આ ફક્ત વિચાર બતાવે છે. સાચા permission checks server પર જ થવા જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A field decorator', gu: 'ઉદાહરણ 4: Field decorator' } },
    {
      type: 'p',
      text: {
        en: 'A field decorator returns a function that changes the starting value. It does not see later assignments.',
        gu: 'Field decorator એવું function આપે છે જે શરૂઆતની value બદલે છે. પછીના assignments તે જોતું નથી.',
      },
    },
    {
      type: 'code',
      code: `function trimmed(_value: undefined, _context: ClassFieldDecoratorContext) {
  return function (initial: string): string {
    return initial.trim();
  };
}

class Visitor {
  @trimmed
  name = '';

  @trimmed
  city = '   Surat  ';

  constructor() {
    this.name = '  set later  ';
  }
}

const visitor = new Visitor();

console.log(\`[\${visitor.city}]\`);
console.log(\`[\${visitor.name}]\`);`,
      output: `[Surat]
[  set later  ]`,
    },
    { type: 'h', text: { en: 'Example 5: Retry a failing task', gu: 'ઉદાહરણ 5: Fail થતું કામ ફરી કરો' } },
    {
      type: 'p',
      text: {
        en: 'A network call may fail once and work the next time. The decorator repeats it, and `announce` above it shows the final answer only once.',
        gu: 'Network call એક વાર fail થઈને બીજી વાર ચાલી શકે. Decorator તેને ફરી ચલાવે છે, અને ઉપરનો `announce` અંતિમ જવાબ એક જ વાર બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `type AsyncMethod<This> = (this: This) => Promise<string>;

function retry(times: number) {
  return function <This>(target: AsyncMethod<This>, _context: ClassMethodDecoratorContext) {
    return async function (this: This): Promise<string> {
      for (let attempt = 1; attempt < times; attempt++) {
        try {
          return await target.call(this);
        } catch (error) {
          console.log(\`Attempt \${attempt} failed: \${(error as Error).message}\`);
        }
      }
      return target.call(this);
    };
  };
}

function announce<This>(target: AsyncMethod<This>, _context: ClassMethodDecoratorContext) {
  return async function (this: This): Promise<string> {
    const result = await target.call(this);
    console.log(\`Result: \${result}\`);
    return result;
  };
}

class WeatherService {
  private calls = 0;

  @announce
  @retry(3)
  async fetch(): Promise<string> {
    this.calls++;
    if (this.calls < 3) throw new Error('network down');
    return \`Sunny after \${this.calls} calls\`;
  }
}

new WeatherService().fetch();`,
      output: `Attempt 1 failed: network down
Attempt 2 failed: network down
Result: Sunny after 3 calls`,
    },
    {
      type: 'p',
      text: {
        en: 'Stacked decorators are applied from the bottom up: `retry` wraps the method first, then `announce` wraps that.',
        gu: 'એકની ઉપર એક decorators નીચેથી ઉપર લાગુ થાય છે: પહેલાં `retry` method ને લપેટે છે, પછી `announce` તેને લપેટે છે.',
      },
    },
  ],
  questions: [],
};

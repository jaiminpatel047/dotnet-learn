import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ng-setup-cli',
  title: { en: 'Setup and Angular CLI', gu: 'Setup અને Angular CLI' },
  summary: {
    en: 'Install Node and the Angular CLI, then create, run, extend and build a project.',
    gu: 'Node અને Angular CLI install કરો, પછી project બનાવો, ચલાવો, વધારો અને build કરો.',
  },
  difficulty: 'Easy',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Node.js** runs JavaScript tools on your computer. **npm** comes with it and downloads libraries. The **Angular CLI** (command line interface) is a tool with the command `ng` that creates and manages Angular projects.',
        gu: '**Node.js** તમારા computer પર JavaScript tools ચલાવે છે. **npm** તેની સાથે આવે છે અને libraries download કરે છે. **Angular CLI** (command line interface) એ `ng` command વાળું tool છે જે Angular projects બનાવે અને સંભાળે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'An Angular project needs many settings: TypeScript, bundling, a development server and tests. Doing this by hand takes hours and is easy to get wrong. The CLI does it with one command.',
        gu: 'Angular project ને ઘણી settings જોઈએ: TypeScript, bundling, development server અને tests. હાથે કરવામાં કલાકો જાય અને ભૂલ સહેલાઈથી થાય. CLI એક command માં કરી દે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Building a house, you can make each brick yourself, or call a builder who gives you a ready frame with doors and wiring. The CLI is that builder. You decorate the rooms.',
        gu: 'ઘર બનાવતી વખતે દરેક ઈંટ જાતે બનાવી શકો, અથવા એવા builder ને બોલાવો જે દરવાજા અને wiring સાથે તૈયાર માળખું આપે. CLI એ builder છે. રૂમ તમે સજાવો.',
      },
    },
    { type: 'h', text: { en: 'What you need', gu: 'શું જોઈએ' } },
    {
      type: 'list',
      items: [
        { en: 'Node.js. Angular 22 needs Node `22.22.3` or newer in line 22, `24.15.0` or newer in line 24, or `26` and above. Installing the current **LTS** version is the easiest choice.', gu: 'Node.js. Angular 22 ને line 22 માં Node `22.22.3` કે નવું, line 24 માં `24.15.0` કે નવું, અથવા `26` અને તેથી ઉપર જોઈએ. હાલનું **LTS** version install કરવું સૌથી સહેલું છે.' },
        { en: 'A code editor, for example VS Code with the **Angular Language Service** extension.', gu: 'Code editor, જેમ કે **Angular Language Service** extension સાથે VS Code.' },
        { en: 'A terminal: PowerShell, Command Prompt or the editor’s own terminal.', gu: 'Terminal: PowerShell, Command Prompt કે editor નું પોતાનું terminal.' },
      ],
    },
    { type: 'h', text: { en: 'Main commands', gu: 'મુખ્ય commands' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`ng new my-app`', gu: '`ng new my-app`' }, { en: 'Creates a new project.', gu: 'નવો project બનાવે.' }],
        [{ en: '`ng serve`', gu: '`ng serve`' }, { en: 'Runs the app for development and reloads on every save.', gu: 'Development માટે app ચલાવે અને દરેક save પર reload કરે.' }],
        [{ en: '`ng generate` or `ng g`', gu: '`ng generate` કે `ng g`' }, { en: 'Creates a component, service, pipe and more.', gu: 'Component, service, pipe વગેરે બનાવે.' }],
        [{ en: '`ng build`', gu: '`ng build`' }, { en: 'Makes the small, fast files to put on a server.', gu: 'Server પર મૂકવાની નાની, ઝડપી files બનાવે.' }],
        [{ en: '`ng test`', gu: '`ng test`' }, { en: 'Runs the tests. New projects use Vitest.', gu: 'Tests ચલાવે. નવા projects Vitest વાપરે છે.' }],
        [{ en: '`ng version`', gu: '`ng version`' }, { en: 'Shows the installed versions.', gu: 'Install થયેલાં versions બતાવે.' }],
        [{ en: '`ng update`', gu: '`ng update`' }, { en: 'Moves the project to a newer Angular version.', gu: 'Project ને નવા Angular version પર લઈ જાય.' }],
      ],
    },
    { type: 'h', text: { en: 'How ng serve and ng build differ', gu: 'ng serve અને ng build માં ફરક' } },
    {
      type: 'p',
      text: {
        en: '`ng serve` builds the app in memory and runs a local web server, only for you while you code. `ng build` writes real files into the `dist` folder. Those files are what you publish. `ng build` uses the **production** settings by default.',
        gu: '`ng serve` app ને memory માં build કરી local web server ચલાવે છે, કોડ લખતી વખતે ફક્ત તમારા માટે. `ng build` `dist` folder માં સાચી files લખે છે. Publish કરવાની files એ જ છે. `ng build` default માં **production** settings વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running `ng serve` outside the project folder. First do `cd my-app`.', gu: 'Project folder ની બહાર `ng serve` ચલાવવું. પહેલાં `cd my-app` કરો.' },
        { en: 'Using an old Node version. Check with `node -v`.', gu: 'જૂનું Node version વાપરવું. `node -v` થી તપાસો.' },
        { en: 'Publishing the files used by `ng serve`. Publish the output of `ng build`.', gu: '`ng serve` ની files publish કરવી. `ng build` નું output publish કરો.' },
        { en: 'Saving the `node_modules` folder in Git. `npm install` can always create it again.', gu: '`node_modules` folder ને Git માં મૂકવું. `npm install` તેને ગમે ત્યારે ફરી બનાવી શકે છે.' },
        { en: 'On Windows, PowerShell may block the `ng` script. Use Command Prompt, or `npx ng`, or ask your administrator about the script policy.', gu: 'Windows માં PowerShell `ng` script ને રોકી શકે. Command Prompt કે `npx ng` વાપરો, અથવા script policy વિશે administrator ને પૂછો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Install and check', gu: 'ઉદાહરણ 1: Install કરો અને તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'After installing Node.js from its official website, run these commands. `-g` means **global**, so `ng` works from any folder.',
        gu: 'Node.js ની official website થી તેને install કર્યા પછી આ commands ચલાવો. `-g` એટલે **global**, જેથી `ng` કોઈ પણ folder માંથી ચાલે.',
      },
    },
    {
      type: 'code',
      code: `node -v
npm -v

npm install -g @angular/cli

ng version`,
    },
    {
      type: 'p',
      text: {
        en: 'If each command prints a version number, your computer is ready.',
        gu: 'દરેક command version number બતાવે, તો તમારું computer તૈયાર છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Create and run a project', gu: 'ઉદાહરણ 2: Project બનાવો અને ચલાવો' } },
    {
      type: 'p',
      text: {
        en: '`ng new` asks a few questions, such as which style format you want. For learning, choose CSS and answer no to Server-Side Rendering.',
        gu: '`ng new` થોડા પ્રશ્ન પૂછે છે, જેમ કે કયું style format જોઈએ. શીખવા માટે CSS પસંદ કરો અને Server-Side Rendering માટે ના કહો.',
      },
    },
    {
      type: 'code',
      code: `ng new my-app
cd my-app
ng serve --open

# use another port if 4200 is busy
ng serve --port 4300`,
    },
    {
      type: 'list',
      items: [
        { en: 'The app opens at `http://localhost:4200`.', gu: 'App `http://localhost:4200` પર ખૂલે છે.' },
        { en: 'Edit `src/app/app.html`, save, and the browser updates.', gu: '`src/app/app.html` બદલો, save કરો, browser બદલાઈ જશે.' },
        { en: 'Stop the server with `Ctrl + C`.', gu: 'Server `Ctrl + C` થી બંધ કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 3: Generate files', gu: 'ઉદાહરણ 3: Files generate કરો' } },
    {
      type: 'p',
      text: {
        en: 'The CLI writes the starting code for you. Add `--dry-run` to see what would be created without creating it.',
        gu: 'CLI શરૂઆતનો કોડ લખી આપે છે. કંઈ બનાવ્યા વગર શું બનશે તે જોવા `--dry-run` ઉમેરો.',
      },
    },
    {
      type: 'code',
      code: `ng generate component student-card
# src/app/student-card/student-card.ts
# src/app/student-card/student-card.html
# src/app/student-card/student-card.css
# src/app/student-card/student-card.spec.ts

ng g service student          # student.ts
ng g pipe short-name          # short-name-pipe.ts
ng g directive highlight      # highlight.ts
ng g guard auth               # auth-guard.ts
ng g interface student-info   # student-info.ts

ng g component fees --inline-template --inline-style --dry-run`,
    },
    {
      type: 'p',
      text: {
        en: 'Older Angular versions named the files `student-card.component.ts`. You will still see that style in many projects. Both work.',
        gu: 'જૂનાં Angular versions files ને `student-card.component.ts` નામ આપતાં. ઘણા projects માં એ રીત હજી દેખાશે. બંને ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Your own root component', gu: 'ઉદાહરણ 4: તમારો પોતાનો root component' } },
    {
      type: 'p',
      text: {
        en: 'Replace the content of `src/app/app.ts` with this code while `ng serve` is running. We write the template inside the file to keep it in one place.',
        gu: '`ng serve` ચાલુ હોય ત્યારે `src/app/app.ts` નો કોડ આનાથી બદલો. બધું એક જગ્યાએ રહે એટલે template file ની અંદર જ લખ્યું છે.',
      },
    },
    {
      type: 'code',
      code: `import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  template: \`
    <h1>{{ title() }}</h1>
    <p>My first project is running.</p>
  \`,
  styles: \`
    h1 {
      color: darkblue;
    }
  \`,
})
export class App {
  protected readonly title = signal('my-app');
}`,
      output: `my-app
My first project is running.`,
    },
    {
      type: 'p',
      text: {
        en: 'The style here applies only to this component. A `h1` in another component stays as it was.',
        gu: 'અહીંનું style ફક્ત આ component પર લાગે છે. બીજા component નું `h1` જેમ હતું તેમ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Build for the real server', gu: 'ઉદાહરણ 5: સાચા server માટે build' } },
    {
      type: 'p',
      text: {
        en: 'When the app is ready, build it. If the app will live in a sub folder of a website, set `--base-href`.',
        gu: 'App તૈયાર થાય ત્યારે build કરો. App website ના કોઈ sub folder માં રહેવાની હોય તો `--base-href` આપો.',
      },
    },
    {
      type: 'code',
      code: `ng build
# output: dist/my-app/browser/
#   index.html
#   main-<hash>.js
#   styles-<hash>.css

ng build --base-href /school/

# readable files, useful for finding a problem
ng build --configuration development`,
    },
    {
      type: 'list',
      items: [
        { en: 'Copy the **content** of `dist/my-app/browser` to any web server.', gu: '`dist/my-app/browser` ની **અંદરની files** કોઈ પણ web server પર મૂકો.' },
        { en: 'The `<hash>` part changes when the file changes, so the browser does not keep using an old copy.', gu: 'File બદલાય ત્યારે `<hash>` વાળો ભાગ બદલાય છે, એટલે browser જૂની copy વાપર્યા કરતું નથી.' },
        { en: 'With routing, the server must return `index.html` for addresses it does not know.', gu: 'Routing હોય તો અજાણ્યા address માટે server એ `index.html` પાછું આપવું પડે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: '`ng help` or `ng generate --help` shows every option. You do not need to remember them.',
        gu: '`ng help` કે `ng generate --help` બધા options બતાવે છે. યાદ રાખવાની જરૂર નથી.',
      },
    },
  ],
  questions: [],
};

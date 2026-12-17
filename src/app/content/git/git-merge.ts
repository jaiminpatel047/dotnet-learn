import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-merge',
  title: { en: 'git merge and conflicts', gu: 'git merge અને conflicts' },
  summary: {
    en: 'Bring the work of one branch into another, and solve conflicts calmly when they happen.',
    gu: 'એક branch નું કામ બીજી branch માં લાવો, અને conflict આવે ત્યારે શાંતિથી ઉકેલો.',
  },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`git merge other` takes the commits of the branch `other` and combines them into the branch you are **on now**. The other branch does not change.',
        gu: '`git merge other` એ `other` branch ના commits લઈને તમે **અત્યારે જે** branch પર છો તેમાં જોડે છે. બીજી branch બદલાતી નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Each feature is usually built on its own branch so that unfinished work does not disturb others. When it is ready, a merge brings it back into `main`.',
        gu: 'દરેક feature સામાન્ય રીતે પોતાની branch પર બને છે, જેથી અધૂરું કામ બીજાને નડે નહીં. તૈયાર થાય ત્યારે merge તેને `main` માં પાછું લાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Two cooks copy the same recipe book. One adds a new sweet, the other changes opening notes. Joining both is easy. But if both changed the **same line**, say the amount of sugar, a person has to decide which is right.',
        gu: 'બે રસોઇયા એક જ recipe book ની નકલ લે છે. એક નવી મીઠાઈ ઉમેરે, બીજો શરૂઆતની નોંધ બદલે. બંને જોડવું સહેલું છે. પણ બંનેએ **એક જ line** બદલી હોય, જેમ કે ખાંડનું માપ, તો કોઈ માણસે નક્કી કરવું પડે કે કયું સાચું.',
      },
    },
    { type: 'h', text: { en: 'Two kinds of merge', gu: 'Merge ના બે પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'When it happens', gu: 'ક્યારે થાય' },
        { en: 'Result', gu: 'પરિણામ' },
      ],
      rows: [
        [{ en: 'Fast-forward', gu: 'Fast-forward' }, { en: 'Your branch has no new commits of its own.', gu: 'તમારી branch માં પોતાના નવા commits ન હોય.' }, { en: 'The branch pointer just moves forward.', gu: 'Branch નું pointer ફક્ત આગળ ખસે છે.' }],
        [{ en: 'Three-way merge', gu: 'Three-way merge' }, { en: 'Both branches have new commits.', gu: 'બંને branches માં નવા commits હોય.' }, { en: 'A new **merge commit** with two parents.', gu: 'બે parents વાળો નવો **merge commit**.' }],
      ],
    },
    { type: 'h', text: { en: 'How a conflict looks', gu: 'Conflict કેવો દેખાય' } },
    {
      type: 'p',
      text: {
        en: 'A **conflict** means Git cannot choose by itself. It stops and writes both versions in the file. Between `<<<<<<< HEAD` and `=======` is your branch. Between `=======` and `>>>>>>> name` is the branch being merged.',
        gu: '**Conflict** એટલે Git જાતે પસંદ કરી શકતું નથી. તે અટકે છે અને file માં બંને આવૃત્તિ લખે છે. `<<<<<<< HEAD` અને `=======` વચ્ચે તમારી branch છે. `=======` અને `>>>>>>> name` વચ્ચે merge થતી branch છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'Open the file and write the final correct text.', gu: 'File ખોલો અને છેલ્લું સાચું લખાણ લખો.' },
        { en: 'Remove all three marker lines.', gu: 'ત્રણેય marker lines કાઢી નાખો.' },
        { en: 'Run `git add file`, then `git commit`.', gu: '`git add file` ચલાવો, પછી `git commit`.' },
        { en: 'Want to give up? `git merge --abort` returns you to the state before the merge.', gu: 'છોડી દેવું છે? `git merge --abort` તમને merge પહેલાંની સ્થિતિમાં લઈ જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Merging in the wrong direction. First `git switch` to the branch that should **receive** the work.', gu: 'ઊંધી દિશામાં merge કરવું. પહેલાં જે branch માં કામ **આવવું** જોઈએ તેના પર `git switch` કરો.' },
        { en: 'Committing a file that still contains `<<<<<<<` markers.', gu: '`<<<<<<<` markers વાળી file commit કરી દેવી.' },
        { en: 'Starting a merge with uncommitted changes. Commit or stash them first.', gu: 'Commit ન કરેલા ફેરફાર સાથે merge શરૂ કરવું. પહેલાં commit અથવા stash કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Fast-forward merge', gu: 'ઉદાહરણ 1: Fast-forward merge' } },
    {
      type: 'p',
      text: {
        en: 'We are on `main`. The branch `add-juice` has one new commit and `main` has none.',
        gu: 'આપણે `main` પર છીએ. `add-juice` branch માં એક નવો commit છે અને `main` માં એક પણ નહીં.',
      },
    },
    {
      type: 'code',
      code: `git merge add-juice
git log --oneline`,
      output: `Updating ae89d47..afab9d6
Fast-forward
 juice.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 juice.txt
afab9d6 Add juice list
ae89d47 Add menu`,
    },
    { type: 'h', text: { en: 'Example 2: Both branches moved', gu: 'ઉદાહરણ 2: બંને branches આગળ વધી' } },
    {
      type: 'p',
      text: {
        en: 'Now `main` and `add-snacks` each have a new commit in different files. Git joins them without asking us. `--no-edit` accepts the ready-made commit message.',
        gu: 'હવે `main` અને `add-snacks` બંનેમાં જુદી files માં નવો commit છે. Git પૂછ્યા વગર તેમને જોડી દે છે. `--no-edit` તૈયાર commit message સ્વીકારે છે.',
      },
    },
    {
      type: 'code',
      code: `git merge --no-edit add-snacks
git log --oneline --graph`,
      output: `Merge made by the 'ort' strategy.
 snacks.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 snacks.txt
*   222e216 Merge branch 'add-snacks'
|\\
| * 76b8cdf Add snacks
* | 1cc63cc Add opening hours
|/
* ae89d47 Add menu`,
    },
    { type: 'h', text: { en: 'Example 3: Keep a record with --no-ff', gu: 'ઉદાહરણ 3: --no-ff થી નોંધ રાખો' } },
    {
      type: 'p',
      text: {
        en: 'A fast-forward leaves no sign that there was a branch. `--no-ff` forces a merge commit, so history shows which commits belonged to one feature.',
        gu: 'Fast-forward પછી branch હતી તેની કોઈ નિશાની રહેતી નથી. `--no-ff` merge commit બનાવડાવે છે, જેથી history માં દેખાય કે કયા commits એક feature ના હતા.',
      },
    },
    {
      type: 'code',
      code: `git merge --no-ff -m "Merge juice feature" add-juice
git log --oneline --graph`,
      output: `Merge made by the 'ort' strategy.
 juice.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 juice.txt
*   a286d7a Merge juice feature
|\\
| * afab9d6 Add juice list
|/
* ae89d47 Add menu`,
    },
    { type: 'h', text: { en: 'Example 4: A merge conflict', gu: 'ઉદાહરણ 4: Merge conflict' } },
    {
      type: 'p',
      text: {
        en: '`main` changed the tea price to 12 and the `festival` branch changed the same line to 8.',
        gu: '`main` એ ચા નો ભાવ 12 કર્યો અને `festival` branch એ એ જ line માં 8 કર્યો.',
      },
    },
    {
      type: 'code',
      code: `git merge festival
git status --short
cat price.txt`,
      output: `Auto-merging price.txt
CONFLICT (content): Merge conflict in price.txt
Automatic merge failed; fix conflicts and then commit the result.
UU price.txt
<<<<<<< HEAD
Tea: 12
=======
Tea: 8
>>>>>>> festival`,
    },
    {
      type: 'p',
      text: {
        en: '`UU` means "both sides changed this file". The merge is paused until we solve it.',
        gu: '`UU` એટલે "બંને બાજુએ આ file બદલી છે". આપણે ઉકેલીએ ત્યાં સુધી merge અટકેલું છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Solve the conflict and finish', gu: 'ઉદાહરણ 5: Conflict ઉકેલીને પૂરું કરો' } },
    {
      type: 'p',
      text: {
        en: 'We continue from example 4. The shop owner says the festival price should be 10. We write the final text, mark it solved with `git add`, and commit.',
        gu: 'ઉદાહરણ 4 થી આગળ વધીએ. દુકાનના માલિક કહે છે કે festival ભાવ 10 રાખવો. આપણે છેલ્લું લખાણ લખીએ, `git add` થી ઉકેલાયેલું જણાવીએ અને commit કરીએ.',
      },
    },
    {
      type: 'code',
      code: `echo "Tea: 10" > price.txt
git add price.txt
git commit -m "Merge festival, tea price 10"
cat price.txt
git log --oneline --graph`,
      output: `[main 9f3b18a] Merge festival, tea price 10
Tea: 10
*   9f3b18a Merge festival, tea price 10
|\\
| * 2ff7a49 Festival discount
* | 4198650 Raise tea price
|/
* cb5a5cd Add price list`,
    },
    {
      type: 'p',
      text: {
        en: 'The graph shows two lines joining in one commit. Both histories are kept.',
        gu: 'Graph માં બે રેખાઓ એક commit માં જોડાતી દેખાય છે. બંનેની history સચવાય છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Merge `main` into your feature branch often. Small conflicts are much easier than one huge one.',
        gu: '`main` ને તમારી feature branch માં વારંવાર merge કરતા રહો. એક મોટા conflict કરતાં નાના conflicts ઘણા સહેલા છે.',
      },
    },
  ],
  questions: [],
};

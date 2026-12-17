import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-stash',
  title: { en: 'git stash', gu: 'git stash' },
  summary: {
    en: 'Put unfinished changes aside for a while and bring them back later.',
    gu: 'અધૂરા ફેરફાર થોડા સમય માટે બાજુ પર મૂકો અને પછી પાછા લાવો.',
  },
  difficulty: 'Medium',
  minutes: 13,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`git stash` saves your uncommitted changes in a separate list and gives you a clean folder. Later you can put those changes back.',
        gu: '`git stash` તમારા commit ન કરેલા ફેરફાર અલગ યાદીમાં સાચવે છે અને તમને સાફ folder આપે છે. પછી તમે તે ફેરફાર પાછા મૂકી શકો.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'You are halfway through a feature and an urgent bug arrives. The code is not ready for a commit, but you must change branch. Stash it, fix the bug, then continue.',
        gu: 'તમે feature ની અધવચ્ચે છો અને તાત્કાલિક bug આવે છે. Code commit કરવા જેવો નથી, પણ branch બદલવી પડે છે. Stash કરો, bug સુધારો, પછી આગળ વધો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You are doing a jigsaw on the dining table and guests arrive. You slide the half-done puzzle onto a tray, keep it under the bed, and bring it out after dinner.',
        gu: 'તમે dining table પર puzzle ગોઠવો છો અને મહેમાન આવે છે. અધૂરું puzzle tray માં સરકાવી પલંગ નીચે મૂકો, અને જમ્યા પછી કાઢો.',
      },
    },
    { type: 'h', text: { en: 'The stash list', gu: 'Stash ની યાદી' } },
    {
      type: 'p',
      text: {
        en: 'Stashes are kept like a stack of plates. The newest is `stash@{0}`, the one before it is `stash@{1}`.',
        gu: 'Stashes થાળીની થપ્પીની જેમ રહે છે. સૌથી નવો `stash@{0}`, તેની પહેલાંનો `stash@{1}`.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'તે શું કરે છે' },
      ],
      rows: [
        [{ en: '`git stash push -m "note"`', gu: '`git stash push -m "note"`' }, { en: 'Save with a note.', gu: 'નોંધ સાથે સાચવે.' }],
        [{ en: '`git stash list`', gu: '`git stash list`' }, { en: 'Show all stashes.', gu: 'બધા stashes બતાવે.' }],
        [{ en: '`git stash pop`', gu: '`git stash pop`' }, { en: 'Apply the newest and remove it from the list.', gu: 'સૌથી નવો લાગુ કરી યાદીમાંથી કાઢે.' }],
        [{ en: '`git stash apply`', gu: '`git stash apply`' }, { en: 'Apply but keep it in the list.', gu: 'લાગુ કરે પણ યાદીમાં રાખે.' }],
        [{ en: '`git stash drop`', gu: '`git stash drop`' }, { en: 'Delete one stash.', gu: 'એક stash કાઢી નાખે.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'In PowerShell, put quotes around the name: `git stash apply "stash@{1}"`.',
        gu: 'PowerShell માં નામને quotes માં લખો: `git stash apply "stash@{1}"`.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Forgetting that new, untracked files are **not** stashed unless you add `-u`.', gu: 'ભૂલી જવું કે નવી untracked files `-u` વગર stash **થતી નથી**.' },
        { en: 'Using stash as long-term storage. It is local only and is never pushed. For work you care about, commit on a branch.', gu: 'Stash ને લાંબા સમયના storage તરીકે વાપરવું. તે ફક્ત local છે અને કદી push થતું નથી. અગત્યનું કામ branch પર commit કરો.' },
        { en: '`git stash drop` and `git stash clear` delete saved work, and it is very hard to get back.', gu: '`git stash drop` અને `git stash clear` સાચવેલું કામ કાઢી નાખે છે, અને તે પાછું મેળવવું બહુ અઘરું છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Stash and pop', gu: 'ઉદાહરણ 1: Stash અને pop' } },
    {
      type: 'p',
      text: {
        en: '`form.txt` has a half-done edit. Put it away, look at the file, and bring the edit back.',
        gu: '`form.txt` માં અધૂરો ફેરફાર છે. તેને બાજુ પર મૂકો, file જુઓ, અને ફેરફાર પાછો લાવો.',
      },
    },
    {
      type: 'code',
      code: `git stash
cat form.txt
git stash pop
cat form.txt`,
      output: `Saved working directory and index state WIP on main: 4814b75 Add form
name field
On branch main
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   form.txt

no changes added to commit (use "git add" and/or "git commit -a")
Dropped refs/stash@{0} (20a12c03509f32e0df30155e1929817fdea473bf)
name field
email field (half done)`,
    },
    { type: 'h', text: { en: 'Example 2: Give your stashes names', gu: 'ઉદાહરણ 2: Stash ને નામ આપો' } },
    {
      type: 'p',
      text: {
        en: 'Without a note every stash looks alike. Make two changes and stash each with a message.',
        gu: 'નોંધ વગર બધા stash સરખા લાગે છે. બે ફેરફાર કરો અને દરેકને message સાથે stash કરો.',
      },
    },
    {
      type: 'code',
      code: `echo "phone field" >> form.txt
git stash push -m "phone field"
echo "color: red;" > style.css
git stash push -m "red theme"
git stash list`,
      output: `Saved working directory and index state On main: phone field
Saved working directory and index state On main: red theme
stash@{0}: On main: red theme
stash@{1}: On main: phone field`,
    },
    { type: 'h', text: { en: 'Example 3: Include new files', gu: 'ઉદાહરણ 3: નવી files પણ લો' } },
    {
      type: 'p',
      text: {
        en: '`draft.txt` is new and untracked. See what a normal stash leaves behind, then use `-u`.',
        gu: '`draft.txt` નવી અને untracked છે. સાદો stash શું છોડી દે છે તે જુઓ, પછી `-u` વાપરો.',
      },
    },
    {
      type: 'code',
      code: `git status --short
git stash
git status --short
git stash pop -q
git stash -u
echo "after -u:"
git status --short`,
      output: ` M form.txt
?? draft.txt
Saved working directory and index state WIP on main: 4814b75 Add form
?? draft.txt
Saved working directory and index state WIP on main: 4814b75 Add form
after -u:`,
    },
    { type: 'h', text: { en: 'Example 4: Pick an older stash', gu: 'ઉદાહરણ 4: જૂનો stash પસંદ કરો' } },
    {
      type: 'p',
      text: {
        en: 'There are two stashes. Look inside the older one, apply it, and then delete it yourself.',
        gu: 'બે stashes છે. જૂનાની અંદર જુઓ, તેને લાગુ કરો, પછી જાતે કાઢી નાખો.',
      },
    },
    {
      type: 'code',
      code: `git stash list
git stash show -p "stash@{1}"
git stash apply -q "stash@{1}"
git stash drop "stash@{1}"
git stash list`,
      output: `stash@{0}: On main: blue theme
stash@{1}: On main: email field
diff --git a/form.txt b/form.txt
index 348a361..0c65641 100644
--- a/form.txt
+++ b/form.txt
@@ -1 +1,2 @@
 name field
+email field
Dropped stash@{1} (a62e5dd440297137dd7dacabd91e1c87a2149bf9)
stash@{0}: On main: blue theme`,
    },
    { type: 'h', text: { en: 'Example 5: An urgent fix in the middle of work', gu: 'ઉદાહરણ 5: કામ વચ્ચે તાત્કાલિક સુધારો' } },
    {
      type: 'p',
      text: {
        en: 'You are on `feature` with a half-done phone field. A wrong total must be fixed on `main` right now.',
        gu: 'તમે `feature` પર છો અને phone field અધૂરું છે. `main` પર ખોટો total હમણાં જ સુધારવાનો છે.',
      },
    },
    {
      type: 'code',
      code: `git stash push -q -m "wip phone field"
git switch main
echo "total = price + tax" > total.txt
git commit -am "Fix total"
git switch feature
git stash pop`,
      output: `Switched to branch 'main'
[main 95ee7a5] Fix total
 1 file changed, 1 insertion(+), 1 deletion(-)
Switched to branch 'feature'
On branch feature
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
        modified:   form.txt

no changes added to commit (use "git add" and/or "git commit -a")
Dropped refs/stash@{0} (ef9c5f855623865eda79b97ecf440dcd9a774be1)`,
    },
    {
      type: 'list',
      items: [
        { en: 'If `pop` hits a conflict, Git keeps the stash in the list. Solve the files, then run `git stash drop`.', gu: '`pop` માં conflict આવે તો Git stash ને યાદીમાં રાખે છે. Files ઉકેલો, પછી `git stash drop` ચલાવો.' },
        { en: '**WIP** means "work in progress".', gu: '**WIP** એટલે "work in progress", અધૂરું કામ.' },
      ],
    },
  ],
  questions: [],
};

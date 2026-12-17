import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-diff',
  title: { en: 'git diff', gu: 'git diff' },
  summary: {
    en: 'See line by line what changed, before you commit or merge it.',
    gu: 'Commit કે merge કરતાં પહેલાં line પ્રમાણે શું બદલાયું તે જુઓ.',
  },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`git diff` compares two versions and shows the lines that differ. A line starting with `-` was removed and a line starting with `+` was added. A changed line appears as both.',
        gu: '`git diff` બે આવૃત્તિઓ સરખાવીને જુદી lines બતાવે છે. `-` થી શરૂ થતી line કાઢી નંખાઈ છે અને `+` થી શરૂ થતી ઉમેરાઈ છે. બદલાયેલી line બંને રૂપે દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: '`git status` tells you **which** files changed. `git diff` tells you **what** changed inside them. Reading it before a commit catches forgotten debug lines and accidental edits.',
        gu: '`git status` કહે છે કે **કઈ** files બદલાઈ. `git diff` કહે છે કે તેમની અંદર **શું** બદલાયું. Commit પહેલાં તે વાંચવાથી ભૂલાયેલી debug lines અને ભૂલથી થયેલા ફેરફાર પકડાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like a teacher checking your corrected essay against the earlier copy, marking crossed-out words in red and new words in green.',
        gu: 'જેમ શિક્ષક તમારા સુધારેલા નિબંધને જૂની નકલ સાથે સરખાવે, કાઢેલા શબ્દો લાલ અને નવા શબ્દો લીલા રંગે બતાવે.',
      },
    },
    { type: 'h', text: { en: 'Which versions are compared', gu: 'કઈ આવૃત્તિઓ સરખાવાય છે' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'Compares', gu: 'શું સરખાવે' },
      ],
      rows: [
        [{ en: '`git diff`', gu: '`git diff`' }, { en: 'Your folder with the staging area.', gu: 'તમારું folder અને staging area.' }],
        [{ en: '`git diff --staged`', gu: '`git diff --staged`' }, { en: 'Staging area with the last commit.', gu: 'Staging area અને છેલ્લો commit.' }],
        [{ en: '`git diff HEAD`', gu: '`git diff HEAD`' }, { en: 'Your folder with the last commit.', gu: 'તમારું folder અને છેલ્લો commit.' }],
        [{ en: '`git diff A..B`', gu: '`git diff A..B`' }, { en: 'Tip of A with tip of B.', gu: 'A નો છેલ્લો commit અને B નો છેલ્લો commit.' }],
        [{ en: '`git diff A...B`', gu: '`git diff A...B`' }, { en: 'Only what B changed since it split from A.', gu: 'A થી છૂટા પડ્યા પછી B એ જે બદલ્યું તે જ.' }],
      ],
    },
    { type: 'h', text: { en: 'Reading the output', gu: 'Output કેવી રીતે વાંચવું' } },
    {
      type: 'list',
      items: [
        { en: '`--- a/file` is the old version and `+++ b/file` is the new one.', gu: '`--- a/file` જૂની આવૃત્તિ છે અને `+++ b/file` નવી.' },
        { en: '`@@ -1,3 +1,3 @@` means: old file from line 1, 3 lines; new file from line 1, 3 lines.', gu: '`@@ -1,3 +1,3 @@` એટલે: જૂની file માં line 1 થી 3 lines; નવી file માં line 1 થી 3 lines.' },
        { en: 'Lines that start with a space did not change. They are there for context.', gu: 'Space થી શરૂ થતી lines બદલાઈ નથી. તે સંદર્ભ માટે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Seeing an empty `git diff` after `git add` and thinking nothing changed. Use `--staged`.', gu: '`git add` પછી ખાલી `git diff` જોઈને માનવું કે કંઈ બદલાયું નથી. `--staged` વાપરો.' },
        { en: 'Expecting new files to show up. An **untracked** file is not part of the diff until you add it.', gu: 'નવી files દેખાશે તેવી અપેક્ષા. **Untracked** file, add ન કરો ત્યાં સુધી diff માં આવતી નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: What did I edit?', gu: 'ઉદાહરણ 1: મેં શું બદલ્યું?' } },
    {
      type: 'p',
      text: {
        en: 'We changed the tax value in `app.js` and have not staged it yet.',
        gu: 'આપણે `app.js` માં tax ની value બદલી છે અને હજી stage કરી નથી.',
      },
    },
    {
      type: 'code',
      code: `git diff`,
      output: `diff --git a/app.js b/app.js
index 3f8c7f4..1f836c5 100644
--- a/app.js
+++ b/app.js
@@ -1,3 +1,3 @@
 const name = 'Shop';
-const tax = 5;
+const tax = 12;
 const open = true;`,
    },
    { type: 'h', text: { en: 'Example 2: Staged and not staged', gu: 'ઉદાહરણ 2: Staged અને staged નહીં' } },
    {
      type: 'p',
      text: {
        en: 'We staged the tax change and a new file, then edited `app.js` again. The two commands show different things. `--stat` gives only a summary.',
        gu: 'આપણે tax નો ફેરફાર અને એક નવી file stage કરી, પછી `app.js` ફરી બદલી. બંને commands જુદી વસ્તુ બતાવે છે. `--stat` ફક્ત સારાંશ આપે છે.',
      },
    },
    {
      type: 'code',
      code: `git diff
echo "=== staged ==="
git diff --staged --stat`,
      output: `diff --git a/app.js b/app.js
index 1f836c5..c5ba951 100644
--- a/app.js
+++ b/app.js
@@ -1,3 +1,3 @@
 const name = 'Shop';
 const tax = 12;
-const open = true;
+const open = false;
=== staged ===
 app.js    | 2 +-
 notes.txt | 1 +
 2 files changed, 2 insertions(+), 1 deletion(-)`,
    },
    { type: 'h', text: { en: 'Example 3: Everything since the last commit', gu: 'ઉદાહરણ 3: છેલ્લા commit પછીનું બધું' } },
    {
      type: 'p',
      text: {
        en: 'Same repository as example 2. `HEAD` covers staged and unstaged changes together.',
        gu: 'ઉદાહરણ 2 જેવી જ repository. `HEAD` સાથે staged અને unstaged બંને ફેરફાર સાથે આવે છે.',
      },
    },
    {
      type: 'code',
      code: `git diff HEAD app.js
git diff HEAD --name-status`,
      output: `diff --git a/app.js b/app.js
index 3f8c7f4..c5ba951 100644
--- a/app.js
+++ b/app.js
@@ -1,3 +1,3 @@
 const name = 'Shop';
-const tax = 5;
-const open = true;
+const tax = 12;
+const open = false;
M        app.js
A        notes.txt`,
    },
    {
      type: 'p',
      text: {
        en: 'In `--name-status`, `M` means modified, `A` added and `D` deleted.',
        gu: '`--name-status` માં `M` એટલે બદલાયેલી, `A` ઉમેરેલી અને `D` કાઢેલી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Compare two branches', gu: 'ઉદાહરણ 4: બે branches સરખાવો' } },
    {
      type: 'p',
      text: {
        en: '`feature` added `cart.js`. After that, `main` added `readme.md`. Watch how two dots and three dots differ.',
        gu: '`feature` એ `cart.js` ઉમેરી. ત્યાર પછી `main` એ `readme.md` ઉમેરી. બે dot અને ત્રણ dot નો ફરક જુઓ.',
      },
    },
    {
      type: 'code',
      code: `git diff --name-status main..feature
echo "=== three dots ==="
git diff --name-status main...feature`,
      output: `A        cart.js
D        readme.md
=== three dots ===
A        cart.js`,
    },
    {
      type: 'p',
      text: {
        en: 'Two dots says `readme.md` is "deleted" only because `feature` does not have it. Three dots shows just the work of `feature`, which is what a pull request shows.',
        gu: 'બે dot `readme.md` ને "deleted" કહે છે, કારણ કે તે `feature` માં નથી. ત્રણ dot ફક્ત `feature` નું કામ બતાવે છે, જે pull request માં દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Review before committing', gu: 'ઉદાહરણ 5: Commit પહેલાં તપાસ' } },
    {
      type: 'p',
      text: {
        en: '`--check` reports stray spaces at the end of lines. `--word-diff` marks only the changed words, which helps with text files.',
        gu: '`--check` line ના અંતે રહી ગયેલી વધારાની spaces બતાવે છે. `--word-diff` ફક્ત બદલાયેલા શબ્દો પર નિશાની કરે છે, જે લખાણની files માટે ઉપયોગી છે.',
      },
    },
    {
      type: 'code',
      code: `git diff --check
echo "=== words ==="
git diff --word-diff`,
      output: `app.js:3: trailing whitespace.
+const open = true;
=== words ===
diff --git a/app.js b/app.js
index 3f8c7f4..c19915d 100644
--- a/app.js
+++ b/app.js
@@ -1,3 +1,3 @@
const name = [-'Shop';-]{+'Asha Shop';+}
const tax = 5;
const open = true;`,
    },
    {
      type: 'tip',
      text: {
        en: 'In word diff, `[-old-]` was removed and `{+new+}` was added.',
        gu: 'Word diff માં `[-old-]` કાઢેલું અને `{+new+}` ઉમેરેલું છે.',
      },
    },
  ],
  questions: [],
};

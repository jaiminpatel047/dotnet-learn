import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-revert',
  title: { en: 'git revert', gu: 'git revert' },
  summary: {
    en: 'Undo a commit safely by adding a new commit that does the opposite.',
    gu: 'ઊલટું કામ કરતો નવો commit ઉમેરીને કોઈ commit ને સલામત રીતે ઉલટાવો.',
  },
  difficulty: 'Medium',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`git revert <commit>` creates a **new** commit that cancels the changes of the given commit. Lines it added are removed and lines it removed come back.',
        gu: '`git revert <commit>` આપેલા commit ના ફેરફાર રદ કરતો **નવો** commit બનાવે છે. તેણે ઉમેરેલી lines નીકળે છે અને કાઢેલી lines પાછી આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'When a bad commit is already pushed, others may have it. Deleting it would break their history. A revert only adds to history, so a normal `git push` works for everyone.',
        gu: 'ખરાબ commit push થઈ ગયો હોય તો બીજા પાસે પણ હોઈ શકે. તેને કાઢી નાખવાથી તેમની history બગડે. Revert history માં ફક્ત ઉમેરે છે, એટલે સાદો `git push` બધા માટે ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An accountant does not tear a page from the ledger. They add a new correcting entry, so everyone can see both the mistake and the fix.',
        gu: 'હિસાબનીશ ચોપડામાંથી પાનું ફાડતો નથી. તે સુધારાની નવી નોંધ ઉમેરે છે, જેથી ભૂલ અને સુધારો બંને દેખાય.',
      },
    },
    { type: 'h', text: { en: 'revert or reset', gu: 'revert કે reset' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'revert', gu: 'revert' },
        { en: 'reset', gu: 'reset' },
      ],
      rows: [
        [{ en: 'History', gu: 'History' }, { en: 'Adds a commit.', gu: 'Commit ઉમેરે.' }, { en: 'Removes commits from the branch.', gu: 'Branch માંથી commits કાઢે.' }],
        [{ en: 'Pushed commits', gu: 'Push થયેલા commits' }, { en: 'Safe.', gu: 'સલામત.' }, { en: 'Dangerous.', gu: 'જોખમી.' }],
        [{ en: 'Any old commit', gu: 'કોઈ પણ જૂનો commit' }, { en: 'Can undo just that one.', gu: 'ફક્ત તે એકને ઉલટાવી શકે.' }, { en: 'Goes back past all later ones too.', gu: 'તેની પછીના બધા પણ જાય.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A reverted password or key is still visible in history. Treat it as leaked and **change the secret**.',
        gu: 'Revert કરેલો password કે key history માં હજી દેખાય છે. તેને લીક થયેલો ગણો અને **secret બદલી નાખો**.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking revert means "go back to that commit". It undoes **that** commit only; `git revert abc123` removes what `abc123` did.', gu: 'Revert એટલે "તે commit પર પાછા જવું" એમ માનવું. તે ફક્ત **તે** commit ઉલટાવે છે; `git revert abc123` એ `abc123` એ કરેલું કાઢે છે.' },
        { en: 'Reverting a merge commit without `-m`. Git cannot know which parent to keep.', gu: 'Merge commit ને `-m` વગર revert કરવો. Git ને ખબર નથી પડતી કે કયો parent રાખવો.' },
        { en: 'Merging the same branch again after reverting its merge and expecting the work to return. Git thinks it is already merged. Revert the revert first.', gu: 'Merge revert કર્યા પછી એ જ branch ફરી merge કરીને કામ પાછું આવશે તેમ માનવું. Git તેને પહેલેથી merge થયેલી ગણે છે. પહેલાં revert ને revert કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Undo the last commit', gu: 'ઉદાહરણ 1: છેલ્લો commit ઉલટાવો' } },
    {
      type: 'p',
      text: {
        en: 'The newest commit added `contact.txt`. `--no-edit` keeps the ready-made message.',
        gu: 'સૌથી નવા commit એ `contact.txt` ઉમેરી છે. `--no-edit` તૈયાર message રાખે છે.',
      },
    },
    {
      type: 'code',
      code: `git revert --no-edit HEAD
git log --oneline
ls`,
      output: `[main 076bf7d] Revert "Add contact page"
 Date: Mon Jan 5 10:04:00 2026 +0530
 1 file changed, 1 deletion(-)
 delete mode 100644 contact.txt
076bf7d Revert "Add contact page"
81e3c65 Add contact page
5968ecf Add sale banner
25c8e8a Add home page
banner.txt
home.txt`,
    },
    { type: 'h', text: { en: 'Example 2: Undo an older commit', gu: 'ઉદાહરણ 2: જૂનો commit ઉલટાવો' } },
    {
      type: 'p',
      text: {
        en: 'The sale is over. Undo only the banner commit, which is one before the latest, and keep the contact page.',
        gu: 'Sale પૂરું થયું. છેલ્લા પહેલાંનો, ફક્ત banner વાળો commit ઉલટાવો અને contact page રાખો.',
      },
    },
    {
      type: 'code',
      code: `git revert --no-edit HEAD~1
git log --oneline -n 2
ls`,
      output: `[main 9af86bf] Revert "Add sale banner"
 Date: Mon Jan 5 10:04:00 2026 +0530
 1 file changed, 1 deletion(-)
 delete mode 100644 banner.txt
9af86bf Revert "Add sale banner"
81e3c65 Add contact page
contact.txt
home.txt`,
    },
    { type: 'h', text: { en: 'Example 3: Undo several commits in one', gu: 'ઉદાહરણ 3: ઘણા commits એકમાં ઉલટાવો' } },
    {
      type: 'p',
      text: {
        en: '`--no-commit` applies the opposite changes but waits, so two reverts become one clean commit.',
        gu: '`--no-commit` ઊલટા ફેરફાર લાગુ કરે પણ રાહ જુએ છે, જેથી બે revert એક સાફ commit બને.',
      },
    },
    {
      type: 'code',
      code: `git revert --no-commit HEAD~2..HEAD
git status --short
git commit -q -m "Remove popup and ads"
git log --oneline -n 3`,
      output: `D  ads.txt
D  popup.txt
56d6652 Remove popup and ads
30c8aa7 Add ads
9b64210 Add popup`,
    },
    {
      type: 'p',
      text: {
        en: '`HEAD~2..HEAD` means the last two commits.',
        gu: '`HEAD~2..HEAD` એટલે છેલ્લા બે commits.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A conflict while reverting', gu: 'ઉદાહરણ 4: Revert વખતે conflict' } },
    {
      type: 'p',
      text: {
        en: 'We try to undo "Set tax 12", but a later commit changed the same line to 18. Git asks us to decide. Here we step back with `--abort`.',
        gu: 'આપણે "Set tax 12" ઉલટાવવા જઈએ છીએ, પણ પછીના commit એ એ જ line માં 18 કર્યા છે. Git આપણને નક્કી કરવા કહે છે. અહીં આપણે `--abort` થી પાછા ફરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `git revert --no-edit HEAD~1
git status --short
git revert --abort
cat tax.txt`,
      output: `Auto-merging tax.txt
CONFLICT (content): Merge conflict in tax.txt
error: could not revert 5ac709d... Set tax 12
hint: After resolving the conflicts, mark them with
hint: "git add/rm <pathspec>", then run
hint: "git revert --continue".
hint: You can instead skip this commit with "git revert --skip".
hint: To abort and get back to the state before "git revert",
hint: run "git revert --abort".
hint: Disable this message with "git config set advice.mergeConflict false"
UU tax.txt
tax=18`,
    },
    {
      type: 'p',
      text: {
        en: 'To finish instead, edit the file, run `git add tax.txt` and then `git revert --continue`.',
        gu: 'પૂરું કરવું હોય તો file સુધારો, `git add tax.txt` અને પછી `git revert --continue` ચલાવો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Undo a merged feature', gu: 'ઉદાહરણ 5: Merge થયેલું feature ઉલટાવો' } },
    {
      type: 'p',
      text: {
        en: 'The chat feature was merged and is causing trouble. A merge has two parents. `-m 1` means "keep parent 1", the `main` side.',
        gu: 'Chat feature merge થઈ ગયું છે અને તકલીફ આપે છે. Merge ને બે parents હોય છે. `-m 1` એટલે "parent 1 રાખો", એટલે `main` ની બાજુ.',
      },
    },
    {
      type: 'code',
      code: `ls
git revert --no-edit -m 1 HEAD
ls
git log --oneline --graph`,
      output: `app.txt
chat.txt
[main d0bc7ad] Revert "Merge branch 'chat'"
 Date: Mon Jan 5 10:04:00 2026 +0530
 1 file changed, 1 deletion(-)
 delete mode 100644 chat.txt
app.txt
* d0bc7ad Revert "Merge branch 'chat'"
*   669a193 Merge branch 'chat'
|\\
| * 479fd4d Add chat window
|/
* b0cf368 Initial app`,
    },
  ],
  questions: [],
};

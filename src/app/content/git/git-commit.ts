import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-commit',
  title: { en: 'git commit', gu: 'git commit' },
  summary: { en: 'Save the staged changes as a permanent snapshot with a message.', gu: 'Staged ફેરફારને message સાથે કાયમી snapshot તરીકે સાચવો.' },
  difficulty: 'Easy',
  minutes: 13,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: { en: '`git commit` saves everything in the staging area as one **commit**. A commit is a snapshot with an id (hash), an author, a date, a message and a link to the commit before it.', gu: '`git commit` staging area માંનું બધું એક **commit** તરીકે સાચવે છે. Commit એટલે id (hash), author, તારીખ, message અને આગલા commit સાથેની કડી ધરાવતો snapshot.' },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: { en: 'Commits are your save points. You can compare them, go back to them, and read the messages later to understand why something changed.', gu: 'Commits તમારા save points છે. તમે તેમને સરખાવી શકો, તેમના પર પાછા જઈ શકો અને પછીથી message વાંચીને સમજી શકો કે ફેરફાર કેમ થયો.' },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: { en: 'Like an entry in a bank passbook: each entry has a date and a short reason, and new entries are added after the old ones.', gu: 'Bank passbook ની entry જેવું: દરેક entry માં તારીખ અને ટૂંકું કારણ હોય છે, અને નવી entry જૂનીની પછી ઉમેરાય છે.' },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: { en: 'A commit is stored only on your computer. The team sees it after `git push`.', gu: 'Commit ફક્ત તમારા computer પર સચવાય છે. `git push` પછી team તેને જુએ છે.' },
    },
    {
      type: 'code',
      code: `A  <---  B  <---  C   (main, HEAD)
each commit points to the one before it`,
    },
    { type: 'h', text: { en: 'Good commit messages', gu: 'સારા commit message' } },
    {
      type: 'list',
      items: [
        { en: 'Keep the first line short (about 50 characters) and say what the commit does: `Fix total when cart is empty`.', gu: 'પહેલી line ટૂંકી રાખો (આશરે 50 અક્ષર) અને commit શું કરે છે તે લખો: `Fix total when cart is empty`.' },
        { en: 'If more is needed, leave a blank line and explain **why**.', gu: 'વધુ લખવું હોય તો એક ખાલી line છોડીને **કેમ** તે સમજાવો.' },
        { en: 'One commit should hold one idea.', gu: 'એક commit માં એક જ વિચાર હોવો જોઈએ.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Messages like `changes`, `fix` or `asdf`.', gu: '`changes`, `fix` કે `asdf` જેવા message.' },
        { en: 'Committing passwords or keys. Deleting them in a later commit does not remove them from history.', gu: 'Passwords કે keys commit કરવા. પછીના commit માં delete કરવાથી તે ઇતિહાસમાંથી નીકળતા નથી.' },
        { en: 'Running `git commit` without `-m` and getting stuck in the editor. Write the message, save and close the editor.', gu: '`-m` વગર `git commit` ચલાવીને editor માં અટવાઈ જવું. Message લખો, save કરો અને editor બંધ કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first commit', gu: 'ઉદાહરણ 1: પહેલું commit' } },
    {
      type: 'p',
      text: { en: 'We start in a new, empty repository with user name and email set. `-m` gives the message on the command line.', gu: 'આપણે user name અને email set કરેલી નવી ખાલી repository થી શરૂ કરીએ છીએ. `-m` થી message command માં જ આપી શકાય છે.' },
    },
    {
      type: 'code',
      code: `echo "add(a, b)" > calc.txt
git add calc.txt
git commit -m "Add addition"`,
      output: `[main (root-commit) ed5cd20] Add addition
 1 file changed, 1 insertion(+)
 create mode 100644 calc.txt`,
    },
    {
      type: 'p',
      text: { en: '`root-commit` means it is the very first one. The short letters and digits before `]` are the start of the commit id.', gu: '`root-commit` એટલે આ સૌથી પહેલું commit છે. `]` પહેલાંના ટૂંકા અક્ષર અને આંકડા commit id ની શરૂઆત છે.' },
    },
    { type: 'h', text: { en: 'Example 2: Title and body', gu: 'ઉદાહરણ 2: Title અને body' } },
    {
      type: 'p',
      text: { en: 'A second `-m` becomes a separate paragraph, the body.', gu: 'બીજો `-m` અલગ ફકરો બને છે, જે body છે.' },
    },
    {
      type: 'code',
      code: `echo "subtract(a, b)" >> calc.txt
git add calc.txt
git commit -m "Add subtraction" -m "The billing screen needs it to show discounts."
git log -1`,
      output: `[main fad23ce] Add subtraction
 1 file changed, 1 insertion(+)
commit fad23ce9ef4a9b8c146df0e13fc5ff60c4788088
Author: Asha Patel <asha@example.com>
Date:   Tue Dec 15 10:00:00 2026 +0530

    Add subtraction

    The billing screen needs it to show discounts.`,
    },
    { type: 'h', text: { en: 'Example 3: Skip git add for tracked files', gu: 'ઉદાહરણ 3: Tracked files માટે git add છોડો' } },
    {
      type: 'p',
      text: { en: '`-a` stages all **tracked** files that changed. New files are still left out.', gu: '`-a` બદલાયેલી બધી **tracked** files stage કરે છે. નવી files તો પણ બહાર રહે છે.' },
    },
    {
      type: 'code',
      code: `echo "multiply(a, b)" >> calc.txt
echo "scratch" > notes.txt
git commit -am "Add multiplication"
git status --short`,
      output: `[main 7ebe207] Add multiplication
 1 file changed, 1 insertion(+)
?? notes.txt`,
    },
    { type: 'h', text: { en: 'Example 4: Fix the last commit', gu: 'ઉદાહરણ 4: છેલ્લું commit સુધારો' } },
    {
      type: 'p',
      text: { en: 'We forgot the notes file and want a better message. `--amend` replaces the last commit with a new one.', gu: 'Notes file રહી ગઈ છે અને message પણ સુધારવો છે. `--amend` છેલ્લા commit ની જગ્યાએ નવું commit મૂકે છે.' },
    },
    {
      type: 'code',
      code: `git add notes.txt
git commit --amend -m "Add multiplication and notes"
git log --oneline`,
      output: `[main 9c1ac3e] Add multiplication and notes
 Date: Tue Dec 15 10:00:00 2026 +0530
 2 files changed, 2 insertions(+)
 create mode 100644 notes.txt
9c1ac3e Add multiplication and notes
fad23ce Add subtraction
ed5cd20 Add addition`,
    },
    {
      type: 'p',
      text: { en: 'There are still three commits, but the top one has a new id. Amend only commits that you have **not pushed**.', gu: 'Commits હજી ત્રણ જ છે, પણ ઉપરના commit નો id નવો છે. ફક્ત **push ન કરેલા** commit ને જ amend કરો.' },
    },
    { type: 'h', text: { en: 'Example 5: Two separate commits', gu: 'ઉદાહરણ 5: બે અલગ commits' } },
    {
      type: 'p',
      text: { en: 'Two unrelated changes are in the folder. Stage and commit them one by one. `-q` hides the summary.', gu: 'Folder માં બે અસંબંધિત ફેરફાર છે. તેમને એક પછી એક stage કરીને commit કરો. `-q` summary છુપાવે છે.' },
    },
    {
      type: 'code',
      code: `echo "divide(a, b)" >> calc.txt
echo "How to use the calculator" > README.md

git add calc.txt
git commit -qm "Add division"
git add README.md
git commit -qm "Add usage guide"

git log --stat --oneline -2`,
      output: `286b0f7 Add usage guide
 README.md | 1 +
 1 file changed, 1 insertion(+)
8eeea67 Add division
 calc.txt | 1 +
 1 file changed, 1 insertion(+)`,
    },
    {
      type: 'tip',
      text: { en: 'If the message needs the word "and", it is often a sign that it should be two commits.', gu: 'Message માં "and" લખવું પડે તો ઘણી વાર એ સંકેત છે કે બે commit હોવાં જોઈએ.' },
    },
  ],
  questions: [],
};

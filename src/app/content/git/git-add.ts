import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-add',
  title: { en: 'git add', gu: 'git add' },
  summary: { en: 'Choose which changes go into the next commit.', gu: 'કયા ફેરફાર આગલા commit માં જશે તે પસંદ કરો.' },
  difficulty: 'Easy',
  minutes: 13,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: { en: '`git add` puts changes into the **staging area**, also called the **index**. The staging area is the draft of your next commit.', gu: '`git add` ફેરફારને **staging area** માં મૂકે છે, જેને **index** પણ કહે છે. Staging area એટલે તમારા આગલા commit નો કાચો મુસદ્દો.' },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: { en: 'You may have fixed a bug and also started a new feature. With staging you can commit only the bug fix now and keep the rest for later.', gu: 'તમે એક bug સુધાર્યો હોય અને સાથે નવું feature પણ શરૂ કર્યું હોય. Staging થી તમે હમણાં ફક્ત bug fix commit કરી શકો અને બાકીનું પછી માટે રાખી શકો.' },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: { en: 'Packing a parcel: you pick the items and place them in the box (`git add`). The box is not sealed yet. Sealing it with a label is the commit.', gu: 'Parcel pack કરવા જેવું: તમે વસ્તુઓ પસંદ કરીને box માં મૂકો છો (`git add`). Box હજી બંધ થયો નથી. તેને label લગાવી બંધ કરવો એ commit છે.' },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: { en: '`git add` copies the file **as it is at that moment**. If you edit the file again, the newer edit is not staged until you add it again.', gu: '`git add` file ને **તે ક્ષણે જેવી હોય તેવી** copy કરે છે. પછી file ફરી બદલો તો નવો ફેરફાર ફરી add ન કરો ત્યાં સુધી staged થતો નથી.' },
    },
    {
      type: 'table',
      head: [{ en: 'Command', gu: 'Command' }, { en: 'What it stages', gu: 'શું stage કરે છે' }],
      rows: [
        [{ en: '`git add file.txt`', gu: '`git add file.txt`' }, { en: 'One file', gu: 'એક file' }],
        [{ en: '`git add folder/`', gu: '`git add folder/`' }, { en: 'Everything changed inside the folder', gu: 'Folder ની અંદરનું બધું બદલાયેલું' }],
        [{ en: '`git add .`', gu: '`git add .`' }, { en: 'Changes in the current folder and below', gu: 'હાલના folder અને તેની નીચેના ફેરફાર' }],
        [{ en: '`git add -A`', gu: '`git add -A`' }, { en: 'All changes in the whole repository', gu: 'આખી repository ના બધા ફેરફાર' }],
        [{ en: '`git add -u`', gu: '`git add -u`' }, { en: 'Only files Git already tracks', gu: 'ફક્ત Git પહેલેથી track કરે છે તે files' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `git add .` without checking status, and committing build output or a secrets file.', gu: 'Status તપાસ્યા વગર `git add .` વાપરીને build output કે secrets વાળી file commit કરવી.' },
        { en: 'Editing after `git add` and expecting the new edit to be committed.', gu: '`git add` પછી બદલીને એમ માનવું કે નવો ફેરફાર પણ commit થશે.' },
        { en: 'Thinking `git add` uploads something. It works only on your computer.', gu: '`git add` કંઈ upload કરે છે એમ માનવું. તે ફક્ત તમારા computer પર કામ કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Stage one file', gu: 'ઉદાહરણ 1: એક file stage કરો' } },
    {
      type: 'p',
      text: { en: 'We start in a repository where `settings.ini` is already committed. Two new files exist, but we stage only one of them.', gu: 'આપણે એવી repository થી શરૂ કરીએ છીએ જેમાં `settings.ini` પહેલેથી commit થયેલી છે. બે નવી files છે, પણ આપણે ફક્ત એક stage કરીએ છીએ.' },
    },
    {
      type: 'code',
      code: `echo "Home page" > home.txt
echo "Rough notes" > draft.txt
git add home.txt
git status --short`,
      output: `A  home.txt
?? draft.txt`,
    },
    { type: 'h', text: { en: 'Example 2: Stage a whole folder', gu: 'ઉદાહરણ 2: આખું folder stage કરો' } },
    {
      type: 'p',
      text: { en: 'Name the folder and every new or changed file inside it is staged.', gu: 'Folder નું નામ આપો એટલે તેની અંદરની દરેક નવી કે બદલાયેલી file staged થાય છે.' },
    },
    {
      type: 'code',
      code: `mkdir images
echo "logo" > images/logo.svg
echo "banner" > images/banner.svg
git add images/
git status --short`,
      output: `A  home.txt
A  images/banner.svg
A  images/logo.svg
?? draft.txt`,
    },
    { type: 'h', text: { en: 'Example 3: Edit after staging', gu: 'ઉદાહરણ 3: Stage કર્યા પછી edit' } },
    {
      type: 'p',
      text: { en: '`git show :home.txt` prints the staged copy of the file. The second line appears there only after adding again.', gu: '`git show :home.txt` file ની staged copy બતાવે છે. ફરી add કર્યા પછી જ બીજી line તેમાં દેખાય છે.' },
    },
    {
      type: 'code',
      code: `echo "Offers section" >> home.txt
git status --short home.txt
git show :home.txt

git add home.txt
git status --short home.txt
git show :home.txt`,
      output: `AM home.txt
Home page
A  home.txt
Home page
Offers section`,
    },
    {
      type: 'p',
      text: { en: '`AM` means added, then modified again. After the second add it is just `A`.', gu: '`AM` એટલે add કરેલી અને પછી ફરી બદલાયેલી. બીજા add પછી ફક્ત `A` રહે છે.' },
    },
    { type: 'h', text: { en: 'Example 4: Difference between . and -A', gu: 'ઉદાહરણ 4: . અને -A વચ્ચે ફરક' } },
    {
      type: 'p',
      text: { en: '`-n` is a dry run: it only says what would be staged. Run from inside `images`, `.` sees only that folder, while `-A` sees the whole repository.', gu: '`-n` એટલે dry run: શું stage થશે તે ફક્ત કહે છે. `images` ની અંદરથી ચલાવતાં `.` ફક્ત તે folder જુએ છે, જ્યારે `-A` આખી repository જુએ છે.' },
    },
    {
      type: 'code',
      code: `cd images
echo "icon" > icon.svg
echo "Dot test:"
git add -n .
echo "All test:"
git add -n -A
cd ..`,
      output: `Dot test:
add 'images/icon.svg'
All test:
add 'draft.txt'
add 'images/icon.svg'`,
    },
    { type: 'h', text: { en: 'Example 5: Stage only part of a file', gu: 'ઉદાહરણ 5: File નો ફક્ત અમુક ભાગ stage કરો' } },
    {
      type: 'p',
      text: { en: '`git add -p` shows each change (called a **hunk**) and asks what to do. Normally you type the answers; here `printf` sends `y` and then `n`, so the typed letters are not visible after the questions.', gu: '`git add -p` દરેક ફેરફાર (જેને **hunk** કહે છે) બતાવીને શું કરવું તે પૂછે છે. સામાન્ય રીતે જવાબ તમે type કરો છો; અહીં `printf` પહેલાં `y` અને પછી `n` મોકલે છે, એટલે પ્રશ્ન પછી type કરેલા અક્ષર દેખાતા નથી.' },
    },
    {
      type: 'code',
      code: `sed -i 's/color=blue/color=green/; s/tax=5/tax=99/' settings.ini
printf 'y\\nn\\n' | git add -p settings.ini
echo
git status --short settings.ini`,
      output: `diff --git a/settings.ini b/settings.ini
index 5358295..bd7a859 100644
--- a/settings.ini
+++ b/settings.ini
@@ -1,5 +1,5 @@
 name=Shop
-color=blue
+color=green



(1/2) Stage this hunk [y,n,q,a,d,k,K,j,J,g,/,e,p,P,?]? @@ -8,4 +8,4 @@ color=blue



-tax=5
+tax=99
(2/2) Stage this hunk [y,n,q,a,d,K,J,g,/,e,p,P,?]?

MM settings.ini`,
    },
    {
      type: 'p',
      text: { en: 'The colour change is staged, the test value `tax=99` is not. Use `git restore --staged <file>` to take something out of the staging area without losing your edit.', gu: 'Color નો ફેરફાર staged છે, test value `tax=99` નથી. ફેરફાર ગુમાવ્યા વગર staging area માંથી કંઈ કાઢવું હોય તો `git restore --staged <file>` વાપરો.' },
    },
    {
      type: 'tip',
      text: { en: 'Small, focused staging gives small, clear commits. Those are much easier to review and to undo.', gu: 'નાનું અને કેન્દ્રિત staging કરશો તો commits નાનાં અને સ્પષ્ટ બનશે. તેમને review અને undo કરવા ઘણા સહેલા છે.' },
    },
  ],
  questions: [],
};

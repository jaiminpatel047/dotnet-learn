import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-reset',
  title: { en: 'git reset', gu: 'git reset' },
  summary: {
    en: 'Unstage files or move a branch back to an earlier commit, carefully, because some forms destroy work.',
    gu: 'Files ને unstage કરો અથવા branch ને જૂના commit પર લઈ જાઓ, પણ સાવધાનીથી, કારણ કે અમુક રીતો કામ નષ્ટ કરે છે.',
  },
  difficulty: 'Hard',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`git reset` does two things. With a **file** name, it removes that file from the staging area. With a **commit**, it moves your current branch to that commit.',
        gu: '`git reset` બે કામ કરે છે. **File** નામ સાથે, તે file ને staging area માંથી કાઢે છે. **Commit** સાથે, તે તમારી હાલની branch ને તે commit પર ખસેડે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: '**Warning: you can lose data.** `git reset --hard` deletes uncommitted changes to tracked files for ever. Run `git status` first, every time.',
        gu: '**ચેતવણી: data ખોવાઈ શકે છે.** `git reset --hard` tracked files ના commit ન કરેલા ફેરફાર કાયમ માટે કાઢી નાખે છે. દર વખતે પહેલાં `git status` ચલાવો.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'You staged the wrong file, committed too early, or made a few local commits that you want to redo properly. Reset fixes these **before** you push.',
        gu: 'તમે ખોટી file stage કરી, વહેલું commit કર્યું, અથવા થોડા local commits ફરી સરખી રીતે બનાવવા છે. Reset આ બધું push **પહેલાં** સુધારે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You packed a parcel. `--soft` opens the courier slip but keeps the box packed. `--mixed` unpacks the box and keeps the items on the table. `--hard` throws the items away.',
        gu: 'તમે parcel pack કર્યું. `--soft` courier ની ચિઠ્ઠી ફાડે પણ box pack રહે. `--mixed` box ખોલી વસ્તુઓ ટેબલ પર રાખે. `--hard` વસ્તુઓ ફેંકી દે.',
      },
    },
    { type: 'h', text: { en: 'The three modes', gu: 'ત્રણ modes' } },
    {
      type: 'table',
      head: [
        { en: 'Mode', gu: 'Mode' },
        { en: 'Commits', gu: 'Commits' },
        { en: 'Staging area', gu: 'Staging area' },
        { en: 'Your files', gu: 'તમારી files' },
      ],
      rows: [
        [{ en: '`--soft`', gu: '`--soft`' }, { en: 'Moved back', gu: 'પાછા ખસે' }, { en: 'Kept', gu: 'રહે' }, { en: 'Kept', gu: 'રહે' }],
        [{ en: '`--mixed` (default)', gu: '`--mixed` (default)' }, { en: 'Moved back', gu: 'પાછા ખસે' }, { en: 'Cleared', gu: 'ખાલી થાય' }, { en: 'Kept', gu: 'રહે' }],
        [{ en: '`--hard`', gu: '`--hard`' }, { en: 'Moved back', gu: 'પાછા ખસે' }, { en: 'Cleared', gu: 'ખાલી થાય' }, { en: '**Overwritten**', gu: '**ઉપર લખાઈ જાય**' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `--hard` with uncommitted work. Those edits are **not** in reflog and cannot be restored by Git.', gu: 'Commit ન કરેલા કામ સાથે `--hard` વાપરવું. તે ફેરફાર reflog માં **નથી** હોતા અને Git તે પાછા લાવી શકતું નથી.' },
        { en: 'Resetting commits that are already pushed and shared. Use `git revert` instead.', gu: 'Push થઈ ગયેલા અને બીજા વાપરતા commits ને reset કરવા. તેના બદલે `git revert` વાપરો.' },
        { en: 'Thinking `HEAD~1` removes only the last file. It moves back one whole commit.', gu: '`HEAD~1` ફક્ત છેલ્લી file કાઢે તેમ માનવું. તે આખો એક commit પાછો જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Unstage a file', gu: 'ઉદાહરણ 1: File ને unstage કરો' } },
    {
      type: 'p',
      text: {
        en: 'We ran `git add .` and it also staged `secret.txt`, which must not be committed. Nothing in the file is changed by this reset.',
        gu: 'આપણે `git add .` ચલાવ્યું અને `secret.txt` પણ stage થઈ ગઈ, જે commit થવી ન જોઈએ. આ reset થી file ની અંદર કંઈ બદલાતું નથી.',
      },
    },
    {
      type: 'code',
      code: `git add .
git status --short
git reset secret.txt
git status --short`,
      output: `M  list.txt
A  secret.txt
M  list.txt
?? secret.txt`,
    },
    { type: 'h', text: { en: 'Example 2: Redo the last commit with --soft', gu: 'ઉદાહરણ 2: --soft થી છેલ્લો commit ફરી કરો' } },
    {
      type: 'p',
      text: {
        en: 'We committed with a spelling mistake. Undo only the commit, fix the file and commit again.',
        gu: 'આપણે spelling ની ભૂલ સાથે commit કર્યું. ફક્ત commit ઉલટાવો, file સુધારો અને ફરી commit કરો.',
      },
    },
    {
      type: 'code',
      code: `git reset --soft HEAD~1
git status --short
sed -i 's/egs/eggs/' list.txt
git commit -q -am "Add eggs"
git log --oneline`,
      output: `M  list.txt
25bd85d Add eggs
036bc4f Add bread
8a221ce Add milk`,
    },
    { type: 'h', text: { en: 'Example 3: Split a commit with a mixed reset', gu: 'ઉદાહરણ 3: Mixed reset થી commit ના ભાગ કરો' } },
    {
      type: 'p',
      text: {
        en: 'One commit contains two unrelated things. Reset it, then commit them one by one.',
        gu: 'એક commit માં બે અલગ વસ્તુઓ છે. તેને reset કરો, પછી વારાફરતી commit કરો.',
      },
    },
    {
      type: 'code',
      code: `git reset HEAD~1
git status --short
git add list.txt
git commit -q -m "Add eggs"
git add todo.txt
git commit -q -m "Add todo"
git log --oneline`,
      output: `Unstaged changes after reset:
M        list.txt
 M list.txt
?? todo.txt
d4ac0f1 Add todo
25bd85d Add eggs
036bc4f Add bread
8a221ce Add milk`,
    },
    { type: 'h', text: { en: 'Example 4: Throw away a commit with --hard', gu: 'ઉદાહરણ 4: --hard થી commit ફેંકી દો' } },
    {
      type: 'p',
      text: {
        en: 'The last commit is junk and we want neither the commit nor the change. Check for unsaved work first.',
        gu: 'છેલ્લો commit નકામો છે અને આપણને commit કે ફેરફાર કંઈ નથી જોઈતું. પહેલાં ન સાચવેલું કામ તપાસો.',
      },
    },
    {
      type: 'code',
      code: `git status --short
git log --oneline
git reset --hard HEAD~1
cat list.txt`,
      output: `013d103 Add junk
036bc4f Add bread
8a221ce Add milk
HEAD is now at 036bc4f Add bread
milk
bread`,
    },
    {
      type: 'p',
      text: {
        en: '`git status --short` printed nothing, so there was nothing uncommitted to lose.',
        gu: '`git status --short` એ કંઈ છાપ્યું નહીં, એટલે ગુમાવવા જેવું commit ન કરેલું કંઈ નહોતું.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Rescue a commit with reflog', gu: 'ઉદાહરણ 5: reflog થી commit બચાવો' } },
    {
      type: 'p',
      text: {
        en: 'We did the hard reset from example 4 and now want the commit back. **reflog** is a local diary of where HEAD has been. `HEAD@{1}` is where it was one move ago.',
        gu: 'ઉદાહરણ 4 નો hard reset કર્યો અને હવે commit પાછો જોઈએ છે. **reflog** એ HEAD ક્યાં ક્યાં રહ્યું તેની local ડાયરી છે. `HEAD@{1}` એટલે એક પગલું પહેલાં તે જ્યાં હતું.',
      },
    },
    {
      type: 'code',
      code: `git reflog -n 3
git reset --hard "HEAD@{1}"
git log --oneline
cat list.txt`,
      output: `036bc4f HEAD@{0}: reset: moving to HEAD~1
013d103 HEAD@{1}: commit: Add junk
036bc4f HEAD@{2}: commit: Add bread
HEAD is now at 013d103 Add junk
013d103 Add junk
036bc4f Add bread
8a221ce Add milk
milk
bread
junk`,
    },
    {
      type: 'list',
      items: [
        { en: 'Reflog is kept only on your computer, and old entries expire after some weeks.', gu: 'Reflog ફક્ત તમારા computer પર રહે છે, અને જૂની નોંધો થોડા અઠવાડિયાં પછી નીકળી જાય છે.' },
        { en: 'It can bring back **commits**. It cannot bring back edits that were never committed.', gu: 'તે **commits** પાછા લાવી શકે છે. કદી commit ન થયેલા ફેરફાર નહીં.' },
      ],
    },
  ],
  questions: [],
};

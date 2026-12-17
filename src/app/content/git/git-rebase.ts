import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-rebase',
  title: { en: 'git rebase', gu: 'git rebase' },
  summary: {
    en: 'Move your commits on top of another branch to get a clean, straight history.',
    gu: 'સાફ અને સીધી history માટે તમારા commits ને બીજી branch ની ઉપર ગોઠવો.',
  },
  difficulty: 'Hard',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`git rebase main` takes the commits that only your branch has, keeps them aside, moves your branch to the latest `main`, and then replays your commits one by one on top.',
        gu: '`git rebase main` ફક્ત તમારી branch માં હોય તેવા commits બાજુ પર રાખે છે, તમારી branch ને નવીનતમ `main` પર લઈ જાય છે, અને પછી તે commits ને એક પછી એક ઉપર ફરી લગાડે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'While you work, others add commits to `main`. A rebase updates your branch without extra merge commits, so the history reads like one straight line.',
        gu: 'તમે કામ કરો ત્યારે બીજા લોકો `main` માં commits ઉમેરે છે. Rebase વધારાના merge commits વગર તમારી branch અપડેટ કરે છે, એટલે history એક સીધી રેખા જેવી વંચાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You wrote notes after chapter 3 of a shared book. Meanwhile your friend added chapters 4 and 5. You copy your notes and place them after chapter 5. The notes say the same things, but they are **new pages**.',
        gu: 'તમે એક સહિયારી book માં chapter 3 પછી નોંધ લખી. દરમિયાન મિત્રએ chapter 4 અને 5 ઉમેર્યાં. તમે તમારી નોંધ ઉતારીને chapter 5 પછી મૂકો છો. વાત એ જ છે, પણ પાનાં **નવાં** છે.',
      },
    },
    { type: 'h', text: { en: 'Rebase or merge', gu: 'Rebase કે merge' } },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'merge', gu: 'merge' },
        { en: 'rebase', gu: 'rebase' },
      ],
      rows: [
        [{ en: 'History', gu: 'History' }, { en: 'Shows branches joining.', gu: 'Branches જોડાતી દેખાય છે.' }, { en: 'One straight line.', gu: 'એક સીધી રેખા.' }],
        [{ en: 'Old commits', gu: 'જૂના commits' }, { en: 'Stay as they are.', gu: 'જેમ છે તેમ રહે છે.' }, { en: 'Replaced by new ones with new hashes.', gu: 'નવા hash વાળા નવા commits થી બદલાય છે.' }],
        [{ en: 'On a shared branch', gu: 'Shared branch પર' }, { en: 'Safe.', gu: 'સલામત.' }, { en: 'Risky.', gu: 'જોખમી.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The golden rule: **do not rebase commits that other people already use**. Rebasing your own feature branch is fine.',
        gu: 'સોનેરી નિયમ: **બીજા લોકો વાપરતા હોય તેવા commits ને rebase ન કરો**. તમારી પોતાની feature branch ને rebase કરવી બરાબર છે.',
      },
    },
    { type: 'h', text: { en: 'Cleaning commits with interactive rebase', gu: 'Interactive rebase થી commits સાફ કરો' } },
    {
      type: 'p',
      text: {
        en: '`git rebase -i HEAD~3` opens a list of your last 3 commits in an editor. You change the word at the start of each line, save and close.',
        gu: '`git rebase -i HEAD~3` તમારા છેલ્લા 3 commits ની યાદી editor માં ખોલે છે. દરેક line ની શરૂઆતનો શબ્દ બદલો, save કરીને બંધ કરો.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '`pick`: keep the commit.', gu: '`pick`: commit રાખો.' },
        { en: '`reword`: keep it but change the message.', gu: '`reword`: રાખો પણ message બદલો.' },
        { en: '`squash` or `fixup`: join it into the commit above. `fixup` drops its message.', gu: '`squash` અથવા `fixup`: ઉપરના commit માં જોડો. `fixup` તેનો message છોડી દે છે.' },
        { en: '`drop`: remove the commit.', gu: '`drop`: commit કાઢી નાખો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running `git commit` after solving a rebase conflict. Use `git rebase --continue`.', gu: 'Rebase conflict ઉકેલ્યા પછી `git commit` ચલાવવું. `git rebase --continue` વાપરો.' },
        { en: 'Using plain `git push --force`. Use `--force-with-lease`, which refuses if someone else pushed in the meantime.', gu: 'સાદો `git push --force` વાપરવો. `--force-with-lease` વાપરો; વચ્ચે બીજાએ push કર્યું હોય તો તે ના પાડે છે.' },
        { en: 'Panicking in the middle. `git rebase --abort` brings everything back.', gu: 'વચ્ચે ગભરાઈ જવું. `git rebase --abort` બધું પાછું લાવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Rebase a feature branch', gu: 'ઉદાહરણ 1: Feature branch ને rebase કરો' } },
    {
      type: 'p',
      text: {
        en: 'We are on `feature` with 2 commits. `main` got 1 new commit after we started.',
        gu: 'આપણે `feature` પર છીએ, તેમાં 2 commits છે. આપણે શરૂ કર્યા પછી `main` માં 1 નવો commit આવ્યો.',
      },
    },
    {
      type: 'code',
      code: `git log --oneline --graph --all
git rebase main
git log --oneline --graph --all`,
      output: `* 68006a8 Add readme
| * b4370ef Add validation
| * 2d9ce3b Add login form
|/
* b0cf368 Initial app
Successfully rebased and updated refs/heads/feature.
* b5c7d28 Add validation
* 42be449 Add login form
* 68006a8 Add readme
* b0cf368 Initial app`,
    },
    {
      type: 'p',
      text: {
        en: 'Compare the hashes of "Add validation" before and after. Same change, new commit.',
        gu: '"Add validation" નો hash પહેલાં અને પછી સરખાવો. ફેરફાર એ જ, commit નવો.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Merge after rebase', gu: 'ઉદાહરણ 2: Rebase પછી merge' } },
    {
      type: 'p',
      text: {
        en: 'After the rebase, `main` can simply fast-forward to `feature`. No merge commit is needed.',
        gu: 'Rebase પછી `main` સીધું `feature` સુધી fast-forward થઈ શકે છે. Merge commit ની જરૂર નથી.',
      },
    },
    {
      type: 'code',
      code: `git switch main
git merge --ff-only feature
git log --oneline`,
      output: `Switched to branch 'main'
Updating 68006a8..f9a4fd1
Fast-forward
 check.txt | 1 +
 login.txt | 1 +
 2 files changed, 2 insertions(+)
 create mode 100644 check.txt
 create mode 100644 login.txt
f9a4fd1 Add validation
3bd1bb3 Add login form
68006a8 Add readme
b0cf368 Initial app`,
    },
    { type: 'h', text: { en: 'Example 3: A conflict during rebase', gu: 'ઉદાહરણ 3: Rebase દરમિયાન conflict' } },
    {
      type: 'p',
      text: {
        en: 'Both branches changed the same line of `title.txt`. Git pauses. We write the right text, `git add` it, and continue.',
        gu: 'બંને branches એ `title.txt` ની એક જ line બદલી છે. Git અટકે છે. આપણે સાચું લખાણ લખીએ, `git add` કરીએ અને આગળ વધીએ.',
      },
    },
    {
      type: 'code',
      code: `git rebase main
cat title.txt
echo "Asha's Shop Online" > title.txt
git add title.txt
git rebase --continue
git log --oneline`,
      output: `Auto-merging title.txt
CONFLICT (content): Merge conflict in title.txt
error: could not apply 493dc9b... Say online
hint: Resolve all conflicts manually, mark them as resolved with
hint: "git add/rm <conflicted_files>", then run "git rebase --continue".
hint: You can instead skip this commit: run "git rebase --skip".
hint: To abort and get back to the state before "git rebase", run "git rebase --abort".
hint: Disable this message with "git config set advice.mergeConflict false"
Could not apply 493dc9b... # Say online
<<<<<<< HEAD
Asha's Shop
=======
My Shop Online
>>>>>>> 493dc9b (Say online)
[detached HEAD 34bd669] Say online
 1 file changed, 1 insertion(+), 1 deletion(-)
Successfully rebased and updated refs/heads/feature.
34bd669 Say online
f583305 Add owner name
7a0bacf Add title`,
    },
    {
      type: 'p',
      text: {
        en: 'In a rebase the sides look swapped: `HEAD` is the `main` side, and the lower part is **your** commit being replayed.',
        gu: 'Rebase માં બાજુઓ ઊલટી લાગે છે: `HEAD` એ `main` ની બાજુ છે, અને નીચેનો ભાગ ફરી લાગતો **તમારો** commit છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Squash a small fix into its commit', gu: 'ઉદાહરણ 4: નાનો સુધારો તેના commit માં જોડો' } },
    {
      type: 'p',
      text: {
        en: 'We found a typo in the login form made two commits ago. `--fixup` marks the new commit, and `--autosquash` places it correctly in the list. The editor opens; just save and close it.',
        gu: 'બે commit પહેલાંના login form માં ભૂલ મળી. `--fixup` નવા commit પર નિશાની કરે છે, અને `--autosquash` તેને યાદીમાં યોગ્ય જગ્યાએ મૂકે છે. Editor ખૂલે; ફક્ત save કરીને બંધ કરો.',
      },
    },
    {
      type: 'code',
      code: `echo "login form, typo fixed" > login.txt
git commit -a --fixup HEAD~1
git log --oneline
git rebase -i --autosquash main
git log --oneline`,
      output: `[feature 28f97ba] fixup! Add login form
 1 file changed, 1 insertion(+), 1 deletion(-)
28f97ba fixup! Add login form
b4370ef Add validation
2d9ce3b Add login form
b0cf368 Initial app
Successfully rebased and updated refs/heads/feature.
07ba282 Add validation
67bc525 Add login form
b0cf368 Initial app`,
    },
    { type: 'h', text: { en: 'Example 5: Update your branch before a pull request', gu: 'ઉદાહરણ 5: Pull request પહેલાં branch અપડેટ કરો' } },
    {
      type: 'p',
      text: {
        en: 'You already pushed `feature`. A team mate added a commit to `main` on the server. Fetch it, rebase, and push again. Here the "server" is just a local folder used for practice.',
        gu: 'તમે `feature` પહેલેથી push કરી છે. ટીમના સભ્યે server પરના `main` માં commit ઉમેર્યો. તેને fetch કરો, rebase કરો અને ફરી push કરો. અહીં "server" એ અભ્યાસ માટેનું local folder જ છે.',
      },
    },
    {
      type: 'code',
      code: `git fetch origin
git rebase origin/main
git status -sb
git push --force-with-lease
git log --oneline`,
      output: `From ../remote
   b0cf368..32f318a  main       -> origin/main
Successfully rebased and updated refs/heads/feature.
## feature...origin/feature [ahead 2, behind 1]
To ../remote.git
 + 2d9ce3b...50520c8 feature -> feature (forced update)
50520c8 Add login form
32f318a Teammate adds readme
b0cf368 Initial app`,
    },
    {
      type: 'list',
      items: [
        { en: '`ahead 2, behind 1` shows that the rebased branch no longer matches the pushed one. That is why a normal push would be rejected.', gu: '`ahead 2, behind 1` બતાવે છે કે rebase કરેલી branch હવે push કરેલી branch સાથે મળતી નથી. એટલે સાદો push નકારાશે.' },
        { en: 'Do this only on a branch that you alone work on.', gu: 'આ ફક્ત એવી branch પર કરો જેના પર તમે એકલા કામ કરો છો.' },
      ],
    },
  ],
  questions: [],
};

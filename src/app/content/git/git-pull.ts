import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-pull',
  title: { en: 'git pull', gu: 'git pull' },
  summary: { en: 'Download new commits from the remote and join them into your branch.', gu: 'Remote માંથી નવા commits લાવીને તમારી branch માં જોડો.' },
  difficulty: 'Medium',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: { en: '`git pull` brings your branch up to date. It is really two steps: `git fetch` (download) and then `git merge` or `git rebase` (join).', gu: '`git pull` તમારી branch ને અદ્યતન બનાવે છે. ખરેખર તે બે પગલાં છે: `git fetch` (download) અને પછી `git merge` અથવા `git rebase` (જોડાણ).' },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: { en: 'Teammates push while you work. Pulling gets their changes so that you build on the latest code.', gu: 'તમે કામ કરો ત્યારે સાથીઓ push કરતા રહે છે. Pull થી તેમના ફેરફાર મળે છે અને તમે નવા code પર કામ કરો છો.' },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: { en: 'Like updating your copy of a shared family recipe book: you first get the new pages others wrote, then fit them together with the notes you added.', gu: 'પરિવારની સહિયારી recipe book ની તમારી copy અદ્યતન કરવા જેવું: પહેલાં બીજાએ લખેલાં નવાં પાનાં લો, પછી તમારી નોંધ સાથે ગોઠવો.' },
    },
    { type: 'h', text: { en: 'How it joins the work', gu: 'કામ કેવી રીતે જોડાય છે' } },
    {
      type: 'table',
      head: [{ en: 'Situation', gu: 'સ્થિતિ' }, { en: 'What happens', gu: 'શું થાય છે' }],
      rows: [
        [{ en: 'Only the remote has new commits', gu: 'Only the remote has new commits' }, { en: 'Fast-forward: your branch just moves ahead', gu: 'Fast-forward: branch ફક્ત આગળ વધે છે' }],
        [{ en: 'Both sides have new commits, merge', gu: 'Both sides have new commits, merge' }, { en: 'A merge commit joins them', gu: 'Merge commit બંનેને જોડે છે' }],
        [{ en: 'Both sides have new commits, rebase', gu: 'Both sides have new commits, rebase' }, { en: 'Your commits are replayed on top', gu: 'તમારા commits ઉપર ફરી મુકાય છે' }],
        [{ en: 'Same lines changed on both sides', gu: 'Same lines changed on both sides' }, { en: 'Conflict: you choose the result', gu: 'Conflict: પરિણામ તમે નક્કી કરો' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Pulling with many uncommitted changes. Commit or stash them first.', gu: 'ઘણા uncommitted ફેરફાર સાથે pull કરવું. પહેલાં commit અથવા stash કરો.' },
        { en: 'Panicking at a conflict. Your commits are safe, and `git merge --abort` takes you back to before the merge.', gu: 'Conflict જોઈને ગભરાવું. તમારા commits સલામત છે, અને `git merge --abort` merge પહેલાંની સ્થિતિમાં લઈ જાય છે.' },
        { en: 'Committing a file that still has the `<<<<<<<` markers in it.', gu: '`<<<<<<<` markers રહી ગયા હોય તેવી file commit કરવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A simple pull', gu: 'ઉદાહરણ 1: સાદો pull' } },
    {
      type: 'p',
      text: { en: 'Asha and Ravi have each cloned the same server. Ravi pushes one commit. Asha has no new commits, so Git only moves her branch forward.', gu: 'Asha અને Ravi બંનેએ એક જ server clone કર્યું છે. Ravi એક commit push કરે છે. Asha પાસે નવું commit નથી, એટલે Git ફક્ત તેની branch આગળ ખસેડે છે.' },
    },
    {
      type: 'code',
      code: `echo "Tea 20" > ../ravi/tea.txt
git -C ../ravi add tea.txt
git -C ../ravi commit -qm "Add tea price"
git -C ../ravi push -q

git pull`,
      output: `From C:/work/server
   0674652..5204b30  main       -> origin/main
Updating 0674652..5204b30
Fast-forward
 tea.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 tea.txt`,
    },
    { type: 'h', text: { en: 'Example 2: Nothing new', gu: 'ઉદાહરણ 2: કંઈ નવું નથી' } },
    {
      type: 'p',
      text: { en: 'Running it again is harmless.', gu: 'ફરી ચલાવવાથી કોઈ નુકસાન નથી.' },
    },
    {
      type: 'code',
      code: `git pull`,
      output: `Already up to date.`,
    },
    { type: 'h', text: { en: 'Example 3: Both sides changed', gu: 'ઉદાહરણ 3: બંને બાજુ ફેરફાર' } },
    {
      type: 'p',
      text: { en: 'Both made a commit. If you have not chosen a method, Git stops and asks. `--no-rebase` means merge.', gu: 'બંનેએ commit કર્યું છે. તમે રીત પસંદ ન કરી હોય તો Git અટકીને પૂછે છે. `--no-rebase` એટલે merge.' },
    },
    {
      type: 'code',
      code: `echo "Coffee 30" > ../ravi/coffee.txt
git -C ../ravi add coffee.txt
git -C ../ravi commit -qm "Add coffee price"
git -C ../ravi push -q
echo "Juice 40" > juice.txt
git add juice.txt
git commit -qm "Add juice price"

git pull
git pull --no-rebase --no-edit
git log --oneline --graph -4`,
      output: `From C:/work/server
   5204b30..beb6174  main       -> origin/main
hint: You have divergent branches and need to specify how to reconcile them.
hint: You can do so by running one of the following commands sometime before
hint: your next pull:
hint:
hint:   git config pull.rebase false  # merge
hint:   git config pull.rebase true   # rebase
hint:   git config pull.ff only       # fast-forward only
hint:
hint: You can replace "git config" with "git config --global" to set a default
hint: preference for all repositories. You can also pass --rebase, --no-rebase,
hint: or --ff-only on the command line to override the configured default per
hint: invocation.
fatal: Need to specify how to reconcile divergent branches.
Merge made by the 'ort' strategy.
 coffee.txt | 1 +
 1 file changed, 1 insertion(+)
 create mode 100644 coffee.txt
*   8cdd2eb Merge branch 'main' of C:/work/server
|\\
| * beb6174 Add coffee price
* | 07883b2 Add juice price
|/
* 5204b30 Add tea price`,
    },
    {
      type: 'p',
      text: { en: 'Save your choice with `git config pull.rebase false` (or `true`) and Git stops asking.', gu: 'તમારી પસંદગી `git config pull.rebase false` (અથવા `true`) થી સાચવો એટલે Git પૂછવાનું બંધ કરે છે.' },
    },
    { type: 'h', text: { en: 'Example 4: Pull with rebase', gu: 'ઉદાહરણ 4: Rebase સાથે pull' } },
    {
      type: 'p',
      text: { en: 'Rebase keeps the history in one straight line, without an extra merge commit.', gu: 'Rebase વધારાના merge commit વગર ઇતિહાસને સીધી એક line માં રાખે છે.' },
    },
    {
      type: 'code',
      code: `git push -q
git -C ../ravi pull -q --ff-only
echo "Lassi 35" > ../ravi/lassi.txt
git -C ../ravi add lassi.txt
git -C ../ravi commit -qm "Add lassi price"
git -C ../ravi push -q
echo "Soda 15" > soda.txt
git add soda.txt
git commit -qm "Add soda price"

git pull --rebase
git log --oneline --graph -2`,
      output: `From C:/work/server
   8cdd2eb..b8dab6f  main       -> origin/main
Successfully rebased and updated refs/heads/main.
* 8838880 Add soda price
* b8dab6f Add lassi price`,
    },
    { type: 'h', text: { en: 'Example 5: Resolve a conflict', gu: 'ઉદાહરણ 5: Conflict ઉકેલો' } },
    {
      type: 'p',
      text: { en: 'Both changed the same line. Git marks the file, you write the correct version, stage it and commit.', gu: 'બંનેએ એક જ line બદલી છે. Git file માં નિશાની કરે છે, તમે સાચું version લખો, stage કરો અને commit કરો.' },
    },
    {
      type: 'code',
      code: `git push -q
git -C ../ravi pull -q --ff-only
echo "title=Ravi Cafe" > ../ravi/menu.txt
git -C ../ravi commit -qam "Rename menu"
git -C ../ravi push -q
echo "title=Asha Cafe" > menu.txt
git commit -qam "Set cafe title"

git pull --no-rebase
cat menu.txt

echo "title=Asha and Ravi Cafe" > menu.txt
git add menu.txt
git commit -m "Merge and agree on the title"
git status -sb`,
      output: `From C:/work/server
   8838880..74b47ad  main       -> origin/main
Auto-merging menu.txt
CONFLICT (content): Merge conflict in menu.txt
Automatic merge failed; fix conflicts and then commit the result.
<<<<<<< HEAD
title=Asha Cafe
=======
title=Ravi Cafe
>>>>>>> 74b47ad0fae0374e13801d43725c0ed272165e51
[main 5ff4084] Merge and agree on the title
## main...origin/main [ahead 2]`,
    },
    {
      type: 'p',
      text: { en: 'Between `<<<<<<< HEAD` and `=======` is your line. Below it, up to `>>>>>>>`, is the incoming line.', gu: '`<<<<<<< HEAD` અને `=======` વચ્ચે તમારી line છે. તેની નીચે `>>>>>>>` સુધી આવેલી line બહારથી આવી છે.' },
    },
    {
      type: 'tip',
      text: { en: 'Small commits and frequent pulls keep conflicts small.', gu: 'નાનાં commits અને વારંવાર pull કરવાથી conflict નાના રહે છે.' },
    },
  ],
  questions: [],
};

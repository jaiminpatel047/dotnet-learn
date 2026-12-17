import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-fetch',
  title: { en: 'git fetch', gu: 'git fetch' },
  summary: { en: 'Download news from the remote without changing your own files.', gu: 'તમારી files બદલ્યા વગર remote ના નવા સમાચાર download કરો.' },
  difficulty: 'Medium',
  minutes: 12,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: { en: '`git fetch` downloads new commits and branches from the remote. Your current branch and your files stay exactly as they were.', gu: '`git fetch` remote માંથી નવા commits અને branches download કરે છે. તમારી હાલની branch અને files જેમ હતી તેમ જ રહે છે.' },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: { en: 'It lets you look before you join. You can read what others did and then decide when to merge.', gu: 'જોડતાં પહેલાં જોવાની તક આપે છે. બીજાએ શું કર્યું તે વાંચો અને પછી નક્કી કરો કે ક્યારે merge કરવું.' },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: { en: 'Fetch is collecting the new letters from the post box and reading them. Pull is also acting on those letters straight away.', gu: 'Fetch એટલે ટપાલપેટીમાંથી નવા પત્રો લાવીને વાંચવા. Pull એટલે તે પત્રો પર તરત અમલ પણ કરવો.' },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: { en: 'Fetch updates **remote-tracking branches** such as `origin/main`. They are Git\'s memory of where the server was at the last contact. Your own `main` is separate.', gu: 'Fetch `origin/main` જેવી **remote-tracking branches** ને update કરે છે. છેલ્લા સંપર્ક વખતે server ક્યાં હતું તેની તે Git ની યાદ છે. તમારી પોતાની `main` અલગ છે.' },
    },
    {
      type: 'code',
      code: `server main     --git fetch-->   origin/main   (only this moves)
origin/main     --git merge-->   main          (your files change now)`,
    },
    {
      type: 'table',
      head: [{ en: 'Command', gu: 'Command' }, { en: 'Downloads', gu: 'Download કરે' }, { en: 'Changes your files', gu: 'Files બદલે' }],
      rows: [
        [{ en: '`git fetch`', gu: '`git fetch`' }, { en: 'Yes', gu: 'હા' }, { en: 'No', gu: 'ના' }],
        [{ en: '`git pull`', gu: '`git pull`' }, { en: 'Yes', gu: 'હા' }, { en: 'Yes', gu: 'હા' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Expecting new files to appear after `fetch`. They appear only after merge, rebase or pull.', gu: '`fetch` પછી નવી files દેખાશે એમ માનવું. Merge, rebase અથવા pull પછી જ દેખાય છે.' },
        { en: 'Trusting "up to date" in `git status` without fetching. It compares with the last fetched state.', gu: 'Fetch કર્યા વગર `git status` ના "up to date" પર ભરોસો કરવો. તે છેલ્લે fetch થયેલી સ્થિતિ સાથે સરખાવે છે.' },
        { en: 'Letting deleted server branches pile up in your list. Use `--prune`.', gu: 'Server પરથી delete થયેલી branches યાદીમાં જમા થવા દેવી. `--prune` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Fetch the news', gu: 'ઉદાહરણ 1: નવા સમાચાર fetch કરો' } },
    {
      type: 'p',
      text: { en: 'Asha and Ravi have each cloned the same server, and we are in Asha\'s copy. Ravi has pushed two commits. Before fetching, Asha\'s Git does not know about them.', gu: 'Asha અને Ravi બંનેએ એક જ server clone કર્યું છે, અને આપણે Asha ની copy માં છીએ. Ravi એ બે commits push કર્યા છે. Fetch પહેલાં Asha ના Git ને તેની ખબર નથી.' },
    },
    {
      type: 'code',
      code: `git status -sb
git fetch
git status -sb
ls`,
      output: `## main...origin/main
From C:/work/server
   0674652..beb6174  main       -> origin/main
## main...origin/main [behind 2]
menu.txt`,
    },
    {
      type: 'p',
      text: { en: 'Now status says `behind 2`, yet the folder still has only `menu.txt`.', gu: 'હવે status `behind 2` કહે છે, છતાં folder માં હજી ફક્ત `menu.txt` છે.' },
    },
    { type: 'h', text: { en: 'Example 2: Read the incoming commits', gu: 'ઉદાહરણ 2: આવનારા commits વાંચો' } },
    {
      type: 'p',
      text: { en: '`main..origin/main` means: commits that `origin/main` has and `main` does not.', gu: '`main..origin/main` એટલે: `origin/main` માં છે પણ `main` માં નથી તેવા commits.' },
    },
    {
      type: 'code',
      code: `git log --oneline main..origin/main
git diff --stat main origin/main`,
      output: `beb6174 Add coffee price
5204b30 Add tea price
 coffee.txt | 1 +
 tea.txt    | 1 +
 2 files changed, 2 insertions(+)`,
    },
    { type: 'h', text: { en: 'Example 3: Join when you are ready', gu: 'ઉદાહરણ 3: તૈયાર હો ત્યારે જોડો' } },
    {
      type: 'p',
      text: { en: '`--ff-only` moves your branch forward and refuses if a real merge would be needed.', gu: '`--ff-only` branch ને સીધી આગળ ખસેડે છે, અને ખરેખર merge ની જરૂર હોય તો ના પાડે છે.' },
    },
    {
      type: 'code',
      code: `git merge --ff-only origin/main
ls`,
      output: `Updating 0674652..beb6174
Fast-forward
 coffee.txt | 1 +
 tea.txt    | 1 +
 2 files changed, 2 insertions(+)
 create mode 100644 coffee.txt
 create mode 100644 tea.txt
coffee.txt
menu.txt
tea.txt`,
    },
    { type: 'h', text: { en: 'Example 4: Clean up deleted branches', gu: 'ઉદાહરણ 4: Delete થયેલી branches સાફ કરો' } },
    {
      type: 'p',
      text: { en: 'Ravi deletes an old branch on the server. A normal fetch keeps your stale reference; `--prune` removes it.', gu: 'Ravi server પરથી જૂની branch delete કરે છે. સામાન્ય fetch તમારી જૂની નોંધ રાખે છે; `--prune` તેને કાઢે છે.' },
    },
    {
      type: 'code',
      code: `git -C ../ravi push -q origin --delete old-banner
git fetch
git branch -r
git fetch --prune
git branch -r`,
      output: `  origin/HEAD -> origin/main
  origin/main
  origin/old-banner
From C:/work/server
 - [deleted]         (none)     -> origin/old-banner
  origin/HEAD -> origin/main
  origin/main`,
    },
    { type: 'h', text: { en: 'Example 5: Review a teammate\'s branch', gu: 'ઉદાહરણ 5: સાથીની branch review કરો' } },
    {
      type: 'p',
      text: { en: 'A realistic review: fetch, see the new branch and read its changes, all without leaving your own work.', gu: 'સાચું review: fetch કરો, નવી branch જુઓ અને તેના ફેરફાર વાંચો, તમારું કામ છોડ્યા વગર.' },
    },
    {
      type: 'code',
      code: `git -C ../ravi switch -qc feature/discount
echo "Festival discount 10%" > ../ravi/discount.txt
git -C ../ravi add discount.txt
git -C ../ravi commit -qm "Add festival discount"
git -C ../ravi push -q origin feature/discount

git fetch origin
git log --oneline main..origin/feature/discount
git show origin/feature/discount:discount.txt
git branch --show-current`,
      output: `From C:/work/server
 * [new branch]      feature/discount -> origin/feature/discount
52880ed Add festival discount
Festival discount 10%
main`,
    },
    {
      type: 'tip',
      text: { en: '`git fetch` does not touch your files or your branches, so when in doubt, fetch first and look.', gu: '`git fetch` તમારી files કે branches ને અડતું નથી, એટલે શંકા હોય તો પહેલાં fetch કરીને જુઓ.' },
    },
  ],
  questions: [],
};

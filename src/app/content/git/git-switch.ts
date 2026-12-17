import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-switch',
  title: { en: 'git switch', gu: 'git switch' },
  summary: { en: 'Move from one branch to another and update your files to match.', gu: 'એક branch થી બીજી branch પર જાઓ અને files તે પ્રમાણે બદલો.' },
  difficulty: 'Easy',
  minutes: 12,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: { en: '`git switch` changes the branch you are working on. Git updates the files in your folder to match that branch.', gu: '`git switch` તમે જે branch પર કામ કરો છો તે બદલે છે. Git તમારા folder ની files ને તે branch પ્રમાણે ગોઠવે છે.' },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: { en: 'You are building a feature and an urgent bug arrives. Switch to another branch, fix it, and switch back. `git switch` was added to newer Git for just this job; `git checkout` is the older command that does this and more.', gu: 'તમે feature બનાવો છો અને તાત્કાલિક bug આવે છે. બીજી branch પર જાઓ, સુધારો અને પાછા આવો. `git switch` ફક્ત આ કામ માટે નવા Git માં ઉમેરાયું છે; `git checkout` જૂનો command છે જે આ ઉપરાંત બીજું પણ કરે છે.' },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: { en: 'Like changing the channel on a TV. The screen shows something else, and the first channel is still there when you go back.', gu: 'TV ની channel બદલવા જેવું. Screen પર બીજું દેખાય છે, અને પાછા ફરો ત્યારે પહેલી channel ત્યાં જ હોય છે.' },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: { en: 'Git moves `HEAD` to the other branch and rewrites only the files that differ. Uncommitted edits travel with you if they do not clash; otherwise Git stops and keeps them safe.', gu: 'Git `HEAD` ને બીજી branch પર ખસેડે છે અને ફક્ત અલગ હોય તે files બદલે છે. Uncommitted ફેરફાર ટકરાતા ન હોય તો તમારી સાથે આવે છે; નહીં તો Git અટકીને તેમને સલામત રાખે છે.' },
    },
    {
      type: 'table',
      head: [{ en: 'Command', gu: 'Command' }, { en: 'Meaning', gu: 'અર્થ' }],
      rows: [
        [{ en: '`git switch name`', gu: '`git switch name`' }, { en: 'Go to an existing branch', gu: 'હાલની branch પર જાઓ' }],
        [{ en: '`git switch -c name`', gu: '`git switch -c name`' }, { en: 'Create a branch and go to it', gu: 'Branch બનાવીને ત્યાં જાઓ' }],
        [{ en: '`git switch -`', gu: '`git switch -`' }, { en: 'Go back to the previous branch', gu: 'પહેલાંની branch પર પાછા જાઓ' }],
        [{ en: '`git switch --detach id`', gu: '`git switch --detach id`' }, { en: 'Look at an old commit', gu: 'જૂનું commit જુઓ' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Switching with half-finished work and being surprised that it came along.', gu: 'અધૂરા કામ સાથે switch કરવું અને તે સાથે આવ્યું જોઈને નવાઈ પામવી.' },
        { en: 'Using `git switch -f` or `--discard-changes`, which throws away your uncommitted edits.', gu: '`git switch -f` કે `--discard-changes` વાપરવું, જે તમારા uncommitted ફેરફાર ભૂંસી નાખે છે.' },
        { en: 'Committing in detached HEAD and then leaving without creating a branch.', gu: 'Detached HEAD માં commit કરીને branch બનાવ્યા વગર નીકળી જવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Go to an existing branch', gu: 'ઉદાહરણ 1: હાલની branch પર જાઓ' } },
    {
      type: 'p',
      text: { en: 'Our repository has `main` and `feature/gallery`, and we are on `main`. Give the name of a branch that already exists.', gu: 'આપણી repository માં `main` અને `feature/gallery` છે, અને આપણે `main` પર છીએ. પહેલેથી હોય તેવી branch નું નામ આપો.' },
    },
    {
      type: 'code',
      code: `git switch feature/gallery
git branch`,
      output: `Switched to branch 'feature/gallery'
* feature/gallery
  main`,
    },
    { type: 'h', text: { en: 'Example 2: Create and switch in one step', gu: 'ઉદાહરણ 2: એક જ પગલામાં બનાવો અને જાઓ' } },
    {
      type: 'p',
      text: { en: '`-c` means create.', gu: '`-c` એટલે create.' },
    },
    {
      type: 'code',
      code: `git switch -c feature/contact
echo "Contact us" > contact.txt
git add contact.txt
git commit -qm "Add contact page"
ls`,
      output: `Switched to a new branch 'feature/contact'
contact.txt
index.txt`,
    },
    { type: 'h', text: { en: 'Example 3: Jump back and forth', gu: 'ઉદાહરણ 3: આગળ પાછળ જાઓ' } },
    {
      type: 'p',
      text: { en: 'Watch `contact.txt` disappear and return. It is safe inside its branch. `-` means the previous branch.', gu: '`contact.txt` ગાયબ થઈને પાછી આવે છે તે જુઓ. તે પોતાની branch માં સલામત છે. `-` એટલે પહેલાંની branch.' },
    },
    {
      type: 'code',
      code: `git switch main
ls
git switch -
ls`,
      output: `Switched to branch 'main'
index.txt
Switched to branch 'feature/contact'
contact.txt
index.txt`,
    },
    { type: 'h', text: { en: 'Example 4: Uncommitted changes', gu: 'ઉદાહરણ 4: Uncommitted ફેરફાર' } },
    {
      type: 'p',
      text: { en: 'A new line in `index.txt` can travel to another branch when that file is the same there. When the file differs, Git refuses.', gu: 'બીજી branch માં `index.txt` સરખી હોય તો તેમાં ઉમેરેલી નવી line સાથે જાય છે. File અલગ હોય તો Git ના પાડે છે.' },
    },
    {
      type: 'code',
      code: `echo "Draft line" >> index.txt
git switch main
git restore index.txt

git switch -q -c redesign
echo "New welcome" > index.txt
git commit -qam "Redesign home"
git switch -q main
echo "Draft line" >> index.txt
git switch redesign`,
      output: `Switched to branch 'main'
M	index.txt
error: Your local changes to the following files would be overwritten by checkout:
	index.txt
Please commit your changes or stash them before you switch branches.
Aborting`,
    },
    {
      type: 'p',
      text: { en: 'Commit the change, or put it aside with `git stash`, and then switch.', gu: 'ફેરફાર commit કરો, અથવા `git stash` થી બાજુ પર મૂકો, પછી switch કરો.' },
    },
    { type: 'h', text: { en: 'Example 5: A teammate\'s branch and an old commit', gu: 'ઉદાહરણ 5: સાથીની branch અને જૂનું commit' } },
    {
      type: 'p',
      text: { en: 'We set up a small server that has a branch we do not have locally. Switching to its name creates a local branch that tracks it. `--detach` then visits another commit without a branch.', gu: 'એક નાનું server બનાવીએ જેમાં એવી branch છે જે આપણી પાસે local નથી. તેના નામ પર switch કરવાથી તેને track કરતી local branch બને છે. પછી `--detach` થી branch વગર બીજા commit પર જઈએ.' },
    },
    {
      type: 'code',
      code: `git restore index.txt
git init -q --bare ../server.git
git remote add origin ../server.git
git push -q origin main redesign:review/redesign
git fetch -q

git switch review/redesign
git switch --detach main
git switch -c from-old-point`,
      output: `Switched to a new branch 'review/redesign'
branch 'review/redesign' set up to track 'origin/review/redesign'.
HEAD is now at 805e98b Add home page
Switched to a new branch 'from-old-point'`,
    },
    {
      type: 'p',
      text: { en: 'In **detached HEAD** you are not on any branch. `git switch -c` gives that place a name so new commits are not lost.', gu: '**Detached HEAD** માં તમે કોઈ branch પર નથી. `git switch -c` તે જગ્યાને નામ આપે છે જેથી નવા commits ગુમાય નહીં.' },
    },
    {
      type: 'tip',
      text: { en: 'Read the message after a failed switch. It names the files that block you.', gu: 'Switch નિષ્ફળ જાય તો message વાંચો. કઈ files અટકાવે છે તે તેમાં લખેલું હોય છે.' },
    },
  ],
  questions: [],
};

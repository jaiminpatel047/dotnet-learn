import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-checkout',
  title: { en: 'git checkout', gu: 'git checkout' },
  summary: {
    en: 'The older all-in-one command to move between branches and commits, and to bring back files.',
    gu: 'Branches અને commits વચ્ચે ફરવા તથા files પાછી લાવવા માટેનો જૂનો, બધું-એકમાં command.',
  },
  difficulty: 'Medium',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`git checkout` changes what you see in your folder. It can move you to another **branch**, to an old **commit**, or replace a **file** with an earlier copy of it.',
        gu: '`git checkout` તમારા folder માં દેખાતી વસ્તુ બદલે છે. તે તમને બીજી **branch** પર કે જૂના **commit** પર લઈ જઈ શકે છે, અથવા કોઈ **file** ને તેની પહેલાંની નકલથી બદલી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need to know it', gu: 'તે જાણવું કેમ જરૂરી છે' } },
    {
      type: 'p',
      text: {
        en: 'Because one command did two very different jobs, Git 2.23 added two clearer commands: `git switch` for branches and `git restore` for files. `checkout` still works, and you will see it in old guides, scripts and on your team mates\' screens.',
        gu: 'એક જ command બે સાવ જુદાં કામ કરતો હતો, તેથી Git 2.23 માં બે સ્પષ્ટ commands ઉમેરાયા: branches માટે `git switch` અને files માટે `git restore`. `checkout` હજી પણ ચાલે છે, અને જૂની guides, scripts અને ટીમના લોકોના screen પર તે દેખાશે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a photo album of your house. You can walk into another room (branch), look at an old photo of the whole house (commit), or take just one old item from a photo and put it back on the table (file).',
        gu: 'તમારા ઘરનો photo album વિચારો. તમે બીજા રૂમમાં જઈ શકો (branch), આખા ઘરનો જૂનો photo જોઈ શકો (commit), અથવા photo માંથી ફક્ત એક જૂની વસ્તુ પાછી ટેબલ પર મૂકી શકો (file).',
      },
    },
    { type: 'h', text: { en: 'Old and new commands', gu: 'જૂના અને નવા commands' } },
    {
      type: 'table',
      head: [
        { en: 'Job', gu: 'કામ' },
        { en: 'With checkout', gu: 'checkout સાથે' },
        { en: 'Newer command', gu: 'નવો command' },
      ],
      rows: [
        [{ en: 'Go to a branch', gu: 'Branch પર જવું' }, { en: '`git checkout dev`', gu: '`git checkout dev`' }, { en: '`git switch dev`', gu: '`git switch dev`' }],
        [{ en: 'Create and go', gu: 'બનાવીને જવું' }, { en: '`git checkout -b dev`', gu: '`git checkout -b dev`' }, { en: '`git switch -c dev`', gu: '`git switch -c dev`' }],
        [{ en: 'Discard file edits', gu: 'File ના ફેરફાર કાઢવા' }, { en: '`git checkout -- a.txt`', gu: '`git checkout -- a.txt`' }, { en: '`git restore a.txt`', gu: '`git restore a.txt`' }],
        [{ en: 'Visit a commit', gu: 'Commit જોવા જવું' }, { en: '`git checkout abc1234`', gu: '`git checkout abc1234`' }, { en: '`git switch --detach abc1234`', gu: '`git switch --detach abc1234`' }],
      ],
    },
    { type: 'h', text: { en: 'What HEAD means', gu: 'HEAD એટલે શું' } },
    {
      type: 'p',
      text: {
        en: '**HEAD** is Git\'s "you are here" pointer. Usually it points to a branch. If you check out a commit directly, HEAD points to that commit and no branch. This is called **detached HEAD**. New commits made there can get lost when you leave, unless you create a branch for them.',
        gu: '**HEAD** એ Git નું "તમે અહીં છો" દર્શાવતું pointer છે. સામાન્ય રીતે તે કોઈ branch તરફ હોય છે. સીધો commit checkout કરો તો HEAD તે commit તરફ જાય છે, કોઈ branch તરફ નહીં. તેને **detached HEAD** કહે છે. ત્યાં કરેલા નવા commits માટે branch ન બનાવો તો બહાર નીકળ્યા પછી તે ખોવાઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '`git checkout -- file` throws away your uncommitted edits **for ever**. Git never saved them, so it cannot bring them back.', gu: '`git checkout -- file` તમારા commit ન કરેલા ફેરફાર **કાયમ માટે** કાઢી નાખે છે. Git એ તે સાચવ્યા જ નથી, એટલે પાછા લાવી શકતું નથી.' },
        { en: 'A branch and a file with the same name confuse Git. Put `--` before file names.', gu: 'એક જ નામની branch અને file હોય તો Git ગૂંચવાય છે. File નામ પહેલાં `--` મૂકો.' },
        { en: 'Committing in detached HEAD and then leaving. Run `git switch -c new-name` first to keep the work.', gu: 'Detached HEAD માં commit કરીને નીકળી જવું. કામ બચાવવા પહેલાં `git switch -c new-name` ચલાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Move to another branch', gu: 'ઉદાહરણ 1: બીજી branch પર જાઓ' } },
    {
      type: 'p',
      text: {
        en: 'Our repository has two branches, `main` and `feature`. We are on `main`.',
        gu: 'આપણી repository માં `main` અને `feature` બે branches છે. આપણે `main` પર છીએ.',
      },
    },
    {
      type: 'code',
      code: `git checkout feature
git branch`,
      output: `Switched to branch 'feature'
* feature
  main`,
    },
    {
      type: 'p',
      text: {
        en: 'The `*` marks the branch you are on now.',
        gu: '`*` બતાવે છે કે તમે અત્યારે કઈ branch પર છો.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Create a branch and move to it', gu: 'ઉદાહરણ 2: Branch બનાવો અને તેના પર જાઓ' } },
    {
      type: 'p',
      text: {
        en: 'The `-b` option does two steps in one: create the branch from where you are, then switch to it.',
        gu: '`-b` option બે કામ એકસાથે કરે છે: તમે જ્યાં છો ત્યાંથી branch બનાવે, પછી તેના પર લઈ જાય.',
      },
    },
    {
      type: 'code',
      code: `git checkout -b bugfix/login
git branch`,
      output: `Switched to a new branch 'bugfix/login'
* bugfix/login
  main`,
    },
    { type: 'h', text: { en: 'Example 3: Throw away edits in one file', gu: 'ઉદાહરણ 3: એક file ના ફેરફાર કાઢી નાખો' } },
    {
      type: 'p',
      text: {
        en: 'We added a wrong line to `app.txt` and did not commit it. Look first, then discard.',
        gu: 'આપણે `app.txt` માં ખોટી line ઉમેરી છે અને commit કર્યું નથી. પહેલાં જુઓ, પછી કાઢો.',
      },
    },
    {
      type: 'code',
      code: `git status --short
cat app.txt
git checkout -- app.txt
echo "--- after ---"
cat app.txt`,
      output: ` M app.txt
Hello
oops, wrong line
--- after ---
Hello`,
    },
    {
      type: 'p',
      text: {
        en: 'The wrong line is gone and cannot be recovered. That is why we looked at it first.',
        gu: 'ખોટી line જતી રહી અને પાછી મળી શકે નહીં. એટલે જ આપણે પહેલાં તે જોઈ.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Visit an old commit', gu: 'ઉદાહરણ 4: જૂના commit પર ફરવા જાઓ' } },
    {
      type: 'p',
      text: {
        en: '`HEAD~1` means "one commit before where I am". We read the old price, then `git checkout -` takes us back to where we came from.',
        gu: '`HEAD~1` એટલે "હું છું ત્યાંથી એક commit પહેલાં". આપણે જૂની price વાંચીએ છીએ, પછી `git checkout -` આપણને જ્યાંથી આવ્યા ત્યાં પાછા લાવે છે.',
      },
    },
    {
      type: 'code',
      code: `git checkout --detach HEAD~1
cat price.txt
git branch
git checkout -
cat price.txt`,
      output: `HEAD is now at 125095e Set price to 100
price=100
* (HEAD detached at 125095e)
  main
Previous HEAD position was 125095e Set price to 100
Switched to branch 'main'
price=120`,
    },
    {
      type: 'p',
      text: {
        en: 'Your hash (the short code like `a1b2c3d`) will be different from ours. That is normal.',
        gu: 'તમારો hash (`a1b2c3d` જેવો ટૂંકો code) અમારાથી જુદો હશે. તે સામાન્ય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Take one file from another branch', gu: 'ઉદાહરણ 5: બીજી branch માંથી એક file લાવો' } },
    {
      type: 'p',
      text: {
        en: 'The `feature` branch has a new theme you want now, but the rest of its work is not ready. Copy only `config.txt` into `main`.',
        gu: '`feature` branch માં નવી theme છે જે તમને હમણાં જોઈએ છે, પણ તેનું બાકીનું કામ તૈયાર નથી. ફક્ત `config.txt` ને `main` માં લાવો.',
      },
    },
    {
      type: 'code',
      code: `git checkout feature -- config.txt
git status --short
cat config.txt
git commit -q -m "Use dark theme"
git log --oneline`,
      output: `M  config.txt
theme=dark
cade9e2 Use dark theme
7e7b216 Add app and config`,
    },
    {
      type: 'list',
      items: [
        { en: '`M` in the first column means the change is already **staged**, ready to commit.', gu: 'પહેલા column માં `M` એટલે ફેરફાર પહેલેથી **staged** છે, commit માટે તૈયાર.' },
        { en: 'The file is overwritten on your current branch, so check that you have no unsaved edits in it.', gu: 'તમારી હાલની branch ની file ઉપર લખાઈ જાય છે, એટલે ખાતરી કરો કે તેમાં commit વગરના ફેરફાર નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'For daily work prefer `git switch` and `git restore`. Their names tell you exactly what will happen.',
        gu: 'રોજના કામમાં `git switch` અને `git restore` વાપરો. તેમનાં નામ જ કહી દે છે કે શું થશે.',
      },
    },
  ],
  questions: [],
};

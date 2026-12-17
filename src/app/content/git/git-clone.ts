import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-clone',
  title: { en: 'git clone', gu: 'git clone' },
  summary: { en: 'Get a full copy of an existing repository, with its files and history.', gu: 'હાલની repository ની files અને ઇતિહાસ સાથેની પૂરી copy મેળવો.' },
  difficulty: 'Easy',
  minutes: 12,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: { en: '`git clone` copies a repository from another place (usually a server such as GitHub) to your computer. You get the files, the commits and the branches.', gu: '`git clone` બીજી જગ્યાએથી (સામાન્ય રીતે GitHub જેવા server પરથી) repository ને તમારા computer પર copy કરે છે. તમને files, commits અને branches મળે છે.' },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: { en: 'When you join a team, the project already exists. Downloading a zip gives you only the files. Cloning also gives you the history and a link back to the server, so you can send and receive changes.', gu: 'તમે team માં જોડાઓ ત્યારે project પહેલેથી હોય છે. Zip download કરવાથી ફક્ત files મળે છે. Clone કરવાથી ઇતિહાસ અને server સાથેનું જોડાણ પણ મળે છે, એટલે તમે ફેરફાર મોકલી અને મેળવી શકો છો.' },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: { en: 'A zip download is like a photocopy of the last page of a notebook. A clone is a copy of the whole notebook, and it remembers where the original is kept.', gu: 'Zip download એટલે notebook ના છેલ્લા પાનાની photocopy. Clone એટલે આખી notebook ની copy, જે એ પણ યાદ રાખે છે કે અસલ ક્યાં રાખી છે.' },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Git creates a new folder and a `.git` inside it.', gu: 'Git નવું folder અને તેની અંદર `.git` બનાવે છે.' },
        { en: 'It downloads the history.', gu: 'તે ઇતિહાસ download કરે છે.' },
        { en: 'It saves the source address under the short name `origin`.', gu: 'તે source નું address `origin` એવા ટૂંકા નામથી સાચવે છે.' },
        { en: 'It checks out the default branch so you can see the files.', gu: 'તે default branch ખોલે છે જેથી તમે files જોઈ શકો.' },
      ],
    },
    { type: 'h', text: { en: 'Kinds of addresses', gu: 'Address ના પ્રકાર' } },
    {
      type: 'table',
      head: [{ en: 'Address', gu: 'Address' }, { en: 'When it is used', gu: 'ક્યારે વપરાય' }],
      rows: [
        [{ en: '`https://example.com/team/shop.git`', gu: '`https://example.com/team/shop.git`' }, { en: 'HTTPS, asks you to sign in for private repos', gu: 'HTTPS, private repo માટે sign in માગે છે' }],
        [{ en: '`git@example.com:team/shop.git`', gu: '`git@example.com:team/shop.git`' }, { en: 'SSH, uses a key pair', gu: 'SSH, key pair વાપરે છે' }],
        [{ en: '`../server/shop.git`', gu: '`../server/shop.git`' }, { en: 'A folder on your own computer', gu: 'તમારા computer પરનું folder' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'In the examples the "server" is a folder, so you can practise without internet. A **bare** repository (`shop.git`) holds only history, with no files to edit, and is used as a shared copy.', gu: 'ઉદાહરણોમાં "server" એક folder છે, એટલે internet વગર practice થઈ શકે. **Bare** repository (`shop.git`) માં ફક્ત ઇતિહાસ હોય છે, edit કરવાની files નહીં, અને તે સહિયારી copy તરીકે વપરાય છે.' },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running `git init` first and then cloning. Clone does everything by itself.', gu: 'પહેલાં `git init` કરીને પછી clone કરવું. Clone બધું જાતે જ કરે છે.' },
        { en: 'Forgetting `cd` into the new folder before running other commands.', gu: 'બીજા commands ચલાવતાં પહેલાં નવા folder માં `cd` કરવાનું ભૂલવું.' },
        { en: 'Putting a password or token inside the address. It gets saved in `.git/config`.', gu: 'Address માં password કે token લખવો. તે `.git/config` માં સચવાઈ જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Clone a repository', gu: 'ઉદાહરણ 1: Repository clone કરો' } },
    {
      type: 'p',
      text: { en: 'The folder name comes from the address: `shop.git` becomes `shop`.', gu: 'Folder નું નામ address પરથી આવે છે: `shop.git` માંથી `shop` બને છે.' },
    },
    {
      type: 'code',
      code: `git clone server/shop.git
ls shop`,
      output: `Cloning into 'shop'...
done.
README.md
products.txt`,
    },
    { type: 'h', text: { en: 'Example 2: Choose the folder name', gu: 'ઉદાહરણ 2: Folder નું નામ પસંદ કરો' } },
    {
      type: 'p',
      text: { en: 'Give a second argument to use another folder name.', gu: 'બીજું folder નામ વાપરવું હોય તો બીજો argument આપો.' },
    },
    {
      type: 'code',
      code: `git clone server/shop.git my-shop
ls`,
      output: `Cloning into 'my-shop'...
done.
my-shop
server
shop`,
    },
    { type: 'h', text: { en: 'Example 3: See what you received', gu: 'ઉદાહરણ 3: શું મળ્યું તે જુઓ' } },
    {
      type: 'p',
      text: { en: 'The history, the remote called `origin` and the branches of the server are all there.', gu: 'ઇતિહાસ, `origin` નામનું remote અને server ની branches બધું હાજર છે.' },
    },
    {
      type: 'code',
      code: `cd my-shop
git log --oneline
git remote -v
git branch -a`,
      output: `cc66264 Add product list
a4d373e Add README
origin	C:/work/server/shop.git (fetch)
origin	C:/work/server/shop.git (push)
* main
  remotes/origin/HEAD -> origin/main
  remotes/origin/feature/cart
  remotes/origin/main`,
    },
    {
      type: 'p',
      text: { en: '`remotes/origin/feature/cart` was downloaded, but you do not have a local branch for it yet. `git switch feature/cart` creates one.', gu: '`remotes/origin/feature/cart` download થઈ ગઈ છે, પણ તેની local branch હજી નથી. `git switch feature/cart` તે બનાવી આપે છે.' },
    },
    { type: 'h', text: { en: 'Example 4: Start on another branch', gu: 'ઉદાહરણ 4: બીજી branch થી શરૂ કરો' } },
    {
      type: 'p',
      text: { en: '`-b` opens the branch you name right after cloning.', gu: '`-b` clone પછી તરત તમે કહેલી branch ખોલે છે.' },
    },
    {
      type: 'code',
      code: `cd ..
git clone -b feature/cart server/shop.git cart-work
cd cart-work
git branch
ls`,
      output: `Cloning into 'cart-work'...
done.
* feature/cart
README.md
cart.txt
products.txt`,
    },
    { type: 'h', text: { en: 'Example 5: Shallow clone for a quick build', gu: 'ઉદાહરણ 5: ઝડપી build માટે shallow clone' } },
    {
      type: 'p',
      text: { en: 'A build server often needs only the latest code. `--depth 1` downloads just the newest commit. It works with a URL, so for a folder we use `file://`.', gu: 'Build server ને ઘણી વાર ફક્ત નવો code જોઈએ. `--depth 1` માત્ર સૌથી નવું commit download કરે છે. તે URL સાથે કામ કરે છે, એટલે folder માટે `file://` વાપરીએ છીએ.' },
    },
    {
      type: 'code',
      code: `cd ..
git clone --depth 1 "file://$PWD/server/shop.git" build-copy
cd build-copy
git log --oneline
git rev-parse --is-shallow-repository`,
      output: `Cloning into 'build-copy'...
cc66264 Add product list
true`,
    },
    {
      type: 'tip',
      text: { en: 'Avoid a shallow clone for daily development. Old history is missing until you run `git fetch --unshallow`.', gu: 'રોજના development માટે shallow clone ટાળો. `git fetch --unshallow` ન ચલાવો ત્યાં સુધી જૂનો ઇતિહાસ હોતો નથી.' },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-init',
  title: { en: 'git init', gu: 'git init' },
  summary: { en: 'Learn what Git is and turn any folder into a repository with one command.', gu: 'Git શું છે તે શીખો અને એક command થી કોઈ પણ folder ને repository બનાવો.' },
  difficulty: 'Easy',
  minutes: 12,
  blocks: [
    { type: 'h', text: { en: 'What is Git', gu: 'Git શું છે' } },
    {
      type: 'p',
      text: { en: '**Git** is a tool that remembers the history of your project. Every time you save a snapshot, Git records what changed, who changed it, when, and why.', gu: '**Git** એક એવું tool છે જે તમારા project નો ઇતિહાસ યાદ રાખે છે. તમે જ્યારે પણ snapshot સાચવો ત્યારે શું બદલાયું, કોણે, ક્યારે અને શા માટે બદલ્યું તે Git નોંધે છે.' },
    },
    {
      type: 'p',
      text: { en: 'A folder that Git is watching is called a **repository** (or **repo**). The command `git init` creates a new repository.', gu: 'Git જે folder પર નજર રાખે છે તેને **repository** (અથવા **repo**) કહે છે. `git init` command નવી repository બનાવે છે.' },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: { en: 'Without Git, people keep files like `report-final`, `report-final-2` and `report-really-final`. With Git there is one set of files, and every saved version is still available. Many people can also work on the same project without overwriting each other.', gu: 'Git વગર લોકો `report-final`, `report-final-2` અને `report-really-final` જેવી files રાખે છે. Git સાથે files નો એક જ સેટ હોય છે, અને સાચવેલું દરેક version પાછું મળી શકે છે. ઘણા લોકો એકબીજાનું કામ ભૂંસ્યા વગર એક જ project પર કામ પણ કરી શકે છે.' },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: { en: 'Think of a photo album of a house being built. Each photo shows the house on one day, with a short note below it. `git init` is buying the empty album and keeping it inside the house. No photo is taken yet.', gu: 'બંધાતા ઘરના photo album ની કલ્પના કરો. દરેક photo માં ઘર એક દિવસે કેવું હતું તે દેખાય છે અને નીચે ટૂંકી નોંધ હોય છે. `git init` એટલે ખાલી album ખરીદીને ઘરમાં મૂકવું. હજી એક પણ photo પાડ્યો નથી.' },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: { en: '`git init` creates a hidden folder named `.git` inside your project. All history and settings live there. Your own files are not touched. A change then travels through three places.', gu: '`git init` તમારા project ની અંદર `.git` નામનું છુપાયેલું folder બનાવે છે. બધો ઇતિહાસ અને settings તેમાં રહે છે. તમારી પોતાની files ને કંઈ થતું નથી. પછી દરેક ફેરફાર ત્રણ જગ્યાએથી પસાર થાય છે.' },
    },
    {
      type: 'code',
      code: `Working folder  --git add-->  Staging area  --git commit-->  Repository
(files you edit)              (next snapshot)                (saved history)`,
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Starting a new project on your computer.', gu: 'તમારા computer પર નવો project શરૂ કરો ત્યારે.' },
        { en: 'Adding version history to an old folder that never had Git.', gu: 'જેમાં ક્યારેય Git નહોતું તેવા જૂના folder માં version history ઉમેરવી હોય ત્યારે.' },
        { en: 'Not needed after `git clone`, because a clone is already a repository.', gu: '`git clone` પછી જરૂર નથી, કારણ કે clone પોતે જ repository હોય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running `git init` in your home folder or Desktop. Git then sees everything there as part of one project.', gu: 'Home folder અથવા Desktop માં `git init` ચલાવવું. પછી Git ત્યાંની બધી વસ્તુને એક project નો ભાગ ગણે છે.' },
        { en: 'Creating a repository inside another repository by accident. Run `git status` first to check.', gu: 'ભૂલથી એક repository ની અંદર બીજી repository બનાવવી. પહેલાં `git status` ચલાવીને તપાસો.' },
        { en: 'Deleting the `.git` folder. The files stay, but the whole history on this computer is gone.', gu: '`.git` folder delete કરવું. Files રહે છે, પણ આ computer પરનો આખો ઇતિહાસ જતો રહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Create your first repository', gu: 'ઉદાહરણ 1: પહેલી repository બનાવો' } },
    {
      type: 'p',
      text: { en: 'Make a new folder, go into it and run `git init`. The path in the output will be your own folder. We use `-b main` to name the first branch `main`.', gu: 'નવું folder બનાવો, તેમાં જાઓ અને `git init` ચલાવો. Output માં path તમારા પોતાના folder નો હશે. પહેલી branch નું નામ `main` રાખવા આપણે `-b main` વાપરીએ છીએ.' },
    },
    {
      type: 'code',
      code: `mkdir recipe-book
cd recipe-book
git init -b main`,
      output: `Initialized empty Git repository in C:/work/recipe-book/.git/`,
    },
    { type: 'h', text: { en: 'Example 2: Look inside .git', gu: 'ઉદાહરણ 2: .git ની અંદર જુઓ' } },
    {
      type: 'p',
      text: { en: '`ls -A` shows hidden items too. You never need to edit these files by hand.', gu: '`ls -A` છુપાયેલી વસ્તુઓ પણ બતાવે છે. આ files તમારે ક્યારેય હાથથી બદલવાની જરૂર નથી.' },
    },
    {
      type: 'code',
      code: `ls -A
ls .git
cat .git/HEAD`,
      output: `.git
HEAD
config
description
hooks
info
objects
refs
ref: refs/heads/main`,
    },
    {
      type: 'p',
      text: { en: '`HEAD` says which branch you are on. Here it points to `main`.', gu: 'તમે કઈ branch પર છો તે `HEAD` કહે છે. અહીં તે `main` તરફ છે.' },
    },
    { type: 'h', text: { en: 'Example 3: Tell Git who you are', gu: 'ઉદાહરણ 3: Git ને તમારી ઓળખ આપો' } },
    {
      type: 'p',
      text: { en: 'Every commit stores a name and email. Here we set them for this repository only. Add `--global` if you want one setting for all your repositories.', gu: 'દરેક commit માં નામ અને email સચવાય છે. અહીં તે ફક્ત આ repository માટે set કરીએ છીએ. બધી repository માટે એક જ setting જોઈએ તો `--global` ઉમેરો.' },
    },
    {
      type: 'code',
      code: `git config user.name "Asha Patel"
git config user.email "asha@example.com"

git config user.name
git config user.email`,
      output: `Asha Patel
asha@example.com`,
    },
    { type: 'h', text: { en: 'Example 4: Add Git to a folder that has files', gu: 'ઉદાહરણ 4: Files વાળા folder માં Git ઉમેરો' } },
    {
      type: 'p',
      text: { en: 'Files that already exist are not saved automatically. Git lists them as **untracked**, shown with `??`.', gu: 'પહેલેથી હાજર files આપોઆપ સચવાતી નથી. Git તેમને **untracked** તરીકે `??` સાથે બતાવે છે.' },
    },
    {
      type: 'code',
      code: `cd ..
mkdir old-site
cd old-site
echo "<h1>Home</h1>" > index.html
echo "body { margin: 0; }" > style.css

git init -b main
git status --short`,
      output: `Initialized empty Git repository in C:/work/old-site/.git/
?? index.html
?? style.css`,
    },
    { type: 'h', text: { en: 'Example 5: A proper project start', gu: 'ઉદાહરણ 5: Project ની સરસ શરૂઆત' } },
    {
      type: 'p',
      text: { en: 'A real start has four steps: init, add a `.gitignore` for files that must not be saved, stage, and make the first commit.', gu: 'સાચી શરૂઆતનાં ચાર પગલાં છે: init કરો, ન સાચવવાની files માટે `.gitignore` બનાવો, stage કરો અને પહેલું commit કરો.' },
    },
    {
      type: 'code',
      code: `git config user.name "Asha Patel"
git config user.email "asha@example.com"

echo "secrets.env" > .gitignore
echo "API_KEY=replace-me" > secrets.env

git add .
git commit -m "Initial commit"
git status --short --ignored`,
      output: `[main (root-commit) e8c1843] Initial commit
 3 files changed, 3 insertions(+)
 create mode 100644 .gitignore
 create mode 100644 index.html
 create mode 100644 style.css
!! secrets.env`,
    },
    {
      type: 'p',
      text: { en: '`!!` means ignored. `secrets.env` stays on your computer and is not part of the history.', gu: '`!!` એટલે ignore કરેલી file. `secrets.env` તમારા computer પર રહે છે અને ઇતિહાસમાં જતી નથી.' },
    },
    {
      type: 'tip',
      text: { en: 'Write the `.gitignore` before your first `git add`. A file that is already committed is not removed by ignoring it later.', gu: 'પહેલા `git add` પહેલાં `.gitignore` લખી લો. એક વાર commit થયેલી file પાછળથી ignore કરવાથી નીકળતી નથી.' },
    },
  ],
  questions: [],
};

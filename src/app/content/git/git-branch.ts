import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-branch',
  title: { en: 'git branch', gu: 'git branch' },
  summary: { en: 'Create, list, rename and delete separate lines of work.', gu: 'કામની અલગ લાઇનો બનાવો, જુઓ, નામ બદલો અને delete કરો.' },
  difficulty: 'Easy',
  minutes: 13,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: { en: 'A **branch** is a movable name that points to a commit. It is a separate line of work. `git branch` manages these names.', gu: '**Branch** એટલે commit તરફ ઇશારો કરતું ખસી શકે તેવું નામ. તે કામની એક અલગ લાઇન છે. `git branch` આ નામો સંભાળે છે.' },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: { en: 'You can try a new feature on its own branch while `main` stays working. If the idea fails, delete the branch.', gu: '`main` ચાલુ હાલતમાં રહે અને તમે નવું feature અલગ branch પર અજમાવી શકો. વિચાર ન ચાલે તો branch delete કરો.' },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: { en: 'Before changing a family recipe, you write the new idea on a separate sheet. The original stays safe until you are happy with the taste.', gu: 'પરિવારની recipe બદલતા પહેલાં તમે નવો વિચાર અલગ કાગળ પર લખો છો. સ્વાદ ગમે નહીં ત્યાં સુધી મૂળ recipe સલામત રહે છે.' },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: { en: 'Creating a branch copies no files. It only writes a new name, so it is instant. `HEAD` marks the branch you are on, and that branch moves forward with each commit.', gu: 'Branch બનાવવાથી કોઈ file copy થતી નથી. ફક્ત નવું નામ લખાય છે, એટલે તે તરત થાય છે. તમે કઈ branch પર છો તે `HEAD` બતાવે છે, અને દરેક commit સાથે તે branch આગળ વધે છે.' },
    },
    {
      type: 'code',
      code: `A --- B           main
       \\
        C --- D   feature/search  (HEAD)`,
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'One branch for each feature or bug fix, with a clear name such as `feature/search` or `fix/login-error`.', gu: 'દરેક feature કે bug fix માટે એક branch, `feature/search` કે `fix/login-error` જેવા સ્પષ્ટ નામ સાથે.' },
        { en: '`git branch name` creates a branch but does not move you to it. Use `git switch` for that.', gu: '`git branch name` branch બનાવે છે પણ તમને ત્યાં લઈ જતું નથી. તે માટે `git switch` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Creating a branch and then committing on `main` because you did not switch.', gu: 'Branch બનાવીને switch કર્યા વગર `main` પર commit કરવું.' },
        { en: 'Forcing deletion with `-D` without checking what will be lost.', gu: 'શું ગુમાશે તે જોયા વગર `-D` થી delete કરવું.' },
        { en: 'Keeping dozens of old merged branches.', gu: 'Merge થઈ ગયેલી ડઝનબંધ જૂની branches રાખી મૂકવી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: List branches', gu: 'ઉદાહરણ 1: Branches ની યાદી' } },
    {
      type: 'p',
      text: { en: 'We start in a repository with one commit on `main`. The `*` marks the branch you are on.', gu: 'આપણે `main` પર એક commit વાળી repository થી શરૂ કરીએ છીએ. `*` તમે હાલ કઈ branch પર છો તે બતાવે છે.' },
    },
    {
      type: 'code',
      code: `git branch`,
      output: `* main`,
    },
    { type: 'h', text: { en: 'Example 2: Create a branch', gu: 'ઉદાહરણ 2: Branch બનાવો' } },
    {
      type: 'p',
      text: { en: 'The new branch starts from the current commit. You are still on `main`.', gu: 'નવી branch હાલના commit થી શરૂ થાય છે. તમે હજી `main` પર જ છો.' },
    },
    {
      type: 'code',
      code: `git branch feature/search
git branch`,
      output: `  feature/search
* main`,
    },
    { type: 'h', text: { en: 'Example 3: Watch a branch move ahead', gu: 'ઉદાહરણ 3: Branch ને આગળ વધતી જુઓ' } },
    {
      type: 'p',
      text: { en: 'We commit on the new branch. `-v` shows the last commit of each branch.', gu: 'નવી branch પર commit કરીએ છીએ. `-v` દરેક branch નું છેલ્લું commit બતાવે છે.' },
    },
    {
      type: 'code',
      code: `git switch -q feature/search
echo "Search by title" > search.txt
git add search.txt
git commit -qm "Add title search"
git branch -v`,
      output: `* feature/search cd01bf5 Add title search
  main           f6c3909 Add book list`,
    },
    { type: 'h', text: { en: 'Example 4: Rename and delete', gu: 'ઉદાહરણ 4: નામ બદલો અને delete કરો' } },
    {
      type: 'p',
      text: { en: '`-m` renames. `-d` refuses to delete work that is not merged, which protects you. `-D` forces it.', gu: '`-m` નામ બદલે છે. Merge ન થયેલું કામ હોય તો `-d` delete કરવા દેતું નથી, જે તમને બચાવે છે. `-D` બળજબરીથી delete કરે છે.' },
    },
    {
      type: 'code',
      code: `git switch -q main
git branch experiment
git branch -m experiment idea/dark-mode
git switch -q idea/dark-mode
echo "Dark theme" > theme.txt
git add theme.txt
git commit -qm "Try dark theme"
git switch -q main

git branch -d idea/dark-mode
git branch -D idea/dark-mode`,
      output: `error: the branch 'idea/dark-mode' is not fully merged
hint: If you are sure you want to delete it, run 'git branch -D idea/dark-mode'
hint: Disable this message with "git config set advice.forceDeleteBranch false"
Deleted branch idea/dark-mode (was 2a93dd8).`,
    },
    {
      type: 'p',
      text: { en: 'Note the id in `(was ...)`: `git branch name <id>` can bring the branch back for a while.', gu: '`(was ...)` માં લખેલો id નોંધી રાખો: `git branch name <id>` થી થોડા સમય સુધી branch પાછી લાવી શકાય છે.' },
    },
    { type: 'h', text: { en: 'Example 5: Weekly clean-up', gu: 'ઉદાહરણ 5: અઠવાડિક સફાઈ' } },
    {
      type: 'p',
      text: { en: 'After a feature is merged into `main`, find the branches that are safe to delete and those that are not.', gu: 'Feature `main` માં merge થયા પછી કઈ branches delete કરવી સલામત છે અને કઈ નહીં તે શોધો.' },
    },
    {
      type: 'code',
      code: `git merge -q feature/search
git branch fix/typo
git switch -q -c feature/reviews
echo "Star rating" > rating.txt
git add rating.txt
git commit -qm "Add rating"
git switch -q main

echo "Merged:"
git branch --merged
echo "Not merged:"
git branch --no-merged
git branch -d feature/search fix/typo
git branch`,
      output: `Merged:
  feature/search
  fix/typo
* main
Not merged:
  feature/reviews
Deleted branch feature/search (was cd01bf5).
Deleted branch fix/typo (was cd01bf5).
  feature/reviews
* main`,
    },
    {
      type: 'tip',
      text: { en: '`git branch -a` also lists remote-tracking branches, and `git branch --show-current` prints only the current name.', gu: '`git branch -a` remote-tracking branches પણ બતાવે છે, અને `git branch --show-current` ફક્ત હાલની branch નું નામ છાપે છે.' },
    },
  ],
  questions: [],
};

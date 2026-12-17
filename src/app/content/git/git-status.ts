import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-status',
  title: { en: 'git status', gu: 'git status' },
  summary: { en: 'Find out what has changed and what will go into the next commit.', gu: 'શું બદલાયું છે અને આગલા commit માં શું જશે તે જાણો.' },
  difficulty: 'Easy',
  minutes: 11,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: { en: '`git status` is a report about your repository right now: the branch you are on, what is staged, what is changed and which files are new. It does not change your files or history.', gu: '`git status` તમારી repository ની અત્યારની સ્થિતિનો report છે: તમે કઈ branch પર છો, શું stage થયું છે, શું બદલાયું છે અને કઈ files નવી છે. તે તમારી files કે ઇતિહાસ બદલતું નથી.' },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: { en: 'After an hour of work it is easy to forget what you touched. Checking before `git add` and `git commit` stops you from saving the wrong files.', gu: 'એક કલાક કામ કર્યા પછી શું શું અડક્યું તે ભૂલાઈ જાય છે. `git add` અને `git commit` પહેલાં તપાસવાથી ખોટી files સચવાતી અટકે છે.' },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: { en: 'It is like checking before you pay at a shop. You see what is already in the bag (staged), what is still on the counter (changed) and what is new and not yet noted (untracked).', gu: 'દુકાનમાં પૈસા ચૂકવતા પહેલાં તપાસવા જેવું છે. થેલીમાં શું છે (staged), counter પર હજી શું પડ્યું છે (changed) અને કઈ નવી વસ્તુ હજી નોંધાઈ નથી (untracked) તે દેખાય છે.' },
    },
    { type: 'h', text: { en: 'How to read it', gu: 'તેને કેવી રીતે વાંચવું' } },
    {
      type: 'table',
      head: [{ en: 'Section', gu: 'વિભાગ' }, { en: 'Meaning', gu: 'અર્થ' }],
      rows: [
        [{ en: 'Changes to be committed', gu: 'Changes to be committed' }, { en: 'Staged. It goes into the next commit.', gu: 'Staged. આગલા commit માં જશે.' }],
        [{ en: 'Changes not staged for commit', gu: 'Changes not staged for commit' }, { en: 'Tracked file edited, not yet added.', gu: 'Tracked file બદલાઈ છે, હજી add નથી કરી.' }],
        [{ en: 'Untracked files', gu: 'Untracked files' }, { en: 'New file that Git has never saved.', gu: 'નવી file, જેને Git એ ક્યારેય સાચવી નથી.' }],
      ],
    },
    {
      type: 'p',
      text: { en: 'The short form `git status --short` uses two letters per file. The left letter is the staging area and the right letter is your working folder: `M` modified, `A` added, `D` deleted, `R` renamed, `??` untracked.', gu: 'ટૂંકું રૂપ `git status --short` દરેક file માટે બે અક્ષર બતાવે છે. ડાબો અક્ષર staging area અને જમણો અક્ષર working folder માટે છે: `M` બદલાયેલી, `A` ઉમેરેલી, `D` delete થયેલી, `R` નામ બદલેલી, `??` untracked.' },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Committing without looking at the status first.', gu: 'Status જોયા વગર commit કરવું.' },
        { en: 'Thinking a file is saved because it is staged. It is saved in history only after commit.', gu: 'File stage થઈ એટલે સચવાઈ ગઈ એમ માનવું. Commit પછી જ તે ઇતિહાસમાં સચવાય છે.' },
        { en: 'Ignoring the hint lines. Git tells you there which command to run next.', gu: 'Hint વાળી lines ન વાંચવી. આગળ કયો command ચલાવવો તે Git ત્યાં જ કહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A clean repository', gu: 'ઉદાહરણ 1: Clean repository' } },
    {
      type: 'p',
      text: { en: 'We start in a small `notes` repository that already has one commit. Everything is committed, so there is nothing to report.', gu: 'આપણે એક commit વાળી નાની `notes` repository થી શરૂ કરીએ છીએ. બધું commit થઈ ગયું છે, એટલે કહેવા જેવું કંઈ નથી.' },
    },
    {
      type: 'code',
      code: `git status`,
      output: `On branch main
nothing to commit, working tree clean`,
    },
    { type: 'h', text: { en: 'Example 2: A new file', gu: 'ઉદાહરણ 2: નવી file' } },
    {
      type: 'p',
      text: { en: 'A file that was never added is untracked.', gu: 'જે file ક્યારેય add નથી થઈ તે untracked છે.' },
    },
    {
      type: 'code',
      code: `echo "Plan the trip" > ideas.txt
git status`,
      output: `On branch main
Untracked files:
  (use "git add <file>..." to include in what will be committed)
	ideas.txt

nothing added to commit but untracked files present (use "git add" to track)`,
    },
    { type: 'h', text: { en: 'Example 3: Staged and unstaged together', gu: 'ઉદાહરણ 3: Staged અને unstaged સાથે' } },
    {
      type: 'p',
      text: { en: 'We stage the new file and edit an old one. Now the report has two sections.', gu: 'આપણે નવી file stage કરીએ છીએ અને જૂની file બદલીએ છીએ. હવે report માં બે વિભાગ છે.' },
    },
    {
      type: 'code',
      code: `git add ideas.txt
echo "Bread" >> shopping.txt
git status`,
      output: `On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	new file:   ideas.txt

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   shopping.txt`,
    },
    { type: 'h', text: { en: 'Example 4: The short form', gu: 'ઉદાહરણ 4: ટૂંકું રૂપ' } },
    {
      type: 'p',
      text: { en: '`-s` is short and `-b` adds the branch line. A file can have both letters: part of its change is staged and part is not.', gu: '`-s` એટલે ટૂંકું અને `-b` branch ની line ઉમેરે છે. એક file ના બંને અક્ષર હોઈ શકે: તેનો થોડો ફેરફાર staged હોય અને થોડો ન હોય.' },
    },
    {
      type: 'code',
      code: `git add shopping.txt
echo "Eggs" >> shopping.txt
git status -sb`,
      output: `## main
A  ideas.txt
MM shopping.txt`,
    },
    {
      type: 'p',
      text: { en: '`MM shopping.txt` means the `Bread` line is staged, but the `Eggs` line is not.', gu: '`MM shopping.txt` એટલે `Bread` વાળી line staged છે, પણ `Eggs` વાળી line નથી.' },
    },
    { type: 'h', text: { en: 'Example 5: Review before committing', gu: 'ઉદાહરણ 5: Commit પહેલાં તપાસ' } },
    {
      type: 'p',
      text: { en: 'A real working day: a file is renamed, one is deleted and a log file appears. `--ignored` also shows what `.gitignore` is hiding.', gu: 'સાચા કામના દિવસે: એક file નું નામ બદલાય, એક delete થાય અને એક log file દેખાય. `--ignored` એ પણ બતાવે છે કે `.gitignore` શું છુપાવે છે.' },
    },
    {
      type: 'code',
      code: `git add shopping.txt
git mv todo.txt tasks.txt
rm ideas.txt
echo "started" > app.log
git status --short --ignored`,
      output: `AD ideas.txt
M  shopping.txt
R  todo.txt -> tasks.txt
!! app.log`,
    },
    {
      type: 'p',
      text: { en: '`AD ideas.txt` warns that the file is staged as new but already deleted from the folder. `!!` marks the ignored log.', gu: '`AD ideas.txt` ચેતવે છે કે file નવી તરીકે staged છે પણ folder માંથી delete થઈ ગઈ છે. `!!` ignore થયેલી log બતાવે છે.' },
    },
    {
      type: 'tip',
      text: { en: 'Make `git status` a habit: run it before `add`, before `commit` and before switching branches.', gu: '`git status` ને આદત બનાવો: `add` પહેલાં, `commit` પહેલાં અને branch બદલતાં પહેલાં ચલાવો.' },
    },
  ],
  questions: [],
};

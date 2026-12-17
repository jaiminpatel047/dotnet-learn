import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-cherry-pick',
  title: { en: 'git cherry-pick', gu: 'git cherry-pick' },
  summary: {
    en: 'Copy just the commits you choose from one branch to another.',
    gu: 'એક branch માંથી તમે પસંદ કરેલા commits ની જ નકલ બીજી branch માં કરો.',
  },
  difficulty: 'Medium',
  minutes: 13,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`git cherry-pick <commit>` takes the change made by one commit and applies it on your current branch as a **new** commit. The original stays where it is.',
        gu: '`git cherry-pick <commit>` એક commit માં થયેલો ફેરફાર લઈને તમારી હાલની branch પર **નવા** commit તરીકે લગાડે છે. મૂળ commit ત્યાં જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A merge brings **everything** from a branch. Sometimes you need only one thing, for example a bug fix that must reach the released version while new features stay behind.',
        gu: 'Merge branch નું **બધું** લાવે છે. ક્યારેક એક જ વસ્તુ જોઈએ, જેમ કે bug fix જે release થયેલી version માં પહોંચવો જોઈએ, પણ નવાં features નહીં.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A friend has a full thali, but you want only one sweet from it, so you get the same sweet on your own plate. Your friend still has theirs.',
        gu: 'મિત્રની આખી થાળીમાંથી તમે ફક્ત ગમતી એક મીઠાઈની નકલ તમારી થાળીમાં લો. મિત્રની મીઠાઈ તેની પાસે જ રહે.',
      },
    },
    { type: 'h', text: { en: 'Useful options', gu: 'ઉપયોગી options' } },
    {
      type: 'table',
      head: [
        { en: 'Option', gu: 'Option' },
        { en: 'What it does', gu: 'તે શું કરે છે' },
      ],
      rows: [
        [{ en: '`-x`', gu: '`-x`' }, { en: 'Writes the original hash in the new message.', gu: 'નવા message માં મૂળ hash લખે છે.' }],
        [{ en: '`-n`', gu: '`-n`' }, { en: 'Apply the change but do not commit yet.', gu: 'ફેરફાર લાગુ કરે પણ હજી commit ન કરે.' }],
        [{ en: '`A..B`', gu: '`A..B`' }, { en: 'A range: after A, up to and including B.', gu: 'Range: A પછીથી B સુધી, B સહિત.' }],
        [{ en: '`--continue`, `--abort`', gu: '`--continue`, `--abort`' }, { en: 'Finish or cancel after a conflict.', gu: 'Conflict પછી પૂરું કે રદ કરે.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running it on the wrong branch. Switch to the branch that should **receive** the change.', gu: 'ખોટી branch પર ચલાવવું. ફેરફાર જે branch માં **આવવો** જોઈએ તેના પર જાઓ.' },
        { en: 'Picking a commit that depends on an earlier one that you did not pick. It may conflict or break the build.', gu: 'એવો commit લેવો જે તમે ન લીધેલા પહેલાંના commit પર આધાર રાખે છે. Conflict આવી શકે કે build બગડી શકે.' },
        { en: 'Cherry-picking many commits between long-lived branches as a habit. You get duplicate commits; a merge is usually better.', gu: 'લાંબી ચાલતી branches વચ્ચે વારંવાર ઘણા commits cherry-pick કરવા. Duplicate commits બને છે; સામાન્ય રીતે merge સારું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Pick one commit', gu: 'ઉદાહરણ 1: એક commit લો' } },
    {
      type: 'p',
      text: {
        en: 'We are on `release`. `main` has three new commits; we want only the login fix, which is one before the latest (`main~1`).',
        gu: 'આપણે `release` પર છીએ. `main` માં ત્રણ નવા commits છે; આપણને ફક્ત login fix જોઈએ છે, જે છેલ્લાની પહેલાંનો (`main~1`) છે.',
      },
    },
    {
      type: 'code',
      code: `git log --oneline main
git cherry-pick main~1
git log --oneline
ls`,
      output: `8363541 Add sales chart
77d0bf1 Fix login crash
16f626f Start new search
fdd6fda Release 1.0
[release 4a4d3d8] Fix login crash
 Date: Mon Jan 5 10:03:00 2026 +0530
 1 file changed, 1 insertion(+)
 create mode 100644 login.txt
4a4d3d8 Fix login crash
fdd6fda Release 1.0
app.txt
login.txt`,
    },
    { type: 'h', text: { en: 'Example 2: Remember where it came from', gu: 'ઉદાહરણ 2: ક્યાંથી આવ્યો તે નોંધો' } },
    {
      type: 'p',
      text: {
        en: '`-x` adds a line to the message, so later anyone can find the original commit.',
        gu: '`-x` message માં એક line ઉમેરે છે, જેથી પછીથી કોઈ પણ મૂળ commit શોધી શકે.',
      },
    },
    {
      type: 'code',
      code: `git cherry-pick -x main~1
git log -n 1 --format=%B`,
      output: `[release 73803d2] Fix login crash
 Date: Mon Jan 5 10:03:00 2026 +0530
 1 file changed, 1 insertion(+)
 create mode 100644 login.txt
Fix login crash

(cherry picked from commit 77d0bf133e5f22cadb6a76f6844bd91734fdd9bb)`,
    },
    { type: 'h', text: { en: 'Example 3: Pick a range', gu: 'ઉદાહરણ 3: Range લો' } },
    {
      type: 'p',
      text: {
        en: 'On `main` there is one big feature followed by two small fixes. Take both fixes and leave the feature.',
        gu: '`main` પર એક મોટું feature અને પછી બે નાના fixes છે. બંને fixes લો અને feature છોડો.',
      },
    },
    {
      type: 'code',
      code: `git cherry-pick main~2..main
git log --oneline`,
      output: `[release a44b80b] Fix date format
 Date: Mon Jan 5 10:03:00 2026 +0530
 1 file changed, 1 insertion(+)
 create mode 100644 b.txt
[release 7ddab0b] Fix currency sign
 Date: Mon Jan 5 10:04:00 2026 +0530
 1 file changed, 1 insertion(+)
 create mode 100644 d.txt
7ddab0b Fix currency sign
a44b80b Fix date format
fdd6fda Release 1.0`,
    },
    {
      type: 'p',
      text: {
        en: 'The commit on the left side of `..` is not included.',
        gu: '`..` ની ડાબી બાજુનો commit સામેલ થતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Solve a conflict', gu: 'ઉદાહરણ 4: Conflict ઉકેલો' } },
    {
      type: 'p',
      text: {
        en: '`release` uses a timeout of 45 while the commit from `main` changes it to 60. We decide on 60 and continue.',
        gu: '`release` માં timeout 45 છે, જ્યારે `main` નો commit તેને 60 કરે છે. આપણે 60 નક્કી કરીને આગળ વધીએ.',
      },
    },
    {
      type: 'code',
      code: `git cherry-pick main
git status --short
echo "timeout=60" > config.txt
git add config.txt
git cherry-pick --continue
cat config.txt`,
      output: `Auto-merging config.txt
CONFLICT (content): Merge conflict in config.txt
error: could not apply 332bede... Increase timeout to 60
hint: After resolving the conflicts, mark them with
hint: "git add/rm <pathspec>", then run
hint: "git cherry-pick --continue".
hint: You can instead skip this commit with "git cherry-pick --skip".
hint: To abort and get back to the state before "git cherry-pick",
hint: run "git cherry-pick --abort".
hint: Disable this message with "git config set advice.mergeConflict false"
UU config.txt
[release 8a2169c] Increase timeout to 60
 Date: Mon Jan 5 10:02:00 2026 +0530
 1 file changed, 1 insertion(+), 1 deletion(-)
timeout=60`,
    },
    { type: 'h', text: { en: 'Example 5: Send a hotfix to a release branch', gu: 'ઉદાહરણ 5: Hotfix ને release branch પર મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'Version 1.0 is with customers. The crash fix is on `main`. Copy it to `release/1.0`, then use `git cherry` to see which `main` commits the release has.',
        gu: 'Version 1.0 customers પાસે છે. Crash fix `main` પર છે. તેને `release/1.0` પર લાવો, પછી `git cherry` થી જુઓ કે `main` ના કયા commits release માં છે.',
      },
    },
    {
      type: 'code',
      code: `git switch release/1.0
git cherry-pick -x main
ls
git cherry -v release/1.0 main`,
      output: `Switched to branch 'release/1.0'
[release/1.0 d239e64] Fix login crash
 Date: Mon Jan 5 10:03:00 2026 +0530
 1 file changed, 1 insertion(+)
 create mode 100644 login.txt
app.txt
login.txt
+ 16f626f593b67bb43b2452060ed7aa441eed6647 Start new search
- b7efba62cf4e7dd7caea610522fe14e03993949a Fix login crash`,
    },
    {
      type: 'list',
      items: [
        { en: '`-` means the change is already in `release/1.0`, even though the hash there is different.', gu: '`-` એટલે ફેરફાર `release/1.0` માં પહેલેથી છે, ભલે ત્યાં hash જુદો હોય.' },
        { en: '`+` means it is still only on `main`.', gu: '`+` એટલે તે હજી ફક્ત `main` પર છે.' },
      ],
    },
  ],
  questions: [],
};

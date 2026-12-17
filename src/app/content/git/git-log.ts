import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'git-log',
  title: { en: 'git log', gu: 'git log' },
  summary: {
    en: 'Read the history of your project and find exactly the commit you are looking for.',
    gu: 'તમારા project ની history વાંચો અને જોઈતો commit ચોક્કસ શોધો.',
  },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '`git log` lists commits, newest first. Each entry has a **hash** (the commit\'s ID), the **author**, the **date** and the **message**.',
        gu: '`git log` commits ની યાદી આપે છે, નવા સૌથી ઉપર. દરેકમાં **hash** (commit ની ID), **author**, **date** અને **message** હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'When something breaks you want to know what changed, who changed it and when. You also need a hash before you can revert, cherry-pick or tag a commit.',
        gu: 'કંઈક બગડે ત્યારે જાણવું હોય કે શું બદલાયું, કોણે બદલ્યું અને ક્યારે. Commit ને revert, cherry-pick કે tag કરવા પહેલાં તેનો hash પણ જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like a bank passbook. Every entry has a date and a note. You can read all entries, only the last few, or only those about "rent".',
        gu: 'તે bank ની passbook જેવું છે. દરેક નોંધમાં તારીખ અને વિગત હોય છે. તમે બધી નોંધ, ફક્ત છેલ્લી થોડી, અથવા ફક્ત "ભાડું" વાળી વાંચી શકો.',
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
        [{ en: '`--oneline`', gu: '`--oneline`' }, { en: 'One short line per commit.', gu: 'દરેક commit માટે એક ટૂંકી line.' }],
        [{ en: '`-n 5`', gu: '`-n 5`' }, { en: 'Only the last 5.', gu: 'ફક્ત છેલ્લા 5.' }],
        [{ en: '`--graph --all`', gu: '`--graph --all`' }, { en: 'Draw all branches.', gu: 'બધી branches દોરે.' }],
        [{ en: '`--author`, `--grep`', gu: '`--author`, `--grep`' }, { en: 'Filter by person or message.', gu: 'વ્યક્તિ કે message પ્રમાણે ગાળે.' }],
        [{ en: '`--since`, `--until`', gu: '`--since`, `--until`' }, { en: 'Filter by date, for example `--since="1 week ago"`.', gu: 'તારીખ પ્રમાણે ગાળે, જેમ કે `--since="1 week ago"`.' }],
        [{ en: '`--stat`, `-p`', gu: '`--stat`, `-p`' }, { en: 'Show changed files, or the full changes.', gu: 'બદલાયેલી files, અથવા પૂરા ફેરફાર બતાવે.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Long logs open in a pager. Use arrow keys to scroll and press `q` to quit.',
        gu: 'લાંબો log pager માં ખૂલે છે. Scroll કરવા arrow keys અને બહાર નીકળવા `q` દબાવો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking the commit is lost because it is on another branch. Add `--all`.', gu: 'Commit બીજી branch પર હોય ને માનવું કે ખોવાઈ ગયો. `--all` ઉમેરો.' },
        { en: 'Writing messages like "fix" or "changes". Then `--grep` and the log itself are useless.', gu: '"fix" કે "changes" જેવા message લખવા. પછી `--grep` અને log બંને નકામા.' },
        { en: 'Forgetting `--` before a file name, mainly for a file that was deleted.', gu: 'File નામ પહેલાં `--` ભૂલવું, ખાસ કરીને delete થયેલી file માટે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The full log', gu: 'ઉદાહરણ 1: પૂરો log' } },
    {
      type: 'p',
      text: {
        en: 'Show the last 2 commits with all their details.',
        gu: 'છેલ્લા 2 commits બધી વિગત સાથે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `git log -n 2 --decorate`,
      output: `commit 7bd89e126cf2a7761e46ad5aeef1cdadd5b54936 (HEAD -> main)
Author: Ravi Shah <ravi@example.com>
Date:   Mon Jan 5 10:04:00 2026 +0530

    Fix payment retry

commit a389cd77f2c8880918d2c228dc482ddac2c6a17b
Author: Asha Patel <asha@example.com>
Date:   Mon Jan 5 10:03:00 2026 +0530

    Add discount to cart`,
    },
    {
      type: 'p',
      text: {
        en: '`HEAD -> main` tells you that you are on `main` and this is its latest commit.',
        gu: '`HEAD -> main` કહે છે કે તમે `main` પર છો અને આ તેનો છેલ્લો commit છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: One line per commit', gu: 'ઉદાહરણ 2: દરેક commit ની એક line' } },
    {
      type: 'p',
      text: {
        en: 'The most used form, followed by the same with the names of changed files.',
        gu: 'સૌથી વધુ વપરાતું રૂપ, અને પછી બદલાયેલી files ના નામ સાથે.',
      },
    },
    {
      type: 'code',
      code: `git log --oneline
echo "---"
git log --oneline --stat -n 1`,
      output: `7bd89e1 Fix payment retry
a389cd7 Add discount to cart
6c93787 Add payment page
095221e Add shopping cart
---
7bd89e1 Fix payment retry
 pay.txt | 1 +
 1 file changed, 1 insertion(+)`,
    },
    { type: 'h', text: { en: 'Example 3: See the branches', gu: 'ઉદાહરણ 3: Branches જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`--graph` draws lines so that you can see where a branch started and where it was merged.',
        gu: '`--graph` રેખાઓ દોરે છે, જેથી branch ક્યાં શરૂ થઈ અને ક્યાં merge થઈ તે દેખાય.',
      },
    },
    {
      type: 'code',
      code: `git log --oneline --graph --all`,
      output: `*   3135b85 Merge branch 'search'
|\\
| * e17b732 Add search box
* | 81ec06f Add help page
|/
* 7bd89e1 Fix payment retry
* a389cd7 Add discount to cart
* 6c93787 Add payment page
* 095221e Add shopping cart`,
    },
    { type: 'h', text: { en: 'Example 4: Filter the history', gu: 'ઉદાહરણ 4: History ને ગાળો' } },
    {
      type: 'p',
      text: {
        en: 'Find Ravi\'s commits, commits whose message mentions "discount", and commits that touched `pay.txt`.',
        gu: 'Ravi ના commits, message માં "discount" વાળા commits, અને `pay.txt` ને બદલનારા commits શોધો.',
      },
    },
    {
      type: 'code',
      code: `git log --oneline --author="Ravi"
echo "---"
git log --oneline --grep="discount" -i
echo "---"
git log --oneline -- pay.txt`,
      output: `7bd89e1 Fix payment retry
6c93787 Add payment page
---
a389cd7 Add discount to cart
---
7bd89e1 Fix payment retry
6c93787 Add payment page`,
    },
    { type: 'h', text: { en: 'Example 5: Who removed that line?', gu: 'ઉદાહરણ 5: તે line કોણે કાઢી?' } },
    {
      type: 'p',
      text: {
        en: 'Customers say the discount vanished. `-S` finds commits that added or removed the given text. A custom format shows name and date.',
        gu: 'Customers કહે છે કે discount ગાયબ થયું. `-S` એવા commits શોધે છે જેમણે આપેલું લખાણ ઉમેર્યું કે કાઢ્યું. Custom format નામ અને તારીખ બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `git log -S"discount = 10" --format="%h | %an | %ad | %s" --date=short`,
      output: `8f0c394 | Ravi Shah | 2026-01-05 | Remove discount for now
a389cd7 | Asha Patel | 2026-01-05 | Add discount to cart`,
    },
    {
      type: 'list',
      items: [
        { en: 'Two commits appear: the newer one removed the line and the older one added it.', gu: 'બે commits દેખાય છે: નવાએ line કાઢી અને જૂનાએ ઉમેરી.' },
        { en: '`%h` is the short hash, `%an` the author name, `%ad` the date and `%s` the message.', gu: '`%h` ટૂંકો hash, `%an` author નું નામ, `%ad` તારીખ અને `%s` message છે.' },
      ],
    },
  ],
  questions: [],
};

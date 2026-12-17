import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-ownership',
  title: { en: 'Ownership with chown', gu: 'chown થી Ownership' },
  summary: { en: 'Set which user and group a file belongs to.', gu: 'File કયા user અને group ની છે તે નક્કી કરો.' },
  difficulty: 'Medium',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Every file has one **owner** (a user) and one **group**. `chown` (change owner) changes them. `chgrp` changes only the group.',
        gu: 'દરેક file નો એક **owner** (user) અને એક **group** હોય છે. `chown` (change owner) તેમને બદલે છે. `chgrp` ફક્ત group બદલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Permissions only make sense together with ownership. A very common server problem is that files were created by `root`, so the web app cannot write to its own folder.',
        gu: 'Permissions નો અર્થ ownership સાથે જ બને છે. Server ની બહુ સામાન્ય તકલીફ: files `root` એ બનાવી હોય, એટલે web app પોતાના folder માં લખી શકતી નથી.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A locker in a bank has one name on it and may also belong to a family. `chown` is changing the name written on the locker. Only the bank manager, here `root`, may do that.',
        gu: 'Bank ના locker પર એક નામ હોય છે અને તે કોઈ પરિવારનું પણ હોઈ શકે. `chown` એટલે locker પરનું નામ બદલવું. આ ફક્ત bank manager, અહીં `root`, કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'The syntax', gu: 'Syntax' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'Changes', gu: 'શું બદલાય' },
      ],
      rows: [
        [{ en: '`chown ravi file`', gu: '`chown ravi file`' }, { en: 'Only the owner.', gu: 'ફક્ત owner.' }],
        [{ en: '`chown ravi:devs file`', gu: '`chown ravi:devs file`' }, { en: 'Owner and group.', gu: 'Owner અને group.' }],
        [{ en: '`chown :devs file`', gu: '`chown :devs file`' }, { en: 'Only the group.', gu: 'ફક્ત group.' }],
        [{ en: '`chown -R ravi:devs folder`', gu: '`chown -R ravi:devs folder`' }, { en: 'The folder and everything inside.', gu: 'Folder અને તેની અંદરનું બધું.' }],
        [{ en: '`chgrp devs file`', gu: '`chgrp devs file`' }, { en: 'Only the group.', gu: 'ફક્ત group.' }],
      ],
    },
    { type: 'h', text: { en: 'Who is allowed', gu: 'કોને છૂટ છે' } },
    {
      type: 'p',
      text: {
        en: 'Only `root` can give a file to another user, so you normally write `sudo chown`. An owner can change the group, but only to a group they belong to.',
        gu: 'File બીજા user ને ફક્ત `root` આપી શકે, એટલે સામાન્ય રીતે `sudo chown` લખાય છે. Owner group બદલી શકે, પણ ફક્ત પોતે જેમાં હોય તે group માં.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running `sudo chown -R` on `/`, `/etc` or `/usr`. It can break the whole system. Always give an exact folder.', gu: '`/`, `/etc` કે `/usr` પર `sudo chown -R` ચલાવવું. આખી system બગડી શકે. હંમેશા ચોક્કસ folder આપો.' },
        { en: 'Changing permissions when the real problem is the wrong owner.', gu: 'સાચો problem ખોટો owner હોય ત્યારે permissions બદલવી.' },
        { en: 'Forgetting that files created with `sudo` belong to `root`.', gu: '`sudo` થી બનાવેલી files `root` ની હોય છે તે ભૂલી જવું.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The examples need a Linux system with `sudo` rights, so their outputs are **samples**. The users `asha`, `ravi` and the group `devs` are made up.',
        gu: 'ઉદાહરણો માટે `sudo` હક વાળી Linux system જોઈએ, એટલે outputs **samples** છે. Users `asha`, `ravi` અને group `devs` કાલ્પનિક છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: See the current owner', gu: 'ઉદાહરણ 1: અત્યારનો owner જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'In `ls -l`, the third column is the owner and the fourth is the group. `stat` prints just those two.',
        gu: '`ls -l` માં ત્રીજી column owner અને ચોથી group છે. `stat` ફક્ત આ બે છાપે છે.',
      },
    },
    {
      type: 'code',
      code: `touch plan.txt
ls -l plan.txt
stat -c '%U:%G' plan.txt`,
      output: `-rw-r--r-- 1 asha asha 0 Dec 15 11:00 plan.txt
asha:asha`,
    },
    { type: 'h', text: { en: 'Example 2: Give a file to another user', gu: 'ઉદાહરણ 2: File બીજા user ને આપો' } },
    {
      type: 'p',
      text: {
        en: 'Without `sudo` the change is refused. With `sudo` it works.',
        gu: '`sudo` વગર ફેરફાર નકારાય છે. `sudo` સાથે થાય છે.',
      },
    },
    {
      type: 'code',
      code: `chown ravi plan.txt
sudo chown ravi plan.txt
stat -c '%U:%G' plan.txt`,
      output: `chown: changing ownership of 'plan.txt': Operation not permitted
ravi:asha`,
    },
    { type: 'h', text: { en: 'Example 3: Change owner and group together', gu: 'ઉદાહરણ 3: Owner અને group સાથે બદલો' } },
    {
      type: 'p',
      text: {
        en: 'Write them as `user:group`. `-v` reports the change.',
        gu: 'તેમને `user:group` તરીકે લખો. `-v` ફેરફાર જણાવે છે.',
      },
    },
    {
      type: 'code',
      code: `sudo chown -v asha:devs plan.txt`,
      output: `changed ownership of 'plan.txt' from ravi:asha to asha:devs`,
    },
    { type: 'h', text: { en: 'Example 4: Fix a folder that root created', gu: 'ઉદાહરણ 4: root એ બનાવેલું folder સુધારો' } },
    {
      type: 'p',
      text: {
        en: 'A build was run with `sudo` by mistake, and now you cannot edit the output. Give only that folder back to yourself.',
        gu: 'Build ભૂલથી `sudo` થી ચાલ્યું, અને હવે તમે output edit કરી શકતા નથી. ફક્ત તે folder પોતાને પાછું આપો.',
      },
    },
    {
      type: 'code',
      code: `ls -ld dist
sudo chown -R "$USER:$(id -gn)" ./dist
ls -ld dist`,
      output: `drwxr-xr-x 3 root root 4096 Dec 15 11:05 dist
drwxr-xr-x 3 asha asha 4096 Dec 15 11:05 dist`,
    },
    {
      type: 'p',
      text: {
        en: '`$USER` is your user name and `id -gn` prints your main group, so the command works for any user.',
        gu: '`$USER` તમારું user name છે અને `id -gn` તમારો મુખ્ય group છાપે છે, એટલે command કોઈ પણ user માટે ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Let a web app write its uploads', gu: 'ઉદાહરણ 5: Web app ને uploads લખવા દો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: the app runs as user `www-data` (common on Ubuntu). It should write only in the uploads folder, while the code stays owned by `root`.',
        gu: 'એક વાસ્તવિક કામ: app `www-data` user તરીકે ચાલે છે (Ubuntu માં સામાન્ય). તેણે ફક્ત uploads folder માં લખવું જોઈએ, જ્યારે code `root` ની માલિકીનો રહે.',
      },
    },
    {
      type: 'code',
      code: `sudo mkdir -p /var/www/shop/uploads
sudo chown -R root:root /var/www/shop
sudo chown www-data:www-data /var/www/shop/uploads
sudo chmod 750 /var/www/shop/uploads

stat -c '%U:%G %a %n' /var/www/shop /var/www/shop/uploads`,
      output: `root:root 755 /var/www/shop
www-data:www-data 750 /var/www/shop/uploads`,
    },
    {
      type: 'tip',
      text: {
        en: 'Before `chown -R`, run `ls -ld` on the exact path and read it again.',
        gu: '`chown -R` પહેલાં એ જ path પર `ls -ld` ચલાવો અને ફરી વાંચો.',
      },
    },
  ],
  questions: [],
};

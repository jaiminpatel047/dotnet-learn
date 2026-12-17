import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-users-groups',
  title: { en: 'Users and Groups', gu: 'Users અને Groups' },
  summary: { en: 'Understand accounts, groups and sudo, and manage them safely.', gu: 'Accounts, groups અને sudo સમજો અને સલામત રીતે સંભાળો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **user** is an account that can own files and run programs. A **group** is a named set of users. Each user has a number called **UID** and each group has a **GID**. The user `root` (UID 0) can do almost anything.',
        gu: '**User** એટલે એવું account જે files ની માલિકી રાખી શકે અને programs ચલાવી શકે. **Group** એટલે users નો નામ વાળો સમૂહ. દરેક user ને **UID** અને દરેક group ને **GID** નામનો નંબર હોય છે. `root` user (UID 0) લગભગ બધું કરી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Separate accounts show who did what and limit damage. If one app is attacked, its own limited user cannot touch the rest of the server. Groups give the same access to many people in one step.',
        gu: 'અલગ accounts થી કોણે શું કર્યું તે ખબર પડે છે અને નુકસાન મર્યાદિત રહે છે. એક app પર હુમલો થાય તો તેનો મર્યાદિત user બાકીના server ને અડી શકતો નથી. Groups થી ઘણા લોકોને એક પગલે સરખો access મળે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a school each person has their own ID card. Teachers as a group can enter the staff room. The principal has the master key, just like `root`.',
        gu: 'School માં દરેકનું પોતાનું ID card હોય છે. Teachers ના group ને staff room માં જવાની છૂટ છે. Principal પાસે master key છે, બિલકુલ `root` ની જેમ.',
      },
    },
    { type: 'h', text: { en: 'Where accounts are stored', gu: 'Accounts ક્યાં સચવાય છે' } },
    {
      type: 'table',
      head: [
        { en: 'File', gu: 'File' },
        { en: 'Holds', gu: 'શું રાખે છે' },
      ],
      rows: [
        [{ en: '`/etc/passwd`', gu: '`/etc/passwd`' }, { en: 'User names, UIDs, home folders and shells. No passwords.', gu: 'User નાં નામ, UID, home folder અને shell. Password નહીં.' }],
        [{ en: '`/etc/shadow`', gu: '`/etc/shadow`' }, { en: 'Password hashes. Readable only with admin rights.', gu: 'Password hashes. ફક્ત admin હકથી વંચાય.' }],
        [{ en: '`/etc/group`', gu: '`/etc/group`' }, { en: 'Groups and their members.', gu: 'Groups અને તેમના સભ્યો.' }],
      ],
    },
    { type: 'h', text: { en: 'sudo', gu: 'sudo' } },
    {
      type: 'p',
      text: {
        en: '`sudo` runs **one command** with admin rights and records it in a log. Use your normal account for daily work and `sudo` only when needed.',
        gu: '`sudo` **એક command** ને admin હક સાથે ચલાવે છે અને તેને log માં નોંધે છે. રોજનું કામ સામાન્ય account થી કરો અને જરૂર પડે ત્યારે જ `sudo` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `usermod -G` without `-a`. It **replaces** all extra groups and can remove your own `sudo` access. Write `-aG`.', gu: '`-a` વગર `usermod -G` વાપરવું. તે બધા વધારાના groups **બદલી નાખે** છે અને તમારો `sudo` access જઈ શકે. `-aG` લખો.' },
        { en: 'Expecting a new group to work at once. Log out and log in again.', gu: 'નવો group તરત લાગુ થશે એમ માનવું. Logout કરી ફરી login કરો.' },
        { en: 'Many people sharing one account. Then nobody knows who did what.', gu: 'ઘણા લોકો એક account વાપરે. પછી કોણે શું કર્યું તે ખબર પડતી નથી.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Outputs below are **samples**. Commands that create or change accounts should be tried only on your own practice machine.',
        gu: 'નીચેના outputs **samples** છે. Account બનાવતા કે બદલતા commands ફક્ત તમારા પોતાના practice machine પર અજમાવો.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Who am I?', gu: 'ઉદાહરણ 1: હું કોણ છું?' } },
    {
      type: 'p',
      text: {
        en: 'Check your user name, numbers and groups.',
        gu: 'તમારું user name, નંબર અને groups તપાસો.',
      },
    },
    {
      type: 'code',
      code: `whoami
id`,
      output: `asha
uid=1000(asha) gid=1000(asha) groups=1000(asha),27(sudo)`,
    },
    { type: 'h', text: { en: 'Example 2: Read the account files', gu: 'ઉદાહરણ 2: Account files વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Each line in `/etc/passwd` has seven parts split by `:`. `getent` looks up one entry.',
        gu: '`/etc/passwd` ની દરેક line માં `:` થી અલગ કરેલા સાત ભાગ હોય છે. `getent` એક entry શોધે છે.',
      },
    },
    {
      type: 'code',
      code: `getent passwd asha
# name : x : UID : GID : comment : home : shell

cut -d: -f1 /etc/passwd | head -n 3`,
      output: `asha:x:1000:1000:Asha Patel:/home/asha:/bin/bash
root
daemon
bin`,
    },
    { type: 'h', text: { en: 'Example 3: Create a user and a group', gu: 'ઉદાહરણ 3: User અને group બનાવો' } },
    {
      type: 'p',
      text: {
        en: '`useradd -m` also creates the home folder, and `-s` sets the shell. `passwd` asks you to type the password, so it never appears in the command history.',
        gu: '`useradd -m` home folder પણ બનાવે છે, અને `-s` shell set કરે છે. `passwd` password type કરવા પૂછે છે, એટલે તે command history માં આવતો નથી.',
      },
    },
    {
      type: 'code',
      code: `sudo groupadd devs
sudo useradd -m -s /bin/bash ravi
sudo passwd ravi
getent group devs`,
      output: `New password:
Retype new password:
passwd: password updated successfully
devs:x:1001:`,
    },
    { type: 'h', text: { en: 'Example 4: Add a user to a group', gu: 'ઉદાહરણ 4: User ને group માં ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: '`-aG` means append to these groups. Check the result with `id`.',
        gu: '`-aG` એટલે આ groups ઉમેરો. પરિણામ `id` થી તપાસો.',
      },
    },
    {
      type: 'code',
      code: `sudo usermod -aG devs ravi
id ravi`,
      output: `uid=1001(ravi) gid=1002(ravi) groups=1002(ravi),1001(devs)`,
    },
    { type: 'h', text: { en: 'Example 5: A limited account for an app, and offboarding', gu: 'ઉદાહરણ 5: App માટે મર્યાદિત account, અને વિદાય' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: create a **system user** that nobody can log in with, for running an app. When a person leaves the team, lock the account first instead of deleting it.',
        gu: 'એક વાસ્તવિક કામ: app ચલાવવા એવો **system user** બનાવો જેનાથી કોઈ login ન કરી શકે. કોઈ team છોડે ત્યારે account delete કરતાં પહેલાં lock કરો.',
      },
    },
    {
      type: 'code',
      code: `# account only for running the app
sudo useradd --system --no-create-home --shell /usr/sbin/nologin shopapp
getent passwd shopapp

# a developer has left: lock password, expire the account
sudo usermod --lock --expiredate 1 ravi
sudo passwd -S ravi`,
      output: `shopapp:x:998:998::/home/shopapp:/usr/sbin/nologin
ravi L 2026-12-15 0 99999 7 -1`,
    },
    {
      type: 'list',
      items: [
        { en: '`L` means the password is locked. The expiry date also blocks login with SSH keys on normal setups.', gu: '`L` એટલે password lock છે. Expiry date સામાન્ય setup માં SSH key થી થતું login પણ રોકે છે.' },
        { en: 'The files of the user stay, so the team can collect them later.', gu: 'User ની files રહે છે, એટલે team પછી લઈ શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Give each app its own user and give `sudo` to as few people as possible.',
        gu: 'દરેક app ને પોતાનો user આપો અને `sudo` શક્ય તેટલા ઓછા લોકોને આપો.',
      },
    },
  ],
  questions: [],
};

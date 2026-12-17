import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'linux-permissions',
  title: { en: 'Permissions with chmod', gu: 'chmod થી Permissions' },
  summary: { en: 'Control who can read, change and run a file.', gu: 'File કોણ વાંચી, બદલી અને ચલાવી શકે તે નક્કી કરો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Every file has **permissions**. They say what three kinds of people can do: the **owner** (`u`), the **group** (`g`) and **others** (`o`). The command `chmod` changes them.',
        gu: 'દરેક file ને **permissions** હોય છે. તે કહે છે કે ત્રણ પ્રકારના લોકો શું કરી શકે: **owner** (`u`), **group** (`g`) અને **others** (`o`). `chmod` command તેમને બદલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A server is shared by many users and programs. Permissions stop one user from reading private keys or changing the code of another.',
        gu: 'Server ઘણા users અને programs વાપરે છે. Permissions એક user ને બીજાની private keys વાંચતાં કે code બદલતાં રોકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a notebook in an office. The owner may read and write in it, team members may only read it, and visitors may not open it at all.',
        gu: 'Office ની એક notebook વિચારો. માલિક તેમાં વાંચી અને લખી શકે, team ના સભ્યો ફક્ત વાંચી શકે, અને મુલાકાતીઓ ખોલી પણ ન શકે.',
      },
    },
    { type: 'h', text: { en: 'The three permissions', gu: 'ત્રણ permissions' } },
    {
      type: 'table',
      head: [
        { en: 'Letter and number', gu: 'અક્ષર અને નંબર' },
        { en: 'On a file', gu: 'File પર' },
        { en: 'On a folder', gu: 'Folder પર' },
      ],
      rows: [
        [{ en: '`r` = 4', gu: '`r` = 4' }, { en: 'Read the content.', gu: 'Content વાંચવું.' }, { en: 'List the names.', gu: 'નામ list કરવાં.' }],
        [{ en: '`w` = 2', gu: '`w` = 2' }, { en: 'Change the content.', gu: 'Content બદલવું.' }, { en: 'Create, rename and delete items inside.', gu: 'અંદર બનાવવું, rename અને delete કરવું.' }],
        [{ en: '`x` = 1', gu: '`x` = 1' }, { en: 'Run it as a program.', gu: 'Program તરીકે ચલાવવું.' }, { en: 'Enter it with `cd` and reach its files.', gu: '`cd` થી અંદર જવું અને files સુધી પહોંચવું.' }],
      ],
    },
    { type: 'h', text: { en: 'How the numbers work', gu: 'નંબર કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'Add the numbers for each kind of user. `rwx` is 4+2+1 = 7, `rw-` is 6, `r-x` is 5 and `r--` is 4. So `chmod 640` means owner 6, group 4 and others 0.',
        gu: 'દરેક પ્રકારના user માટે નંબર ઉમેરો. `rwx` એટલે 4+2+1 = 7, `rw-` એટલે 6, `r-x` એટલે 5 અને `r--` એટલે 4. એટલે `chmod 640` નો અર્થ owner 6, group 4 અને others 0.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '**Symbolic** form changes only what you name: `chmod u+x file` or `chmod go-w file`.', gu: '**Symbolic** રીત ફક્ત કહેલું જ બદલે છે: `chmod u+x file` અથવા `chmod go-w file`.' },
        { en: '**Numeric** form sets all of them at once: `chmod 755 file`.', gu: '**Numeric** રીત બધું એક સાથે set કરે છે: `chmod 755 file`.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `chmod 777` to fix an error. It lets everyone change the file. Find the real owner or group problem instead.', gu: 'Error સુધારવા `chmod 777` વાપરવું. તેનાથી બધા file બદલી શકે. તેના બદલે સાચો owner કે group નો problem શોધો.' },
        { en: 'Running `chmod -R 644` on a folder. Folders lose `x` and you cannot enter them.', gu: 'Folder પર `chmod -R 644` ચલાવવું. Folders માંથી `x` નીકળી જાય અને અંદર જઈ ન શકાય.' },
        { en: 'Testing on a Windows drive. It does not store Linux permissions the same way, so results can differ.', gu: 'Windows drive પર test કરવું. તે Linux permissions એ રીતે સાચવતું નથી, એટલે પરિણામ અલગ આવી શકે.' },
      ],
    },
    {
      type: 'p',
      text: {
        en: 'The outputs below are **samples** of what a Linux system shows.',
        gu: 'નીચેના outputs Linux system શું બતાવે છે તેના **samples** છે.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Read the permission string', gu: 'ઉદાહરણ 1: Permission string વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'The ten characters from `ls -l` are one type letter and three groups of three.',
        gu: '`ls -l` ના દસ અક્ષરોમાં એક type નો અક્ષર અને ત્રણ-ત્રણના ત્રણ ભાગ હોય છે.',
      },
    },
    {
      type: 'code',
      code: `-  rw-   r--   ---
|   |     |     |
|   |     |     +-- others: nothing      (0)
|   |     +-------- group : read         (4)
|   +-------------- owner : read, write  (6)
+------------------ type  : - file, d directory

result: 640`,
    },
    { type: 'h', text: { en: 'Example 2: Make a script runnable', gu: 'ઉદાહરણ 2: Script ને ચલાવી શકાય તેવી બનાવો' } },
    {
      type: 'p',
      text: {
        en: 'A new script normally has no `x` permission. Add it for the owner and then run the script.',
        gu: 'નવી script માં સામાન્ય રીતે `x` permission હોતી નથી. Owner માટે ઉમેરો અને પછી script ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p ~/practice/perm
cd ~/practice/perm
printf '#!/bin/bash\\necho "Backup started"\\n' > backup.sh

chmod u+x backup.sh
./backup.sh
ls -l backup.sh`,
      output: `Backup started
-rwxr--r-- 1 asha asha 34 Dec 15 10:30 backup.sh`,
    },
    { type: 'h', text: { en: 'Example 3: Protect a secret file', gu: 'ઉદાહરણ 3: Secret file સુરક્ષિત કરો' } },
    {
      type: 'p',
      text: {
        en: 'A settings file with a password should be readable only by its owner. `stat` prints the numeric mode.',
        gu: 'Password વાળી settings file ફક્ત owner વાંચી શકે તેવી હોવી જોઈએ. `stat` numeric mode છાપે છે.',
      },
    },
    {
      type: 'code',
      code: `echo "DB_PASSWORD=<your-password>" > .env
chmod 600 .env

stat -c '%a %A %n' .env`,
      output: `600 -rw------- .env`,
    },
    { type: 'h', text: { en: 'Example 4: Different rules for folders and files', gu: 'ઉદાહરણ 4: Folders અને files માટે અલગ નિયમ' } },
    {
      type: 'p',
      text: {
        en: 'For a website, folders usually need `755` and files `644`. `find` picks each kind separately, so files do not become runnable.',
        gu: 'Website માટે folders ને સામાન્ય રીતે `755` અને files ને `644` જોઈએ. `find` બંનેને અલગ પસંદ કરે છે, એટલે files executable નથી બનતી.',
      },
    },
    {
      type: 'code',
      code: `mkdir -p site/css
touch site/index.html site/css/main.css

find site -type d -exec chmod 755 {} +
find site -type f -exec chmod 644 {} +

stat -c '%a %n' site site/css site/index.html site/css/main.css`,
      output: `755 site
755 site/css
644 site/index.html
644 site/css/main.css`,
    },
    { type: 'h', text: { en: 'Example 5: A shared team folder', gu: 'ઉદાહરણ 5: Team નું shared folder' } },
    {
      type: 'p',
      text: {
        en: 'A realistic setup: the team group can read and write, others get nothing. The leading `2` sets **setgid**, so new files inside take the folder group. It assumes a group named `devs` that you belong to.',
        gu: 'એક વાસ્તવિક ગોઠવણ: team નો group વાંચી-લખી શકે, others ને કંઈ નહીં. આગળનો `2` **setgid** set કરે છે, એટલે અંદરની નવી files folder નો group લે છે. આમાં `devs` નામનો group છે અને તમે તેમાં છો એમ ધાર્યું છે.',
      },
    },
    {
      type: 'code',
      code: `sudo mkdir -p /srv/project
sudo chgrp devs /srv/project
sudo chmod 2770 /srv/project

ls -ld /srv/project`,
      output: `drwxrws--- 2 root devs 4096 Dec 15 10:35 /srv/project`,
    },
    {
      type: 'tip',
      text: {
        en: 'Give the smallest permission that still works. Start strict, then open only what is needed.',
        gu: 'કામ ચાલે તેટલી ઓછામાં ઓછી permission આપો. કડક શરૂ કરો, પછી જરૂર હોય તે જ ખોલો.',
      },
    },
  ],
  questions: [],
};

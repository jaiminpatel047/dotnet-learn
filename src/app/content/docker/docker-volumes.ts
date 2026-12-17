import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-volumes',
  title: { en: 'Volumes and bind mounts', gu: 'Volumes અને bind mounts' },
  summary: { en: 'Keep your data safe even when containers are deleted.', gu: 'Container delete થાય તો પણ data સાચવો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **mount** connects a folder inside a container to storage that lives outside it. A **volume** is storage managed by Docker. A **bind mount** is a folder or file that you choose on your own computer.',
        gu: '**Mount** container ની અંદરના folder ને બહાર રહેલા storage સાથે જોડે છે. **Volume** Docker સંભાળે તે storage છે. **Bind mount** તમારા computer પરનું તમે પસંદ કરેલું folder કે file છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Files written inside a container live in its own thin layer. When you remove the container, for example to upgrade it, those files disappear. A database without a volume loses everything.',
        gu: 'Container ની અંદર લખાતી files તેના પોતાના પાતળા layer માં રહે છે. Upgrade જેવા કારણે container કાઢો તો તે files જતી રહે છે. Volume વગરનું database બધું ગુમાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A container is like a **hotel room**: when you check out, the room is cleared. A volume is a **bank locker** that stays even when you change hotels. A bind mount is **your own bag** that you carry in and can open from both sides.',
        gu: 'Container **hotel ના રૂમ** જેવું છે: checkout કરો એટલે રૂમ ખાલી થાય. Volume **bank locker** છે, hotel બદલો તો પણ રહે. Bind mount **તમારી પોતાની બેગ** છે, જે સાથે લાવો છો અને બંને બાજુથી ખોલી શકો છો.',
      },
    },
    { type: 'h', text: { en: 'The three kinds of mounts', gu: 'ત્રણ પ્રકારના mounts' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'Written as', gu: 'લખાય છે' },
        { en: 'Best for', gu: 'શેના માટે' },
      ],
      rows: [
        [{ en: 'Named volume', gu: 'Named volume' }, { en: '`-v data:/path`', gu: '`-v data:/path`' }, { en: 'Database data and uploads.', gu: 'Database નો data અને uploads.' }],
        [{ en: 'Bind mount', gu: 'Bind mount' }, { en: '`-v ./folder:/path`', gu: '`-v ./folder:/path`' }, { en: 'Source code and config files in development.', gu: 'Development માં source code અને config files.' }],
        [{ en: 'tmpfs', gu: 'tmpfs' }, { en: '`--tmpfs /path`', gu: '`--tmpfs /path`' }, { en: 'Temporary data kept only in memory (Linux).', gu: 'ફક્ત memory માં રહેતો કામચલાઉ data (Linux).' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'With `-v`, a plain name on the left (`data`) means a volume. A path (`./site` or a full path) means a bind mount.', gu: '`-v` માં ડાબી બાજુ સાદું નામ (`data`) એટલે volume. Path (`./site` કે પૂરો path) એટલે bind mount.' },
        { en: 'A volume is created automatically the first time you use it.', gu: 'પહેલી વાર વાપરો ત્યારે volume આપોઆપ બને છે.' },
        { en: 'An **empty** named volume first receives the files the image already has at that path.', gu: '**ખાલી** named volume માં પહેલાં image ના તે path પરની files આવે છે.' },
        { en: 'A bind mount **hides** whatever the image had at that path.', gu: 'Bind mount તે path પર image માં જે હતું તેને **ઢાંકી દે છે**.' },
        { en: 'Add `:ro` to make a mount read-only. The longer `--mount type=...,src=...,dst=...` syntax does the same job and is clearer.', gu: 'Mount ને read-only કરવા `:ro` ઉમેરો. લાંબું `--mount type=...,src=...,dst=...` લખાણ પણ એ જ કામ કરે છે અને વધુ સ્પષ્ટ છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે કયું વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use a **volume** for data that the container owns, such as databases. Use a **bind mount** when you want to edit files on your computer and see the change inside the container at once.',
        gu: 'Database જેવા container ના પોતાના data માટે **volume** વાપરો. Computer પર files બદલો અને container માં તરત અસર જોવી હોય ત્યારે **bind mount** વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Mounting the wrong path. Check the image documentation. For `postgres:18` mount `/var/lib/postgresql`; versions 17 and older used `/var/lib/postgresql/data`.', gu: 'ખોટો path mount કરવો. Image ના documentation તપાસો. `postgres:18` માટે `/var/lib/postgresql` mount કરો; 17 અને જૂનાં version `/var/lib/postgresql/data` વાપરતાં.' },
        { en: '`docker compose down -v` or `docker volume rm` deletes data for good.', gu: '`docker compose down -v` કે `docker volume rm` data કાયમ માટે કાઢી નાખે છે.' },
        { en: 'A typo in the volume name silently creates a new, empty volume.', gu: 'Volume ના નામમાં ટાઇપિંગ ભૂલ ચૂપચાપ નવું ખાલી volume બનાવી દે છે.' },
        { en: 'Treating a volume as a backup. It is a single copy on one machine.', gu: 'Volume ને backup માનવું. તે એક machine પરની એક જ copy છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: See data disappear and survive', gu: 'ઉદાહરણ 1: Data ગુમ થતો અને બચતો જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Each command starts a **new** container. Only the file written into the volume survives.',
        gu: 'દરેક command **નવું** container શરૂ કરે છે. ફક્ત volume માં લખેલી file બચે છે.',
      },
    },
    {
      type: 'code',
      code: `docker run --rm alpine sh -c "echo hi > /note.txt"
docker run --rm alpine cat /note.txt

docker run --rm -v notes:/data alpine sh -c "echo hi > /data/note.txt"
docker run --rm -v notes:/data alpine cat /data/note.txt`,
      output: `cat: can't open '/note.txt': No such file or directory
hi`,
    },
    { type: 'h', text: { en: 'Example 2: Manage volumes', gu: 'ઉદાહરણ 2: Volumes સંભાળો' } },
    {
      type: 'p',
      text: {
        en: 'Create, list, inspect and remove a volume.',
        gu: 'Volume બનાવો, યાદી જુઓ, તપાસો અને કાઢો.',
      },
    },
    {
      type: 'code',
      code: `docker volume create uploads
docker volume ls
docker volume inspect uploads
docker volume rm uploads`,
      output: `uploads
DRIVER    VOLUME NAME
local     notes
local     uploads
[
    {
        "Driver": "local",
        "Mountpoint": "/var/lib/docker/volumes/uploads/_data",
        "Name": "uploads",
        ...
    }
]
uploads`,
    },
    {
      type: 'p',
      text: {
        en: 'On Docker Desktop the `Mountpoint` is inside the Linux virtual machine, not directly on your Windows drive.',
        gu: 'Docker Desktop પર `Mountpoint` Linux virtual machine ની અંદર હોય છે, સીધું તમારી Windows drive પર નહીં.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Live editing with a bind mount', gu: 'ઉદાહરણ 3: Bind mount થી live editing' } },
    {
      type: 'p',
      text: {
        en: 'Create a `site` folder with an `index.html`. Edit the file, refresh the browser, and the change appears without rebuilding.',
        gu: '`index.html` વાળું `site` folder બનાવો. File બદલો, browser refresh કરો, અને rebuild વગર ફેરફાર દેખાશે.',
      },
    },
    {
      type: 'code',
      code: `docker run -d --name site -p 8080:80 -v \${PWD}/site:/usr/share/nginx/html:ro nginx:alpine

# same thing with the longer syntax
docker run -d --name site2 -p 8081:80 --mount type=bind,src=\${PWD}/site,dst=/usr/share/nginx/html,readonly nginx:alpine`,
    },
    {
      type: 'p',
      text: {
        en: '`${PWD}` means the current folder, in PowerShell and in bash. `:ro` stops the container from changing your files.',
        gu: '`${PWD}` એટલે ચાલુ folder, PowerShell અને bash બંનેમાં. `:ro` container ને તમારી files બદલતાં રોકે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: A database that survives upgrades', gu: 'ઉદાહરણ 4: Upgrade પછી પણ ટકતું database' } },
    {
      type: 'p',
      text: {
        en: 'Create a table, remove the container completely, start a new one with the same volume and find the table still there. The password is in `db.env`.',
        gu: 'Table બનાવો, container પૂરું કાઢી નાખો, એ જ volume સાથે નવું શરૂ કરો, અને table હજી ત્યાં જ મળશે. Password `db.env` માં છે.',
      },
    },
    {
      type: 'code',
      code: `# db.env contains: POSTGRES_PASSWORD=<your-password>

docker run -d --name db --env-file db.env -v pgdata:/var/lib/postgresql postgres:18

# wait a few seconds for the database to start
docker exec db psql -U postgres -c "CREATE TABLE city (name text);"
docker exec db psql -U postgres -c "INSERT INTO city VALUES ('Surat');"

docker rm -f db
docker run -d --name db --env-file db.env -v pgdata:/var/lib/postgresql postgres:18

# wait again
docker exec db psql -U postgres -c "SELECT name FROM city;"`,
      output: `...
CREATE TABLE
INSERT 0 1
db
...
 name
-------
 Surat
(1 row)`,
    },
    { type: 'h', text: { en: 'Example 5: Backup and restore', gu: 'ઉદાહરણ 5: Backup અને restore' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task, using the `db` container from Example 4. A temporary helper container packs the volume into a file in your current folder. Stop the database first so the files are not changing during the copy.',
        gu: 'ઉદાહરણ 4 ના `db` container સાથેનું વાસ્તવિક કામ. એક કામચલાઉ helper container volume ને તમારા ચાલુ folder ની file માં pack કરે છે. Copy વખતે files બદલાય નહીં તે માટે પહેલાં database અટકાવો.',
      },
    },
    {
      type: 'code',
      code: `# backup
docker stop db
docker run --rm -v pgdata:/data:ro -v \${PWD}:/backup alpine tar czf /backup/pgdata.tar.gz -C /data .
docker start db

# restore into a new, empty volume
docker run --rm -v pgdata-copy:/data -v \${PWD}:/backup alpine tar xzf /backup/pgdata.tar.gz -C /data

# a database dump, taken while the database is running
docker exec db pg_dump -U postgres -f /tmp/backup.sql postgres
docker cp db:/tmp/backup.sql ./backup.sql`,
    },
    {
      type: 'list',
      items: [
        { en: 'The `tar` copy works for any volume, but restore it only with the same database major version.', gu: '`tar` copy કોઈ પણ volume માટે ચાલે છે, પણ restore એ જ database major version સાથે કરો.' },
        { en: 'A dump (`pg_dump`) is the safer choice for databases and works across versions.', gu: 'Database માટે dump (`pg_dump`) વધુ સુરક્ષિત છે અને જુદા versions વચ્ચે કામ કરે છે.' },
        { en: 'Copy backups to another machine, and test a restore now and then.', gu: 'Backup બીજા machine પર copy કરો, અને ક્યારેક restore કરીને ચકાસો.' },
      ],
    },
  ],
  questions: [],
};

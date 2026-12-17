import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-images-containers',
  title: { en: 'Everyday image and container commands', gu: 'Images અને containers ના રોજના commands' },
  summary: { en: 'List, stop, inspect, debug and clean up your containers and images.', gu: 'Containers અને images ની યાદી જુઓ, અટકાવો, તપાસો, debug કરો અને સાફ કરો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An **image** is a read-only package. A **container** is a running (or stopped) copy of an image with a thin layer where it can write files. A handful of commands lets you manage both.',
        gu: '**Image** ફક્ત વાંચી શકાય તેવું package છે. **Container** image ની ચાલતી (કે અટકેલી) copy છે, જેમાં files લખવા માટે એક પાતળું layer હોય છે. થોડા commands થી બંને સંભાળી શકાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Containers run quietly in the background. You need to see which ones are running, read what they print, look inside when something is wrong, and delete old ones before the disk fills up.',
        gu: 'Containers ચૂપચાપ background માં ચાલે છે. કયાં ચાલે છે તે જોવું, તે શું print કરે છે તે વાંચવું, કંઈ બગડે ત્યારે અંદર જોવું, અને disk ભરાય તે પહેલાં જૂનાં કાઢવાં પડે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'An image is like a **cake mould**, and containers are the cakes made from it. Eating or spoiling one cake does not change the mould. You can always make a fresh one.',
        gu: 'Image **કેકના બીબા** જેવી છે, અને containers તેમાંથી બનેલી કેક. એક કેક ખાવાથી કે બગડવાથી બીબું બદલાતું નથી. તમે હંમેશાં નવી બનાવી શકો.',
      },
    },
    { type: 'h', text: { en: 'The life of a container', gu: 'Container નું જીવનચક્ર' } },
    {
      type: 'p',
      text: {
        en: 'A container is **created**, then **running**, then **stopped** (Docker shows `Exited`), and finally **removed**. A stopped container keeps its files until you remove it.',
        gu: 'Container પહેલાં **created**, પછી **running**, પછી **stopped** (Docker `Exited` બતાવે છે), અને છેલ્લે **removed** થાય છે. અટકેલું container કાઢો નહીં ત્યાં સુધી તેની files સાચવે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'તે શું કરે છે' },
      ],
      rows: [
        [{ en: '`docker pull nginx`', gu: '`docker pull nginx`' }, { en: 'Download an image.', gu: 'Image download કરે.' }],
        [{ en: '`docker image ls`', gu: '`docker image ls`' }, { en: 'List images (same as `docker images`).', gu: 'Images ની યાદી (`docker images` જેવું જ).' }],
        [{ en: '`docker ps -a`', gu: '`docker ps -a`' }, { en: 'List all containers, stopped ones too.', gu: 'બધાં containers ની યાદી, અટકેલાં પણ.' }],
        [{ en: '`docker stop` / `start`', gu: '`docker stop` / `start`' }, { en: 'Stop or start an existing container.', gu: 'હાજર container અટકાવે કે શરૂ કરે.' }],
        [{ en: '`docker logs`', gu: '`docker logs`' }, { en: 'Show what the container printed.', gu: 'Container એ print કરેલું બતાવે.' }],
        [{ en: '`docker exec`', gu: '`docker exec`' }, { en: 'Run a command inside a running container.', gu: 'ચાલતા container ની અંદર command ચલાવે.' }],
        [{ en: '`docker inspect`', gu: '`docker inspect`' }, { en: 'All details in JSON.', gu: 'JSON માં બધી વિગત.' }],
        [{ en: '`docker rm` / `rmi`', gu: '`docker rm` / `rmi`' }, { en: 'Remove a container / an image.', gu: 'Container / image કાઢે.' }],
      ],
    },
    { type: 'h', text: { en: 'How names and tags work', gu: 'નામ અને tags કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'An image name looks like `registry/repository:tag`. `nginx` really means `docker.io/library/nginx:latest`. The word `latest` is only a default tag name. It does not promise the newest version, so name a version such as `redis:8` or `postgres:18`.',
        gu: 'Image નું નામ `registry/repository:tag` જેવું હોય છે. `nginx` નો ખરો અર્થ `docker.io/library/nginx:latest` છે. `latest` ફક્ત default tag નું નામ છે. તે સૌથી નવા version ની ખાતરી નથી આપતું, એટલે `redis:8` કે `postgres:18` જેવું version લખો.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use these commands every day while developing. When an app misbehaves, follow this order: `docker ps -a` (is it running?), `docker logs` (what did it say?), `docker inspect` (how was it set up?), `docker exec` (look inside).',
        gu: 'Development માં આ commands રોજ વપરાય છે. App બરાબર ન ચાલે ત્યારે આ ક્રમ રાખો: `docker ps -a` (ચાલે છે?), `docker logs` (તેણે શું કહ્યું?), `docker inspect` (કેવી રીતે ગોઠવાયું?), `docker exec` (અંદર જુઓ).',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Using `docker run` again** when you wanted `docker start`. `run` always creates a new container.', gu: '`docker start` ને બદલે **ફરી `docker run`** વાપરવું. `run` દર વખતે નવું container બનાવે છે.' },
        { en: '**Looking only at `docker ps`**. A crashed container shows up only with `-a`.', gu: '**ફક્ત `docker ps` જોવું**. Crash થયેલું container `-a` થી જ દેખાય.' },
        { en: '**Removing an image that a container still uses**. Remove the container first.', gu: '**Container હજી વાપરતું હોય તે image કાઢવી**. પહેલાં container કાઢો.' },
        { en: '**Running `prune` without reading the warning**. Deleted things do not come back.', gu: '**ચેતવણી વાંચ્યા વગર `prune` ચલાવવું**. કાઢેલી વસ્તુ પાછી આવતી નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Download and list images', gu: 'ઉદાહરણ 1: Images download કરો અને જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Pull two images and compare their sizes.',
        gu: 'બે images pull કરો અને તેમનું કદ સરખાવો.',
      },
    },
    {
      type: 'code',
      code: `docker pull nginx
docker pull nginx:alpine
docker image ls`,
      output: `REPOSITORY   TAG      IMAGE ID   CREATED   SIZE
nginx        latest   1a2b...    ...       about 190MB
nginx        alpine   3c4d...    ...       about 50MB`,
    },
    {
      type: 'p',
      text: {
        en: 'The numbers are only an idea, and the table layout differs between Docker versions. Alpine based images are usually much smaller.',
        gu: 'આંકડા ફક્ત અંદાજ માટે છે, અને table નો દેખાવ Docker version પ્રમાણે બદલાય છે. Alpine આધારિત images સામાન્ય રીતે ઘણી નાની હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Stop, start and remove', gu: 'ઉદાહરણ 2: અટકાવો, શરૂ કરો અને કાઢો' } },
    {
      type: 'p',
      text: {
        en: 'One container goes through its whole life.',
        gu: 'એક container તેનું આખું જીવનચક્ર જુએ છે.',
      },
    },
    {
      type: 'code',
      code: `docker run -d --name web nginx:alpine
docker stop web
docker ps -a
docker start web
docker stop web
docker rm web`,
      output: `7e8f...
web
CONTAINER ID   IMAGE          ...   STATUS                     NAMES
7e8f           nginx:alpine   ...   Exited (0) 2 seconds ago   web
web
web
web`,
    },
    { type: 'h', text: { en: 'Example 3: Read logs and look inside', gu: 'ઉદાહરણ 3: Logs વાંચો અને અંદર જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Logs show what the app printed. `exec` lets you run commands inside the container.',
        gu: 'Logs માં app એ print કરેલું દેખાય છે. `exec` થી container ની અંદર commands ચલાવી શકાય.',
      },
    },
    {
      type: 'code',
      code: `docker run -d --name web -p 8080:80 nginx:alpine

docker logs --tail 20 web
docker logs -f web          # follow live, stop with Ctrl + C

docker exec web ls /usr/share/nginx/html
docker exec -it web sh      # open a shell, leave with: exit`,
      output: `...
50x.html
index.html`,
    },
    {
      type: 'p',
      text: {
        en: 'Alpine images have `sh` but not `bash`.',
        gu: 'Alpine images માં `sh` હોય છે, `bash` નહીં.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Inspect, copy files and watch usage', gu: 'ઉદાહરણ 4: તપાસો, files copy કરો અને વપરાશ જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'This continues with the `web` container from Example 3.',
        gu: 'આમાં ઉદાહરણ 3 નું `web` container જ આગળ વપરાય છે.',
      },
    },
    {
      type: 'code',
      code: `docker inspect -f "{{.State.Status}}" web
docker port web

docker cp web:/etc/nginx/nginx.conf ./nginx.conf
docker cp ./nginx.conf web:/tmp/nginx.conf

docker stats --no-stream web`,
      output: `running
80/tcp -> 0.0.0.0:8080
...
CONTAINER ID   NAME   CPU %   MEM USAGE / LIMIT   ...
7e8f           web    0.00%   10MiB / 7.6GiB      ...`,
    },
    {
      type: 'p',
      text: {
        en: '`-f` picks one value out of the large JSON that `inspect` prints.',
        gu: '`inspect` નું મોટું JSON આવે છે, તેમાંથી `-f` એક value કાઢી આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Debug a crash and clean up', gu: 'ઉદાહરણ 5: Crash શોધો અને સફાઈ કરો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case: a database container stops at once. We forgot to give it a password, and the logs tell us so. Then we free disk space.',
        gu: 'એક વાસ્તવિક સ્થિતિ: database container તરત અટકી જાય છે. આપણે password આપવાનું ભૂલ્યા, અને logs તે કહે છે. પછી disk જગ્યા ખાલી કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `docker run -d --name db postgres:18
docker ps -a --filter name=db
docker logs db

docker rm db

docker system df
docker container prune      # stopped containers
docker image prune          # untagged (dangling) images`,
      output: `...
Exited (1) ...
Error: Database is uninitialized and superuser password is not specified.
...`,
    },
    {
      type: 'list',
      items: [
        { en: 'The fix is to run it again with `--env-file db.env`, which holds `POSTGRES_PASSWORD=<your-password>`.', gu: 'ઉપાય છે `--env-file db.env` સાથે ફરી ચલાવવું, જેમાં `POSTGRES_PASSWORD=<your-password>` હોય.' },
        { en: '`docker system prune -a` removes much more, including every image that no container uses. Use it with care.', gu: '`docker system prune -a` ઘણું વધુ કાઢે છે, કોઈ container ન વાપરતું હોય તે દરેક image સહિત. સાવચેતીથી વાપરો.' },
      ],
    },
  ],
  questions: [],
};

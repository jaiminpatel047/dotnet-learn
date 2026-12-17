import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-compose-basics',
  title: { en: 'Docker Compose Basics', gu: 'Docker Compose ની શરૂઆત' },
  summary: { en: 'Describe many containers in one file and start them with one command.', gu: 'ઘણાં containers ને એક file માં લખો અને એક command થી ચલાવો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Docker Compose** is a tool that runs an application made of several containers. You write them in a file called `compose.yaml`, and start everything with `docker compose up`.',
        gu: '**Docker Compose** ઘણાં containers વાળી application ચલાવવાનું સાધન છે. તમે તે `compose.yaml` file માં લખો છો, અને `docker compose up` થી બધું ચાલુ કરો છો.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A real app needs an API, a database, a cache and a website. Without Compose you type four long `docker run` commands, in the right order, every day. With Compose the whole setup is written once, saved in Git, and shared with the team.',
        gu: 'સાચી app ને API, database, cache અને website જોઈએ. Compose વગર તમારે રોજ ચાર લાંબા `docker run` commands સાચા ક્રમમાં લખવા પડે. Compose સાથે આખું setup એક વાર લખાય, Git માં save થાય અને team સાથે વહેંચાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A wedding needs a cook, a decorator and a music band. Instead of calling each one every morning, you give one **event plan** to a manager. The plan is `compose.yaml` and the manager is Compose.',
        gu: 'લગ્નમાં રસોઈયો, decorator અને band જોઈએ. દરેકને રોજ phone કરવાને બદલે તમે manager ને એક **કાર્યક્રમની યાદી** આપો છો. તે યાદી `compose.yaml` છે અને manager Compose છે.',
      },
    },
    { type: 'h', text: { en: 'Words to know', gu: 'જાણવા જેવા શબ્દો' } },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Service', gu: 'Service' }, { en: 'One part of the app, such as `api` or `db`. It runs as one or more containers.', gu: 'App નો એક ભાગ, જેમ કે `api` કે `db`. તે એક કે વધુ containers તરીકે ચાલે છે.' }],
        [{ en: 'Project', gu: 'Project' }, { en: 'All services of one file. By default its name is the folder name.', gu: 'એક file ની બધી services. સામાન્ય રીતે તેનું નામ folder નું નામ હોય છે.' }],
        [{ en: 'Network', gu: 'Network' }, { en: 'Created automatically. Services reach each other by service name.', gu: 'આપોઆપ બને છે. Services એકબીજાને service ના નામથી મળે છે.' }],
        [{ en: 'Volume', gu: 'Volume' }, { en: 'Storage that stays even when containers are removed.', gu: 'Containers કાઢી નાખો તો પણ રહેતો સંગ્રહ.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The file is written in **YAML**. Spaces show what belongs inside what, so indentation matters. Do not use tabs.', gu: 'File **YAML** માં લખાય છે. શું કોની અંદર છે તે space થી દેખાય છે, એટલે indentation મહત્વનું છે. Tab ન વાપરો.' },
        { en: 'Each service uses either `image` (ready-made) or `build` (your Dockerfile).', gu: 'દરેક service `image` (તૈયાર) અથવા `build` (તમારી Dockerfile) વાપરે છે.' },
        { en: 'New files do not need a `version:` line. Compose v2 and later ignore it.', gu: 'નવી files માં `version:` line જોઈતી નથી. Compose v2 અને પછીનાં તેને અવગણે છે.' },
        { en: 'The command is `docker compose` (with a space). The old `docker-compose` tool is retired.', gu: 'Command `docker compose` છે (space સાથે). જૂનું `docker-compose` બંધ થયું છે.' },
      ],
    },
    { type: 'h', text: { en: 'Daily commands', gu: 'રોજના commands' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'What it does', gu: 'તે શું કરે' },
      ],
      rows: [
        [{ en: '`docker compose up -d`', gu: '`docker compose up -d`' }, { en: 'Create and start everything in the background.', gu: 'બધું બનાવીને પાછળ (background) ચાલુ કરે.' }],
        [{ en: '`docker compose ps`', gu: '`docker compose ps`' }, { en: 'Show the containers of this project.', gu: 'આ project ના containers બતાવે.' }],
        [{ en: '`docker compose logs -f api`', gu: '`docker compose logs -f api`' }, { en: 'Follow the log of one service.', gu: 'એક service નો log સતત બતાવે.' }],
        [{ en: '`docker compose stop`', gu: '`docker compose stop`' }, { en: 'Stop containers but keep them.', gu: 'Containers રોકે પણ રાખે.' }],
        [{ en: '`docker compose down`', gu: '`docker compose down`' }, { en: 'Stop and remove containers and networks.', gu: 'Containers અને networks રોકીને કાઢે.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use Compose on your own computer, in testing, and on a single small server. When you need many servers working together, look at orchestration tools.',
        gu: 'તમારા computer પર, testing માં અને એક નાના server પર Compose વાપરો. ઘણાં servers ભેગાં ચલાવવાં હોય તો orchestration tools જુઓ.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `localhost` to reach another service. Inside a container `localhost` means that same container. Use the service name.', gu: 'બીજી service માટે `localhost` વાપરવું. Container ની અંદર `localhost` એટલે એ જ container. Service નું નામ વાપરો.' },
        { en: 'Running `docker compose down -v` without thinking. `-v` **permanently deletes** the volumes, including your database data.', gu: 'વિચાર્યા વગર `docker compose down -v` ચલાવવું. `-v` volumes ને **કાયમ માટે delete** કરે છે, database નો data પણ.' },
        { en: 'Changing code and running only `up -d`. Add `--build` so the image is built again.', gu: 'Code બદલીને ફક્ત `up -d` ચલાવવું. Image ફરી બને તે માટે `--build` ઉમેરો.' },
        { en: 'Writing ports without quotes. Always write `"8080:80"` as text.', gu: 'Ports quotes વગર લખવા. હંમેશાં `"8080:80"` ને text તરીકે લખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One service', gu: 'ઉદાહરણ 1: એક service' } },
    {
      type: 'p',
      text: {
        en: 'The smallest useful file: one web server.',
        gu: 'સૌથી નાની કામની file: એક web server.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"

# terminal
#   docker compose up -d
#   curl -I http://localhost:8080
#   docker compose down`,
    },
    {
      type: 'p',
      text: {
        en: '`"8080:80"` means port 8080 on your computer goes to port 80 in the container.',
        gu: '`"8080:80"` એટલે તમારા computer નો port 8080 container ના port 80 પર જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Two services talking by name', gu: 'ઉદાહરણ 2: નામથી વાત કરતી બે services' } },
    {
      type: 'p',
      text: {
        en: 'A client service pings a Redis service using the name `cache`.',
        gu: 'એક client service `cache` નામથી Redis service ને ping કરે છે.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
services:
  cache:
    image: redis:8-alpine
  client:
    image: redis:8-alpine
    depends_on:
      - cache
    command: redis-cli -h cache PING

# terminal
#   docker compose up -d cache
#   docker compose run --rm client`,
      output: `PONG`,
    },
    {
      type: 'p',
      text: {
        en: 'No IP address and no published port were needed. The project network gives every service a name.',
        gu: 'કોઈ IP address કે publish કરેલો port જોઈતો નથી. Project નું network દરેક service ને નામ આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Keep data in a volume', gu: 'ઉદાહરણ 3: Data volume માં રાખો' } },
    {
      type: 'p',
      text: {
        en: 'Containers can be thrown away. A named volume keeps the data safe.',
        gu: 'Containers ફેંકી શકાય છે. નામ વાળું volume data સાચવે છે.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
services:
  cache:
    image: redis:8-alpine
    command: redis-server --appendonly yes
    volumes:
      - cache-data:/data

volumes:
  cache-data:

# terminal
#   docker compose up -d
#   docker compose exec cache redis-cli SET city Surat
#   docker compose down
#   docker compose up -d
#   docker compose exec cache redis-cli GET city`,
      output: `OK
"Surat"`,
    },
    {
      type: 'p',
      text: {
        en: 'The output shows the replies of `SET` and `GET`. The value survived `down` because the volume was not deleted.',
        gu: 'Output માં `SET` અને `GET` ના જવાબ છે. Volume delete થયું ન હોવાથી `down` પછી પણ value બચી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Build your own image', gu: 'ઉદાહરણ 4: તમારી પોતાની image build કરો' } },
    {
      type: 'p',
      text: {
        en: 'Compose builds the Dockerfile in the `./api` folder and then runs it.',
        gu: 'Compose `./api` folder ની Dockerfile build કરે છે અને પછી ચલાવે છે.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
services:
  api:
    build:
      context: ./api
      dockerfile: Dockerfile
    image: shop-api:dev
    ports:
      - "5000:8080"
    environment:
      ASPNETCORE_ENVIRONMENT: Development
    restart: unless-stopped

# terminal
#   docker compose up -d --build
#   docker compose logs -f api`,
    },
    {
      type: 'list',
      items: [
        { en: '.NET container images listen on port **8080** by default, so we map to 8080.', gu: '.NET container images સામાન્ય રીતે port **8080** પર સાંભળે છે, એટલે 8080 સાથે જોડ્યું.' },
        { en: '`restart: unless-stopped` starts the container again after a crash or reboot.', gu: '`restart: unless-stopped` crash કે reboot પછી container ફરી ચાલુ કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: A small shop stack', gu: 'ઉદાહરણ 5: એક નાનું shop setup' } },
    {
      type: 'p',
      text: {
        en: 'Website, API and cache together, with the daily commands you will use.',
        gu: 'Website, API અને cache એકસાથે, રોજ વપરાતા commands સાથે.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
name: shop

services:
  web:
    build: ./web
    ports:
      - "8080:80"
    depends_on:
      - api

  api:
    build: ./api
    environment:
      ConnectionStrings__Redis: cache:6379
    depends_on:
      - cache

  cache:
    image: redis:8-alpine
    volumes:
      - cache-data:/data

volumes:
  cache-data:

# terminal
#   docker compose up -d --build
#   docker compose ps
#   docker compose logs --tail 50 api
#   docker compose exec cache redis-cli PING
#   docker compose restart api
#   docker compose down`,
    },
    {
      type: 'list',
      items: [
        { en: 'Only `web` publishes a port. `api` and `cache` stay private inside the network.', gu: 'ફક્ત `web` port publish કરે છે. `api` અને `cache` network ની અંદર ખાનગી રહે છે.' },
        { en: '`depends_on` here controls only the **start order**. It does not wait until a service is ready.', gu: 'અહીં `depends_on` ફક્ત **ચાલુ થવાનો ક્રમ** નક્કી કરે છે. Service તૈયાર થાય ત્યાં સુધી રાહ નથી જોતું.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Run `docker compose config` after editing. It checks the file and shows how Compose understood it.',
        gu: 'File બદલ્યા પછી `docker compose config` ચલાવો. તે file ચકાસે છે અને Compose તેને કેવી રીતે સમજ્યું તે બતાવે છે.',
      },
    },
  ],
  questions: [],
};

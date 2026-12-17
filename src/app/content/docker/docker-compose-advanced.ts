import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-compose-advanced',
  title: { en: 'Docker Compose Advanced', gu: 'Docker Compose માં આગળ' },
  summary: { en: 'Healthchecks, safe start order, profiles, override files and scaling.', gu: 'Healthcheck, સલામત start ક્રમ, profiles, override files અને scaling.' },
  difficulty: 'Hard',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Basic Compose starts containers. The advanced features answer harder questions: Is the service **really ready**? What must finish first? Which services are needed **today**? What is different on a developer machine? Can we run **three copies**?',
        gu: 'સાદું Compose containers ચાલુ કરે છે. આગળની સુવિધાઓ અઘરા પ્રશ્નોના જવાબ આપે છે: Service **ખરેખર તૈયાર** છે? પહેલાં શું પૂરું થવું જોઈએ? **આજે** કઈ services જોઈએ? Developer ના machine પર શું અલગ છે? **ત્રણ નકલ** ચલાવી શકાય?',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A database container may be "running" while the database inside is still starting. An API that connects too early crashes. A healthcheck lets Compose wait for the real thing.',
        gu: 'Database container "running" હોય તો પણ અંદરનું database હજી ચાલુ થતું હોઈ શકે. વહેલું connect કરતી API crash થાય છે. Healthcheck થી Compose સાચી તૈયારી સુધી રાહ જુએ છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A shop shutter being open does not mean tea is ready. You ask "is the tea ready?" every few minutes. That question is the **healthcheck**, and you drink only after the answer is yes.',
        gu: 'દુકાનનું શટર ખુલ્લું હોવું એટલે ચા તૈયાર છે એમ નહીં. તમે થોડી થોડી વારે પૂછો છો "ચા બની?". એ પ્રશ્ન **healthcheck** છે, અને જવાબ હા હોય પછી જ ચા પીવાય.',
      },
    },
    { type: 'h', text: { en: 'depends_on conditions', gu: 'depends_on ની શરતો' } },
    {
      type: 'table',
      head: [
        { en: 'Condition', gu: 'શરત' },
        { en: 'Wait until the other service', gu: 'બીજી service આ થાય ત્યાં સુધી રાહ' },
      ],
      rows: [
        [{ en: '`service_started`', gu: '`service_started`' }, { en: 'has started (the default).', gu: 'ચાલુ થાય (default).' }],
        [{ en: '`service_healthy`', gu: '`service_healthy`' }, { en: 'passes its healthcheck.', gu: 'તેનું healthcheck પાસ કરે.' }],
        [{ en: '`service_completed_successfully`', gu: '`service_completed_successfully`' }, { en: 'has finished with exit code 0.', gu: 'exit code 0 સાથે પૂરી થાય.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'A **healthcheck** is a command that runs inside the container. Exit code 0 means healthy.', gu: '**Healthcheck** container ની અંદર ચાલતો command છે. Exit code 0 એટલે healthy.' },
        { en: '`interval` is the gap between checks, `retries` is how many failures make it unhealthy, and `start_period` is warm-up time when failures do not count.', gu: '`interval` બે ચકાસણી વચ્ચેનો સમય, `retries` કેટલી નિષ્ફળતા પછી unhealthy, અને `start_period` શરૂઆતનો સમય જ્યારે નિષ્ફળતા ગણાતી નથી.' },
        { en: 'A **profile** is a label. A service with a profile starts only when that profile is turned on.', gu: '**Profile** એક label છે. Profile વાળી service તે profile ચાલુ કરો ત્યારે જ ચાલે છે.' },
        { en: '`compose.override.yaml` is read automatically on top of `compose.yaml`.', gu: '`compose.override.yaml` આપોઆપ `compose.yaml` ની ઉપર વંચાય છે.' },
        { en: '**Scaling** runs several containers of one service.', gu: '**Scaling** એક service ના ઘણાં containers ચલાવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Add healthchecks to databases and caches almost always. Use profiles for optional tools, override files for developer-only settings, and scaling for services that keep no data of their own.',
        gu: 'Database અને cache માં લગભગ હંમેશાં healthcheck મૂકો. વૈકલ્પિક tools માટે profiles, ફક્ત developer ના settings માટે override files, અને પોતાનો data ન રાખતી services માટે scaling વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `curl` in a healthcheck when the image does not contain `curl`. The service stays unhealthy forever.', gu: 'Image માં `curl` ન હોય છતાં healthcheck માં વાપરવું. Service હંમેશાં unhealthy રહે છે.' },
        { en: 'Writing `$PASSWORD` in a test command. Write `$$PASSWORD` so the container, not Compose, reads it.', gu: 'Test command માં `$PASSWORD` લખવું. `$$PASSWORD` લખો, જેથી Compose નહીં પણ container તે વાંચે.' },
        { en: 'Scaling a service that has `container_name` or a fixed host port. The second copy cannot start.', gu: '`container_name` કે પાકો host port ધરાવતી service ને scale કરવી. બીજી નકલ ચાલુ થઈ શકતી નથી.' },
        { en: 'Expecting an unhealthy container to restart. A restart policy reacts to the process **exiting**, not to a failed healthcheck.', gu: 'Unhealthy container restart થશે એમ માનવું. Restart policy process **બંધ થવા** પર કામ કરે છે, healthcheck નિષ્ફળ થવા પર નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A healthcheck for Redis', gu: 'ઉદાહરણ 1: Redis માટે healthcheck' } },
    {
      type: 'p',
      text: {
        en: 'Ask Redis to answer `PING` every 5 seconds.',
        gu: 'દર 5 second Redis ને `PING` નો જવાબ આપવા કહો.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
services:
  cache:
    image: redis:8-alpine
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      timeout: 3s
      retries: 5
      start_period: 5s

# terminal
#   docker compose up -d --wait
#   docker compose ps`,
    },
    {
      type: 'p',
      text: {
        en: '`--wait` returns only after the services are running or healthy. `docker compose ps` then shows `(healthy)` in the status.',
        gu: '`--wait` services running કે healthy થાય પછી જ પાછું આવે છે. પછી `docker compose ps` ના status માં `(healthy)` દેખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Database, then setup job, then API', gu: 'ઉદાહરણ 2: પહેલાં database, પછી setup job, પછી API' } },
    {
      type: 'p',
      text: {
        en: 'The database must be healthy, a one-time job creates the database, and only then the API starts.',
        gu: 'Database healthy થવું જોઈએ, એક વાર ચાલતી job database બનાવે, અને ત્યાર પછી જ API ચાલુ થાય.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml  (.env holds DB_PASSWORD=<your-password>)
services:
  db:
    image: mcr.microsoft.com/mssql/server:2025-latest
    environment:
      ACCEPT_EULA: "Y"
      MSSQL_SA_PASSWORD: \${DB_PASSWORD}
    healthcheck:
      test: ["CMD-SHELL", "/opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P \\"$$MSSQL_SA_PASSWORD\\" -C -b -Q 'SELECT 1'"]
      interval: 10s
      retries: 10
      start_period: 20s

  db-setup:
    image: mcr.microsoft.com/mssql/server:2025-latest
    environment:
      SQLCMDPASSWORD: \${DB_PASSWORD}
    entrypoint: /opt/mssql-tools18/bin/sqlcmd -S db -U sa -C -b -Q "IF DB_ID('Shop') IS NULL CREATE DATABASE Shop"
    depends_on:
      db:
        condition: service_healthy

  api:
    image: shop-api:1.0
    depends_on:
      db-setup:
        condition: service_completed_successfully`,
    },
    {
      type: 'list',
      items: [
        { en: '`-b` makes `sqlcmd` return a failure code when SQL fails.', gu: '`-b` SQL નિષ્ફળ જાય તો `sqlcmd` ને error code પાછો આપવા કહે છે.' },
        { en: '`-C` trusts the self-signed certificate inside this local setup.', gu: '`-C` આ local setup ના self-signed certificate પર ભરોસો કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 3: Profiles for optional tools', gu: 'ઉદાહરણ 3: વૈકલ્પિક tools માટે profiles' } },
    {
      type: 'p',
      text: {
        en: 'The Redis web tool is needed only while debugging, so it gets the `debug` profile.',
        gu: 'Redis નું web tool ફક્ત debugging વખતે જોઈએ, એટલે તેને `debug` profile આપીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
services:
  cache:
    image: redis:8-alpine

  insight:
    image: redis/redisinsight:latest
    profiles: ["debug"]
    ports:
      - "127.0.0.1:5540:5540"

# terminal
#   docker compose up -d                    # only cache
#   docker compose --profile debug up -d    # cache and insight
#   docker compose --profile debug down`,
    },
    {
      type: 'p',
      text: {
        en: '`127.0.0.1:` in the port means only your own computer can open it.',
        gu: 'Port માં `127.0.0.1:` એટલે ફક્ત તમારું computer જ તે ખોલી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Override files', gu: 'ઉદાહરણ 4: Override files' } },
    {
      type: 'p',
      text: {
        en: 'Keep common settings in one file and differences in small extra files.',
        gu: 'સામાન્ય settings એક file માં અને ફરક નાની વધારાની files માં રાખો.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml  (shared by everyone)
services:
  api:
    image: shop-api:1.0
    environment:
      ASPNETCORE_ENVIRONMENT: Production

# compose.override.yaml  (loaded automatically on a developer machine)
#   services:
#     api:
#       build: ./api
#       ports:
#         - "5000:8080"
#       environment:
#         ASPNETCORE_ENVIRONMENT: Development

# compose.prod.yaml  (used only on the server)
#   services:
#     api:
#       restart: always
#       ports:
#         - "80:8080"

# terminal
#   docker compose up -d                                         # base + override
#   docker compose -f compose.yaml -f compose.prod.yaml up -d    # base + prod
#   docker compose -f compose.yaml -f compose.prod.yaml config   # check the result`,
    },
    {
      type: 'list',
      items: [
        { en: 'Later files win for single values such as `image`. Lists such as `ports` are usually **added together**.', gu: '`image` જેવી એક value માં પછીની file જીતે છે. `ports` જેવી યાદીઓ સામાન્ય રીતે **ભેગી થાય** છે.' },
        { en: 'When you use `-f`, the override file is not loaded unless you name it.', gu: '`-f` વાપરો ત્યારે override file નું નામ ન લખો તો તે load થતી નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Three copies behind a load balancer', gu: 'ઉદાહરણ 5: Load balancer પાછળ ત્રણ નકલ' } },
    {
      type: 'p',
      text: {
        en: 'Nginx receives requests and shares them between copies of `api`. The small `whoami` image replies with its own container name, so you can see the sharing.',
        gu: 'Nginx requests લે છે અને `api` ની નકલો વચ્ચે વહેંચે છે. નાની `whoami` image પોતાના container નું નામ જણાવે છે, એટલે વહેંચણી દેખાય છે.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
services:
  lb:
    image: nginx:alpine
    ports:
      - "8080:80"
    configs:
      - source: lb_conf
        target: /etc/nginx/conf.d/default.conf
    depends_on:
      - api

  api:
    image: traefik/whoami
    deploy:
      replicas: 3

configs:
  lb_conf:
    content: |
      server {
        listen 80;
        location / {
          resolver 127.0.0.11 valid=5s;
          set $$backend http://api:80;
          proxy_pass $$backend;
        }
      }

# terminal
#   docker compose up -d
#   curl -s http://localhost:8080 | grep Hostname    # run it a few times
#   docker compose up -d --scale api=5`,
      output: `Hostname: 3f2a9c1b7d10
Hostname: 8b41e0d2a6c5
Hostname: c97d5f3e1a82`,
    },
    {
      type: 'list',
      items: [
        { en: 'The names shown are only an illustration. Yours will differ and may repeat.', gu: 'બતાવેલાં નામ ફક્ત નમૂના છે. તમારાં અલગ હશે અને ફરી પણ આવી શકે.' },
        { en: '`127.0.0.11` is the DNS server inside Docker networks. It returns the addresses of all copies.', gu: '`127.0.0.11` Docker network ની અંદરનું DNS server છે. તે બધી નકલોનાં address આપે છે.' },
        { en: 'Copies must not keep user data in memory. Put sessions and cache in Redis or a database.', gu: 'નકલોએ user નો data memory માં ન રાખવો. Session અને cache Redis કે database માં મૂકો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Healthchecks help at start, but your app should still **retry** a lost connection. Databases can restart at any time.',
        gu: 'Healthcheck શરૂઆતમાં મદદ કરે છે, છતાં તમારી app એ તૂટેલું connection **ફરી જોડવાનો પ્રયત્ન** કરવો જોઈએ. Database ગમે ત્યારે restart થઈ શકે.',
      },
    },
  ],
  questions: [],
};

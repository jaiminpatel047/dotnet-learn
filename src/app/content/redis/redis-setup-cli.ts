import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'redis-setup-cli',
  title: { en: 'Setup and redis-cli', gu: 'Setup અને redis-cli' },
  summary: { en: 'Run a Redis server with Docker or WSL and talk to it.', gu: 'Docker અથવા WSL થી Redis server ચલાવો અને તેની સાથે વાત કરો.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'To use Redis you need two things: a **server** (`redis-server`) that holds the data, and a **client** that sends commands. `redis-cli` is the client that works in a terminal.',
        gu: 'Redis વાપરવા બે વસ્તુ જોઈએ: data રાખતો **server** (`redis-server`) અને commands મોકલતો **client**. `redis-cli` terminal માં ચાલતો client છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'With a local server you can practise freely and break things without fear. With `redis-cli` you can also look inside a running app and check what it really saved.',
        gu: 'પોતાના computer પરના server પર તમે નિર્ભય થઈને practice અને પ્રયોગ કરી શકો. `redis-cli` થી ચાલુ app ની અંદર જોઈ પણ શકાય કે તેણે ખરેખર શું સાચવ્યું છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'The server is a shopkeeper standing behind a counter. `redis-cli` is you at the counter: you ask one thing, the shopkeeper answers, then you ask the next.',
        gu: 'Server કાઉન્ટર પાછળ ઊભેલો દુકાનદાર છે. `redis-cli` એટલે કાઉન્ટર પર ઊભેલા તમે: તમે એક વસ્તુ પૂછો, દુકાનદાર જવાબ આપે, પછી તમે બીજી પૂછો.',
      },
    },
    { type: 'h', text: { en: 'Ways to run Redis on Windows', gu: 'Windows પર Redis ચલાવવાની રીતો' } },
    {
      type: 'table',
      head: [
        { en: 'Way', gu: 'રીત' },
        { en: 'Good when', gu: 'ક્યારે સારી' },
      ],
      rows: [
        [{ en: 'Docker', gu: 'Docker' }, { en: 'You have Docker Desktop. One command to start and to remove.', gu: 'Docker Desktop હોય. શરૂ કરવા અને કાઢવા એક જ command.' }],
        [{ en: 'WSL (Linux inside Windows)', gu: 'WSL (Windows ની અંદર Linux)' }, { en: 'You already work in Ubuntu on WSL.', gu: 'તમે પહેલેથી WSL પરના Ubuntu માં કામ કરતા હો.' }],
        [{ en: 'Redis Cloud', gu: 'Redis Cloud' }, { en: 'You do not want to install anything.', gu: 'કંઈ install ન કરવું હોય.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Redis Open Source has no native Windows build from Redis, so on Windows we run the Linux version inside Docker or WSL.',
        gu: 'Redis Open Source નું Redis તરફથી સીધું Windows build નથી, એટલે Windows પર આપણે Linux version ને Docker અથવા WSL માં ચલાવીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Handy redis-cli options', gu: 'કામના redis-cli options' } },
    {
      type: 'table',
      head: [
        { en: 'Option', gu: 'Option' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`-h` and `-p`', gu: '`-h` અને `-p`' }, { en: 'Server address and port. Default is `127.0.0.1` and `6379`.', gu: 'Server નું સરનામું અને port. Default `127.0.0.1` અને `6379`.' }],
        [{ en: '`-n`', gu: '`-n`' }, { en: 'Database number, `0` by default.', gu: 'Database નંબર, default `0`.' }],
        [{ en: '`--askpass`', gu: '`--askpass`' }, { en: 'Asks for the password, so it is not saved in shell history.', gu: 'Password પૂછે છે, એટલે shell history માં સચવાતો નથી.' }],
        [{ en: '`--scan`', gu: '`--scan`' }, { en: 'Lists keys safely, a few at a time.', gu: 'Keys ને થોડી થોડી કરીને સલામત રીતે બતાવે છે.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Inside `redis-cli`, type `HELP SET` to see the syntax of a command, and press `Tab` to complete a command name.',
        gu: '`redis-cli` ની અંદર command ની syntax જોવા `HELP SET` લખો, અને command નું નામ પૂરું કરવા `Tab` દબાવો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Seeing `Connection refused` and not checking that the server is running and the port is published.', gu: '`Connection refused` આવે ત્યારે server ચાલુ છે અને port publish થયો છે તે ન તપાસવું.' },
        { en: 'Publishing the port to every network with no password. Use `127.0.0.1:6379:6379` on your own computer.', gu: 'Password વગર port બધા network માટે ખોલવો. પોતાના computer પર `127.0.0.1:6379:6379` વાપરો.' },
        { en: 'Forgetting quotes around values with spaces: `SET name "Asha Patel"`.', gu: 'Space વાળી value ને quotes માં ન મૂકવી: `SET name "Asha Patel"`.' },
        { en: 'Removing a container that has no volume and losing all the data with it.', gu: 'Volume વગરનું container કાઢી નાખવું અને સાથે બધો data ગુમાવવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Start Redis with Docker', gu: 'ઉદાહરણ 1: Docker થી Redis શરૂ કરો' } },
    {
      type: 'p',
      text: {
        en: 'Docker Desktop must be running. The first command starts a Redis 8 server in the background, the second opens `redis-cli` inside that container.',
        gu: 'Docker Desktop ચાલુ હોવું જોઈએ. પહેલો command Redis 8 server ને background માં શરૂ કરે છે, બીજો એ container ની અંદર `redis-cli` ખોલે છે.',
      },
    },
    {
      type: 'code',
      code: `docker run -d --name redis -p 127.0.0.1:6379:6379 redis:8
docker exec -it redis redis-cli`,
    },
    {
      type: 'list',
      items: [
        { en: '`-d` runs it in the background. `--name redis` gives the container a name.', gu: '`-d` તેને background માં ચલાવે છે. `--name redis` container ને નામ આપે છે.' },
        { en: 'Later use `docker stop redis` and `docker start redis`.', gu: 'પછી `docker stop redis` અને `docker start redis` વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 2: Install on WSL Ubuntu', gu: 'ઉદાહરણ 2: WSL Ubuntu પર install કરો' } },
    {
      type: 'p',
      text: {
        en: 'These are the official APT steps. Run them in the Ubuntu terminal, not in PowerShell.',
        gu: 'આ official APT પગલાં છે. તેને PowerShell માં નહીં, Ubuntu terminal માં ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `sudo apt-get install lsb-release curl gpg
curl -fsSL https://packages.redis.io/gpg | sudo gpg --dearmor -o /usr/share/keyrings/redis-archive-keyring.gpg
sudo chmod 644 /usr/share/keyrings/redis-archive-keyring.gpg
echo "deb [signed-by=/usr/share/keyrings/redis-archive-keyring.gpg] https://packages.redis.io/deb $(lsb_release -cs) main" | sudo tee /etc/apt/sources.list.d/redis.list
sudo apt-get update
sudo apt-get install redis

sudo service redis-server start
redis-cli`,
    },
    { type: 'h', text: { en: 'Example 3: First commands', gu: 'ઉદાહરણ 3: પહેલા commands' } },
    {
      type: 'p',
      text: {
        en: 'On a fresh, empty server try these. `DBSIZE` tells how many keys the current database has.',
        gu: 'નવા, ખાલી server પર આ અજમાવો. `DBSIZE` હાલના database માં કેટલી keys છે તે કહે છે.',
      },
    },
    {
      type: 'code',
      code: `PING
DBSIZE
SET student:name "Asha Patel"
GET student:name
DBSIZE`,
      output: `PONG
(integer) 0
OK
"Asha Patel"
(integer) 1`,
    },
    { type: 'h', text: { en: 'Example 4: Run commands without opening the prompt', gu: 'ઉદાહરણ 4: Prompt ખોલ્યા વગર commands ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'Write the command after `redis-cli`. This is useful in scripts. Note that the reply is printed without quotes or `(integer)` when the output goes into a file or another program.',
        gu: '`redis-cli` પછી સીધો command લખો. Scripts માં આ કામ લાગે છે. Output file કે બીજા program માં જાય ત્યારે જવાબ quotes કે `(integer)` વગર છપાય છે.',
      },
    },
    {
      type: 'code',
      code: `docker exec redis redis-cli SET greeting hello
docker exec redis redis-cli GET greeting
docker exec redis redis-cli --scan --pattern "student:*"`,
      output: `OK
hello
student:name`,
    },
    { type: 'h', text: { en: 'Example 5: A safer setup with Compose', gu: 'ઉદાહરણ 5: Compose થી વધુ સલામત setup' } },
    {
      type: 'p',
      text: {
        en: 'For a project, describe Redis in `compose.yaml`: a password from a `.env` file, a volume so data survives, and a health check. Do not commit `.env` to git.',
        gu: 'Project માટે Redis ને `compose.yaml` માં લખો: `.env` file માંથી password, data બચી રહે તે માટે volume, અને health check. `.env` ને git માં commit ન કરો.',
      },
    },
    {
      type: 'code',
      code: `# .env
REDIS_PASSWORD=<your-password>

# compose.yaml
services:
  redis:
    image: redis:8
    command: ["redis-server", "--requirepass", "\${REDIS_PASSWORD}", "--appendonly", "yes"]
    environment:
      REDISCLI_AUTH: \${REDIS_PASSWORD}
    ports:
      - "127.0.0.1:6379:6379"
    volumes:
      - redis-data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "PING"]
      interval: 10s
      timeout: 3s
      retries: 5

volumes:
  redis-data:`,
    },
    {
      type: 'list',
      items: [
        { en: 'Start it with `docker compose up -d`, then open the prompt with `docker compose exec redis redis-cli`.', gu: '`docker compose up -d` થી શરૂ કરો, પછી `docker compose exec redis redis-cli` થી prompt ખોલો.' },
        { en: '`REDISCLI_AUTH` lets `redis-cli` log in by itself, so the password is not typed in commands.', gu: '`REDISCLI_AUTH` થી `redis-cli` જાતે login કરે છે, એટલે command માં password લખવો પડતો નથી.' },
        { en: '`--appendonly yes` logs every write to the volume.', gu: '`--appendonly yes` દરેક write ને volume પર log કરે છે.' },
      ],
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-troubleshooting',
  title: { en: 'Troubleshooting Docker', gu: 'Docker ની તકલીફ શોધો' },
  summary: { en: 'Find out why a container fails and clean up safely.', gu: 'Container કેમ નિષ્ફળ જાય છે તે શોધો અને સલામત સફાઈ કરો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Troubleshooting** means finding the real reason of a problem instead of guessing. Docker gives you tools to read what a container said, look inside it, see its settings and watch its resources.',
        gu: '**Troubleshooting** એટલે અંદાજ લગાવવાને બદલે તકલીફનું સાચું કારણ શોધવું. Docker container એ શું કહ્યું તે વાંચવા, અંદર જોવા, settings જોવા અને resources પર નજર રાખવા tools આપે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A container that stops leaves no error window on your screen. The reason is there, but you have to ask for it.',
        gu: 'બંધ થયેલું container screen પર કોઈ error window નથી બતાવતું. કારણ ત્યાં છે, પણ તમારે પૂછવું પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A doctor first listens to you (logs), then examines (exec), reads your report file (inspect) and checks pulse and temperature (stats). Only then comes the medicine.',
        gu: 'Doctor પહેલાં તમારી વાત સાંભળે (logs), પછી તપાસે (exec), report file વાંચે (inspect) અને નાડી તથા તાવ માપે (stats). પછી જ દવા.',
      },
    },
    { type: 'h', text: { en: 'The order to follow', gu: 'તપાસનો ક્રમ' } },
    {
      type: 'list',
      items: [
        { en: '`docker ps -a`: is it running, restarting or exited?', gu: '`docker ps -a`: ચાલે છે, વારંવાર restart થાય છે કે બંધ છે?' },
        { en: '`docker logs`: what did the app say?', gu: '`docker logs`: app એ શું કહ્યું?' },
        { en: '`docker inspect`: exit code, variables, ports, volumes, network.', gu: '`docker inspect`: exit code, variables, ports, volumes, network.' },
        { en: '`docker exec`: check files and connections from inside.', gu: '`docker exec`: અંદરથી files અને connections તપાસો.' },
        { en: '`docker stats`: is it short of memory or CPU?', gu: '`docker stats`: memory કે CPU ઓછાં પડે છે?' },
      ],
    },
    { type: 'h', text: { en: 'Exit codes', gu: 'Exit codes' } },
    {
      type: 'table',
      head: [
        { en: 'Code', gu: 'Code' },
        { en: 'Usual meaning', gu: 'સામાન્ય અર્થ' },
      ],
      rows: [
        [{ en: '0', gu: '0' }, { en: 'Finished normally.', gu: 'સામાન્ય રીતે પૂરું થયું.' }],
        [{ en: '1', gu: '1' }, { en: 'The app failed. Read the logs.', gu: 'App નિષ્ફળ ગઈ. Logs વાંચો.' }],
        [{ en: '125', gu: '125' }, { en: 'Docker itself could not run the command.', gu: 'Docker પોતે command ન ચલાવી શક્યું.' }],
        [{ en: '126', gu: '126' }, { en: 'The command was found but cannot be executed.', gu: 'Command મળ્યો પણ ચલાવી ન શકાય.' }],
        [{ en: '127', gu: '127' }, { en: 'The command was not found.', gu: 'Command મળ્યો નહીં.' }],
        [{ en: '137', gu: '137' }, { en: 'Killed by force, often out of memory.', gu: 'બળજબરીથી બંધ, ઘણી વાર memory ખૂટવાથી.' }],
        [{ en: '143', gu: '143' }, { en: 'Asked to stop (SIGTERM).', gu: 'બંધ થવા કહ્યું (SIGTERM).' }],
      ],
    },
    { type: 'h', text: { en: 'Common errors', gu: 'સામાન્ય errors' } },
    {
      type: 'table',
      head: [
        { en: 'Message or sign', gu: 'Message કે લક્ષણ' },
        { en: 'What to do', gu: 'શું કરવું' },
      ],
      rows: [
        [{ en: 'Cannot connect to the Docker daemon', gu: 'Cannot connect to the Docker daemon' }, { en: 'Start Docker Desktop or the Docker service.', gu: 'Docker Desktop કે Docker service ચાલુ કરો.' }],
        [{ en: 'port is already allocated', gu: 'port is already allocated' }, { en: 'Use another host port or stop what uses it.', gu: 'બીજો host port વાપરો કે તે વાપરનારને બંધ કરો.' }],
        [{ en: 'name is already in use', gu: 'name is already in use' }, { en: 'Remove the old container or pick a new name.', gu: 'જૂનું container કાઢો કે નવું નામ રાખો.' }],
        [{ en: 'COPY fails: file not found', gu: 'COPY fails: file not found' }, { en: 'Check the build folder and `.dockerignore`.', gu: 'Build folder અને `.dockerignore` તપાસો.' }],
        [{ en: 'exec format error', gu: 'exec format error' }, { en: 'Image built for another CPU type, or a script without a `#!` line.', gu: 'Image બીજા CPU માટે બની છે, કે script માં `#!` line નથી.' }],
        [{ en: 'Script "not found" but the file exists', gu: 'Script "not found" પણ file છે' }, { en: 'Windows line endings (CRLF). Save the script with LF.', gu: 'Windows line endings (CRLF). Script LF સાથે save કરો.' }],
        [{ en: 'Connection refused to `localhost`', gu: '`localhost` પર connection refused' }, { en: 'Use the service name, not `localhost`.', gu: '`localhost` ને બદલે service નું નામ વાપરો.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Removing the failed container before reading its logs. The evidence is gone.', gu: 'Logs વાંચ્યા પહેલાં નિષ્ફળ container કાઢી નાખવું. પુરાવો જતો રહે.' },
        { en: 'Fixing things by hand inside a container. The change is lost when it is created again. Fix the Dockerfile.', gu: 'Container ની અંદર હાથે સુધારા કરવા. તે ફરી બને ત્યારે બધું જાય. Dockerfile સુધારો.' },
        { en: 'Running prune commands without reading what they will **permanently delete**.', gu: 'Prune command શું **કાયમ માટે delete** કરશે તે વાંચ્યા વગર ચલાવવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A container that stopped', gu: 'ઉદાહરણ 1: બંધ થઈ ગયેલું container' } },
    {
      type: 'p',
      text: {
        en: 'We make a container that fails on purpose and then ask what happened.',
        gu: 'આપણે જાણીજોઈને નિષ્ફળ થતું container બનાવીએ અને પછી શું થયું તે પૂછીએ.',
      },
    },
    {
      type: 'code',
      code: `docker run --name broken alpine sh -c "echo Starting; echo Config file missing >&2; exit 1"

docker ps -a --filter name=broken --format "{{.Names}}: {{.Status}}"

docker logs broken

docker rm broken`,
      output: `Starting
Config file missing
broken: Exited (1) 5 seconds ago
Starting
Config file missing
broken`,
    },
    {
      type: 'p',
      text: {
        en: 'The time in the status line is only an illustration. `(1)` is the exit code.',
        gu: 'Status line માંનો સમય ફક્ત નમૂનો છે. `(1)` exit code છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Read logs well', gu: 'ઉદાહરણ 2: Logs સારી રીતે વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Big logs are hard to read. Ask only for the part you need.',
        gu: 'મોટા logs વાંચવા અઘરા છે. જોઈતો ભાગ જ માંગો.',
      },
    },
    {
      type: 'code',
      code: `docker logs --tail 100 api
docker logs --since 10m api
docker logs -f --timestamps api

# with Compose
docker compose logs -f --tail 50 api db`,
    },
    {
      type: 'p',
      text: {
        en: '`docker logs` shows what the app writes to the console. If your app logs only to a file, you will see nothing, so log to the console.',
        gu: '`docker logs` app console પર લખે તે બતાવે છે. App ફક્ત file માં log લખે તો કંઈ નહીં દેખાય, એટલે console પર log લખો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Look inside with exec', gu: 'ઉદાહરણ 3: exec થી અંદર જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Open a shell in a running container and check files, variables and name lookup.',
        gu: 'ચાલતા container માં shell ખોલો અને files, variables તથા નામની શોધ તપાસો.',
      },
    },
    {
      type: 'code',
      code: `docker exec -it api sh

# now you are inside the container
ls /app
printenv | grep ConnectionStrings
getent hosts db
exit

# copy a file out to your computer
docker cp api:/app/appsettings.json ./appsettings.copy.json`,
    },
    {
      type: 'list',
      items: [
        { en: '`getent hosts db` tells whether the name `db` can be found.', gu: '`getent hosts db` કહે છે કે `db` નામ મળે છે કે નહીં.' },
        { en: '`printenv` may show passwords. Do not paste that output into chats or tickets.', gu: '`printenv` password પણ બતાવી શકે. તે output chat કે ticket માં paste ન કરો.' },
        { en: '`exec` needs a running container and a shell inside it. Chiseled images have no shell.', gu: '`exec` માટે ચાલતું container અને અંદર shell જોઈએ. Chiseled images માં shell નથી.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: inspect and stats', gu: 'ઉદાહરણ 4: inspect અને stats' } },
    {
      type: 'p',
      text: {
        en: 'The container keeps restarting. We check the exit code, the memory kill flag and the usage.',
        gu: 'Container વારંવાર restart થાય છે. Exit code, memory ને કારણે kill થયું કે નહીં, અને વપરાશ તપાસીએ.',
      },
    },
    {
      type: 'code',
      code: `docker inspect --format "exit={{.State.ExitCode}} oom={{.State.OOMKilled}} restarts={{.RestartCount}}" api

docker inspect --format "{{json .NetworkSettings.Networks}}" api
docker port api

docker stats --no-stream`,
      output: `exit=137 oom=true restarts=4
...
CONTAINER ID   NAME   CPU %   MEM USAGE / LIMIT   MEM %
3f2a9c1b7d10   api    1.20%   250MiB / 256MiB     97.6%`,
    },
    {
      type: 'p',
      text: {
        en: 'The numbers are only an illustration. `oom=true` means the memory limit was crossed: raise the limit or fix the app that uses too much.',
        gu: 'આંકડા ફક્ત નમૂના છે. `oom=true` એટલે memory limit વટાઈ: limit વધારો કે વધુ memory વાપરતી app સુધારો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Clean up disk space safely', gu: 'ઉદાહરણ 5: Disk ની જગ્યા સલામત રીતે ખાલી કરો' } },
    {
      type: 'p',
      text: {
        en: 'First look, then delete. Every prune command asks you to confirm. Deleted things cannot be brought back.',
        gu: 'પહેલાં જુઓ, પછી કાઢો. દરેક prune command ખાતરી માંગે છે. Delete થયેલું પાછું આવતું નથી.',
      },
    },
    {
      type: 'code',
      code: `# 1. look only: what is using space?
docker system df
docker ps -a --filter status=exited
docker volume ls

# 2. remove stopped containers
docker container prune

# 3. remove images with no tag, and old build cache
docker image prune
docker builder prune

# 4. bigger cleanup: stopped containers, unused networks,
#    all unused images and build cache
docker system prune -a`,
    },
    {
      type: 'list',
      items: [
        { en: '`docker system prune` does not touch volumes unless you add `--volumes`.', gu: '`--volumes` ન ઉમેરો ત્યાં સુધી `docker system prune` volumes ને અડતું નથી.' },
        { en: 'Volumes often hold database data. Remove one by name, with `docker volume rm <name>`, only when you are sure.', gu: 'Volumes માં ઘણી વાર database નો data હોય છે. ખાતરી હોય ત્યારે જ `docker volume rm <name>` થી નામ લઈને કાઢો.' },
        { en: 'After `-a`, images must be downloaded or built again.', gu: '`-a` પછી images ફરી download કે build કરવી પડે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Search for the **exact error line** and change only **one thing** at a time. That way you know what fixed it.',
        gu: '**Error ની ચોક્કસ line** શોધો અને એક વખતે **એક જ ફેરફાર** કરો. એટલે શાનાથી સુધર્યું તે ખબર પડે.',
      },
    },
  ],
  questions: [],
};

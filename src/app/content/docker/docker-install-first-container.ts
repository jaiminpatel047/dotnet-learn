import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-install-first-container',
  title: { en: 'Install Docker and run your first container', gu: 'Docker install કરો અને પહેલું container ચલાવો' },
  summary: { en: 'Set up Docker Desktop, understand docker run and open a container through a port.', gu: 'Docker Desktop ગોઠવો, docker run સમજો અને port વડે container ખોલો.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Docker Desktop** is the easy way to get Docker on Windows, macOS and Linux. It includes the Docker Engine, the `docker` command, Docker Compose and a window where you can see your containers.',
        gu: '**Docker Desktop** Windows, macOS અને Linux પર Docker મેળવવાનો સહેલો રસ્તો છે. તેમાં Docker Engine, `docker` command, Docker Compose અને containers જોવા માટેની window આવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Containers use features of the Linux kernel. Windows does not have them by itself, so Docker Desktop runs Linux for you using **WSL 2** (Windows Subsystem for Linux) and hides the difficult setup.',
        gu: 'Containers Linux kernel ની સુવિધાઓ વાપરે છે. Windows માં તે પોતે નથી હોતી, એટલે Docker Desktop **WSL 2** (Windows Subsystem for Linux) વડે Linux ચલાવે છે અને અઘરું setup છુપાવી દે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A **port** is like a flat number in a building. The building address is your computer, and the flat number tells the visitor which door to knock on. Port mapping is a watchman who sends visitors of flat 8080 to flat 80 inside the container.',
        gu: '**Port** મકાનના flat નંબર જેવો છે. મકાનનું સરનામું તમારું computer છે, અને flat નંબર કહે છે કે કયું બારણું ખખડાવવું. Port mapping એક watchman જેવું છે, જે flat 8080 ના મહેમાનને container ની અંદરના flat 80 માં મોકલે છે.',
      },
    },
    { type: 'h', text: { en: 'Installing on Windows', gu: 'Windows પર install કરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Check that **virtualization** is on. Task Manager, Performance tab, CPU shows it. If it is off, turn it on in the BIOS.', gu: '**Virtualization** ચાલુ છે તે તપાસો. Task Manager, Performance tab, CPU માં દેખાય છે. બંધ હોય તો BIOS માં ચાલુ કરો.' },
        { en: 'Open PowerShell as administrator and run `wsl --install` (or `wsl --update` if WSL is already there). Restart if asked.', gu: 'PowerShell ને administrator તરીકે ખોલીને `wsl --install` ચલાવો (WSL પહેલેથી હોય તો `wsl --update`). કહે તો restart કરો.' },
        { en: 'Download Docker Desktop from `docker.com`, or run `winget install Docker.DockerDesktop`.', gu: '`docker.com` પરથી Docker Desktop download કરો, અથવા `winget install Docker.DockerDesktop` ચલાવો.' },
        { en: 'Start Docker Desktop and wait until it says the engine is **running**.', gu: 'Docker Desktop શરૂ કરો અને engine **running** બતાવે ત્યાં સુધી રાહ જુઓ.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Docker Desktop is free for personal use, education, open source and small businesses. Larger companies need a paid subscription, so check the current terms before using it at work. On Linux servers you normally install only Docker Engine.',
        gu: 'Personal ઉપયોગ, શિક્ષણ, open source અને નાના business માટે Docker Desktop મફત છે. મોટી companies ને paid subscription જોઈએ, એટલે કામ પર વાપરતા પહેલાં હાલની શરતો તપાસો. Linux server પર સામાન્ય રીતે ફક્ત Docker Engine install થાય છે.',
      },
    },
    { type: 'h', text: { en: 'How docker run works', gu: 'docker run કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Docker looks for the image on your computer.', gu: 'Docker તમારા computer પર image શોધે છે.' },
        { en: 'If it is missing, Docker pulls it from Docker Hub.', gu: 'ન મળે તો Docker Hub પરથી pull કરે છે.' },
        { en: 'It creates a new container from the image.', gu: 'Image માંથી નવું container બનાવે છે.' },
        { en: 'It starts the main program of the container. When that program ends, the container stops.', gu: 'Container નો મુખ્ય program શરૂ કરે છે. તે program પૂરો થાય એટલે container અટકી જાય છે.' },
      ],
    },
    {
      type: 'table',
      head: [
        { en: 'Option', gu: 'Option' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`-d`', gu: '`-d`' }, { en: 'Run in the background (detached).', gu: 'Background માં ચલાવો (detached).' }],
        [{ en: '`-p 8080:80`', gu: '`-p 8080:80`' }, { en: 'Host port 8080 goes to container port 80.', gu: 'Host નો port 8080 container ના port 80 પર જાય.' }],
        [{ en: '`--name web`', gu: '`--name web`' }, { en: 'Give the container a name.', gu: 'Container ને નામ આપો.' }],
        [{ en: '`-it`', gu: '`-it`' }, { en: 'Interactive terminal, so you can type.', gu: 'Interactive terminal, જેથી તમે type કરી શકો.' }],
        [{ en: '`--rm`', gu: '`--rm`' }, { en: 'Remove the container when it stops.', gu: 'Container અટકે એટલે કાઢી નાખો.' }],
        [{ en: '`-e KEY=value`', gu: '`-e KEY=value`' }, { en: 'Set an environment variable.', gu: 'Environment variable સેટ કરો.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use `docker run` to try software quickly, to run a single database or web server, and to test an image you built. When several containers must run together, you will later use Docker Compose.',
        gu: 'કોઈ software ઝડપથી અજમાવવા, એક database કે web server ચલાવવા, અને તમે બનાવેલી image test કરવા `docker run` વાપરો. ઘણાં containers સાથે ચલાવવાના હોય ત્યારે આગળ જતાં Docker Compose વાપરશો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Docker Desktop is not running**. The error says it cannot connect to the Docker daemon. Start the app and wait.', gu: '**Docker Desktop ચાલુ નથી**. Error કહે છે કે Docker daemon સાથે જોડાઈ શકાતું નથી. App શરૂ કરીને થોડી રાહ જુઓ.' },
        { en: '**Writing the ports backwards**. The order is `host:container`.', gu: '**Ports ઊલટા લખવા**. ક્રમ `host:container` છે.' },
        { en: '**Port already in use**. Choose another host port, such as `8081:80`.', gu: '**Port પહેલેથી વપરાય છે**. બીજો host port પસંદ કરો, જેમ કે `8081:80`.' },
        { en: '**Putting options after the image name**. Everything after the image name is passed to the container as a command.', gu: '**Image ના નામ પછી options લખવા**. Image ના નામ પછીનું બધું container ને command તરીકે મળે છે.' },
        { en: '**Same name twice**. A stopped container still holds its name. Remove it with `docker rm`.', gu: '**એક જ નામ બે વાર**. અટકેલું container પણ નામ પકડી રાખે છે. `docker rm` થી કાઢો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Check the installation', gu: 'ઉદાહરણ 1: Installation તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'Check the version first, then run the official test image.',
        gu: 'પહેલાં version તપાસો, પછી official test image ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `docker --version
docker run hello-world`,
      output: `Docker version 29.x.x, build ...
...
Hello from Docker!
This message shows that your installation appears to be working correctly.`,
    },
    {
      type: 'p',
      text: {
        en: '`docker --version` only checks the command. `docker version` or `docker info` also check that the engine is running.',
        gu: '`docker --version` ફક્ત command તપાસે છે. `docker version` અથવા `docker info` engine ચાલે છે કે નહીં તે પણ તપાસે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: A terminal inside Linux', gu: 'ઉદાહરણ 2: Linux ની અંદર terminal' } },
    {
      type: 'p',
      text: {
        en: 'With `-it` you get a shell inside an Ubuntu container. Type `exit` to leave.',
        gu: '`-it` થી તમને Ubuntu container ની અંદર shell મળે છે. બહાર આવવા `exit` લખો.',
      },
    },
    {
      type: 'code',
      code: `docker run -it --rm ubuntu bash

# these two lines are typed inside the container
whoami
exit`,
      output: `root@3f2a...:/# whoami
root
root@3f2a...:/# exit`,
    },
    { type: 'h', text: { en: 'Example 3: Publish a port', gu: 'ઉદાહરણ 3: Port ખોલો' } },
    {
      type: 'p',
      text: {
        en: 'Run Nginx in the background and open `http://localhost:8080`. You should see the "Welcome to nginx!" page.',
        gu: 'Nginx ને background માં ચલાવો અને `http://localhost:8080` ખોલો. "Welcome to nginx!" page દેખાવું જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `docker run -d --name web -p 8080:80 nginx
docker ps`,
      output: `a1b2c3d4...
CONTAINER ID   IMAGE   ...   PORTS                  NAMES
a1b2c3d4       nginx   ...   0.0.0.0:8080->80/tcp   web`,
    },
    {
      type: 'p',
      text: {
        en: 'Read `0.0.0.0:8080->80/tcp` as: port 8080 on your computer leads to port 80 in the container. Clean up with `docker rm -f web`.',
        gu: '`0.0.0.0:8080->80/tcp` ને આમ વાંચો: તમારા computer નો port 8080 container ના port 80 પર લઈ જાય છે. સાફ કરવા `docker rm -f web`.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Many copies of one image', gu: 'ઉદાહરણ 4: એક image ની ઘણી copies' } },
    {
      type: 'p',
      text: {
        en: 'Two web servers run from the same image. Inside, both use port 80, but outside they need different ports.',
        gu: 'એક જ image માંથી બે web server ચાલે છે. અંદર બંને port 80 વાપરે છે, પણ બહાર તેમને અલગ ports જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `docker run -d --name blue -p 8081:80 nginx
docker run -d --name green -p 8082:80 nginx

# change the page of one server only
docker exec blue sh -c "echo BLUE > /usr/share/nginx/html/index.html"

curl.exe http://localhost:8081

docker rm -f blue green`,
      output: `...
BLUE
blue
green`,
    },
    {
      type: 'p',
      text: {
        en: '`curl.exe` is for Windows PowerShell. On macOS and Linux type `curl`. The green server still shows the normal page, because each container has its own files.',
        gu: '`curl.exe` Windows PowerShell માટે છે. macOS અને Linux પર `curl` લખો. Green server હજી સામાન્ય page બતાવે છે, કારણ કે દરેક container ની પોતાની files હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A database for development', gu: 'ઉદાહરણ 5: Development માટે database' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: run PostgreSQL for your project. The password goes in a small file, so it does not stay in your command history. Never add that file to git.',
        gu: 'એક વાસ્તવિક કામ: તમારા project માટે PostgreSQL ચલાવો. Password એક નાની file માં રાખો, જેથી તે command history માં ન રહે. તે file ને git માં કદી ઉમેરશો નહીં.',
      },
    },
    {
      type: 'code',
      code: `# file db.env contains these two lines:
# POSTGRES_PASSWORD=<your-password>
# POSTGRES_DB=shopdb

docker run -d --name shop-db --env-file db.env -p 127.0.0.1:5432:5432 postgres:18

docker logs shop-db
docker exec -it shop-db psql -U postgres -d shopdb -c "SELECT 1 + 1 AS answer;"`,
      output: `...
database system is ready to accept connections
 answer
--------
      2
(1 row)`,
    },
    {
      type: 'list',
      items: [
        { en: '`127.0.0.1:` means only your own computer can reach the database, not others on the network.', gu: '`127.0.0.1:` એટલે database સુધી ફક્ત તમારું computer પહોંચી શકે, network ના બીજા નહીં.' },
        { en: 'The database needs a few seconds to start. If `psql` fails, wait and try again.', gu: 'Database શરૂ થતાં થોડી seconds લાગે છે. `psql` નિષ્ફળ જાય તો રાહ જોઈને ફરી પ્રયત્ન કરો.' },
      ],
    },
  ],
  questions: [],
};

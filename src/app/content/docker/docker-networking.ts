import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-networking',
  title: { en: 'Docker networking', gu: 'Docker networking' },
  summary: { en: 'Let containers talk to each other by name, and open only the ports you need.', gu: 'Containers ને નામથી એકબીજા સાથે વાત કરાવો, અને જરૂરી ports જ ખોલો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A Docker **network** is a private virtual network that connects containers. Every container on it gets its own IP address, and on networks you create, containers can find each other **by name**.',
        gu: 'Docker **network** એક private virtual network છે જે containers ને જોડે છે. તેના દરેક container ને પોતાનું IP address મળે છે, અને તમે બનાવેલા networks માં containers એકબીજાને **નામથી** શોધી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A real app has several parts: a web API, a database, a cache. They must talk to each other. IP addresses change when containers are recreated, so we use names instead.',
        gu: 'ખરી app ના ઘણા ભાગ હોય છે: web API, database, cache. તેમણે એકબીજા સાથે વાત કરવી પડે. Container ફરી બને ત્યારે IP address બદલાય છે, એટલે આપણે નામ વાપરીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is like an **office intercom**. People inside call each other by name, and outsiders cannot dial in. A **published port** is the reception phone number that the outside world can call.',
        gu: 'આ **ઑફિસના intercom** જેવું છે. અંદરના લોકો એકબીજાને નામથી બોલાવે છે, અને બહારના સીધો ફોન કરી શકતા નથી. **Published port** એ reception નો નંબર છે, જેના પર બહારની દુનિયા ફોન કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'Network drivers', gu: 'Network drivers' } },
    {
      type: 'table',
      head: [
        { en: 'Driver', gu: 'Driver' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`bridge`', gu: '`bridge`' }, { en: 'Private network on one machine. The usual choice.', gu: 'એક machine પરનું private network. સામાન્ય પસંદગી.' }],
        [{ en: '`host`', gu: '`host`' }, { en: 'Container uses the machine network directly.', gu: 'Container સીધું machine નું network વાપરે.' }],
        [{ en: '`none`', gu: '`none`' }, { en: 'No networking.', gu: 'કોઈ network નહીં.' }],
        [{ en: '`overlay`', gu: '`overlay`' }, { en: 'Connects containers across several machines (Swarm).', gu: 'ઘણાં machines પરનાં containers જોડે (Swarm).' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Without `--network`, a container joins the **default bridge** network. There, containers cannot find each other by name.', gu: '`--network` ન લખો તો container **default bridge** network માં જાય છે. ત્યાં containers એકબીજાને નામથી શોધી શકતાં નથી.' },
        { en: 'On a **user-defined bridge** network, Docker runs a small **DNS** (name directory), so the container name works like a host name.', gu: '**User-defined bridge** network માં Docker એક નાનું **DNS** (નામની directory) ચલાવે છે, એટલે container નું નામ host name ની જેમ ચાલે છે.' },
        { en: 'Containers on the same network reach each other on the **container port**. No `-p` is needed.', gu: 'એક network નાં containers એકબીજાને **container port** પર પહોંચે છે. `-p` ની જરૂર નથી.' },
        { en: '`-p host:container` is only for traffic from outside: your browser or another computer.', gu: '`-p host:container` ફક્ત બહારથી આવતા traffic માટે છે: તમારું browser કે બીજું computer.' },
        { en: 'Inside a container, `localhost` means **that container itself**, not your computer.', gu: 'Container ની અંદર `localhost` એટલે **તે container પોતે**, તમારું computer નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Create a network whenever two or more containers work together. Docker Compose creates one for each project automatically. Publish a port only for the parts that users must reach.',
        gu: 'બે કે વધુ containers સાથે કામ કરતાં હોય ત્યારે network બનાવો. Docker Compose દરેક project માટે તે આપોઆપ બનાવે છે. Users ને જ્યાં પહોંચવું હોય તે ભાગનો જ port ખોલો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `localhost` in a connection string to reach another container. Use the container name.', gu: 'બીજા container સુધી પહોંચવા connection string માં `localhost` લખવું. Container નું નામ વાપરો.' },
        { en: 'Using the host port between containers. With `-p 6380:6379`, other containers still use `6379`.', gu: 'Containers વચ્ચે host port વાપરવો. `-p 6380:6379` હોય તો પણ બીજાં containers `6379` જ વાપરે.' },
        { en: 'Publishing a database port to everyone. Leave it unpublished or bind it to `127.0.0.1`.', gu: 'Database નો port બધા માટે ખોલવો. તેને ખોલો નહીં, અથવા `127.0.0.1` સાથે બાંધો.' },
        { en: 'An app that listens only on `127.0.0.1` inside the container cannot be reached from outside it. It must listen on all interfaces (`0.0.0.0`).', gu: 'Container ની અંદર ફક્ત `127.0.0.1` પર સાંભળતી app સુધી બહારથી પહોંચી શકાતું નથી. તેણે બધા interfaces (`0.0.0.0`) પર સાંભળવું પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Port mapping', gu: 'ઉદાહરણ 1: Port mapping' } },
    {
      type: 'p',
      text: {
        en: 'Publish one server to all interfaces and one only to your own computer.',
        gu: 'એક server બધા interfaces પર ખોલો અને બીજું ફક્ત તમારા computer માટે.',
      },
    },
    {
      type: 'code',
      code: `docker run -d --name public-web -p 8080:80 nginx:alpine
docker run -d --name local-web -p 127.0.0.1:8081:80 nginx:alpine

docker port public-web
docker port local-web`,
      output: `...
80/tcp -> 0.0.0.0:8080
80/tcp -> [::]:8080
80/tcp -> 127.0.0.1:8081`,
    },
    {
      type: 'p',
      text: {
        en: '`0.0.0.0` means other computers on your network may reach it too, if the firewall allows.',
        gu: '`0.0.0.0` એટલે firewall પરવાનગી આપે તો તમારા network નાં બીજાં computers પણ પહોંચી શકે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Talk by name', gu: 'ઉદાહરણ 2: નામથી વાત કરો' } },
    {
      type: 'p',
      text: {
        en: 'Create a network, start a web server on it, and call it by name from another container.',
        gu: 'Network બનાવો, તેમાં web server શરૂ કરો, અને બીજા container માંથી તેને નામથી બોલાવો.',
      },
    },
    {
      type: 'code',
      code: `docker network create shop-net
docker run -d --name web --network shop-net nginx:alpine

docker run --rm --network shop-net alpine wget -qO- http://web`,
      output: `...
<!DOCTYPE html>
<html>
<head>
<title>Welcome to nginx!</title>
...`,
    },
    {
      type: 'p',
      text: {
        en: 'Notice there is no `-p`. The two containers talk privately.',
        gu: 'ધ્યાન આપો કે `-p` નથી. બંને containers ખાનગી રીતે વાત કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Default bridge has no names', gu: 'ઉદાહરણ 3: Default bridge માં નામ ચાલતાં નથી' } },
    {
      type: 'p',
      text: {
        en: 'The same test fails on the default network. Then we connect the running container to our own network and inspect it.',
        gu: 'એ જ test default network પર નિષ્ફળ જાય છે. પછી ચાલતા container ને આપણા network સાથે જોડીને તપાસીએ.',
      },
    },
    {
      type: 'code',
      code: `docker run -d --name cache redis:8
docker run --rm alpine ping -c 1 cache

docker network connect shop-net cache
docker run --rm --network shop-net redis:8 redis-cli -h cache PING

docker network ls
docker network inspect shop-net`,
      output: `...
ping: bad address 'cache'
PONG
...`,
    },
    {
      type: 'p',
      text: {
        en: 'One container can belong to several networks at the same time.',
        gu: 'એક container એકસાથે ઘણા networks માં રહી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Reach your own computer', gu: 'ઉદાહરણ 4: તમારા computer સુધી પહોંચો' } },
    {
      type: 'p',
      text: {
        en: 'Sometimes the API runs in a container but the database runs directly on your computer. On Docker Desktop use the special name `host.docker.internal`.',
        gu: 'ક્યારેક API container માં હોય પણ database સીધું તમારા computer પર ચાલે. Docker Desktop પર ખાસ નામ `host.docker.internal` વાપરો.',
      },
    },
    {
      type: 'code',
      code: `# Docker Desktop (Windows and macOS)
docker run --rm alpine ping -c 1 host.docker.internal

# on Linux Engine, add the name yourself
docker run --rm --add-host host.docker.internal:host-gateway alpine ping -c 1 host.docker.internal`,
    },
    {
      type: 'p',
      text: {
        en: 'The program on your computer must also accept the connection: check its listening address and the firewall.',
        gu: 'તમારા computer પરનો program પણ connection સ્વીકારવો જોઈએ: તે કયા address પર સાંભળે છે અને firewall તપાસો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Web, API and database kept apart', gu: 'ઉદાહરણ 5: Web, API અને database ને અલગ રાખો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic setup with two networks. Only the API is published. The database is on a private network. `my-api:1.0` is your own image, and `app.env` and `db.env` hold the secrets.',
        gu: 'બે networks વાળી વાસ્તવિક ગોઠવણ. ફક્ત API નો port ખુલ્લો છે. Database ખાનગી network માં છે. `my-api:1.0` તમારી પોતાની image છે, અને secrets `app.env` તથા `db.env` માં છે.',
      },
    },
    {
      type: 'code',
      code: `# db.env  : POSTGRES_PASSWORD=<your-password>
# app.env : ConnectionStrings__Db=Host=db;Port=5432;Database=postgres;Username=postgres;Password=<your-password>

docker network create front-net
docker network create --internal back-net

docker run -d --name db --network back-net --env-file db.env postgres:18

docker run -d --name api --network front-net -p 5000:8080 --env-file app.env my-api:1.0
docker network connect back-net api`,
    },
    {
      type: 'list',
      items: [
        { en: 'The API finds the database with `Host=db`, the container name.', gu: 'API `Host=db`, એટલે container ના નામથી, database શોધે છે.' },
        { en: '`--internal` means containers on that network get no route to the outside through it.', gu: '`--internal` એટલે તે network માંથી containers ને બહાર જવાનો રસ્તો મળતો નથી.' },
        { en: 'A container attached only to `front-net` cannot reach `db` at all.', gu: 'ફક્ત `front-net` સાથે જોડાયેલું container `db` સુધી પહોંચી જ શકતું નથી.' },
        { en: '.NET reads `ConnectionStrings__Db` as the setting `ConnectionStrings:Db`.', gu: '.NET `ConnectionStrings__Db` ને `ConnectionStrings:Db` setting તરીકે વાંચે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Remember the pair: **inside** a network use name and container port; **outside** use localhost and host port.',
        gu: 'આ જોડી યાદ રાખો: network ની **અંદર** નામ અને container port; **બહારથી** localhost અને host port.',
      },
    },
  ],
  questions: [],
};

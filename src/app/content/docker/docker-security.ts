import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-security',
  title: { en: 'Docker Security', gu: 'Docker ની સલામતી' },
  summary: { en: 'Make containers smaller, weaker for attackers and safer to run.', gu: 'Containers ને નાનાં, હુમલાખોર માટે નબળાં અને ચલાવવા સલામત બનાવો.' },
  difficulty: 'Hard',
  minutes: 24,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Docker security means reducing what can go wrong: what is **inside** the image, which **user** runs the program, what the container is **allowed** to do and how much of the machine it can **use**.',
        gu: 'Docker security એટલે ખોટું થવાની શક્યતા ઘટાડવી: image ની **અંદર** શું છે, program કયો **user** ચલાવે, container ને શું **કરવાની છૂટ** છે અને તે machine નો કેટલો **ઉપયોગ** કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A container shares the kernel of the host machine. It is a wall, but not as thick as a separate virtual machine. If an attacker breaks into your app, these steps limit how far they can go.',
        gu: 'Container host machine નું kernel વહેંચે છે. તે દીવાલ છે, પણ અલગ virtual machine જેટલી જાડી નહીં. હુમલાખોર તમારી app માં ઘૂસે તો આ પગલાં તે કેટલે આગળ જઈ શકે તે મર્યાદિત કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A visitor in an office gets a visitor card, not the master key. They can enter one room, carry few things and are not left with the safe open. A container should be treated the same way.',
        gu: 'Office ના મુલાકાતીને visitor card મળે છે, master key નહીં. તે એક રૂમમાં જઈ શકે, થોડી વસ્તુ લઈ જઈ શકે અને તિજોરી ખુલ્લી રખાતી નથી. Container સાથે પણ એમ જ કરો.',
      },
    },
    { type: 'h', text: { en: 'The main protections', gu: 'મુખ્ય રક્ષણ' } },
    {
      type: 'table',
      head: [
        { en: 'Protection', gu: 'રક્ષણ' },
        { en: 'What it stops', gu: 'તે શું અટકાવે' },
      ],
      rows: [
        [{ en: 'Non-root user', gu: 'Non-root user' }, { en: 'An attacker getting full power in the container.', gu: 'Container માં હુમલાખોરને પૂરી સત્તા મળવી.' }],
        [{ en: 'Small base image', gu: 'નાની base image' }, { en: 'Extra tools and extra weak points.', gu: 'વધારાનાં tools અને વધારાની નબળાઈઓ.' }],
        [{ en: 'Scanning', gu: 'Scanning' }, { en: 'Shipping known vulnerabilities.', gu: 'જાણીતી નબળાઈ સાથે release કરવું.' }],
        [{ en: 'Secrets handling', gu: 'Secrets ની સંભાળ' }, { en: 'Passwords leaking through the image.', gu: 'Image મારફતે password બહાર પડવો.' }],
        [{ en: 'Resource limits', gu: 'Resource limits' }, { en: 'One container using the whole machine.', gu: 'એક container આખું machine રોકી લે.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'By default most images run as **root**. The `USER` line changes that.', gu: 'મોટા ભાગની images default રીતે **root** તરીકે ચાલે છે. `USER` line તે બદલે છે.' },
        { en: '**Alpine** images are small. **Chiseled** .NET images are smaller still in tools: no shell and no package manager.', gu: '**Alpine** images નાની છે. **Chiseled** .NET images માં tools તેનાથી પણ ઓછાં: shell અને package manager નથી.' },
        { en: 'A **scanner** such as Docker Scout or Trivy compares the packages in your image with lists of known problems.', gu: 'Docker Scout કે Trivy જેવું **scanner** તમારી image ના packages ને જાણીતી તકલીફોની યાદી સાથે સરખાવે છે.' },
        { en: '**Capabilities** are small pieces of root power. Drop all of them and add back only what is needed.', gu: '**Capabilities** root ની સત્તાના નાના ટુકડા છે. બધા કાઢો અને જોઈએ તે જ પાછા ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Always for anything reachable by other people. Start with a non-root user and an updated base image, then add limits and scanning.',
        gu: 'બીજા લોકો પહોંચી શકે તે દરેક વસ્તુ માટે હંમેશાં. Non-root user અને update કરેલી base image થી શરૂ કરો, પછી limits અને scanning ઉમેરો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `--privileged` to "make it work". It removes almost all protection.', gu: '"ચાલી જાય" તે માટે `--privileged` વાપરવું. તે લગભગ બધું રક્ષણ કાઢી નાખે છે.' },
        { en: 'Mounting `/var/run/docker.sock` into a container. That container can then control the whole host.', gu: '`/var/run/docker.sock` container માં mount કરવું. તે container પછી આખા host પર કાબૂ કરી શકે.' },
        { en: 'Putting a password in `ENV`, or copying a `.env` file into the image.', gu: '`ENV` માં password મૂકવો, કે `.env` file image માં copy કરવી.' },
        { en: 'Building once and never rebuilding. Fixes in base images reach you only when you rebuild.', gu: 'એક વાર build કરીને ફરી ન કરવું. Base image ના સુધારા rebuild કરો ત્યારે જ મળે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Run as a non-root user', gu: 'ઉદાહરણ 1: Non-root user તરીકે ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'We check who the user is, first by default and then with `--user`.',
        gu: 'User કોણ છે તે જોઈએ, પહેલાં default અને પછી `--user` સાથે.',
      },
    },
    {
      type: 'code',
      code: `docker run --rm alpine id -u

docker run --rm --user 1000:1000 alpine id -u`,
      output: `0
1000`,
    },
    {
      type: 'p',
      text: {
        en: 'User id **0** is root. Any other number is a normal user.',
        gu: 'User id **0** એટલે root. બીજો કોઈ પણ નંબર સામાન્ય user.',
      },
    },
    { type: 'h', text: { en: 'Example 2: A safe, small .NET image', gu: 'ઉદાહરણ 2: સલામત, નાની .NET image' } },
    {
      type: 'p',
      text: {
        en: 'A multi-stage build with a chiseled run image and a `.dockerignore` file.',
        gu: 'Chiseled run image અને `.dockerignore` file સાથે multi-stage build.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish -c Release -o /app

FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled
WORKDIR /app
COPY --from=build /app .
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "Shop.Api.dll"]

# .dockerignore
#   .git
#   .env
#   secrets/
#   bin/
#   obj/`,
    },
    {
      type: 'p',
      text: {
        en: 'Because there is no shell, `docker exec ... sh` does not work in this image. That also makes life harder for an attacker.',
        gu: 'Shell ન હોવાથી આ image માં `docker exec ... sh` ચાલતું નથી. તેનાથી હુમલાખોરનું કામ પણ અઘરું બને છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Scan an image', gu: 'ઉદાહરણ 3: Image scan કરો' } },
    {
      type: 'p',
      text: {
        en: 'Docker Scout comes with Docker Desktop and needs a Docker account login.',
        gu: 'Docker Scout Docker Desktop સાથે આવે છે અને Docker account login માંગે છે.',
      },
    },
    {
      type: 'code',
      code: `docker scout quickview shop-api:1.4.0

docker scout cves --only-severity critical,high shop-api:1.4.0

docker scout recommendations shop-api:1.4.0

# another popular scanner, if Trivy is installed
trivy image --severity CRITICAL,HIGH shop-api:1.4.0`,
    },
    {
      type: 'list',
      items: [
        { en: '`quickview` gives a short summary and `cves` lists the problems.', gu: '`quickview` ટૂંકો સારાંશ આપે છે અને `cves` તકલીફોની યાદી.' },
        { en: '`recommendations` suggests a better base image.', gu: '`recommendations` વધુ સારી base image સૂચવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Lock down and limit a container', gu: 'ઉદાહરણ 4: Container ને બાંધો અને મર્યાદા આપો' } },
    {
      type: 'p',
      text: {
        en: 'Give the container only what the API needs: a little memory and CPU, a temporary folder and nothing more.',
        gu: 'API ને જોઈએ તેટલું જ આપો: થોડી memory અને CPU, એક temporary folder અને બીજું કંઈ નહીં.',
      },
    },
    {
      type: 'code',
      code: `# all options on one line
docker run -d --name api --memory 512m --cpus 1 --pids-limit 200 --read-only --tmpfs /tmp --cap-drop ALL --security-opt no-new-privileges -p 5000:8080 shop-api:1.4.0

docker inspect --format '{{.HostConfig.Memory}} {{.HostConfig.ReadonlyRootfs}}' api`,
      output: `536870912 true`,
    },
    {
      type: 'table',
      head: [
        { en: 'Option', gu: 'Option' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`--memory`, `--cpus`', gu: '`--memory`, `--cpus`' }, { en: 'Most memory and CPU it may use.', gu: 'વધુમાં વધુ memory અને CPU.' }],
        [{ en: '`--pids-limit`', gu: '`--pids-limit`' }, { en: 'Most processes and threads.', gu: 'વધુમાં વધુ processes અને threads.' }],
        [{ en: '`--read-only`, `--tmpfs /tmp`', gu: '`--read-only`, `--tmpfs /tmp`' }, { en: 'Files cannot be changed, except in `/tmp`.', gu: '`/tmp` સિવાય files બદલી ન શકાય.' }],
        [{ en: '`--cap-drop ALL`', gu: '`--cap-drop ALL`' }, { en: 'Remove extra root powers.', gu: 'Root ની વધારાની સત્તા કાઢે.' }],
        [{ en: '`no-new-privileges`', gu: '`no-new-privileges`' }, { en: 'A process cannot gain more power later.', gu: 'Process પાછળથી વધુ સત્તા ન મેળવી શકે.' }],
      ],
    },
    { type: 'h', text: { en: 'Example 5: The same protections in Compose', gu: 'ઉદાહરણ 5: એ જ રક્ષણ Compose માં' } },
    {
      type: 'p',
      text: {
        en: 'A hardened service with a secret file, limits, a private database network and one published port.',
        gu: 'Secret file, limits, database માટે ખાનગી network અને એક જ publish કરેલા port વાળી મજબૂત service.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
services:
  api:
    image: shop-api:1.4.0
    read_only: true
    tmpfs:
      - /tmp
    cap_drop:
      - ALL
    security_opt:
      - no-new-privileges:true
    secrets:
      - source: db_connection
        target: ConnectionStrings__Default
    deploy:
      resources:
        limits:
          memory: 512M
          cpus: "1.0"
          pids: 200
    ports:
      - "127.0.0.1:5000:8080"
    networks:
      - front
      - back

  cache:
    image: redis:8-alpine
    networks:
      - back

networks:
  front:
  back:
    internal: true

secrets:
  db_connection:
    file: ./secrets/db_connection.txt`,
    },
    {
      type: 'list',
      items: [
        { en: 'A network marked `internal: true` has no route to the outside world.', gu: '`internal: true` વાળા network ને બહારની દુનિયાનો રસ્તો નથી.' },
        { en: '`127.0.0.1:` keeps the port private to this machine. Put a reverse proxy with HTTPS in front for public use.', gu: '`127.0.0.1:` port ને આ machine પૂરતો રાખે છે. Public ઉપયોગ માટે આગળ HTTPS વાળું reverse proxy મૂકો.' },
        { en: 'Your app must read the secret file, for example with `AddKeyPerFile("/run/secrets", optional: true)` in .NET.', gu: 'તમારી app એ secret file વાંચવી પડે, જેમ કે .NET માં `AddKeyPerFile("/run/secrets", optional: true)`.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Add one protection at a time and test. If the app fails, the logs usually tell which folder or permission it needs.',
        gu: 'એક વખતે એક રક્ષણ ઉમેરો અને test કરો. App નિષ્ફળ જાય તો logs સામાન્ય રીતે કયું folder કે permission જોઈએ તે કહે છે.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-layers-cache',
  title: { en: 'Layers and the build cache', gu: 'Layers અને build cache' },
  summary: { en: 'Understand how images are stacked and make your builds much faster.', gu: 'Images કેવી રીતે થર પર થર બને છે તે સમજો અને build ઘણી ઝડપી બનાવો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'An image is a stack of **layers**. Instructions such as `RUN`, `COPY` and `ADD` create a layer holding the files they changed. Docker remembers these results in the **build cache** and reuses them next time.',
        gu: 'Image એ **layers** (થર) ની થપ્પી છે. `RUN`, `COPY` અને `ADD` જેવી instructions બદલાયેલી files નું layer બનાવે છે. Docker આ પરિણામ **build cache** માં યાદ રાખે છે અને આગલી વખતે ફરી વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Downloading packages can take minutes. If you change only one line of code, you should not wait for all of it again. Layers are also shared between images, which saves disk space and download time.',
        gu: 'Packages download થતાં મિનિટો લાગી શકે. Code ની એક જ line બદલો તો તે બધાની ફરી રાહ ન જોવી પડે. Layers જુદી images વચ્ચે વહેંચાય પણ છે, એટલે disk જગ્યા અને download સમય બચે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of building a **layered cake**. If you only want new icing on top, you keep the lower layers. But if you change the bottom layer, everything above it must be made again.',
        gu: '**થરવાળી કેક** નો વિચાર કરો. ફક્ત ઉપરનું icing બદલવું હોય તો નીચેના થર એમ જ રહે. પણ સૌથી નીચેનો થર બદલો તો ઉપરનું બધું ફરી બનાવવું પડે.',
      },
    },
    { type: 'h', text: { en: 'How the cache decides', gu: 'Cache કેવી રીતે નક્કી કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Docker goes through the instructions from top to bottom.', gu: 'Docker instructions ઉપરથી નીચે તપાસે છે.' },
        { en: 'For `RUN`, if the command text and everything before it are the same, the old result is reused. Docker does not check whether the internet has newer packages.', gu: '`RUN` માટે command નું લખાણ અને તેની પહેલાંનું બધું સરખું હોય તો જૂનું પરિણામ વપરાય છે. Internet પર નવાં packages આવ્યાં છે કે નહીં તે Docker તપાસતું નથી.' },
        { en: 'For `COPY` and `ADD`, Docker also checks the copied files. A changed file breaks the cache.', gu: '`COPY` અને `ADD` માટે Docker copy થતી files પણ તપાસે છે. File બદલાય તો cache તૂટે છે.' },
        { en: 'Once one step misses the cache, **every step after it** runs again.', gu: 'એક પગલું cache ચૂકે એટલે **તેની પછીનું દરેક પગલું** ફરી ચાલે છે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The golden rule: put things that change **rarely** at the top and things that change **often** at the bottom.',
        gu: 'સોનેરી નિયમ: **ભાગ્યે જ** બદલાતી વસ્તુ ઉપર અને **વારંવાર** બદલાતી વસ્તુ નીચે રાખો.',
      },
    },
    { type: 'h', text: { en: 'Deleting does not shrink older layers', gu: 'Delete કરવાથી જૂનાં layers નાનાં થતાં નથી' } },
    {
      type: 'p',
      text: {
        en: 'A layer never changes after it is made. If one `RUN` downloads a big file and a later `RUN` deletes it, the file is hidden but still stored in the image. Download, use and delete it in the **same** `RUN`.',
        gu: 'Layer બની ગયા પછી બદલાતું નથી. એક `RUN` મોટી file download કરે અને પછીનો `RUN` તેને delete કરે, તો file છુપાય છે પણ image માં સચવાયેલી રહે છે. Download, ઉપયોગ અને delete **એક જ** `RUN` માં કરો.',
      },
    },
    { type: 'h', text: { en: 'When to care about it', gu: 'ક્યારે ધ્યાન આપવું' } },
    {
      type: 'p',
      text: {
        en: 'Care about layers when builds feel slow, when images are large, and in CI pipelines where the same project is built many times a day.',
        gu: 'Build ધીમી લાગે, images મોટી હોય, અથવા CI pipeline માં એક જ project દિવસમાં ઘણી વાર build થતો હોય ત્યારે layers પર ધ્યાન આપો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '`COPY . .` before restoring packages, so every code change restores everything again.', gu: 'Packages restore કરતાં પહેલાં `COPY . .` લખવું, એટલે દરેક code ફેરફારે બધું ફરી restore થાય.' },
        { en: '`apt-get update` in its own `RUN`. A cached old package list may then be used. Join it with the install.', gu: '`apt-get update` ને અલગ `RUN` માં રાખવું. પછી cache થયેલી જૂની package યાદી વપરાઈ શકે. તેને install સાથે જોડો.' },
        { en: 'Expecting the cache to fetch new versions. Use `--pull` for a newer base image and `--no-cache` to run every step again.', gu: 'Cache નવાં version લાવશે એવી આશા રાખવી. નવી base image માટે `--pull` અને દરેક પગલું ફરી ચલાવવા `--no-cache` વાપરો.' },
        { en: 'Copying a secret and deleting it later. It stays in the earlier layer.', gu: 'Secret copy કરીને પછી delete કરવું. તે પહેલાંના layer માં રહી જાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: See the layers', gu: 'ઉદાહરણ 1: Layers જુઓ' } },
    {
      type: 'p',
      text: {
        en: '`docker history` shows how an image was stacked. The newest layer is at the top.',
        gu: '`docker history` image કેવી રીતે બની તે બતાવે છે. સૌથી નવું layer ઉપર હોય છે.',
      },
    },
    {
      type: 'code',
      code: `docker pull nginx:alpine
docker history nginx:alpine`,
      output: `IMAGE      CREATED   CREATED BY                                SIZE
1a2b...    ...       CMD ["nginx" "-g" "daemon off;"]          0B
<missing>  ...       EXPOSE map[80/tcp:{}]                     0B
<missing>  ...       RUN /bin/sh -c ...                        ...
<missing>  ...       COPY docker-entrypoint.sh / ...           ...
...`,
    },
    {
      type: 'p',
      text: {
        en: '`CMD` and `EXPOSE` show `0B`: they only record settings and add no files.',
        gu: '`CMD` અને `EXPOSE` સામે `0B` છે: તે ફક્ત settings નોંધે છે, files ઉમેરતા નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Watch the cache work', gu: 'ઉદાહરણ 2: Cache ને કામ કરતું જુઓ' } },
    {
      type: 'p',
      text: {
        en: 'Build the same Dockerfile twice. The slow step runs only the first time.',
        gu: 'એક જ Dockerfile બે વાર build કરો. ધીમું પગલું ફક્ત પહેલી વાર ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
FROM alpine:3
RUN sleep 5 && echo "slow work done" > /done.txt
CMD ["cat", "/done.txt"]

# terminal
docker build -t slow .
docker build -t slow .`,
      output: `...
 => CACHED [2/2] RUN sleep 5 && echo "slow work done" > /done.txt
...`,
    },
    { type: 'h', text: { en: 'Example 3: Order matters for .NET', gu: 'ઉદાહરણ 3: .NET માં ક્રમ મહત્વનો છે' } },
    {
      type: 'p',
      text: {
        en: 'Copy only the project file first and restore. Copy the source code afterwards. Now a code change does not repeat the restore.',
        gu: 'પહેલાં ફક્ત project file copy કરીને restore કરો. Source code પછી copy કરો. હવે code બદલવાથી restore ફરી થતું નથી.',
      },
    },
    {
      type: 'code',
      code: `FROM mcr.microsoft.com/dotnet/sdk:10.0
WORKDIR /src

# changes rarely
COPY MyApi.csproj .
RUN dotnet restore

# changes often
COPY . .
RUN dotnet publish -c Release -o /app --no-restore`,
    },
    {
      type: 'p',
      text: {
        en: 'Add `**/bin` and `**/obj` to `.dockerignore`, so build folders from your computer neither break the cache nor overwrite the restore result.',
        gu: '`.dockerignore` માં `**/bin` અને `**/obj` ઉમેરો, જેથી તમારા computer નાં build folders cache ન તોડે અને restore નું પરિણામ ઉપર લખી ન નાખે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Install and clean in one layer', gu: 'ઉદાહરણ 4: એક જ layer માં install અને સફાઈ' } },
    {
      type: 'p',
      text: {
        en: 'Update, install and delete the package lists in a single `RUN`.',
        gu: 'Update, install અને package યાદી delete, બધું એક જ `RUN` માં કરો.',
      },
    },
    {
      type: 'code',
      code: `FROM mcr.microsoft.com/dotnet/aspnet:10.0
RUN apt-get update \\
    && apt-get install -y --no-install-recommends curl \\
    && rm -rf /var/lib/apt/lists/*`,
    },
    {
      type: 'p',
      text: {
        en: 'The `\\` at the end of a line means the command continues on the next line.',
        gu: 'Line ના અંતે `\\` એટલે command આગળની line પર ચાલુ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Keep the NuGet cache between builds', gu: 'ઉદાહરણ 5: Build વચ્ચે NuGet cache સાચવો' } },
    {
      type: 'p',
      text: {
        en: 'In a real project, adding one package would download all packages again. A **cache mount** keeps downloaded packages on the build machine, outside the image.',
        gu: 'ખરા project માં એક package ઉમેરવાથી બધાં packages ફરી download થાય. **Cache mount** download થયેલાં packages ને image ની બહાર, build machine પર સાચવે છે.',
      },
    },
    {
      type: 'code',
      code: `# syntax=docker/dockerfile:1
FROM mcr.microsoft.com/dotnet/sdk:10.0
WORKDIR /src

COPY MyApi.csproj .
RUN --mount=type=cache,target=/root/.nuget/packages dotnet restore

COPY . .
RUN --mount=type=cache,target=/root/.nuget/packages \\
    dotnet publish -c Release -o /app --no-restore`,
    },
    {
      type: 'list',
      items: [
        { en: 'Both steps need the same mount, because the packages are not saved inside any layer.', gu: 'બંને પગલાંને એ જ mount જોઈએ, કારણ કે packages કોઈ layer માં સચવાતાં નથી.' },
        { en: 'On a CI server that starts empty each time, the cache is lost unless you export it.', gu: 'દર વખતે ખાલી શરૂ થતા CI server પર, export ન કરો તો cache જતું રહે છે.' },
        { en: '`docker builder prune` clears the build cache when you need disk space.', gu: 'Disk જગ્યા જોઈએ ત્યારે `docker builder prune` build cache સાફ કરે છે.' },
      ],
    },
  ],
  questions: [],
};

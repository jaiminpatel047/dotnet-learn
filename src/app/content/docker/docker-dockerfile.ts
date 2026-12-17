import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-dockerfile',
  title: { en: 'Writing a Dockerfile', gu: 'Dockerfile લખવું' },
  summary: { en: 'Build your own image with a few clear instructions.', gu: 'થોડી સ્પષ્ટ instructions થી તમારી પોતાની image બનાવો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **Dockerfile** is a plain text file, named exactly `Dockerfile`, that lists the steps to build an image. Each line starts with an **instruction** such as `FROM`, `COPY` or `RUN`.',
        gu: '**Dockerfile** એક સાદી text file છે, જેનું નામ બરાબર `Dockerfile` હોય છે, અને તેમાં image બનાવવાનાં પગલાં લખેલાં હોય છે. દરેક line `FROM`, `COPY` કે `RUN` જેવી **instruction** થી શરૂ થાય છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Installing things by hand cannot be repeated exactly. A Dockerfile is a written record: anyone can build the same image again, and you can review changes in git like normal code.',
        gu: 'હાથથી install કરેલું બરાબર ફરી કરી શકાતું નથી. Dockerfile લખેલી નોંધ છે: કોઈ પણ એ જ image ફરી બનાવી શકે, અને સામાન્ય code ની જેમ git માં ફેરફાર તપાસી શકાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'It is a **recipe**. Start with a ready base (`FROM`), add ingredients (`COPY`), cook (`RUN`) and say how to serve it (`CMD`).',
        gu: 'આ એક **રેસિપી** છે. તૈયાર પાયાથી શરૂ કરો (`FROM`), સામગ્રી ઉમેરો (`COPY`), રાંધો (`RUN`) અને કેવી રીતે પીરસવું તે કહો (`CMD`).',
      },
    },
    { type: 'h', text: { en: 'The main instructions', gu: 'મુખ્ય instructions' } },
    {
      type: 'table',
      head: [
        { en: 'Instruction', gu: 'Instruction' },
        { en: 'Purpose', gu: 'કામ' },
      ],
      rows: [
        [{ en: '`FROM`', gu: '`FROM`' }, { en: 'The base image to start from.', gu: 'જે base image થી શરૂ કરવું.' }],
        [{ en: '`WORKDIR`', gu: '`WORKDIR`' }, { en: 'Set the working folder (creates it too).', gu: 'કામનું folder નક્કી કરે (બનાવે પણ છે).' }],
        [{ en: '`COPY`', gu: '`COPY`' }, { en: 'Copy files from your project into the image.', gu: 'Project માંથી files image માં copy કરે.' }],
        [{ en: '`RUN`', gu: '`RUN`' }, { en: 'Run a command **while building**.', gu: '**Build વખતે** command ચલાવે.' }],
        [{ en: '`ENV`', gu: '`ENV`' }, { en: 'Variable available at build and at run time.', gu: 'Build અને run બંને વખતે મળતું variable.' }],
        [{ en: '`ARG`', gu: '`ARG`' }, { en: 'Variable only for the build.', gu: 'ફક્ત build માટેનું variable.' }],
        [{ en: '`EXPOSE`', gu: '`EXPOSE`' }, { en: 'Documents the port. It does not publish it.', gu: 'Port ની નોંધ કરે છે. તેને ખોલતું નથી.' }],
        [{ en: '`USER`', gu: '`USER`' }, { en: 'Which user runs the following steps and the app.', gu: 'પછીનાં પગલાં અને app કયો user ચલાવે.' }],
        [{ en: '`CMD` / `ENTRYPOINT`', gu: '`CMD` / `ENTRYPOINT`' }, { en: 'What runs **when the container starts**.', gu: '**Container શરૂ થાય ત્યારે** શું ચાલે.' }],
      ],
    },
    { type: 'h', text: { en: 'CMD and ENTRYPOINT', gu: 'CMD અને ENTRYPOINT' } },
    {
      type: 'p',
      text: {
        en: '`ENTRYPOINT` is the program that always runs. `CMD` is the default command or default arguments, and whatever you type after the image name in `docker run` replaces it. When both are used, `CMD` becomes the arguments of `ENTRYPOINT`.',
        gu: '`ENTRYPOINT` હંમેશાં ચાલતો program છે. `CMD` default command કે default arguments છે, અને `docker run` માં image ના નામ પછી તમે જે લખો તે તેની જગ્યા લે છે. બંને વાપરો ત્યારે `CMD` એ `ENTRYPOINT` ના arguments બને છે.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'Write them in **exec form**, as a JSON list like `["dotnet", "App.dll"]`. In shell form (`CMD dotnet App.dll`) a shell sits in front of your app, and the stop signal may not reach the app.',
        gu: 'તેને **exec form** માં લખો, એટલે `["dotnet", "App.dll"]` જેવી JSON યાદી. Shell form (`CMD dotnet App.dll`) માં app ની આગળ shell બેસે છે, અને stop signal app સુધી કદાચ ન પહોંચે.',
      },
    },
    { type: 'h', text: { en: 'How a build works', gu: 'Build કેવી રીતે થાય છે' } },
    {
      type: 'p',
      text: {
        en: '`docker build -t myapp:1.0 .` sends the folder (the **build context**, here `.`) to Docker, runs the instructions from top to bottom and names the result `myapp:1.0`. A `.dockerignore` file lists what must **not** be sent, such as `bin`, `obj`, `.git` and secret files. This makes builds faster and safer.',
        gu: '`docker build -t myapp:1.0 .` folder ને (**build context**, અહીં `.`) Docker ને મોકલે છે, instructions ઉપરથી નીચે ચલાવે છે અને પરિણામને `myapp:1.0` નામ આપે છે. `.dockerignore` file માં શું **ન** મોકલવું તે લખાય છે, જેમ કે `bin`, `obj`, `.git` અને secret files. આથી build ઝડપી અને સુરક્ષિત બને છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Write a Dockerfile whenever you want to ship your own application, or when a ready image needs a small change such as an extra tool or a config file.',
        gu: 'તમારી પોતાની application મોકલવી હોય ત્યારે, અથવા તૈયાર image માં નાનો ફેરફાર જોઈતો હોય (વધારાનું tool કે config file) ત્યારે Dockerfile લખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '**Putting passwords in `ENV` or `ARG`**. They can be read from the image. Give secrets at run time, or use build secrets.', gu: '**`ENV` કે `ARG` માં password મૂકવો**. તે image માંથી વાંચી શકાય છે. Secrets run વખતે આપો, અથવા build secrets વાપરો.' },
        { en: '**No `.dockerignore`**, so `bin`, `obj` and `.env` files end up in the image.', gu: '**`.dockerignore` ન રાખવું**, એટલે `bin`, `obj` અને `.env` files image માં ઘૂસી જાય.' },
        { en: '**Confusing `RUN` with `CMD`**. `RUN` happens at build time, `CMD` at start time.', gu: '**`RUN` અને `CMD` ભેળવી દેવા**. `RUN` build વખતે, `CMD` શરૂ થતી વખતે.' },
        { en: '**Running as root** when the image offers a normal user.', gu: 'Image સામાન્ય user આપતી હોય છતાં **root તરીકે ચલાવવું**.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The smallest Dockerfile', gu: 'ઉદાહરણ 1: સૌથી નાનું Dockerfile' } },
    {
      type: 'p',
      text: {
        en: 'Create a file named `Dockerfile` with two lines, build it and run it.',
        gu: '`Dockerfile` નામની file માં બે lines લખો, build કરો અને ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
FROM alpine:3
CMD ["echo", "Hello from my own image"]

# terminal
docker build -t hello:1.0 .
docker run --rm hello:1.0`,
      output: `...
Hello from my own image`,
    },
    { type: 'h', text: { en: 'Example 2: A static website', gu: 'ઉદાહરણ 2: Static website' } },
    {
      type: 'p',
      text: {
        en: 'Put your HTML files in a `site` folder and copy them into Nginx.',
        gu: 'તમારી HTML files `site` folder માં મૂકો અને Nginx માં copy કરો.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
FROM nginx:alpine
COPY site/ /usr/share/nginx/html/
EXPOSE 80

# terminal
docker build -t my-site .
docker run -d -p 8080:80 --name site my-site`,
    },
    {
      type: 'p',
      text: {
        en: 'There is no `CMD` here because the Nginx image already has one.',
        gu: 'અહીં `CMD` નથી, કારણ કે Nginx image માં તે પહેલેથી છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: CMD and ENTRYPOINT together', gu: 'ઉદાહરણ 3: CMD અને ENTRYPOINT સાથે' } },
    {
      type: 'p',
      text: {
        en: 'The program is fixed (`echo Hello`), and the name can be changed from outside.',
        gu: 'Program નક્કી છે (`echo Hello`), અને નામ બહારથી બદલી શકાય છે.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
FROM alpine:3
ENTRYPOINT ["echo", "Hello"]
CMD ["friend"]

# terminal
docker build -t greet .
docker run --rm greet
docker run --rm greet Asha
docker run --rm --entrypoint date greet +%Y`,
      output: `...
Hello friend
Hello Asha
2026`,
    },
    {
      type: 'p',
      text: {
        en: '`--entrypoint` replaces the entry point for one run. The last line prints the current year.',
        gu: '`--entrypoint` એક run માટે entry point બદલે છે. છેલ્લી line ચાલુ વર્ષ print કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: ARG, ENV and .dockerignore', gu: 'ઉદાહરણ 4: ARG, ENV અને .dockerignore' } },
    {
      type: 'p',
      text: {
        en: '`ARG` is chosen while building. `ENV` stays in the container and can be overridden with `-e`.',
        gu: '`ARG` build વખતે પસંદ થાય છે. `ENV` container માં રહે છે અને `-e` થી બદલી શકાય છે.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
FROM alpine:3
ARG APP_VERSION=1.0
ENV APP_VERSION=$APP_VERSION
ENV GREETING=Namaste
WORKDIR /app
COPY . .
CMD ["sh", "-c", "echo $GREETING from version $APP_VERSION"]

# .dockerignore
.git
**/bin
**/obj
*.env

# terminal
docker build --build-arg APP_VERSION=2.0 -t greet:2.0 .
docker run --rm greet:2.0
docker run --rm -e GREETING=Hello greet:2.0`,
      output: `...
Namaste from version 2.0
Hello from version 2.0`,
    },
    {
      type: 'p',
      text: {
        en: 'The exec form does not expand `$GREETING` by itself, so we ask `sh -c` to do it.',
        gu: 'Exec form પોતે `$GREETING` ની value મૂકતું નથી, એટલે તે કામ `sh -c` પાસે કરાવીએ છીએ.',
      },
    },
    { type: 'h', text: { en: 'Example 5: An ASP.NET Core app', gu: 'ઉદાહરણ 5: ASP.NET Core app' } },
    {
      type: 'p',
      text: {
        en: 'A realistic case. First publish the app on your computer, then put only the published files into the small ASP.NET runtime image. The project here is called `MyApi`.',
        gu: 'એક વાસ્તવિક સ્થિતિ. પહેલાં તમારા computer પર app publish કરો, પછી ફક્ત publish થયેલી files નાની ASP.NET runtime image માં મૂકો. અહીં project નું નામ `MyApi` છે.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY publish/ .
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "MyApi.dll"]

# terminal
dotnet publish -c Release -o publish
docker build -t my-api:1.0 .
docker run -d -p 5000:8080 --name api my-api:1.0
docker logs api`,
      output: `...
Now listening on: http://[::]:8080
...`,
    },
    {
      type: 'list',
      items: [
        { en: 'Since .NET 8, ASP.NET Core containers listen on port **8080** by default, not 80.', gu: '.NET 8 થી ASP.NET Core containers default રીતે port **8080** પર સાંભળે છે, 80 પર નહીં.' },
        { en: '`USER $APP_UID` switches to the non-root user that Microsoft images provide.', gu: '`USER $APP_UID` Microsoft images માં આવતા non-root user પર ફેરવે છે.' },
        { en: 'If your `.dockerignore` excludes `publish`, the `COPY` will fail. In the multi-stage lesson the build also moves inside Docker.', gu: '`.dockerignore` માં `publish` બાકાત હોય તો `COPY` નિષ્ફળ જશે. Multi-stage પાઠમાં build પણ Docker ની અંદર લઈ જઈશું.' },
      ],
    },
  ],
  questions: [],
};

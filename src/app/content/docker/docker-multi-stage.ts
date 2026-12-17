import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-multi-stage',
  title: { en: 'Multi-stage builds and small images', gu: 'Multi-stage build અને નાની images' },
  summary: { en: 'Build with big tools, ship only what the app needs to run.', gu: 'મોટાં tools થી build કરો, પણ મોકલો ફક્ત ચલાવવા જરૂરી વસ્તુ.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **multi-stage build** uses more than one `FROM` in a single Dockerfile. Each `FROM` starts a new **stage**. You build in one stage and copy only the finished files into the last stage. Only the last stage becomes your image.',
        gu: '**Multi-stage build** માં એક જ Dockerfile માં એકથી વધુ `FROM` હોય છે. દરેક `FROM` નવો **stage** શરૂ કરે છે. એક stage માં build કરો અને ફક્ત તૈયાર files છેલ્લા stage માં copy કરો. ફક્ત છેલ્લો stage તમારી image બને છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Building a .NET app needs the **SDK** (compiler and tools), but running it needs only the **runtime**. Shipping the SDK and your source code makes the image large, slow to download and easier to attack.',
        gu: '.NET app build કરવા **SDK** (compiler અને tools) જોઈએ, પણ ચલાવવા ફક્ત **runtime** જોઈએ. SDK અને source code સાથે મોકલવાથી image મોટી, download માં ધીમી અને હુમલા માટે સહેલી બને છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A furniture maker works in a **workshop** full of saws and wood dust. The customer receives only the finished chair, not the workshop. The first stage is the workshop and the last stage is the delivered chair.',
        gu: 'સુથાર કરવત અને લાકડાના ભૂકાથી ભરેલા **કારખાના** માં કામ કરે છે. ગ્રાહકને ફક્ત તૈયાર ખુરશી મળે છે, કારખાનું નહીં. પહેલો stage એ કારખાનું અને છેલ્લો stage એ પહોંચાડેલી ખુરશી.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '`FROM image AS build` gives the stage a name.', gu: '`FROM image AS build` stage ને નામ આપે છે.' },
        { en: '`COPY --from=build /app .` takes files from that stage.', gu: '`COPY --from=build /app .` તે stage માંથી files લે છે.' },
        { en: 'Everything else in earlier stages is left behind and is not part of the final image.', gu: 'આગળના stages નું બાકી બધું પાછળ રહી જાય છે, અંતિમ image માં આવતું નથી.' },
        { en: '`docker build --target build .` stops at the named stage.', gu: '`docker build --target build .` નામવાળા stage પર અટકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Choosing a .NET 10 image', gu: '.NET 10 image પસંદ કરવી' } },
    {
      type: 'table',
      head: [
        { en: 'Image (after mcr.microsoft.com/dotnet/)', gu: 'Image (mcr.microsoft.com/dotnet/ પછી)' },
        { en: 'Use', gu: 'ઉપયોગ' },
      ],
      rows: [
        [{ en: '`sdk:10.0`', gu: '`sdk:10.0`' }, { en: 'Building and testing. Large.', gu: 'Build અને test. મોટી.' }],
        [{ en: '`aspnet:10.0`', gu: '`aspnet:10.0`' }, { en: 'Running web apps. Ubuntu based.', gu: 'Web apps ચલાવવા. Ubuntu આધારિત.' }],
        [{ en: '`runtime:10.0`', gu: '`runtime:10.0`' }, { en: 'Running console apps and workers.', gu: 'Console apps અને workers ચલાવવા.' }],
        [{ en: '`aspnet:10.0-alpine`', gu: '`aspnet:10.0-alpine`' }, { en: 'Small, based on Alpine Linux.', gu: 'નાની, Alpine Linux આધારિત.' }],
        [{ en: '`aspnet:10.0-noble-chiseled`', gu: '`aspnet:10.0-noble-chiseled`' }, { en: 'Very small. No shell, no package manager, non-root.', gu: 'ખૂબ નાની. Shell નહીં, package manager નહીં, non-root.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'The small Alpine and chiseled images leave out the ICU library, so culture-specific features are off. If your app needs them (SQL Server access with `Microsoft.Data.SqlClient` does), use an `-extra` chiseled image such as `aspnet:10.0-noble-chiseled-extra`, or add ICU on Alpine.',
        gu: 'નાની Alpine અને chiseled images માં ICU library નથી હોતી, એટલે ભાષા અને culture આધારિત સુવિધા બંધ રહે છે. App ને તે જોઈએ (`Microsoft.Data.SqlClient` થી SQL Server વાપરવા જોઈએ છે) તો `aspnet:10.0-noble-chiseled-extra` જેવી `-extra` image વાપરો, અથવા Alpine માં ICU ઉમેરો.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use it for any compiled app (.NET, Java, Go) and for front ends such as Angular, where Node builds the files and a web server only serves them.',
        gu: 'Compile થતી કોઈ પણ app (.NET, Java, Go) અને Angular જેવા front end માટે વાપરો, જ્યાં Node files બનાવે છે અને web server ફક્ત પીરસે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `sdk` as the final image by accident.', gu: 'ભૂલથી અંતિમ image તરીકે `sdk` રાખવી.' },
        { en: 'Forgetting `--from`, so `COPY` takes files from your computer instead of the earlier stage.', gu: '`--from` ભૂલી જવું, એટલે `COPY` આગળના stage ને બદલે તમારા computer માંથી files લે.' },
        { en: 'Trying `docker exec -it app sh` on a chiseled image. There is no shell.', gu: 'Chiseled image પર `docker exec -it app sh` અજમાવવું. તેમાં shell નથી.' },
        { en: 'Thinking secrets used in a build stage are always safe. They are not in the final image, but may remain in the build cache. Use build secrets.', gu: 'Build stage માં વપરાયેલા secrets હંમેશાં સુરક્ષિત છે એમ માનવું. તે અંતિમ image માં નથી, પણ build cache માં રહી શકે. Build secrets વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Two stages in a tiny form', gu: 'ઉદાહરણ 1: બે stage નું નાનું રૂપ' } },
    {
      type: 'p',
      text: {
        en: 'The first stage makes a file. The second stage copies only that file.',
        gu: 'પહેલો stage એક file બનાવે છે. બીજો stage ફક્ત તે file copy કરે છે.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
FROM alpine:3 AS build
RUN echo "made in the build stage" > /result.txt

FROM alpine:3
COPY --from=build /result.txt /result.txt
CMD ["cat", "/result.txt"]

# terminal
docker build -t two-stage .
docker run --rm two-stage`,
      output: `...
made in the build stage`,
    },
    { type: 'h', text: { en: 'Example 2: Build and run ASP.NET Core', gu: 'ઉદાહરણ 2: ASP.NET Core build અને run' } },
    {
      type: 'p',
      text: {
        en: 'Now no .NET is needed on your computer. This is the standard shape of a .NET Dockerfile.',
        gu: 'હવે તમારા computer પર .NET ની જરૂર નથી. .NET Dockerfile નું આ પ્રમાણભૂત રૂપ છે.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY MyApi.csproj .
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app .
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "MyApi.dll"]

# terminal
docker build -t my-api:1.0 .
docker run -d -p 5000:8080 my-api:1.0
docker image ls my-api`,
      output: `...
REPOSITORY   TAG   ...   SIZE
my-api       1.0   ...   about 230MB`,
    },
    {
      type: 'p',
      text: {
        en: 'The SDK image alone is several times bigger than this. Exact sizes differ by version.',
        gu: 'ફક્ત SDK image જ આના કરતાં અનેક ગણી મોટી છે. ચોક્કસ કદ version પ્રમાણે બદલાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A smaller final image', gu: 'ઉદાહરણ 3: વધુ નાની અંતિમ image' } },
    {
      type: 'p',
      text: {
        en: 'Only the final stage changes. We switch to a chiseled image, which runs as a non-root user by default.',
        gu: 'ફક્ત છેલ્લો stage બદલાય છે. આપણે chiseled image લઈએ છીએ, જે default રીતે non-root user થી ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY MyApi.csproj .
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /app --no-restore /p:UseAppHost=false

FROM mcr.microsoft.com/dotnet/aspnet:10.0-noble-chiseled
WORKDIR /app
COPY --from=build /app .
EXPOSE 8080
ENTRYPOINT ["dotnet", "MyApi.dll"]`,
    },
    {
      type: 'p',
      text: {
        en: 'Do not put `RUN` commands in this final stage: without a shell they fail. `/p:UseAppHost=false` skips an extra native launcher that we do not use.',
        gu: 'આ છેલ્લા stage માં `RUN` commands ન લખો: shell વગર તે નિષ્ફળ જાય. `/p:UseAppHost=false` વધારાનો native launcher બનાવતું નથી, જે આપણે વાપરતા નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Angular build served by Nginx', gu: 'ઉદાહરણ 4: Angular build ને Nginx પીરસે' } },
    {
      type: 'p',
      text: {
        en: 'Node is needed only to build. The final image has just Nginx and static files. Replace `my-app` with your project name from `angular.json`.',
        gu: 'Node ફક્ત build માટે જોઈએ. અંતિમ image માં ફક્ત Nginx અને static files છે. `my-app` ની જગ્યાએ `angular.json` વાળું તમારું project નામ મૂકો.',
      },
    },
    {
      type: 'code',
      code: `FROM node:24-alpine AS build
WORKDIR /src
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY --from=build /src/dist/my-app/browser /usr/share/nginx/html
EXPOSE 80`,
    },
    {
      type: 'p',
      text: {
        en: 'Add `node_modules` and `dist` to `.dockerignore`. If your app has routes, Nginx also needs a `try_files` rule that falls back to `index.html`.',
        gu: '`.dockerignore` માં `node_modules` અને `dist` ઉમેરો. App માં routes હોય તો Nginx માં `index.html` પર પાછા વાળતો `try_files` નિયમ પણ જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A test stage for CI', gu: 'ઉદાહરણ 5: CI માટે test stage' } },
    {
      type: 'p',
      text: {
        en: 'A realistic solution with `src/MyApi` and `tests/MyApi.Tests`. The `test` stage runs tests, and the normal build produces the app image.',
        gu: '`src/MyApi` અને `tests/MyApi.Tests` વાળું વાસ્તવિક solution. `test` stage tests ચલાવે છે, અને સામાન્ય build app ની image બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS source
WORKDIR /src
COPY src/MyApi/MyApi.csproj src/MyApi/
COPY tests/MyApi.Tests/MyApi.Tests.csproj tests/MyApi.Tests/
RUN dotnet restore tests/MyApi.Tests/MyApi.Tests.csproj
COPY . .

FROM source AS test
RUN dotnet test tests/MyApi.Tests/MyApi.Tests.csproj -c Release

FROM source AS publish
RUN dotnet publish src/MyApi/MyApi.csproj -c Release -o /app

FROM mcr.microsoft.com/dotnet/aspnet:10.0 AS final
WORKDIR /app
COPY --from=publish /app .
USER $APP_UID
ENTRYPOINT ["dotnet", "MyApi.dll"]

# terminal
docker build --target test .
docker build -t my-api:1.0 .`,
    },
    {
      type: 'list',
      items: [
        { en: 'The second command **skips** the `test` stage, because the final stage does not depend on it. So CI must run both commands.', gu: 'બીજો command `test` stage ને **છોડી દે છે**, કારણ કે final stage તેના પર આધારિત નથી. એટલે CI માં બંને commands ચલાવવા પડે.' },
        { en: 'If a test fails, `RUN` returns an error and the first build stops.', gu: 'Test નિષ્ફળ જાય તો `RUN` error આપે છે અને પહેલી build અટકે છે.' },
      ],
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-environment-config',
  title: { en: 'Environment and Configuration', gu: 'Environment અને Configuration' },
  summary: { en: 'Use one image everywhere and change only the settings.', gu: 'એક જ image બધે વાપરો અને ફક્ત settings બદલો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Configuration** is every setting that changes from place to place: database address, log level, feature switches, passwords. In Docker we usually give these to a container as **environment variables**: simple `NAME=value` pairs.',
        gu: '**Configuration** એટલે દરેક એવું setting જે જગ્યા પ્રમાણે બદલાય: database નું address, log level, feature switch, password. Docker માં આ સામાન્ય રીતે container ને **environment variables** તરીકે અપાય છે: સાદી `NAME=value` જોડીઓ.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Your laptop, the test server and the live server use different databases. If the address is written inside the image, you need three images, and you can never be sure they behave the same. Keep **one image** and give **different settings** at run time.',
        gu: 'તમારું laptop, test server અને live server અલગ database વાપરે છે. Address image ની અંદર લખેલું હોય તો ત્રણ images જોઈએ, અને તે સરખું વર્તશે તેની ખાતરી નહીં. **Image એક** રાખો અને **settings અલગ** run વખતે આપો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A new mobile phone is the same for everyone (the image). You put in your own SIM card and choose your language (the configuration). The phone is not rebuilt for each person.',
        gu: 'નવો mobile phone બધા માટે સરખો હોય છે (image). તમે તેમાં તમારું SIM card નાખો અને ભાષા પસંદ કરો (configuration). દરેક માણસ માટે phone ફરી બનાવવો પડતો નથી.',
      },
    },
    { type: 'h', text: { en: 'The four tools', gu: 'ચાર સાધનો' } },
    {
      type: 'table',
      head: [
        { en: 'Tool', gu: 'સાધન' },
        { en: 'When it is used', gu: 'ક્યારે વપરાય' },
        { en: 'Good for', gu: 'શેના માટે સારું' },
      ],
      rows: [
        [{ en: '`-e` / `environment`', gu: '`-e` / `environment`' }, { en: 'Run time', gu: 'Run વખતે' }, { en: 'Normal settings.', gu: 'સામાન્ય settings.' }],
        [{ en: 'Env file', gu: 'Env file' }, { en: 'Run time', gu: 'Run વખતે' }, { en: 'Many settings kept in one file.', gu: 'ઘણાં settings એક file માં.' }],
        [{ en: 'Build argument (`ARG`)', gu: 'Build argument (`ARG`)' }, { en: 'Build time', gu: 'Build વખતે' }, { en: 'Choosing a version or a build mode.', gu: 'Version કે build mode પસંદ કરવા.' }],
        [{ en: 'Secret', gu: 'Secret' }, { en: 'Build or run time', gu: 'Build કે run વખતે' }, { en: 'Passwords, tokens and keys.', gu: 'Password, token અને key.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '`ENV` in a Dockerfile sets a **default** that stays in the image.', gu: 'Dockerfile નું `ENV` એક **default** મૂકે છે જે image માં રહે છે.' },
        { en: '`docker run -e` or `--env-file` **overrides** that default for one container.', gu: '`docker run -e` કે `--env-file` તે default ને એક container માટે **બદલે** છે.' },
        { en: 'In Compose, `environment` wins over `env_file`, and both win over the image `ENV`.', gu: 'Compose માં `environment` એ `env_file` કરતાં ઉપર છે, અને બંને image ના `ENV` કરતાં ઉપર.' },
        { en: 'A file named `.env` next to `compose.yaml` fills `${NAME}` placeholders in the YAML. It does **not** go into the container by itself.', gu: '`compose.yaml` ની બાજુની `.env` file YAML માંના `${NAME}` ખાલી સ્થાન ભરે છે. તે પોતાની મેળે container માં **જતી નથી**.' },
        { en: 'ASP.NET Core reads `ConnectionStrings__Default` as the setting `ConnectionStrings:Default`. Two underscores mean "one level deeper".', gu: 'ASP.NET Core `ConnectionStrings__Default` ને `ConnectionStrings:Default` setting તરીકે વાંચે છે. બે underscore એટલે "એક level અંદર".' },
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'If a value changes between servers, use a run-time variable. If it changes **what gets built** (for example the SDK version), use a build argument. If leaking it would cause damage, use a secret.',
        gu: 'Value server પ્રમાણે બદલાતી હોય તો run-time variable વાપરો. તેનાથી **શું build થાય** તે બદલાય (જેમ કે SDK version) તો build argument. તે બહાર પડે તો નુકસાન થાય તો secret.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing a password with `ENV` or `ARG`. Anyone who has the image can read it with `docker history` or `docker inspect`.', gu: '`ENV` કે `ARG` થી password લખવો. Image જેની પાસે હોય તે `docker history` કે `docker inspect` થી વાંચી શકે.' },
        { en: 'Saving the real `.env` file in Git. Save a `.env.example` with placeholders instead.', gu: 'સાચી `.env` file Git માં save કરવી. તેની જગ્યાએ ખાલી નમૂના વાળી `.env.example` save કરો.' },
        { en: 'Adding quotes in a file used with `docker run --env-file`. The quotes become part of the value.', gu: '`docker run --env-file` ની file માં quotes મૂકવા. Quotes પણ value નો ભાગ બની જાય છે.' },
        { en: 'Changing a variable and only restarting the container. A container keeps the variables it was **created** with, so create it again.', gu: 'Variable બદલીને ફક્ત container restart કરવું. Container **બન્યું** ત્યારના variables જ રાખે છે, એટલે તેને ફરી બનાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Pass one variable', gu: 'ઉદાહરણ 1: એક variable આપો' } },
    {
      type: 'p',
      text: {
        en: 'We give a variable with `-e` and ask the container to print it.',
        gu: 'આપણે `-e` થી variable આપીએ છીએ અને container ને તે print કરવા કહીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `docker run --rm -e GREETING=Namaste alpine printenv GREETING

docker run --rm -e GREETING="Kem cho" alpine printenv GREETING`,
      output: `Namaste
Kem cho`,
    },
    {
      type: 'p',
      text: {
        en: '`--rm` removes the container after it finishes. Quotes are needed when the value has a space.',
        gu: '`--rm` કામ પૂરું થયા પછી container કાઢી નાખે છે. Value માં space હોય તો quotes જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Keep settings in an env file', gu: 'ઉદાહરણ 2: Settings env file માં રાખો' } },
    {
      type: 'p',
      text: {
        en: 'Put many settings in one file and load them all together.',
        gu: 'ઘણાં settings એક file માં મૂકો અને બધાં એકસાથે load કરો.',
      },
    },
    {
      type: 'code',
      code: `# file: app.env
APP_MODE=test
LOG_LEVEL=Debug

# terminal (-e wins over the file)
docker run --rm --env-file app.env -e LOG_LEVEL=Warning alpine printenv APP_MODE LOG_LEVEL`,
      output: `test
Warning`,
    },
    { type: 'h', text: { en: 'Example 3: Build arguments', gu: 'ઉદાહરણ 3: Build arguments' } },
    {
      type: 'p',
      text: {
        en: 'The same Dockerfile builds with a different .NET version or build mode.',
        gu: 'એ જ Dockerfile અલગ .NET version કે build mode થી build થાય છે.',
      },
    },
    {
      type: 'code',
      code: `# Dockerfile
ARG DOTNET_VERSION=10.0
FROM mcr.microsoft.com/dotnet/sdk:\${DOTNET_VERSION} AS build
ARG BUILD_CONFIGURATION=Release
WORKDIR /src
COPY . .
RUN dotnet publish -c $BUILD_CONFIGURATION -o /app

FROM mcr.microsoft.com/dotnet/aspnet:\${DOTNET_VERSION}
WORKDIR /app
COPY --from=build /app .
ENV ASPNETCORE_ENVIRONMENT=Production
ENTRYPOINT ["dotnet", "Shop.Api.dll"]

# terminal
docker build -t shop-api:1.0 .
docker build --build-arg BUILD_CONFIGURATION=Debug -t shop-api:debug .`,
    },
    {
      type: 'list',
      items: [
        { en: 'An `ARG` written before `FROM` can be used only in `FROM` lines, unless you declare it again.', gu: '`FROM` પહેલાં લખેલું `ARG` ફક્ત `FROM` lines માં વાપરી શકાય, જો તમે તેને ફરી declare ન કરો.' },
        { en: '`ARG` disappears when the build ends. `ENV` stays in the running container.', gu: 'Build પૂરું થાય એટલે `ARG` જતું રહે છે. `ENV` ચાલતા container માં રહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: Compose with .env', gu: 'ઉદાહરણ 4: Compose અને .env' } },
    {
      type: 'p',
      text: {
        en: 'Compose reads `.env`, fills the placeholders, and passes only what you list to the container.',
        gu: 'Compose `.env` વાંચે છે, ખાલી સ્થાન ભરે છે, અને તમે લખો તે જ container ને આપે છે.',
      },
    },
    {
      type: 'code',
      code: `# .env  (do not commit this file)
#   API_PORT=8080
#   DB_PASSWORD=<your-password>

# compose.yaml
services:
  api:
    image: shop-api:1.0
    ports:
      - "\${API_PORT:-8080}:8080"
    environment:
      ASPNETCORE_ENVIRONMENT: Production
      ConnectionStrings__Default: "Server=db;Database=Shop;User Id=sa;Password=\${DB_PASSWORD:?set DB_PASSWORD};TrustServerCertificate=True"`,
    },
    {
      type: 'list',
      items: [
        { en: '`${API_PORT:-8080}` means: use `API_PORT`, or 8080 if it is empty.', gu: '`${API_PORT:-8080}` એટલે: `API_PORT` વાપરો, ખાલી હોય તો 8080.' },
        { en: '`${DB_PASSWORD:?...}` stops with your message if the value is missing.', gu: '`${DB_PASSWORD:?...}` value ન હોય તો તમારો message બતાવીને અટકે છે.' },
        { en: 'Run `docker compose config` to see the final YAML. Remember it prints the real values.', gu: 'આખરી YAML જોવા `docker compose config` ચલાવો. યાદ રાખો કે તે સાચી values પણ બતાવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Secrets at run time and build time', gu: 'ઉદાહરણ 5: Run અને build વખતે secrets' } },
    {
      type: 'p',
      text: {
        en: 'A secret is given as a **file** inside the container, not as a variable. Compose mounts it under `/run/secrets/`.',
        gu: 'Secret container ની અંદર **file** તરીકે અપાય છે, variable તરીકે નહીં. Compose તેને `/run/secrets/` માં મૂકે છે.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml
services:
  api:
    image: shop-api:1.0
    secrets:
      - source: db_connection
        target: ConnectionStrings__Default

secrets:
  db_connection:
    file: ./secrets/db_connection.txt

# Program.cs
#   builder.Configuration.AddKeyPerFile("/run/secrets", optional: true);

# Dockerfile: a secret needed only while building
#   RUN --mount=type=secret,id=nuget_token,env=NUGET_TOKEN dotnet restore
# terminal (reads the token from your own environment variable)
#   docker build --secret id=nuget_token,env=NUGET_TOKEN -t shop-api:1.0 .`,
    },
    {
      type: 'list',
      items: [
        { en: 'The file name becomes the setting name, so `GetConnectionString("Default")` works.', gu: 'File નું નામ setting નું નામ બને છે, એટલે `GetConnectionString("Default")` કામ કરે છે.' },
        { en: 'Keep the `secrets/` folder out of Git and out of the image (`.gitignore` and `.dockerignore`).', gu: '`secrets/` folder ને Git અને image થી બહાર રાખો (`.gitignore` અને `.dockerignore`).' },
        { en: 'A build secret exists only during that one `RUN` step and is not saved in the image.', gu: 'Build secret ફક્ત તે એક `RUN` step પૂરતું હોય છે અને image માં save થતું નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Simple rule: **settings** go in variables, **secrets** go in files or a secret store, and neither is baked into the image.',
        gu: 'સાદો નિયમ: **settings** variables માં, **secrets** files કે secret store માં, અને બેમાંથી કશું image ની અંદર પાકું ન કરો.',
      },
    },
  ],
  questions: [],
};

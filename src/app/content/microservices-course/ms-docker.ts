import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-docker',
  title: { en: 'Docker for microservices', gu: 'Microservices માટે Docker' },
  summary: { en: 'Pack each service with everything it needs so that it runs the same everywhere.', gu: 'દરેક service ને તેની જરૂરી બધી વસ્તુઓ સાથે pack કરો, જેથી તે બધે એકસરખી ચાલે.' },
  difficulty: 'Medium',
  minutes: 21,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Docker** packs an application and its runtime into an **image**. A running copy of an image is a **container**. A **Dockerfile** is the recipe that builds the image.',
        gu: '**Docker** application અને તેના runtime ને એક **image** માં pack કરે છે. Image ની ચાલુ copy ને **container** કહે છે. **Dockerfile** એ image બનાવવાની recipe છે.',
      },
    },
    { type: 'h', text: { en: 'Why microservices need it', gu: 'Microservices ને તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Ten services may need different versions of runtimes and libraries. With containers each service carries its own, so they do not disturb each other, and the same image moves from your laptop to testing to production.',
        gu: 'દસ services ને runtime અને libraries ના અલગ અલગ version જોઈએ. Containers સાથે દરેક service પોતાની વસ્તુઓ સાથે રાખે છે, એટલે એકબીજાને નડતી નથી, અને એ જ image તમારા laptop થી testing અને production સુધી જાય છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A shipping container has a standard shape. The crane does not care whether it holds rice or bicycles. In the same way, a server runs any container without knowing what language is inside.',
        gu: 'Shipping container નો આકાર નક્કી હોય છે. અંદર ચોખા છે કે cycle, crane ને ફરક પડતો નથી. એ જ રીતે server અંદર કઈ language છે તે જાણ્યા વગર કોઈ પણ container ચલાવે છે.',
      },
    },
    { type: 'h', text: { en: 'The main words', gu: 'મુખ્ય શબ્દો' } },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Image', gu: 'Image' }, { en: 'A read-only package built in layers.', gu: 'Layers માં બનેલું read-only package.' }],
        [{ en: 'Container', gu: 'Container' }, { en: 'A running instance of an image.', gu: 'Image નો ચાલુ instance.' }],
        [{ en: 'Registry', gu: 'Registry' }, { en: 'A store from which images are pushed and pulled.', gu: 'Images ને push અને pull કરવાનો ભંડાર.' }],
        [{ en: 'Volume', gu: 'Volume' }, { en: 'Storage that survives when a container is removed.', gu: 'Container કાઢી નાખો તો પણ ટકી રહેતો storage.' }],
        [{ en: 'Compose', gu: 'Compose' }, { en: 'One file that runs several containers together.', gu: 'ઘણા containers એકસાથે ચલાવતી એક file.' }],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Putting passwords inside the Dockerfile or image. Give them at run time.', gu: 'Dockerfile કે image માં password મૂકવા. તે run કરતી વખતે આપો.' },
        { en: 'Calling another service as `localhost`. Inside a container, `localhost` is the container itself.', gu: 'બીજી service ને `localhost` થી call કરવી. Container ની અંદર `localhost` એટલે container પોતે.' },
        { en: 'Shipping the whole SDK in the final image, which makes it large and less safe.', gu: 'Final image માં આખો SDK મોકલવો, જેથી image મોટી અને ઓછી સુરક્ષિત બને.' },
        { en: 'Saving important files inside the container. Use a volume or external storage.', gu: 'મહત્વની files container ની અંદર સાચવવી. Volume કે બહારનો storage વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The smallest Dockerfile', gu: 'ઉદાહરણ 1: સૌથી નાનો Dockerfile' } },
    {
      type: 'p',
      text: {
        en: 'This assumes you already ran `dotnet publish -c Release -o publish` on your machine.',
        gu: 'અહીં ધાર્યું છે કે તમે તમારા machine પર `dotnet publish -c Release -o publish` ચલાવી દીધું છે.',
      },
    },
    {
      type: 'code',
      code: `FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY publish/ .
EXPOSE 8080
ENTRYPOINT ["dotnet", "Orders.Api.dll"]`,
    },
    { type: 'h', text: { en: 'Example 2: A multi-stage build', gu: 'ઉદાહરણ 2: Multi-stage build' } },
    {
      type: 'p',
      text: {
        en: 'The first stage has the SDK and builds the code. The second has only the runtime and receives the result. Copying the project file first lets Docker reuse the restored packages.',
        gu: 'પહેલા stage માં SDK છે અને તે code build કરે છે. બીજામાં ફક્ત runtime છે અને તેને પરિણામ મળે છે. Project file પહેલાં copy કરવાથી Docker restore કરેલા packages ફરી વાપરી શકે છે.',
      },
    },
    {
      type: 'code',
      code: `FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY Orders.Api.csproj ./
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /out --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /out .
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "Orders.Api.dll"]`,
    },
    {
      type: 'p',
      text: {
        en: '`USER $APP_UID` runs the service as a non-root user that the .NET images already provide.',
        gu: '`USER $APP_UID` service ને root સિવાયના user તરીકે ચલાવે છે, જે .NET images માં પહેલેથી હોય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Build and run', gu: 'ઉદાહરણ 3: Build અને run' } },
    {
      type: 'p',
      text: {
        en: 'The daily commands. `-p 5001:8080` means port 5001 of your computer leads to port 8080 of the container.',
        gu: 'રોજ વપરાતા commands. `-p 5001:8080` એટલે તમારા computer નો port 5001, container ના port 8080 પર લઈ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `docker build -t orders-api:1.0 .
docker run -d --name orders -p 5001:8080 orders-api:1.0
docker ps
docker logs -f orders
docker stop orders
docker rm orders`,
    },
    { type: 'h', text: { en: 'Example 4: Configuration from environment variables', gu: 'ઉદાહરણ 4: Environment variables થી configuration' } },
    {
      type: 'p',
      text: {
        en: 'One image, many environments. .NET reads environment variables into configuration, and `__` means a nested key. Start this image with `-e Stock__BaseUrl=http://stock:8080`.',
        gu: 'એક image, ઘણા environments. .NET environment variables ને configuration માં વાંચે છે, અને `__` એટલે અંદરની key. આ image ને `-e Stock__BaseUrl=http://stock:8080` સાથે શરૂ કરો.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);

var stockUrl = builder.Configuration["Stock:BaseUrl"]
    ?? throw new InvalidOperationException("Stock:BaseUrl is missing");

builder.Services.AddHttpClient("stock", client => client.BaseAddress = new Uri(stockUrl));

var app = builder.Build();

app.MapGet("/", () => "Orders service is running");
app.MapGet("/config", () => new { stockUrl });

app.Run();`,
    },
    { type: 'h', text: { en: 'Example 5: Two services and a database with Compose', gu: 'ઉદાહરણ 5: Compose થી બે services અને database' } },
    {
      type: 'p',
      text: {
        en: 'Services reach each other by their **service name** (`stock`, `db`). The password comes from a `.env` file that you do not commit to source control.',
        gu: 'Services એકબીજા સુધી **service name** (`stock`, `db`) થી પહોંચે છે. Password `.env` file માંથી આવે છે, જે તમે source control માં commit કરતા નથી.',
      },
    },
    {
      type: 'code',
      code: `services:
  orders:
    build: ./orders
    ports:
      - "5001:8080"
    environment:
      Stock__BaseUrl: http://stock:8080
      ConnectionStrings__Orders: "Host=db;Database=orders;Username=app;Password=\${DB_PASSWORD}"
    depends_on:
      db:
        condition: service_healthy

  stock:
    build: ./stock

  db:
    image: postgres:17
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: \${DB_PASSWORD}
      POSTGRES_DB: orders
    volumes:
      - orders-data:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d orders"]
      interval: 5s
      retries: 10

volumes:
  orders-data:`,
    },
    {
      type: 'p',
      text: {
        en: 'Run everything with `docker compose up --build` and stop it with `docker compose down`. The data stays in the volume.',
        gu: '`docker compose up --build` થી બધું ચલાવો અને `docker compose down` થી બંધ કરો. Data volume માં રહે છે.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Add a `.dockerignore` file with `bin/`, `obj/` and `.env` so they are not copied into the image.',
        gu: '`.dockerignore` file માં `bin/`, `obj/` અને `.env` લખો, જેથી તે image માં copy ન થાય.',
      },
    },
  ],
  questions: [],
};

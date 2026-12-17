import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'docker-dotnet-angular',
  title: { en: 'Dockerise a .NET and Angular App', gu: '.NET અને Angular App ને Docker માં મૂકો' },
  summary: { en: 'Run an ASP.NET Core API, an Angular site, SQL Server and Redis together.', gu: 'ASP.NET Core API, Angular site, SQL Server અને Redis એકસાથે ચલાવો.' },
  difficulty: 'Hard',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What we build', gu: 'આપણે શું બનાવીશું' } },
    {
      type: 'p',
      text: {
        en: 'A complete application in four containers. The browser talks only to **Nginx**. Nginx serves the Angular files and passes `/api` requests to the **API**. The API uses **SQL Server** for data and **Redis** for caching.',
        gu: 'ચાર containers માં આખી application. Browser ફક્ત **Nginx** સાથે વાત કરે છે. Nginx Angular ની files આપે છે અને `/api` requests **API** ને મોકલે છે. API data માટે **SQL Server** અને caching માટે **Redis** વાપરે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Service', gu: 'Service' },
        { en: 'Image', gu: 'Image' },
        { en: 'Port inside', gu: 'અંદરનો port' },
      ],
      rows: [
        [{ en: 'web', gu: 'web' }, { en: 'Nginx + Angular build', gu: 'Nginx + Angular build' }, { en: '80', gu: '80' }],
        [{ en: 'api', gu: 'api' }, { en: '`mcr.microsoft.com/dotnet/aspnet:10.0`', gu: '`mcr.microsoft.com/dotnet/aspnet:10.0`' }, { en: '8080', gu: '8080' }],
        [{ en: 'db', gu: 'db' }, { en: '`mcr.microsoft.com/mssql/server:2025-latest`', gu: '`mcr.microsoft.com/mssql/server:2025-latest`' }, { en: '1433', gu: '1433' }],
        [{ en: 'cache', gu: 'cache' }, { en: '`redis:8-alpine`', gu: '`redis:8-alpine`' }, { en: '6379', gu: '6379' }],
      ],
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A new team member would need the .NET SDK, Node, SQL Server and Redis, each with the right version. With containers they need Docker and one command.',
        gu: 'Team ના નવા સભ્યને .NET SDK, Node, SQL Server અને Redis, દરેક સાચા version સાથે જોઈએ. Containers સાથે ફક્ત Docker અને એક command.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a restaurant. The **waiter** (Nginx) talks to the guest, the **cook** (API) prepares the order, the **store room** (SQL Server) keeps everything, and the **counter shelf** (Redis) holds what is asked for often.',
        gu: 'એક restaurant વિચારો. **Waiter** (Nginx) મહેમાન સાથે વાત કરે, **રસોઈયો** (API) order બનાવે, **કોઠાર** (SQL Server) બધું સાચવે, અને **counter ની છાજલી** (Redis) વારંવાર મંગાતી વસ્તુ રાખે.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'તે કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: '**Multi-stage build**: one big image (SDK or Node) compiles the code, and a small image runs only the result.', gu: '**Multi-stage build**: એક મોટી image (SDK કે Node) code compile કરે, અને નાની image ફક્ત પરિણામ ચલાવે.' },
        { en: 'Copy the project or package files first, then restore. Docker reuses that layer while dependencies stay the same.', gu: 'પહેલાં project કે package files copy કરો, પછી restore. Dependencies ન બદલાય ત્યાં સુધી Docker તે layer ફરી વાપરે છે.' },
        { en: 'Angular becomes plain HTML, CSS and JavaScript, so Node is **not** needed at run time.', gu: 'Angular સાદા HTML, CSS અને JavaScript બની જાય છે, એટલે ચાલતી વખતે Node **જોઈતું નથી**.' },
        { en: 'Because the browser calls `/api` on the same address, there is no CORS problem.', gu: 'Browser એ જ address પર `/api` call કરે છે, એટલે CORS ની તકલીફ નથી.' },
        { en: 'Services find each other by name: `db`, `cache`, `api`.', gu: 'Services એકબીજાને નામથી શોધે છે: `db`, `cache`, `api`.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'No `.dockerignore`, so `bin`, `obj` and `node_modules` from your computer are copied into the image.', gu: '`.dockerignore` ન હોવું, એટલે તમારા computer ના `bin`, `obj` અને `node_modules` image માં જાય.' },
        { en: 'Mapping the API to port 80. .NET images listen on **8080**.', gu: 'API ને port 80 સાથે જોડવી. .NET images **8080** પર સાંભળે છે.' },
        { en: 'A weak SQL Server password. It needs 8 or more characters from at least three kinds, otherwise the container stops.', gu: 'SQL Server નો નબળો password. ઓછામાં ઓછા ત્રણ પ્રકારના 8 કે વધુ અક્ષર જોઈએ, નહીં તો container બંધ થાય છે.' },
        { en: 'Copying `dist/app` instead of `dist/<project>/browser` for Angular. You then see the Nginx welcome page or an error.', gu: 'Angular માટે `dist/<project>/browser` ની જગ્યાએ `dist/app` copy કરવું. પછી Nginx નું welcome page કે error દેખાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Dockerfile for the API', gu: 'ઉદાહરણ 1: API ની Dockerfile' } },
    {
      type: 'p',
      text: {
        en: 'Build with the SDK image and run with the smaller ASP.NET image. Project name here is `Shop.Api`.',
        gu: 'SDK image થી build કરો અને નાની ASP.NET image થી ચલાવો. અહીં project નું નામ `Shop.Api` છે.',
      },
    },
    {
      type: 'code',
      code: `# api/Dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY Shop.Api.csproj .
RUN dotnet restore
COPY . .
RUN dotnet publish -c Release -o /app --no-restore

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app .
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "Shop.Api.dll"]

# api/.dockerignore
#   bin/
#   obj/
#   **/appsettings.Development.json`,
    },
    {
      type: 'p',
      text: {
        en: '`USER $APP_UID` runs the app as a normal user that is already present in .NET images.',
        gu: '`USER $APP_UID` app ને .NET images માં પહેલેથી રહેલા સામાન્ય user તરીકે ચલાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Angular with Nginx', gu: 'ઉદાહરણ 2: Nginx સાથે Angular' } },
    {
      type: 'p',
      text: {
        en: 'Node builds the site, Nginx serves it. The project name here is `shop-web`.',
        gu: 'Node site build કરે છે, Nginx તે આપે છે. અહીં project નું નામ `shop-web` છે.',
      },
    },
    {
      type: 'code',
      code: `# web/Dockerfile
FROM node:24-alpine AS build
WORKDIR /src
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM nginx:alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /src/dist/shop-web/browser /usr/share/nginx/html

# web/nginx.conf
#   server {
#     listen 80;
#     root /usr/share/nginx/html;
#
#     location /api/ {
#       proxy_pass http://api:8080;
#       proxy_set_header Host $host;
#       proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
#       proxy_set_header X-Forwarded-Proto $scheme;
#     }
#
#     location / {
#       try_files $uri $uri/ /index.html;
#     }
#   }

# web/.dockerignore
#   node_modules/
#   dist/
#   .angular/`,
    },
    {
      type: 'p',
      text: {
        en: '`try_files ... /index.html` makes a page refresh on `/products/5` work, because Angular handles that route.',
        gu: '`try_files ... /index.html` થી `/products/5` પર page refresh કામ કરે છે, કારણ કે તે route Angular સંભાળે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Start only the database and cache', gu: 'ઉદાહરણ 3: ફક્ત database અને cache ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'A very common way of working: run SQL Server and Redis in Docker, and run the API and Angular on your computer.',
        gu: 'કામ કરવાની ખૂબ પ્રચલિત રીત: SQL Server અને Redis Docker માં, અને API તથા Angular તમારા computer પર.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml  (.env holds DB_PASSWORD=<your-password>)
services:
  db:
    image: mcr.microsoft.com/mssql/server:2025-latest
    environment:
      ACCEPT_EULA: "Y"
      MSSQL_SA_PASSWORD: \${DB_PASSWORD}
    ports:
      - "127.0.0.1:1433:1433"
    volumes:
      - sql-data:/var/opt/mssql

  cache:
    image: redis:8-alpine
    ports:
      - "127.0.0.1:6379:6379"

volumes:
  sql-data:

# terminal
#   docker compose up -d
#   docker compose logs -f db`,
    },
    {
      type: 'p',
      text: {
        en: 'From your computer the addresses are `localhost,1433` and `localhost:6379`. SQL Server writes a port with a **comma**.',
        gu: 'તમારા computer પરથી address `localhost,1433` અને `localhost:6379` છે. SQL Server માં port **comma** થી લખાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: The API reads its settings', gu: 'ઉદાહરણ 4: API પોતાનાં settings વાંચે છે' } },
    {
      type: 'p',
      text: {
        en: 'The code has no server names in it. Compose supplies them. The health endpoint checks both the database and Redis.',
        gu: 'Code માં કોઈ server નું નામ નથી. Compose તે આપે છે. Health endpoint database અને Redis બંને ચકાસે છે.',
      },
    },
    {
      type: 'code',
      code: `// dotnet add package Microsoft.Data.SqlClient
// dotnet add package StackExchange.Redis
using Microsoft.Data.SqlClient;
using StackExchange.Redis;

var builder = WebApplication.CreateBuilder(args);

var sqlText = builder.Configuration.GetConnectionString("Default")!;
var redisText = builder.Configuration.GetConnectionString("Redis")!;

builder.Services.AddSingleton<IConnectionMultiplexer>(
    _ => ConnectionMultiplexer.Connect(redisText));

var app = builder.Build();

app.MapGet("/api/health", async (IConnectionMultiplexer redis) =>
{
    await using var connection = new SqlConnection(sqlText);
    await connection.OpenAsync();

    var ping = await redis.GetDatabase().PingAsync();

    return Results.Ok(new { database = "ok", redisMs = ping.TotalMilliseconds });
});

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'One `IConnectionMultiplexer` is shared by the whole app. Do not create a new one for each request.',
        gu: 'આખી app એક જ `IConnectionMultiplexer` વાપરે છે. દરેક request માટે નવું ન બનાવો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: All four together', gu: 'ઉદાહરણ 5: ચારેય એકસાથે' } },
    {
      type: 'p',
      text: {
        en: 'The full file, with healthchecks so the API starts only when its helpers are ready.',
        gu: 'આખી file, healthcheck સાથે, જેથી મદદગાર services તૈયાર થાય ત્યારે જ API ચાલે.',
      },
    },
    {
      type: 'code',
      code: `# compose.yaml  (.env holds DB_PASSWORD=<your-password>)
name: shop

services:
  web:
    build: ./web
    ports:
      - "8080:80"
    depends_on:
      - api

  api:
    build: ./api
    environment:
      ConnectionStrings__Default: "Server=db;Database=master;User Id=sa;Password=\${DB_PASSWORD};TrustServerCertificate=True"
      ConnectionStrings__Redis: "cache:6379"
    depends_on:
      db:
        condition: service_healthy
      cache:
        condition: service_healthy
    restart: unless-stopped

  db:
    image: mcr.microsoft.com/mssql/server:2025-latest
    environment:
      ACCEPT_EULA: "Y"
      MSSQL_SA_PASSWORD: \${DB_PASSWORD}
    volumes:
      - sql-data:/var/opt/mssql
    healthcheck:
      test: ["CMD-SHELL", "/opt/mssql-tools18/bin/sqlcmd -S localhost -U sa -P \\"$$MSSQL_SA_PASSWORD\\" -C -b -Q 'SELECT 1'"]
      interval: 10s
      retries: 10
      start_period: 20s

  cache:
    image: redis:8-alpine
    volumes:
      - redis-data:/data
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]
      interval: 5s
      retries: 5

volumes:
  sql-data:
  redis-data:

# terminal
#   docker compose up -d --build
#   curl http://localhost:8080/api/health`,
    },
    {
      type: 'list',
      items: [
        { en: 'Only `web` is open to the outside. The database and cache are not published.', gu: 'ફક્ત `web` બહાર ખુલ્લું છે. Database અને cache publish નથી કર્યાં.' },
        { en: 'This is a learning setup. For real use, give the app its own database and a user with limited rights instead of `sa`.', gu: 'આ શીખવા માટેનું setup છે. સાચા ઉપયોગમાં app ને પોતાનું database અને `sa` ને બદલે મર્યાદિત હક વાળો user આપો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'If something fails, check in this order: `docker compose ps`, then the logs of `db`, then the logs of `api`.',
        gu: 'કંઈ નિષ્ફળ જાય તો આ ક્રમમાં તપાસો: `docker compose ps`, પછી `db` ના logs, પછી `api` ના logs.',
      },
    },
  ],
  questions: [],
};

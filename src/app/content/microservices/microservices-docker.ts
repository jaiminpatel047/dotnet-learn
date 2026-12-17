import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'microservices-docker',
  title: { en: 'Microservices and Docker', gu: 'Microservices અને Docker' },
  summary: {
    en: 'Split a big app into small services and pack each one in a box.',
    gu: 'મોટી app ને નાની service માં વહેંચો અને દરેકને ડબ્બામાં pack કરો.',
  },
  difficulty: 'Hard',
  minutes: 24,
  blocks: [
    {
      type: 'p',
      text: {
        en: 'A **monolith** is one big shop where one person sells everything. **Microservices** are like a food court: each stall does one thing, and if the juice stall closes, the pizza stall still works.',
        gu: '**Monolith** એટલે એક મોટી દુકાન, જ્યાં એક જ જણ બધું વેચે. **Microservices** food court જેવા છે: દરેક stall એક કામ કરે, અને juice નો stall બંધ થાય તો પણ pizza નો stall ચાલે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Point', gu: 'મુદ્દો' },
        { en: 'Monolith', gu: 'Monolith' },
        { en: 'Microservices', gu: 'Microservices' },
      ],
      rows: [
        [
          { en: 'Deploy', gu: 'Deploy' },
          { en: 'All together', gu: 'બધું સાથે' },
          { en: 'Each service alone', gu: 'દરેક service અલગ' },
        ],
        [
          { en: 'Database', gu: 'Database' },
          { en: 'Usually one', gu: 'સામાન્ય રીતે એક' },
          { en: 'Each service owns its data', gu: 'દરેક service નો પોતાનો data' },
        ],
        [
          { en: 'Complexity', gu: 'જટિલતા' },
          { en: 'Simple to start', gu: 'શરૂ કરવું સહેલું' },
          { en: 'Harder: network and monitoring', gu: 'અઘરું: network અને monitoring' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Why split at all?', gu: 'વહેંચવું શા માટે?' } },
    {
      type: 'p',
      text: {
        en: 'When many teams work on one big app, they block each other. With separate services, each team releases on its own day, and a busy part such as payments can run as 10 copies while the rest runs as one.',
        gu: 'ઘણી team એક જ મોટી app પર કામ કરે તો એકબીજાને અટકાવે. અલગ service હોય તો દરેક team પોતાના દિવસે release કરે, અને payment જેવો વ્યસ્ત ભાગ 10 નકલમાં અને બાકીનું એક નકલમાં ચાલી શકે.',
      },
    },
    { type: 'h', text: { en: 'How services talk', gu: 'Service વચ્ચે વાતચીત' } },
    {
      type: 'p',
      text: {
        en: 'Services talk using **HTTP** or **gRPC** when they need an answer now, and using a **message queue** such as RabbitMQ or Kafka when the work can happen later. A network can be slow or broken, so every call needs a timeout.',
        gu: 'જવાબ તરત જોઈએ ત્યારે service **HTTP** કે **gRPC** થી વાત કરે, અને કામ પછી થઈ શકે ત્યારે RabbitMQ કે Kafka જેવી **message queue** વાપરે. Network ધીમું કે બંધ હોઈ શકે, એટલે દરેક call ને timeout જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'What is Docker?', gu: 'Docker શું છે?' } },
    {
      type: 'p',
      text: {
        en: 'A tiffin box carries your food the same way to school or office. **Docker** packs your app with everything it needs into an **image**. A running image is a **container**. It behaves the same on your laptop and on the server.',
        gu: 'Tiffin box ખાવાનું શાળાએ કે office એ એકસરખી રીતે લઈ જાય. **Docker** તમારી app ને જરૂરી બધી વસ્તુ સાથે **image** માં pack કરે છે. ચાલતી image એટલે **container**. તે તમારા laptop અને server પર એકસરખું વર્તે છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [
          { en: 'Dockerfile', gu: 'Dockerfile' },
          { en: 'The recipe to build an image.', gu: 'Image બનાવવાની રીત.' },
        ],
        [
          { en: 'Image', gu: 'Image' },
          { en: 'The packed, read only box.', gu: 'Pack થયેલો, ફક્ત વાંચી શકાય તેવો ડબ્બો.' },
        ],
        [
          { en: 'Container', gu: 'Container' },
          { en: 'A running copy of the image.', gu: 'Image ની ચાલતી નકલ.' },
        ],
        [
          { en: 'Registry', gu: 'Registry' },
          { en: 'A shop of images that servers download from.', gu: 'Image નો ભંડાર, જ્યાંથી server download કરે.' },
        ],
        [
          { en: 'Compose file', gu: 'Compose file' },
          { en: 'A list of containers to start together.', gu: 'સાથે શરૂ કરવાના container ની યાદી.' },
        ],
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Two services sharing one database table. Then they cannot change separately.', gu: 'બે service એક જ database table વાપરે. પછી અલગથી બદલી ન શકાય.' },
        { en: 'Long chains of calls, A to B to C to D. One slow service makes all slow.', gu: 'A થી B થી C થી D જેવી લાંબી call ની સાંકળ. એક ધીમી service બધાને ધીમા કરે.' },
        { en: 'Writing passwords into a Dockerfile or compose file. Pass secrets from outside.', gu: 'Dockerfile કે compose file માં password લખવો. Secret બહારથી આપો.' },
        { en: 'Using `localhost` to call another container. Inside a container it means the container itself.', gu: 'બીજા container ને `localhost` થી call કરવું. Container ની અંદર તેનો અર્થ તે container પોતે છે.' },
        { en: 'Starting a small project with ten services.', gu: 'નાનો project દસ service થી શરૂ કરવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: One small service', gu: 'ઉદાહરણ 1: એક નાની service' } },
    {
      type: 'p',
      text: {
        en: 'A microservice is just a small web app with one job. This one gives product prices, and has a `/health` address so that tools can ask "are you alive?".',
        gu: 'Microservice એટલે એક જ કામ કરતી નાની web app. આ service product ના ભાવ આપે છે, અને `/health` સરનામું રાખે છે, જેથી સાધનો પૂછી શકે "તમે ચાલુ છો?".',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddHealthChecks();
var app = builder.Build();

var prices = new Dictionary<string, int> { ["pen"] = 10, ["book"] = 80 };

app.MapGet("/prices/{name}", (string name) =>
{
    return prices.TryGetValue(name, out int price)
        ? Results.Ok(new { name, price })
        : Results.NotFound();
});

app.MapHealthChecks("/health");

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: 'Opening `/prices/pen` returns `{"name":"pen","price":10}`, and an unknown name returns 404.',
        gu: '`/prices/pen` ખોલતા `{"name":"pen","price":10}` મળે છે, અને અજાણ્યું નામ આપો તો 404.',
      },
    },
    { type: 'h', text: { en: 'Example 2: A Dockerfile', gu: 'ઉદાહરણ 2: Dockerfile' } },
    {
      type: 'p',
      text: {
        en: 'Save this as a file named `Dockerfile` next to the project. The first stage builds with the big SDK image. The final image holds only the runtime and your app, so it is small.',
        gu: 'આને project પાસે `Dockerfile` નામની file માં સાચવો. પહેલો stage મોટી SDK image થી build કરે છે. છેલ્લી image માં ફક્ત runtime અને તમારી app હોય, એટલે તે નાની રહે.',
      },
    },
    {
      type: 'code',
      code: `FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish ShopApi.csproj -c Release -o /app

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /app .
USER $APP_UID
EXPOSE 8080
ENTRYPOINT ["dotnet", "ShopApi.dll"]`,
    },
    {
      type: 'p',
      text: {
        en: '`USER $APP_UID` runs the app as a normal user instead of the powerful root user.',
        gu: '`USER $APP_UID` app ને શક્તિશાળી root user ને બદલે સામાન્ય user તરીકે ચલાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Build and run the container', gu: 'ઉદાહરણ 3: Container build કરો અને ચલાવો' } },
    {
      type: 'p',
      text: {
        en: 'Four commands: make the image, start a container, see what is running and read its messages.',
        gu: 'ચાર command: image બનાવો, container શરૂ કરો, શું ચાલે છે તે જુઓ અને તેના સંદેશા વાંચો.',
      },
    },
    {
      type: 'code',
      code: `docker build -t shop-api .
docker run -d -p 8080:8080 --name shop shop-api
docker ps
docker logs shop`,
    },
    {
      type: 'list',
      items: [
        { en: '`-t shop-api` gives the image a name.', gu: '`-t shop-api` image ને નામ આપે છે.' },
        { en: '`-d` runs it in the background.', gu: '`-d` તેને પાછળ ચલાવે છે.' },
        { en: '`-p 8080:8080` connects port 8080 of your computer to port 8080 inside the container.', gu: '`-p 8080:8080` તમારા computer ના port 8080 ને container ની અંદરના port 8080 સાથે જોડે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 4: One service calls another safely', gu: 'ઉદાહરણ 4: એક service બીજીને સુરક્ષિત રીતે call કરે' } },
    {
      type: 'p',
      text: {
        en: 'The order service asks the price service. `AddStandardResilienceHandler` adds timeouts, retries and a **circuit breaker**, which stops calling a service that keeps failing.',
        gu: 'Order service ભાવ માટે price service ને પૂછે છે. `AddStandardResilienceHandler` timeout, retry અને **circuit breaker** ઉમેરે છે, જે વારંવાર fail થતી service ને call કરવાનું અટકાવે છે.',
      },
    },
    {
      type: 'code',
      code: `#:sdk Microsoft.NET.Sdk.Web
#:property PublishAot=false
#:package Microsoft.Extensions.Http.Resilience@10.0.0

var builder = WebApplication.CreateBuilder(args);

var priceUrl = builder.Configuration["PriceService:Url"] ?? "http://localhost:5001";

builder.Services
    .AddHttpClient("prices", client => client.BaseAddress = new Uri(priceUrl))
    .AddStandardResilienceHandler();

var app = builder.Build();

app.MapGet("/orders/{name}/{quantity:int}", async (string name, int quantity, IHttpClientFactory factory) =>
{
    var client = factory.CreateClient("prices");

    try
    {
        var item = await client.GetFromJsonAsync<Price>($"/prices/{Uri.EscapeDataString(name)}");
        return Results.Ok(new { name, total = item!.price * quantity });
    }
    catch (Exception)
    {
        return Results.Problem("Price service is not available", statusCode: 503);
    }
});

app.Run();

record Price(string name, int price);`,
    },
    {
      type: 'p',
      text: {
        en: 'The address comes from configuration, so it can be different on your laptop and on the server. If the price service is down, the user gets a clear 503 instead of waiting forever.',
        gu: 'સરનામું configuration માંથી આવે છે, એટલે laptop અને server પર અલગ રાખી શકાય. Price service બંધ હોય તો user ને અનંત રાહ ને બદલે સ્પષ્ટ 503 મળે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Start everything with Compose', gu: 'ઉદાહરણ 5: Compose થી બધું શરૂ કરો' } },
    {
      type: 'p',
      text: {
        en: 'With many containers, **Docker Compose** starts them all with one command: `docker compose up`. Save this as `compose.yaml`. Containers find each other by service name, such as `prices` and `cache`.',
        gu: 'ઘણા container હોય ત્યારે **Docker Compose** એક જ command થી બધા શરૂ કરે છે: `docker compose up`. આને `compose.yaml` તરીકે સાચવો. Container એકબીજાને `prices` અને `cache` જેવા service ના નામથી શોધે છે.',
      },
    },
    {
      type: 'code',
      code: `services:
  orders:
    build: ./OrderApi
    ports:
      - "8080:8080"
    environment:
      PriceService__Url: http://prices:8080
      ConnectionStrings__Redis: cache:6379
    depends_on:
      - prices
      - cache
  prices:
    build: ./PriceApi
  cache:
    image: redis:8`,
    },
    {
      type: 'list',
      items: [
        { en: 'Only `orders` has `ports`, so only it is reachable from outside.', gu: 'ફક્ત `orders` ને `ports` છે, એટલે બહારથી ફક્ત તે જ પહોંચાય.' },
        { en: '`PriceService__Url` becomes the setting `PriceService:Url` used in Example 4.', gu: '`PriceService__Url` ઉદાહરણ 4 માં વપરાયેલ `PriceService:Url` setting બને છે.' },
        { en: '`depends_on` sets the start order. It does not wait until the service is ready.', gu: '`depends_on` શરૂ થવાનો ક્રમ નક્કી કરે છે. Service તૈયાર થાય ત્યાં સુધી રાહ નથી જોતું.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Start with a well organised monolith. Move to microservices only when teams or traffic really need it.',
        gu: 'શરૂઆત સારી રીતે ગોઠવેલા monolith થી કરો. Team કે traffic ને સાચે જરૂર પડે ત્યારે જ microservices પર જાઓ.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'What is the difference between a Docker image and a container?', gu: 'Docker image અને container માં શું ફરક છે?' },
      a: {
        en: 'An image is a read only package, like a class. A container is a running instance of it, like an object.',
        gu: 'Image એ ફક્ત વાંચી શકાય તેવું package છે, class જેવું. Container તેનો ચાલતો instance છે, object જેવો.',
      },
    },
    {
      q: { en: 'What is an API gateway?', gu: 'API gateway શું છે?' },
      a: {
        en: 'A single front door for clients. It routes each request to the right service and can handle login checks and rate limits.',
        gu: 'Client માટેનો એક મુખ્ય દરવાજો. તે દરેક request સાચી service પર મોકલે છે અને login ચકાસણી તથા rate limit પણ સંભાળી શકે.',
      },
    },
    {
      q: { en: 'How do you handle one service being down?', gu: 'એક service બંધ હોય તો કેવી રીતે સંભાળો?' },
      a: {
        en: 'Use timeouts, retries and a circuit breaker, for example with `Microsoft.Extensions.Http.Resilience`, and use queues so work waits instead of failing.',
        gu: 'Timeout, retry અને circuit breaker વાપરો, જેમ કે `Microsoft.Extensions.Http.Resilience` થી, અને queue વાપરો જેથી કામ fail થવાને બદલે રાહ જુએ.',
      },
    },
  ],
};

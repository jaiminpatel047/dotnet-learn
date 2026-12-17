import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-intro',
  title: { en: 'What is an API', gu: 'API શું છે' },
  summary: { en: 'An API is an agreed way for one program to ask another program to do something.', gu: 'API એટલે એક program બીજા program પાસે કામ કરાવી શકે તે માટેની નક્કી કરેલી રીત.' },
  difficulty: 'Easy',
  minutes: 14,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**API** means Application Programming Interface. It is a list of things a program lets others ask for, along with the rules for asking. A **web API** is an API you call over the network, usually using HTTP.',
        gu: '**API** એટલે Application Programming Interface. કોઈ program બીજાને કઈ કઈ વસ્તુ માંગવા દે છે અને કેવી રીતે માંગવી તેના નિયમોની યાદી. **Web API** એટલે network પર, સામાન્ય રીતે HTTP થી, call કરાતું API.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A mobile app, a website and another company may all need the same data. Instead of giving each of them your database, you give them one controlled door: the API. You can change the inside code freely as long as the door stays the same.',
        gu: 'Mobile app, website અને બીજી company, ત્રણેયને એક જ data જોઈએ. દરેકને database આપવાને બદલે તમે એક નિયંત્રિત દરવાજો આપો છો: API. દરવાજો એવો ને એવો રહે ત્યાં સુધી અંદરનો code તમે છૂટથી બદલી શકો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a restaurant you do not walk into the kitchen. You read the menu, tell the waiter, and the food comes to your table. The menu is the API, the waiter carries the **request** and the **response**, and the kitchen is the server.',
        gu: 'Restaurant માં તમે રસોડામાં જતા નથી. Menu વાંચો, waiter ને કહો, અને જમવાનું table પર આવે. Menu એ API છે, waiter **request** અને **response** લઈ જાય છે, અને રસોડું એ server છે.',
      },
    },
    { type: 'h', text: { en: 'How a web API works', gu: 'Web API કેવી રીતે કામ કરે છે' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Client', gu: 'Client' }, { en: 'The program that asks: browser, app or another server.', gu: 'માંગનાર program: browser, app કે બીજું server.' }],
        [{ en: 'Server', gu: 'Server' }, { en: 'The program that answers.', gu: 'જવાબ આપનાર program.' }],
        [{ en: 'Request', gu: 'Request' }, { en: 'What the client sends.', gu: 'Client જે મોકલે છે.' }],
        [{ en: 'Response', gu: 'Response' }, { en: 'What the server sends back.', gu: 'Server જે પાછું મોકલે છે.' }],
        [{ en: 'Contract', gu: 'Contract' }, { en: 'The agreed URLs and data shapes, often written down with OpenAPI.', gu: 'નક્કી કરેલા URL અને data નો આકાર, ઘણી વાર OpenAPI માં લખેલો.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'One backend serves a website and a mobile app.', gu: 'એક backend website અને mobile app બંનેને સેવા આપે.' },
        { en: 'Two systems must exchange data, such as your shop and a payment company.', gu: 'બે system વચ્ચે data ની આપ-લે, જેમ કે તમારી દુકાન અને payment company.' },
        { en: 'You want others to build on top of your service.', gu: 'બીજા લોકો તમારી service પર નવું બનાવી શકે એવું કરવું હોય.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking API means only web API. A library you call in code also has an API.', gu: 'API એટલે ફક્ત web API એમ માનવું. Code માં વપરાતી library નું પણ API હોય છે.' },
        { en: 'Changing field names without warning. Every client that uses them will break.', gu: 'જાણ કર્યા વગર field ના નામ બદલવા. તે વાપરતા બધા client તૂટી જાય છે.' },
        { en: 'Trusting whatever the client sends. The server must check every input.', gu: 'Client જે મોકલે તે પર ભરોસો કરવો. Server એ દરેક input ચકાસવું જ પડે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: An API inside one program', gu: 'ઉદાહરણ 1: એક program ની અંદરનું API' } },
    {
      type: 'p',
      text: {
        en: 'The interface is the promise. The caller does not know how the price is found.',
        gu: 'Interface એ વચન છે. Call કરનારને ખબર નથી કે ભાવ કેવી રીતે શોધાય છે.',
      },
    },
    {
      type: 'code',
      code: `IPriceService prices = new PriceService();
Console.WriteLine(prices.GetPrice("tea"));
Console.WriteLine(prices.GetPrice("coffee"));

interface IPriceService
{
    int GetPrice(string item);
}

class PriceService : IPriceService
{
    public int GetPrice(string item)
    {
        return item == "tea" ? 10 : 25;
    }
}`,
      output: `10
25`,
    },
    { type: 'h', text: { en: 'Example 2: The same idea over a network', gu: 'ઉદાહરણ 2: એ જ વિચાર network પર' } },
    {
      type: 'p',
      text: {
        en: 'The client and server are different programs, maybe on different computers.',
        gu: 'Client અને server અલગ program છે, કદાચ અલગ computer પર.',
      },
    },
    {
      type: 'code',
      code: `+------------+    request: "price of tea?"     +------------+      +----------+
|   Client   | ------------------------------> |   Server   | ---> | Database |
| (mobile)   | <------------------------------ |   (API)    | <--- |          |
+------------+    response: { "price": 10 }    +------------+      +----------+`,
    },
    { type: 'h', text: { en: 'Example 3: A raw HTTP call', gu: 'ઉદાહરણ 3: સાદો HTTP call' } },
    {
      type: 'p',
      text: {
        en: 'This is a sample of what actually travels. The first part is the request, the second is the response.',
        gu: 'ખરેખર શું આવ-જા કરે છે તેનો આ નમૂનો છે. પહેલો ભાગ request અને બીજો response.',
      },
    },
    {
      type: 'code',
      code: `GET /api/prices/tea HTTP/1.1
Host: api.example.com
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

{ "item": "tea", "price": 10 }`,
    },
    { type: 'h', text: { en: 'Example 4: Your first API in ASP.NET Core', gu: 'ઉદાહરણ 4: ASP.NET Core માં તમારું પહેલું API' } },
    {
      type: 'p',
      text: {
        en: 'Create the project with `dotnet new web -n PriceApi`, put this in `Program.cs` and run `dotnet run`. Then open `/api/prices/tea` on the address the console shows.',
        gu: '`dotnet new web -n PriceApi` થી project બનાવો, આ code `Program.cs` માં મૂકો અને `dotnet run` ચલાવો. પછી console બતાવે તે address પર `/api/prices/tea` ખોલો.',
      },
    },
    {
      type: 'code',
      code: `var builder = WebApplication.CreateBuilder(args);
var app = builder.Build();

var prices = new Dictionary<string, int> { ["tea"] = 10, ["coffee"] = 25 };

app.MapGet("/api/prices/{item}", (string item) =>
    prices.TryGetValue(item, out var price)
        ? Results.Ok(new { item, price })
        : Results.NotFound());

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: '`MapGet` connects a URL to a function. The object you return is turned into JSON for you.',
        gu: '`MapGet` એક URL ને function સાથે જોડે છે. તમે return કરેલો object આપમેળે JSON બની જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Calling an API from C#', gu: 'ઉદાહરણ 5: C# થી API call કરવું' } },
    {
      type: 'p',
      text: {
        en: 'This console app is the client for the API in Example 4. Change the port to the one your API prints.',
        gu: 'આ console app Example 4 ના API નો client છે. Port ને તમારું API બતાવે તે port થી બદલો.',
      },
    },
    {
      type: 'code',
      code: `using System.Net.Http.Json;

using var client = new HttpClient { BaseAddress = new Uri("http://localhost:5000") };

var response = await client.GetAsync("/api/prices/tea");

if (response.IsSuccessStatusCode)
{
    var price = await response.Content.ReadFromJsonAsync<PriceResult>();
    Console.WriteLine($"{price!.Item} costs {price.Price}");
}
else
{
    Console.WriteLine($"Failed: {(int)response.StatusCode}");
}

record PriceResult(string Item, int Price);`,
    },
    {
      type: 'tip',
      text: {
        en: 'Think of an API as a promise to other developers: keep it clear, and do not break it.',
        gu: 'API ને બીજા developers ને આપેલું વચન ગણો: તેને સ્પષ્ટ રાખો અને તોડશો નહીં.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ms-rest-grpc',
  title: { en: 'REST vs gRPC Between Services', gu: 'Services વચ્ચે REST અને gRPC' },
  summary: { en: 'Compare REST with JSON and gRPC with Protocol Buffers for calls between your own services.', gu: 'પોતાની services વચ્ચેના calls માટે JSON વાળું REST અને Protocol Buffers વાળું gRPC સરખાવો.' },
  difficulty: 'Medium',
  minutes: 20,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    { type: 'p', text: { en: '**REST** uses HTTP methods and URLs, usually with **JSON** text. **gRPC** lets you call a method of another service as if it were local. It runs on **HTTP/2** and sends compact binary **Protocol Buffers** messages.', gu: '**REST** HTTP methods અને URLs વાપરે છે, સામાન્ય રીતે **JSON** text સાથે. **gRPC** થી બીજી service ની method ને local હોય તેમ call કરી શકાય છે. તે **HTTP/2** પર ચાલે છે અને નાના binary **Protocol Buffers** messages મોકલે છે.' } },
    { type: 'h', text: { en: 'Why we need to choose', gu: 'પસંદગી કેમ કરવી પડે' } },
    { type: 'p', text: { en: 'Services may call each other thousands of times per second. Small messages and a strict contract save time and prevent mistakes. But public clients and simple tools find JSON much easier.', gu: 'Services એક second માં હજારો વાર એકબીજાને call કરી શકે. નાના messages અને કડક contract સમય બચાવે અને ભૂલો અટકાવે. પણ બહારના clients અને સાદા tools માટે JSON ઘણું સરળ છે.' } },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    { type: 'p', text: { en: 'REST is like writing a letter in plain language: anyone can read it. gRPC is like filling in a printed form with numbered boxes: shorter and faster, but both sides need the same form.', gu: 'REST સાદી ભાષામાં પત્ર લખવા જેવું છે: કોઈ પણ વાંચી શકે. gRPC નંબરવાળા ખાનાં ધરાવતું છાપેલું form ભરવા જેવું છે: ટૂંકું અને ઝડપી, પણ બંને પક્ષ પાસે એક જ form હોવું જોઈએ.' } },
    { type: 'h', text: { en: 'Comparison', gu: 'સરખામણી' } },
    {
      type: 'table',
      head: [{ en: 'Point', gu: 'મુદ્દો' }, { en: 'REST', gu: 'REST' }, { en: 'gRPC', gu: 'gRPC' }],
      rows: [
        [{ en: 'Format', gu: 'Format' }, { en: 'JSON text', gu: 'JSON text' }, { en: 'Binary', gu: 'Binary' }],
        [{ en: 'Contract', gu: 'Contract' }, { en: 'Optional (OpenAPI)', gu: 'વૈકલ્પિક (OpenAPI)' }, { en: 'Required (`.proto`)', gu: 'ફરજિયાત (`.proto`)' }],
        [{ en: 'Browser support', gu: 'Browser support' }, { en: 'Direct', gu: 'સીધું' }, { en: 'Needs gRPC-Web', gu: 'gRPC-Web જોઈએ' }],
        [{ en: 'Streaming', gu: 'Streaming' }, { en: 'Limited', gu: 'મર્યાદિત' }, { en: 'Built in, both directions', gu: 'Built-in, બંને દિશામાં' }],
      ],
    },
    { type: 'h', text: { en: 'When to use which', gu: 'ક્યારે શું વાપરવું' } },
    { type: 'list', items: [
      { en: 'Use **REST** for public APIs, browser clients and partners.', gu: 'Public APIs, browser clients અને partners માટે **REST** વાપરો.' },
      { en: 'Use **gRPC** for busy internal calls, streaming and teams that share contracts.', gu: 'વધુ વપરાતા internal calls, streaming અને contracts share કરતી teams માટે **gRPC** વાપરો.' },
    ] },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    { type: 'list', items: [
      { en: 'Changing or reusing a field number in a `.proto` file. Old services then read wrong data.', gu: '`.proto` file માં field number બદલવો કે ફરી વાપરવો. પછી જૂની services ખોટો data વાંચે છે.' },
      { en: 'Calling without a deadline, so a stuck server keeps the caller waiting.', gu: 'Deadline વગર call કરવો, જેથી અટકેલું server caller ને રાહ જોવડાવે.' },
      { en: 'Choosing gRPC only for speed when the slow part is really the database.', gu: 'ધીમો ભાગ ખરેખર database હોય ત્યારે ફક્ત speed માટે gRPC પસંદ કરવું.' },
    ] },
    { type: 'h', text: { en: 'Example 1: The same question, two ways', gu: 'ઉદાહરણ 1: એક પ્રશ્ન, બે રીત' } },
    { type: 'p', text: { en: 'A sample of what travels for "give me product 7".', gu: '"Product 7 આપો" માટે શું મોકલાય છે તેનો sample.' } },
    { type: 'code', code: `REST
  GET /products/7 HTTP/1.1
  Host: catalog.example.com

  HTTP/1.1 200 OK
  Content-Type: application/json

  {"id":7,"name":"Steel Bottle","price":450}

gRPC
  POST /catalog.Catalog/GetProduct  (HTTP/2)
  content-type: application/grpc

  request body:  binary { 1: 7 }
  response body: binary { 1: 7, 2: "Steel Bottle", 3: 450 }` },
    { type: 'h', text: { en: 'Example 2: REST with a typed client', gu: 'ઉદાહરણ 2: Typed client સાથે REST' } },
    { type: 'p', text: { en: 'A **typed client** keeps all calls to one service inside one class.', gu: '**Typed client** એક service ના બધા calls ને એક class માં રાખે છે.' } },
    { type: 'code', code: `var builder = WebApplication.CreateBuilder(args);

builder.Services.AddHttpClient<CatalogClient>(client =>
    client.BaseAddress = new Uri("http://localhost:5001"));

var app = builder.Build();

app.MapGet("/basket/{id:int}", async (int id, CatalogClient catalog) =>
    await catalog.GetProductAsync(id) is { } product
        ? Results.Ok(product)
        : Results.NotFound());

app.Run();

record Product(int Id, string Name, int Price);

class CatalogClient(HttpClient http)
{
    public async Task<Product?> GetProductAsync(int id)
    {
        var response = await http.GetAsync($"/products/{id}");

        if (response.StatusCode == System.Net.HttpStatusCode.NotFound)
        {
            return null;
        }

        response.EnsureSuccessStatusCode();
        return await response.Content.ReadFromJsonAsync<Product>();
    }
}` },
    { type: 'h', text: { en: 'Example 3: The contract file', gu: 'ઉદાહરણ 3: Contract file' } },
    { type: 'p', text: { en: 'Save this as `Protos/catalog.proto`. The numbers identify each field in the binary message.', gu: 'તેને `Protos/catalog.proto` તરીકે save કરો. Numbers binary message માં દરેક field ને ઓળખે છે.' } },
    { type: 'code', code: `syntax = "proto3";

option csharp_namespace = "Shop.Grpc";

package catalog;

service Catalog {
  rpc GetProduct (ProductRequest) returns (ProductReply);
  rpc WatchPrice (ProductRequest) returns (stream PriceReply);
}

message ProductRequest {
  int32 id = 1;
}

message ProductReply {
  int32 id = 1;
  string name = 2;
  int32 price = 3;
}

message PriceReply {
  int32 price = 1;
}` },
    { type: 'h', text: { en: 'Example 4: gRPC server and client', gu: 'ઉદાહરણ 4: gRPC server અને client' } },
    { type: 'p', text: { en: 'The server needs `Grpc.AspNetCore`. The client needs `Grpc.Net.Client`, `Google.Protobuf` and `Grpc.Tools`. The build generates C# classes from the `.proto` file.', gu: 'Server ને `Grpc.AspNetCore` જોઈએ. Client ને `Grpc.Net.Client`, `Google.Protobuf` અને `Grpc.Tools` જોઈએ. Build વખતે `.proto` file માંથી C# classes બને છે.' } },
    { type: 'code', code: `// Server: Program.cs
using Grpc.Core;
using Shop.Grpc;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddGrpc();

var app = builder.Build();
app.MapGrpcService<CatalogService>();
app.Run();

class CatalogService : Catalog.CatalogBase
{
    public override Task<ProductReply> GetProduct(
        ProductRequest request, ServerCallContext context)
    {
        if (request.Id != 7)
        {
            throw new RpcException(new Status(StatusCode.NotFound, "No such product"));
        }

        return Task.FromResult(new ProductReply { Id = 7, Name = "Steel Bottle", Price = 450 });
    }
}

// Client: Program.cs
using Grpc.Net.Client;
using Shop.Grpc;

using var channel = GrpcChannel.ForAddress("https://localhost:7001");
var client = new Catalog.CatalogClient(channel);

var reply = await client.GetProductAsync(
    new ProductRequest { Id = 7 },
    deadline: DateTime.UtcNow.AddSeconds(3));

Console.WriteLine($"{reply.Name}: {reply.Price}");` },
    { type: 'p', text: { en: 'In the project file add `<Protobuf Include="Protos/catalog.proto" GrpcServices="Server" />` for the server and `GrpcServices="Client"` for the client.', gu: 'Project file માં server માટે `<Protobuf Include="Protos/catalog.proto" GrpcServices="Server" />` અને client માટે `GrpcServices="Client"` ઉમેરો.' } },
    { type: 'h', text: { en: 'Example 5: Server streaming', gu: 'ઉદાહરણ 5: Server streaming' } },
    { type: 'p', text: { en: 'One request, many replies. Add the method to the server class, and read the stream in the client.', gu: 'એક request, ઘણા જવાબ. Server class માં method ઉમેરો અને client માં stream વાંચો.' } },
    { type: 'code', code: `// Inside CatalogService
public override async Task WatchPrice(
    ProductRequest request,
    IServerStreamWriter<PriceReply> responseStream,
    ServerCallContext context)
{
    foreach (var price in new[] { 450, 440, 430 })
    {
        await responseStream.WriteAsync(new PriceReply { Price = price });
        await Task.Delay(1000, context.CancellationToken);
    }
}

// Inside the client
using var call = client.WatchPrice(
    new ProductRequest { Id = 7 },
    deadline: DateTime.UtcNow.AddSeconds(10));

await foreach (var update in call.ResponseStream.ReadAllAsync())
{
    Console.WriteLine($"New price: {update.Price}");
}` },
    { type: 'p', text: { en: '`ReadAllAsync` is an extension method, so the client file needs `using Grpc.Core;`.', gu: '`ReadAllAsync` extension method છે, એટલે client file માં `using Grpc.Core;` જોઈએ.' } },
    { type: 'tip', text: { en: 'You can offer both: REST at the edge for clients and gRPC inside between services.', gu: 'બંને આપી શકાય: બહારના clients માટે REST અને અંદર services વચ્ચે gRPC.' } },
  ],
  questions: [],
};

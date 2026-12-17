import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-grpc',
  title: { en: 'gRPC', gu: 'gRPC' },
  summary: { en: 'Fast calls between services using a shared contract and binary messages.', gu: 'સામાન્ય કરાર અને binary message થી services વચ્ચે ઝડપી call.' },
  difficulty: 'Hard',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**gRPC** lets one program call a method in another program over the network. You describe the methods and messages in a `.proto` file, and tools generate the server base class and the client code. It uses **HTTP/2** and compact binary data called **Protocol Buffers**.',
        gu: '**gRPC** થી એક program network પર બીજા program ની method call કરી શકે છે. Method અને message `.proto` file માં લખાય છે, અને tool server ની base class અને client code બનાવી આપે છે. તે **HTTP/2** અને **Protocol Buffers** નામનો નાનો binary data વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'When services talk to each other thousands of times a second, small messages and fast parsing matter. The generated code also catches a wrong field or type at compile time, not in production.',
        gu: 'Services એક second માં હજારો વાર વાત કરે ત્યારે નાના message અને ઝડપી parsing મહત્વના છે. Generate થયેલો code ખોટું field કે type production માં નહીં, compile વખતે જ પકડે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'REST with JSON is like writing a full letter in words. gRPC is like filling a printed form with numbered boxes: both sides have the same form, so only the values travel.',
        gu: 'JSON વાળું REST શબ્દોમાં આખો પત્ર લખવા જેવું છે. gRPC નંબરવાળા ખાનાંનું છાપેલું form ભરવા જેવું છે: બંને પાસે એક જ form છે, એટલે ફક્ત value જ જાય છે.',
      },
    },
    { type: 'h', text: { en: 'Four kinds of call', gu: 'ચાર પ્રકારના call' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'Client sends', gu: 'Client મોકલે' },
        { en: 'Server sends', gu: 'Server મોકલે' },
      ],
      rows: [
        [{ en: 'Unary', gu: 'Unary' }, { en: 'One', gu: 'એક' }, { en: 'One', gu: 'એક' }],
        [{ en: 'Server streaming', gu: 'Server streaming' }, { en: 'One', gu: 'એક' }, { en: 'Many', gu: 'ઘણા' }],
        [{ en: 'Client streaming', gu: 'Client streaming' }, { en: 'Many', gu: 'ઘણા' }, { en: 'One', gu: 'એક' }],
        [{ en: 'Bidirectional', gu: 'Bidirectional' }, { en: 'Many', gu: 'ઘણા' }, { en: 'Many', gu: 'ઘણા' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Use gRPC mostly between your own services. Browsers cannot call it directly (they need **gRPC-Web**), so public APIs usually stay REST.',
        gu: 'gRPC મુખ્યત્વે તમારી પોતાની services વચ્ચે વાપરો. Browser તેને સીધું call કરી શકતું નથી (**gRPC-Web** જોઈએ), એટલે public API સામાન્ય રીતે REST જ રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Changing or reusing a **field number**. The number, not the name, is sent over the wire.', gu: '**Field number** બદલવો કે ફરી વાપરવો. Network પર નામ નહીં, નંબર જાય છે.' },
        { en: 'No **deadline**, so a call can wait forever.', gu: '**Deadline** ન આપવી, જેથી call કાયમ રાહ જોઈ શકે.' },
        { en: 'Creating a new channel for every call. Create it once and reuse it.', gu: 'દરેક call માટે નવો channel બનાવવો. એક વાર બનાવો અને ફરી વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The contract file', gu: 'ઉદાહરણ 1: કરારની file' } },
    {
      type: 'p',
      text: {
        en: 'Both server and client are generated from this file, saved as `Protos/greet.proto`.',
        gu: 'Server અને client બંને આ file પરથી બને છે, જે `Protos/greet.proto` નામે save કરી છે.',
      },
    },
    {
      type: 'code',
      code: `syntax = "proto3";

option csharp_namespace = "Demo.Grpc";

service Greeter {
  rpc SayHello (HelloRequest) returns (HelloReply);
  rpc Countdown (CountRequest) returns (stream CountReply);
}

message HelloRequest {
  string name = 1;   // 1 is the field number, not a value
}

message HelloReply {
  string message = 1;
}

message CountRequest {
  int32 from = 1;
}

message CountReply {
  int32 number = 1;
}`,
    },
    { type: 'h', text: { en: 'Example 2: The server', gu: 'ઉદાહરણ 2: Server' } },
    {
      type: 'p',
      text: {
        en: 'Add the `Grpc.AspNetCore` package and put `<Protobuf Include="Protos\\greet.proto" GrpcServices="Server" />` in the project file. Then override the generated method.',
        gu: '`Grpc.AspNetCore` package ઉમેરો અને project file માં `<Protobuf Include="Protos\\greet.proto" GrpcServices="Server" />` લખો. પછી generate થયેલી method override કરો.',
      },
    },
    {
      type: 'code',
      code: `using Demo.Grpc;
using Grpc.Core;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddGrpc();

var app = builder.Build();
app.MapGrpcService<GreeterService>();
app.Run();

public class GreeterService : Greeter.GreeterBase
{
    public override Task<HelloReply> SayHello(HelloRequest request, ServerCallContext context)
    {
        return Task.FromResult(new HelloReply { Message = $"Hello {request.Name}" });
    }
}`,
    },
    { type: 'h', text: { en: 'Example 3: The client', gu: 'ઉદાહરણ 3: Client' } },
    {
      type: 'p',
      text: {
        en: 'The client needs `Grpc.Net.Client`, `Google.Protobuf` and `Grpc.Tools`, with `GrpcServices="Client"`. Calling the server looks like calling a normal method. Use the address your server prints.',
        gu: 'Client ને `Grpc.Net.Client`, `Google.Protobuf` અને `Grpc.Tools` જોઈએ, `GrpcServices="Client"` સાથે. Server call કરવું સાદી method call કરવા જેવું લાગે છે. તમારું server print કરે તે address વાપરો.',
      },
    },
    {
      type: 'code',
      code: `using Demo.Grpc;
using Grpc.Net.Client;

using var channel = GrpcChannel.ForAddress("https://localhost:5001");
var client = new Greeter.GreeterClient(channel);

var reply = await client.SayHelloAsync(new HelloRequest { Name = "Asha" });
Console.WriteLine(reply.Message);`,
      output: `Hello Asha`,
    },
    { type: 'h', text: { en: 'Example 4: Server streaming', gu: 'ઉદાહરણ 4: Server streaming' } },
    {
      type: 'p',
      text: {
        en: 'The server writes many replies into one call, and the client reads them as they arrive. Add this method to `GreeterService`.',
        gu: 'Server એક જ call માં ઘણા reply લખે છે, અને client આવતાં જ વાંચે છે. આ method `GreeterService` માં ઉમેરો.',
      },
    },
    {
      type: 'code',
      code: `public override async Task Countdown(
    CountRequest request,
    IServerStreamWriter<CountReply> responseStream,
    ServerCallContext context)
{
    for (int i = request.From; i > 0; i--)
    {
        context.CancellationToken.ThrowIfCancellationRequested();

        await responseStream.WriteAsync(new CountReply { Number = i });
        await Task.Delay(500, context.CancellationToken);
    }
}

// Client side
// using var call = client.Countdown(new CountRequest { From = 3 });
// await foreach (var item in call.ResponseStream.ReadAllAsync())
// {
//     Console.WriteLine(item.Number);
// }
//
// Prints 3, 2, 1. ReadAllAsync needs "using Grpc.Core;".`,
    },
    { type: 'h', text: { en: 'Example 5: Deadlines and errors', gu: 'ઉદાહરણ 5: Deadline અને error' } },
    {
      type: 'p',
      text: {
        en: 'gRPC has its own status codes, such as `InvalidArgument`, `NotFound` and `DeadlineExceeded`. The server throws `RpcException`; the client catches it.',
        gu: 'gRPC ના પોતાના status code છે, જેમ કે `InvalidArgument`, `NotFound` અને `DeadlineExceeded`. Server `RpcException` throw કરે છે; client તેને catch કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using Demo.Grpc;
using Grpc.Core;
using Grpc.Net.Client;

using var channel = GrpcChannel.ForAddress("https://localhost:5001");
var client = new Greeter.GreeterClient(channel);

try
{
    var reply = await client.SayHelloAsync(
        new HelloRequest { Name = "" },
        deadline: DateTime.UtcNow.AddSeconds(3));

    Console.WriteLine(reply.Message);
}
catch (RpcException ex) when (ex.StatusCode == StatusCode.InvalidArgument)
{
    Console.WriteLine($"Bad request: {ex.Status.Detail}");
}
catch (RpcException ex) when (ex.StatusCode == StatusCode.DeadlineExceeded)
{
    Console.WriteLine("The server took too long");
}

// In the server's SayHello:
// if (string.IsNullOrWhiteSpace(request.Name))
// {
//     throw new RpcException(new Status(StatusCode.InvalidArgument, "Name is required"));
// }`,
      output: `Bad request: Name is required`,
    },
    {
      type: 'tip',
      text: {
        en: 'When you remove a field, write `reserved 2;` in the message so nobody uses that number again.',
        gu: 'કોઈ field કાઢો ત્યારે message માં `reserved 2;` લખો, જેથી કોઈ એ નંબર ફરી ન વાપરે.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'signalr-realtime',
  title: { en: 'Real-Time Apps with SignalR', gu: 'SignalR સાથે Real-Time Apps' },
  summary: {
    en: 'Let the server push messages to browsers: hubs, groups, authorization and scaling out.',
    gu: 'Server થી browsers ને સંદેશ મોકલો: hubs, groups, authorization અને scale out.',
  },
  difficulty: 'Medium',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'In normal HTTP the client asks and the server answers. **SignalR** keeps a connection open, so the server can **push** a message at any moment. You write methods on a **hub**; both sides can call each other.',
        gu: 'સાદા HTTP માં client પૂછે અને server જવાબ આપે. **SignalR** connection ખુલ્લું રાખે છે, એટલે server ગમે ત્યારે સંદેશ **push** કરી શકે. તમે **hub** પર methods લખો છો; બંને બાજુ એકબીજાને call કરી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why a senior developer needs it', gu: 'Senior developer ને તે કેમ જોઈએ' } },
    {
      type: 'p',
      text: {
        en: 'Notifications, chat, live dashboards and progress bars are expected today. Asking the server every two seconds (**polling**) wastes resources. Open connections bring new questions about security, memory and several servers, and someone has to answer them.',
        gu: 'આજે notifications, chat, live dashboard અને progress bar ની અપેક્ષા રહે છે. દર બે સેકન્ડે server ને પૂછવું (**polling**) સાધનો વેડફે છે. ખુલ્લાં connections security, memory અને અનેક servers વિશે નવા પ્રશ્નો લાવે છે, અને તેના જવાબ કોઈએ આપવા પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Polling is phoning the courier office every hour to ask "has it come?". SignalR is a phone call that stays connected: the moment the parcel arrives, they tell you.',
        gu: 'Polling એટલે દર કલાકે courier office ને phone કરી પૂછવું "આવ્યું?". SignalR એટલે ચાલુ રહેતો phone call: parcel આવે કે તરત તેઓ કહે.',
      },
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Server: `AddSignalR()` and `MapHub<T>("/path")`.', gu: 'Server: `AddSignalR()` અને `MapHub<T>("/path")`.' },
        { en: 'The client first **negotiates**, then connects using **WebSockets**, or falls back to Server-Sent Events or Long Polling.', gu: 'Client પહેલાં **negotiate** કરે છે, પછી **WebSockets** થી જોડાય છે, અથવા Server-Sent Events કે Long Polling પર ઊતરે છે.' },
        { en: 'Every connection gets a `ConnectionId`. A new tab or a reconnect gets a new one.', gu: 'દરેક connection ને `ConnectionId` મળે છે. નવી tab કે reconnect ને નવો મળે છે.' },
        { en: 'Send to `Clients.All`, `Clients.Caller`, `Clients.User(id)` or `Clients.Group(name)`.', gu: '`Clients.All`, `Clients.Caller`, `Clients.User(id)` કે `Clients.Group(name)` ને મોકલો.' },
        { en: 'To send from a controller or background job, inject `IHubContext<T>`.', gu: 'Controller કે background job માંથી મોકલવા `IHubContext<T>` inject કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Things to design before production', gu: 'Production પહેલાં વિચારવાની બાબતો' } },
    {
      type: 'table',
      head: [
        { en: 'Topic', gu: 'વિષય' },
        { en: 'What to remember', gu: 'શું યાદ રાખવું' },
      ],
      rows: [
        [{ en: 'Security', gu: 'Security' }, { en: 'Use `[Authorize]` on the hub and check **every** group join. Take the user from the token, never from a method argument.', gu: 'Hub પર `[Authorize]` મૂકો અને group માં **દરેક** પ્રવેશ તપાસો. User token માંથી લો, method argument માંથી કદી નહીં.' }],
        [{ en: 'Delivery', gu: 'Delivery' }, { en: 'Messages sent while a client is offline are lost. Save important ones in the database and let the client load them after reconnecting.', gu: 'Client offline હોય ત્યારે મોકલેલા સંદેશા ખોવાય છે. મહત્વના database માં સાચવો અને reconnect પછી client load કરે.' }],
        [{ en: 'Scaling out', gu: 'Scaling out' }, { en: 'Each server knows only its own connections. Add a **Redis backplane** or use Azure SignalR Service. With a backplane, sticky sessions are normally required too.', gu: 'દરેક server ફક્ત પોતાનાં connections જાણે છે. **Redis backplane** ઉમેરો કે Azure SignalR Service વાપરો. Backplane સાથે સામાન્ય રીતે sticky sessions પણ જોઈએ.' }],
        [{ en: 'Groups', gu: 'Groups' }, { en: 'Membership is not kept after a reconnect. Join again in `OnConnectedAsync`.', gu: 'Reconnect પછી membership રહેતી નથી. `OnConnectedAsync` માં ફરી જોડો.' }],
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Good: live updates that users are watching now.', gu: 'યોગ્ય: user અત્યારે જોઈ રહ્યો હોય તેવા live updates.' },
        { en: 'Only server to browser, simple text stream: plain Server-Sent Events can be enough.', gu: 'ફક્ત server થી browser, સાદો text stream: સાદા Server-Sent Events પૂરતા હોઈ શકે.' },
        { en: 'Service to service work that must not be lost: use a message queue, not SignalR.', gu: 'Service થી service નું કામ જે ખોવાવું ન જોઈએ: SignalR નહીં, message queue વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Keeping state in hub fields. A **new hub object** is created for every method call.', gu: 'Hub ના fields માં state રાખવી. દરેક method call માટે **નવો hub object** બને છે.' },
        { en: 'Letting a client join any group name it sends.', gu: 'Client જે group નામ મોકલે તેમાં તેને જોડાવા દેવો.' },
        { en: 'Forgetting `await` on `SendAsync`.', gu: '`SendAsync` પર `await` ભૂલવું.' },
        { en: 'Doing long work inside a hub method. Start a background job and report progress with `IHubContext`.', gu: 'Hub method માં લાંબું કામ કરવું. Background job શરૂ કરો અને `IHubContext` થી progress મોકલો.' },
        { en: 'Sending huge objects. Send a small message, such as an ID, and let the client fetch the details.', gu: 'મોટા objects મોકલવા. ID જેવો નાનો સંદેશ મોકલો અને વિગત client fetch કરે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The smallest chat hub', gu: 'ઉદાહરણ 1: સૌથી નાનું chat hub' } },
    {
      type: 'p',
      text: {
        en: 'A client calls `Send`; the server calls `Receive` on every connected client.',
        gu: 'Client `Send` call કરે છે; server જોડાયેલા દરેક client પર `Receive` call કરે છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.SignalR;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSignalR();

var app = builder.Build();
app.MapHub<ChatHub>("/hubs/chat");
app.Run();

public class ChatHub : Hub
{
    public async Task Send(string user, string message)
    {
        await Clients.All.SendAsync("Receive", user, message);
    }
}`,
      output: `Client A calls Send("Asha", "Hello")
Client A receives: Receive Asha Hello
Client B receives: Receive Asha Hello`,
    },
    { type: 'h', text: { en: 'Example 2: The browser client', gu: 'ઉદાહરણ 2: Browser client' } },
    {
      type: 'p',
      text: {
        en: 'Install the JavaScript package with `npm install @microsoft/signalr`. Register the handlers **before** starting, and turn on automatic reconnect.',
        gu: '`npm install @microsoft/signalr` થી JavaScript package install કરો. Start કરતાં **પહેલાં** handlers નોંધો, અને automatic reconnect ચાલુ કરો.',
      },
    },
    {
      type: 'code',
      code: `import { HubConnectionBuilder } from '@microsoft/signalr';

const connection = new HubConnectionBuilder()
  .withUrl('/hubs/chat')
  .withAutomaticReconnect()
  .build();

connection.on('Receive', (user, message) => {
  console.log(user + ': ' + message);
});

connection.onreconnected(() => {
  // join groups again and load missed messages here
});

await connection.start();
await connection.invoke('Send', 'Asha', 'Hello');`,
      output: `Asha: Hello`,
    },
    {
      type: 'p',
      text: {
        en: '`invoke` waits for the server to finish and can return a value. `send` only sends and does not wait for a result.',
        gu: '`invoke` server નું કામ પૂરું થવાની રાહ જુએ છે અને value પાછી લાવી શકે. `send` ફક્ત મોકલે છે અને પરિણામની રાહ જોતું નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: A typed hub with groups', gu: 'ઉદાહરણ 3: Groups વાળું typed hub' } },
    {
      type: 'p',
      text: {
        en: 'An interface lists the client methods, so a spelling mistake becomes a compile error. Only people who joined a project group get its messages.',
        gu: 'Interface માં client methods ની યાદી હોય છે, એટલે spelling ની ભૂલ compile error બને છે. Project ના group માં જોડાયેલા લોકોને જ તેના સંદેશા મળે છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.SignalR;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSignalR();

var app = builder.Build();
app.MapHub<ProjectHub>("/hubs/project");
app.Run();

public interface IProjectClient
{
    Task Comment(string projectId, string text);
}

public class ProjectHub : Hub<IProjectClient>
{
    public async Task Join(string projectId)
    {
        await Groups.AddToGroupAsync(Context.ConnectionId, $"project-{projectId}");
    }

    public async Task AddComment(string projectId, string text)
    {
        await Clients.Group($"project-{projectId}").Comment(projectId, text);
    }
}`,
      output: `A and B join project 7, C joins project 9
A calls AddComment("7", "Done")
A receives: Comment 7 Done
B receives: Comment 7 Done
C receives: nothing`,
    },
    {
      type: 'p',
      text: {
        en: 'This sample has no security yet: anyone can join any project. Example 5 fixes that.',
        gu: 'આ sample માં હજી security નથી: કોઈ પણ કોઈ પણ project માં જોડાઈ શકે. ઉદાહરણ 5 તે સુધારે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Push from an HTTP endpoint', gu: 'ઉદાહરણ 4: HTTP endpoint માંથી push' } },
    {
      type: 'p',
      text: {
        en: 'Most real messages start in business code, not in a hub. `IHubContext` sends from anywhere. Here finishing a task notifies all connected dashboards.',
        gu: 'મોટાભાગના ખરા સંદેશા hub માંથી નહીં, business code માંથી શરૂ થાય છે. `IHubContext` ગમે ત્યાંથી મોકલે છે. અહીં task પૂરું થાય ત્યારે જોડાયેલા બધા dashboards ને ખબર પડે છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.SignalR;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSignalR();

var app = builder.Build();
app.MapHub<DashboardHub>("/hubs/dashboard");

app.MapPost("/tasks/{id:int}/complete", async (int id, IHubContext<DashboardHub> hub) =>
{
    // save to the database first, then notify
    await hub.Clients.All.SendAsync("TaskCompleted", id);
    return Results.NoContent();
});

app.Run();

public class DashboardHub : Hub;`,
      output: `POST /tasks/42/complete -> 204
Dashboard receives: TaskCompleted 42`,
    },
    { type: 'h', text: { en: 'Example 5: Secure notifications per tenant', gu: 'ઉદાહરણ 5: Tenant પ્રમાણે સલામત notifications' } },
    {
      type: 'p',
      text: {
        en: 'The hub requires login. Each connection is placed in its tenant group using the **claim from the token**, so the client cannot choose it. A notifier class hides SignalR from the rest of the application. Browsers cannot set headers on WebSockets, so the JWT arrives as `access_token` in the query string; accept it only for hub paths.',
        gu: 'Hub ને login જોઈએ. દરેક connection **token ના claim** થી પોતાના tenant group માં મુકાય છે, એટલે client તે પસંદ ન કરી શકે. Notifier class બાકીની application થી SignalR છુપાવે છે. Browsers WebSocket પર headers મૂકી શકતાં નથી, એટલે JWT query string માં `access_token` તરીકે આવે છે; તે ફક્ત hub paths માટે સ્વીકારો.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.SignalR;

[Authorize]
public class NotificationHub : Hub<INotificationClient>
{
    public override async Task OnConnectedAsync()
    {
        var tenant = Context.User?.FindFirst("tenant")?.Value;
        if (tenant is null)
        {
            Context.Abort();
            return;
        }

        await Groups.AddToGroupAsync(Context.ConnectionId, $"tenant-{tenant}");
        await base.OnConnectedAsync();
    }
}

public interface INotificationClient
{
    Task Notify(string title);
}

public class Notifier(IHubContext<NotificationHub, INotificationClient> hub)
{
    public Task ToTenantAsync(string tenant, string title)
    {
        return hub.Clients.Group($"tenant-{tenant}").Notify(title);
    }

    public Task ToUserAsync(string userId, string title)
    {
        return hub.Clients.User(userId).Notify(title);
    }
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Register `Notifier` in dependency injection and map the hub as in the earlier examples.', gu: '`Notifier` ને dependency injection માં register કરો અને પહેલાંના ઉદાહરણો મુજબ hub map કરો.' },
        { en: '`Clients.User` uses the name identifier claim by default and reaches all tabs and devices of that user.', gu: '`Clients.User` default માં name identifier claim વાપરે છે અને તે user ની બધી tabs અને devices સુધી પહોંચે છે.' },
        { en: 'For JWT, read the query value in `JwtBearerEvents.OnMessageReceived`, and make sure request logs do not store it.', gu: 'JWT માટે query ની value `JwtBearerEvents.OnMessageReceived` માં વાંચો, અને ખાતરી કરો કે request logs તેને સાચવતા નથી.' },
        { en: 'For several servers add the package `Microsoft.AspNetCore.SignalR.StackExchangeRedis` and call `AddStackExchangeRedis` after `AddSignalR()`.', gu: 'અનેક servers માટે `Microsoft.AspNetCore.SignalR.StackExchangeRedis` package ઉમેરો અને `AddSignalR()` પછી `AddStackExchangeRedis` call કરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Treat a SignalR message as a **hint that something changed**. The database stays the source of truth.',
        gu: 'SignalR સંદેશાને **કંઈક બદલાયું છે તેવો ઇશારો** માનો. સાચી માહિતી database માં જ રહે છે.',
      },
    },
  ],
  questions: [],
};

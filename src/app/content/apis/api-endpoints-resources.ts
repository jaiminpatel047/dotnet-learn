import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-endpoints-resources',
  title: { en: 'Endpoints and Resources', gu: 'Endpoints અને Resources' },
  summary: { en: 'Resources are the things your API manages, and endpoints are the doors to reach them.', gu: 'Resources એ API સંભાળે છે તે વસ્તુઓ છે, અને endpoints તેમના સુધી પહોંચવાના દરવાજા.' },
  difficulty: 'Easy',
  minutes: 15,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **resource** is a thing your API knows about: a student, a course, an order. An **endpoint** is one method plus one URL path, such as `GET /students/7`.',
        gu: '**Resource** એટલે API જાણે છે તેવી વસ્તુ: student, course, order. **Endpoint** એટલે એક method અને એક URL path, જેમ કે `GET /students/7`.',
      },
    },
    { type: 'h', text: { en: 'Why we need clear design', gu: 'સ્પષ્ટ design કેમ જરૂરી' } },
    {
      type: 'p',
      text: {
        en: 'Other developers read your URLs more often than your code. Predictable paths mean fewer questions and fewer mistakes.',
        gu: 'બીજા developers તમારા code કરતાં તમારા URL વધુ વાંચે છે. ધારી શકાય તેવા path એટલે ઓછા પ્રશ્નો અને ઓછી ભૂલો.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a bank, "accounts" and "loans" are resources. The counter where you ask to see one, open one or close one is like an endpoint.',
        gu: 'Bank માં "accounts" અને "loans" resources છે. ખાતું જોવા, ખોલવા કે બંધ કરવા જે counter પર જાઓ તે endpoint જેવું છે.',
      },
    },
    { type: 'h', text: { en: 'Naming rules of thumb', gu: 'નામ આપવાના સામાન્ય નિયમ' } },
    {
      type: 'table',
      head: [
        { en: 'Rule', gu: 'નિયમ' },
        { en: 'Good', gu: 'સારું' },
        { en: 'Avoid', gu: 'ટાળો' },
      ],
      rows: [
        [{ en: 'Plural nouns', gu: 'બહુવચન નામ' }, { en: '/students', gu: '/students' }, { en: '/getStudent', gu: '/getStudent' }],
        [{ en: 'Lowercase with hyphens', gu: 'નાના અક્ષર અને hyphen' }, { en: '/fee-receipts', gu: '/fee-receipts' }, { en: '/Fee_Receipts', gu: '/Fee_Receipts' }],
        [{ en: 'Id in the path', gu: 'Path માં id' }, { en: '/students/7', gu: '/students/7' }, { en: '/students?do=show&id=7', gu: '/students?do=show&id=7' }],
        [{ en: 'Shallow nesting', gu: 'ઓછું nesting' }, { en: '/courses/3/students', gu: '/courses/3/students' }, { en: '/schools/1/classes/2/courses/3/students/7', gu: '/schools/1/classes/2/courses/3/students/7' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'A **collection** (`/students`) is the whole set. An **item** (`/students/7`) is one member. Some actions are not simple data changes; model them as a resource too, for example `POST /orders/101/cancellation`.',
        gu: '**Collection** (`/students`) એટલે આખો સમૂહ. **Item** (`/students/7`) એટલે તેમાંનો એક. કેટલાંક કામ સાદો data ફેરફાર નથી; તેને પણ resource બનાવો, જેમ કે `POST /orders/101/cancellation`.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Copying database table names directly, including internal columns.', gu: 'Database ના table નામ અને અંદરના columns સીધા બહાર બતાવવા.' },
        { en: 'Mixing styles: `/student/7` in one place and `/courses/3` in another.', gu: 'શૈલી ભેળવવી: એક જગ્યાએ `/student/7` અને બીજી જગ્યાએ `/courses/3`.' },
        { en: 'Not checking that the caller may see that id. Knowing a URL must not mean having access.', gu: 'Call કરનારને તે id જોવાની છૂટ છે કે નહીં તે ન તપાસવું. URL ખબર હોવું એટલે છૂટ હોવી એમ નહીં.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: The parts of an endpoint URL', gu: 'ઉદાહરણ 1: Endpoint URL ના ભાગો' } },
    {
      type: 'p',
      text: {
        en: 'The `Uri` class splits an address into its parts.',
        gu: '`Uri` class address ને તેના ભાગોમાં વહેંચે છે.',
      },
    },
    {
      type: 'code',
      code: `var url = new Uri("https://api.example.com/v1/courses/3/students?page=2");

Console.WriteLine($"Scheme: {url.Scheme}");
Console.WriteLine($"Host: {url.Host}");
Console.WriteLine($"Path: {url.AbsolutePath}");
Console.WriteLine($"Query: {url.Query}");`,
      output: `Scheme: https
Host: api.example.com
Path: /v1/courses/3/students
Query: ?page=2`,
    },
    { type: 'h', text: { en: 'Example 2: An endpoint map', gu: 'ઉદાહરણ 2: Endpoint નો નકશો' } },
    {
      type: 'p',
      text: {
        en: 'Write this list before writing code. It is your first design document.',
        gu: 'Code લખતા પહેલાં આ યાદી લખો. તે તમારું પહેલું design document છે.',
      },
    },
    {
      type: 'code',
      code: `Resource: students
  GET     /students          list students
  POST    /students          add a student
  GET     /students/{id}     one student
  PUT     /students/{id}     replace a student
  DELETE  /students/{id}     remove a student

Related
  GET     /students/{id}/courses    courses of one student`,
    },
    { type: 'h', text: { en: 'Example 3: A nested resource', gu: 'ઉદાહરણ 3: Nested resource' } },
    {
      type: 'p',
      text: {
        en: 'A sample call asking for the courses that belong to student 7.',
        gu: 'Student 7 ના courses માંગતો નમૂનાનો call.',
      },
    },
    {
      type: 'code',
      code: `GET /students/7/courses HTTP/1.1
Host: api.example.com
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json

[
  { "id": 3, "title": "Maths", "self": "/courses/3" },
  { "id": 4, "title": "Physics", "self": "/courses/4" }
]`,
    },
    { type: 'h', text: { en: 'Example 4: Group endpoints in ASP.NET Core', gu: 'ઉદાહરણ 4: ASP.NET Core માં endpoints નું group' } },
    {
      type: 'p',
      text: {
        en: '`MapGroup` writes the common prefix once.',
        gu: '`MapGroup` સામાન્ય prefix એક જ વાર લખાવે છે.',
      },
    },
    {
      type: 'code',
      code: `var app = WebApplication.CreateBuilder(args).Build();
var names = new Dictionary<int, string> { [7] = "Asha" };

var students = app.MapGroup("/v1/students");

students.MapGet("/", () => names);

students.MapGet("/{id:int}", (int id) =>
    names.TryGetValue(id, out var name) ? Results.Ok(name) : Results.NotFound());

students.MapGet("/{id:int}/courses", (int id) =>
    names.ContainsKey(id)
        ? Results.Ok(new[] { "Maths", "Physics" })
        : Results.NotFound());

app.Run();`,
    },
    {
      type: 'p',
      text: {
        en: '`{id:int}` is a **route constraint**: `/v1/students/abc` does not match and gets `404`.',
        gu: '`{id:int}` એ **route constraint** છે: `/v1/students/abc` મેળ ખાતું નથી અને `404` મળે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A new version beside the old one', gu: 'ઉદાહરણ 5: જૂનાની સાથે નવું version' } },
    {
      type: 'p',
      text: {
        en: 'When the data shape must change in a breaking way, add `/v2` and keep `/v1` working for old clients.',
        gu: 'Data નો આકાર એવો બદલવો પડે કે જૂના client તૂટે, ત્યારે `/v2` ઉમેરો અને જૂના client માટે `/v1` ચાલુ રાખો.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("v1/courses")]
public class CoursesV1Controller : ControllerBase
{
    [HttpGet("{id:int}")]
    public IActionResult Get(int id) => Ok(new { id, name = "Maths" });
}

[ApiController]
[Route("v2/courses")]
public class CoursesV2Controller : ControllerBase
{
    [HttpGet("{id:int}")]
    public IActionResult Get(int id) => Ok(new { id, title = "Maths", credits = 4 });
}`,
    },
    {
      type: 'tip',
      text: {
        en: 'Adding a new optional field usually does not need a new version. Renaming or removing one does.',
        gu: 'નવું મરજિયાત field ઉમેરવા સામાન્ય રીતે નવું version નથી જોઈતું. નામ બદલવા કે field કાઢવા જોઈએ છે.',
      },
    },
  ],
  questions: [],
};

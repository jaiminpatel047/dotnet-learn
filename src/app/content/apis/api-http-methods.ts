import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'api-http-methods',
  title: { en: 'HTTP Methods', gu: 'HTTP Methods' },
  summary: { en: 'The method tells the server what you want to do with a resource.', gu: 'Method server ને કહે છે કે તમારે resource સાથે શું કરવું છે.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'Every HTTP request starts with a **method** (also called a verb), such as `GET` or `POST`. The URL says **which** thing, and the method says **what to do** with it.',
        gu: 'દરેક HTTP request એક **method** (verb પણ કહેવાય) થી શરૂ થાય છે, જેમ કે `GET` કે `POST`. URL કહે છે **કઈ** વસ્તુ, અને method કહે છે તેની સાથે **શું કરવું**.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Browsers, caches and proxies treat methods differently. A `GET` can be repeated or cached safely. A `POST` should not be repeated blindly, because it may create a second order.',
        gu: 'Browser, cache અને proxy દરેક method ને અલગ રીતે સંભાળે છે. `GET` સલામત રીતે ફરી ચલાવી કે cache કરી શકાય. `POST` આંખ મીંચીને ફરી ન ચલાવાય, કારણ કે બીજો order બની શકે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a school register. You can read a name, add a new student, rewrite a whole row, correct one phone number, or strike a row off. Those are GET, POST, PUT, PATCH and DELETE.',
        gu: 'શાળાનું register વિચારો. નામ વાંચી શકાય, નવો વિદ્યાર્થી ઉમેરાય, આખી હરોળ ફરી લખાય, ફક્ત phone number સુધારાય, કે હરોળ છેકી શકાય. એ જ GET, POST, PUT, PATCH અને DELETE.',
      },
    },
    { type: 'h', text: { en: 'The main methods', gu: 'મુખ્ય methods' } },
    {
      type: 'p',
      text: {
        en: '**Safe** means it only reads. **Idempotent** means doing it many times leaves the server in the same state as doing it once.',
        gu: '**Safe** એટલે ફક્ત વાંચે છે. **Idempotent** એટલે ઘણી વાર કરો તો પણ server ની સ્થિતિ એક વાર કર્યા જેવી જ રહે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Method', gu: 'Method' },
        { en: 'Use', gu: 'ઉપયોગ' },
        { en: 'Safe', gu: 'Safe' },
        { en: 'Idempotent', gu: 'Idempotent' },
      ],
      rows: [
        [{ en: 'GET', gu: 'GET' }, { en: 'Read', gu: 'વાંચવું' }, { en: 'Yes', gu: 'હા' }, { en: 'Yes', gu: 'હા' }],
        [{ en: 'POST', gu: 'POST' }, { en: 'Create or start an action', gu: 'બનાવવું કે કામ શરૂ કરવું' }, { en: 'No', gu: 'ના' }, { en: 'No', gu: 'ના' }],
        [{ en: 'PUT', gu: 'PUT' }, { en: 'Replace the whole resource', gu: 'આખું resource બદલવું' }, { en: 'No', gu: 'ના' }, { en: 'Yes', gu: 'હા' }],
        [{ en: 'PATCH', gu: 'PATCH' }, { en: 'Change some fields', gu: 'થોડાં fields બદલવાં' }, { en: 'No', gu: 'ના' }, { en: 'Not promised', gu: 'ખાતરી નથી' }],
        [{ en: 'DELETE', gu: 'DELETE' }, { en: 'Remove', gu: 'કાઢી નાખવું' }, { en: 'No', gu: 'ના' }, { en: 'Yes', gu: 'હા' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Two helpers also exist: `HEAD` is like `GET` but returns only headers, and `OPTIONS` asks what is allowed. Browsers use `OPTIONS` for CORS checks.',
        gu: 'બે સહાયક method પણ છે: `HEAD` એ `GET` જેવું છે પણ ફક્ત headers આપે છે, અને `OPTIONS` પૂછે છે કે શું કરવાની છૂટ છે. Browser CORS ચકાસણી માટે `OPTIONS` વાપરે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Changing data with `GET`. A crawler or link preview could trigger it.', gu: '`GET` થી data બદલવો. Crawler કે link preview તે ચલાવી શકે.' },
        { en: 'Using `PUT` with only one field, which may wipe the other fields.', gu: 'ફક્ત એક field સાથે `PUT` વાપરવું, જેથી બાકીના fields ભૂંસાઈ શકે.' },
        { en: 'Retrying a failed `POST` automatically without protection against duplicates.', gu: 'Duplicate થી બચાવ વગર નિષ્ફળ `POST` આપમેળે ફરી મોકલવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: GET reads', gu: 'ઉદાહરણ 1: GET વાંચે છે' } },
    {
      type: 'p',
      text: {
        en: 'A sample exchange. A `GET` normally has no body.',
        gu: 'નમૂનાનો સંવાદ. `GET` માં સામાન્ય રીતે body હોતી નથી.',
      },
    },
    {
      type: 'code',
      code: `GET /students/7 HTTP/1.1
Host: api.example.com

HTTP/1.1 200 OK
Content-Type: application/json

{ "id": 7, "name": "Asha", "city": "Surat", "phone": "00000 00000" }`,
    },
    { type: 'h', text: { en: 'Example 2: POST creates', gu: 'ઉદાહરણ 2: POST બનાવે છે' } },
    {
      type: 'p',
      text: {
        en: 'You post to the **collection**, and the server chooses the new id. `-i` also prints the response headers.',
        gu: 'તમે **collection** પર post કરો છો, અને નવો id server પસંદ કરે છે. `-i` response ના headers પણ બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `curl -i -X POST https://api.example.com/students \\
  -H "Content-Type: application/json" \\
  -d '{"name":"Ravi","city":"Rajkot"}'`,
    },
    { type: 'h', text: { en: 'Example 3: PUT and PATCH', gu: 'ઉદાહરણ 3: PUT અને PATCH' } },
    {
      type: 'p',
      text: {
        en: '`PUT` sends the complete new version. `PATCH` sends only the change.',
        gu: '`PUT` આખું નવું રૂપ મોકલે છે. `PATCH` ફક્ત ફેરફાર મોકલે છે.',
      },
    },
    {
      type: 'code',
      code: `PUT /students/7 HTTP/1.1
Host: api.example.com
Content-Type: application/json

{ "name": "Asha", "city": "Vadodara", "phone": "00000 00000" }

PATCH /students/7 HTTP/1.1
Host: api.example.com
Content-Type: application/merge-patch+json

{ "city": "Vadodara" }`,
    },
    { type: 'h', text: { en: 'Example 4: Repeating a request', gu: 'ઉદાહરણ 4: Request ફરી મોકલવી' } },
    {
      type: 'p',
      text: {
        en: 'This console program imitates a server. Sending POST twice adds two rows; sending PUT or DELETE twice changes nothing more.',
        gu: 'આ console program server ની નકલ કરે છે. POST બે વાર મોકલવાથી બે હરોળ ઉમેરાય છે; PUT કે DELETE બે વાર મોકલવાથી વધારે કંઈ બદલાતું નથી.',
      },
    },
    {
      type: 'code',
      code: `var students = new Dictionary<int, string>();
int nextId = 1;

void Post(string name) => students[nextId++] = name;
void Put(int id, string name) => students[id] = name;
void Delete(int id) => students.Remove(id);

Post("Ravi");
Post("Ravi");
Console.WriteLine($"After POST twice: {students.Count}");

Put(1, "Meera");
Put(1, "Meera");
Console.WriteLine($"After PUT twice: {students.Count}, first is {students[1]}");

Delete(1);
Delete(1);
Console.WriteLine($"After DELETE twice: {students.Count}");`,
      output: `After POST twice: 2
After PUT twice: 2, first is Meera
After DELETE twice: 1`,
    },
    {
      type: 'p',
      text: {
        en: 'The second `DELETE` may answer `404`, but the server state is still the same, so it is still idempotent.',
        gu: 'બીજું `DELETE` `404` આપી શકે, પણ server ની સ્થિતિ એ જ રહે છે, એટલે તે હજુ idempotent છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Methods in a controller', gu: 'ઉદાહરણ 5: Controller માં methods' } },
    {
      type: 'p',
      text: {
        en: 'In ASP.NET Core an attribute connects each method to an action.',
        gu: 'ASP.NET Core માં attribute દરેક method ને એક action સાથે જોડે છે.',
      },
    },
    {
      type: 'code',
      code: `using Microsoft.AspNetCore.Mvc;

[ApiController]
[Route("students")]
public class StudentsController : ControllerBase
{
    [HttpGet("{id:int}")]
    public IActionResult Get(int id) => Ok(new { id });

    [HttpPost]
    public IActionResult Create(Student student) =>
        CreatedAtAction(nameof(Get), new { id = 1 }, student);

    [HttpPut("{id:int}")]
    public IActionResult Replace(int id, Student student) => NoContent();

    [HttpPatch("{id:int}")]
    public IActionResult Update(int id, CityChange change) => NoContent();

    [HttpDelete("{id:int}")]
    public IActionResult Remove(int id) => NoContent();
}

public record Student(string Name, string City);
public record CityChange(string City);`,
    },
    {
      type: 'tip',
      text: {
        en: 'If a request only reads, use `GET`. If you are unsure whether it is safe to repeat, treat it as `POST`.',
        gu: 'Request ફક્ત વાંચતી હોય તો `GET` વાપરો. ફરી ચલાવવું સલામત છે કે નહીં તે ખાતરી ન હોય તો તેને `POST` જેવું ગણો.',
      },
    },
  ],
  questions: [],
};

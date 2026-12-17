import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'file-handling',
  title: { en: 'File handling', gu: 'File handling' },
  summary: {
    en: 'Save data to files and read it back.',
    gu: 'Data ને file માં સાચવો અને પાછો વાંચો.',
  },
  difficulty: 'Easy',
  minutes: 17,
  blocks: [
    { type: 'h', text: { en: 'What is file handling?', gu: 'File handling એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: 'Variables are lost when the program closes. A **file** keeps data safe, like writing in a notebook instead of just remembering it. The `File` class does most of the work.',
        gu: 'Program બંધ થાય એટલે variable ભૂંસાઈ જાય. **File** data ને સાચવી રાખે છે, જેમ ફક્ત યાદ રાખવાને બદલે નોટમાં લખી લઈએ. મોટા ભાગનું કામ `File` class કરે છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ પડે?' } },
    {
      type: 'p',
      text: {
        en: 'Programs save settings, write logs, create reports, import lists and export data. Big business data usually goes to a database, but files are the simplest way to keep or exchange information.',
        gu: 'Programs settings સાચવે, log લખે, report બનાવે, યાદી import કરે અને data export કરે. મોટો business data સામાન્ય રીતે database માં જાય, પણ માહિતી સાચવવા કે આપ-લે કરવાનો સૌથી સહેલો રસ્તો file છે.',
      },
    },
    { type: 'h', text: { en: 'The helper classes', gu: 'મદદ કરતા classes' } },
    {
      type: 'table',
      head: [
        { en: 'Class', gu: 'Class' },
        { en: 'Job', gu: 'કામ' },
      ],
      rows: [
        [{ en: '`File`', gu: '`File`' }, { en: 'Write, read, copy, move and delete files.', gu: 'File લખવી, વાંચવી, copy, move અને delete કરવી.' }],
        [{ en: '`Directory`', gu: '`Directory`' }, { en: 'Create, list and delete folders.', gu: 'Folder બનાવવા, તેની યાદી જોવી અને delete કરવા.' }],
        [{ en: '`Path`', gu: '`Path`' }, { en: 'Build and read file paths safely.', gu: 'File path સલામત રીતે બનાવવો અને વાંચવો.' }],
        [{ en: '`StreamReader` / `StreamWriter`', gu: '`StreamReader` / `StreamWriter`' }, { en: 'Read or write a little at a time.', gu: 'થોડું થોડું વાંચવું કે લખવું.' }],
        [{ en: '`JsonSerializer`', gu: '`JsonSerializer`' }, { en: 'Turn objects into JSON text and back.', gu: 'Object ને JSON લખાણમાં અને પાછું ફેરવવું.' }],
      ],
    },
    { type: 'h', text: { en: 'How it works, step by step', gu: 'તે કેવી રીતે કામ કરે છે?' } },
    {
      type: 'list',
      items: [
        { en: 'Decide the **path**: where the file is. A name without folders means the current working folder.', gu: '**Path** નક્કી કરો: file ક્યાં છે. Folder વગરનું નામ એટલે હાલનું working folder.' },
        { en: 'Open the file, read or write, then close it.', gu: 'File ખોલો, વાંચો કે લખો, પછી બંધ કરો.' },
        { en: 'The `File` methods do all three steps in one call.', gu: '`File` ની methods ત્રણેય step એક call માં કરે છે.' },
        { en: 'With streams you open and close yourself, and `using` does the closing for you.', gu: 'Stream માં ખોલવું-બંધ કરવું તમારે હાથે, અને `using` બંધ કરવાનું કામ જાતે કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Streams for big files', gu: 'મોટી file માટે streams' } },
    {
      type: 'p',
      text: {
        en: 'A **stream** reads or writes a little at a time, like drinking with a straw instead of all at once. `using` closes the file for you.',
        gu: '**Stream** થોડું થોડું વાંચે કે લખે છે, જેમ આખો glass એકસાથે નહીં પણ straw થી પીવું. `using` file ને જાતે બંધ કરી દે છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Reading a file that does not exist. It throws `FileNotFoundException`.', gu: 'ન હોય તેવી file વાંચવી. `FileNotFoundException` આવે.' },
        { en: 'Joining paths with `+`. Use `Path.Combine`, which works on Windows and Linux.', gu: '`+` થી path જોડવો. `Path.Combine` વાપરો, જે Windows અને Linux બંને પર ચાલે.' },
        { en: 'Not closing a stream. The file stays locked and some text may never be written.', gu: 'Stream બંધ ન કરવો. File lock રહે અને અમુક લખાણ file માં પહોંચે જ નહીં.' },
        { en: 'Using a file name typed by a user without checking it. They could point outside your folder.', gu: 'User એ લખેલું file નામ તપાસ્યા વગર વાપરવું. તે તમારા folder ની બહાર જઈ શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: '`WriteAllText` and `WriteAllLines` replace the old content. Use the `Append` methods to add at the end.',
        gu: '`WriteAllText` અને `WriteAllLines` જૂનું લખાણ ભૂંસીને નવું લખે છે. છેલ્લે ઉમેરવા `Append` methods વાપરો.',
      },
    },

    { type: 'h', text: { en: 'Example 1: Write and read a note', gu: 'ઉદાહરણ 1: નોંધ લખો અને વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'Save one line of text, read it back, then replace it.',
        gu: 'એક line સાચવો, પાછી વાંચો અને પછી બદલો.',
      },
    },
    {
      type: 'code',
      code: `string path = "note.txt";

File.WriteAllText(path, "Buy milk");
Console.WriteLine(File.ReadAllText(path));

File.WriteAllText(path, "Buy bread");
Console.WriteLine(File.ReadAllText(path));

File.Delete(path);`,
      output: `Buy milk
Buy bread`,
    },

    { type: 'h', text: { en: 'Example 2: A school diary', gu: 'ઉદાહરણ 2: School diary' } },
    {
      type: 'p',
      text: {
        en: 'Append adds new lines without removing the old ones.',
        gu: 'Append જૂની line કાઢ્યા વગર નવી ઉમેરે છે.',
      },
    },
    {
      type: 'code',
      code: `string path = "diary.txt";

File.WriteAllLines(path, ["Monday: Maths"]);
File.AppendAllLines(path, ["Tuesday: Science"]);

if (File.Exists(path))
{
    foreach (var line in File.ReadAllLines(path))
    {
        Console.WriteLine(line);
    }
}

File.Delete(path);
Console.WriteLine(File.Exists(path));`,
      output: `Monday: Maths
Tuesday: Science
False`,
    },

    { type: 'h', text: { en: 'Example 3: Streams line by line', gu: 'ઉદાહરણ 3: Stream થી line પ્રમાણે' } },
    {
      type: 'p',
      text: {
        en: 'Write numbers with a `StreamWriter` and read them one line at a time with a `StreamReader`.',
        gu: '`StreamWriter` થી સંખ્યા લખો અને `StreamReader` થી એક-એક line વાંચો.',
      },
    },
    {
      type: 'code',
      code: `string path = "numbers.txt";

using (var writer = new StreamWriter(path))
{
    for (int i = 1; i <= 3; i++)
    {
        writer.WriteLine(i * 10);
    }
}

using (var reader = new StreamReader(path))
{
    string? line;

    while ((line = reader.ReadLine()) != null)
    {
        Console.WriteLine(line);
    }
}

File.Delete(path);`,
      output: `10
20
30`,
    },
    {
      type: 'p',
      text: {
        en: '`ReadLine` returns `null` when there are no more lines, which ends the loop.',
        gu: 'Line પૂરી થાય ત્યારે `ReadLine` `null` આપે છે અને loop બંધ થાય છે.',
      },
    },

    { type: 'h', text: { en: 'Example 4: Folders, paths and async', gu: 'ઉદાહરણ 4: Folder, path અને async' } },
    {
      type: 'p',
      text: {
        en: 'Make a folder, build a path inside it and use the async versions of the file methods.',
        gu: 'Folder બનાવો, તેની અંદરનો path બનાવો અને file methods ના async રૂપ વાપરો.',
      },
    },
    {
      type: 'code',
      code: `Directory.CreateDirectory("data");
string path = Path.Combine("data", "note.txt");

await File.WriteAllTextAsync(path, "Learn every day");
string text = await File.ReadAllTextAsync(path);

Console.WriteLine(text);
Console.WriteLine(Path.GetFileName(path));
Console.WriteLine(Path.GetExtension(path));

Directory.Delete("data", recursive: true);`,
      output: `Learn every day
note.txt
.txt`,
    },

    { type: 'h', text: { en: 'Example 5: Marks from a CSV file', gu: 'ઉદાહરણ 5: CSV file માંથી marks' } },
    {
      type: 'p',
      text: {
        en: 'A realistic task: read a CSV file (values separated by commas), skip bad rows, write a report file and handle a missing file.',
        gu: 'વાસ્તવિક કામ: CSV file (comma થી છૂટી values) વાંચો, ખરાબ row છોડો, report file લખો અને ન મળતી file સંભાળો.',
      },
    },
    {
      type: 'code',
      code: `Directory.CreateDirectory("school");
string input = Path.Combine("school", "marks.csv");
string report = Path.Combine("school", "report.txt");

File.WriteAllLines(input,
[
    "name,marks",
    "Asha,91",
    "Ravi,absent",
    "Meena,28"
]);

var results = new List<string>();

foreach (string line in File.ReadLines(input).Skip(1))
{
    string[] parts = line.Split(',');

    if (parts.Length != 2 || !int.TryParse(parts[1], out int marks))
    {
        Console.WriteLine($"Skipped: {line}");
        continue;
    }

    string status = marks >= 35 ? "Pass" : "Fail";
    results.Add($"{parts[0]} - {status}");
}

File.WriteAllLines(report, results);

foreach (string line in File.ReadAllLines(report))
{
    Console.WriteLine(line);
}

try
{
    File.ReadAllText(Path.Combine("school", "missing.csv"));
}
catch (FileNotFoundException)
{
    Console.WriteLine("The file was not found");
}

Directory.Delete("school", recursive: true);`,
      output: `Skipped: Ravi,absent
Asha - Pass
Meena - Fail
The file was not found`,
    },
    {
      type: 'list',
      items: [
        { en: '`File.ReadLines` reads line by line, so it works for large files. `Skip(1)` jumps over the heading row.', gu: '`File.ReadLines` એક-એક line વાંચે છે, એટલે મોટી file માટે ચાલે. `Skip(1)` heading વાળી row છોડે છે.' },
        { en: '`int.TryParse` returns `false` for "absent" instead of crashing.', gu: '"absent" માટે `int.TryParse` crash થવાને બદલે `false` આપે છે.' },
        { en: 'This simple `Split` is fine for plain data. Real CSV with quotes or commas inside values needs a CSV library.', gu: 'સાદા data માટે આ `Split` બરાબર છે. Value ની અંદર quote કે comma વાળા સાચા CSV માટે CSV library જોઈએ.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: '`File.Exists` can be true now and false a moment later. For important work, also catch the exception.',
        gu: '`File.Exists` હમણાં true હોય અને ક્ષણ પછી false પણ થાય. અગત્યના કામમાં exception પણ પકડો.',
      },
    },
  ],
  questions: [
    {
      q: { en: 'Why do we use `using` with file streams?', gu: 'File stream સાથે `using` કેમ વાપરીએ છીએ?' },
      a: {
        en: 'It calls `Dispose` automatically, even if an error happens, so the file is closed and released.',
        gu: 'Error આવે તો પણ તે `Dispose` જાતે call કરે છે, એટલે file બંધ થઈને છૂટી થાય છે.',
      },
    },
    {
      q: {
        en: 'When would you use `StreamReader` instead of `File.ReadAllText`?',
        gu: '`File.ReadAllText` ને બદલે `StreamReader` ક્યારે વાપરવું?',
      },
      a: {
        en: 'For large files. `ReadAllText` loads the whole file into memory, while `StreamReader` can read it line by line.',
        gu: 'મોટી file માટે. `ReadAllText` આખી file memory માં લાવે છે, જ્યારે `StreamReader` એક-એક line વાંચી શકે છે.',
      },
    },
  ],
};

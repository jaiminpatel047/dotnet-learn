import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-api-files',
  title: { en: 'Images, PDFs and Files', gu: 'Images, PDF અને files' },
  summary: { en: 'Send pictures and documents to Claude and reuse uploaded files.', gu: 'Claude ને ચિત્રો અને documents મોકલો અને upload કરેલી files ફરી વાપરો.' },
  difficulty: 'Medium',
  minutes: 22,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A message can hold more than text. You can add **image blocks** and **document blocks**. Claude can then read a photo of a receipt, a chart, a screenshot or a PDF with tables.',
        gu: 'Message માં ફક્ત text જ નહીં. તમે **image blocks** અને **document blocks** ઉમેરી શકો. પછી Claude receipt નો photo, chart, screenshot કે table વાળી PDF વાંચી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A lot of office work is hidden in files: bills, forms, reports. Without this you would need a separate program to read the text out first, and it would lose charts and layout.',
        gu: 'Office નું ઘણું કામ files માં હોય છે: bills, forms, reports. આ સુવિધા વગર પહેલાં text કાઢવા અલગ program જોઈએ, અને chart તથા ગોઠવણી ખોવાઈ જાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You can read a bill to a friend over the phone, or you can simply show it. Showing is faster, and your friend also sees the stamp and the table. The Files API is like keeping a photocopy at your friend\'s house, so you need not carry it each time.',
        gu: 'તમે મિત્રને phone પર bill વાંચી સંભળાવો કે સીધું બતાવી દો. બતાવવું ઝડપી છે, અને મિત્રને સિક્કો તથા table પણ દેખાય છે. Files API એટલે મિત્રના ઘરે photocopy રાખી મૂકવી, જેથી દર વખતે લઈ જવી ન પડે.',
      },
    },
    { type: 'h', text: { en: 'Three ways to send a file', gu: 'File મોકલવાની ત્રણ રીત' } },
    {
      type: 'table',
      head: [
        { en: 'Way', gu: 'રીત' },
        { en: 'How', gu: 'કેવી રીતે' },
        { en: 'Best when', gu: 'ક્યારે સારી' },
      ],
      rows: [
        [{ en: 'Base64', gu: 'Base64' }, { en: 'The file bytes go inside the request as text.', gu: 'File ના bytes text બનીને request ની અંદર જાય.' }, { en: 'A local file used once.', gu: 'એક વાર વપરાતી local file.' }],
        [{ en: 'URL', gu: 'URL' }, { en: 'You give a public web address.', gu: 'તમે public web address આપો.' }, { en: 'The file is already online.', gu: 'File પહેલેથી online હોય.' }],
        [{ en: 'Files API', gu: 'Files API' }, { en: 'Upload once, then use the `file_id`.', gu: 'એક વાર upload કરો, પછી `file_id` વાપરો.' }, { en: 'Large files or many questions.', gu: 'મોટી files કે ઘણા સવાલ.' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: 'Images: JPEG, PNG, GIF and WebP. PDFs and plain text go in a document block.', gu: 'Images: JPEG, PNG, GIF અને WebP. PDF અને સાદું text document block માં જાય.' },
        { en: 'Word and Excel files cannot go in a document block. Convert them to text or PDF first.', gu: 'Word અને Excel files document block માં ન જાય. પહેલાં text કે PDF બનાવો.' },
        { en: 'At the time of writing, on the Claude API one image can be up to 10 MB (base64) and a PDF request up to 600 pages. Check the docs, as limits change.', gu: 'આ લખાય છે ત્યારે Claude API પર એક image 10 MB (base64) સુધી અને PDF request 600 pages સુધી હોઈ શકે. મર્યાદા બદલાય છે, એટલે docs જુઓ.' },
        { en: 'Files cost **input tokens**. Bigger images cost more, and a PDF page is often about 1,500 to 3,000 tokens of text, plus its picture.', gu: 'Files ના **input tokens** લાગે છે. મોટી image ના વધુ, અને PDF નું એક page ઘણી વાર આશરે 1,500 થી 3,000 text tokens, ઉપરાંત તેના ચિત્રના.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use images and PDFs when the layout or the picture matters. If you already have clean text, sending the text is cheaper.',
        gu: 'ગોઠવણી કે ચિત્ર અગત્યનું હોય ત્યારે images અને PDF વાપરો. ચોખ્ખું text પહેલેથી હોય તો text મોકલવું સસ્તું.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Wrong media type, for example saying PNG for a JPEG file.', gu: 'ખોટો media type, જેમ કે JPEG file ને PNG કહેવી.' },
        { en: 'Sending blurred or sideways pages and expecting perfect reading.', gu: 'ઝાંખા કે આડા pages મોકલીને પૂરેપૂરા સાચા વાંચનની આશા રાખવી.' },
        { en: 'Taking a `file_id` from a user. Everyone in your workspace can read the uploaded files, so keep the user-to-file mapping on your server.', gu: 'User પાસેથી `file_id` સ્વીકારવો. Workspace ની upload કરેલી files બધી requests વાંચી શકે છે, એટલે કઈ file કોની છે તે server પર રાખો.' },
        { en: 'Never deleting uploads. Delete them or set an expiry.', gu: 'Upload કરેલી files કદી delete ન કરવી. Delete કરો કે expiry રાખો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Ask about a local image', gu: 'ઉદાહરણ 1: Local image વિશે પૂછો' } },
    {
      type: 'p',
      text: {
        en: 'Keep a picture named `photo.jpg` in the folder where you run the program. Put the image block before the question.',
        gu: 'Program ચલાવો તે folder માં `photo.jpg` નામનું ચિત્ર રાખો. Image block સવાલની પહેલાં મૂકો.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

string data = Convert.ToBase64String(File.ReadAllBytes("photo.jpg"));

var response = await client.Messages.Create(new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 16000,
    Messages =
    [
        new UserMessageParam
        {
            Content = new List<ContentBlockParam>
            {
                new ImageBlockParam { Source = new Base64ImageSource { Data = data, MediaType = MediaType.ImageJpeg } },
                new TextBlockParam { Text = "Describe this picture in three short lines." },
            },
        },
    ],
});

foreach (var block in response.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}`,
    },
    { type: 'h', text: { en: 'Example 2: Compare two images', gu: 'ઉદાહરણ 2: બે images સરખાવો' } },
    {
      type: 'p',
      text: {
        en: 'Label each image with a small text block, so your question can name them.',
        gu: 'દરેક image ને નાના text block થી નામ આપો, જેથી સવાલમાં તે નામ વાપરી શકાય.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

ImageBlockParam LoadPng(string path)
{
    return new ImageBlockParam
    {
        Source = new Base64ImageSource
        {
            Data = Convert.ToBase64String(File.ReadAllBytes(path)),
            MediaType = MediaType.ImagePng,
        },
    };
}

var response = await client.Messages.Create(new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 16000,
    Messages =
    [
        new UserMessageParam
        {
            Content = new List<ContentBlockParam>
            {
                new TextBlockParam { Text = "Image 1 (old screen):" },
                LoadPng("old.png"),
                new TextBlockParam { Text = "Image 2 (new screen):" },
                LoadPng("new.png"),
                new TextBlockParam { Text = "List what changed from image 1 to image 2." },
            },
        },
    ],
});

foreach (var block in response.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}`,
    },
    { type: 'h', text: { en: 'Example 3: Summarise a PDF', gu: 'ઉદાહરણ 3: PDF નો સારાંશ' } },
    {
      type: 'p',
      text: {
        en: 'A PDF goes in a document block. `Base64PdfSource` sets the media type for you. Place the document first and the question after it.',
        gu: 'PDF document block માં જાય છે. `Base64PdfSource` media type જાતે set કરે છે. પહેલાં document અને પછી સવાલ મૂકો.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

string pdf = Convert.ToBase64String(File.ReadAllBytes("report.pdf"));

var response = await client.Messages.Create(new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 16000,
    Messages =
    [
        new UserMessageParam
        {
            Content = new List<ContentBlockParam>
            {
                new DocumentBlockParam { Source = new Base64PdfSource { Data = pdf } },
                new TextBlockParam { Text = "Summarise this report in 5 points." },
            },
        },
    ],
});

foreach (var block in response.Content)
{
    if (block.TryPickText(out var text))
    {
        Console.WriteLine(text.Text);
    }
}

Console.WriteLine($"Input tokens used: {response.Usage.InputTokens}");`,
    },
    { type: 'h', text: { en: 'Example 4: Show where the answer came from', gu: 'ઉદાહરણ 4: જવાબ ક્યાંથી આવ્યો તે બતાવો' } },
    {
      type: 'p',
      text: {
        en: 'Turn on **citations** and Claude marks the exact lines it used. For a PDF you get page numbers, so a person can check.',
        gu: '**Citations** ચાલુ કરો તો Claude વાપરેલી ચોક્કસ lines બતાવે છે. PDF માટે page નંબર મળે છે, એટલે માણસ ચકાસી શકે.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Models.Messages;

AnthropicClient client = new();

string pdf = Convert.ToBase64String(File.ReadAllBytes("policy.pdf"));

var response = await client.Messages.Create(new MessageCreateParams
{
    Model = "claude-opus-5-5",
    MaxTokens = 16000,
    Messages =
    [
        new UserMessageParam
        {
            Content = new List<ContentBlockParam>
            {
                new DocumentBlockParam
                {
                    Source = new Base64PdfSource { Data = pdf },
                    Title = "Leave policy",
                    Citations = new CitationsConfigParam { Enabled = true },
                },
                new TextBlockParam { Text = "How many sick leaves can I take in a year?" },
            },
        },
    ],
});

foreach (var block in response.Content)
{
    if (!block.TryPickText(out var text))
    {
        continue;
    }

    Console.Write(text.Text);

    foreach (var citation in text.Citations ?? [])
    {
        if (citation.Value is CitationPageLocation page)
        {
            Console.Write($" [page {page.StartPageNumber}]");
        }
    }
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Citations cannot be used together with structured output in the same request.',
        gu: 'Citations અને structured output એક જ request માં સાથે વાપરી શકાતા નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Upload once, ask many questions', gu: 'ઉદાહરણ 5: એક વાર upload, ઘણા સવાલ' } },
    {
      type: 'p',
      text: {
        en: 'With the **Files API** you upload the PDF once and send only its ID after that. The file expires after one day, and we also delete it when we finish.',
        gu: '**Files API** થી PDF એક વાર upload કરો અને પછી ફક્ત તેનો ID મોકલો. File એક દિવસ પછી expire થાય છે, અને કામ પૂરું થતાં આપણે delete પણ કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `using Anthropic;
using Anthropic.Core;
using Anthropic.Models.Files;
using Anthropic.Models.Messages;

AnthropicClient client = new();

FileMetadata file = await client.Files.Upload(new FileUploadParams
{
    File = new BinaryContent
    {
        Stream = File.OpenRead("manual.pdf"),
        FileName = "manual.pdf",
        ContentType = new("application/pdf"),
    },
    ExpiresInSeconds = 86400,
});

try
{
    string[] questions = ["How do I reset the machine?", "What is the warranty period?"];

    foreach (string question in questions)
    {
        var response = await client.Messages.Create(new MessageCreateParams
        {
            Model = "claude-opus-5-5",
            MaxTokens = 16000,
            Messages =
            [
                new UserMessageParam
                {
                    Content = new List<ContentBlockParam>
                    {
                        new DocumentBlockParam
                        {
                            Source = new FileDocumentSource { FileID = file.ID },
                            CacheControl = new CacheControlEphemeral(),
                        },
                        new TextBlockParam { Text = question },
                    },
                },
            ],
        });

        Console.WriteLine($"Q: {question}");
        foreach (var block in response.Content)
        {
            if (block.TryPickText(out var text))
            {
                Console.WriteLine(text.Text);
            }
        }
    }
}
finally
{
    await client.Files.Delete(file.ID);
}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Uploading saves network traffic, **not tokens**. The file content is still counted as input every time.', gu: 'Upload થી network નો ભાર બચે છે, **tokens નહીં**. File નું લખાણ દર વખતે input માં ગણાય છે.' },
        { en: '`CacheControl` asks the API to cache the document, which makes the second question cheaper. The next lesson explains it.', gu: '`CacheControl` API ને document cache કરવા કહે છે, એટલે બીજો સવાલ સસ્તો પડે છે. આગળનો lesson તે સમજાવે છે.' },
        { en: 'The Files API is not available on every cloud platform and is not covered by zero data retention.', gu: 'Files API દરેક cloud platform પર નથી અને zero data retention માં આવતી નથી.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Do not send private documents such as ID cards unless you have permission and a real need.',
        gu: 'પરવાનગી અને સાચી જરૂર વગર ઓળખપત્ર જેવા ખાનગી documents મોકલશો નહીં.',
      },
    },
  ],
  questions: [],
};

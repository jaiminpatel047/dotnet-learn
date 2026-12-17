import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-multimodal',
  title: { en: 'Multimodal AI', gu: 'Multimodal AI' },
  summary: { en: 'Multimodal models work with more than text, such as images, documents and audio.', gu: 'Multimodal models text ઉપરાંત images, documents અને audio સાથે પણ કામ કરે છે.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **modality** is a kind of data: text, image, audio or video. A **multimodal** model can take, and sometimes produce, more than one kind.',
        gu: '**Modality** એટલે data નો પ્રકાર: text, image, audio કે video. **Multimodal** model એકથી વધુ પ્રકાર લઈ શકે છે, અને ક્યારેક બનાવી પણ શકે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Much information is not typed text: a photo of a bill, a screenshot of an error, a diagram, a voice note. A multimodal model can use it directly.',
        gu: 'ઘણી માહિતી type કરેલું text નથી: bill નો photo, error નો screenshot, diagram, voice note. Multimodal model તે સીધું વાપરી શકે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Explaining a broken tap on a phone call is hard. Send a photo and the plumber understands at once.',
        gu: 'બગડેલો નળ phone પર સમજાવવો અઘરો છે. Photo મોકલો એટલે plumber તરત સમજી જાય.',
      },
    },
    { type: 'h', text: { en: 'How it works', gu: 'કેવી રીતે ચાલે છે' } },
    {
      type: 'p',
      text: {
        en: 'Each kind of input is turned into numbers the model can process together. An image is cut into small patches, and these count as **tokens**, so a bigger image usually costs more.',
        gu: 'દરેક પ્રકારનું input એવી સંખ્યાઓમાં ફેરવાય છે જેને model સાથે process કરે. Image નાના patches માં કપાય છે, અને તે **tokens** ગણાય છે, એટલે મોટી image માટે સામાન્ય રીતે ખર્ચ વધે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Task', gu: 'કામ' },
        { en: 'In', gu: 'Input' },
        { en: 'Out', gu: 'Output' },
      ],
      rows: [
        [{ en: 'Read a bill', gu: 'Bill વાંચવું' }, { en: 'Image', gu: 'Image' }, { en: 'Text or JSON', gu: 'Text કે JSON' }],
        [{ en: 'Meeting notes', gu: 'Meeting ની નોંધ' }, { en: 'Audio', gu: 'Audio' }, { en: 'Text', gu: 'Text' }],
        [{ en: 'Draw a logo idea', gu: 'Logo નો વિચાર દોરવો' }, { en: 'Text', gu: 'Text' }, { en: 'Image', gu: 'Image' }],
        [{ en: 'Voice assistant', gu: 'Voice assistant' }, { en: 'Audio', gu: 'Audio' }, { en: 'Audio', gu: 'Audio' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'No model handles every row. Check which inputs and outputs, file types and size limits your model supports.',
        gu: 'કોઈ એક model બધી row સંભાળતું નથી. તમારું model કયા input, output, file પ્રકાર અને size ની મર્યાદા support કરે છે તે તપાસો.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'The meaning is in the layout or picture, not only in words.', gu: 'અર્થ ફક્ત શબ્દોમાં નહીં, ગોઠવણી કે ચિત્રમાં પણ હોય.' },
        { en: 'If you already have clean text, send the text. It is cheaper.', gu: 'સાફ text હોય તો text જ મોકલો. તે સસ્તું છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Sending blurry, rotated or cropped images.', gu: 'ઝાંખી, ફરેલી કે કપાયેલી images મોકલવી.' },
        { en: 'Trusting read numbers without checking them.', gu: 'વાંચેલા આંકડા તપાસ્યા વગર માની લેવા.' },
        { en: 'Forgetting that photos contain faces, addresses and other private data.', gu: 'Photos માં ચહેરા, સરનામાં અને બીજો private data હોય તે ભૂલવું.' },
        { en: 'Forgetting that text inside an image can carry hidden instructions.', gu: 'Image ની અંદરના text માં છૂપી સૂચનાઓ હોઈ શકે તે ભૂલવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A message with an image', gu: 'ઉદાહરણ 1: Image સાથેનો message' } },
    {
      type: 'p',
      text: {
        en: 'A message becomes a list of parts. This is a simplified sample; each provider has its own field names.',
        gu: 'Message ભાગોની યાદી બને છે. આ સાદો નમૂનો છે; દરેક provider ના fields ના નામ અલગ હોય છે.',
      },
    },
    {
      type: 'code',
      code: `{
  "role": "user",
  "content": [
    { "type": "image", "mediaType": "image/png", "data": "BASE64_DATA_HERE" },
    { "type": "text", "text": "What error does this screenshot show?" }
  ]
}`,
    },
    { type: 'h', text: { en: 'Example 2: Base64 makes files bigger', gu: 'ઉદાહરણ 2: Base64 થી file મોટી થાય' } },
    {
      type: 'p',
      text: {
        en: 'Images are often sent as **base64** text. It grows by about one third, which matters for request size limits.',
        gu: 'Images ઘણી વાર **base64** text રૂપે જાય છે. તે લગભગ એક તૃતીયાંશ વધે છે, જે request ની size મર્યાદા માટે મહત્વનું છે.',
      },
    },
    {
      type: 'code',
      code: `byte[] image = new byte[300_000];

string encoded = Convert.ToBase64String(image);

Console.WriteLine($"File bytes:   {image.Length}");
Console.WriteLine($"Base64 chars: {encoded.Length}");`,
      output: `File bytes:   300000
Base64 chars: 400000`,
    },
    { type: 'h', text: { en: 'Example 3: Resize before sending', gu: 'ઉદાહરણ 3: મોકલતા પહેલાં resize' } },
    {
      type: 'p',
      text: {
        en: 'Shrink large photos while keeping the shape. The limit of 1500 pixels is just a sample value.',
        gu: 'આકાર જાળવીને મોટા photos નાના કરો. 1500 pixels ની મર્યાદા ફક્ત નમૂનો છે.',
      },
    },
    {
      type: 'code',
      code: `foreach (var (width, height) in new[] { (4000, 3000), (800, 600), (1080, 2400) })
{
    var (w, h) = Fit(width, height, 1500);
    Console.WriteLine($"{width}x{height} -> {w}x{h}");
}

static (int, int) Fit(int width, int height, int max)
{
    double scale = Math.Min(1.0, (double)max / Math.Max(width, height));
    return ((int)Math.Round(width * scale), (int)Math.Round(height * scale));
}`,
      output: `4000x3000 -> 1500x1125
800x600 -> 800x600
1080x2400 -> 675x1500`,
    },
    { type: 'h', text: { en: 'Example 4: Check what was uploaded', gu: 'ઉદાહરણ 4: Upload થયેલું તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'A file name can lie. The first bytes tell the real type.',
        gu: 'File નું નામ ખોટું હોઈ શકે. શરૂઆતના bytes સાચો પ્રકાર કહે છે.',
      },
    },
    {
      type: 'code',
      code: `var uploads = new (string Name, byte[] Start)[]
{
    ("bill.png", new byte[] { 0x89, 0x50, 0x4E, 0x47 }),
    ("photo.png", new byte[] { 0xFF, 0xD8, 0xFF, 0xE0 }),
    ("invoice.jpg", new byte[] { 0x4D, 0x5A, 0x90, 0x00 }),
};

foreach (var upload in uploads)
{
    Console.WriteLine($"{upload.Name}: {Detect(upload.Start)}");
}

static string Detect(byte[] b) => b switch
{
    [0x89, 0x50, 0x4E, 0x47, ..] => "PNG",
    [0xFF, 0xD8, 0xFF, ..] => "JPEG",
    _ => "rejected",
};`,
      output: `bill.png: PNG
photo.png: JPEG
invoice.jpg: rejected`,
    },
    { type: 'h', text: { en: 'Example 5: Read an invoice and check it', gu: 'ઉદાહરણ 5: Invoice વાંચીને તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'Ask the model for JSON, then verify it with arithmetic. The JSON below is a sample of what a model might return, with one number read wrongly.',
        gu: 'Model પાસે JSON માંગો, પછી ગણતરીથી ચકાસો. નીચેનું JSON model આપે તેવો નમૂનો છે, જેમાં એક આંકડો ખોટો વંચાયો છે.',
      },
    },
    {
      type: 'code',
      code: `using System.Text.Json;

string extracted = """
{ "lines": [ { "item": "Pen", "amount": 120 },
             { "item": "Bag", "amount": 450 } ],
  "total": 610 }
""";

using var doc = JsonDocument.Parse(extracted);
var root = doc.RootElement;

int sum = root.GetProperty("lines").EnumerateArray()
    .Sum(line => line.GetProperty("amount").GetInt32());
int total = root.GetProperty("total").GetInt32();

Console.WriteLine($"Lines add up to {sum}, invoice says {total}");
Console.WriteLine(sum == total ? "Save" : "Send to a person to check");`,
      output: `Lines add up to 570, invoice says 610
Send to a person to check`,
    },
  ],
  questions: [],
};

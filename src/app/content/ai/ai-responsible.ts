import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'ai-responsible',
  title: { en: 'Responsible AI', gu: 'Responsible AI' },
  summary: { en: 'Build AI that is fair, open about what it is, careful with data and answerable to people.', gu: 'એવું AI બનાવો જે ન્યાયી હોય, પોતે શું છે તે છુપાવે નહીં, data ની કાળજી રાખે અને માણસોને જવાબદાર હોય.' },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Responsible AI** means thinking about who can be helped or harmed by your system, and building it so that harm is prevented, noticed and corrected.',
        gu: '**Responsible AI** એટલે તમારી system થી કોને ફાયદો કે નુકસાન થઈ શકે તે વિચારવું, અને તેને એવી રીતે બનાવવી કે નુકસાન અટકે, પકડાય અને સુધરે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'A model learns from past data, including past unfairness. Software then repeats a mistake thousands of times a day. Laws in many places also set duties for some AI uses.',
        gu: 'Model ભૂતકાળના data થી શીખે છે, જેમાં જૂનો અન્યાય પણ હોય. Software પછી એ ભૂલ રોજ હજારો વાર દોહરાવે છે. ઘણી જગ્યાએ કાયદા પણ અમુક AI ઉપયોગ માટે ફરજો નક્કી કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A new medicine is tested on different people, comes with a label saying what it is for, and side effects are reported. An AI system deserves the same care.',
        gu: 'નવી દવા જુદા જુદા લોકો પર ચકાસાય છે, શેના માટે છે તેનું label હોય છે, અને આડઅસર નોંધાય છે. AI system ને પણ એવી કાળજી જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'The principles', gu: 'સિદ્ધાંતો' } },
    {
      type: 'table',
      head: [
        { en: 'Principle', gu: 'સિદ્ધાંત' },
        { en: 'Ask yourself', gu: 'પોતાને પૂછો' },
      ],
      rows: [
        [{ en: 'Fairness', gu: 'ન્યાય' }, { en: 'Does it work equally well for different groups?', gu: 'શું તે જુદા સમૂહો માટે સરખું સારું ચાલે છે?' }],
        [{ en: 'Transparency', gu: 'પારદર્શિતા' }, { en: 'Do people know they are dealing with AI?', gu: 'લોકો જાણે છે કે સામે AI છે?' }],
        [{ en: 'Privacy', gu: 'Privacy' }, { en: 'Do we use only the data we need, with permission?', gu: 'શું પરવાનગી સાથે જરૂર પૂરતો જ data વાપરીએ છીએ?' }],
        [{ en: 'Accountability', gu: 'જવાબદારી' }, { en: 'Who answers when it is wrong?', gu: 'ખોટું થાય ત્યારે કોણ જવાબ આપે?' }],
        [{ en: 'Safety', gu: 'સલામતી' }, { en: 'What is the worst outcome, and can we undo it?', gu: 'સૌથી ખરાબ પરિણામ શું, અને પાછું ફેરવી શકાય?' }],
      ],
    },
    { type: 'h', text: { en: 'When to think about it', gu: 'ક્યારે વિચારવું' } },
    {
      type: 'list',
      items: [
        { en: 'From the first design, not after the launch.', gu: 'Launch પછી નહીં, પહેલી design થી.' },
        { en: 'Most carefully for jobs, loans, health, education and legal matters.', gu: 'નોકરી, loan, આરોગ્ય, શિક્ષણ અને કાનૂની બાબતોમાં સૌથી વધુ કાળજીથી.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking that removing the gender column makes a system fair. Other columns can reveal it.', gu: 'Gender column કાઢવાથી system ન્યાયી બને એમ માનવું. બીજા columns થી તે ખબર પડી શકે.' },
        { en: 'Offering no way to reach a person or to appeal.', gu: 'માણસ સુધી પહોંચવા કે અપીલ કરવાનો રસ્તો ન આપવો.' },
        { en: 'A reviewer who approves everything without reading. That is not oversight.', gu: 'વાંચ્યા વગર બધું મંજૂર કરતો reviewer. તે દેખરેખ નથી.' },
        { en: 'Keeping data forever because it might be useful.', gu: 'ક્યારેક કામ લાગશે એમ માનીને data કાયમ રાખવો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Be open about AI', gu: 'ઉદાહરણ 1: AI વિશે ખુલ્લા રહો' } },
    {
      type: 'p',
      text: {
        en: 'A short, clear first message for a chat assistant.',
        gu: 'Chat assistant માટે ટૂંકો, સ્પષ્ટ પહેલો message.',
      },
    },
    {
      type: 'code',
      code: `Hello! I am an automated assistant, not a person.
I can help with orders and returns. I can make mistakes,
so please check important details.
Type "agent" at any time to talk to a team member.`,
    },
    { type: 'h', text: { en: 'Example 2: Compare groups', gu: 'ઉદાહરણ 2: સમૂહો સરખાવો' } },
    {
      type: 'p',
      text: {
        en: 'Count how often each group gets a "yes". A large gap is a reason to investigate, not proof by itself. The data is made up.',
        gu: 'દરેક સમૂહને કેટલી વાર "હા" મળે છે તે ગણો. મોટો તફાવત તપાસનું કારણ છે, પોતે પુરાવો નથી. Data બનાવટી છે.',
      },
    },
    {
      type: 'code',
      code: `var decisions = new (string Group, int Applied, int Approved)[]
{
    ("city applicants", 200, 120),
    ("village applicants", 100, 33),
};

double best = decisions.Max(d => 100.0 * d.Approved / d.Applied);

foreach (var d in decisions)
{
    double rate = 100.0 * d.Approved / d.Applied;
    string flag = best - rate > 10 ? "  <- investigate" : "";
    Console.WriteLine($"{d.Group}: {rate:0}% approved{flag}");
}`,
      output: `city applicants: 60% approved
village applicants: 33% approved  <- investigate`,
    },
    { type: 'h', text: { en: 'Example 3: Send less data', gu: 'ઉદાહરણ 3: ઓછો data મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'To sort a support ticket, the model needs the message, not the whole customer record.',
        gu: 'Support ticket ગોઠવવા model ને message જોઈએ, customer નો આખો record નહીં.',
      },
    },
    {
      type: 'code',
      code: `var record = new Dictionary<string, string>
{
    ["ticketId"] = "T-31",
    ["name"] = "Sample Person",
    ["phone"] = "PHONE_HERE",
    ["address"] = "ADDRESS_HERE",
    ["message"] = "The invoice total looks wrong",
};

string[] needed = { "ticketId", "message" };

var payload = record.Where(field => needed.Contains(field.Key));

foreach (var field in payload)
{
    Console.WriteLine($"{field.Key} = {field.Value}");
}`,
      output: `ticketId = T-31
message = The invoice total looks wrong`,
    },
    { type: 'h', text: { en: 'Example 4: Write a system card', gu: 'ઉદાહરણ 4: System card લખો' } },
    {
      type: 'p',
      text: {
        en: 'A one page note tells others what the system is for and where it must not be used.',
        gu: 'એક પાનાની નોંધ બીજાને કહે છે કે system શેના માટે છે અને ક્યાં ન વાપરવી.',
      },
    },
    {
      type: 'code',
      code: `name: Ticket sorter
owner: Support team lead
purpose: Suggest a category for new support tickets
not_for: Refund decisions, ranking staff, judging customers
data_used: Ticket text only, deleted after 90 days
tested_on: 300 tickets in English and Gujarati
known_limits: Weak on very short or mixed-language messages
human_check: Staff can change every category
report_problems_to: support-lead@example.com
review_date: every 6 months`,
    },
    { type: 'h', text: { en: 'Example 5: People decide the hard cases', gu: 'ઉદાહરણ 5: અઘરા નિર્ણય માણસ લે' } },
    {
      type: 'p',
      text: {
        en: 'The model only suggests. A rejection, or a low confidence score, goes to a person, and each route is recorded with a reason.',
        gu: 'Model ફક્ત સૂચન કરે છે. Rejection કે ઓછો confidence score માણસ પાસે જાય છે, અને દરેક રસ્તો કારણ સાથે નોંધાય છે.',
      },
    },
    {
      type: 'code',
      code: `var suggestions = new (string Id, string Suggestion, double Confidence)[]
{
    ("L-1", "approve", 0.95),
    ("L-2", "reject", 0.99),
    ("L-3", "approve", 0.55),
};

foreach (var s in suggestions)
{
    string reason = s.Suggestion == "reject" ? "rejections need a person"
        : s.Confidence < 0.8 ? "low confidence"
        : "";

    Console.WriteLine(reason == ""
        ? $"{s.Id}: auto approved"
        : $"{s.Id}: human review ({reason})");
}`,
      output: `L-1: auto approved
L-2: human review (rejections need a person)
L-3: human review (low confidence)`,
    },
    {
      type: 'tip',
      text: {
        en: 'Before building, write down one sentence: "If this is wrong, the person who suffers is ..., and they can fix it by ...".',
        gu: 'બનાવતાં પહેલાં એક વાક્ય લખો: "આ ખોટું પડે તો નુકસાન ... ને થશે, અને તે ... થી સુધારાવી શકે."',
      },
    },
  ],
  questions: [],
};

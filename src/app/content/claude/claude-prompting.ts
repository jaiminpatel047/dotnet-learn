import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'claude-prompting',
  title: { en: 'Writing clear requests', gu: 'સ્પષ્ટ વિનંતી લખવી' },
  summary: { en: 'Context, goal, constraints and examples turn a weak prompt into a useful one.', gu: 'Context, goal, constraints અને examples નબળા prompt ને ઉપયોગી બનાવે છે.' },
  difficulty: 'Easy',
  minutes: 16,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **prompt** is the request you write to Claude. **Prompting** means writing that request so clearly that a person who knows nothing about your situation could do the task well.',
        gu: '**Prompt** એટલે Claude ને લખેલી તમારી વિનંતી. **Prompting** એટલે વિનંતી એટલી સ્પષ્ટ લખવી કે તમારી પરિસ્થિતિ વિશે કંઈ ન જાણનાર વ્યક્તિ પણ કામ સારી રીતે કરી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Claude cannot see your screen, your meeting or your head. When information is missing, it has to guess, and a guess gives you a general answer that you then correct again and again.',
        gu: 'Claude ને તમારી screen, તમારી meeting કે તમારા મનની વાત દેખાતી નથી. માહિતી ખૂટે ત્યારે તેણે અનુમાન કરવું પડે, અને અનુમાનથી સામાન્ય જવાબ મળે જે તમારે વારંવાર સુધારવો પડે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Tell a tailor only "make a shirt" and you get some shirt. Give the size, the cloth, the occasion and a photo of the style you like, and you get your shirt.',
        gu: 'દરજીને ફક્ત "શર્ટ સીવો" કહો તો કોઈ પણ શર્ટ મળે. માપ, કાપડ, પ્રસંગ અને ગમતી style નો ફોટો આપો તો તમારું શર્ટ મળે.',
      },
    },
    { type: 'h', text: { en: 'The four parts', gu: 'ચાર ભાગ' } },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'It answers', gu: 'કયા પ્રશ્નનો જવાબ' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: 'Context', gu: 'Context' }, { en: 'What is the situation?', gu: 'પરિસ્થિતિ શું છે?' }, { en: 'A billing screen for a small shop.', gu: 'નાની દુકાનની billing screen.' }],
        [{ en: 'Goal', gu: 'Goal' }, { en: 'What do you want, and why?', gu: 'શું જોઈએ છે, અને કેમ?' }, { en: 'Add a discount so staff can close festival sales.', gu: 'Discount ઉમેરો જેથી staff તહેવારનું વેચાણ કરી શકે.' }],
        [{ en: 'Constraints', gu: 'Constraints' }, { en: 'What limits must be kept?', gu: 'કઈ મર્યાદા પાળવાની?' }, { en: '.NET 8, no new packages.', gu: '.NET 8, કોઈ નવું package નહીં.' }],
        [{ en: 'Examples', gu: 'Examples' }, { en: 'What does a good result look like?', gu: 'સારું પરિણામ કેવું દેખાય?' }, { en: '1000 with 10% gives 900.', gu: '1000 પર 10% એટલે 900.' }],
      ],
    },
    { type: 'h', text: { en: 'How to use it', gu: 'કેવી રીતે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Say what you **want**, not only what you do not want.', gu: 'ફક્ત શું નથી જોઈતું એ નહીં, શું **જોઈએ** છે તે કહો.' },
        { en: 'Give the **reason** for a rule. "Short, because it is read on a phone" works better than just "short".', gu: 'નિયમનું **કારણ** આપો. ફક્ત "ટૂંકું" કરતાં "phone પર વંચાશે એટલે ટૂંકું" વધુ સારું કામ કરે.' },
        { en: 'Paste the real thing: the real error, the real code, the real data shape.', gu: 'અસલી વસ્તુ paste કરો: અસલી error, અસલી code, data નો અસલી આકાર.' },
        { en: 'Put long pasted text between named tags such as `<error>` and `</error>`, so it is clear where it starts and ends.', gu: 'લાંબું paste કરેલું text `<error>` અને `</error>` જેવા tags વચ્ચે મૂકો, જેથી શરૂઆત અને અંત સ્પષ્ટ રહે.' },
        { en: 'Ask for the **format** you need: a table, steps, only code.', gu: 'જોઈતો **format** કહો: table, steps કે ફક્ત code.' },
        { en: 'Treat it as a conversation. Read the reply and say exactly what to change.', gu: 'તેને વાતચીત ગણો. જવાબ વાંચો અને બરાબર શું બદલવું તે કહો.' },
      ],
    },
    { type: 'h', text: { en: 'When it matters most', gu: 'ક્યારે સૌથી વધુ મહત્વનું' } },
    {
      type: 'p',
      text: {
        en: 'A quick fact question can be one line. Spend more words when the task has hidden rules, when the result goes to real users, or when you will reuse the same prompt many times.',
        gu: 'ઝડપી હકીકતનો પ્રશ્ન એક line માં ચાલે. કામમાં છૂપા નિયમો હોય, પરિણામ ખરા users પાસે જવાનું હોય, કે એ જ prompt વારંવાર વાપરવાનો હોય ત્યારે વધુ લખો.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: '"Fix this" with no description of what is wrong.', gu: 'શું ખોટું છે તે કહ્યા વગર "આ સુધારો".' },
        { en: 'Asking for five unrelated things in one message.', gu: 'એક message માં પાંચ અલગ અલગ કામ માંગવાં.' },
        { en: 'Giving only one example, so Claude copies it too closely.', gu: 'એક જ example આપવું, જેથી Claude તેની બહુ નજીકની નકલ કરે.' },
        { en: 'Writing in capital letters to force a rule, in place of explaining why it matters.', gu: 'નિયમ કેમ મહત્વનો છે તે સમજાવવાને બદલે capital letters માં દબાણ કરવું.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A good test: send your prompt in your mind to a new team member. If they would come back with questions, put those answers in the prompt.',
        gu: 'એક સારી કસોટી: તમારો prompt મનમાં નવા team member ને આપો. તે પ્રશ્નો પૂછે એવું હોય તો એ જવાબો prompt માં લખો.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Vague to clear', gu: 'ઉદાહરણ 1: અસ્પષ્ટથી સ્પષ્ટ' } },
    {
      type: 'p',
      text: {
        en: 'Compare these two requests for the same need.',
        gu: 'એક જ જરૂરિયાત માટેની આ બે વિનંતીઓ સરખાવો.',
      },
    },
    {
      type: 'code',
      code: `Weak:
Write code for a date.

Clear:
Write a C# method that takes a date of birth (DateOnly)
and returns the age in completed years.
Handle a birthday that has not happened yet this year.`,
    },
    {
      type: 'p',
      text: {
        en: 'The second one names the input, the output and the tricky case.',
        gu: 'બીજી વિનંતીમાં input, output અને ગૂંચવણવાળો કિસ્સો લખેલો છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Add context', gu: 'ઉદાહરણ 2: Context ઉમેરો' } },
    {
      type: 'p',
      text: {
        en: 'Context tells Claude who the answer is for, so it chooses the right depth.',
        gu: 'Context થી Claude ને ખબર પડે છે કે જવાબ કોના માટે છે, એટલે તે યોગ્ય ઊંડાણ પસંદ કરે છે.',
      },
    },
    {
      type: 'code',
      code: `I know Java well but I started C# last week.
I am reading a project that uses properties everywhere.

Explain C# properties by comparing them with Java
getters and setters. One short example of each.`,
    },
    { type: 'h', text: { en: 'Example 3: Constraints and output format', gu: 'ઉદાહરણ 3: Constraints અને output format' } },
    {
      type: 'p',
      text: {
        en: 'Say the limits and the shape of the answer you want back.',
        gu: 'મર્યાદાઓ અને કેવા આકારનો જવાબ જોઈએ તે કહો.',
      },
    },
    {
      type: 'code',
      code: `I need to export about 500 orders to a CSV file
in a .NET 8 web API.

Constraints:
- Do not add NuGet packages, because our company must approve each one.
- Customer names can contain commas and quotes.

Answer with the method first, then at most 3 bullet points
about what could go wrong.`,
    },
    {
      type: 'p',
      text: {
        en: 'The reason "our company must approve each one" stops Claude from suggesting a library in another form.',
        gu: '"company ને દરેક package approve કરવું પડે" એ કારણ Claude ને બીજી કોઈ રીતે library સૂચવતાં પણ રોકે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Show examples', gu: 'ઉદાહરણ 4: Examples બતાવો' } },
    {
      type: 'p',
      text: {
        en: 'Examples teach a style or a rule faster than a long description. Give a few different ones.',
        gu: 'લાંબા વર્ણન કરતાં examples style કે નિયમ ઝડપથી શીખવે છે. થોડાં જુદાં જુદાં આપો.',
      },
    },
    {
      type: 'code',
      code: `Label each support message as BILLING, LOGIN or OTHER.
Reply with the label only.

<examples>
"I was charged twice this month" -> BILLING
"The reset password mail never arrives" -> LOGIN
"Do you have a dark theme?" -> OTHER
</examples>

Message: "My card was declined but money left my account"`,
    },
    {
      type: 'p',
      text: {
        en: 'A sample reply is `BILLING`. If your program depends on the label, still check that the reply is one of the three words.',
        gu: 'નમૂના તરીકે જવાબ `BILLING` હોય. તમારો program label પર આધાર રાખતો હોય તો પણ ચકાસો કે જવાબ ત્રણમાંથી જ એક શબ્દ છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A complete work request', gu: 'ઉદાહરણ 5: કામની પૂરી વિનંતી' } },
    {
      type: 'p',
      text: {
        en: 'All four parts together, for a realistic task.',
        gu: 'વાસ્તવિક કામ માટે ચારેય ભાગ સાથે.',
      },
    },
    {
      type: 'code',
      code: `<context>
Billing screen of a small shop. ASP.NET Core API, C#.
Money is stored as decimal.
</context>

<goal>
Add a discount to an invoice so that staff can run festival offers.
</goal>

<constraints>
- Discount is a percentage from 0 to 50.
- Round the final amount to 2 decimals.
- Do not change the database yet.
</constraints>

<examples>
1000.00 with 10 gives 900.00
199.99 with 0 gives 199.99
1000.00 with 60 is rejected
</examples>

If a rule is unclear, ask me before writing code.`,
    },
    {
      type: 'p',
      text: {
        en: 'The last line matters. It invites a question in place of a silent guess. The examples also become your first tests.',
        gu: 'છેલ્લી line મહત્વની છે. તે ચૂપચાપ અનુમાનને બદલે પ્રશ્ન પૂછવાનું આમંત્રણ આપે છે. આ examples તમારા પહેલા tests પણ બને છે.',
      },
    },
  ],
  questions: [],
};

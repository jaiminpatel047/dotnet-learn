import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'bp-choosing',
  title: { en: 'Choosing the Right Pattern', gu: 'સાચો Pattern પસંદ કરવો' },
  summary: { en: 'Knowing when to use each pattern matters more than memorizing diagrams.', gu: 'Diagrams યાદ રાખવા કરતાં દરેક pattern ક્યારે વાપરવો તે જાણવું વધુ મહત્વનું છે.' },
  difficulty: 'Medium',
  minutes: 12,
  blocks: [
    { type: 'h', text: { en: 'Start from the problem', gu: 'સમસ્યાથી શરૂ કરો' } },
    {
      type: 'p',
      text: {
        en: 'Every pattern solves one problem and adds new costs. In design reviews and interviews, first name the **problem**, then pick the pattern, then say what it **costs**.',
        gu: 'દરેક pattern એક સમસ્યા ઉકેલે છે અને નવા ખર્ચ ઉમેરે છે. Design reviews અને interviews માં પહેલાં **સમસ્યા** કહો, પછી pattern પસંદ કરો, પછી તેનો **ખર્ચ** કહો.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Problem', gu: 'સમસ્યા' },
        { en: 'Pattern', gu: 'Pattern' },
        { en: 'Main cost', gu: 'મુખ્ય ખર્ચ' },
      ],
      rows: [
        [{ en: 'Teams block each other, one part needs much more scale', gu: 'Teams એકબીજાને રોકે, એક ભાગને ઘણું વધુ scale જોઈએ' }, { en: 'Microservices', gu: 'Microservices' }, { en: 'Network failures, operations work', gu: 'Network failures, operations નું કામ' }],
        [{ en: 'Many services must react to one change', gu: 'એક ફેરફાર પર ઘણી services એ react કરવું પડે' }, { en: 'Event Driven', gu: 'Event Driven' }, { en: 'Duplicates, harder to follow the flow', gu: 'Duplicates, flow સમજવો અઘરો' }],
        [{ en: 'Reads and writes need very different shapes or scale', gu: 'Reads અને writes ને ખૂબ અલગ સ્વરૂપ કે scale જોઈએ' }, { en: 'CQRS', gu: 'CQRS' }, { en: 'Two models, reads can be stale', gu: 'બે models, reads જૂના હોઈ શકે' }],
        [{ en: 'One business action changes data in several services', gu: 'એક business action ઘણી services માં data બદલે' }, { en: 'Saga', gu: 'Saga' }, { en: 'Compensation logic, no isolation', gu: 'Compensation logic, isolation નહીં' }],
        [{ en: 'A slow dependency can freeze your service', gu: 'ધીમી dependency તમારી service ને અટકાવી શકે' }, { en: 'Circuit Breaker', gu: 'Circuit Breaker' }, { en: 'Tuning limits, designing fallbacks', gu: 'Limits ગોઠવવા, fallbacks design કરવા' }],
      ],
    },
    { type: 'h', text: { en: 'How they work together', gu: 'તે સાથે કેવી રીતે કામ કરે છે' } },
    {
      type: 'p',
      text: {
        en: 'In a real shop backend, the five patterns often appear in one flow:',
        gu: 'સાચા shop backend માં પાંચેય patterns ઘણી વાર એક જ flow માં દેખાય છે:',
      },
    },
    {
      type: 'code',
      code: `Customer places an order
  │
  v
[Order service]  ── microservice with its own database
  │  publishes OrderPlaced                     (event driven)
  v
[Saga orchestrator]
  ├─ Stock service:    reserve   / release     (saga steps)
  ├─ Payment service:  charge    / refund
  │     └─ call to bank goes through a circuit breaker
  └─ Shipping service: book      / cancel
  │
  v  publishes OrderCompleted
[Order history view]  ── read model for "My orders" page (CQRS)`,
    },
    { type: 'h', text: { en: 'Questions to ask before choosing', gu: 'પસંદ કરતાં પહેલાં પૂછવાના પ્રશ્નો' } },
    {
      type: 'list',
      items: [
        { en: 'Does the caller need the answer **now**, or can it happen a moment later?', gu: 'Caller ને જવાબ **હમણાં** જોઈએ, કે થોડી વાર પછી ચાલે?' },
        { en: 'Can the user accept data that is a few seconds old?', gu: 'User થોડી seconds જૂનો data સ્વીકારી શકે?' },
        { en: 'If step 3 fails, how do we undo steps 1 and 2 in business terms?', gu: 'Step 3 fail થાય, તો steps 1 અને 2 ને business ની ભાષામાં કેવી રીતે પાછા ફેરવીશું?' },
        { en: 'What should the user see when a dependency is down?', gu: 'Dependency બંધ હોય ત્યારે user ને શું દેખાવું જોઈએ?' },
        { en: 'Is the team big enough to run many services, pipelines and dashboards?', gu: 'શું team એટલી મોટી છે કે ઘણી services, pipelines અને dashboards ચલાવી શકે?' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using all five patterns in a small app "because big companies do it".', gu: '"મોટી કંપનીઓ કરે છે" એટલે નાની app માં પાંચેય patterns વાપરવા.' },
        { en: 'Splitting into microservices but sharing one database, which keeps all the coupling and adds network calls.', gu: 'Microservices માં વહેંચવું પણ એક જ database share કરવો, જેથી બધું coupling રહે અને network calls વધે.' },
        { en: 'Adding events and sagas without tracing, so nobody can tell where an order got stuck.', gu: 'Tracing વગર events અને sagas ઉમેરવા, જેથી order ક્યાં અટક્યો તે કોઈ કહી ન શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'A good answer in one sentence: "I would use **X** because of **this problem**, accept **this cost**, and handle it with **this technique**."',
        gu: 'એક વાક્યમાં સારો જવાબ: "હું **આ સમસ્યા** ને કારણે **X** વાપરીશ, **આ ખર્ચ** સ્વીકારીશ, અને તેને **આ technique** થી સંભાળીશ."',
      },
    },
  ],
  questions: [],
};

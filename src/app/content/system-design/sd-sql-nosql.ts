import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sd-sql-nosql',
  title: { en: 'SQL vs NoSQL', gu: 'SQL કે NoSQL' },
  summary: { en: 'Choose a database by looking at your data shape, your queries and how much consistency you need.', gu: 'તમારા data નો આકાર, તમારી queries અને કેટલી consistency જોઈએ તે જોઈને database પસંદ કરો.' },
  difficulty: 'Medium',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What they are', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **SQL** (relational) database keeps data in tables with a fixed set of columns and links them with keys. **NoSQL** is a family of databases that store data in other shapes, such as documents, key-value pairs, wide columns or graphs.',
        gu: '**SQL** (relational) database data ને નક્કી columns વાળા tables માં રાખે છે અને keys થી જોડે છે. **NoSQL** એ databases નો પરિવાર છે જે data ને બીજા આકારમાં રાખે છે, જેમ કે documents, key-value જોડી, wide columns કે graph.',
      },
    },
    { type: 'h', text: { en: 'Why the choice matters', gu: 'પસંદગી કેમ મહત્ત્વની છે' } },
    {
      type: 'p',
      text: {
        en: 'The database is the hardest part of a system to replace. A good fit makes common queries cheap; a bad fit makes you write the missing features in application code.',
        gu: 'System માં database બદલવું સૌથી અઘરું છે. યોગ્ય database સામાન્ય queries ને સસ્તી બનાવે છે; ખોટી પસંદગી ખૂટતી સુવિધાઓ તમારી પાસે application code માં લખાવે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'SQL is like an accountant\'s register: fixed columns and every entry checked. A document database is like a file folder per customer: everything about one customer is together, and two folders may look different.',
        gu: 'SQL એ હિસાબનીશના રજિસ્ટર જેવું છે: નક્કી ખાનાં અને દરેક entry ચકાસેલી. Document database એ દરેક ગ્રાહકની અલગ file જેવું છે: એક ગ્રાહકનું બધું સાથે હોય છે, અને બે files અલગ દેખાઈ શકે.',
      },
    },
    { type: 'h', text: { en: 'The families', gu: 'પ્રકારો' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'પ્રકાર' },
        { en: 'Examples', gu: 'ઉદાહરણ' },
        { en: 'Good for', gu: 'શેના માટે સારું' },
      ],
      rows: [
        [{ en: 'Relational', gu: 'Relational' }, { en: 'SQL Server, PostgreSQL, MySQL', gu: 'SQL Server, PostgreSQL, MySQL' }, { en: 'Orders, money, reports with many joins.', gu: 'Orders, પૈસા, ઘણા joins વાળા reports.' }],
        [{ en: 'Document', gu: 'Document' }, { en: 'MongoDB, Cosmos DB', gu: 'MongoDB, Cosmos DB' }, { en: 'Catalogs and profiles with varying fields.', gu: 'અલગ અલગ fields વાળા catalog અને profile.' }],
        [{ en: 'Key-value', gu: 'Key-value' }, { en: 'Redis, DynamoDB', gu: 'Redis, DynamoDB' }, { en: 'Sessions, carts, cache.', gu: 'Sessions, cart, cache.' }],
        [{ en: 'Wide column', gu: 'Wide column' }, { en: 'Cassandra', gu: 'Cassandra' }, { en: 'Huge write volume, such as sensor readings.', gu: 'અઢળક writes, જેમ કે sensor readings.' }],
        [{ en: 'Graph', gu: 'Graph' }, { en: 'Neo4j', gu: 'Neo4j' }, { en: 'Friends, recommendations.', gu: 'મિત્રો, સૂચનો (recommendations).' }],
      ],
    },
    { type: 'h', text: { en: 'How to decide', gu: 'નિર્ણય કેવી રીતે લેવો' } },
    {
      type: 'list',
      items: [
        { en: 'List the **queries** you must answer first. In NoSQL the design follows the queries.', gu: 'પહેલાં કઈ **queries** ના જવાબ આપવાના છે તે લખો. NoSQL માં design queries પ્રમાણે થાય છે.' },
        { en: 'If several records must change together or not at all, a relational database is the easy choice. Some NoSQL databases also offer transactions, often with limits.', gu: 'ઘણા records કાં સાથે બદલાય કાં બિલકુલ નહીં તેવું જોઈએ તો relational database સહેલી પસંદગી છે. અમુક NoSQL databases પણ transactions આપે છે, ઘણી વાર મર્યાદા સાથે.' },
        { en: 'If one server cannot hold the data or the writes, many NoSQL databases spread data across servers more easily.', gu: 'એક server data કે writes ન સંભાળી શકે તો ઘણા NoSQL databases data ને servers વચ્ચે સહેલાઈથી વહેંચે છે.' },
        { en: 'When unsure, start with a relational database. It handles more load than most beginners expect.', gu: 'ખાતરી ન હોય તો relational database થી શરૂ કરો. શરૂઆત કરનારા ધારે તેના કરતાં તે ઘણો વધુ load સંભાળે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking NoSQL means "no structure". The structure moves into your code, and you must still manage old shapes.', gu: 'NoSQL એટલે "કોઈ માળખું નહીં" એમ માનવું. માળખું તમારા code માં જાય છે અને જૂના આકાર તો સંભાળવા જ પડે.' },
        { en: 'Saying SQL cannot scale. Indexes, caching and read replicas take it very far.', gu: 'SQL scale ન થાય એમ કહેવું. Indexes, caching અને read replicas થી તે ઘણું આગળ જાય છે.' },
        { en: 'Copying a table design into a document database and then joining in application code.', gu: 'Table નું design document database માં copy કરવું અને પછી application code માં join કરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Relational tables and a join', gu: 'ઉદાહરણ 1: Relational tables અને join' } },
    {
      type: 'p',
      text: {
        en: 'The customer name is stored once. Orders point to it with a foreign key.',
        gu: 'ગ્રાહકનું નામ એક જ વાર સચવાય છે. Orders foreign key થી તેની તરફ ઇશારો કરે છે.',
      },
    },
    {
      type: 'code',
      code: `CREATE TABLE Customers (
    Id   INT PRIMARY KEY,
    Name NVARCHAR(100) NOT NULL
);

CREATE TABLE Orders (
    Id         INT PRIMARY KEY,
    CustomerId INT NOT NULL REFERENCES Customers(Id),
    Amount     DECIMAL(10, 2) NOT NULL
);

SELECT c.Name, o.Id, o.Amount
FROM Orders o
JOIN Customers c ON c.Id = o.CustomerId
WHERE c.Id = 1;`,
    },
    { type: 'h', text: { en: 'Example 2: The same data as a document', gu: 'ઉદાહરણ 2: એ જ data document તરીકે' } },
    {
      type: 'p',
      text: {
        en: 'One read brings the customer and the recent orders together. No join is needed.',
        gu: 'એક જ read માં ગ્રાહક અને તાજા orders સાથે આવે છે. Join ની જરૂર નથી.',
      },
    },
    {
      type: 'code',
      code: `{
  "_id": "customer-1",
  "name": "Asha",
  "contact": { "email": "asha@example.com" },
  "recentOrders": [
    { "orderId": 101, "amount": 450 },
    { "orderId": 102, "amount": 1200 }
  ]
}`,
    },
    {
      type: 'p',
      text: {
        en: 'Do not put a list that grows forever inside one document. Documents have size limits, so old orders belong in their own collection.',
        gu: 'કાયમ વધતી જતી યાદી એક document માં ન મૂકો. Document ના કદની મર્યાદા હોય છે, એટલે જૂના orders અલગ collection માં રાખવા.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Key-value for a shopping cart', gu: 'ઉદાહરણ 3: Shopping cart માટે key-value' } },
    {
      type: 'p',
      text: {
        en: 'You always know the key, so no search is needed. These are Redis commands with sample replies.',
        gu: 'Key હંમેશા ખબર હોય છે, એટલે શોધવાની જરૂર નથી. આ Redis commands અને નમૂનાના જવાબ છે.',
      },
    },
    {
      type: 'code',
      code: `> HSET cart:user42 book:7 1 pen:3 5
(integer) 2
> HINCRBY cart:user42 pen:3 2
(integer) 7
> EXPIRE cart:user42 86400
(integer) 1`,
    },
    {
      type: 'p',
      text: {
        en: 'It is very fast, but you cannot easily ask "which carts contain book 7?". That question was not designed for.',
        gu: 'આ ખૂબ ઝડપી છે, પણ "કયા carts માં book 7 છે?" એમ સહેલાઈથી પૂછી શકાતું નથી. એ પ્રશ્ન માટે design થયું જ નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: The cost of copying data', gu: 'ઉદાહરણ 4: Data ની copy ની કિંમત' } },
    {
      type: 'p',
      text: {
        en: 'Copying the customer name into every order makes reading easy. Now rename the customer in both designs and count the writes.',
        gu: 'દરેક order માં ગ્રાહકનું નામ copy કરવાથી વાંચવું સહેલું થાય છે. હવે બંને design માં ગ્રાહકનું નામ બદલો અને writes ગણો.',
      },
    },
    {
      type: 'code',
      code: `var customers = new Dictionary<int, string> { [1] = "Asha" };
var normalized = new[] { (Id: 101, CustomerId: 1), (Id: 102, CustomerId: 1), (Id: 103, CustomerId: 1) };
string[] copiedNames = { "Asha", "Asha", "Asha" };

customers[1] = "Asha Patel";
Console.WriteLine("Normalized writes: 1");

int writes = 0;
for (int i = 0; i < copiedNames.Length; i++)
{
    copiedNames[i] = "Asha Patel";
    writes++;
}
Console.WriteLine($"Copied writes: {writes}");

foreach (var order in normalized)
{
    Console.WriteLine($"{order.Id}: {customers[order.CustomerId]}");
}`,
      output: `Normalized writes: 1
Copied writes: 3
101: Asha Patel
102: Asha Patel
103: Asha Patel`,
    },
    {
      type: 'p',
      text: {
        en: 'Copying trades cheaper reads for costlier writes. It is a good trade when data is read often and changed rarely.',
        gu: 'Copy કરવાથી reads સસ્તા અને writes મોંઘા થાય છે. Data વારંવાર વંચાય અને ભાગ્યે જ બદલાય ત્યારે આ સારો સોદો છે.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Using both in one system', gu: 'ઉદાહરણ 5: એક system માં બંને' } },
    {
      type: 'p',
      text: {
        en: 'Large systems often pick a store per job. This is called **polyglot persistence**.',
        gu: 'મોટી systems ઘણી વાર દરેક કામ માટે અલગ store પસંદ કરે છે. આને **polyglot persistence** કહે છે.',
      },
    },
    {
      type: 'code',
      code: `Online shop

  Orders, payments, stock  ---> SQL database      (source of truth)
  Product catalog          ---> Document database (different fields per product)
  Cart and login session   ---> Redis             (fast, expires by itself)
  Product search           ---> Search engine     (copy built from the catalog)`,
    },
    {
      type: 'list',
      items: [
        { en: 'Name one **source of truth** for each piece of data. The other copies can be rebuilt from it.', gu: 'દરેક data માટે એક **source of truth** નક્કી કરો. બીજી copies તેમાંથી ફરી બનાવી શકાય.' },
        { en: 'Every extra store needs backup, monitoring and someone who knows it.', gu: 'દરેક વધારાના store ને backup, monitoring અને તેને જાણનાર વ્યક્તિ જોઈએ.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Do not answer "SQL or NoSQL?" with a brand name. First say what is read, what is written, how much and how correct it must be.',
        gu: '"SQL કે NoSQL?" નો જવાબ કોઈ brand ના નામથી ન આપો. પહેલાં કહો કે શું વંચાય છે, શું લખાય છે, કેટલું, અને કેટલું ચોક્કસ હોવું જોઈએ.',
      },
    },
  ],
  questions: [],
};

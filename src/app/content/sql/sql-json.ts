import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-json',
  title: { en: 'JSON in SQL Server', gu: 'SQL Server માં JSON' },
  summary: {
    en: 'Turn rows into JSON, turn JSON into rows, and read or change values with FOR JSON, OPENJSON, JSON_VALUE, JSON_QUERY and JSON_MODIFY.',
    gu: 'Rows ને JSON બનાવો, JSON ને rows બનાવો, અને FOR JSON, OPENJSON, JSON_VALUE, JSON_QUERY અને JSON_MODIFY થી values વાંચો કે બદલો.',
  },
  difficulty: 'Medium',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**JSON** is a text format made of objects `{ }` with names and values, and arrays `[ ]` with a list of items. Web and mobile apps send data in this form. SQL Server can read, write and change JSON.',
        gu: '**JSON** એક text format છે: નામ અને values વાળા objects `{ }`, અને items ની list વાળા arrays `[ ]`. Web અને mobile apps આ રૂપમાં data મોકલે છે. SQL Server JSON વાંચી, લખી અને બદલી શકે છે.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'In SQL Server 2019 and 2022, JSON is stored in an ordinary `nvarchar(max)` column. SQL Server 2025 also adds a `json` data type. The functions in this lesson work with `nvarchar` text.',
        gu: 'SQL Server 2019 અને 2022 માં JSON સામાન્ય `nvarchar(max)` column માં સચવાય છે. SQL Server 2025 માં `json` data type પણ છે. આ lesson નાં functions `nvarchar` text સાથે ચાલે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'list',
      items: [
        { en: 'An API can get ready-made JSON from one query.', gu: 'API એક જ query થી તૈયાર JSON મેળવી શકે.' },
        { en: 'A whole list can be sent to the database in one parameter and inserted together.', gu: 'આખી list એક parameter માં database ને મોકલી એકસાથે insert કરી શકાય.' },
        { en: 'Some data has different fields for each item, such as product details. JSON holds it without hundreds of columns.', gu: 'અમુક data માં દરેક item ના જુદા fields હોય, જેમ કે product ની વિગતો. JSON સેંકડો columns વગર તે સાચવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A table is a filing cabinet with fixed drawers. JSON is a packed parcel with a list inside. It is easy to send, but to sort the things you must open it and put them in drawers.',
        gu: 'Table નક્કી ખાનાં વાળું કબાટ છે. JSON અંદર યાદી વાળું પેક કરેલું parcel છે. મોકલવું સહેલું, પણ વસ્તુઓ ગોઠવવા તેને ખોલીને ખાનાંમાં મૂકવી પડે.',
      },
    },
    { type: 'h', text: { en: 'The tools', gu: 'સાધનો' } },
    {
      type: 'table',
      head: [
        { en: 'Tool', gu: 'સાધન' },
        { en: 'What it does', gu: 'શું કરે' },
      ],
      rows: [
        [{ en: 'FOR JSON PATH', gu: 'FOR JSON PATH' }, { en: 'Rows to JSON.', gu: 'Rows માંથી JSON.' }],
        [{ en: 'OPENJSON', gu: 'OPENJSON' }, { en: 'JSON to rows.', gu: 'JSON માંથી rows.' }],
        [{ en: 'JSON_VALUE', gu: 'JSON_VALUE' }, { en: 'Reads one simple value (text or number).', gu: 'એક સાદી value (text કે number) વાંચે.' }],
        [{ en: 'JSON_QUERY', gu: 'JSON_QUERY' }, { en: 'Reads an object or an array.', gu: 'Object કે array વાંચે.' }],
        [{ en: 'JSON_MODIFY', gu: 'JSON_MODIFY' }, { en: 'Returns the JSON with one change.', gu: 'એક ફેરફાર સાથેનું JSON પાછું આપે.' }],
        [{ en: 'ISJSON', gu: 'ISJSON' }, { en: 'Returns 1 if the text is valid JSON.', gu: 'Text સાચું JSON હોય તો 1 આપે.' }],
      ],
    },
    { type: 'h', text: { en: 'Paths', gu: 'Paths' } },
    {
      type: 'p',
      text: {
        en: 'A **path** points to a place in JSON. `$` means the whole document, `$.name` a property, `$.address.city` a property inside an object and `$.marks[0]` the first item of an array. Names in paths are **case sensitive**.',
        gu: '**Path** JSON માં એક જગ્યા બતાવે છે. `$` એટલે આખું document, `$.name` એક property, `$.address.city` object ની અંદરની property અને `$.marks[0]` array ની પહેલી item. Path માં નામ **case sensitive** છે.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use normal columns for data you search, join, sum or protect with rules. Use JSON for data that is exchanged with applications or that varies from row to row.',
        gu: 'જે data તમે શોધો, join કરો, સરવાળો કરો કે નિયમોથી બચાવો તે માટે સામાન્ય columns વાપરો. Applications સાથે આપ-લે થતા કે row પ્રમાણે બદલાતા data માટે JSON.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `JSON_VALUE` for an object or array. It returns `NULL`; use `JSON_QUERY`.', gu: 'Object કે array માટે `JSON_VALUE` વાપરવું. તે `NULL` આપે છે; `JSON_QUERY` વાપરો.' },
        { en: 'Writing `$.City` when the name is `city`. You get `NULL` without an error.', gu: 'નામ `city` હોય ત્યારે `$.City` લખવું. Error વગર `NULL` મળે છે.' },
        { en: 'Forgetting that `JSON_VALUE` returns text. Use `CAST` before comparing numbers.', gu: '`JSON_VALUE` text આપે છે તે ભૂલવું. Numbers સરખાવતા પહેલાં `CAST` કરો.' },
        { en: 'Putting the whole database design into one JSON column.', gu: 'આખું database design એક JSON column માં ભરી દેવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Read values from JSON', gu: 'ઉદાહરણ 1: JSON માંથી values વાંચો' } },
    {
      type: 'p',
      text: {
        en: 'One student is stored in a variable. See the difference between `JSON_VALUE` and `JSON_QUERY`.',
        gu: 'એક વિદ્યાર્થી variable માં છે. `JSON_VALUE` અને `JSON_QUERY` નો ફરક જુઓ.',
      },
    },
    {
      type: 'code',
      code: `DECLARE @student nvarchar(max) =
    N'{"name":"Asha","address":{"city":"Surat"},"marks":[88,92]}';

SELECT ISJSON(@student)                      AS Valid,
       JSON_VALUE(@student, '$.name')         AS Name,
       JSON_VALUE(@student, '$.address.city') AS City,
       JSON_VALUE(@student, '$.marks[1]')     AS SecondMark;

SELECT JSON_QUERY(@student, '$.marks') AS ByQuery,
       JSON_VALUE(@student, '$.marks') AS ByValue;`,
      output: `Valid Name City  SecondMark
1     Asha Surat 92

ByQuery ByValue
[88,92] NULL`,
    },
    { type: 'h', text: { en: 'Example 2: Turn rows into JSON', gu: 'ઉદાહરણ 2: Rows ને JSON બનાવો' } },
    {
      type: 'p',
      text: {
        en: '`FOR JSON PATH` makes one object per row. A dot in the column name creates a nested object.',
        gu: '`FOR JSON PATH` row દીઠ એક object બનાવે છે. Column ના નામમાં dot nested object બનાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Shops;

CREATE TABLE Shops (Id int PRIMARY KEY, Name varchar(30), City varchar(30), Pin char(6));
INSERT INTO Shops VALUES
(1, 'Patel Stores', 'Rajkot', '360001'),
(2, 'Shah Mart',    'Surat',  '395001');

SELECT
(
    SELECT Id   AS id,
           Name AS name,
           City AS [address.city],
           Pin  AS [address.pin]
    FROM Shops
    ORDER BY Id
    FOR JSON PATH, ROOT('shops')
) AS Result;`,
      output: `Result
{"shops":[{"id":1,"name":"Patel Stores","address":{"city":"Rajkot","pin":"360001"}},{"id":2,"name":"Shah Mart","address":{"city":"Surat","pin":"395001"}}]}`,
    },
    {
      type: 'p',
      text: {
        en: 'By default a `NULL` column is left out of the object. Add `INCLUDE_NULL_VALUES` to keep it.',
        gu: 'Default રીતે `NULL` column object માંથી બાકાત રહે છે. તેને રાખવા `INCLUDE_NULL_VALUES` ઉમેરો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Insert a JSON list with OPENJSON', gu: 'ઉદાહરણ 3: OPENJSON થી JSON list insert કરો' } },
    {
      type: 'p',
      text: {
        en: 'An application sends many employees in one parameter. The `WITH` part names the columns, their types and their paths.',
        gu: 'Application એક parameter માં ઘણા employees મોકલે છે. `WITH` ભાગ columns, તેમના types અને paths બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Employees;

CREATE TABLE Employees (Id int PRIMARY KEY, Name varchar(30), City varchar(30), Salary int);

DECLARE @list nvarchar(max) = N'[
  {"id":1,"name":"Neha","office":{"city":"Vadodara"},"salary":45000},
  {"id":2,"name":"Imran","office":{"city":"Surat"},"salary":52000},
  {"id":3,"name":"Divya","salary":39000}
]';

INSERT INTO Employees (Id, Name, City, Salary)
SELECT id, name, city, salary
FROM OPENJSON(@list)
WITH
(
    id     int         '$.id',
    name   varchar(30) '$.name',
    city   varchar(30) '$.office.city',
    salary int         '$.salary'
);

SELECT Id, Name, City, Salary FROM Employees ORDER BY Id;`,
      output: `Id Name  City     Salary
1  Neha  Vadodara 45000
2  Imran Surat    52000
3  Divya NULL     39000`,
    },
    { type: 'h', text: { en: 'Example 4: Change JSON with JSON_MODIFY', gu: 'ઉદાહરણ 4: JSON_MODIFY થી JSON બદલો' } },
    {
      type: 'p',
      text: {
        en: 'We change a value, add a new one, add an item to an array and remove a property. Each call makes one change, so we nest them or run several updates.',
        gu: 'આપણે value બદલીએ, નવી ઉમેરીએ, array માં item ઉમેરીએ અને property કાઢીએ. દરેક call એક ફેરફાર કરે છે, એટલે તેમને nest કરીએ કે અનેક updates ચલાવીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Profiles;

CREATE TABLE Profiles
(
    Id   int PRIMARY KEY,
    Info nvarchar(max) NOT NULL CHECK (ISJSON(Info) = 1)
);
INSERT INTO Profiles VALUES (1, N'{"city":"Surat","tags":["new"],"temp":"x"}');

UPDATE Profiles
SET Info = JSON_MODIFY(JSON_MODIFY(Info, '$.city', 'Bhuj'), '$.age', 21)
WHERE Id = 1;

UPDATE Profiles
SET Info = JSON_MODIFY(Info, 'append $.tags', 'paid')
WHERE Id = 1;

UPDATE Profiles
SET Info = JSON_MODIFY(Info, '$.temp', NULL)   -- removes the property
WHERE Id = 1;

SELECT Info FROM Profiles;`,
      output: `Info
{"city":"Bhuj","tags":["new","paid"],"age":21}`,
    },
    {
      type: 'p',
      text: {
        en: 'The `CHECK (ISJSON(Info) = 1)` rule stops broken JSON from ever being saved.',
        gu: '`CHECK (ISJSON(Info) = 1)` નિયમ તૂટેલું JSON કદી save થવા દેતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Orders with items, report and API reply', gu: 'ઉદાહરણ 5: Items વાળા orders, report અને API જવાબ' } },
    {
      type: 'p',
      text: {
        en: 'The items of each order are stored as a JSON array. `CROSS APPLY OPENJSON` turns them into rows for a report. A computed column with an index makes searching by customer fast. Last, we build a nested reply.',
        gu: 'દરેક order ની items JSON array તરીકે સચવાય છે. Report માટે `CROSS APPLY OPENJSON` તેમને rows બનાવે છે. Index વાળો computed column customer પ્રમાણે શોધ ઝડપી બનાવે છે. છેલ્લે nested જવાબ બનાવીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `SET QUOTED_IDENTIFIER ON;   -- already on in SSMS
DROP TABLE IF EXISTS ShopOrders;

CREATE TABLE ShopOrders
(
    Id       int PRIMARY KEY,
    Data     nvarchar(max) NOT NULL CHECK (ISJSON(Data) = 1),
    Customer AS CAST(JSON_VALUE(Data, '$.customer') AS nvarchar(50))
);
CREATE INDEX IX_ShopOrders_Customer ON ShopOrders (Customer);

INSERT INTO ShopOrders (Id, Data) VALUES
(1, N'{"customer":"Asha","items":[{"name":"Pen","qty":10,"price":5},{"name":"Book","qty":2,"price":60}]}'),
(2, N'{"customer":"Ravi","items":[{"name":"Book","qty":1,"price":60}]}');

-- report: one row per product
SELECT i.name, SUM(i.qty) AS Qty, SUM(i.qty * i.price) AS Total
FROM ShopOrders o
CROSS APPLY OPENJSON(o.Data, '$.items')
     WITH (name varchar(20), qty int, price int) AS i
GROUP BY i.name
ORDER BY i.name;

-- API reply for one customer
SELECT
(
    SELECT Id AS orderId,
           Customer AS customer,
           JSON_QUERY(Data, '$.items') AS items
    FROM ShopOrders
    WHERE Customer = N'Asha'
    FOR JSON PATH, WITHOUT_ARRAY_WRAPPER
) AS Reply;`,
      output: `name Qty Total
Book 3   180
Pen  10  50

Reply
{"orderId":1,"customer":"Asha","items":[{"name":"Pen","qty":10,"price":5},{"name":"Book","qty":2,"price":60}]}`,
    },
    {
      type: 'list',
      items: [
        { en: 'Without `JSON_QUERY`, the items would be written as one escaped text instead of a real array.', gu: '`JSON_QUERY` વગર items સાચા array ને બદલે escape થયેલા એક text તરીકે લખાત.' },
        { en: '`WITHOUT_ARRAY_WRAPPER` removes the outer `[ ]`. Use it only when you expect one row.', gu: '`WITHOUT_ARRAY_WRAPPER` બહારના `[ ]` કાઢે છે. એક જ row ની અપેક્ષા હોય ત્યારે જ વાપરો.' },
        { en: 'If you report on the items every day, move them to a real `OrderItems` table.', gu: 'Items પર રોજ report કાઢતા હો તો તેમને સાચા `OrderItems` table માં ખસેડો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'JSON is great at the door of your database, for data coming in and going out. Inside, columns and tables are usually better.',
        gu: 'JSON database ના દરવાજે, આવતા અને જતા data માટે, ઉત્તમ છે. અંદર સામાન્ય રીતે columns અને tables વધુ સારાં.',
      },
    },
  ],
  questions: [],
};

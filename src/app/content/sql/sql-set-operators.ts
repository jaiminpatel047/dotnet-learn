import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-set-operators',
  title: { en: 'Set Operators', gu: 'Set Operators' },
  summary: {
    en: 'Stack and compare query results with UNION, UNION ALL, INTERSECT and EXCEPT.',
    gu: 'UNION, UNION ALL, INTERSECT અને EXCEPT થી query results ને જોડો અને સરખાવો.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **set operator** combines the results of two `SELECT` queries into one list. A join puts tables **side by side** (more columns). A set operator puts results **one under another** or compares them.',
        gu: '**Set operator** બે `SELECT` queries ના results ને એક યાદીમાં ભેળવે છે. Join tables ને **બાજુ બાજુમાં** મૂકે (વધુ columns). Set operator results ને **એકની નીચે બીજું** મૂકે કે સરખાવે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Similar data often lives in separate places: this year and old years, online sales and shop sales, an old system and a new one. Set operators let you read them together or find the differences.',
        gu: 'સરખો data ઘણી વાર જુદી જગ્યાએ હોય છે: ચાલુ વર્ષ અને જૂનાં વર્ષ, online વેચાણ અને દુકાનનું વેચાણ, જૂની system અને નવી. Set operators થી તેમને સાથે વાંચી શકાય કે ફરક શોધી શકાય.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'You and your friend each have a guest list. `UNION` writes one list with every name once. `INTERSECT` keeps the names on both lists. `EXCEPT` keeps the names only you wrote.',
        gu: 'તમારી અને તમારા મિત્રની પાસે મહેમાનોની યાદી છે. `UNION` દરેક નામ એક વાર હોય તેવી એક યાદી બનાવે. `INTERSECT` બંને યાદીમાં હોય તે નામ રાખે. `EXCEPT` ફક્ત તમે લખેલાં નામ રાખે.',
      },
    },
    { type: 'h', text: { en: 'The four operators', gu: 'ચાર operators' } },
    {
      type: 'table',
      head: [
        { en: 'Operator', gu: 'Operator' },
        { en: 'Result', gu: 'Result' },
        { en: 'Duplicates', gu: 'Duplicates' },
      ],
      rows: [
        [{ en: '`UNION`', gu: '`UNION`' }, { en: 'Rows from either query', gu: 'બેમાંથી કોઈ પણ query ની rows' }, { en: 'Removed', gu: 'કાઢી નાખે' }],
        [{ en: '`UNION ALL`', gu: '`UNION ALL`' }, { en: 'All rows from both queries', gu: 'બંને queries ની બધી rows' }, { en: 'Kept', gu: 'રાખે' }],
        [{ en: '`INTERSECT`', gu: '`INTERSECT`' }, { en: 'Rows found in both', gu: 'બંનેમાં હોય તે rows' }, { en: 'Removed', gu: 'કાઢી નાખે' }],
        [{ en: '`EXCEPT`', gu: '`EXCEPT`' }, { en: 'Rows in the first but not in the second', gu: 'પહેલીમાં હોય પણ બીજીમાં ન હોય' }, { en: 'Removed', gu: 'કાઢી નાખે' }],
      ],
    },
    { type: 'h', text: { en: 'Rules and syntax', gu: 'નિયમો અને syntax' } },
    {
      type: 'list',
      items: [
        { en: '`SELECT ... UNION SELECT ...`. Both queries must have the **same number of columns**.', gu: '`SELECT ... UNION SELECT ...`. બંને queries માં **columns ની સંખ્યા સરખી** હોવી જોઈએ.' },
        { en: 'Columns are matched by position, not by name, and their types must be compatible.', gu: 'Columns નામથી નહીં, સ્થાનથી મેળવાય છે, અને તેમના types અનુકૂળ હોવા જોઈએ.' },
        { en: 'Column names come from the first query.', gu: 'Column નાં નામ પહેલી query માંથી આવે છે.' },
        { en: 'Only one `ORDER BY` is allowed, at the very end, for the whole result.', gu: 'ફક્ત એક `ORDER BY` ચાલે, સૌથી છેલ્લે, આખા result માટે.' },
        { en: '`INTERSECT` is worked out before `UNION` and `EXCEPT`. Use brackets to make your meaning clear.', gu: '`INTERSECT` ની ગણતરી `UNION` અને `EXCEPT` પહેલાં થાય છે. તમારો અર્થ સ્પષ્ટ કરવા brackets વાપરો.' },
        { en: 'When comparing rows, two NULL values are treated as the same.', gu: 'Rows સરખાવતી વખતે બે NULL values સરખી ગણાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: '`UNION ALL`: join history and current tables, or build one activity feed.', gu: '`UNION ALL`: history અને current tables જોડવા, કે એક activity feed બનાવવા.' },
        { en: '`UNION`: one clean list without repeats.', gu: '`UNION`: repeat વગરની એક સાફ યાદી.' },
        { en: '`INTERSECT`: common members, such as students in both courses.', gu: '`INTERSECT`: સામાન્ય સભ્યો, જેમ કે બંને course ના વિદ્યાર્થી.' },
        { en: '`EXCEPT`: checking what is missing after copying data.', gu: '`EXCEPT`: data copy કર્યા પછી શું ખૂટે છે તે તપાસવા.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Using `UNION` when repeats are real data. Two equal payments become one and the total is wrong.', gu: 'Repeats સાચો data હોય ત્યારે `UNION` વાપરવું. બે સરખાં payments એક થઈ જાય અને સરવાળો ખોટો પડે.' },
        { en: 'Using `UNION` out of habit. Removing duplicates costs extra work; use `UNION ALL` when there can be none.', gu: 'આદતથી `UNION` વાપરવું. Duplicates કાઢવામાં વધારાનું કામ થાય છે; duplicates શક્ય ન હોય ત્યાં `UNION ALL` વાપરો.' },
        { en: 'Writing columns in a different order in the two queries. City can land under Name without any error.', gu: 'બે queries માં columns જુદા ક્રમમાં લખવા. કોઈ error વગર City, Name નીચે આવી શકે.' },
        { en: 'Forgetting that the order of the queries matters for `EXCEPT`.', gu: '`EXCEPT` માં queries નો ક્રમ મહત્ત્વનો છે તે ભૂલવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: UNION and UNION ALL', gu: 'ઉદાહરણ 1: UNION અને UNION ALL' } },
    {
      type: 'p',
      text: {
        en: 'Meera is in both the cricket team and the chess team. See how often her name appears.',
        gu: 'Meera cricket team અને chess team બંનેમાં છે. તેનું નામ કેટલી વાર આવે છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Cricket;
DROP TABLE IF EXISTS Chess;
CREATE TABLE Cricket (Name varchar(20));
CREATE TABLE Chess (Name varchar(20));
INSERT INTO Cricket VALUES ('Asha'), ('Meera');
INSERT INTO Chess VALUES ('Meera'), ('Ravi');

SELECT Name AS OnceEach FROM Cricket
UNION
SELECT Name FROM Chess
ORDER BY OnceEach;

SELECT Name AS Everything FROM Cricket
UNION ALL
SELECT Name FROM Chess
ORDER BY Everything;`,
      output: `OnceEach
Asha
Meera
Ravi

Everything
Asha
Meera
Meera
Ravi`,
    },
    { type: 'h', text: { en: 'Example 2: INTERSECT for common rows', gu: 'ઉદાહરણ 2: સામાન્ય rows માટે INTERSECT' } },
    {
      type: 'p',
      text: {
        en: 'Which cities have both a customer and a supplier?',
        gu: 'કયાં શહેરોમાં customer અને supplier બંને છે?',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Customers;
DROP TABLE IF EXISTS Suppliers;
CREATE TABLE Customers (Name varchar(20), City varchar(20));
CREATE TABLE Suppliers (Name varchar(20), City varchar(20));
INSERT INTO Customers VALUES ('Asha', 'Surat'), ('Ravi', 'Rajkot'), ('Meera', 'Surat'), ('Jay', 'Bhuj');
INSERT INTO Suppliers VALUES ('Om Traders', 'Surat'), ('Shiv Store', 'Bhuj'), ('Jalaram Mart', 'Anand');

SELECT City FROM Customers
INTERSECT
SELECT City FROM Suppliers
ORDER BY City;`,
      output: `City
Bhuj
Surat`,
    },
    {
      type: 'p',
      text: {
        en: 'Surat has two customers but appears once, because `INTERSECT` removes duplicates.',
        gu: 'Surat માં બે customers છે પણ તે એક જ વાર આવે છે, કારણ કે `INTERSECT` duplicates કાઢે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: EXCEPT for what is missing', gu: 'ઉદાહરણ 3: ખૂટતું શોધવા EXCEPT' } },
    {
      type: 'p',
      text: {
        en: 'Find who has not paid the fee, and then check the other direction: payments from names not in the class.',
        gu: 'કોણે fee નથી ભરી તે શોધો, પછી ઊલટી દિશા તપાસો: class માં ન હોય તેવા નામના payments.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS ClassList;
DROP TABLE IF EXISTS FeePaid;
CREATE TABLE ClassList (RollNo int, Name varchar(20));
CREATE TABLE FeePaid (RollNo int, Name varchar(20));
INSERT INTO ClassList VALUES (1, 'Asha'), (2, 'Ravi'), (3, 'Meera'), (4, 'Jay');
INSERT INTO FeePaid VALUES (1, 'Asha'), (3, 'Meera'), (9, 'Nita');

SELECT RollNo, Name FROM ClassList
EXCEPT
SELECT RollNo, Name FROM FeePaid
ORDER BY RollNo;

SELECT RollNo, Name FROM FeePaid
EXCEPT
SELECT RollNo, Name FROM ClassList
ORDER BY RollNo;`,
      output: `RollNo Name
2      Ravi
4      Jay

RollNo Name
9      Nita`,
    },
    { type: 'h', text: { en: 'Example 4: One activity list from two tables', gu: 'ઉદાહરણ 4: બે tables માંથી એક activity યાદી' } },
    {
      type: 'p',
      text: {
        en: 'Online orders and counter sales have different column names. We line them up by position, add a fixed text to show the source and then total the money.',
        gu: 'Online orders અને counter વેચાણના column નામ જુદાં છે. આપણે તેમને સ્થાન પ્રમાણે ગોઠવીએ, source બતાવવા નક્કી text ઉમેરીએ અને પછી પૈસાનો સરવાળો કરીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS OnlineOrders;
DROP TABLE IF EXISTS CounterSales;
CREATE TABLE OnlineOrders (OrderDate date, Amount int);
CREATE TABLE CounterSales (SoldOn date, Total int);
INSERT INTO OnlineOrders VALUES ('2026-03-01', 500), ('2026-03-03', 250);
INSERT INTO CounterSales VALUES ('2026-03-02', 100), ('2026-03-03', 250);

SELECT OrderDate AS SaleDate, 'Online' AS Source, Amount FROM OnlineOrders
UNION ALL
SELECT SoldOn, 'Counter', Total FROM CounterSales
ORDER BY SaleDate, Source;

SELECT SUM(Amount) AS GrandTotal
FROM (SELECT Amount FROM OnlineOrders
      UNION ALL
      SELECT Total FROM CounterSales) AS AllSales;`,
      output: `SaleDate   Source  Amount
2026-03-01 Online  500
2026-03-02 Counter 100
2026-03-03 Counter 250
2026-03-03 Online  250

GrandTotal
1100`,
    },
    {
      type: 'p',
      text: {
        en: 'With plain `UNION` the inner total would be 850, because the two amounts of 250 would become one.',
        gu: 'સાદા `UNION` થી અંદરનો સરવાળો 850 થાત, કારણ કે 250 ની બે રકમ એક થઈ જાત.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Check a data copy', gu: 'ઉદાહરણ 5: Data copy તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'Products were moved to a new table. We list every difference in both directions, including a changed price and a missing row.',
        gu: 'Products નવા table માં ખસેડાયા. આપણે બંને દિશાના બધા ફરક બતાવીએ, બદલાયેલો ભાવ અને ખૂટતી row સહિત.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS OldProducts;
DROP TABLE IF EXISTS NewProducts;
CREATE TABLE OldProducts (Id int, Name varchar(20), Price int, Note varchar(20) NULL);
CREATE TABLE NewProducts (Id int, Name varchar(20), Price int, Note varchar(20) NULL);
INSERT INTO OldProducts VALUES (1, 'Rice', 60, NULL), (2, 'Sugar', 45, NULL), (3, 'Tea', 250, 'Assam');
INSERT INTO NewProducts VALUES (1, 'Rice', 60, NULL), (2, 'Sugar', 48, NULL);

SELECT 'Only in old' AS Problem, d.*
FROM (SELECT * FROM OldProducts
      EXCEPT
      SELECT * FROM NewProducts) AS d
UNION ALL
SELECT 'Only in new', d.*
FROM (SELECT * FROM NewProducts
      EXCEPT
      SELECT * FROM OldProducts) AS d
ORDER BY Id, Problem DESC;`,
      output: `Problem     Id Name  Price Note
Only in old 2  Sugar 45    NULL
Only in new 2  Sugar 48    NULL
Only in old 3  Tea   250   Assam`,
    },
    {
      type: 'list',
      items: [
        { en: 'Rice is not listed: both rows are equal, even though `Note` is NULL in both.', gu: 'Rice યાદીમાં નથી: બંને rows સરખી છે, ભલે બંનેમાં `Note` NULL હોય.' },
        { en: '`SELECT *` is acceptable here because both tables have the same columns in the same order. In application code, name the columns.', gu: 'બંને tables માં સરખા columns સરખા ક્રમમાં છે, એટલે અહીં `SELECT *` ચાલે. Application code માં columns નાં નામ લખો.' },
        { en: '`EXCEPT` removes duplicates, so also compare the row counts of both tables.', gu: '`EXCEPT` duplicates કાઢે છે, એટલે બંને tables ની row count પણ સરખાવો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Choose `UNION ALL` first. Change to `UNION` only when you really want repeated rows removed.',
        gu: 'પહેલાં `UNION ALL` પસંદ કરો. Repeat rows સાચે જ કાઢવી હોય ત્યારે જ `UNION` વાપરો.',
      },
    },
  ],
  questions: [],
};

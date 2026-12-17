import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-tables-data-types',
  title: { en: 'Tables and Data Types', gu: 'Tables અને Data Types' },
  summary: {
    en: 'Create, change, empty and remove tables, and choose the right data type for numbers, money, Gujarati text, dates and yes/no values.',
    gu: 'Tables બનાવો, બદલો, ખાલી કરો અને કાઢો, અને numbers, પૈસા, ગુજરાતી text, તારીખ અને હા/ના values માટે સાચો data type પસંદ કરો.',
  },
  difficulty: 'Easy',
  minutes: 24,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **table** is where rows are stored. When you create it you give each column a name and a **data type**. The data type says what kind of value the column can hold: a whole number, a price, a name, a date or yes/no.',
        gu: '**Table** માં rows સચવાય છે. તેને બનાવતી વખતે દરેક column ને નામ અને **data type** આપો છો. Data type નક્કી કરે છે કે column માં કેવી value રહી શકે: પૂર્ણ સંખ્યા, ભાવ, નામ, તારીખ કે હા/ના.',
      },
    },
    { type: 'h', text: { en: 'Why data types matter', gu: 'Data types કેમ મહત્વના છે' } },
    {
      type: 'list',
      items: [
        { en: 'Wrong data is refused: you cannot save `abc` in a number column.', gu: 'ખોટો data અટકે છે: number column માં `abc` સાચવી શકાતું નથી.' },
        { en: 'Calculations and sorting work correctly. As text, `100` comes before `9`.', gu: 'ગણતરી અને sorting સાચાં થાય છે. Text તરીકે `100` એ `9` કરતાં પહેલાં આવે છે.' },
        { en: 'A suitable size uses less disk and memory, so queries run faster.', gu: 'યોગ્ય size ઓછી disk અને memory વાપરે છે, એટલે queries ઝડપી ચાલે છે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a kitchen you keep milk in a bottle, rice in a drum and spices in small boxes. Each container fits what goes inside. A data type is the right container for a value.',
        gu: 'રસોડામાં દૂધ bottle માં, ચોખા ડબ્બામાં અને મસાલા નાની ડબ્બીઓમાં રાખો છો. દરેક વાસણ તેમાં ભરવાની વસ્તુ માટે યોગ્ય હોય છે. Data type એટલે value માટેનું સાચું વાસણ.',
      },
    },
    { type: 'h', text: { en: 'Common data types', gu: 'સામાન્ય data types' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'Type' },
        { en: 'Stores', gu: 'શું સાચવે' },
        { en: 'Example', gu: 'ઉદાહરણ' },
      ],
      rows: [
        [{ en: '`int`', gu: '`int`' }, { en: 'Whole numbers up to about 214 crore', gu: 'આશરે 214 કરોડ સુધીની પૂર્ણ સંખ્યા' }, { en: 'Roll number, quantity', gu: 'Roll number, quantity' }],
        [{ en: '`bigint`', gu: '`bigint`' }, { en: 'Very large whole numbers', gu: 'ખૂબ મોટી પૂર્ણ સંખ્યા' }, { en: 'Transaction number', gu: 'Transaction number' }],
        [{ en: '`decimal(10,2)`', gu: '`decimal(10,2)`' }, { en: 'Exact numbers: 10 digits in total, 2 after the point', gu: 'ચોક્કસ સંખ્યા: કુલ 10 આંકડા, 2 point પછી' }, { en: 'Price, salary', gu: 'ભાવ, પગાર' }],
        [{ en: '`varchar(n)`', gu: '`varchar(n)`' }, { en: 'Text, mainly English', gu: 'Text, મુખ્યત્વે અંગ્રેજી' }, { en: 'Email, product code', gu: 'Email, product code' }],
        [{ en: '`nvarchar(n)`', gu: '`nvarchar(n)`' }, { en: 'Unicode text: any language', gu: 'Unicode text: કોઈ પણ ભાષા' }, { en: 'Gujarati name', gu: 'ગુજરાતી નામ' }],
        [{ en: '`date`', gu: '`date`' }, { en: 'Only the date', gu: 'ફક્ત તારીખ' }, { en: 'Birth date', gu: 'જન્મ તારીખ' }],
        [{ en: '`datetime2`', gu: '`datetime2`' }, { en: 'Date and time, very precise', gu: 'તારીખ અને સમય, ખૂબ ચોક્કસ' }, { en: 'Order time', gu: 'Order નો સમય' }],
        [{ en: '`bit`', gu: '`bit`' }, { en: '1 (true), 0 (false) or NULL', gu: '1 (true), 0 (false) કે NULL' }, { en: 'Is active', gu: 'Active છે કે નહીં' }],
      ],
    },
    { type: 'h', text: { en: 'Gujarati text and N\'\'', gu: 'ગુજરાતી text અને N\'\'' } },
    {
      type: 'p',
      text: {
        en: 'For Gujarati, Hindi or any non-English text, use `nvarchar` **and** put `N` before the quote: `N\'અમદાવાદ\'`. Both are needed. With a usual English collation, missing either one turns the letters into `?` and the original text is lost. In dates, use the format `\'2026-01-25\'`.',
        gu: 'ગુજરાતી, હિન્દી કે કોઈ પણ અંગ્રેજી સિવાયના text માટે `nvarchar` વાપરો **અને** quote પહેલાં `N` લખો: `N\'અમદાવાદ\'`. બંને જરૂરી છે. સામાન્ય અંગ્રેજી collation માં બેમાંથી એક ચૂકો તો અક્ષરો `?` બની જાય છે અને મૂળ text ગુમ થાય છે. તારીખ માટે `\'2026-01-25\'` format વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Syntax: CREATE, ALTER, DROP, TRUNCATE', gu: 'Syntax: CREATE, ALTER, DROP, TRUNCATE' } },
    {
      type: 'list',
      items: [
        { en: '`CREATE TABLE Name (Column1 type, Column2 type);` makes a table.', gu: '`CREATE TABLE Name (Column1 type, Column2 type);` table બનાવે છે.' },
        { en: '`ALTER TABLE Name ADD Column type;` adds a column.', gu: '`ALTER TABLE Name ADD Column type;` column ઉમેરે છે.' },
        { en: '`ALTER TABLE Name ALTER COLUMN Column newtype;` changes its type or size.', gu: '`ALTER TABLE Name ALTER COLUMN Column newtype;` તેનો type કે size બદલે છે.' },
        { en: '`ALTER TABLE Name DROP COLUMN Column;` removes a column and its data.', gu: '`ALTER TABLE Name DROP COLUMN Column;` column અને તેનો data કાઢે છે.' },
        { en: '`TRUNCATE TABLE Name;` removes all rows but keeps the table.', gu: '`TRUNCATE TABLE Name;` બધી rows કાઢે છે પણ table રાખે છે.' },
        { en: '`DROP TABLE Name;` removes the table itself. `DROP TABLE IF EXISTS Name;` gives no error when it is missing.', gu: '`DROP TABLE Name;` table જ કાઢી નાખે છે. `DROP TABLE IF EXISTS Name;` table ન હોય તો error આપતું નથી.' },
      ],
    },
    { type: 'h', text: { en: 'DELETE, TRUNCATE or DROP?', gu: 'DELETE, TRUNCATE કે DROP?' } },
    {
      type: 'table',
      head: [
        { en: 'Command', gu: 'Command' },
        { en: 'Removes', gu: 'શું કાઢે' },
        { en: 'WHERE allowed', gu: 'WHERE ચાલે?' },
        { en: 'Identity restarts', gu: 'Identity ફરી શરૂ' },
      ],
      rows: [
        [{ en: '`DELETE`', gu: '`DELETE`' }, { en: 'Chosen rows or all rows', gu: 'પસંદ કરેલી કે બધી rows' }, { en: 'Yes', gu: 'હા' }, { en: 'No', gu: 'ના' }],
        [{ en: '`TRUNCATE`', gu: '`TRUNCATE`' }, { en: 'All rows, quickly', gu: 'બધી rows, ઝડપથી' }, { en: 'No', gu: 'ના' }, { en: 'Yes', gu: 'હા' }],
        [{ en: '`DROP`', gu: '`DROP`' }, { en: 'Rows and the table', gu: 'Rows અને table બંને' }, { en: 'No', gu: 'ના' }, { en: 'Table is gone', gu: 'Table જ રહેતું નથી' }],
      ],
    },
    { type: 'h', text: { en: 'When to use what', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use `decimal` for money. `float` is approximate and can give tiny errors.', gu: 'પૈસા માટે `decimal` વાપરો. `float` અંદાજિત છે અને ઝીણી ભૂલ આપી શકે.' },
        { en: 'Keep phone numbers and PIN codes as text. You never add them, and a leading zero must stay.', gu: 'Phone number અને PIN code text તરીકે રાખો. તેમનો સરવાળો કદી થતો નથી, અને શરૂઆતનો zero રહેવો જોઈએ.' },
        { en: 'Give text a sensible size like `nvarchar(100)`. Use `nvarchar(max)` only for really long text.', gu: 'Text ને યોગ્ય size આપો, જેમ કે `nvarchar(100)`. `nvarchar(max)` ખરેખર લાંબા text માટે જ વાપરો.' },
        { en: 'Prefer `date` and `datetime2` over the old `datetime` in new tables.', gu: 'નવાં tables માં જૂના `datetime` કરતાં `date` અને `datetime2` વધુ સારા.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `varchar` without a size. In a column or variable it means only **1** character.', gu: 'Size વગર `varchar` લખવું. Column કે variable માં તેનો અર્થ ફક્ત **1** character થાય છે.' },
        { en: 'Writing `decimal` without precision. It becomes `decimal(18,0)` and the paise are rounded away.', gu: 'Precision વગર `decimal` લખવું. તે `decimal(18,0)` બને છે અને પૈસા round થઈ ઊડી જાય છે.' },
        { en: 'Forgetting `N` before Gujarati text.', gu: 'ગુજરાતી text પહેલાં `N` ભૂલી જવું.' },
        { en: 'Expecting `7 / 2` to give 3.5. Two `int` values give an `int` answer: 3.', gu: '`7 / 2` નો જવાબ 3.5 માનવો. બે `int` values નો જવાબ `int` જ આવે: 3.' },
        { en: 'Running `DROP TABLE` or `TRUNCATE` on the wrong database.', gu: 'ખોટા database પર `DROP TABLE` કે `TRUNCATE` ચલાવવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Create a table and check it', gu: 'ઉદાહરણ 1: Table બનાવો અને તપાસો' } },
    {
      type: 'p',
      text: {
        en: 'SQL Server keeps information about your tables. `INFORMATION_SCHEMA.COLUMNS` lists the columns and their types.',
        gu: 'SQL Server તમારાં tables ની માહિતી રાખે છે. `INFORMATION_SCHEMA.COLUMNS` columns અને તેમના types બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Books;
GO

CREATE TABLE Books (
    BookId    int,
    Title     nvarchar(100),
    Price     decimal(8,2),
    Published date,
    InStock   bit
);

SELECT COLUMN_NAME, DATA_TYPE
FROM INFORMATION_SCHEMA.COLUMNS
WHERE TABLE_NAME = 'Books'
ORDER BY ORDINAL_POSITION;`,
      output: `COLUMN_NAME  DATA_TYPE
BookId       int
Title        nvarchar
Price        decimal
Published    date
InStock      bit`,
    },
    { type: 'h', text: { en: 'Example 2: Save Gujarati text correctly', gu: 'ઉદાહરણ 2: ગુજરાતી text સાચી રીતે સાચવો' } },
    {
      type: 'p',
      text: {
        en: 'The same city is saved three ways. Only `nvarchar` with `N\'...\'` keeps the letters.',
        gu: 'એક જ શહેર ત્રણ રીતે સાચવ્યું છે. ફક્ત `nvarchar` સાથે `N\'...\'` અક્ષરો જાળવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Cities;
GO

CREATE TABLE Cities (
    Id        int,
    PlainName varchar(30)  COLLATE SQL_Latin1_General_CP1_CI_AS,
    UniName   nvarchar(30)
);

INSERT INTO Cities VALUES (1, 'સુરત',  'સુરત');   -- no N
INSERT INTO Cities VALUES (2, N'સુરત', N'સુરત');  -- with N

SELECT Id, PlainName, UniName FROM Cities ORDER BY Id;`,
      output: `Id  PlainName  UniName
1   ????       ????
2   ????       સુરત`,
    },
    {
      type: 'p',
      text: {
        en: '`COLLATE` here fixes an English collation, so you see the same result on every computer. A database with a different default collation can behave differently for row 1, but `nvarchar` with `N` is always correct.',
        gu: 'અહીં `COLLATE` અંગ્રેજી collation નક્કી કરે છે, જેથી દરેક computer પર સરખું પરિણામ દેખાય. જુદા default collation વાળા database માં row 1 અલગ વર્તી શકે, પણ `N` સાથેનું `nvarchar` હંમેશા સાચું રહે છે.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Numbers, dates and yes/no', gu: 'ઉદાહરણ 3: Numbers, તારીખ અને હા/ના' } },
    {
      type: 'p',
      text: {
        en: 'A shop order with an exact price, a date, a date with time and a `bit` flag.',
        gu: 'દુકાનનો order, જેમાં ચોક્કસ ભાવ, તારીખ, સમય સાથેની તારીખ અને `bit` flag છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Orders;
GO

CREATE TABLE Orders (
    OrderId   int,
    Qty       int,
    Price     decimal(8,2),
    OrderDate date,
    PaidAt    datetime2(0),   -- 0 = no fraction of a second
    IsPaid    bit
);

INSERT INTO Orders VALUES
    (1, 3, 49.50, '2026-01-25', '2026-01-25 14:30:00', 1),
    (2, 2, 120.00, '2026-01-26', NULL, 0);

SELECT OrderId, Qty * Price AS Total, OrderDate, PaidAt, IsPaid
FROM Orders
ORDER BY OrderId;

SELECT 7 / 2 AS IntDivide, 7 / 2.0 AS DecimalDivide;`,
      output: `OrderId  Total   OrderDate   PaidAt               IsPaid
1        148.50  2026-01-25  2026-01-25 14:30:00  1
2        240.00  2026-01-26  NULL                 0

IntDivide  DecimalDivide
3          3.500000`,
    },
    { type: 'h', text: { en: 'Example 4: Change a table with ALTER', gu: 'ઉદાહરણ 4: ALTER થી table બદલો' } },
    {
      type: 'p',
      text: {
        en: 'Add two columns, make the name longer and then remove one column. `GO` lets later statements see the new columns.',
        gu: 'બે columns ઉમેરો, નામ લાંબું રાખી શકાય તેમ કરો અને પછી એક column કાઢો. `GO` ને કારણે પછીનાં statements નવા columns જોઈ શકે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Employees;
GO

CREATE TABLE Employees (Id int, Name nvarchar(5));
INSERT INTO Employees VALUES (1, N'Isha'), (2, N'Rohan');

ALTER TABLE Employees ADD City nvarchar(30), Nickname nvarchar(30);
ALTER TABLE Employees ALTER COLUMN Name nvarchar(50);
GO

UPDATE Employees SET City = N'Anand';
INSERT INTO Employees (Id, Name, City) VALUES (3, N'Priyanka', N'Bhuj');

ALTER TABLE Employees DROP COLUMN Nickname;
GO

SELECT * FROM Employees ORDER BY Id;`,
      output: `Id  Name      City
1   Isha      Anand
2   Rohan     Anand
3   Priyanka  Bhuj`,
    },
    { type: 'h', text: { en: 'Example 5: DELETE, TRUNCATE and DROP', gu: 'ઉદાહરણ 5: DELETE, TRUNCATE અને DROP' } },
    {
      type: 'p',
      text: {
        en: 'A token counter at a clinic. `IDENTITY(1,1)` numbers the rows automatically. See what happens to the next number after `DELETE` and after `TRUNCATE`.',
        gu: 'Clinic નું token counter. `IDENTITY(1,1)` rows ને આપમેળે number આપે છે. `DELETE` પછી અને `TRUNCATE` પછી આગળના number નું શું થાય છે તે જુઓ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Tokens;
GO

CREATE TABLE Tokens (TokenNo int IDENTITY(1,1), Patient nvarchar(30));

INSERT INTO Tokens (Patient) VALUES (N'Neha'), (N'Vivek');

DELETE FROM Tokens;                       -- rows gone, counter stays
INSERT INTO Tokens (Patient) VALUES (N'Farhan');
SELECT TokenNo, Patient FROM Tokens;

TRUNCATE TABLE Tokens;                    -- rows gone, counter restarts
INSERT INTO Tokens (Patient) VALUES (N'Kavya');
SELECT TokenNo, Patient FROM Tokens;

DROP TABLE Tokens;                        -- table gone
SELECT OBJECT_ID('Tokens') AS TableId;`,
      output: `TokenNo  Patient
3        Farhan

TokenNo  Patient
1        Kavya

TableId
NULL`,
    },
    {
      type: 'tip',
      text: {
        en: 'Think about the data type before you save lakhs of rows. Changing it later on a big table can be slow and can fail if old values do not fit.',
        gu: 'લાખો rows સાચવતા પહેલાં data type વિચારી લો. પછી મોટા table માં બદલવું ધીમું પડી શકે અને જૂની values ન સમાય તો નિષ્ફળ પણ જાય.',
      },
    },
  ],
  questions: [],
};

import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-intro',
  title: { en: 'What is SQL and a Database?', gu: 'SQL અને Database શું છે?' },
  summary: {
    en: 'Meet databases, tables, rows and columns, learn the five families of SQL commands and run your first query in SQL Server.',
    gu: 'Database, table, row અને column ઓળખો, SQL commands ના પાંચ પ્રકાર શીખો અને SQL Server માં તમારી પહેલી query ચલાવો.',
  },
  difficulty: 'Easy',
  minutes: 18,
  blocks: [
    { type: 'h', text: { en: 'What is a database?', gu: 'Database એટલે શું?' } },
    {
      type: 'p',
      text: {
        en: 'A **database** is an organised store of data that a computer can save, search and change quickly. Inside it the data lives in **tables**. A table has **columns** (what we want to know, such as Name or City) and **rows** (one full record, such as one student).',
        gu: '**Database** એટલે data નો વ્યવસ્થિત ભંડાર, જેને computer ઝડપથી સાચવી, શોધી અને બદલી શકે. તેની અંદર data **tables** માં રહે છે. Table માં **columns** હોય છે (આપણે શું જાણવું છે, જેમ કે Name કે City) અને **rows** હોય છે (એક આખો record, જેમ કે એક વિદ્યાર્થી).',
      },
    },
    {
      type: 'p',
      text: {
        en: '**SQL** (Structured Query Language) is the language we use to talk to a database. You write what you want, and the database finds out how to get it.',
        gu: '**SQL** (Structured Query Language) એ database સાથે વાત કરવાની ભાષા છે. તમે લખો કે તમને શું જોઈએ છે, અને તે કેવી રીતે લાવવું તે database પોતે શોધે છે.',
      },
    },
    { type: 'h', text: { en: 'Why do we need it?', gu: 'તેની જરૂર કેમ?' } },
    {
      type: 'list',
      items: [
        { en: 'Data stays safe even after the program or computer is closed.', gu: 'Program કે computer બંધ થયા પછી પણ data સચવાય છે.' },
        { en: 'Lakhs of records can be searched in a moment.', gu: 'લાખો records પળવારમાં શોધી શકાય છે.' },
        { en: 'Many people can use the same data at the same time.', gu: 'ઘણા લોકો એક જ data એકસાથે વાપરી શકે છે.' },
        { en: 'Rules stop wrong data from getting in.', gu: 'નિયમો ખોટા data ને અંદર આવતો રોકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a school office. The **cupboard** is the database. Each **register** in it is a table. The ruled **headings** (Roll No, Name, City) are columns. Each **line** you write is a row. SQL is the way you ask the clerk: "show me all students from Surat".',
        gu: 'શાળાની office વિચારો. **કબાટ** એ database છે. તેમાંનું દરેક **register** એક table છે. ઉપરનાં **મથાળાં** (Roll No, Name, City) columns છે. તમે લખો તે દરેક **લીટી** row છે. SQL એટલે clerk ને પૂછવાની રીત: "સુરતના બધા વિદ્યાર્થી બતાવો".',
      },
    },
    { type: 'h', text: { en: 'SQL Server and SSMS', gu: 'SQL Server અને SSMS' } },
    {
      type: 'p',
      text: {
        en: '**SQL Server** is Microsoft\'s database engine. It is the program that really stores the data and runs your queries. **SSMS** (SQL Server Management Studio) is the window where you type queries and see results. SQL Server\'s version of SQL is called **T-SQL**.',
        gu: '**SQL Server** એ Microsoft નું database engine છે. તે program ખરેખર data સાચવે છે અને તમારી queries ચલાવે છે. **SSMS** (SQL Server Management Studio) એ window છે જ્યાં તમે query લખો અને result જુઓ. SQL Server ના SQL ને **T-SQL** કહે છે.',
      },
    },
    {
      type: 'list',
      items: [
        { en: 'Install **SQL Server Express** or **Developer** edition. Both are free for learning.', gu: '**SQL Server Express** કે **Developer** edition install કરો. શીખવા માટે બંને મફત છે.' },
        { en: 'Install SSMS and connect to your server. `(localdb)\\MSSQLLocalDB` or `.\\SQLEXPRESS` are common names on your own computer.', gu: 'SSMS install કરી તમારા server સાથે connect થાઓ. તમારા computer પર `(localdb)\\MSSQLLocalDB` કે `.\\SQLEXPRESS` સામાન્ય નામ હોય છે.' },
        { en: 'Click **New Query**, type the SQL and press **F5** to run it.', gu: '**New Query** પર click કરો, SQL લખો અને ચલાવવા **F5** દબાવો.' },
      ],
    },
    { type: 'h', text: { en: 'Your first database', gu: 'તમારું પહેલું database' } },
    {
      type: 'table',
      head: [
        { en: 'Statement', gu: 'Statement' },
        { en: 'What it does', gu: 'શું કરે છે' },
      ],
      rows: [
        [{ en: '`CREATE DATABASE LearnSql;`', gu: '`CREATE DATABASE LearnSql;`' }, { en: 'Makes a new empty database. Run it once.', gu: 'નવું ખાલી database બનાવે છે. એક જ વાર ચલાવો.' }],
        [{ en: '`USE LearnSql;`', gu: '`USE LearnSql;`' }, { en: 'Moves your query window into that database.', gu: 'તમારી query window ને તે database માં લઈ જાય છે.' }],
        [{ en: '`SELECT DB_NAME();`', gu: '`SELECT DB_NAME();`' }, { en: 'Shows which database you are in now.', gu: 'તમે હમણાં કયા database માં છો તે બતાવે છે.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'Create and select this practice database first. Then run all the examples inside it.',
        gu: 'પહેલાં આ practice database બનાવી પસંદ કરો. પછી બધાં examples તેની અંદર ચલાવો.',
      },
    },
    { type: 'h', text: { en: 'Five families of SQL commands', gu: 'SQL commands ના પાંચ પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Family', gu: 'પ્રકાર' },
        { en: 'Used for', gu: 'ઉપયોગ' },
        { en: 'Commands', gu: 'Commands' },
      ],
      rows: [
        [{ en: '**DDL** (Data Definition)', gu: '**DDL** (Data Definition)' }, { en: 'Build or change the structure', gu: 'માળખું બનાવવું કે બદલવું' }, { en: '`CREATE`, `ALTER`, `DROP`, `TRUNCATE`', gu: '`CREATE`, `ALTER`, `DROP`, `TRUNCATE`' }],
        [{ en: '**DML** (Data Manipulation)', gu: '**DML** (Data Manipulation)' }, { en: 'Change the rows', gu: 'Rows માં ફેરફાર' }, { en: '`INSERT`, `UPDATE`, `DELETE`', gu: '`INSERT`, `UPDATE`, `DELETE`' }],
        [{ en: '**DQL** (Data Query)', gu: '**DQL** (Data Query)' }, { en: 'Read data', gu: 'Data વાંચવો' }, { en: '`SELECT`', gu: '`SELECT`' }],
        [{ en: '**DCL** (Data Control)', gu: '**DCL** (Data Control)' }, { en: 'Give or take permission', gu: 'Permission આપવી કે લેવી' }, { en: '`GRANT`, `REVOKE`, `DENY`', gu: '`GRANT`, `REVOKE`, `DENY`' }],
        [{ en: '**TCL** (Transaction Control)', gu: '**TCL** (Transaction Control)' }, { en: 'Save or undo a group of changes', gu: 'ફેરફારોનો સમૂહ સાચવવો કે રદ કરવો' }, { en: '`BEGIN TRANSACTION`, `COMMIT`, `ROLLBACK`', gu: '`BEGIN TRANSACTION`, `COMMIT`, `ROLLBACK`' }],
      ],
    },
    { type: 'h', text: { en: 'Syntax basics', gu: 'Syntax ની મૂળ વાતો' } },
    {
      type: 'list',
      items: [
        { en: '`SELECT column1, column2 FROM TableName;` reads data.', gu: '`SELECT column1, column2 FROM TableName;` data વાંચે છે.' },
        { en: 'Keywords are not case sensitive: `select` and `SELECT` are the same.', gu: 'Keywords case sensitive નથી: `select` અને `SELECT` સરખા જ છે.' },
        { en: 'Text goes inside single quotes, like `\'Surat\'`. Numbers do not need quotes.', gu: 'Text single quotes માં લખાય, જેમ કે `\'Surat\'`. Numbers ને quotes જોઈતા નથી.' },
        { en: 'End each statement with `;`. A comment starts with `--`.', gu: 'દરેક statement ના અંતે `;` મૂકો. Comment `--` થી શરૂ થાય છે.' },
        { en: '`GO` is not SQL. SSMS uses it to send the script in separate parts called **batches**.', gu: '`GO` એ SQL નથી. SSMS તેનાથી script ને જુદા ભાગોમાં મોકલે છે, જેને **batch** કહે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use a database', gu: 'Database ક્યારે વાપરવું' } },
    {
      type: 'p',
      text: {
        en: 'Use a database when data must be kept, searched, shared or protected: school records, shop bills, bank accounts, hospital files or any web application. For a few values used only while a program runs, a variable or list is enough.',
        gu: 'Data સાચવવો, શોધવો, વહેંચવો કે સુરક્ષિત રાખવો હોય ત્યારે database વાપરો: શાળાના records, દુકાનનાં bills, bank accounts, hospital files કે કોઈ પણ web application. Program ચાલે ત્યાં સુધી જ જોઈતી થોડી values માટે variable કે list પૂરતું છે.',
      },
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Running a script in the `master` database by mistake. Always check the database name at the top of SSMS.', gu: 'ભૂલથી `master` database માં script ચલાવવી. SSMS માં ઉપર database નું નામ હંમેશા તપાસો.' },
        { en: 'Writing text in double quotes. Use single quotes for text.', gu: 'Text ને double quotes માં લખવું. Text માટે single quotes વાપરો.' },
        { en: 'Expecting rows to always come in the order you added them. Only `ORDER BY` promises an order.', gu: 'Rows હંમેશા ઉમેરેલા ક્રમમાં આવશે એમ માનવું. ક્રમની ખાતરી ફક્ત `ORDER BY` આપે છે.' },
        { en: 'Highlighting only part of a script and pressing F5. SSMS then runs only that part.', gu: 'Script નો થોડો ભાગ select કરીને F5 દબાવવું. ત્યારે SSMS ફક્ત તે ભાગ જ ચલાવે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first table and query', gu: 'ઉદાહરણ 1: પહેલું table અને query' } },
    {
      type: 'p',
      text: {
        en: 'Make a `Students` table, add three rows and read everything with `SELECT *` (the star means all columns).',
        gu: '`Students` table બનાવો, ત્રણ rows ઉમેરો અને `SELECT *` થી બધું વાંચો (star એટલે બધા columns).',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;
GO

CREATE TABLE Students (
    RollNo int,
    Name   varchar(30),
    City   varchar(30)
);

INSERT INTO Students VALUES
    (1, 'Aarav', 'Surat'),
    (2, 'Diya', 'Rajkot'),
    (3, 'Kabir', 'Vadodara');

SELECT * FROM Students ORDER BY RollNo;`,
      output: `RollNo  Name   City
1       Aarav  Surat
2       Diya   Rajkot
3       Kabir  Vadodara`,
    },
    { type: 'h', text: { en: 'Example 2: Pick only what you need', gu: 'ઉદાહરણ 2: જરૂર હોય તે જ લો' } },
    {
      type: 'p',
      text: {
        en: 'Name the columns you want, and use `WHERE` to keep only some rows.',
        gu: 'જોઈતા columns નાં નામ લખો, અને અમુક rows જ રાખવા `WHERE` વાપરો.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;
GO

CREATE TABLE Students (RollNo int, Name varchar(30), City varchar(30), Marks int);

INSERT INTO Students VALUES
    (1, 'Aarav', 'Surat', 82),
    (2, 'Diya', 'Rajkot', 91),
    (3, 'Kabir', 'Surat', 67);

SELECT Name, Marks
FROM Students
WHERE City = 'Surat'
ORDER BY Name;`,
      output: `Name   Marks
Aarav  82
Kabir  67`,
    },
    { type: 'h', text: { en: 'Example 3: DDL, DML and DQL together', gu: 'ઉદાહરણ 3: DDL, DML અને DQL સાથે' } },
    {
      type: 'p',
      text: {
        en: 'A small shop list. First build the table (DDL), then add, change and remove rows (DML), then read the result (DQL).',
        gu: 'નાની દુકાનની યાદી. પહેલાં table બનાવો (DDL), પછી rows ઉમેરો, બદલો અને કાઢો (DML), પછી result વાંચો (DQL).',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Items;
GO

-- DDL: create the structure
CREATE TABLE Items (Id int, Item varchar(30), Price int);

-- DML: work with rows
INSERT INTO Items VALUES (1, 'Pen', 10), (2, 'Notebook', 40), (3, 'Eraser', 5);
UPDATE Items SET Price = 12 WHERE Id = 1;
DELETE FROM Items WHERE Id = 3;

-- DDL again: add a column
ALTER TABLE Items ADD Stock int;
GO

UPDATE Items SET Stock = 100;

-- DQL: read
SELECT Id, Item, Price, Stock FROM Items ORDER BY Id;`,
      output: `Id  Item      Price  Stock
1   Pen       12     100
2   Notebook  40     100`,
    },
    { type: 'h', text: { en: 'Example 4: TCL, undo or save', gu: 'ઉદાહરણ 4: TCL, રદ કરો કે સાચવો' } },
    {
      type: 'p',
      text: {
        en: 'Inside a transaction, `ROLLBACK` undoes the changes and `COMMIT` saves them for good.',
        gu: 'Transaction ની અંદર `ROLLBACK` ફેરફાર રદ કરે છે અને `COMMIT` કાયમ માટે સાચવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Accounts;
GO

CREATE TABLE Accounts (Name varchar(30), Balance int);
INSERT INTO Accounts VALUES ('Meera', 500);

BEGIN TRANSACTION;
    UPDATE Accounts SET Balance = 0;
ROLLBACK;   -- undo

SELECT Name, Balance AS AfterRollback FROM Accounts;

BEGIN TRANSACTION;
    UPDATE Accounts SET Balance = Balance + 200;
COMMIT;     -- save

SELECT Name, Balance AS AfterCommit FROM Accounts;`,
      output: `Name   AfterRollback
Meera  500

Name   AfterCommit
Meera  700`,
    },
    { type: 'h', text: { en: 'Example 5: DCL, who may read', gu: 'ઉદાહરણ 5: DCL, કોણ વાંચી શકે' } },
    {
      type: 'p',
      text: {
        en: 'Create a test user that has no login, give it permission only to read, and then act as that user. `HAS_PERMS_BY_NAME` answers 1 for yes and 0 for no.',
        gu: 'Login વગરનો test user બનાવો, તેને ફક્ત વાંચવાની permission આપો, અને પછી તે user તરીકે વર્તો. `HAS_PERMS_BY_NAME` હા માટે 1 અને ના માટે 0 આપે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Fees;
DROP USER IF EXISTS ReportUser;
GO

CREATE TABLE Fees (Student varchar(30), Amount int);
INSERT INTO Fees VALUES ('Aarav', 1500), ('Diya', 1800);

CREATE USER ReportUser WITHOUT LOGIN;
GRANT SELECT ON dbo.Fees TO ReportUser;

EXECUTE AS USER = 'ReportUser';
SELECT Student, Amount FROM Fees ORDER BY Student;
SELECT HAS_PERMS_BY_NAME('dbo.Fees', 'OBJECT', 'SELECT') AS CanRead,
       HAS_PERMS_BY_NAME('dbo.Fees', 'OBJECT', 'DELETE') AS CanDelete;
REVERT;   -- become yourself again`,
      output: `Student  Amount
Aarav    1500
Diya     1800

CanRead  CanDelete
1        0`,
    },
    {
      type: 'tip',
      text: {
        en: 'Practise only in your own practice database. Commands like `DROP` and `DELETE` really remove data.',
        gu: 'ફક્ત તમારા practice database માં જ practice કરો. `DROP` અને `DELETE` જેવા commands ખરેખર data કાઢી નાખે છે.',
      },
    },
  ],
  questions: [],
};

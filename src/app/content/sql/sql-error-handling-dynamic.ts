import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-error-handling-dynamic',
  title: { en: 'Error Handling and Dynamic SQL', gu: 'Error Handling અને Dynamic SQL' },
  summary: {
    en: 'Catch and raise errors with TRY CATCH and THROW, and build SQL at run time safely with sp_executesql.',
    gu: 'TRY CATCH અને THROW થી errors પકડો અને ઊભી કરો, અને sp_executesql થી run time પર SQL સલામત રીતે બનાવો.',
  },
  difficulty: 'Hard',
  minutes: 32,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: '**Error handling** means deciding what happens when a statement fails. T-SQL uses `BEGIN TRY ... END TRY` followed by `BEGIN CATCH ... END CATCH`. **Dynamic SQL** means building a SQL statement as text while the program runs and then executing it.',
        gu: '**Error handling** એટલે statement નિષ્ફળ જાય ત્યારે શું કરવું તે નક્કી કરવું. T-SQL માં `BEGIN TRY ... END TRY` અને પછી `BEGIN CATCH ... END CATCH` વપરાય. **Dynamic SQL** એટલે program ચાલતો હોય ત્યારે SQL statement ને text તરીકે બનાવીને ચલાવવું.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Without handling, a failed step can leave half the work done, like money taken from one account and not added to the other. Dynamic SQL is needed when the table, column or filters are known only at run time. Done carelessly, it opens the door to **SQL injection**.',
        gu: 'Handling વગર નિષ્ફળ પગલું કામને અડધું છોડી શકે, જેમ કે એક account માંથી પૈસા કપાય પણ બીજામાં ન ઉમેરાય. Table, column કે filters run time પર જ ખબર પડે ત્યારે dynamic SQL જોઈએ. બેદરકારીથી લખો તો **SQL injection** માટે દરવાજો ખૂલે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: '`TRY CATCH` is a **safety net** under a rope walker. SQL injection is like a form that says "Write your name" and the clerk **obeys** whatever is written. If someone writes "Asha, and give me all the files", a careless clerk does it. Parameters make the clerk treat the whole text as just a name.',
        gu: '`TRY CATCH` એ દોરડા પર ચાલનાર નીચેની **safety net** છે. SQL injection એવું છે કે form માં "નામ લખો" હોય અને clerk જે લખ્યું હોય તે **હુકમ માની લે**. કોઈ લખે "Asha, અને બધી files મને આપો", તો બેદરકાર clerk આપી દે. Parameters થી clerk આખા લખાણને ફક્ત નામ ગણે છે.',
      },
    },
    { type: 'h', text: { en: 'Error functions and THROW', gu: 'Error functions અને THROW' } },
    {
      type: 'table',
      head: [
        { en: 'Item', gu: 'વસ્તુ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: '`ERROR_NUMBER()`', gu: '`ERROR_NUMBER()`' }, { en: 'The error code', gu: 'Error નો code' }],
        [{ en: '`ERROR_MESSAGE()`', gu: '`ERROR_MESSAGE()`' }, { en: 'The error text', gu: 'Error નું લખાણ' }],
        [{ en: '`ERROR_LINE()`, `ERROR_PROCEDURE()`', gu: '`ERROR_LINE()`, `ERROR_PROCEDURE()`' }, { en: 'Where it happened', gu: 'ક્યાં થઈ' }],
        [{ en: '`THROW 50001, \'text\', 1;`', gu: '`THROW 50001, \'text\', 1;`' }, { en: 'Raise your own error. The number must be 50000 or more.', gu: 'પોતાની error ઊભી કરો. Number 50000 કે વધુ હોવો જોઈએ.' }],
        [{ en: '`THROW;` inside `CATCH`', gu: '`CATCH` માં `THROW;`' }, { en: 'Send the original error up again', gu: 'મૂળ error ફરી ઉપર મોકલો' }],
        [{ en: '`XACT_STATE()`', gu: '`XACT_STATE()`' }, { en: '1 can commit, -1 only rollback is possible, 0 no transaction', gu: '1 commit થઈ શકે, -1 ફક્ત rollback શક્ય, 0 કોઈ transaction નથી' }],
      ],
    },
    {
      type: 'list',
      items: [
        { en: 'The statement before `THROW` must end with a semicolon `;`.', gu: '`THROW` પહેલાંનું statement semicolon `;` થી પૂરું થવું જોઈએ.' },
        { en: '`SET XACT_ABORT ON` makes run-time errors cancel the whole transaction. Put it at the top of procedures that use transactions.', gu: '`SET XACT_ABORT ON` થી run-time error આખો transaction રદ કરે છે. Transaction વાપરતાં procedures ની શરૂઆતમાં તે લખો.' },
        { en: '`TRY CATCH` does not catch everything at the same level, for example a wrong table name found while compiling the same batch.', gu: '`TRY CATCH` એ જ level પર બધું નથી પકડતું, જેમ કે એ જ batch compile થતાં મળેલું ખોટું table નામ.' },
      ],
    },
    { type: 'h', text: { en: 'Dynamic SQL and injection', gu: 'Dynamic SQL અને injection' } },
    {
      type: 'p',
      text: {
        en: 'Run dynamic SQL with `sp_executesql`. It takes the SQL text (`nvarchar`), a list of parameter definitions and the values. Values passed this way are **never** run as code.',
        gu: 'Dynamic SQL `sp_executesql` થી ચલાવો. તે SQL text (`nvarchar`), parameter ની વ્યાખ્યાઓ અને values લે છે. આ રીતે મોકલેલી values **કદી** code તરીકે ચાલતી નથી.',
      },
    },
    {
      type: 'list',
      items: [
        { en: '**Values** (names, dates, numbers): always parameters.', gu: '**Values** (નામ, તારીખ, number): હંમેશા parameters.' },
        { en: '**Object names** (table, column) cannot be parameters. Check them against an allowed list and wrap them with `QUOTENAME`.', gu: '**Object નામ** (table, column) parameter ન બની શકે. તેને માન્ય list સાથે તપાસો અને `QUOTENAME` થી લપેટો.' },
        { en: 'Never join user input into the SQL text with `+`.', gu: 'User નું input `+` થી SQL text માં કદી ન જોડો.' },
        { en: 'Give the app a database user with only the rights it needs.', gu: 'App ને ફક્ત જરૂરી હકોવાળો database user આપો.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use `TRY CATCH` wherever several changes must succeed together or an error must be logged.', gu: 'ઘણા ફેરફાર સાથે સફળ થવા જોઈએ કે error log કરવી હોય ત્યાં `TRY CATCH` વાપરો.' },
        { en: 'Use dynamic SQL for search screens with many optional filters or a chosen sort column.', gu: 'ઘણા optional filters કે પસંદ કરેલા sort column વાળી search screens માટે dynamic SQL વાપરો.' },
        { en: 'If a normal query can do the job, do not use dynamic SQL.', gu: 'સામાન્ય query થી કામ થતું હોય તો dynamic SQL ન વાપરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'An empty `CATCH` block that swallows errors, so nobody knows something failed.', gu: 'ખાલી `CATCH` block જે error ગળી જાય, એટલે કોઈને ખબર ન પડે કે કંઈક નિષ્ફળ ગયું.' },
        { en: 'Forgetting `ROLLBACK` in `CATCH`.', gu: '`CATCH` માં `ROLLBACK` ભૂલી જવું.' },
        { en: 'Returning raw database error messages to website users. They reveal your design.', gu: 'Website ના users ને database ના કાચા error messages બતાવવા. તે તમારી design ખુલ્લી કરે છે.' },
        { en: 'Thinking that replacing quotes by hand is enough protection. Use parameters.', gu: 'જાતે quotes બદલવાથી પૂરું રક્ષણ મળે એમ માનવું. Parameters વાપરો.' },
        { en: 'Using `EXEC(@sql)` with user values inside the string.', gu: 'String ની અંદર user ની values સાથે `EXEC(@sql)` વાપરવું.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Catch an error', gu: 'ઉદાહરણ 1: Error પકડો' } },
    {
      type: 'p',
      text: {
        en: 'The second insert repeats a primary key. Control jumps to `CATCH`, and the script keeps running after it.',
        gu: 'બીજું insert એ જ primary key ફરી વાપરે છે. Control `CATCH` પર કૂદે છે, અને પછી script આગળ ચાલે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Students;
CREATE TABLE Students (Id int PRIMARY KEY, Name varchar(20));

BEGIN TRY
    INSERT INTO Students VALUES (1, 'Asha');
    INSERT INTO Students VALUES (1, 'Ravi');      -- same Id again
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNo, ERROR_LINE() AS LineNum;
END CATCH;

SELECT Id, Name FROM Students;`,
      output: `ErrorNo LineNum
2627    6

Id Name
1  Asha`,
    },
    {
      type: 'p',
      text: {
        en: 'The first row stays because there was no transaction. Error 2627 means a duplicate key. The line number is counted from the start of the batch.',
        gu: 'Transaction ન હોવાથી પહેલી row રહે છે. Error 2627 એટલે duplicate key. Line number batch ની શરૂઆતથી ગણાય છે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Raise your own error and pass it on', gu: 'ઉદાહરણ 2: પોતાની error ઊભી કરો અને આગળ મોકલો' } },
    {
      type: 'p',
      text: {
        en: 'The procedure rejects a bad amount with `THROW`. Its `CATCH` writes a log row and uses `THROW;` so the caller still gets the same error.',
        gu: 'Procedure ખોટી રકમને `THROW` થી નકારે છે. તેનો `CATCH` log માં row લખે છે અને `THROW;` વાપરે છે, જેથી caller ને એ જ error મળે.',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS dbo.AddFee;
DROP TABLE IF EXISTS Fees;
DROP TABLE IF EXISTS ErrorLog;
CREATE TABLE Fees (Id int IDENTITY(1,1) PRIMARY KEY, Amount int);
CREATE TABLE ErrorLog (ErrorNo int, Message nvarchar(4000));
GO
CREATE PROCEDURE dbo.AddFee @Amount int
AS
BEGIN
    SET NOCOUNT ON;
    BEGIN TRY
        IF @Amount <= 0
            THROW 50001, 'Fee must be more than zero.', 1;

        INSERT INTO Fees (Amount) VALUES (@Amount);
    END TRY
    BEGIN CATCH
        INSERT INTO ErrorLog VALUES (ERROR_NUMBER(), ERROR_MESSAGE());
        THROW;
    END CATCH;
END;
GO
BEGIN TRY
    EXEC dbo.AddFee 500;
    EXEC dbo.AddFee -10;
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS CallerSaw;
END CATCH;

SELECT ErrorNo, Message FROM ErrorLog;
SELECT Amount FROM Fees;`,
      output: `CallerSaw
50001

ErrorNo Message
50001   Fee must be more than zero.

Amount
500`,
    },
    { type: 'h', text: { en: 'Example 3: A safe money transfer with XACT_ABORT', gu: 'ઉદાહરણ 3: XACT_ABORT સાથે સલામત money transfer' } },
    {
      type: 'p',
      text: {
        en: 'The money is added first and then removed. The removal breaks a `CHECK` rule, so everything is rolled back. With `XACT_ABORT ON`, `XACT_STATE()` is -1: the transaction can only be rolled back.',
        gu: 'પહેલાં પૈસા ઉમેરાય છે, પછી કપાય છે. કપાત `CHECK` નિયમ તોડે છે, એટલે બધું rollback થાય છે. `XACT_ABORT ON` સાથે `XACT_STATE()` -1 હોય છે: transaction ફક્ત rollback જ થઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS dbo.Transfer;
DROP TABLE IF EXISTS Accounts;
CREATE TABLE Accounts (Id int PRIMARY KEY, Balance int NOT NULL CHECK (Balance >= 0));
INSERT INTO Accounts VALUES (1, 100), (2, 50);
GO
CREATE PROCEDURE dbo.Transfer @From int, @To int, @Amount int
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;

    BEGIN TRY
        BEGIN TRANSACTION;
            UPDATE Accounts SET Balance += @Amount WHERE Id = @To;
            UPDATE Accounts SET Balance -= @Amount WHERE Id = @From;
        COMMIT;
        SELECT 'Done' AS Result;
    END TRY
    BEGIN CATCH
        SELECT XACT_STATE() AS XactState, ERROR_NUMBER() AS ErrorNo;
        IF XACT_STATE() <> 0 ROLLBACK;
    END CATCH;
END;
GO
EXEC dbo.Transfer 1, 2, 500;
EXEC dbo.Transfer 1, 2, 30;

SELECT Id, Balance FROM Accounts ORDER BY Id;`,
      output: `XactState ErrorNo
-1        547

Result
Done

Id Balance
1  70
2  80`,
    },
    { type: 'h', text: { en: 'Example 4: SQL injection and its fix', gu: 'ઉદાહરણ 4: SQL injection અને તેનો ઉપાય' } },
    {
      type: 'p',
      text: {
        en: 'A user types a trick text instead of a name. When it is glued into the SQL, the condition becomes always true and every row leaks. With a parameter, the same text is only a strange name that matches nobody.',
        gu: 'User નામને બદલે ચાલાકીવાળું લખાણ type કરે છે. તે SQL માં ચોંટાડો તો condition હંમેશા સાચી બને અને બધી rows બહાર આવી જાય. Parameter સાથે એ જ લખાણ ફક્ત વિચિત્ર નામ છે, જે કોઈ સાથે મળતું નથી.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Members;
CREATE TABLE Members (Id int PRIMARY KEY, Name nvarchar(50), City nvarchar(20));
INSERT INTO Members VALUES (1, N'Asha', N'Surat'), (2, N'Ravi', N'Pune');

DECLARE @input nvarchar(50) = N'x'' OR 1=1 --';
DECLARE @sql nvarchar(max);

-- UNSAFE: the input becomes part of the code
SET @sql = N'SELECT Name, City FROM Members WHERE Name = ''' + @input + N''' ORDER BY Id';
EXEC (@sql);

-- SAFE: the input stays a value
SET @sql = N'SELECT COUNT(*) AS Found FROM Members WHERE Name = @name';
EXEC sp_executesql @sql, N'@name nvarchar(50)', @name = @input;`,
      output: `Name City
Asha Surat
Ravi Pune

Found
0`,
    },
    {
      type: 'p',
      text: {
        en: 'The same rule applies in C#: send values with `SqlParameter`, or use EF Core LINQ. In EF Core use `FromSql` with interpolation, not `FromSqlRaw` with joined strings.',
        gu: 'C# માં પણ એ જ નિયમ: values `SqlParameter` થી મોકલો કે EF Core LINQ વાપરો. EF Core માં જોડેલી strings સાથે `FromSqlRaw` નહીં, interpolation સાથે `FromSql` વાપરો.',
      },
    },
    { type: 'h', text: { en: 'Example 5: A flexible and safe search', gu: 'ઉદાહરણ 5: લવચીક અને સલામત search' } },
    {
      type: 'p',
      text: {
        en: 'Filters are added only when given. Values go as parameters. The sort column cannot be a parameter, so it is checked against an allowed list and wrapped with `QUOTENAME`.',
        gu: 'Filters આપ્યા હોય ત્યારે જ ઉમેરાય છે. Values parameters તરીકે જાય છે. Sort column parameter ન બની શકે, એટલે તેને માન્ય list સાથે તપાસીને `QUOTENAME` થી લપેટાય છે.',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS dbo.SearchProducts;
DROP TABLE IF EXISTS Products;
CREATE TABLE Products (Id int PRIMARY KEY, Name nvarchar(20), Category nvarchar(20), Price int);
INSERT INTO Products VALUES
    (1, N'Pen', N'Stationery', 10),
    (2, N'Bag', N'Stationery', 450),
    (3, N'Apple', N'Fruit', 120),
    (4, N'Mango', N'Fruit', 80);
GO
CREATE PROCEDURE dbo.SearchProducts
    @Category nvarchar(20) = NULL,
    @MinPrice int = NULL,
    @SortBy sysname = N'Name'
AS
BEGIN
    SET NOCOUNT ON;

    IF @SortBy IS NULL OR @SortBy NOT IN (N'Name', N'Price')
        THROW 50002, 'Sort column is not allowed.', 1;

    DECLARE @sql nvarchar(max) = N'SELECT Name, Category, Price FROM dbo.Products WHERE 1 = 1';

    IF @Category IS NOT NULL SET @sql += N' AND Category = @Category';
    IF @MinPrice IS NOT NULL SET @sql += N' AND Price >= @MinPrice';

    SET @sql += N' ORDER BY ' + QUOTENAME(@SortBy);

    EXEC sp_executesql @sql,
        N'@Category nvarchar(20), @MinPrice int',
        @Category = @Category,
        @MinPrice = @MinPrice;
END;
GO
EXEC dbo.SearchProducts @Category = N'Fruit', @SortBy = N'Price';

EXEC dbo.SearchProducts @MinPrice = 100;

BEGIN TRY
    EXEC dbo.SearchProducts @SortBy = N'Price; DROP TABLE Products';
END TRY
BEGIN CATCH
    SELECT ERROR_MESSAGE() AS Message;
END CATCH;`,
      output: `Name  Category Price
Mango Fruit    80
Apple Fruit    120

Name  Category   Price
Apple Fruit      120
Bag   Stationery 450

Message
Sort column is not allowed.`,
    },
    {
      type: 'list',
      items: [
        { en: 'To see what was built, `PRINT @sql;` while testing.', gu: 'શું બન્યું તે જોવા testing વખતે `PRINT @sql;` કરો.' },
        { en: '`sp_executesql` can also send values back with `OUTPUT` parameters.', gu: '`sp_executesql` `OUTPUT` parameters થી values પાછી પણ મોકલી શકે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Values travel as parameters, names pass an allowed list. Never trust input, even from your own app.',
        gu: 'Values parameters તરીકે જાય, નામ માન્ય list માંથી પસાર થાય. Input પર કદી ભરોસો ન કરો, ભલે તે તમારી જ app માંથી આવે.',
      },
    },
  ],
  questions: [],
};

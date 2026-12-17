import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-stored-procedures',
  title: { en: 'Stored Procedures, Variables and Control Flow', gu: 'Stored Procedures, Variables અને Control Flow' },
  summary: {
    en: 'Save a set of SQL steps with a name, pass values in, get values back and make decisions with IF and WHILE.',
    gu: 'SQL ના પગલાંને નામ આપીને સાચવો, values મોકલો, values પાછી મેળવો અને IF અને WHILE થી નિર્ણય લો.',
  },
  difficulty: 'Medium',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **stored procedure** is a group of SQL statements saved inside the database under a name. You run it with `EXEC`. It can take **parameters**, change data, return result tables and use programming steps like `IF` and `WHILE`.',
        gu: '**Stored procedure** એટલે database ની અંદર નામ આપીને સાચવેલાં SQL statements નો સમૂહ. તેને `EXEC` થી ચલાવાય. તે **parameters** લઈ શકે, data બદલી શકે, result tables આપી શકે અને `IF` અને `WHILE` જેવાં programming પગલાં વાપરી શકે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'list',
      items: [
        { en: 'The same work is written once and used by many programs.', gu: 'એક જ કામ એક વાર લખાય અને ઘણા programs વાપરે.' },
        { en: 'Many steps run with **one call**, so there are fewer trips between the app and the database.', gu: 'ઘણાં પગલાં **એક જ call** માં ચાલે, એટલે app અને database વચ્ચે ઓછા ફેરા થાય.' },
        { en: 'You can allow a user to run the procedure without giving direct access to the tables.', gu: 'Tables પર સીધો access આપ્યા વગર user ને procedure ચલાવવા દઈ શકાય.' },
        { en: 'SQL Server can reuse the **execution plan**.', gu: 'SQL Server **execution plan** ફરી વાપરી શકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Ordering a **masala dosa**: you do not tell the cook every step. You say the name and give your choice ("extra butter"). The cook follows the saved recipe and gives you the dish. The name is the procedure, your choice is the parameter, the dish is the result.',
        gu: '**Masala dosa** મંગાવો ત્યારે તમે રસોઈયાને દરેક પગલું નથી કહેતા. તમે નામ બોલો છો અને પસંદગી કહો છો ("વધારે butter"). રસોઈયો સાચવેલી recipe પ્રમાણે વાનગી આપે છે. નામ એ procedure, પસંદગી એ parameter, વાનગી એ result.',
      },
    },
    { type: 'h', text: { en: 'Syntax', gu: 'Syntax' } },
    {
      type: 'p',
      text: {
        en: 'Write `CREATE PROCEDURE dbo.Name @p int AS BEGIN ... END`. Use `CREATE OR ALTER PROCEDURE` to change it later. Start the body with `SET NOCOUNT ON` so extra "rows affected" messages are not sent.',
        gu: '`CREATE PROCEDURE dbo.Name @p int AS BEGIN ... END` લખો. પછીથી બદલવા `CREATE OR ALTER PROCEDURE` વાપરો. Body ની શરૂઆતમાં `SET NOCOUNT ON` લખો, જેથી વધારાના "rows affected" messages ન મોકલાય.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Part', gu: 'ભાગ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Input parameter', gu: 'Input parameter' }, { en: 'A value you send in. It can have a default.', gu: 'તમે મોકલો તે value. તેને default આપી શકાય.' }],
        [{ en: '`OUTPUT` parameter', gu: '`OUTPUT` parameter' }, { en: 'Sends any data type back. Write `OUTPUT` both when creating and when calling.', gu: 'કોઈ પણ data type પાછો મોકલે. બનાવતી વખતે અને call કરતી વખતે, બંને જગ્યાએ `OUTPUT` લખો.' }],
        [{ en: '`RETURN`', gu: '`RETURN`' }, { en: 'Sends back one **int** status code and stops the procedure. 0 usually means success.', gu: 'એક **int** status code પાછો મોકલે અને procedure અટકાવે. 0 નો અર્થ સામાન્ય રીતે success.' }],
        [{ en: 'Result set', gu: 'Result set' }, { en: 'The rows from a `SELECT` inside the procedure.', gu: 'Procedure ની અંદરના `SELECT` ની rows.' }],
        [{ en: 'Variable', gu: 'Variable' }, { en: '`DECLARE @x int = 5;` Set it with `SET` or `SELECT`.', gu: '`DECLARE @x int = 5;` તેની value `SET` કે `SELECT` થી બદલો.' }],
      ],
    },
    { type: 'h', text: { en: 'IF and WHILE', gu: 'IF અને WHILE' } },
    {
      type: 'list',
      items: [
        { en: '`IF condition ... ELSE ...` chooses a path. Use `BEGIN ... END` when a path has more than one statement.', gu: '`IF condition ... ELSE ...` રસ્તો પસંદ કરે છે. એક કરતાં વધુ statements હોય તો `BEGIN ... END` વાપરો.' },
        { en: '`WHILE condition BEGIN ... END` repeats. `BREAK` leaves the loop and `CONTINUE` jumps to the next round.', gu: '`WHILE condition BEGIN ... END` પુનરાવર્તન કરે છે. `BREAK` loop છોડે છે અને `CONTINUE` આગલા ચક્ર પર જાય છે.' },
        { en: '`IF EXISTS (SELECT ...)` is a quick way to check whether a row is there.', gu: 'Row છે કે નહીં તે તપાસવા `IF EXISTS (SELECT ...)` ઝડપી રીત છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Work with many steps that must happen together, like placing an order.', gu: 'સાથે થવાં જ જોઈએ તેવાં ઘણાં પગલાં, જેમ કે order મૂકવો.' },
        { en: 'Heavy reports and bulk changes close to the data.', gu: 'ભારે reports અને data ની નજીક થતા bulk ફેરફાર.' },
        { en: 'For simple reads and writes, your app code or EF Core may be easier to maintain.', gu: 'સાદા read અને write માટે app code કે EF Core સંભાળવું સહેલું પડી શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Naming procedures with the `sp_` prefix. SQL Server treats it as a system procedure name.', gu: 'Procedure ના નામમાં `sp_` prefix વાપરવો. SQL Server તેને system procedure જેવું નામ ગણે છે.' },
        { en: 'Forgetting `OUTPUT` in the `EXEC` call. The variable then stays unchanged and no error is shown.', gu: '`EXEC` call માં `OUTPUT` ભૂલી જવું. તો variable બદલાતો નથી અને કોઈ error પણ દેખાતી નથી.' },
        { en: 'Using `RETURN` to send money or text. It can only send an int.', gu: '`RETURN` થી રકમ કે text મોકલવા. તે ફક્ત int મોકલી શકે.' },
        { en: 'A `WHILE` loop that never changes its counter, so it never ends.', gu: 'એવું `WHILE` loop જે counter બદલતું જ નથી, એટલે કદી પૂરું થતું નથી.' },
        { en: 'Writing a length-less `varchar` parameter. `varchar` alone means `varchar(1)` here and text is cut.', gu: 'Length વગરનો `varchar` parameter લખવો. અહીં એકલા `varchar` નો અર્થ `varchar(1)` થાય અને text કપાઈ જાય.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: Your first procedure', gu: 'ઉદાહરણ 1: તમારું પહેલું procedure' } },
    {
      type: 'p',
      text: {
        en: 'Create it once, then run it with `EXEC` whenever you need the list.',
        gu: 'એક વાર બનાવો, પછી list જોઈએ ત્યારે `EXEC` થી ચલાવો.',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS dbo.GetStudents;
DROP TABLE IF EXISTS Students;
CREATE TABLE Students (Id int PRIMARY KEY, Name varchar(20), City varchar(20));
INSERT INTO Students VALUES (1, 'Asha', 'Surat'), (2, 'Ravi', 'Rajkot');
GO
CREATE PROCEDURE dbo.GetStudents
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Id, Name, City FROM Students ORDER BY Id;
END;
GO
EXEC dbo.GetStudents;`,
      output: `Id Name City
1  Asha Surat
2  Ravi Rajkot`,
    },
    { type: 'h', text: { en: 'Example 2: Parameters with defaults', gu: 'ઉદાહરણ 2: Default વાળા parameters' } },
    {
      type: 'p',
      text: {
        en: '`@MinPrice` has a default of 0, so you may skip it. Passing values by name makes the call easy to read.',
        gu: '`@MinPrice` ની default value 0 છે, એટલે તેને છોડી શકાય. નામ સાથે values આપવાથી call વાંચવો સહેલો બને છે.',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS dbo.FindProducts;
DROP TABLE IF EXISTS Products;
CREATE TABLE Products (Id int PRIMARY KEY, Name varchar(20), Category varchar(20), Price int);
INSERT INTO Products VALUES (1, 'Pen', 'Stationery', 10), (2, 'Bag', 'Stationery', 450), (3, 'Mango', 'Fruit', 80);
GO
CREATE PROCEDURE dbo.FindProducts
    @Category varchar(20),
    @MinPrice int = 0
AS
BEGIN
    SET NOCOUNT ON;
    SELECT Name, Price
    FROM Products
    WHERE Category = @Category AND Price >= @MinPrice
    ORDER BY Price;
END;
GO
EXEC dbo.FindProducts @Category = 'Stationery';

EXEC dbo.FindProducts @Category = 'Stationery', @MinPrice = 100;`,
      output: `Name Price
Pen  10
Bag  450

Name Price
Bag  450`,
    },
    { type: 'h', text: { en: 'Example 3: OUTPUT parameters and return value', gu: 'ઉદાહરણ 3: OUTPUT parameters અને return value' } },
    {
      type: 'p',
      text: {
        en: 'The procedure sends the count and total back through `OUTPUT` parameters. The return value says whether the city had any orders.',
        gu: 'Procedure count અને total `OUTPUT` parameters થી પાછા મોકલે છે. Return value કહે છે કે city માં કોઈ order હતો કે નહીં.',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS dbo.CitySummary;
DROP TABLE IF EXISTS Orders;
CREATE TABLE Orders (Id int PRIMARY KEY, City varchar(20), Amount int);
INSERT INTO Orders VALUES (1, 'Surat', 500), (2, 'Surat', 700), (3, 'Pune', 300);
GO
CREATE PROCEDURE dbo.CitySummary
    @City varchar(20),
    @OrderCount int OUTPUT,
    @Total int OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SELECT @OrderCount = COUNT(*), @Total = ISNULL(SUM(Amount), 0)
    FROM Orders
    WHERE City = @City;

    IF @OrderCount = 0 RETURN 1;
    RETURN 0;
END;
GO
DECLARE @c int, @t int, @status int;

EXEC @status = dbo.CitySummary 'Surat', @c OUTPUT, @t OUTPUT;
SELECT @status AS Status, @c AS Orders, @t AS Total;

EXEC @status = dbo.CitySummary 'Delhi', @c OUTPUT, @t OUTPUT;
SELECT @status AS Status, @c AS Orders, @t AS Total;`,
      output: `Status Orders Total
0      2      1200

Status Orders Total
1      0      0`,
    },
    { type: 'h', text: { en: 'Example 4: Variables, IF and WHILE', gu: 'ઉદાહરણ 4: Variables, IF અને WHILE' } },
    {
      type: 'p',
      text: {
        en: 'The loop builds a savings plan month by month. `IF` marks the month when the goal is reached and `BREAK` stops the loop.',
        gu: 'Loop મહિને મહિને બચતની યોજના બનાવે છે. Goal પૂરો થાય તે મહિનાને `IF` ઓળખે છે અને `BREAK` loop અટકાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS dbo.SavingsPlan;
GO
CREATE PROCEDURE dbo.SavingsPlan
    @Monthly int,
    @Goal int
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @month int = 1, @saved int = 0;
    DECLARE @plan TABLE (MonthNo int, Saved int, Note varchar(20));

    WHILE @month <= 12
    BEGIN
        SET @saved += @Monthly;

        IF @saved >= @Goal
        BEGIN
            INSERT INTO @plan VALUES (@month, @saved, 'Goal reached');
            BREAK;
        END
        ELSE
            INSERT INTO @plan VALUES (@month, @saved, 'Keep saving');

        SET @month += 1;
    END;

    SELECT MonthNo, Saved, Note FROM @plan ORDER BY MonthNo;
END;
GO
EXEC dbo.SavingsPlan @Monthly = 3000, @Goal = 10000;`,
      output: `MonthNo Saved Note
1       3000  Keep saving
2       6000  Keep saving
3       9000  Keep saving
4       12000 Goal reached`,
    },
    { type: 'h', text: { en: 'Example 5: Place an order safely', gu: 'ઉદાહરણ 5: સલામત રીતે order મૂકો' } },
    {
      type: 'p',
      text: {
        en: 'A realistic procedure: it checks the input, reduces stock and saves the order inside one transaction. The stock check and the change happen in **one** `UPDATE`, so two buyers cannot take the same item.',
        gu: 'વ્યવહારુ procedure: તે input તપાસે છે, stock ઘટાડે છે અને order એક જ transaction માં સાચવે છે. Stock ની તપાસ અને ફેરફાર **એક જ** `UPDATE` માં થાય છે, એટલે બે ખરીદદાર એક જ વસ્તુ ન લઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS dbo.PlaceOrder;
DROP TABLE IF EXISTS ShopOrders;
DROP TABLE IF EXISTS Items;
CREATE TABLE Items (Id int PRIMARY KEY, Name varchar(20), Stock int NOT NULL);
CREATE TABLE ShopOrders (OrderId int IDENTITY(1,1) PRIMARY KEY, ItemId int, Qty int);
INSERT INTO Items VALUES (1, 'Notebook', 5);
GO
CREATE PROCEDURE dbo.PlaceOrder
    @ItemId int,
    @Qty int,
    @OrderId int OUTPUT
AS
BEGIN
    SET NOCOUNT ON;
    SET XACT_ABORT ON;          -- any run-time error rolls everything back
    SET @OrderId = NULL;

    IF @Qty <= 0 RETURN 1;      -- bad quantity

    BEGIN TRANSACTION;

    UPDATE Items SET Stock -= @Qty WHERE Id = @ItemId AND Stock >= @Qty;

    IF @@ROWCOUNT = 0
    BEGIN
        ROLLBACK;
        RETURN 2;               -- not enough stock
    END;

    INSERT INTO ShopOrders (ItemId, Qty) VALUES (@ItemId, @Qty);
    SET @OrderId = SCOPE_IDENTITY();

    COMMIT;
    RETURN 0;
END;
GO
DECLARE @id int, @status int;

EXEC @status = dbo.PlaceOrder 1, 3, @id OUTPUT;
SELECT @status AS Status, @id AS OrderId;

EXEC @status = dbo.PlaceOrder 1, 4, @id OUTPUT;
SELECT @status AS Status, @id AS OrderId;

SELECT Name, Stock FROM Items;`,
      output: `Status OrderId
0      1

Status OrderId
2      NULL

Name     Stock
Notebook 2`,
    },
    {
      type: 'list',
      items: [
        { en: 'From C#, set `CommandType.StoredProcedure` and always pass values as parameters.', gu: 'C# માંથી `CommandType.StoredProcedure` set કરો અને values હંમેશા parameters તરીકે મોકલો.' },
        { en: 'Write down what each return code means, so callers handle it correctly.', gu: 'દરેક return code નો અર્થ લખી રાખો, જેથી caller તેને સાચી રીતે સંભાળે.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Use a result set for rows, `OUTPUT` for single values and `RETURN` only for status.',
        gu: 'Rows માટે result set, એકલ values માટે `OUTPUT` અને ફક્ત status માટે `RETURN` વાપરો.',
      },
    },
  ],
  questions: [],
};

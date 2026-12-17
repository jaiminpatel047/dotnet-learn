import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-triggers',
  title: { en: 'Triggers', gu: 'Triggers' },
  summary: {
    en: 'Run code automatically when data changes: AFTER and INSTEAD OF triggers, inserted and deleted, and audit tables.',
    gu: 'Data બદલાય ત્યારે code આપમેળે ચલાવો: AFTER અને INSTEAD OF triggers, inserted અને deleted, અને audit tables.',
  },
  difficulty: 'Hard',
  minutes: 28,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **trigger** is a special procedure attached to a table or view. You never call it yourself. SQL Server runs it **automatically** when an `INSERT`, `UPDATE` or `DELETE` happens.',
        gu: '**Trigger** એટલે table કે view સાથે જોડાયેલું ખાસ procedure. તમે તેને જાતે call કરતા નથી. `INSERT`, `UPDATE` કે `DELETE` થાય ત્યારે SQL Server તેને **આપમેળે** ચલાવે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Some rules must hold no matter who changes the data: your app, another app or a person typing in SSMS. The common use is an **audit table** that records who changed what and when.',
        gu: 'અમુક નિયમો data કોણ બદલે તેની પરવા વગર લાગુ રહેવા જોઈએ: તમારી app, બીજી app કે SSMS માં લખતી વ્યક્તિ. સામાન્ય ઉપયોગ **audit table** છે, જે નોંધે છે કે કોણે, શું, ક્યારે બદલ્યું.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'A **door alarm** rings by itself when the door opens. Nobody presses a button. A CCTV register that notes every entry is like an audit trigger.',
        gu: '**દરવાજાનું alarm** દરવાજો ખૂલતાં જાતે વાગે છે. કોઈ button દબાવતું નથી. દરેક પ્રવેશ નોંધતું register audit trigger જેવું છે.',
      },
    },
    { type: 'h', text: { en: 'Two kinds of triggers', gu: 'બે પ્રકારનાં triggers' } },
    {
      type: 'table',
      head: [
        { en: 'Kind', gu: 'પ્રકાર' },
        { en: 'When it runs', gu: 'ક્યારે ચાલે' },
        { en: 'Typical use', gu: 'સામાન્ય ઉપયોગ' },
      ],
      rows: [
        [
          { en: '`AFTER` (same as `FOR`)', gu: '`AFTER` (`FOR` પણ એ જ)' },
          { en: 'After the change is done and constraints have passed', gu: 'ફેરફાર થઈ જાય અને constraints પાસ થાય પછી' },
          { en: 'Audit, checking a rule', gu: 'Audit, નિયમ તપાસવો' },
        ],
        [
          { en: '`INSTEAD OF`', gu: '`INSTEAD OF`' },
          { en: 'In place of the change. The original change does not happen.', gu: 'ફેરફારની જગ્યાએ. મૂળ ફેરફાર થતો નથી.' },
          { en: 'Soft delete, writing through a complex view', gu: 'Soft delete, જટિલ view દ્વારા લખવું' },
        ],
      ],
    },
    { type: 'h', text: { en: 'The inserted and deleted tables', gu: 'inserted અને deleted tables' } },
    {
      type: 'p',
      text: {
        en: 'Inside a trigger you get two temporary, read-only tables. They have the same columns as your table.',
        gu: 'Trigger ની અંદર તમને બે કામચલાઉ, ફક્ત વાંચી શકાય તેવી tables મળે છે. તેમાં તમારી table જેવા જ columns હોય છે.',
      },
    },
    {
      type: 'table',
      head: [
        { en: 'Action', gu: 'ક્રિયા' },
        { en: '`inserted` holds', gu: '`inserted` માં' },
        { en: '`deleted` holds', gu: '`deleted` માં' },
      ],
      rows: [
        [{ en: '`INSERT`', gu: '`INSERT`' }, { en: 'New rows', gu: 'નવી rows' }, { en: 'Nothing', gu: 'કંઈ નહીં' }],
        [{ en: '`UPDATE`', gu: '`UPDATE`' }, { en: 'New values', gu: 'નવી values' }, { en: 'Old values', gu: 'જૂની values' }],
        [{ en: '`DELETE`', gu: '`DELETE`' }, { en: 'Nothing', gu: 'કંઈ નહીં' }, { en: 'Removed rows', gu: 'કાઢેલી rows' }],
      ],
    },
    { type: 'h', text: { en: 'The most important rule: many rows', gu: 'સૌથી અગત્યનો નિયમ: ઘણી rows' } },
    {
      type: 'p',
      text: {
        en: 'A trigger runs **once per statement**, not once per row. If one `UPDATE` changes 100 rows, the trigger runs once and `inserted` has 100 rows. Always work with `inserted` and `deleted` as **tables**, using joins.',
        gu: 'Trigger **દરેક statement દીઠ એક વાર** ચાલે છે, દરેક row દીઠ નહીં. એક `UPDATE` 100 rows બદલે તો trigger એક જ વાર ચાલે અને `inserted` માં 100 rows હોય. હંમેશા `inserted` અને `deleted` ને **tables** ગણીને joins વાપરો.',
      },
    },
    { type: 'h', text: { en: 'When to use it', gu: 'ક્યારે વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Use a trigger for auditing and for rules that constraints cannot express.', gu: 'Auditing માટે અને constraints થી ન લખાય તેવા નિયમો માટે trigger વાપરો.' },
        { en: 'Prefer `PRIMARY KEY`, `UNIQUE`, `CHECK`, `FOREIGN KEY` and `DEFAULT` first. They are simpler and faster.', gu: 'પહેલાં `PRIMARY KEY`, `UNIQUE`, `CHECK`, `FOREIGN KEY` અને `DEFAULT` ને પસંદ કરો. તે સાદાં અને ઝડપી છે.' },
        { en: 'For full row history, SQL Server **temporal tables** can do it without a trigger.', gu: 'Row ના પૂરા history માટે SQL Server ની **temporal tables** trigger વગર કામ કરે છે.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Writing `SELECT @id = Id FROM inserted` and handling only one row.', gu: '`SELECT @id = Id FROM inserted` લખીને ફક્ત એક row સંભાળવી.' },
        { en: 'Slow work inside a trigger, like calling another server. The user waits and locks stay held.', gu: 'Trigger માં ધીમું કામ કરવું, જેમ કે બીજા server ને call. User રાહ જુએ અને locks પકડાયેલા રહે.' },
        { en: 'Returning result sets from a trigger. Apps do not expect them.', gu: 'Trigger માંથી result sets પાછા આપવા. Apps તેની અપેક્ષા રાખતી નથી.' },
        { en: 'Hiding business logic in triggers, so others cannot understand why data changed.', gu: 'Business logic triggers માં છુપાવવો, જેથી બીજાને સમજાય નહીં કે data કેમ બદલાયો.' },
        { en: 'With EF Core 7 or later, not telling it about the trigger. Use `ToTable(t => t.HasTrigger("name"))`, or saving may fail.', gu: 'EF Core 7 કે પછીના version માં trigger વિશે ન જણાવવું. `ToTable(t => t.HasTrigger("name"))` વાપરો, નહીં તો save નિષ્ફળ થઈ શકે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: An AFTER INSERT trigger', gu: 'ઉદાહરણ 1: AFTER INSERT trigger' } },
    {
      type: 'p',
      text: {
        en: 'Every new student gets a welcome message. The trigger reads all new rows from `inserted`.',
        gu: 'દરેક નવા student માટે welcome message બને છે. Trigger `inserted` માંથી બધી નવી rows વાંચે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Messages;
DROP TABLE IF EXISTS Students;
CREATE TABLE Students (Id int PRIMARY KEY, Name varchar(20));
CREATE TABLE Messages (Id int IDENTITY(1,1) PRIMARY KEY, Body varchar(50));
GO
CREATE TRIGGER trg_Students_Welcome ON Students
AFTER INSERT
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO Messages (Body)
    SELECT CONCAT('Welcome ', Name) FROM inserted ORDER BY Id;
END;
GO
INSERT INTO Students VALUES (1, 'Asha'), (2, 'Ravi');

SELECT Id, Body FROM Messages ORDER BY Id;`,
      output: `Id Body
1  Welcome Asha
2  Welcome Ravi`,
    },
    {
      type: 'p',
      text: {
        en: 'Dropping a table also drops its triggers, so no separate `DROP TRIGGER` is needed here.',
        gu: 'Table drop કરવાથી તેના triggers પણ drop થાય છે, એટલે અહીં અલગ `DROP TRIGGER` ની જરૂર નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 2: The single row mistake', gu: 'ઉદાહરણ 2: એક row વાળી ભૂલ' } },
    {
      type: 'p',
      text: {
        en: 'This trigger uses a variable, so it logs only one row even when three rows are updated. Then we replace it with a correct set-based version.',
        gu: 'આ trigger variable વાપરે છે, એટલે ત્રણ rows update થાય તો પણ ફક્ત એક row નોંધે છે. પછી તેને સાચા set-based version થી બદલીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS StockLog;
DROP TABLE IF EXISTS Stock;
CREATE TABLE Stock (Id int PRIMARY KEY, Qty int);
CREATE TABLE StockLog (ItemId int);
INSERT INTO Stock VALUES (1, 10), (2, 20), (3, 30);
GO
CREATE TRIGGER trg_Stock_Log ON Stock
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    DECLARE @id int;
    SELECT @id = Id FROM inserted;          -- wrong: keeps only one Id
    INSERT INTO StockLog VALUES (@id);
END;
GO
UPDATE Stock SET Qty += 1;
SELECT COUNT(*) AS WrongTriggerLogged FROM StockLog;

DELETE FROM StockLog;
GO
ALTER TRIGGER trg_Stock_Log ON Stock
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO StockLog (ItemId)
    SELECT Id FROM inserted;                -- right: takes every row
END;
GO
UPDATE Stock SET Qty += 1;
SELECT COUNT(*) AS RightTriggerLogged FROM StockLog;`,
      output: `WrongTriggerLogged
1

RightTriggerLogged
3`,
    },
    { type: 'h', text: { en: 'Example 3: An audit table for all changes', gu: 'ઉદાહરણ 3: બધા ફેરફાર માટે audit table' } },
    {
      type: 'p',
      text: {
        en: 'One trigger handles insert, update and delete. A `FULL JOIN` of `inserted` and `deleted` tells which action happened for each row. `SUSER_SNAME()` and `SYSDATETIME()` can fill who and when.',
        gu: 'એક જ trigger insert, update અને delete સંભાળે છે. `inserted` અને `deleted` નો `FULL JOIN` કહે છે કે દરેક row પર કઈ ક્રિયા થઈ. કોણે અને ક્યારે ભરવા `SUSER_SNAME()` અને `SYSDATETIME()` ઉપયોગી છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS SalaryAudit;
DROP TABLE IF EXISTS Staff;
CREATE TABLE Staff (Id int PRIMARY KEY, Salary int);
CREATE TABLE SalaryAudit (
    AuditId int IDENTITY(1,1) PRIMARY KEY,
    StaffId int,
    Action varchar(10),
    OldSalary int,
    NewSalary int,
    ChangedBy sysname DEFAULT SUSER_SNAME(),
    ChangedAt datetime2 DEFAULT SYSDATETIME()
);
GO
CREATE TRIGGER trg_Staff_Audit ON Staff
AFTER INSERT, UPDATE, DELETE
AS
BEGIN
    SET NOCOUNT ON;
    INSERT INTO SalaryAudit (StaffId, Action, OldSalary, NewSalary)
    SELECT
        COALESCE(i.Id, d.Id),
        CASE
            WHEN d.Id IS NULL THEN 'Insert'
            WHEN i.Id IS NULL THEN 'Delete'
            ELSE 'Update'
        END,
        d.Salary,
        i.Salary
    FROM inserted AS i
    FULL JOIN deleted AS d ON d.Id = i.Id
    ORDER BY COALESCE(i.Id, d.Id);
END;
GO
INSERT INTO Staff VALUES (1, 30000), (2, 40000);
UPDATE Staff SET Salary += 5000;
DELETE FROM Staff WHERE Id = 2;

SELECT StaffId, Action, OldSalary, NewSalary
FROM SalaryAudit
ORDER BY AuditId;`,
      output: `StaffId Action OldSalary NewSalary
1       Insert NULL      30000
2       Insert NULL      40000
1       Update 30000     35000
2       Update 40000     45000
2       Delete 45000     NULL`,
    },
    {
      type: 'p',
      text: {
        en: 'This join works because `Id` never changes. If a key can be updated, the pair cannot be matched this way. The `ChangedBy` and `ChangedAt` values differ on every machine, so they are not selected here.',
        gu: 'આ join ચાલે છે કારણ કે `Id` બદલાતો નથી. Key update થઈ શકતી હોય તો જોડી આ રીતે ન મળે. `ChangedBy` અને `ChangedAt` દરેક machine પર જુદા હોય છે, એટલે અહીં select કર્યા નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Reject a bad change', gu: 'ઉદાહરણ 4: ખોટો ફેરફાર નકારો' } },
    {
      type: 'p',
      text: {
        en: 'The rule "salary can never go down" compares old and new values, which a `CHECK` constraint cannot do. `THROW` inside the trigger cancels the **whole statement**, including rows that were fine.',
        gu: '"Salary કદી ઘટી ન શકે" નિયમ જૂની અને નવી value સરખાવે છે, જે `CHECK` constraint કરી ન શકે. Trigger માં `THROW` **આખું statement** રદ કરે છે, સાચી rows સહિત.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Workers;
CREATE TABLE Workers (Id int PRIMARY KEY, Name varchar(20), Salary int);
INSERT INTO Workers VALUES (1, 'Nisha', 30000), (2, 'Imran', 40000);
GO
CREATE TRIGGER trg_Workers_NoPayCut ON Workers
AFTER UPDATE
AS
BEGIN
    SET NOCOUNT ON;
    IF EXISTS (
        SELECT 1
        FROM inserted AS i
        JOIN deleted AS d ON d.Id = i.Id
        WHERE i.Salary < d.Salary
    )
        THROW 50001, 'Salary cannot be reduced.', 1;
END;
GO
BEGIN TRY
    UPDATE Workers SET Salary = 35000;      -- raise for Nisha, cut for Imran
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNo, ERROR_MESSAGE() AS Message;
END CATCH;

SELECT Name, Salary FROM Workers ORDER BY Id;`,
      output: `ErrorNo Message
50001   Salary cannot be reduced.

Name  Salary
Nisha 30000
Imran 40000`,
    },
    { type: 'h', text: { en: 'Example 5: INSTEAD OF DELETE for soft delete', gu: 'ઉદાહરણ 5: Soft delete માટે INSTEAD OF DELETE' } },
    {
      type: 'p',
      text: {
        en: 'Shops often must not lose customer records. This trigger turns every `DELETE` into an `UPDATE` that marks the row as deleted. A view shows only active customers.',
        gu: 'દુકાનોએ ઘણી વાર customer ના records ગુમાવવાના નથી હોતા. આ trigger દરેક `DELETE` ને એવા `UPDATE` માં ફેરવે છે જે row ને deleted તરીકે ચિહ્નિત કરે. View ફક્ત active customers બતાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP VIEW IF EXISTS ActiveCustomers;
DROP TABLE IF EXISTS ShopCustomers;
CREATE TABLE ShopCustomers (Id int PRIMARY KEY, Name varchar(20), IsDeleted bit NOT NULL DEFAULT 0);
INSERT INTO ShopCustomers (Id, Name) VALUES (1, 'Priya'), (2, 'Farhan'), (3, 'Kiran');
GO
CREATE VIEW ActiveCustomers AS
SELECT Id, Name FROM ShopCustomers WHERE IsDeleted = 0;
GO
CREATE TRIGGER trg_ShopCustomers_SoftDelete ON ShopCustomers
INSTEAD OF DELETE
AS
BEGIN
    SET NOCOUNT ON;
    UPDATE c SET IsDeleted = 1
    FROM ShopCustomers AS c
    JOIN deleted AS d ON d.Id = c.Id;
END;
GO
DELETE FROM ShopCustomers WHERE Id IN (1, 2);

SELECT Id, Name, IsDeleted FROM ShopCustomers ORDER BY Id;
SELECT Id, Name FROM ActiveCustomers ORDER BY Id;`,
      output: `Id Name   IsDeleted
1  Priya  1
2  Farhan 1
3  Kiran  0

Id Name
3  Kiran`,
    },
    {
      type: 'list',
      items: [
        { en: 'A table with an `INSTEAD OF DELETE` trigger cannot also have a cascading delete foreign key.', gu: '`INSTEAD OF DELETE` trigger વાળી table પર cascading delete foreign key ન રાખી શકાય.' },
        { en: 'You can pause a trigger with `DISABLE TRIGGER name ON table` and turn it back with `ENABLE TRIGGER`. Do this with care.', gu: '`DISABLE TRIGGER name ON table` થી trigger રોકી શકાય અને `ENABLE TRIGGER` થી ફરી ચાલુ થાય. આ સાવધાનીથી કરો.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Before saving any trigger, ask: "What happens if this statement changes 1000 rows, or zero rows?"',
        gu: 'કોઈ પણ trigger save કરતાં પહેલાં પૂછો: "આ statement 1000 rows બદલે, કે એક પણ નહીં, તો શું થાય?"',
      },
    },
  ],
  questions: [],
};

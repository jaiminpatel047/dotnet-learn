import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-security-permissions',
  title: { en: 'Security and Permissions', gu: 'Security અને Permissions' },
  summary: {
    en: 'Decide who can see and change what: users, roles, GRANT, DENY, REVOKE, schemas, row level security and data masking.',
    gu: 'કોણ શું જોઈ અને બદલી શકે તે નક્કી કરો: users, roles, GRANT, DENY, REVOKE, schemas, row level security અને data masking.',
  },
  difficulty: 'Medium',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'SQL Server security answers two questions. **Authentication**: who are you? **Authorization**: what are you allowed to do? This lesson is mostly about the second one.',
        gu: 'SQL Server security બે સવાલના જવાબ આપે છે. **Authentication**: તમે કોણ છો? **Authorization**: તમને શું કરવાની છૂટ છે? આ lesson મોટે ભાગે બીજા સવાલ વિશે છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'If your application connects as an administrator, one bug or one SQL injection can read or delete everything. With **least privilege**, each user gets only what the job needs, so the damage stays small.',
        gu: 'તમારી application administrator તરીકે connect થાય તો એક bug કે એક SQL injection બધું વાંચી કે delete કરી શકે. **Least privilege** માં દરેક user ને કામ પૂરતી જ છૂટ મળે, એટલે નુકસાન નાનું રહે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'In a school, the gate pass lets you enter the building. A teacher\'s key opens classrooms, and only the principal opens the record room. Nobody gets every key just because it is easier.',
        gu: 'School માં gate pass થી building માં આવી શકાય. શિક્ષકની ચાવી classrooms ખોલે, અને record room ફક્ત principal ખોલે. સહેલું પડે એટલા માટે કોઈને બધી ચાવીઓ નથી અપાતી.',
      },
    },
    { type: 'h', text: { en: 'The main words', gu: 'મુખ્ય શબ્દો' } },
    {
      type: 'table',
      head: [
        { en: 'Word', gu: 'શબ્દ' },
        { en: 'Meaning', gu: 'અર્થ' },
      ],
      rows: [
        [{ en: 'Login', gu: 'Login' }, { en: 'Lets you connect to the server.', gu: 'Server સાથે connect થવા દે છે.' }],
        [{ en: 'User', gu: 'User' }, { en: 'Your identity inside one database.', gu: 'એક database ની અંદર તમારી ઓળખ.' }],
        [{ en: 'Role', gu: 'Role' }, { en: 'A group of users. Give permissions to the role, then add members.', gu: 'Users નો સમૂહ. Role ને permissions આપો, પછી members ઉમેરો.' }],
        [{ en: 'Schema', gu: 'Schema' }, { en: 'A folder for tables and other objects, such as `Sales.Orders`.', gu: 'Tables અને બીજા objects નું folder, જેમ કે `Sales.Orders`.' }],
        [{ en: 'GRANT', gu: 'GRANT' }, { en: 'Allow.', gu: 'છૂટ આપો.' }],
        [{ en: 'DENY', gu: 'DENY' }, { en: 'Forbid. It beats GRANT.', gu: 'મનાઈ કરો. તે GRANT પર ભારે પડે.' }],
        [{ en: 'REVOKE', gu: 'REVOKE' }, { en: 'Remove an earlier GRANT or DENY.', gu: 'પહેલાંનું GRANT કે DENY હટાવો.' }],
      ],
    },
    {
      type: 'p',
      text: {
        en: 'In the examples we use `CREATE USER ... WITHOUT LOGIN`. Such a user needs no password and cannot connect from outside. `EXECUTE AS USER` lets you act as that user, and `REVERT` brings you back.',
        gu: 'Examples માં આપણે `CREATE USER ... WITHOUT LOGIN` વાપરીએ છીએ. આવા user ને password જોઈતો નથી અને તે બહારથી connect થઈ શકતો નથી. `EXECUTE AS USER` થી તમે એ user તરીકે વર્તી શકો, અને `REVERT` થી પાછા આવો.',
      },
    },
    {
      type: 'code',
      code: `GRANT  SELECT, INSERT ON dbo.Marks       TO SomeUserOrRole;
DENY   DELETE         ON dbo.Marks       TO SomeUserOrRole;
REVOKE INSERT         ON dbo.Marks       FROM SomeUserOrRole;
GRANT  EXECUTE        ON SCHEMA::Billing TO SomeUserOrRole;
ALTER ROLE Teachers ADD MEMBER SomeUser;`,
    },
    { type: 'h', text: { en: 'Row level security and data masking', gu: 'Row level security અને data masking' } },
    {
      type: 'list',
      items: [
        { en: '**Row level security (RLS)** hides rows. A small function decides which rows the current user may see, and a security policy attaches it to the table.', gu: '**Row level security (RLS)** rows છુપાવે છે. એક નાનું function નક્કી કરે છે કે હાલનો user કઈ rows જોઈ શકે, અને security policy તેને table સાથે જોડે છે.' },
        { en: '**Dynamic data masking** hides part of a column in the result, for example showing only the last 4 digits. The stored data does not change.', gu: '**Dynamic data masking** પરિણામમાં column નો અમુક ભાગ છુપાવે છે, જેમ કે ફક્ત છેલ્લા 4 આંકડા બતાવવા. સંગ્રહેલો data બદલાતો નથી.' },
        { en: 'Masking is a convenience, not strong security. A user can still guess values with `WHERE` conditions.', gu: 'Masking સગવડ છે, મજબૂત security નથી. User `WHERE` conditions થી values નો અંદાજ કાઢી શકે છે.' },
      ],
    },
    { type: 'h', text: { en: 'When to use what', gu: 'ક્યારે શું વાપરવું' } },
    {
      type: 'list',
      items: [
        { en: 'Always: a separate user for the application, with only the permissions it needs.', gu: 'હંમેશા: application માટે અલગ user, ફક્ત જરૂરી permissions સાથે.' },
        { en: 'Roles when more than one person does the same job.', gu: 'એકથી વધુ લોકો એક જ કામ કરતા હોય ત્યારે roles.' },
        { en: 'RLS when many branches or customers share one table.', gu: 'ઘણી branches કે customers એક table વાપરતા હોય ત્યારે RLS.' },
        { en: 'Masking for support staff who need to see the record but not the full phone number.', gu: 'જેમને record જોવો પડે પણ આખો phone નંબર નહીં, તેવા support staff માટે masking.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Adding the application user to `db_owner` to make an error go away.', gu: 'Error દૂર કરવા application user ને `db_owner` માં ઉમેરવો.' },
        { en: 'Giving permissions to each person one by one instead of to a role.', gu: 'Role ને બદલે દરેક વ્યક્તિને એક-એક permission આપવી.' },
        { en: 'Thinking permissions stop SQL injection. You still need **parameters** in your code.', gu: 'Permissions SQL injection રોકે છે એમ માનવું. Code માં **parameters** તો જોઈએ જ.' },
        { en: 'Writing real passwords inside scripts or source code.', gu: 'Scripts કે source code માં સાચા passwords લખવા.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: A user who can only read', gu: 'ઉદાહરણ 1: ફક્ત વાંચી શકે તેવો user' } },
    {
      type: 'p',
      text: {
        en: 'We give `SELECT` only. Reading works, and inserting fails with error 229 (permission denied).',
        gu: 'આપણે ફક્ત `SELECT` આપીએ છીએ. વાંચવાનું ચાલે છે, અને insert error 229 (permission denied) સાથે નિષ્ફળ જાય છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Marks;
DROP USER IF EXISTS ReportViewer;

CREATE TABLE Marks (Student varchar(20) PRIMARY KEY, Score int NOT NULL);
INSERT INTO Marks VALUES ('Asha', 91), ('Ravi', 78);

CREATE USER ReportViewer WITHOUT LOGIN;
GRANT SELECT ON dbo.Marks TO ReportViewer;

EXECUTE AS USER = 'ReportViewer';

SELECT Student, Score FROM Marks ORDER BY Student;

BEGIN TRY
    INSERT INTO Marks VALUES ('Kiran', 100);
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNo;
END CATCH;

REVERT;`,
      output: `Student Score
Asha    91
Ravi    78

ErrorNo
229`,
    },
    { type: 'h', text: { en: 'Example 2: Roles, DENY and REVOKE', gu: 'ઉદાહરણ 2: Roles, DENY અને REVOKE' } },
    {
      type: 'p',
      text: {
        en: 'Both teachers get rights from one role. Then one of them is denied `UPDATE`, and later the deny is revoked. `HAS_PERMS_BY_NAME` returns 1 when the current user has the permission.',
        gu: 'બંને શિક્ષકોને એક role માંથી હક મળે છે. પછી એકને `UPDATE` deny થાય છે, અને પછી deny revoke થાય છે. હાલના user પાસે permission હોય તો `HAS_PERMS_BY_NAME` 1 આપે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Attendance;
DROP USER IF EXISTS NehaTeacher;
DROP USER IF EXISTS ImranTeacher;
DROP ROLE IF EXISTS Teachers;

CREATE TABLE Attendance (Id int PRIMARY KEY, Present bit NOT NULL);

CREATE ROLE Teachers;
GRANT SELECT, UPDATE ON dbo.Attendance TO Teachers;

CREATE USER NehaTeacher  WITHOUT LOGIN;
CREATE USER ImranTeacher WITHOUT LOGIN;
ALTER ROLE Teachers ADD MEMBER NehaTeacher;
ALTER ROLE Teachers ADD MEMBER ImranTeacher;

DENY UPDATE ON dbo.Attendance TO ImranTeacher;

EXECUTE AS USER = 'NehaTeacher';
SELECT 'Neha' AS Who, HAS_PERMS_BY_NAME('dbo.Attendance', 'OBJECT', 'UPDATE') AS CanUpdate;
REVERT;

EXECUTE AS USER = 'ImranTeacher';
SELECT 'Imran' AS Who, HAS_PERMS_BY_NAME('dbo.Attendance', 'OBJECT', 'UPDATE') AS CanUpdate;
REVERT;

REVOKE UPDATE ON dbo.Attendance FROM ImranTeacher;

EXECUTE AS USER = 'ImranTeacher';
SELECT 'Imran after REVOKE' AS Who,
       HAS_PERMS_BY_NAME('dbo.Attendance', 'OBJECT', 'UPDATE') AS CanUpdate;
REVERT;`,
      output: `Who  CanUpdate
Neha 1

Who   CanUpdate
Imran 0

Who                CanUpdate
Imran after REVOKE 1`,
    },
    {
      type: 'p',
      text: {
        en: 'The role still granted `UPDATE`, but the personal `DENY` won. `REVOKE` only removed that deny, so the role permission worked again.',
        gu: 'Role હજી `UPDATE` આપતો હતો, પણ વ્યક્તિગત `DENY` જીત્યું. `REVOKE` એ ફક્ત તે deny હટાવ્યું, એટલે role ની permission ફરી ચાલી.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Schema and stored procedure', gu: 'ઉદાહરણ 3: Schema અને stored procedure' } },
    {
      type: 'p',
      text: {
        en: 'The cashier may run procedures in the `Billing` schema but has no right on the table. This works because the procedure and table have the same owner (**ownership chaining**).',
        gu: 'Cashier `Billing` schema ની procedures ચલાવી શકે છે પણ table પર કોઈ હક નથી. Procedure અને table નો owner એક જ હોવાથી આ ચાલે છે (**ownership chaining**).',
      },
    },
    {
      type: 'code',
      code: `DROP PROCEDURE IF EXISTS Billing.AddPayment;
DROP TABLE IF EXISTS Billing.Payments;
DROP SCHEMA IF EXISTS Billing;
DROP USER IF EXISTS Cashier;
GO
CREATE SCHEMA Billing;
GO
CREATE TABLE Billing.Payments (Id int IDENTITY PRIMARY KEY, Amount int NOT NULL);
GO
CREATE PROCEDURE Billing.AddPayment @Amount int AS
BEGIN
    SET NOCOUNT ON;
    IF @Amount <= 0 THROW 50001, 'Amount must be positive', 1;
    INSERT INTO Billing.Payments (Amount) VALUES (@Amount);
    SELECT COUNT(*) AS Payments, SUM(Amount) AS Total FROM Billing.Payments;
END;
GO
CREATE USER Cashier WITHOUT LOGIN;
GRANT EXECUTE ON SCHEMA::Billing TO Cashier;

EXECUTE AS USER = 'Cashier';

EXEC Billing.AddPayment @Amount = 500;

BEGIN TRY
    DELETE FROM Billing.Payments;
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS DirectDeleteError;
END CATCH;

REVERT;`,
      output: `Payments Total
1        500

DirectDeleteError
229`,
    },
    {
      type: 'p',
      text: {
        en: 'This is a very safe design: the user can do only what your procedures allow, with their checks.',
        gu: 'આ બહુ સલામત design છે: user ફક્ત એટલું જ કરી શકે જે તમારી procedures તેમની ચકાસણી સાથે કરવા દે.',
      },
    },
    { type: 'h', text: { en: 'Example 4: Row level security', gu: 'ઉદાહરણ 4: Row level security' } },
    {
      type: 'p',
      text: {
        en: 'Each branch user sees only the rows of that branch. The function compares the `Manager` column with `USER_NAME()`.',
        gu: 'દરેક branch user ને ફક્ત પોતાની branch ની rows દેખાય છે. Function `Manager` column ને `USER_NAME()` સાથે સરખાવે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP SECURITY POLICY IF EXISTS Sec.SalesPolicy;
DROP FUNCTION IF EXISTS Sec.OwnRows;
DROP TABLE IF EXISTS BranchSales;
DROP SCHEMA IF EXISTS Sec;
DROP USER IF EXISTS SuratManager;
DROP USER IF EXISTS RajkotManager;
GO
CREATE SCHEMA Sec;
GO
CREATE TABLE BranchSales (Id int PRIMARY KEY, Manager sysname NOT NULL, Amount int NOT NULL);
INSERT INTO BranchSales VALUES
(1, 'SuratManager', 100), (2, 'RajkotManager', 200), (3, 'SuratManager', 300);

CREATE USER SuratManager  WITHOUT LOGIN;
CREATE USER RajkotManager WITHOUT LOGIN;
GRANT SELECT ON dbo.BranchSales TO SuratManager;
GRANT SELECT ON dbo.BranchSales TO RajkotManager;
GO
CREATE FUNCTION Sec.OwnRows (@Manager sysname)
RETURNS TABLE
WITH SCHEMABINDING
AS
    RETURN SELECT 1 AS Allowed WHERE @Manager = USER_NAME();
GO
CREATE SECURITY POLICY Sec.SalesPolicy
    ADD FILTER PREDICATE Sec.OwnRows(Manager) ON dbo.BranchSales
    WITH (STATE = ON);
GO
EXECUTE AS USER = 'SuratManager';
SELECT Id, Amount FROM BranchSales ORDER BY Id;
REVERT;

EXECUTE AS USER = 'RajkotManager';
SELECT Id, Amount FROM BranchSales ORDER BY Id;
REVERT;`,
      output: `Id Amount
1  100
3  300

Id Amount
2  200`,
    },
    {
      type: 'list',
      items: [
        { en: 'The same `SELECT` gives different rows. Nobody has to remember to add `WHERE`.', gu: 'એ જ `SELECT` જુદી rows આપે છે. કોઈએ `WHERE` ઉમેરવાનું યાદ રાખવું પડતું નથી.' },
        { en: 'The filter applies to administrators too. With this function, even you see no rows without `EXECUTE AS`.', gu: 'Filter administrators પર પણ લાગે છે. આ function સાથે `EXECUTE AS` વગર તમને પણ એકે row ન દેખાય.' },
        { en: 'A filter does not stop inserting rows for another branch. Add a `BLOCK PREDICATE` for that.', gu: 'Filter બીજી branch ની row insert કરતાં રોકતું નથી. તે માટે `BLOCK PREDICATE` ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'Example 5: Mask personal data for support staff', gu: 'ઉદાહરણ 5: Support staff માટે અંગત data mask કરો' } },
    {
      type: 'p',
      text: {
        en: 'The helpdesk user sees masked values. After `GRANT UNMASK`, the same user sees the real ones. The data here is made up.',
        gu: 'Helpdesk user ને mask થયેલી values દેખાય છે. `GRANT UNMASK` પછી એ જ user ને સાચી values દેખાય છે. અહીંનો data બનાવટી છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Members;
DROP USER IF EXISTS Helpdesk;

CREATE TABLE Members
(
    Id     int PRIMARY KEY,
    Name   varchar(20) NOT NULL,
    Email  varchar(50) MASKED WITH (FUNCTION = 'email()') NOT NULL,
    Phone  varchar(15) MASKED WITH (FUNCTION = 'partial(0, "XXXXXX", 4)') NOT NULL,
    Salary int         MASKED WITH (FUNCTION = 'default()') NOT NULL
);

INSERT INTO Members VALUES
(1, 'Asha', 'asha@example.com', '9000012345', 52000),
(2, 'Ravi', 'ravi@example.com', '9000067890', 48000);

CREATE USER Helpdesk WITHOUT LOGIN;
GRANT SELECT ON dbo.Members TO Helpdesk;

EXECUTE AS USER = 'Helpdesk';
SELECT Name, Email, Phone, Salary FROM Members ORDER BY Id;
REVERT;

GRANT UNMASK TO Helpdesk;

EXECUTE AS USER = 'Helpdesk';
SELECT Name, Email, Phone, Salary FROM Members ORDER BY Id;
REVERT;`,
      output: `Name Email         Phone      Salary
Asha aXXX@XXXX.com XXXXXX2345 0
Ravi rXXX@XXXX.com XXXXXX7890 0

Name Email            Phone      Salary
Asha asha@example.com 9000012345 52000
Ravi ravi@example.com 9000067890 48000`,
    },
    {
      type: 'p',
      text: {
        en: 'If a column is truly secret, do not rely on masking. Do not grant access to it, or encrypt it.',
        gu: 'Column ખરેખર ગુપ્ત હોય તો masking પર ભરોસો ન રાખો. તેની access જ ન આપો, અથવા તેને encrypt કરો.',
      },
    },
    {
      type: 'tip',
      text: {
        en: 'Start with no permission and add only what fails and is really needed. It is much harder to take permissions away later.',
        gu: 'શૂન્ય permission થી શરૂ કરો અને જે અટકે અને ખરેખર જરૂરી હોય તે જ ઉમેરો. પછીથી permissions પાછી લેવી ઘણી અઘરી છે.',
      },
    },
  ],
  questions: [],
};

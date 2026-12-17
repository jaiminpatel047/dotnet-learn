import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-constraints-keys',
  title: { en: 'Constraints and Keys', gu: 'Constraints અને Keys' },
  summary: {
    en: 'Let the database guard your data with primary, foreign, unique, check, default and not null rules, identity numbers and composite keys.',
    gu: 'Primary, foreign, unique, check, default અને not null નિયમો, identity numbers અને composite keys વડે database પાસે data ની ચોકી કરાવો.',
  },
  difficulty: 'Medium',
  minutes: 26,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **constraint** is a rule written on a table. SQL Server checks the rule on every insert, update and delete. If the rule would break, the statement fails and no wrong data is saved.',
        gu: '**Constraint** એટલે table પર લખેલો નિયમ. SQL Server દરેક insert, update અને delete વખતે તે નિયમ તપાસે છે. નિયમ તૂટતો હોય તો statement નિષ્ફળ જાય છે અને ખોટો data સચવાતો નથી.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ' } },
    {
      type: 'p',
      text: {
        en: 'Data comes from many places: websites, mobile apps, imports and people typing by hand. One of them will forget a check. A rule inside the database protects the data no matter who sends it.',
        gu: 'Data ઘણી જગ્યાએથી આવે છે: websites, mobile apps, imports અને હાથે type કરતા લોકો. તેમાંથી કોઈ ને કોઈ તપાસ ભૂલશે. Database ની અંદરનો નિયમ, data ગમે તે મોકલે, તેનું રક્ષણ કરે છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'At an exam hall, every student must have a **unique** seat number, the form **must** have a name, the age must be **within limits**, and the school on the hall ticket must **really exist**. The gate keeper who checks all this is like constraints.',
        gu: 'પરીક્ષા ખંડમાં દરેક વિદ્યાર્થીનો **unique** seat number હોવો જોઈએ, form માં નામ **ફરજિયાત** છે, ઉંમર **મર્યાદામાં** હોવી જોઈએ, અને hall ticket પરની શાળા **ખરેખર હોવી** જોઈએ. આ બધું તપાસતો gate પરનો માણસ constraints જેવો છે.',
      },
    },
    { type: 'h', text: { en: 'Types of constraints', gu: 'Constraints ના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Constraint', gu: 'Constraint' },
        { en: 'Rule', gu: 'નિયમ' },
        { en: 'Syntax', gu: 'Syntax' },
      ],
      rows: [
        [{ en: '`NOT NULL`', gu: '`NOT NULL`' }, { en: 'A value is compulsory', gu: 'Value ફરજિયાત' }, { en: '`Name nvarchar(50) NOT NULL`', gu: '`Name nvarchar(50) NOT NULL`' }],
        [{ en: '`DEFAULT`', gu: '`DEFAULT`' }, { en: 'Used when no value is given', gu: 'Value ન આપો ત્યારે વપરાય' }, { en: '`City nvarchar(30) DEFAULT N\'Surat\'`', gu: '`City nvarchar(30) DEFAULT N\'Surat\'`' }],
        [{ en: '`PRIMARY KEY`', gu: '`PRIMARY KEY`' }, { en: 'Identifies each row: unique and not null', gu: 'દરેક row ની ઓળખ: unique અને not null' }, { en: '`Id int PRIMARY KEY`', gu: '`Id int PRIMARY KEY`' }],
        [{ en: '`UNIQUE`', gu: '`UNIQUE`' }, { en: 'No repeated values', gu: 'Value ફરી ન આવે' }, { en: '`Email varchar(100) UNIQUE`', gu: '`Email varchar(100) UNIQUE`' }],
        [{ en: '`CHECK`', gu: '`CHECK`' }, { en: 'A condition must not be false', gu: 'શરત false ન હોવી જોઈએ' }, { en: '`Age int CHECK (Age >= 5)`', gu: '`Age int CHECK (Age >= 5)`' }],
        [{ en: '`FOREIGN KEY`', gu: '`FOREIGN KEY`' }, { en: 'Value must exist in another table', gu: 'Value બીજા table માં હોવી જોઈએ' }, { en: '`ClassId int REFERENCES Classes(Id)`', gu: '`ClassId int REFERENCES Classes(Id)`' }],
      ],
    },
    { type: 'h', text: { en: 'IDENTITY and composite keys', gu: 'IDENTITY અને composite keys' } },
    {
      type: 'p',
      text: {
        en: '`IDENTITY(1,1)` is not a constraint, but it often goes with a primary key. SQL Server gives the number itself: start at 1, add 1 each time. Numbers can have **gaps** after a failed or rolled back insert, so never expect them to be continuous.',
        gu: '`IDENTITY(1,1)` constraint નથી, પણ ઘણી વાર primary key સાથે વપરાય છે. SQL Server પોતે number આપે છે: 1 થી શરૂ, દર વખતે 1 ઉમેરો. નિષ્ફળ કે rollback થયેલા insert પછી numbers માં **ખાલી જગ્યા** રહી શકે, એટલે તે સળંગ હશે એમ ન માનો.',
      },
    },
    {
      type: 'p',
      text: {
        en: 'A **composite key** uses two or more columns together. In a table of student courses, a student may repeat and a course may repeat, but the pair (StudentId, CourseCode) must be unique.',
        gu: '**Composite key** બે કે વધુ columns ભેગા વાપરે છે. વિદ્યાર્થી-course ના table માં વિદ્યાર્થી ફરી આવી શકે અને course પણ ફરી આવી શકે, પણ જોડી (StudentId, CourseCode) unique હોવી જોઈએ.',
      },
    },
    { type: 'h', text: { en: 'How a foreign key works', gu: 'Foreign key કેવી રીતે કામ કરે છે' } },
    {
      type: 'list',
      items: [
        { en: 'The table that owns the list is the **parent** (OfficeDepartments). The table that points to it is the **child** (OfficeStaff).', gu: 'યાદી ધરાવતું table **parent** (OfficeDepartments) છે. તેની તરફ ઈશારો કરતું table **child** (OfficeStaff) છે.' },
        { en: 'You cannot add a child that points to a parent that does not exist.', gu: 'અસ્તિત્વમાં ન હોય તેવા parent વાળી child row ઉમેરી શકાતી નથી.' },
        { en: 'You cannot delete a parent that still has children, unless you choose `ON DELETE CASCADE` (delete the children too) or `ON DELETE SET NULL`.', gu: 'જે parent ની child rows હોય તે delete ન થાય, સિવાય કે `ON DELETE CASCADE` (child પણ કાઢો) કે `ON DELETE SET NULL` પસંદ કર્યું હોય.' },
        { en: 'Create the parent first. Drop the child first.', gu: 'પહેલાં parent બનાવો. પહેલાં child drop કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Name your constraints', gu: 'Constraints ને નામ આપો' } },
    {
      type: 'p',
      text: {
        en: 'Write `CONSTRAINT PK_Staff PRIMARY KEY (Id)` or `CONSTRAINT CK_Staff_Salary CHECK (Salary > 0)`. A good name appears in the error message, so you know at once which rule broke. You can also add one later with `ALTER TABLE ... ADD CONSTRAINT`.',
        gu: '`CONSTRAINT PK_Staff PRIMARY KEY (Id)` કે `CONSTRAINT CK_Staff_Salary CHECK (Salary > 0)` લખો. સારું નામ error message માં દેખાય છે, એટલે કયો નિયમ તૂટ્યો તે તરત ખબર પડે. પછીથી પણ `ALTER TABLE ... ADD CONSTRAINT` થી ઉમેરી શકાય.',
      },
    },
    { type: 'h', text: { en: 'When to use them', gu: 'ક્યારે વાપરવા' } },
    {
      type: 'list',
      items: [
        { en: 'Give **every** table a primary key.', gu: '**દરેક** table ને primary key આપો.' },
        { en: 'Use `UNIQUE` for things like email or admission number that must not repeat.', gu: 'Email કે admission number જેવી ફરી ન આવવી જોઈએ તેવી values માટે `UNIQUE` વાપરો.' },
        { en: 'Add a foreign key wherever one table points to another.', gu: 'જ્યાં એક table બીજા તરફ ઈશારો કરે ત્યાં foreign key મૂકો.' },
        { en: 'SQL Server does not create an index on a foreign key column by itself. Add one if you often join or delete by it.', gu: 'SQL Server foreign key column પર પોતે index બનાવતું નથી. તેના આધારે વારંવાર join કે delete થતું હોય તો index ઉમેરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Thinking `CHECK (Age >= 5)` stops NULL. It does not. Add `NOT NULL` too.', gu: '`CHECK (Age >= 5)` NULL રોકશે એમ માનવું. તે રોકતું નથી. સાથે `NOT NULL` પણ મૂકો.' },
        { en: 'Expecting many NULLs in a `UNIQUE` column. SQL Server allows only **one**.', gu: '`UNIQUE` column માં ઘણા NULL ચાલશે એમ માનવું. SQL Server ફક્ત **એક** ચલાવે છે.' },
        { en: 'Using something that can change, like a phone number, as the primary key.', gu: 'Phone number જેવી બદલાઈ શકે તેવી વસ્તુને primary key બનાવવી.' },
        { en: 'Expecting `DEFAULT` to work when you insert `NULL` yourself. The default is used only when the column is left out or you write `DEFAULT`.', gu: 'તમે પોતે `NULL` insert કરો ત્યારે `DEFAULT` લાગશે એમ માનવું. Column છોડી દો કે `DEFAULT` લખો ત્યારે જ default વપરાય છે.' },
      ],
    },
    { type: 'h', text: { en: 'Example 1: NOT NULL and DEFAULT', gu: 'ઉદાહરણ 1: NOT NULL અને DEFAULT' } },
    {
      type: 'p',
      text: {
        en: 'The city and join date fill themselves when left out. A missing name is refused with error 515.',
        gu: 'City અને join date છોડી દો તો આપમેળે ભરાય છે. નામ ન હોય તો error 515 સાથે અટકે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Members;
GO

CREATE TABLE Members (
    Id     int          NOT NULL,
    Name   nvarchar(30) NOT NULL,
    City   nvarchar(30) NOT NULL DEFAULT N'Ahmedabad',
    Joined date         NOT NULL DEFAULT '2026-01-01'
);

INSERT INTO Members (Id, Name) VALUES (1, N'Heena');
INSERT INTO Members (Id, Name, City) VALUES (2, N'Jay', N'Bhavnagar');

BEGIN TRY
    INSERT INTO Members (Id) VALUES (3);   -- no name
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNo;
END CATCH;

SELECT Id, Name, City, Joined FROM Members ORDER BY Id;`,
      output: `ErrorNo
515

Id  Name   City       Joined
1   Heena  Ahmedabad  2026-01-01
2   Jay    Bhavnagar  2026-01-01`,
    },
    { type: 'h', text: { en: 'Example 2: PRIMARY KEY with IDENTITY', gu: 'ઉદાહરણ 2: IDENTITY સાથે PRIMARY KEY' } },
    {
      type: 'p',
      text: {
        en: 'SQL Server numbers the students. The failed insert still uses up a number, which leaves a gap.',
        gu: 'SQL Server વિદ્યાર્થીઓને number આપે છે. નિષ્ફળ insert પણ એક number વાપરી નાખે છે, એટલે ખાલી જગ્યા પડે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Admissions;
GO

CREATE TABLE Admissions (
    AdmissionNo int IDENTITY(101,1) CONSTRAINT PK_Admissions PRIMARY KEY,
    Student     nvarchar(30) NOT NULL
);

INSERT INTO Admissions (Student) VALUES (N'Aarav');

BEGIN TRY
    INSERT INTO Admissions (Student) VALUES (NULL);   -- fails, uses 102
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNo;
END CATCH;

INSERT INTO Admissions (Student) VALUES (N'Diya');
SELECT SCOPE_IDENTITY() AS LastNumber;

SELECT AdmissionNo, Student FROM Admissions ORDER BY AdmissionNo;`,
      output: `ErrorNo
515

LastNumber
103

AdmissionNo  Student
101          Aarav
103          Diya`,
    },
    { type: 'h', text: { en: 'Example 3: UNIQUE and CHECK', gu: 'ઉદાહરણ 3: UNIQUE અને CHECK' } },
    {
      type: 'p',
      text: {
        en: 'A repeated email gives error 2627. A salary of zero breaks the check and gives error 547.',
        gu: 'ફરી આવેલો email error 2627 આપે છે. Zero પગાર check તોડે છે અને error 547 આપે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Workers;
GO

CREATE TABLE Workers (
    Id     int PRIMARY KEY,
    Email  varchar(100) NOT NULL CONSTRAINT UQ_Workers_Email UNIQUE,
    Salary int NOT NULL CONSTRAINT CK_Workers_Salary CHECK (Salary > 0)
);

INSERT INTO Workers VALUES (1, 'ravi@example.com', 25000);

BEGIN TRY
    INSERT INTO Workers VALUES (2, 'ravi@example.com', 30000);
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS DuplicateEmail;
END CATCH;

BEGIN TRY
    INSERT INTO Workers VALUES (3, 'sana@example.com', 0);
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS BadSalary;
END CATCH;

SELECT Id, Email, Salary FROM Workers ORDER BY Id;`,
      output: `DuplicateEmail
2627

BadSalary
547

Id  Email             Salary
1   ravi@example.com  25000`,
    },
    { type: 'h', text: { en: 'Example 4: FOREIGN KEY between two tables', gu: 'ઉદાહરણ 4: બે tables વચ્ચે FOREIGN KEY' } },
    {
      type: 'p',
      text: {
        en: 'Every staff member must belong to a real department. Deleting a department also removes its staff because of `ON DELETE CASCADE`.',
        gu: 'દરેક staff સભ્ય સાચા department નો હોવો જોઈએ. `ON DELETE CASCADE` ને કારણે department delete કરતાં તેના staff પણ નીકળે છે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS OfficeStaff;         -- child first
DROP TABLE IF EXISTS OfficeDepartments;   -- then parent
GO

CREATE TABLE OfficeDepartments (DeptId int PRIMARY KEY, DeptName nvarchar(30) NOT NULL);
CREATE TABLE OfficeStaff (
    StaffId int PRIMARY KEY,
    Name    nvarchar(30) NOT NULL,
    DeptId  int NOT NULL
        CONSTRAINT FK_OfficeStaff_Dept
        REFERENCES OfficeDepartments(DeptId) ON DELETE CASCADE
);

INSERT INTO OfficeDepartments VALUES (10, N'Sales'), (20, N'Accounts');
INSERT INTO OfficeStaff VALUES (1, N'Nisha', 10), (2, N'Imran', 20), (3, N'Pooja', 10);

BEGIN TRY
    INSERT INTO OfficeStaff VALUES (4, N'Om', 99);   -- no department 99
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNo;
END CATCH;

DELETE FROM OfficeDepartments WHERE DeptId = 10;     -- Nisha and Pooja go too

SELECT s.StaffId, s.Name, d.DeptName
FROM OfficeStaff AS s
JOIN OfficeDepartments AS d ON d.DeptId = s.DeptId
ORDER BY s.StaffId;`,
      output: `ErrorNo
547

StaffId  Name   DeptName
2        Imran  Accounts`,
    },
    { type: 'h', text: { en: 'Example 5: Composite key for course enrolment', gu: 'ઉદાહરણ 5: Course enrolment માટે composite key' } },
    {
      type: 'p',
      text: {
        en: 'One learner can join many courses and one course can have many learners, but the same learner cannot join the same course twice.',
        gu: 'એક શીખનાર ઘણા courses માં જોડાઈ શકે અને એક course માં ઘણા શીખનાર હોઈ શકે, પણ એક જ શીખનાર એક જ course માં બે વાર ન જોડાઈ શકે.',
      },
    },
    {
      type: 'code',
      code: `DROP TABLE IF EXISTS Enrolments;
DROP TABLE IF EXISTS Learners;
GO

CREATE TABLE Learners (LearnerId int IDENTITY(1,1) PRIMARY KEY, Name nvarchar(30) NOT NULL);
CREATE TABLE Enrolments (
    LearnerId  int NOT NULL REFERENCES Learners(LearnerId),
    CourseCode varchar(10) NOT NULL,
    Fee        decimal(8,2) NOT NULL CHECK (Fee >= 0),
    CONSTRAINT PK_Enrolments PRIMARY KEY (LearnerId, CourseCode)
);

INSERT INTO Learners (Name) VALUES (N'Tara'), (N'Yash');
INSERT INTO Enrolments VALUES (1, 'SQL', 1500), (1, 'CSHARP', 2000), (2, 'SQL', 1500);

BEGIN TRY
    INSERT INTO Enrolments VALUES (1, 'SQL', 1000);   -- same pair again
END TRY
BEGIN CATCH
    SELECT ERROR_NUMBER() AS ErrorNo;
END CATCH;

SELECT l.Name, e.CourseCode, e.Fee
FROM Enrolments AS e
JOIN Learners AS l ON l.LearnerId = e.LearnerId
ORDER BY l.Name, e.CourseCode;`,
      output: `ErrorNo
2627

Name  CourseCode  Fee
Tara  CSHARP      2000.00
Tara  SQL         1500.00
Yash  SQL         1500.00`,
    },
    {
      type: 'tip',
      text: {
        en: 'Check data in your application for friendly messages, and keep constraints in the database as the final safety net.',
        gu: 'સરળ messages માટે application માં data તપાસો, અને છેલ્લી safety net તરીકે database માં constraints રાખો.',
      },
    },
  ],
  questions: [],
};

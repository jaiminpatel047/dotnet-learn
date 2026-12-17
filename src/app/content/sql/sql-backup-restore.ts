import { Lesson } from '../models';

export const lesson: Lesson = {
  slug: 'sql-backup-restore',
  title: { en: 'Backup, Restore and Maintenance', gu: 'Backup, Restore અને Maintenance' },
  summary: {
    en: 'Never lose your data: recovery models, full, differential and log backups, restoring, and regular care of a database.',
    gu: 'Data કદી ન ગુમાવો: recovery models, full, differential અને log backups, restore, અને database ની નિયમિત સંભાળ.',
  },
  difficulty: 'Medium',
  minutes: 30,
  blocks: [
    { type: 'h', text: { en: 'What it is', gu: 'તે શું છે' } },
    {
      type: 'p',
      text: {
        en: 'A **backup** is a safe copy of your database in a file. A **restore** builds the database again from that file. **Maintenance** is the regular care that keeps a database healthy.',
        gu: '**Backup** એટલે file માં તમારા database ની સલામત નકલ. **Restore** એ file માંથી database ફરી બનાવે છે. **Maintenance** database ને તંદુરસ્ત રાખતી નિયમિત સંભાળ છે.',
      },
    },
    { type: 'h', text: { en: 'Why we need it', gu: 'તેની જરૂર કેમ છે' } },
    {
      type: 'p',
      text: {
        en: 'Disks break, servers are attacked, and one `DELETE` without `WHERE` can remove every row. A good backup is the only way back.',
        gu: 'Disk બગડે, server પર હુમલો થાય, અને `WHERE` વગરનું એક `DELETE` બધી rows ભૂંસી શકે. પાછા આવવાનો એકમાત્ર રસ્તો સારું backup છે.',
      },
    },
    { type: 'h', text: { en: 'A real-life comparison', gu: 'રોજિંદા જીવનની સરખામણી' } },
    {
      type: 'p',
      text: {
        en: 'Think of a school notebook. A **full** backup is a photocopy of the whole book. A **differential** is a copy of every page changed since that photocopy. A **log** backup is a diary of each line you wrote, so you can stop at any moment.',
        gu: 'School ની નોટબુક વિચારો. **Full** backup આખી બુકની photocopy છે. **Differential** તે photocopy પછી બદલાયેલા બધાં પાનાંની નકલ. **Log** backup તમે લખેલી દરેક લીટીની ડાયરી છે, જેથી કોઈ પણ ક્ષણ પર અટકી શકો.',
      },
    },
    { type: 'h', text: { en: 'Backup types', gu: 'Backup ના પ્રકાર' } },
    {
      type: 'table',
      head: [
        { en: 'Type', gu: 'પ્રકાર' },
        { en: 'Contains', gu: 'શું હોય' },
        { en: 'Typical schedule', gu: 'સામાન્ય સમય' },
      ],
      rows: [
        [{ en: 'Full', gu: 'Full' }, { en: 'The whole database.', gu: 'આખું database.' }, { en: 'Daily or weekly.', gu: 'રોજ કે અઠવાડિયે.' }],
        [{ en: 'Differential', gu: 'Differential' }, { en: 'Changes since the last full backup.', gu: 'છેલ્લા full backup પછીના ફેરફાર.' }, { en: 'Every few hours.', gu: 'થોડા કલાકે.' }],
        [{ en: 'Transaction log', gu: 'Transaction log' }, { en: 'Log records since the last log backup.', gu: 'છેલ્લા log backup પછીના log records.' }, { en: 'Every 5 to 30 minutes.', gu: 'દર 5 થી 30 મિનિટે.' }],
      ],
    },
    { type: 'h', text: { en: 'Recovery models', gu: 'Recovery models' } },
    {
      type: 'table',
      head: [
        { en: 'Model', gu: 'Model' },
        { en: 'Log backups', gu: 'Log backups' },
        { en: 'Use it for', gu: 'શેના માટે' },
      ],
      rows: [
        [{ en: 'SIMPLE', gu: 'SIMPLE' }, { en: 'Not possible. You can only go back to a full or differential backup.', gu: 'શક્ય નથી. ફક્ત full કે differential backup સુધી પાછા જઈ શકાય.' }, { en: 'Development and test databases.', gu: 'Development અને test databases.' }],
        [{ en: 'FULL', gu: 'FULL' }, { en: 'Required. Allows restore to a point in time.', gu: 'જરૂરી. ચોક્કસ સમય સુધી restore થાય.' }, { en: 'Production.', gu: 'Production.' }],
        [{ en: 'BULK_LOGGED', gu: 'BULK_LOGGED' }, { en: 'Needed, with less logging for bulk loads.', gu: 'જરૂરી, bulk load માટે ઓછું logging.' }, { en: 'Temporarily, during big imports.', gu: 'મોટા import વખતે થોડા સમય માટે.' }],
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'In FULL model, if you never take log backups, the log file grows until the disk is full.',
        gu: 'FULL model માં log backups કદી ન લો તો disk ભરાય ત્યાં સુધી log file વધતી જ જાય.',
      },
    },
    { type: 'h', text: { en: 'How restore works', gu: 'Restore કેવી રીતે ચાલે છે' } },
    {
      type: 'list',
      items: [
        { en: 'Restore the **full** backup first.', gu: 'પહેલાં **full** backup restore કરો.' },
        { en: 'Then the **latest differential**, if you have one.', gu: 'પછી **સૌથી છેલ્લું differential**, હોય તો.' },
        { en: 'Then every **log** backup after it, in order.', gu: 'પછી તેના પછીના બધા **log** backups, ક્રમમાં.' },
        { en: 'Use `NORECOVERY` while more files are coming, and `RECOVERY` on the last one to open the database.', gu: 'હજી files બાકી હોય ત્યાં સુધી `NORECOVERY`, અને છેલ્લી પર database ખોલવા `RECOVERY`.' },
      ],
    },
    { type: 'h', text: { en: 'Planning and maintenance', gu: 'આયોજન અને maintenance' } },
    {
      type: 'list',
      items: [
        { en: '**RPO**: how much data may be lost, for example 15 minutes. It decides how often you take log backups.', gu: '**RPO**: કેટલો data ગુમાવવો ચાલે, જેમ કે 15 મિનિટ. તે નક્કી કરે કે log backup કેટલી વાર લેવું.' },
        { en: '**RTO**: how fast you must be running again.', gu: '**RTO**: કેટલી ઝડપથી ફરી ચાલુ થવું પડે.' },
        { en: 'Run `DBCC CHECKDB` regularly to find damaged pages early.', gu: 'બગડેલાં pages વહેલાં પકડવા `DBCC CHECKDB` નિયમિત ચલાવો.' },
        { en: 'Rebuild or reorganize fragmented indexes when it helps, and keep statistics fresh.', gu: 'ફાયદો થાય ત્યારે fragmented indexes rebuild કે reorganize કરો, અને statistics તાજા રાખો.' },
        { en: 'Keep backups on a **different** machine or in the cloud, and encrypt them if the data is private.', gu: 'Backups **બીજા** machine કે cloud માં રાખો, અને data ખાનગી હોય તો encrypt કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Common mistakes', gu: 'સામાન્ય ભૂલો' } },
    {
      type: 'list',
      items: [
        { en: 'Never testing a restore. A backup you have not restored is only a hope.', gu: 'Restore કદી test ન કરવું. Restore ન કરેલું backup ફક્ત આશા છે.' },
        { en: 'Keeping the only backup on the same disk as the database.', gu: 'એકમાત્ર backup database વાળી જ disk પર રાખવું.' },
        { en: 'Shrinking the database again and again. It fragments indexes and the file grows back.', gu: 'Database વારંવાર shrink કરવું. તેનાથી indexes તૂટે અને file ફરી વધે.' },
        { en: 'Restoring over the production database when you only wanted a few rows. Restore under another name and copy them.', gu: 'થોડી rows જોઈતી હોય ત્યારે production database પર restore કરવું. બીજા નામે restore કરી rows copy કરો.' },
      ],
    },
    { type: 'h', text: { en: 'Before you run the examples', gu: 'Examples ચલાવતા પહેલાં' } },
    {
      type: 'p',
      text: {
        en: 'Use your own practice server only. Each example creates and drops a database named `LearnBackupDemo`. Backup files go to the **default backup folder** of your SQL Server, which `SERVERPROPERTY` returns, so you do not need to create any folder. LocalDB has no default backup folder, so there the data folder is used. The `.bak` and `.trn` files stay there; delete them when you finish. Backup and restore also print progress messages, which are left out of the output.',
        gu: 'ફક્ત તમારું પોતાનું practice server વાપરો. દરેક example `LearnBackupDemo` નામનું database બનાવે અને drop કરે છે. Backup files તમારા SQL Server ના **default backup folder** માં જાય છે, જે `SERVERPROPERTY` આપે છે, એટલે કોઈ folder બનાવવું પડતું નથી. LocalDB માં default backup folder નથી, એટલે ત્યાં data folder વપરાય છે. `.bak` અને `.trn` files ત્યાં રહે છે; કામ પતે એટલે delete કરો. Backup અને restore progress messages પણ છાપે છે, જે output માં બતાવ્યા નથી.',
      },
    },
    { type: 'h', text: { en: 'Example 1: Take a full backup and check it', gu: 'ઉદાહરણ 1: Full backup લો અને ચકાસો' } },
    {
      type: 'p',
      text: {
        en: 'We set the recovery model, take a backup with `CHECKSUM` and ask SQL Server to verify the file.',
        gu: 'આપણે recovery model ગોઠવીએ, `CHECKSUM` સાથે backup લઈએ અને SQL Server ને file ચકાસવા કહીએ.',
      },
    },
    {
      type: 'code',
      code: `USE master;
DROP DATABASE IF EXISTS LearnBackupDemo;
CREATE DATABASE LearnBackupDemo;
ALTER DATABASE LearnBackupDemo SET RECOVERY SIMPLE;
GO
CREATE TABLE LearnBackupDemo.dbo.Students (Id int PRIMARY KEY, Name varchar(20));
INSERT INTO LearnBackupDemo.dbo.Students VALUES (1, 'Asha'), (2, 'Ravi');

DECLARE @folder nvarchar(260) = CAST(COALESCE(
    SERVERPROPERTY('InstanceDefaultBackupPath'),
    SERVERPROPERTY('InstanceDefaultDataPath')) AS nvarchar(260));
DECLARE @file nvarchar(400) = CONCAT(@folder, N'\\LearnDemo1.bak');

BACKUP DATABASE LearnBackupDemo TO DISK = @file WITH INIT, CHECKSUM;

RESTORE VERIFYONLY FROM DISK = @file WITH CHECKSUM;

SELECT name, recovery_model_desc
FROM sys.databases
WHERE name = 'LearnBackupDemo';

DROP DATABASE LearnBackupDemo;`,
      output: `name            recovery_model_desc
LearnBackupDemo SIMPLE`,
    },
    {
      type: 'p',
      text: {
        en: '`WITH INIT` overwrites the old file. `VERIFYONLY` checks that the file is readable, but only a real restore proves that it works.',
        gu: '`WITH INIT` જૂની file ઉપર લખે છે. `VERIFYONLY` file વંચાય છે તે ચકાસે છે, પણ તે ચાલે છે તે સાચું restore જ સાબિત કરે.',
      },
    },
    { type: 'h', text: { en: 'Example 2: Restore after an accidental delete', gu: 'ઉદાહરણ 2: ભૂલથી delete થયા પછી restore' } },
    {
      type: 'p',
      text: {
        en: 'We back up, delete every row by mistake, and restore. `REPLACE` allows writing over the existing database.',
        gu: 'આપણે backup લઈએ, ભૂલથી બધી rows delete કરીએ અને restore કરીએ. `REPLACE` હાલના database ઉપર લખવા દે છે.',
      },
    },
    {
      type: 'code',
      code: `USE master;
DROP DATABASE IF EXISTS LearnBackupDemo;
CREATE DATABASE LearnBackupDemo;
GO
CREATE TABLE LearnBackupDemo.dbo.Products (Id int PRIMARY KEY, Name varchar(20));
INSERT INTO LearnBackupDemo.dbo.Products VALUES (1, 'Rice'), (2, 'Oil'), (3, 'Sugar');

DECLARE @folder nvarchar(260) = CAST(COALESCE(
    SERVERPROPERTY('InstanceDefaultBackupPath'),
    SERVERPROPERTY('InstanceDefaultDataPath')) AS nvarchar(260));
DECLARE @file nvarchar(400) = CONCAT(@folder, N'\\LearnDemo2.bak');

BACKUP DATABASE LearnBackupDemo TO DISK = @file WITH INIT;

DELETE FROM LearnBackupDemo.dbo.Products;   -- oops, no WHERE
SELECT COUNT(*) AS AfterDelete FROM LearnBackupDemo.dbo.Products;

RESTORE DATABASE LearnBackupDemo FROM DISK = @file WITH REPLACE, RECOVERY;

SELECT COUNT(*) AS AfterRestore FROM LearnBackupDemo.dbo.Products;

DROP DATABASE LearnBackupDemo;`,
      output: `AfterDelete
0

AfterRestore
3`,
    },
    {
      type: 'p',
      text: {
        en: 'If other users are connected, restore fails. On a real server you would first run `ALTER DATABASE ... SET SINGLE_USER WITH ROLLBACK IMMEDIATE`.',
        gu: 'બીજા users connected હોય તો restore નિષ્ફળ જાય. સાચા server પર પહેલાં `ALTER DATABASE ... SET SINGLE_USER WITH ROLLBACK IMMEDIATE` ચલાવો.',
      },
    },
    { type: 'h', text: { en: 'Example 3: Full plus differential', gu: 'ઉદાહરણ 3: Full સાથે differential' } },
    {
      type: 'p',
      text: {
        en: 'One full backup, then two differentials. To restore we need only the full backup and the **latest** differential.',
        gu: 'એક full backup, પછી બે differential. Restore માટે ફક્ત full backup અને **છેલ્લું** differential જોઈએ.',
      },
    },
    {
      type: 'code',
      code: `USE master;
DROP DATABASE IF EXISTS LearnBackupDemo;
CREATE DATABASE LearnBackupDemo;
GO
CREATE TABLE LearnBackupDemo.dbo.Sales (Day varchar(10) PRIMARY KEY, Amount int);

DECLARE @folder nvarchar(260) = CAST(COALESCE(
    SERVERPROPERTY('InstanceDefaultBackupPath'),
    SERVERPROPERTY('InstanceDefaultDataPath')) AS nvarchar(260));
DECLARE @full nvarchar(400) = CONCAT(@folder, N'\\LearnDemo3full.bak');
DECLARE @diff nvarchar(400) = CONCAT(@folder, N'\\LearnDemo3diff.bak');

INSERT INTO LearnBackupDemo.dbo.Sales VALUES ('Monday', 100);
BACKUP DATABASE LearnBackupDemo TO DISK = @full WITH INIT;

INSERT INTO LearnBackupDemo.dbo.Sales VALUES ('Tuesday', 200);
BACKUP DATABASE LearnBackupDemo TO DISK = @diff WITH DIFFERENTIAL, INIT;

INSERT INTO LearnBackupDemo.dbo.Sales VALUES ('Wednesday', 300);
BACKUP DATABASE LearnBackupDemo TO DISK = @diff WITH DIFFERENTIAL, INIT;

DROP DATABASE LearnBackupDemo;   -- the disaster

RESTORE DATABASE LearnBackupDemo FROM DISK = @full WITH NORECOVERY;
RESTORE DATABASE LearnBackupDemo FROM DISK = @diff WITH RECOVERY;

SELECT Day, Amount FROM LearnBackupDemo.dbo.Sales ORDER BY Amount;

DROP DATABASE LearnBackupDemo;`,
      output: `Day       Amount
Monday    100
Tuesday   200
Wednesday 300`,
    },
    { type: 'h', text: { en: 'Example 4: Restore to a point in time', gu: 'ઉદાહરણ 4: ચોક્કસ સમય સુધી restore' } },
    {
      type: 'p',
      text: {
        en: 'In FULL model we note the time just before a bad update. Then we take a last log backup (the **tail**) and restore only up to that time with `STOPAT`.',
        gu: 'FULL model માં ખોટા update પહેલાંનો સમય નોંધીએ છીએ. પછી છેલ્લું log backup (**tail**) લઈ `STOPAT` થી ફક્ત તે સમય સુધી restore કરીએ છીએ.',
      },
    },
    {
      type: 'code',
      code: `USE master;
DROP DATABASE IF EXISTS LearnBackupDemo;
CREATE DATABASE LearnBackupDemo;
ALTER DATABASE LearnBackupDemo SET RECOVERY FULL;
GO
CREATE TABLE LearnBackupDemo.dbo.Accounts (Name varchar(20) PRIMARY KEY, Balance int);

DECLARE @folder nvarchar(260) = CAST(COALESCE(
    SERVERPROPERTY('InstanceDefaultBackupPath'),
    SERVERPROPERTY('InstanceDefaultDataPath')) AS nvarchar(260));
DECLARE @full nvarchar(400) = CONCAT(@folder, N'\\LearnDemo4.bak');
DECLARE @log  nvarchar(400) = CONCAT(@folder, N'\\LearnDemo4.trn');

INSERT INTO LearnBackupDemo.dbo.Accounts VALUES ('Neha', 5000);
BACKUP DATABASE LearnBackupDemo TO DISK = @full WITH INIT;

INSERT INTO LearnBackupDemo.dbo.Accounts VALUES ('Imran', 7000);

WAITFOR DELAY '00:00:01';
DECLARE @goodTime datetime = GETDATE();
WAITFOR DELAY '00:00:01';

UPDATE LearnBackupDemo.dbo.Accounts SET Balance = 0;   -- the mistake

BACKUP LOG LearnBackupDemo TO DISK = @log WITH INIT, NORECOVERY;

RESTORE DATABASE LearnBackupDemo FROM DISK = @full WITH NORECOVERY;
RESTORE LOG LearnBackupDemo FROM DISK = @log WITH STOPAT = @goodTime, RECOVERY;

SELECT Name, Balance FROM LearnBackupDemo.dbo.Accounts ORDER BY Name;

DROP DATABASE LearnBackupDemo;`,
      output: `Name  Balance
Imran 7000
Neha  5000`,
    },
    {
      type: 'p',
      text: {
        en: 'Imran was added **after** the full backup, yet he is back: the log had that change. The zero balances happened after `@goodTime`, so they were not replayed.',
        gu: 'Imran full backup **પછી** ઉમેરાયો હતો, છતાં પાછો આવ્યો: log માં એ ફેરફાર હતો. શૂન્ય balance `@goodTime` પછી થયું, એટલે તે ફરી લાગુ ન થયું.',
      },
    },
    { type: 'h', text: { en: 'Example 5: Maintenance and a restore test', gu: 'ઉદાહરણ 5: Maintenance અને restore test' } },
    {
      type: 'p',
      text: {
        en: 'A weekly job: check the database, fix a fragmented index, back up, and prove the backup works by restoring it **under another name**. `MOVE` gives the copy its own files.',
        gu: 'અઠવાડિક કામ: database ચકાસો, fragmented index સુધારો, backup લો, અને **બીજા નામે** restore કરી backup ચાલે છે તે સાબિત કરો. `MOVE` નકલને પોતાની files આપે છે.',
      },
    },
    {
      type: 'code',
      code: `USE master;
DROP DATABASE IF EXISTS LearnBackupDemo;
DROP DATABASE IF EXISTS LearnBackupDemo_Test;
CREATE DATABASE LearnBackupDemo;
GO
USE LearnBackupDemo;

CREATE TABLE Visits (Id int PRIMARY KEY, Note char(500) NOT NULL);

-- odd ids first, then even ids: pages must split
INSERT INTO Visits
SELECT n * 2 - 1, 'x'
FROM (SELECT TOP (2000) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS n
      FROM sys.all_objects) AS numbers;
INSERT INTO Visits
SELECT n * 2, 'x'
FROM (SELECT TOP (2000) ROW_NUMBER() OVER (ORDER BY (SELECT NULL)) AS n
      FROM sys.all_objects) AS numbers;

DBCC CHECKDB WITH NO_INFOMSGS;     -- prints nothing when healthy

SELECT 'before' AS Stage,
       CASE WHEN avg_fragmentation_in_percent > 30 THEN 'high' ELSE 'low' END AS Fragmentation
FROM sys.dm_db_index_physical_stats(DB_ID(), OBJECT_ID('Visits'), 1, NULL, 'LIMITED');

ALTER INDEX ALL ON Visits REBUILD;
UPDATE STATISTICS Visits;

SELECT 'after' AS Stage,
       CASE WHEN avg_fragmentation_in_percent > 30 THEN 'high' ELSE 'low' END AS Fragmentation
FROM sys.dm_db_index_physical_stats(DB_ID(), OBJECT_ID('Visits'), 1, NULL, 'LIMITED');
GO
USE master;

DECLARE @folder nvarchar(260) = CAST(COALESCE(
    SERVERPROPERTY('InstanceDefaultBackupPath'),
    SERVERPROPERTY('InstanceDefaultDataPath')) AS nvarchar(260));
DECLARE @data nvarchar(260) =
    CAST(SERVERPROPERTY('InstanceDefaultDataPath') AS nvarchar(260));
DECLARE @file nvarchar(400) = CONCAT(@folder, N'\\LearnDemo5.bak');
DECLARE @mdf nvarchar(400) = CONCAT(@data, N'\\LearnBackupDemo_Test.mdf');
DECLARE @ldf nvarchar(400) = CONCAT(@data, N'\\LearnBackupDemo_Test.ldf');

BACKUP DATABASE LearnBackupDemo TO DISK = @file WITH INIT, CHECKSUM;

RESTORE DATABASE LearnBackupDemo_Test FROM DISK = @file
WITH MOVE 'LearnBackupDemo'     TO @mdf,
     MOVE 'LearnBackupDemo_log' TO @ldf,
     CHECKSUM, RECOVERY;

SELECT COUNT(*) AS RowsInTestCopy FROM LearnBackupDemo_Test.dbo.Visits;

DROP DATABASE LearnBackupDemo_Test;
DROP DATABASE LearnBackupDemo;`,
      output: `Stage  Fragmentation
before high

Stage Fragmentation
after low

RowsInTestCopy
4000`,
    },
    {
      type: 'list',
      items: [
        { en: 'In real systems **SQL Server Agent** or another scheduler runs these steps. Express editions have no Agent, so use Windows Task Scheduler.', gu: 'સાચી systems માં **SQL Server Agent** કે બીજું scheduler આ પગલાં ચલાવે છે. Express editions માં Agent નથી, એટલે Windows Task Scheduler વાપરો.' },
        { en: 'Managed services such as Azure SQL Database take backups for you, but you should still practise a restore.', gu: 'Azure SQL Database જેવી managed services backups જાતે લે છે, છતાં restore નો અભ્યાસ તો કરવો જ.' },
      ],
    },
    {
      type: 'tip',
      text: {
        en: 'Write the restore steps down before you need them. During a disaster nobody thinks calmly.',
        gu: 'જરૂર પડે તે પહેલાં restore નાં પગલાં લખી રાખો. આફત વખતે કોઈ શાંતિથી વિચારી શકતું નથી.',
      },
    },
  ],
  questions: [],
};

import { lesson as sqlIntro } from './sql/sql-intro';
import { lesson as sqlTablesDataTypes } from './sql/sql-tables-data-types';
import { lesson as sqlConstraintsKeys } from './sql/sql-constraints-keys';
import { lesson as sqlInsertUpdateDelete } from './sql/sql-insert-update-delete';
import { lesson as sqlSelectWhere } from './sql/sql-select-where';
import { lesson as sqlOrderTopPaging } from './sql/sql-order-top-paging';
import { lesson as sqlFunctionsCaseNull } from './sql/sql-functions-case-null';
import { lesson as sqlAggregateGroupBy } from './sql/sql-aggregate-group-by';
import { lesson as sqlJoins } from './sql/sql-joins';
import { lesson as sqlSubqueries } from './sql/sql-subqueries';
import { lesson as sqlSetOperators } from './sql/sql-set-operators';
import { lesson as sqlAdvancedQueries } from './sql/sql-advanced-queries';
import { lesson as sqlPivotMerge } from './sql/sql-pivot-merge';
import { lesson as sqlViews } from './sql/sql-views';
import { lesson as sqlStoredProcedures } from './sql/sql-stored-procedures';
import { lesson as sqlUserFunctions } from './sql/sql-user-functions';
import { lesson as sqlTriggers } from './sql/sql-triggers';
import { lesson as sqlTempTablesCursors } from './sql/sql-temp-tables-cursors';
import { lesson as sqlErrorHandlingDynamic } from './sql/sql-error-handling-dynamic';
import { lesson as sqlNormalizationDesign } from './sql/sql-normalization-design';
import { lesson as sqlIndexesExecutionPlans } from './sql/sql-indexes-execution-plans';
import { lesson as sqlQueryOptimization } from './sql/sql-query-optimization';
import { lesson as sqlTransactionsDeadlocks } from './sql/sql-transactions-deadlocks';
import { lesson as sqlSecurityPermissions } from './sql/sql-security-permissions';
import { lesson as sqlBackupRestore } from './sql/sql-backup-restore';
import { lesson as sqlJson } from './sql/sql-json';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'sql',
  path: '/sql',
  codeLanguage: 'sql',
  heading: { en: 'Learn SQL from Basic to Advanced', gu: 'SQL શીખો: શરૂઆતથી Advanced સુધી' },
  intro: { en: 'SQL Server concepts in **simple language**, with real examples.', gu: 'SQL Server ના concept **સરળ ભાષામાં**, સાચા ઉદાહરણ સાથે.' },
  levels: [
    {
      id: 'sql-basics',
      title: { en: 'SQL Basics', gu: 'SQL ની શરૂઆત' },
      lessons: [
        sqlIntro,
        sqlTablesDataTypes,
        sqlConstraintsKeys,
        sqlInsertUpdateDelete,
        sqlSelectWhere,
        sqlOrderTopPaging,
      ],
    },
    {
      id: 'sql-querying',
      title: { en: 'Querying Data', gu: 'Data ની Query' },
      lessons: [
        sqlFunctionsCaseNull,
        sqlAggregateGroupBy,
        sqlJoins,
        sqlSubqueries,
        sqlSetOperators,
        sqlAdvancedQueries,
        sqlPivotMerge,
      ],
    },
    {
      id: 'sql-programming',
      title: { en: 'Programming in SQL', gu: 'SQL માં Programming' },
      lessons: [
        sqlViews,
        sqlStoredProcedures,
        sqlUserFunctions,
        sqlTriggers,
        sqlTempTablesCursors,
        sqlErrorHandlingDynamic,
      ],
    },
    {
      id: 'sql-design',
      title: { en: 'Design, Performance and Administration', gu: 'Design, Performance અને Administration' },
      lessons: [
        sqlNormalizationDesign,
        sqlIndexesExecutionPlans,
        sqlQueryOptimization,
        sqlTransactionsDeadlocks,
        sqlSecurityPermissions,
        sqlBackupRestore,
        sqlJson,
      ],
    },
  ],
});

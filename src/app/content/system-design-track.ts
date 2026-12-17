import { lesson as sdScaling } from './system-design/sd-scaling';
import { lesson as sdLoadBalancing } from './system-design/sd-load-balancing';
import { lesson as sdCaching } from './system-design/sd-caching';
import { lesson as sdCdn } from './system-design/sd-cdn';
import { lesson as sdSharding } from './system-design/sd-sharding';
import { lesson as sdReplication } from './system-design/sd-replication';
import { lesson as sdCapTheorem } from './system-design/sd-cap-theorem';
import { lesson as sdConsistencyModels } from './system-design/sd-consistency-models';
import { lesson as sdConsistentHashing } from './system-design/sd-consistent-hashing';
import { lesson as sdSqlNosql } from './system-design/sd-sql-nosql';
import { lesson as sdIndexing } from './system-design/sd-indexing';
import { lesson as sdBloomFilters } from './system-design/sd-bloom-filters';
import { lesson as sdMessageQueues } from './system-design/sd-message-queues';
import { lesson as sdRateLimiting } from './system-design/sd-rate-limiting';
import { lesson as sdApiGateway } from './system-design/sd-api-gateway';
import { lesson as sdProxies } from './system-design/sd-proxies';
import { lesson as sdMonolithMicroservices } from './system-design/sd-monolith-microservices';
import { lesson as sdHealthChecks } from './system-design/sd-health-checks';
import { lesson as sdIdempotency } from './system-design/sd-idempotency';
import { lesson as sdDistributedTransactions } from './system-design/sd-distributed-transactions';
import { lesson as sdClientServer } from './system-design/sd-client-server';
import { lesson as sdApiDesign } from './system-design/sd-api-design';
import { lesson as sdHighAvailability } from './system-design/sd-high-availability';
import { lesson as sdFaultTolerance } from './system-design/sd-fault-tolerance';
import { lesson as sdObservability } from './system-design/sd-observability';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'system-design',
  path: '/system-design',
  codeLanguage: 'shell',
  heading: { en: 'System Design', gu: 'System Design' },
  intro: { en: 'How big systems are built, in **simple language**.', gu: 'મોટી system કેવી રીતે બને છે, **સરળ ભાષામાં**.' },
  levels: [
    {
      id: 'sd-scale',
      title: { en: 'Scaling', gu: 'Scaling' },
      lessons: [
        sdScaling,
        sdLoadBalancing,
        sdCaching,
        sdCdn,
      ],
    },
    {
      id: 'sd-data',
      title: { en: 'Data', gu: 'Data' },
      lessons: [
        sdSharding,
        sdReplication,
        sdCapTheorem,
        sdConsistencyModels,
        sdConsistentHashing,
        sdSqlNosql,
        sdIndexing,
        sdBloomFilters,
      ],
    },
    {
      id: 'sd-building',
      title: { en: 'Building Blocks', gu: 'Building Blocks' },
      lessons: [
        sdMessageQueues,
        sdRateLimiting,
        sdApiGateway,
        sdProxies,
        sdMonolithMicroservices,
      ],
    },
    {
      id: 'sd-reliability',
      title: { en: 'Reliability', gu: 'Reliability' },
      lessons: [
        sdHealthChecks,
        sdIdempotency,
        sdDistributedTransactions,
      ],
    },
    {
      id: 'sd-foundations',
      title: { en: 'More Topics', gu: 'વધુ Topics' },
      lessons: [
        sdClientServer,
        sdApiDesign,
        sdHighAvailability,
        sdFaultTolerance,
        sdObservability,
      ],
    },
  ],
});

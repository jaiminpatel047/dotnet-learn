import { lesson as redisIntro } from './redis/redis-intro';
import { lesson as redisSetupCli } from './redis/redis-setup-cli';
import { lesson as redisKeysExpiry } from './redis/redis-keys-expiry';
import { lesson as redisStrings } from './redis/redis-strings';
import { lesson as redisLists } from './redis/redis-lists';
import { lesson as redisHashes } from './redis/redis-hashes';
import { lesson as redisSets } from './redis/redis-sets';
import { lesson as redisSortedSets } from './redis/redis-sorted-sets';
import { lesson as redisJsonSearch } from './redis/redis-json-search';
import { lesson as redisPubsubStreams } from './redis/redis-pubsub-streams';
import { lesson as redisTransactionsLua } from './redis/redis-transactions-lua';
import { lesson as redisPersistenceMemory } from './redis/redis-persistence-memory';
import { lesson as redisCachingPatterns } from './redis/redis-caching-patterns';
import { lesson as redisWithDotnet } from './redis/redis-with-dotnet';
import { lesson as redisLocksRateLimiting } from './redis/redis-locks-rate-limiting';
import { lesson as redisReplicationCluster } from './redis/redis-replication-cluster';
import { lesson as redisSecurityMonitoring } from './redis/redis-security-monitoring';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'redis',
  path: '/redis',
  codeLanguage: 'redis',
  heading: { en: 'Learn Redis from Basic to Advanced', gu: 'Redis શીખો: શરૂઆતથી Advanced સુધી' },
  intro: { en: 'Redis concepts in **simple language**, with real examples.', gu: 'Redis ના concept **સરળ ભાષામાં**, સાચા ઉદાહરણ સાથે.' },
  levels: [
    {
      id: 'redis-basics',
      title: { en: 'Redis Basics', gu: 'Redis ની શરૂઆત' },
      lessons: [
        redisIntro,
        redisSetupCli,
        redisKeysExpiry,
      ],
    },
    {
      id: 'redis-types',
      title: { en: 'Data Types', gu: 'Data Types' },
      lessons: [
        redisStrings,
        redisLists,
        redisHashes,
        redisSets,
        redisSortedSets,
        redisJsonSearch,
      ],
    },
    {
      id: 'redis-features',
      title: { en: 'Messaging and Features', gu: 'Messaging અને Features' },
      lessons: [
        redisPubsubStreams,
        redisTransactionsLua,
        redisPersistenceMemory,
      ],
    },
    {
      id: 'redis-real-world',
      title: { en: 'Real-World Use', gu: 'Practical ઉપયોગ' },
      lessons: [
        redisCachingPatterns,
        redisWithDotnet,
        redisLocksRateLimiting,
      ],
    },
    {
      id: 'redis-production',
      title: { en: 'Production', gu: 'Production' },
      lessons: [
        redisReplicationCluster,
        redisSecurityMonitoring,
      ],
    },
  ],
});

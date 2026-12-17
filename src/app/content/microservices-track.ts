import { lesson as msMonolith } from './microservices-course/ms-monolith';
import { lesson as msServiceBoundaries } from './microservices-course/ms-service-boundaries';
import { lesson as msApiGateway } from './microservices-course/ms-api-gateway';
import { lesson as msServiceDiscovery } from './microservices-course/ms-service-discovery';
import { lesson as msSyncAsync } from './microservices-course/ms-sync-async';
import { lesson as msRestGrpc } from './microservices-course/ms-rest-grpc';
import { lesson as msKafkaRabbitmq } from './microservices-course/ms-kafka-rabbitmq';
import { lesson as msEventDriven } from './microservices-course/ms-event-driven';
import { lesson as msDatabasePerService } from './microservices-course/ms-database-per-service';
import { lesson as msSaga } from './microservices-course/ms-saga';
import { lesson as msCqrs } from './microservices-course/ms-cqrs';
import { lesson as msEventSourcing } from './microservices-course/ms-event-sourcing';
import { lesson as msCircuitBreaker } from './microservices-course/ms-circuit-breaker';
import { lesson as msRetriesTimeouts } from './microservices-course/ms-retries-timeouts';
import { lesson as msLoadBalancing } from './microservices-course/ms-load-balancing';
import { lesson as msDocker } from './microservices-course/ms-docker';
import { lesson as msKubernetes } from './microservices-course/ms-kubernetes';
import { lesson as msServiceMesh } from './microservices-course/ms-service-mesh';
import { lesson as msTracing } from './microservices-course/ms-tracing';
import { lesson as msLoggingMonitoring } from './microservices-course/ms-logging-monitoring';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'microservices',
  path: '/microservices',
  codeLanguage: 'shell',
  heading: { en: 'Microservices', gu: 'Microservices' },
  intro: { en: 'Build and run small services, in **simple language**.', gu: 'નાની service બનાવો અને ચલાવો, **સરળ ભાષામાં**.' },
  levels: [
    {
      id: 'ms-design',
      title: { en: 'Design', gu: 'Design' },
      lessons: [
        msMonolith,
        msServiceBoundaries,
        msApiGateway,
        msServiceDiscovery,
      ],
    },
    {
      id: 'ms-communication',
      title: { en: 'Communication', gu: 'Communication' },
      lessons: [
        msSyncAsync,
        msRestGrpc,
        msKafkaRabbitmq,
        msEventDriven,
      ],
    },
    {
      id: 'ms-data',
      title: { en: 'Data Patterns', gu: 'Data Patterns' },
      lessons: [
        msDatabasePerService,
        msSaga,
        msCqrs,
        msEventSourcing,
      ],
    },
    {
      id: 'ms-resilience',
      title: { en: 'Resilience', gu: 'Resilience' },
      lessons: [
        msCircuitBreaker,
        msRetriesTimeouts,
        msLoadBalancing,
      ],
    },
    {
      id: 'ms-operations',
      title: { en: 'Running Services', gu: 'Services ચલાવવી' },
      lessons: [
        msDocker,
        msKubernetes,
        msServiceMesh,
        msTracing,
        msLoggingMonitoring,
      ],
    },
  ],
});

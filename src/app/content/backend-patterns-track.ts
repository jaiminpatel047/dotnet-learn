import { lesson as bpMicroservices } from './backend-patterns/bp-microservices';
import { lesson as bpEventDriven } from './backend-patterns/bp-event-driven';
import { lesson as bpCqrs } from './backend-patterns/bp-cqrs';
import { lesson as bpSaga } from './backend-patterns/bp-saga';
import { lesson as bpCircuitBreaker } from './backend-patterns/bp-circuit-breaker';
import { lesson as bpChoosing } from './backend-patterns/bp-choosing';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'backend-patterns',
  path: '/backend-patterns',
  codeLanguage: 'csharp',
  heading: { en: 'Backend Patterns', gu: 'Backend Patterns' },
  intro: { en: 'Five backend architecture patterns every modern engineer should know, in **simple language**.', gu: 'દરેક modern engineer એ જાણવા જેવા પાંચ backend architecture patterns, **સરળ ભાષામાં**.' },
  levels: [
    {
      id: 'bp-patterns',
      title: { en: 'The Five Patterns', gu: 'પાંચ Patterns' },
      lessons: [
        bpMicroservices,
        bpEventDriven,
        bpCqrs,
        bpSaga,
        bpCircuitBreaker,
      ],
    },
    {
      id: 'bp-together',
      title: { en: 'Putting It Together', gu: 'બધું સાથે' },
      lessons: [
        bpChoosing,
      ],
    },
  ],
});

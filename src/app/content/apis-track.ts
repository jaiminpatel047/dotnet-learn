import { lesson as apiIntro } from './apis/api-intro';
import { lesson as apiRest } from './apis/api-rest';
import { lesson as apiHttpMethods } from './apis/api-http-methods';
import { lesson as apiStatusCodes } from './apis/api-status-codes';
import { lesson as apiRequestResponse } from './apis/api-request-response';
import { lesson as apiHeaders } from './apis/api-headers';
import { lesson as apiJson } from './apis/api-json';
import { lesson as apiEndpointsResources } from './apis/api-endpoints-resources';
import { lesson as apiParams } from './apis/api-params';
import { lesson as apiKeys } from './apis/api-keys';
import { lesson as apiOauthJwt } from './apis/api-oauth-jwt';
import { lesson as apiRateLimiting } from './apis/api-rate-limiting';
import { lesson as apiCors } from './apis/api-cors';
import { lesson as apiPagination } from './apis/api-pagination';
import { lesson as apiVersioning } from './apis/api-versioning';
import { lesson as apiIdempotency } from './apis/api-idempotency';
import { lesson as apiOpenapi } from './apis/api-openapi';
import { lesson as apiGraphql } from './apis/api-graphql';
import { lesson as apiGrpc } from './apis/api-grpc';
import { lesson as apiWebhooks } from './apis/api-webhooks';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'apis',
  path: '/apis',
  codeLanguage: 'shell',
  heading: { en: 'APIs from Basic to Advanced', gu: 'APIs: શરૂઆતથી Advanced સુધી' },
  intro: { en: 'Design and use APIs, in **simple language**.', gu: 'API બનાવો અને વાપરો, **સરળ ભાષામાં**.' },
  levels: [
    {
      id: 'api-basics',
      title: { en: 'API Basics', gu: 'API ની શરૂઆત' },
      lessons: [
        apiIntro,
        apiRest,
        apiHttpMethods,
        apiStatusCodes,
        apiRequestResponse,
        apiHeaders,
        apiJson,
        apiEndpointsResources,
        apiParams,
      ],
    },
    {
      id: 'api-security',
      title: { en: 'Security and Limits', gu: 'Security અને Limits' },
      lessons: [
        apiKeys,
        apiOauthJwt,
        apiRateLimiting,
        apiCors,
      ],
    },
    {
      id: 'api-design',
      title: { en: 'Design', gu: 'Design' },
      lessons: [
        apiPagination,
        apiVersioning,
        apiIdempotency,
        apiOpenapi,
      ],
    },
    {
      id: 'api-styles',
      title: { en: 'Other API Styles', gu: 'બીજી API રીતો' },
      lessons: [
        apiGraphql,
        apiGrpc,
        apiWebhooks,
      ],
    },
  ],
});

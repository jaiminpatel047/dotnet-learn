import { lesson as whatIsDotnet } from './basics/what-is-dotnet';
import { lesson as firstProgram } from './basics/first-program';
import { lesson as variablesDataTypes } from './basics/variables-data-types';
import { lesson as operatorsConditions } from './basics/operators-conditions';
import { lesson as loops } from './basics/loops';
import { lesson as methods } from './basics/methods';
import { lesson as arraysStrings } from './basics/arrays-strings';
import { lesson as classesObjects } from './oop/classes-objects';
import { lesson as constructorsProperties } from './oop/constructors-properties';
import { lesson as encapsulation } from './oop/encapsulation';
import { lesson as inheritance } from './oop/inheritance';
import { lesson as polymorphism } from './oop/polymorphism';
import { lesson as abstractionInterfaces } from './oop/abstraction-interfaces';
import { lesson as staticMembers } from './oop/static-members';
import { lesson as structRecordEnum } from './oop/struct-record-enum';
import { lesson as exceptionHandling } from './oop/exception-handling';
import { lesson as collections } from './intermediate/collections';
import { lesson as generics } from './intermediate/generics';
import { lesson as delegatesEvents } from './intermediate/delegates-events';
import { lesson as lambdaExpressions } from './intermediate/lambda-expressions';
import { lesson as linq } from './intermediate/linq';
import { lesson as linqExpressionTrees } from './intermediate/linq-expression-trees';
import { lesson as nullableTypes } from './intermediate/nullable-types';
import { lesson as extensionMethods } from './intermediate/extension-methods';
import { lesson as patternMatching } from './intermediate/pattern-matching';
import { lesson as asyncAwait } from './intermediate/async-await';
import { lesson as fileHandling } from './intermediate/file-handling';
import { lesson as webApiIntro } from './web/web-api-intro';
import { lesson as controllersRouting } from './web/controllers-routing';
import { lesson as dependencyInjection } from './web/dependency-injection';
import { lesson as middleware } from './web/middleware';
import { lesson as configuration } from './web/configuration';
import { lesson as modelValidation } from './web/model-validation';
import { lesson as errorHandlingLogging } from './web/error-handling-logging';
import { lesson as apiDesignFeatures } from './web/api-design-features';
import { lesson as signalrRealtime } from './web/signalr-realtime';
import { lesson as efCoreIntro } from './ef/ef-core-intro';
import { lesson as efCoreCrudMigrations } from './ef/ef-core-crud-migrations';
import { lesson as efCoreRelationshipsPerformance } from './ef/ef-core-relationships-performance';
import { lesson as efCoreAdvanced } from './ef/ef-core-advanced';
import { lesson as authenticationJwt } from './security/authentication-jwt';
import { lesson as filtersAuthorization } from './security/filters-authorization';
import { lesson as oauthOpenidTokens } from './security/oauth-openid-tokens';
import { lesson as webSecurity } from './security/web-security';
import { lesson as solidPrinciples } from './architecture/solid-principles';
import { lesson as designPatterns } from './architecture/design-patterns';
import { lesson as cleanArchitecture } from './architecture/clean-architecture';
import { lesson as cqrsMediator } from './architecture/cqrs-mediator';
import { lesson as domainDrivenDesign } from './architecture/domain-driven-design';
import { lesson as multiTenancy } from './architecture/multi-tenancy';
import { lesson as memoryGarbageCollection } from './performance/memory-garbage-collection';
import { lesson as idisposableUsing } from './performance/idisposable-using';
import { lesson as threadingConcurrency } from './performance/threading-concurrency';
import { lesson as asyncInternals } from './performance/async-internals';
import { lesson as performanceSpan } from './performance/performance-span';
import { lesson as caching } from './performance/caching';
import { lesson as rateLimitingOutputCaching } from './performance/rate-limiting-output-caching';
import { lesson as performanceDiagnostics } from './performance/performance-diagnostics';
import { lesson as microservicesDocker } from './microservices/microservices-docker';
import { lesson as apiGatewayCommunication } from './microservices/api-gateway-communication';
import { lesson as messagingKafkaRabbitmq } from './microservices/messaging-kafka-rabbitmq';
import { lesson as redisDistributed } from './microservices/redis-distributed';
import { lesson as resiliencePatterns } from './microservices/resilience-patterns';
import { lesson as sagaOutbox } from './microservices/saga-outbox';
import { lesson as observability } from './microservices/observability';
import { lesson as reflectionAttributes } from './advanced/reflection-attributes';
import { lesson as backgroundServices } from './advanced/background-services';
import { lesson as unitTesting } from './advanced/unit-testing';
import { lesson as integrationTesting } from './advanced/integration-testing';
import { lesson as cicdDeployment } from './advanced/cicd-deployment';
import { lesson as zeroDowntime } from './advanced/zero-downtime';
import { lesson as seniorRoadmap } from './advanced/senior-roadmap';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'dotnet',
  path: '',
  codeLanguage: 'csharp',
  heading: { en: 'Learn .NET from Basic to Advanced', gu: '.NET શીખો: શરૂઆતથી Advanced સુધી' },
  intro: { en: 'Every concept in **simple language**, with real examples.', gu: 'દરેક concept **સરળ ભાષામાં**, સાચા ઉદાહરણ સાથે.' },
  levels: [
    {
      id: 'basics',
      title: { en: 'C# Basics', gu: 'C# ની શરૂઆત' },
      lessons: [
        whatIsDotnet,
        firstProgram,
        variablesDataTypes,
        operatorsConditions,
        loops,
        methods,
        arraysStrings,
      ],
    },
    {
      id: 'oop',
      title: { en: 'Object Oriented Programming', gu: 'Object Oriented Programming' },
      lessons: [
        classesObjects,
        constructorsProperties,
        encapsulation,
        inheritance,
        polymorphism,
        abstractionInterfaces,
        staticMembers,
        structRecordEnum,
        exceptionHandling,
      ],
    },
    {
      id: 'intermediate',
      title: { en: 'Intermediate C#', gu: 'મધ્યમ સ્તરનું C#' },
      lessons: [
        collections,
        generics,
        delegatesEvents,
        lambdaExpressions,
        linq,
        linqExpressionTrees,
        nullableTypes,
        extensionMethods,
        patternMatching,
        asyncAwait,
        fileHandling,
      ],
    },
    {
      id: 'web',
      title: { en: 'ASP.NET Core', gu: 'ASP.NET Core' },
      lessons: [
        webApiIntro,
        controllersRouting,
        dependencyInjection,
        middleware,
        configuration,
        modelValidation,
        errorHandlingLogging,
        apiDesignFeatures,
        signalrRealtime,
      ],
    },
    {
      id: 'ef',
      title: { en: 'Entity Framework Core', gu: 'Entity Framework Core' },
      lessons: [
        efCoreIntro,
        efCoreCrudMigrations,
        efCoreRelationshipsPerformance,
        efCoreAdvanced,
      ],
    },
    {
      id: 'security',
      title: { en: 'Security', gu: 'Security (સુરક્ષા)' },
      lessons: [
        authenticationJwt,
        filtersAuthorization,
        oauthOpenidTokens,
        webSecurity,
      ],
    },
    {
      id: 'architecture',
      title: { en: 'Software Architecture and Design Patterns', gu: 'Software Architecture અને Design Patterns' },
      lessons: [
        solidPrinciples,
        designPatterns,
        cleanArchitecture,
        cqrsMediator,
        domainDrivenDesign,
        multiTenancy,
      ],
    },
    {
      id: 'performance',
      title: { en: 'Performance and Memory Management', gu: 'Performance અને Memory Management' },
      lessons: [
        memoryGarbageCollection,
        idisposableUsing,
        threadingConcurrency,
        asyncInternals,
        performanceSpan,
        caching,
        rateLimitingOutputCaching,
        performanceDiagnostics,
      ],
    },
    {
      id: 'microservices',
      title: { en: 'Microservices and Distributed Systems', gu: 'Microservices અને Distributed Systems' },
      lessons: [
        microservicesDocker,
        apiGatewayCommunication,
        messagingKafkaRabbitmq,
        redisDistributed,
        resiliencePatterns,
        sagaOutbox,
        observability,
      ],
    },
    {
      id: 'advanced',
      title: { en: 'Advanced .NET', gu: 'Advanced .NET' },
      lessons: [
        reflectionAttributes,
        backgroundServices,
        unitTesting,
        integrationTesting,
        cicdDeployment,
        zeroDowntime,
        seniorRoadmap,
      ],
    },
  ],
});

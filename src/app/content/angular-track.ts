import { lesson as ngTypescriptBasics } from './angular/ng-typescript-basics';
import { lesson as ngIntro } from './angular/ng-intro';
import { lesson as ngSetupCli } from './angular/ng-setup-cli';
import { lesson as ngComponents } from './angular/ng-components';
import { lesson as ngTemplatesBinding } from './angular/ng-templates-binding';
import { lesson as ngControlFlow } from './angular/ng-control-flow';
import { lesson as ngDirectives } from './angular/ng-directives';
import { lesson as ngPipes } from './angular/ng-pipes';
import { lesson as ngInputsOutputs } from './angular/ng-inputs-outputs';
import { lesson as ngLifecycle } from './angular/ng-lifecycle';
import { lesson as ngContentProjection } from './angular/ng-content-projection';
import { lesson as ngStyling } from './angular/ng-styling';
import { lesson as ngViewQueries } from './angular/ng-view-queries';
import { lesson as ngCustomDirectivesPipes } from './angular/ng-custom-directives-pipes';
import { lesson as ngSignals } from './angular/ng-signals';
import { lesson as ngComputedEffect } from './angular/ng-computed-effect';
import { lesson as ngLinkedSignalResource } from './angular/ng-linked-signal-resource';
import { lesson as ngChangeDetection } from './angular/ng-change-detection';
import { lesson as ngRxjs } from './angular/ng-rxjs';
import { lesson as ngServicesDi } from './angular/ng-services-di';
import { lesson as ngHttpClient } from './angular/ng-http-client';
import { lesson as ngInterceptors } from './angular/ng-interceptors';
import { lesson as ngStateManagement } from './angular/ng-state-management';
import { lesson as ngRouting } from './angular/ng-routing';
import { lesson as ngRouteParams } from './angular/ng-route-params';
import { lesson as ngGuardsLazyLoading } from './angular/ng-guards-lazy-loading';
import { lesson as ngTemplateForms } from './angular/ng-template-forms';
import { lesson as ngReactiveForms } from './angular/ng-reactive-forms';
import { lesson as ngSignalForms } from './angular/ng-signal-forms';
import { lesson as ngPerformanceDefer } from './angular/ng-performance-defer';
import { lesson as ngSecurityAuth } from './angular/ng-security-auth';
import { lesson as ngTesting } from './angular/ng-testing';
import { lesson as ngBuildDeploy } from './angular/ng-build-deploy';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'angular',
  path: '/angular',
  codeLanguage: 'typescript',
  heading: { en: 'Learn Angular from Basic to Advanced', gu: 'Angular શીખો: શરૂઆતથી Advanced સુધી' },
  intro: { en: 'Modern Angular concepts in **simple language**, with real examples.', gu: 'નવા Angular ના concept **સરળ ભાષામાં**, સાચા ઉદાહરણ સાથે.' },
  levels: [
    {
      id: 'ng-basics',
      title: { en: 'Angular Basics', gu: 'Angular ની શરૂઆત' },
      lessons: [
        ngTypescriptBasics,
        ngIntro,
        ngSetupCli,
        ngComponents,
        ngTemplatesBinding,
        ngControlFlow,
        ngDirectives,
        ngPipes,
      ],
    },
    {
      id: 'ng-in-depth',
      title: { en: 'Components in Depth', gu: 'Components ઊંડાણમાં' },
      lessons: [
        ngInputsOutputs,
        ngLifecycle,
        ngContentProjection,
        ngStyling,
        ngViewQueries,
        ngCustomDirectivesPipes,
      ],
    },
    {
      id: 'ng-reactivity',
      title: { en: 'Signals and Reactivity', gu: 'Signals અને Reactivity' },
      lessons: [
        ngSignals,
        ngComputedEffect,
        ngLinkedSignalResource,
        ngChangeDetection,
        ngRxjs,
      ],
    },
    {
      id: 'ng-data',
      title: { en: 'Services and Data', gu: 'Services અને Data' },
      lessons: [
        ngServicesDi,
        ngHttpClient,
        ngInterceptors,
        ngStateManagement,
      ],
    },
    {
      id: 'ng-routing-level',
      title: { en: 'Routing', gu: 'Routing' },
      lessons: [
        ngRouting,
        ngRouteParams,
        ngGuardsLazyLoading,
      ],
    },
    {
      id: 'ng-forms',
      title: { en: 'Forms', gu: 'Forms' },
      lessons: [
        ngTemplateForms,
        ngReactiveForms,
        ngSignalForms,
      ],
    },
    {
      id: 'ng-advanced',
      title: { en: 'Advanced Angular', gu: 'Advanced Angular' },
      lessons: [
        ngPerformanceDefer,
        ngSecurityAuth,
        ngTesting,
        ngBuildDeploy,
      ],
    },
  ],
});

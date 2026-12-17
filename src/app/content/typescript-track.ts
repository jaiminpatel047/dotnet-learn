import { lesson as tsIntro } from './typescript/ts-intro';
import { lesson as tsBasicTypes } from './typescript/ts-basic-types';
import { lesson as tsArraysTuplesEnums } from './typescript/ts-arrays-tuples-enums';
import { lesson as tsInterfaces } from './typescript/ts-interfaces';
import { lesson as tsFunctions } from './typescript/ts-functions';
import { lesson as tsUnionsLiterals } from './typescript/ts-unions-literals';
import { lesson as tsTypeVsInterface } from './typescript/ts-type-vs-interface';
import { lesson as tsNarrowing } from './typescript/ts-narrowing';
import { lesson as tsGenerics } from './typescript/ts-generics';
import { lesson as tsClasses } from './typescript/ts-classes';
import { lesson as tsUtilityTypes } from './typescript/ts-utility-types';
import { lesson as tsKeyofTypeof } from './typescript/ts-keyof-typeof';
import { lesson as tsDiscriminatedUnions } from './typescript/ts-discriminated-unions';
import { lesson as tsMappedTypes } from './typescript/ts-mapped-types';
import { lesson as tsConditionalTypes } from './typescript/ts-conditional-types';
import { lesson as tsTemplateLiteralTypes } from './typescript/ts-template-literal-types';
import { lesson as tsDecorators } from './typescript/ts-decorators';
import { lesson as tsDeclarations } from './typescript/ts-declarations';
import { lesson as tsTsconfig } from './typescript/ts-tsconfig';
import { lesson as tsApiData } from './typescript/ts-api-data';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'typescript',
  path: '/typescript',
  codeLanguage: 'typescript',
  heading: { en: 'TypeScript from Basic to Advanced', gu: 'TypeScript: શરૂઆતથી Advanced સુધી' },
  intro: { en: 'TypeScript in **simple language**, with real examples.', gu: 'TypeScript **સરળ ભાષામાં**, સાચા ઉદાહરણો સાથે.' },
  levels: [
    {
      id: 'ts-basics',
      title: { en: 'Basics', gu: 'શરૂઆત' },
      lessons: [
        tsIntro,
        tsBasicTypes,
        tsArraysTuplesEnums,
        tsInterfaces,
        tsFunctions,
        tsUnionsLiterals,
      ],
    },
    {
      id: 'ts-types',
      title: { en: 'Type System', gu: 'Type System' },
      lessons: [
        tsTypeVsInterface,
        tsNarrowing,
        tsGenerics,
        tsClasses,
        tsUtilityTypes,
        tsKeyofTypeof,
      ],
    },
    {
      id: 'ts-advanced',
      title: { en: 'Advanced Types', gu: 'Advanced Types' },
      lessons: [
        tsDiscriminatedUnions,
        tsMappedTypes,
        tsConditionalTypes,
        tsTemplateLiteralTypes,
        tsDecorators,
      ],
    },
    {
      id: 'ts-projects',
      title: { en: 'Real Projects', gu: 'સાચા Projects' },
      lessons: [
        tsDeclarations,
        tsTsconfig,
        tsApiData,
      ],
    },
  ],
});

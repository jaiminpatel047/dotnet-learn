import { lesson as jsIntro } from './javascript/js-intro';
import { lesson as jsVariables } from './javascript/js-variables';
import { lesson as jsTypes } from './javascript/js-types';
import { lesson as jsOperators } from './javascript/js-operators';
import { lesson as jsConditionsLoops } from './javascript/js-conditions-loops';
import { lesson as jsFunctions } from './javascript/js-functions';
import { lesson as jsScopeClosures } from './javascript/js-scope-closures';
import { lesson as jsStrings } from './javascript/js-strings';
import { lesson as jsArrays } from './javascript/js-arrays';
import { lesson as jsArrayMethods } from './javascript/js-array-methods';
import { lesson as jsObjects } from './javascript/js-objects';
import { lesson as jsDestructuringSpread } from './javascript/js-destructuring-spread';
import { lesson as jsMapSetJson } from './javascript/js-map-set-json';
import { lesson as jsThis } from './javascript/js-this';
import { lesson as jsPrototypesClasses } from './javascript/js-prototypes-classes';
import { lesson as jsModules } from './javascript/js-modules';
import { lesson as jsErrors } from './javascript/js-errors';
import { lesson as jsIteratorsGenerators } from './javascript/js-iterators-generators';
import { lesson as jsPromises } from './javascript/js-promises';
import { lesson as jsAsyncAwait } from './javascript/js-async-await';
import { lesson as jsEventLoop } from './javascript/js-event-loop';
import { lesson as jsFetch } from './javascript/js-fetch';
import { lesson as jsDom } from './javascript/js-dom';
import { lesson as jsEvents } from './javascript/js-events';
import { lesson as jsStorage } from './javascript/js-storage';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'javascript',
  path: '/javascript',
  codeLanguage: 'typescript',
  heading: { en: 'JavaScript from Basic to Advanced', gu: 'JavaScript: શરૂઆતથી Advanced સુધી' },
  intro: { en: 'JavaScript in **simple language**, with real examples.', gu: 'JavaScript **સરળ ભાષામાં**, સાચા ઉદાહરણો સાથે.' },
  levels: [
    {
      id: 'js-basics',
      title: { en: 'Basics', gu: 'શરૂઆત' },
      lessons: [
        jsIntro,
        jsVariables,
        jsTypes,
        jsOperators,
        jsConditionsLoops,
        jsFunctions,
        jsScopeClosures,
      ],
    },
    {
      id: 'js-data',
      title: { en: 'Working with Data', gu: 'Data સાથે કામ' },
      lessons: [
        jsStrings,
        jsArrays,
        jsArrayMethods,
        jsObjects,
        jsDestructuringSpread,
        jsMapSetJson,
      ],
    },
    {
      id: 'js-advanced',
      title: { en: 'Objects and Advanced', gu: 'Objects અને Advanced' },
      lessons: [
        jsThis,
        jsPrototypesClasses,
        jsModules,
        jsErrors,
        jsIteratorsGenerators,
      ],
    },
    {
      id: 'js-async',
      title: { en: 'Async', gu: 'Async' },
      lessons: [
        jsPromises,
        jsAsyncAwait,
        jsEventLoop,
        jsFetch,
      ],
    },
    {
      id: 'js-browser',
      title: { en: 'Browser', gu: 'Browser' },
      lessons: [
        jsDom,
        jsEvents,
        jsStorage,
      ],
    },
  ],
});

import { lesson as dsaArrays } from './dsa/dsa-arrays';
import { lesson as dsaStrings } from './dsa/dsa-strings';
import { lesson as dsaHashing } from './dsa/dsa-hashing';
import { lesson as dsaTwoPointers } from './dsa/dsa-two-pointers';
import { lesson as dsaSlidingWindow } from './dsa/dsa-sliding-window';
import { lesson as dsaBinarySearch } from './dsa/dsa-binary-search';
import { lesson as dsaRecursion } from './dsa/dsa-recursion';
import { lesson as dsaBacktracking } from './dsa/dsa-backtracking';
import { lesson as dsaLinkedLists } from './dsa/dsa-linked-lists';
import { lesson as dsaStacksQueues } from './dsa/dsa-stacks-queues';
import { lesson as dsaHeaps } from './dsa/dsa-heaps';
import { lesson as dsaBinaryTrees } from './dsa/dsa-binary-trees';
import { lesson as dsaBinarySearchTrees } from './dsa/dsa-binary-search-trees';
import { lesson as dsaTries } from './dsa/dsa-tries';
import { lesson as dsaGraphsBfsDfs } from './dsa/dsa-graphs-bfs-dfs';
import { lesson as dsaTopologicalSort } from './dsa/dsa-topological-sort';
import { lesson as dsaDijkstra } from './dsa/dsa-dijkstra';
import { lesson as dsaUnionFind } from './dsa/dsa-union-find';
import { lesson as dsaDynamicProgramming } from './dsa/dsa-dynamic-programming';
import { lesson as dsaGreedy } from './dsa/dsa-greedy';
import { lesson as dsaFastSlowPointers } from './dsa/dsa-fast-slow-pointers';
import { lesson as dsaPrefixSum } from './dsa/dsa-prefix-sum';
import { lesson as dsaMergeIntervals } from './dsa/dsa-merge-intervals';
import { lesson as dsaCyclicSort } from './dsa/dsa-cyclic-sort';
import { lesson as dsaLinkedListReversal } from './dsa/dsa-linked-list-reversal';
import { lesson as dsaMonotonicStack } from './dsa/dsa-monotonic-stack';
import { lesson as dsaTopK } from './dsa/dsa-top-k';
import { lesson as dsaKWayMerge } from './dsa/dsa-k-way-merge';
import { lesson as dsaBitManipulation } from './dsa/dsa-bit-manipulation';
import { buildTrack } from './catalog';

export const track = buildTrack({
  id: 'dsa',
  path: '/dsa',
  codeLanguage: 'csharp',
  heading: { en: 'Data Structures and Algorithms', gu: 'Data Structures અને Algorithms' },
  intro: { en: 'DSA in **simple language**, with C# examples.', gu: 'DSA **સરળ ભાષામાં**, C# ઉદાહરણ સાથે.' },
  levels: [
    {
      id: 'dsa-linear',
      title: { en: 'Arrays and Strings', gu: 'Arrays અને Strings' },
      lessons: [
        dsaArrays,
        dsaStrings,
        dsaHashing,
        dsaTwoPointers,
        dsaSlidingWindow,
        dsaBinarySearch,
      ],
    },
    {
      id: 'dsa-core',
      title: { en: 'Recursion and Lists', gu: 'Recursion અને Lists' },
      lessons: [
        dsaRecursion,
        dsaBacktracking,
        dsaLinkedLists,
        dsaStacksQueues,
      ],
    },
    {
      id: 'dsa-trees',
      title: { en: 'Heaps and Trees', gu: 'Heaps અને Trees' },
      lessons: [
        dsaHeaps,
        dsaBinaryTrees,
        dsaBinarySearchTrees,
        dsaTries,
      ],
    },
    {
      id: 'dsa-advanced',
      title: { en: 'Graphs and Techniques', gu: 'Graphs અને Techniques' },
      lessons: [
        dsaGraphsBfsDfs,
        dsaTopologicalSort,
        dsaDijkstra,
        dsaUnionFind,
        dsaDynamicProgramming,
        dsaGreedy,
      ],
    },
    {
      id: 'dsa-patterns',
      title: { en: 'More Patterns', gu: 'વધુ Patterns' },
      lessons: [
        dsaFastSlowPointers,
        dsaPrefixSum,
        dsaMergeIntervals,
        dsaCyclicSort,
        dsaLinkedListReversal,
        dsaMonotonicStack,
        dsaTopK,
        dsaKWayMerge,
        dsaBitManipulation,
      ],
    },
  ],
});

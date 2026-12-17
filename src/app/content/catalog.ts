import type { CourseId } from './courses';
import { Lesson, Level, Text } from './models';

export type CodeLanguage = 'csharp' | 'sql' | 'typescript' | 'docker' | 'redis' | 'claude' | 'shell';

export interface LessonEntry {
  number: number;
  level: Level;
  lesson: Lesson;
}

export interface TrackDefinition {
  id: CourseId;
  path: string;
  codeLanguage: CodeLanguage;
  heading: Text;
  intro: Text;
  levels: Level[];
}

export interface Track extends TrackDefinition {
  entries: LessonEntry[];
}

export function buildTrack(definition: TrackDefinition): Track {
  const entries = definition.levels
    .flatMap((level) => level.lessons.map((lesson) => ({ level, lesson })))
    .map((entry, index) => ({ ...entry, number: index + 1 }));

  return { ...definition, entries };
}

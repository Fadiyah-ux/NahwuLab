import { ChapterLearningModule } from '../../types';

type LessonChunkLoader = () => Promise<Record<string, ChapterLearningModule>>;

const AMTSILAH_LESSON_LOADERS: LessonChunkLoader[] = [
  () => import('./amtsilah1a').then((m) => m.AMTSILAH_LESSONS_1A),
  () => import('./amtsilah1b').then((m) => m.AMTSILAH_LESSONS_1B),
  () => import('./amtsilah2a').then((m) => m.AMTSILAH_LESSONS_2A),
  () => import('./amtsilah2b').then((m) => m.AMTSILAH_LESSONS_2B),
  () => import('./amtsilah3a').then((m) => m.AMTSILAH_LESSONS_3A),
  () => import('./amtsilah3b').then((m) => m.AMTSILAH_LESSONS_3B),
  () => import('./amtsilah4a').then((m) => m.AMTSILAH_LESSONS_4A),
  () => import('./amtsilah4b').then((m) => m.AMTSILAH_LESSONS_4B),
];

const MUTAMMIMAH_LESSON_LOADERS: LessonChunkLoader[] = [
  () => import('./mutammimah1a').then((m) => m.MUTAMMIMAH_LESSONS_1A),
  () => import('./mutammimah1b').then((m) => m.MUTAMMIMAH_LESSONS_1B),
  () => import('./mutammimah2a').then((m) => m.MUTAMMIMAH_LESSONS_2A),
  () => import('./mutammimah2b').then((m) => m.MUTAMMIMAH_LESSONS_2B),
  () => import('./mutammimah3a').then((m) => m.MUTAMMIMAH_LESSONS_3A),
  () => import('./mutammimah3b').then((m) => m.MUTAMMIMAH_LESSONS_3B),
  () => import('./mutammimah4a').then((m) => m.MUTAMMIMAH_LESSONS_4A),
  () => import('./mutammimah4b').then((m) => m.MUTAMMIMAH_LESSONS_4B),
];

const lessonCache = new Map<string, ChapterLearningModule>();
let allLessonsPromise: Promise<Record<string, ChapterLearningModule>> | null = null;

function pickPrimaryLoaders(chapterId: string): LessonChunkLoader[] {
  const isAmtsilah = chapterId.startsWith('amtsilah-');
  const isMutammimah = chapterId.startsWith('mutammimah-');
  if (isAmtsilah) {
    return AMTSILAH_LESSON_LOADERS;
  }
  if (isMutammimah) {
    return MUTAMMIMAH_LESSON_LOADERS;
  }
  return [...AMTSILAH_LESSON_LOADERS, ...MUTAMMIMAH_LESSON_LOADERS];
}

export async function loadChapterLesson(
  chapterId: string
): Promise<ChapterLearningModule | undefined> {
  const cached = lessonCache.get(chapterId);
  if (cached) return cached;

  const loaders = pickPrimaryLoaders(chapterId);
  for (const loader of loaders) {
    const chunk = await loader();
    for (const [id, moduleData] of Object.entries(chunk)) {
      if (!lessonCache.has(id)) {
        lessonCache.set(id, moduleData);
      }
    }
    const found = lessonCache.get(chapterId);
    if (found) return found;
  }

  return undefined;
}

export async function loadAllLessons(): Promise<Record<string, ChapterLearningModule>> {
  if (!allLessonsPromise) {
    allLessonsPromise = Promise.all([
      ...AMTSILAH_LESSON_LOADERS.map((l) => l()),
      ...MUTAMMIMAH_LESSON_LOADERS.map((l) => l()),
    ]).then((chunks) => {
      const merged: Record<string, ChapterLearningModule> = {};
      for (const chunk of chunks) {
        for (const [id, moduleData] of Object.entries(chunk)) {
          merged[id] = moduleData;
          lessonCache.set(id, moduleData);
        }
      }
      return merged;
    });
  }
  return allLessonsPromise;
}

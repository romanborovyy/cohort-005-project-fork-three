import type { Route } from "../routes/+types/courses.$slug.lessons.$lessonId";

export type LessonPageData = Route.ComponentProps["loaderData"];
export type FullLessonData = Extract<LessonPageData, { view: "full" }>;
export type LockedLessonData = Extract<LessonPageData, { view: "locked" }>;

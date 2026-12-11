import { getCourseImage } from './courseImages';
import { courseCategories, rawCoursesCatalog } from './coursesCatalogData.js';

export { courseCategories };

export const coursesCatalog = rawCoursesCatalog.map((course) => ({
  ...course,
  image: getCourseImage(course.slug),
}));

export function getCourseBySlug(slug) {
  return coursesCatalog.find((course) => course.slug === slug) || null;
}

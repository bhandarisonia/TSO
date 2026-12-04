import { useEffect, useMemo, useState } from 'react';
import { coursesApi } from '../services/api';
import { coursesCatalog, getCourseBySlug } from '../data/coursesData';
import { getCourseImage } from '../data/courseImages';

const MENU_GROUPS = [
  'Technology & Computing',
  'Digital & Creative Skills',
  'Languages',
];

function inferMenuGroup(course) {
  if (course.menuGroup && MENU_GROUPS.includes(course.menuGroup)) {
    return course.menuGroup;
  }
  if (course.categoryId === 'language') return 'Languages';
  if (course.categoryId === 'creative') return 'Digital & Creative Skills';
  return 'Technology & Computing';
}

function normalizeCourse(course) {
  const localFallback = getCourseBySlug(course.slug) || {};
  const image = course.imageUrl || localFallback.image || getCourseImage(course.slug);
  return {
    ...localFallback,
    ...course,
    href: `/courses/${course.slug}`,
    image,
    menuGroup: inferMenuGroup(course),
    highlights:
      Array.isArray(course.highlights) && course.highlights.length > 0
        ? course.highlights
        : localFallback.highlights || [],
    tools:
      Array.isArray(course.tools) && course.tools.length > 0
        ? course.tools
        : localFallback.tools || [],
    curriculum:
      Array.isArray(course.curriculum) && course.curriculum.length > 0
        ? course.curriculum
        : localFallback.curriculum || [],
    careerOutcomes:
      Array.isArray(course.careerOutcomes) && course.careerOutcomes.length > 0
        ? course.careerOutcomes
        : localFallback.careerOutcomes || [],
  };
}

let cachedCourses = coursesCatalog.map(normalizeCourse);
let hasFetched = false;
let fetchPromise = null;
const listeners = new Set();

function notifyListeners() {
  listeners.forEach((fn) => fn(cachedCourses));
}

export async function refreshCourses() {
  try {
    const res = await coursesApi.getAll();
    if (Array.isArray(res?.items) && res.items.length > 0) {
      cachedCourses = res.items.map(normalizeCourse);
      hasFetched = true;
      notifyListeners();
    }
  } catch {
    // Keep local fallback if backend is unreachable
  }
  return cachedCourses;
}

export function useCourses() {
  const [courses, setCourses] = useState(cachedCourses);

  useEffect(() => {
    listeners.add(setCourses);
    if (!hasFetched) {
      if (!fetchPromise) {
        fetchPromise = refreshCourses().finally(() => {
          fetchPromise = null;
        });
      }
    }
    return () => {
      listeners.delete(setCourses);
    };
  }, []);

  const menuCategories = useMemo(
    () =>
      MENU_GROUPS.map((groupTitle) => ({
        title: groupTitle,
        items: courses
          .filter((c) => c.menuGroup === groupTitle)
          .map((c) => ({
            name: c.title,
            description: c.tagline || c.description,
            href: c.href,
            icon: c.icon || 'Code2',
          })),
      })).filter((g) => g.items.length > 0),
    [courses]
  );

  return { courses, menuCategories, refreshCourses };
}

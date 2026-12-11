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
    tag: course.tag || localFallback.tag || course.category || 'TSO Program',
    tagline: course.tagline || localFallback.tagline || course.description || '',
    overview: course.overview || localFallback.overview || course.description || '',
    duration: course.duration || localFallback.duration || 'Flexible Batches',
    level: course.level || localFallback.level || 'Beginner to Advanced',
    facultyTeam: course.facultyTeam || localFallback.facultyTeam || "TSO Academic Faculty",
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
    whoIsThisFor:
      Array.isArray(course.whoIsThisFor) && course.whoIsThisFor.length > 0
        ? course.whoIsThisFor
        : localFallback.whoIsThisFor || [],
    careerOutcomes:
      Array.isArray(course.careerOutcomes) && course.careerOutcomes.length > 0
        ? course.careerOutcomes
        : localFallback.careerOutcomes || [],
    faqs:
      Array.isArray(course.faqs) && course.faqs.length > 0
        ? course.faqs
        : localFallback.faqs || [],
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
  const [loading, setLoading] = useState(!hasFetched);

  useEffect(() => {
    let active = true;
    const listener = (nextCourses) => {
      setCourses(nextCourses);
      setLoading(false);
    };
    listeners.add(listener);
    if (!hasFetched) {
      if (!fetchPromise) {
        fetchPromise = refreshCourses().finally(() => {
          fetchPromise = null;
        });
      }
      fetchPromise.finally(() => {
        if (active) setLoading(false);
      });
    }
    return () => {
      active = false;
      listeners.delete(listener);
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

  return { courses, menuCategories, loading, refreshCourses };
}

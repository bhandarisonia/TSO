import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { ThemeProvider } from './hooks/useTheme';
import { useSeo } from './hooks/useSeo';
import { HOME_SEO, buildOrganizationSchema } from './data/seoData';
import { Navbar } from './components/navigation';
import HeroSection from './components/home/HeroSection';
import LeadFormSection from './components/home/LeadFormSection';
import CoursesSection from './components/home/CoursesSection';
import CourseQuizSection from './components/home/CourseQuizSection';
import LanguageCoursesSection from './components/home/LanguageCoursesSection';
import StudentSupportSection from './components/home/StudentSupportSection';
import ExperienceSection from './components/home/ExperienceSection';
import CTASection from './components/home/CTASection';
import Footer from './components/home/Footer';
import FloatingContactButtons from './components/common/FloatingContactButtons';
import CursorShine from './components/common/CursorShine';
import CoursesPage from './pages/CoursesPage';
import CourseDetailPage from './pages/CourseDetailPage';
import CareerGuidancePage from './pages/CareerGuidancePage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import LegalPage from './pages/LegalPage';
import AdminPage from './pages/AdminPage';
import NotFoundPage from './pages/NotFoundPage';
import ResourcesLandingPage from './pages/resources/ResourcesLandingPage';
import ResourceCategoryPage from './pages/resources/ResourceCategoryPage';
import ResourceDetailPage from './pages/resources/ResourceDetailPage';

function normalizePath(pathname) {
  if (!pathname || pathname === '/') return '/';
  return pathname.endsWith('/') ? pathname.slice(0, -1) : pathname;
}

function HomePage() {
  const organizationSchema = useMemo(
    () => buildOrganizationSchema(window.location.origin),
    []
  );

  useSeo({
    ...HOME_SEO,
    structuredData: organizationSchema,
  });

  return (
    <>
      {/* Section 1: Hero */}
      <HeroSection />

      {/* Quick Course Enquiry Form Bar Under Hero */}
      <LeadFormSection />

      {/* Section 2: Courses */}
      <CoursesSection />

      {/* Language Courses */}
      <LanguageCoursesSection />

      {/* Not Sure What to Learn? Interactive Course Quiz */}
      <CourseQuizSection />

      {/* What Every Student Gets: Demo Classes, Online/Offline, Downloadable Lectures & Resources */}
      <StudentSupportSection />

      {/* Section 6: Learning Experience */}
      <ExperienceSection />

      {/* Section 9: Final CTA */}
      <CTASection />
    </>
  );
}

export default function App() {
  const [currentPath, setCurrentPath] = useState(() =>
    normalizePath(window.location.pathname)
  );

  const navigate = useCallback((href) => {
    const url = new URL(href, window.location.origin);
    const nextPath = normalizePath(url.pathname);
    if (url.pathname + url.hash !== window.location.pathname + window.location.hash) {
      window.history.pushState({}, '', url.pathname + url.search + url.hash);
    }
    setCurrentPath(nextPath);

    if (url.hash) {
      const targetId = url.hash.slice(1);
      setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(normalizePath(window.location.pathname));
      window.scrollTo({ top: 0, behavior: 'instant' });
    };

    const handleLinkClick = (event) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      const anchor = event.target.closest('a');
      if (!anchor) return;
      if (anchor.target && anchor.target !== '_self') return;
      if (anchor.hasAttribute('download')) return;

      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/')) return;
      if (href.startsWith('/uploads/') || href === '/sitemap.xml') return;

      event.preventDefault();
      navigate(href);
    };

    window.addEventListener('popstate', handlePopState);
    document.addEventListener('click', handleLinkClick);

    return () => {
      window.removeEventListener('popstate', handlePopState);
      document.removeEventListener('click', handleLinkClick);
    };
  }, [navigate]);

  const renderPage = () => {
    if (currentPath === '/' || currentPath === '/index.html') {
      return <HomePage />;
    }
    if (currentPath === '/courses') {
      return <CoursesPage />;
    }
    if (currentPath.startsWith('/courses/')) {
      const slug = currentPath.slice('/courses/'.length);
      return <CourseDetailPage key={slug} slug={slug} />;
    }
    if (currentPath === '/career-guidance') {
      return <CareerGuidancePage />;
    }
    if (currentPath === '/about') {
      return <AboutPage />;
    }
    if (currentPath === '/contact') {
      return <ContactPage />;
    }
    if (currentPath === '/privacy-policy') {
      return <LegalPage key="privacy" docKey="privacy" />;
    }
    if (currentPath === '/terms') {
      return <LegalPage key="terms" docKey="terms" />;
    }
    if (currentPath === '/admin' || currentPath === '/login') {
      return <AdminPage />;
    }
    if (currentPath === '/resources') {
      return <ResourcesLandingPage />;
    }
    if (currentPath.startsWith('/resources/')) {
      const parts = currentPath.slice('/resources/'.length).split('/').filter(Boolean);
      if (parts.length === 1) {
        return <ResourceCategoryPage key={parts[0]} hubSlug={parts[0]} />;
      }
      if (parts.length >= 2) {
        const slug = parts[parts.length - 1];
        return <ResourceDetailPage key={slug} slug={slug} />;
      }
    }
    return <NotFoundPage />;
  };

  return (
    <ThemeProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-[#0B1221] text-[#263244] dark:text-slate-200 antialiased transition-colors duration-300">
        {/* ── Two-Level Navbar ── */}
        <Navbar currentPath={currentPath} />

        {/* ── Main Content ── */}
        <main className="flex-1">{renderPage()}</main>

        {/* Section 10: Footer */}
        <Footer />

        {/* Floating Right-Side WhatsApp & Call Icons */}
        {!currentPath.startsWith('/admin') && <FloatingContactButtons />}

        {/* Subtle Micro Cursor Shine (desktop fine pointers only) */}
        <CursorShine />
      </div>
    </ThemeProvider>
  );
}

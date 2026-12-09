import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Eye,
  EyeOff,
  FilePlus2,
  FolderKanban,
  GraduationCap,
  ImagePlus,
  Loader2,
  Lock,
  LogOut,
  Mail,
  Pencil,
  Phone,
  RefreshCw,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useSeo } from '../hooks/useSeo';
import {
  adminApi,
  clearAdminToken,
  getAdminToken,
  setAdminToken,
} from '../services/api';
import { TYPE_TO_HUB_SLUG } from '../data/resourcesConfig';
import { refreshCourses } from '../hooks/useCourses';
import { getCourseImage } from '../data/courseImages';

const LEAD_STATUS_OPTIONS = [
  { value: 'all', label: 'All Leads' },
  { value: 'new', label: 'New' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'demo-scheduled', label: 'Demo Scheduled' },
  { value: 'enrolled', label: 'Enrolled' },
  { value: 'archived', label: 'Archived' },
];

const STATUS_BADGE = {
  new: 'bg-[#F97316]/15 text-[#EA580C] dark:text-[#F97316] border-[#F97316]/30',
  contacted: 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30',
  'demo-scheduled': 'bg-[#14B8A6]/15 text-[#0D9488] dark:text-[#14B8A6] border-[#14B8A6]/30',
  enrolled: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  archived: 'bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400 border-slate-300 dark:border-slate-700',
};

const RESOURCE_TYPE_OPTIONS = [
  { value: 'all', label: 'All Types' },
  { value: 'article', label: 'Knowledge Hub (Article)' },
  { value: 'tutorial', label: 'Learning Lab (Tutorial)' },
  { value: 'ai-tool', label: 'AI Discovery (AI Tool)' },
  { value: 'guide', label: 'Skill Guides (Guide)' },
  { value: 'update', label: 'Digital Pulse (Update)' },
  { value: 'practice', label: 'Practice Zone (Material)' },
];

const inputClass =
  'w-full rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700 text-sm text-[#101827] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#14B8A6] focus:ring-2 focus:ring-[#14B8A6]/20 transition-all';

function formatDate(dateStr) {
  if (!dateStr) return '';
  try {
    return new Date(dateStr).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

export default function AdminPage() {
  useSeo({
    title: "Admin Panel | Talent Shaper's Orbit",
    description: "TSO Admin Portal to manage student enquiries, demo requests, and Knowledge Hub resources.",
    canonicalPath: '/admin',
    robots: 'noindex, nofollow',
  });

  const [checkingAuth, setCheckingAuth] = useState(true);
  const [adminUser, setAdminUser] = useState(null);

  // Login form state
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  // Workspace state
  const [activeTab, setActiveTab] = useState('leads');
  const [overview, setOverview] = useState(null);
  const [leads, setLeads] = useState([]);
  const [resources, setResources] = useState([]);
  const [courses, setCourses] = useState([]);
  const [loadingData, setLoadingData] = useState(false);
  const [feedback, setFeedback] = useState('');

  // Courses manager state
  const emptyCourseForm = {
    title: '',
    category: 'Technology & AI',
    categoryId: 'tech',
    menuGroup: 'Technology & Computing',
    duration: '8 Weeks',
    level: 'Beginner to Intermediate',
    mode: 'Live Online & Classroom',
    tag: '',
    theme: 'teal',
    icon: 'Bot',
    tagline: '',
    description: '',
    imageUrl: '',
    isActive: true,
  };
  const [showCourseForm, setShowCourseForm] = useState(false);
  const [editingCourseId, setEditingCourseId] = useState(null);
  const [savingCourse, setSavingCourse] = useState(false);
  const [courseForm, setCourseForm] = useState(emptyCourseForm);

  // Leads filters + local draft notes
  const [leadStatusFilter, setLeadStatusFilter] = useState('all');
  const [leadSearch, setLeadSearch] = useState('');
  const [noteDrafts, setNoteDrafts] = useState({});

  // Resources filters + quick create form
  const [resourceTypeFilter, setResourceTypeFilter] = useState('all');
  const [resourceStatusFilter, setResourceStatusFilter] = useState('all');
  const [resourceSearch, setResourceSearch] = useState('');
  const [showCreateResource, setShowCreateResource] = useState(false);
  const [editingResourceId, setEditingResourceId] = useState(null);
  const [creatingResource, setCreatingResource] = useState(false);
  const [newResource, setNewResource] = useState({
    title: '',
    resourceType: 'article',
    category: 'Artificial Intelligence',
    description: '',
    content: '',
    externalUrl: '',
    featuredImage: '',
    readingTime: '4 min read',
    status: 'published',
    isFeatured: false,
  });

  const handleLogout = useCallback(() => {
    clearAdminToken();
    setAdminUser(null);
    setOverview(null);
    setLeads([]);
    setResources([]);
  }, []);

  const loadDashboard = useCallback(async () => {
    setLoadingData(true);
    try {
      const [overviewRes, leadsRes, resourcesRes, coursesRes] = await Promise.all([
        adminApi.getOverview(),
        adminApi.listLeads(),
        adminApi.listResources(),
        adminApi.listCourses(),
      ]);
      setOverview(overviewRes.stats || null);
      const nextLeads = leadsRes.items || [];
      setLeads(nextLeads);
      const drafts = {};
      nextLeads.forEach((l) => {
        drafts[l._id] = l.adminNote || '';
      });
      setNoteDrafts(drafts);
      setResources(resourcesRes.items || []);
      setCourses(coursesRes.items || []);
    } catch (err) {
      if (err?.response?.status === 401) {
        handleLogout();
      } else {
        setFeedback('Unable to load latest admin data from backend.');
      }
    } finally {
      setLoadingData(false);
    }
  }, [handleLogout]);

  useEffect(() => {
    let active = true;
    async function verifySession() {
      const token = getAdminToken();
      if (!token) {
        if (active) setCheckingAuth(false);
        return;
      }
      try {
        const res = await adminApi.me();
        if (!active) return;
        setAdminUser(res.admin);
        await loadDashboard();
      } catch {
        clearAdminToken();
      } finally {
        if (active) setCheckingAuth(false);
      }
    }
    verifySession();
    return () => {
      active = false;
    };
  }, [loadDashboard]);

  const handleLoginSubmit = async (e) => {
    e.preventDefault();
    setLoginError('');
    if (!loginEmail.trim() || !loginPassword) {
      setLoginError('Please enter both admin email and password.');
      return;
    }

    setLoggingIn(true);
    try {
      const res = await adminApi.login(loginEmail.trim(), loginPassword);
      setAdminToken(res.token);
      setAdminUser(res.admin);
      setLoginPassword('');
      await loadDashboard();
    } catch (err) {
      if (err?.code === 'ECONNABORTED') {
        setLoginError('Server took too long to respond. Please wait a moment and try again.');
      } else if (!err?.response) {
        setLoginError('Unable to reach backend server (network or CORS issue).');
      } else {
        setLoginError(err.response?.data?.message || 'Sign in failed. Check credentials.');
      }
    } finally {
      setLoggingIn(false);
    }
  };

  const handleUpdateLeadStatus = async (id, status) => {
    try {
      const res = await adminApi.updateLead(id, { status });
      setLeads((prev) => prev.map((l) => (l._id === id ? res.lead : l)));
      const ov = await adminApi.getOverview();
      setOverview(ov.stats || null);
      setFeedback('Lead status updated.');
    } catch {
      setFeedback('Could not update lead status.');
    }
  };

  const handleSaveLeadNote = async (id) => {
    try {
      const res = await adminApi.updateLead(id, { adminNote: noteDrafts[id] || '' });
      setLeads((prev) => prev.map((l) => (l._id === id ? res.lead : l)));
      setFeedback('Counsellor note saved.');
    } catch {
      setFeedback('Could not save note.');
    }
  };

  const handleDeleteLead = async (id) => {
    try {
      await adminApi.deleteLead(id);
      setLeads((prev) => prev.filter((l) => l._id !== id));
      const ov = await adminApi.getOverview();
      setOverview(ov.stats || null);
      setFeedback('Lead deleted.');
    } catch {
      setFeedback('Could not delete lead.');
    }
  };

  const compressImageFile = (file) =>
    new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Please select a valid image file.'));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 1200;
          const scale = img.width > maxW ? maxW / img.width : 1;
          const canvas = document.createElement('canvas');
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          resolve(canvas.toDataURL('image/jpeg', 0.82));
        };
        img.onerror = () => reject(new Error('Could not read image.'));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error('Could not read file.'));
      reader.readAsDataURL(file);
    });

  const handlePhotoFileChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setNewResource((p) => ({ ...p, featuredImage: dataUrl, thumbnail: dataUrl }));
    } catch (err) {
      setFeedback(err.message || 'Please select a valid image file.');
    }
  };

  const handleUploadExistingResourcePhoto = async (item, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      const res = await adminApi.updateResource(item._id, {
        featuredImage: dataUrl,
        thumbnail: dataUrl,
        logoUrl: dataUrl,
      });
      setResources((prev) => prev.map((r) => (r._id === item._id ? res.resource : r)));
      setFeedback(`Photo updated for "${item.title}".`);
    } catch (err) {
      setFeedback(err?.response?.data?.message || err.message || 'Could not upload photo.');
    }
  };

  const handleEditResource = (item) => {
    setEditingResourceId(item._id);
    setNewResource({
      title: item.title || '',
      resourceType: item.resourceType || 'article',
      category: item.category || 'Artificial Intelligence',
      description: item.description || '',
      content: item.content || '',
      externalUrl: item.externalUrl || '',
      featuredImage: item.featuredImage || item.thumbnail || '',
      readingTime: item.readingTime || '4 min read',
      status: item.status || 'published',
      isFeatured: Boolean(item.isFeatured),
    });
    setShowCreateResource(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateResource = async (e) => {
    e.preventDefault();
    if (!newResource.title.trim() || !newResource.description.trim()) {
      setFeedback('Resource title and description are required.');
      return;
    }
    setCreatingResource(true);
    setFeedback('');
    try {
      if (editingResourceId) {
        const res = await adminApi.updateResource(editingResourceId, newResource);
        setResources((prev) => prev.map((r) => (r._id === editingResourceId ? res.resource : r)));
        setFeedback(`Updated "${res.resource.title}".`);
      } else {
        const res = await adminApi.createResource(newResource);
        setResources((prev) => [res.resource, ...prev]);
        setFeedback('New resource created.');
      }
      setNewResource({
        title: '',
        resourceType: 'article',
        category: 'Artificial Intelligence',
        description: '',
        content: '',
        externalUrl: '',
        featuredImage: '',
        readingTime: '4 min read',
        status: 'published',
        isFeatured: false,
      });
      setEditingResourceId(null);
      setShowCreateResource(false);
      const ov = await adminApi.getOverview();
      setOverview(ov.stats || null);
    } catch (err) {
      setFeedback(err?.response?.data?.message || 'Could not save resource.');
    } finally {
      setCreatingResource(false);
    }
  };

  const handleToggleResourceStatus = async (item) => {
    const nextStatus = item.status === 'published' ? 'draft' : 'published';
    try {
      const res = await adminApi.updateResource(item._id, { status: nextStatus });
      setResources((prev) => prev.map((r) => (r._id === item._id ? res.resource : r)));
      const ov = await adminApi.getOverview();
      setOverview(ov.stats || null);
      setFeedback(`Marked as ${nextStatus}.`);
    } catch {
      setFeedback('Could not update resource status.');
    }
  };

  const handleToggleFeatured = async (item) => {
    try {
      const res = await adminApi.updateResource(item._id, { isFeatured: !item.isFeatured });
      setResources((prev) => prev.map((r) => (r._id === item._id ? res.resource : r)));
    } catch {
      setFeedback('Could not toggle featured state.');
    }
  };

  const handleDeleteResource = async (id) => {
    try {
      await adminApi.deleteResource(id);
      setResources((prev) => prev.filter((r) => r._id !== id));
      const ov = await adminApi.getOverview();
      setOverview(ov.stats || null);
      setFeedback('Resource deleted.');
    } catch {
      setFeedback('Could not delete resource.');
    }
  };

  const handleSaveCourse = async (e) => {
    e.preventDefault();
    if (!courseForm.title.trim()) {
      setFeedback('Course title is required.');
      return;
    }
    setSavingCourse(true);
    setFeedback('');
    try {
      if (editingCourseId) {
        const res = await adminApi.updateCourse(editingCourseId, courseForm);
        setCourses((prev) => prev.map((c) => (c._id === editingCourseId ? res.course : c)));
        setFeedback(`Updated course "${res.course.title}".`);
      } else {
        const res = await adminApi.createCourse(courseForm);
        setCourses((prev) => [...prev, res.course]);
        setFeedback(`Created course "${res.course.title}".`);
      }
      setCourseForm(emptyCourseForm);
      setEditingCourseId(null);
      setShowCourseForm(false);
      await refreshCourses();
    } catch (err) {
      setFeedback(err?.response?.data?.message || 'Could not save course.');
    } finally {
      setSavingCourse(false);
    }
  };

  const handleEditCourse = (course) => {
    setEditingCourseId(course._id);
    setCourseForm({
      title: course.title || '',
      category: course.category || 'Technology & AI',
      categoryId: course.categoryId || 'tech',
      menuGroup: course.menuGroup || 'Technology & Computing',
      duration: course.duration || '',
      level: course.level || '',
      mode: course.mode || 'Live Online & Classroom',
      tag: course.tag || '',
      theme: course.theme || 'teal',
      icon: course.icon || 'Bot',
      tagline: course.tagline || '',
      description: course.description || '',
      imageUrl: course.imageUrl || '',
      isActive: course.isActive !== false,
    });
    setShowCourseForm(true);
  };

  const handleUploadCoursePhoto = async (course, e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      const res = await adminApi.updateCourse(course._id, { imageUrl: dataUrl });
      setCourses((prev) => prev.map((c) => (c._id === course._id ? res.course : c)));
      await refreshCourses();
      setFeedback(`Photo updated for "${course.title}".`);
    } catch (err) {
      setFeedback(err?.response?.data?.message || err.message || 'Could not upload course photo.');
    }
  };

  const handleCourseFormPhotoChange = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file);
      setCourseForm((p) => ({ ...p, imageUrl: dataUrl }));
    } catch (err) {
      setFeedback(err.message || 'Please select a valid image file.');
    }
  };

  const handleToggleCourseActive = async (course) => {
    try {
      const res = await adminApi.updateCourse(course._id, { isActive: !course.isActive });
      setCourses((prev) => prev.map((c) => (c._id === course._id ? res.course : c)));
      await refreshCourses();
      setFeedback(`${course.title} is now ${res.course.isActive ? 'visible' : 'hidden'}.`);
    } catch {
      setFeedback('Could not update course status.');
    }
  };

  const handleDeleteCourse = async (id) => {
    try {
      await adminApi.deleteCourse(id);
      setCourses((prev) => prev.filter((c) => c._id !== id));
      await refreshCourses();
      setFeedback('Course deleted.');
    } catch {
      setFeedback('Could not delete course.');
    }
  };

  const filteredLeads = useMemo(() => {
    const q = leadSearch.trim().toLowerCase();
    return leads.filter((l) => {
      if (leadStatusFilter !== 'all' && l.status !== leadStatusFilter) return false;
      if (!q) return true;
      return (
        l.name?.toLowerCase().includes(q) ||
        l.phone?.toLowerCase().includes(q) ||
        l.email?.toLowerCase().includes(q) ||
        l.course?.toLowerCase().includes(q)
      );
    });
  }, [leads, leadStatusFilter, leadSearch]);

  const filteredResources = useMemo(() => {
    const q = resourceSearch.trim().toLowerCase();
    return resources.filter((r) => {
      if (resourceTypeFilter !== 'all' && r.resourceType !== resourceTypeFilter) return false;
      if (resourceStatusFilter !== 'all' && r.status !== resourceStatusFilter) return false;
      if (!q) return true;
      return (
        r.title?.toLowerCase().includes(q) ||
        r.category?.toLowerCase().includes(q) ||
        r.description?.toLowerCase().includes(q)
      );
    });
  }, [resources, resourceTypeFilter, resourceStatusFilter, resourceSearch]);

  if (checkingAuth) {
    return (
      <section className="min-h-[65vh] flex items-center justify-center bg-[#F5F7FA] dark:bg-[#0B1221]">
        <div className="flex items-center gap-3 text-sm font-semibold text-slate-500 dark:text-slate-300">
          <Loader2 className="w-5 h-5 animate-spin text-[#14B8A6]" />
          <span>Checking admin session...</span>
        </div>
      </section>
    );
  }

  // ── Unauthenticated Login View ──
  if (!adminUser) {
    return (
      <section className="relative overflow-hidden min-h-[75vh] flex items-center justify-center bg-gradient-to-br from-[#EEFDFB] via-[#F8FAFC] to-[#FFF4E8] dark:from-[#070D1A] dark:via-[#0B1221] dark:to-[#131C2E] px-4 py-12 transition-colors duration-300">
        <div className="w-full max-w-md rounded-3xl bg-white dark:bg-[#151F32] border border-slate-200/90 dark:border-slate-700/80 shadow-[0_24px_60px_-15px_rgba(16,24,39,0.2)] dark:shadow-[0_24px_60px_-15px_rgba(0,0,0,0.65)] p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2.5">
            <img
              src="/tso-icon.jpg"
              alt="TSO Orbit"
              className="w-14 h-14 rounded-2xl object-cover mx-auto shadow-md border border-slate-200/80 dark:border-white/15"
            />
            <h1 className="text-2xl font-black tracking-tight text-[#101827] dark:text-white">
              TSO Admin Login
            </h1>
            <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
              Sign in to review student enquiries, demo bookings, and Knowledge Hub content.
            </p>
          </div>

          <form onSubmit={handleLoginSubmit} className="space-y-4" noValidate>
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
              >
                Admin Email
              </label>
              <div className="relative flex items-center">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  id="admin-email"
                  type="email"
                  required
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                  placeholder="tsogreaternoida@gmail.com"
                  className={`${inputClass} pl-10 pr-3.5 py-3`}
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-300 mb-1.5"
              >
                Password
              </label>
              <div className="relative flex items-center">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 pointer-events-none" />
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Enter admin password"
                  className={`${inputClass} pl-10 pr-10 py-3`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute right-3 text-slate-400 hover:text-[#101827] dark:hover:text-white cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {loginError && (
              <div
                role="alert"
                className="px-3.5 py-2.5 rounded-xl bg-rose-50 dark:bg-rose-500/10 border border-rose-200 dark:border-rose-500/30 text-xs font-semibold text-rose-600 dark:text-rose-400"
              >
                {loginError}
              </div>
            )}

            <button
              type="submit"
              disabled={loggingIn}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#009EE3] hover:bg-[#0284C7] disabled:opacity-60 text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
            >
              {loggingIn ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
              <span>{loggingIn ? 'Signing in...' : 'Sign In to Admin Panel'}</span>
            </button>
          </form>

          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-center">
            <a
              href="/"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 dark:text-slate-400 hover:text-[#14B8A6] transition-colors"
            >
              <span>Return to Website</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>
    );
  }

  // ── Authenticated Admin Console ──
  return (
    <div className="relative bg-[#F5F7FA] dark:bg-[#0B1221] min-h-screen py-6 sm:py-8 lg:py-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Top Admin Header */}
        <div className="relative overflow-hidden rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/90 dark:border-white/10 shadow-[0_14px_40px_-14px_rgba(16,24,39,0.12)] dark:shadow-[0_18px_45px_-14px_rgba(0,0,0,0.55)]">
          <div
            className="h-1 w-full bg-gradient-to-r from-[#F97316] via-[#14B8A6] to-[#009EE3]"
            aria-hidden="true"
          />
          <div className="relative bg-gradient-to-r from-[#14B8A6]/[0.05] via-transparent to-[#F97316]/[0.05] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <img
                src="/tso-icon.jpg"
                alt="TSO Orbit"
                className="w-12 h-12 rounded-2xl object-cover flex-shrink-0 shadow-md ring-2 ring-[#14B8A6]/35"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <h1 className="text-xl sm:text-2xl font-black tracking-tight text-[#101827] dark:text-white">
                    TSO Admin Panel
                  </h1>
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/12 border border-emerald-500/25 text-[10px] font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    Live
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-300">
                  Signed in as <span className="font-semibold text-[#14B8A6]">{adminUser.email}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={loadDashboard}
                disabled={loadingData}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-50 dark:bg-white/[0.06] border border-slate-200 dark:border-white/15 text-xs font-bold text-[#101827] dark:text-slate-200 hover:border-[#14B8A6] hover:text-[#14B8A6] transition-all cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingData ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#101827] dark:bg-rose-500/15 border border-transparent dark:border-rose-500/30 text-xs font-bold text-white dark:text-rose-400 hover:bg-rose-600 hover:text-white dark:hover:bg-rose-500/25 transition-all cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>

        {/* Summary Stat Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: 'Total Enquiries',
              sub: 'All student leads',
              value: overview?.totalLeads ?? 0,
              icon: Users,
              accent: 'text-[#14B8A6]',
              iconBg: 'bg-[#14B8A6]/12 border-[#14B8A6]/25',
              glow: 'from-[#14B8A6]/10 via-transparent to-transparent',
              topBar: 'border-t-2 border-t-[#14B8A6]',
            },
            {
              label: 'New Pending',
              sub: 'Awaiting first call',
              value: overview?.newLeads ?? 0,
              icon: Sparkles,
              accent: 'text-[#F97316]',
              iconBg: 'bg-[#F97316]/12 border-[#F97316]/25',
              glow: 'from-[#F97316]/10 via-transparent to-transparent',
              topBar: 'border-t-2 border-t-[#F97316]',
            },
            {
              label: 'Demo Scheduled',
              sub: 'Upcoming free demos',
              value: overview?.demoLeads ?? 0,
              icon: CheckCircle2,
              accent: 'text-[#009EE3]',
              iconBg: 'bg-[#009EE3]/12 border-[#009EE3]/25',
              glow: 'from-[#009EE3]/10 via-transparent to-transparent',
              topBar: 'border-t-2 border-t-[#009EE3]',
            },
            {
              label: 'Published Resources',
              sub: 'Live on website',
              value: overview?.publishedResources ?? 0,
              icon: BookOpen,
              accent: 'text-emerald-400',
              iconBg: 'bg-emerald-500/12 border-emerald-500/25',
              glow: 'from-emerald-500/10 via-transparent to-transparent',
              topBar: 'border-t-2 border-t-emerald-400',
            },
          ].map((stat) => {
            const StatIcon = stat.icon;
            return (
              <div
                key={stat.label}
                className={`relative overflow-hidden rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-white/10 ${stat.topBar} p-4 sm:p-5 flex items-center justify-between gap-3 shadow-xs hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200`}
              >
                <div className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${stat.glow}`} aria-hidden="true" />
                <div className="relative">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </p>
                  <p className="mt-1 text-2xl sm:text-3xl font-black tracking-tight text-[#101827] dark:text-white">
                    {stat.value}
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400 dark:text-slate-400 hidden sm:block">
                    {stat.sub}
                  </p>
                </div>
                <div className={`relative w-11 h-11 rounded-2xl border ${stat.iconBg} ${stat.accent} flex items-center justify-center flex-shrink-0`}>
                  <StatIcon className="w-5 h-5" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Tabs + Feedback */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-white/10 shadow-xs">
            <button
              type="button"
              onClick={() => setActiveTab('leads')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'leads'
                  ? 'bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white shadow-md shadow-teal-500/20'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#101827] dark:hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Leads &amp; Demo Requests ({leads.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('resources')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'resources'
                  ? 'bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white shadow-md shadow-teal-500/20'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#101827] dark:hover:text-white'
              }`}
            >
              <FolderKanban className="w-4 h-4" />
              <span>Resources Hub ({resources.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('courses')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                activeTab === 'courses'
                  ? 'bg-gradient-to-r from-[#14B8A6] to-[#0D9488] text-white shadow-md shadow-teal-500/20'
                  : 'text-slate-600 dark:text-slate-300 hover:text-[#101827] dark:hover:text-white'
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Courses ({courses.length})</span>
            </button>
          </div>

          {feedback && (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#14B8A6]/12 border border-[#14B8A6]/30 text-xs font-semibold text-[#14B8A6]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              {feedback}
            </span>
          )}
        </div>

        {/* ══ TAB 1: LEADS INBOX ══ */}
        {activeTab === 'leads' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1.5">
                {LEAD_STATUS_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => setLeadStatusFilter(opt.value)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                      leadStatusFilter === opt.value
                        ? 'bg-[#101827] dark:bg-[#14B8A6] text-white'
                        : 'bg-[#F5F7FA] dark:bg-[#0B1221] text-slate-600 dark:text-slate-400 hover:text-[#101827] dark:hover:text-white'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-72">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="search"
                  value={leadSearch}
                  onChange={(e) => setLeadSearch(e.target.value)}
                  placeholder="Search name, phone, course..."
                  className={`${inputClass} pl-10 pr-3.5 py-2`}
                />
              </div>
            </div>

            {filteredLeads.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-10 text-center space-y-2">
                <p className="text-base font-bold text-[#101827] dark:text-white">
                  No enquiries found
                </p>
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400">
                  Enquiries submitted from the homepage, Contact page, Course pages, or Career Guidance page appear here automatically.
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredLeads.map((lead) => (
                  <div
                    key={lead._id}
                    className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-5 space-y-4"
                  >
                    <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                      <div className="space-y-1.5">
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h2 className="text-base font-extrabold text-[#101827] dark:text-white">
                            {lead.name}
                          </h2>
                          <span
                            className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold border capitalize ${
                              STATUS_BADGE[lead.status] || STATUS_BADGE.new
                            }`}
                          >
                            {lead.status}
                          </span>
                          <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-[#0B1221] text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                            {lead.source}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-600 dark:text-slate-300">
                          <a
                            href={`tel:${lead.phone}`}
                            className="inline-flex items-center gap-1.5 font-semibold text-[#14B8A6] hover:underline"
                          >
                            <Phone className="w-3.5 h-3.5" />
                            {lead.phone}
                          </a>
                          {lead.email && (
                            <span className="inline-flex items-center gap-1.5">
                              <Mail className="w-3.5 h-3.5 text-slate-400" />
                              {lead.email}
                            </span>
                          )}
                          <span className="font-semibold text-[#F97316]">{lead.course}</span>
                          <span>Mode: {lead.mode}</span>
                          {lead.stage && <span>Stage: {lead.stage}</span>}
                          <span className="inline-flex items-center gap-1 text-slate-400">
                            <Clock className="w-3 h-3" />
                            {formatDate(lead.createdAt)}
                          </span>
                        </div>

                        {lead.message && (
                          <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                            Message: &ldquo;{lead.message}&rdquo;
                          </p>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                        <select
                          aria-label={`Status for ${lead.name}`}
                          value={lead.status}
                          onChange={(e) => handleUpdateLeadStatus(lead._id, e.target.value)}
                          className="px-3 py-2 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#101827] dark:text-white cursor-pointer"
                        >
                          {LEAD_STATUS_OPTIONS.filter((o) => o.value !== 'all').map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>

                        <button
                          type="button"
                          onClick={() => handleDeleteLead(lead._id)}
                          aria-label={`Delete enquiry from ${lead.name}`}
                          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-rose-500 hover:border-rose-500/40 transition-colors cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <input
                        type="text"
                        value={noteDrafts[lead._id] ?? ''}
                        onChange={(e) =>
                          setNoteDrafts((prev) => ({ ...prev, [lead._id]: e.target.value }))
                        }
                        placeholder="Add internal counsellor note (e.g., called back, demo scheduled Saturday)..."
                        className={`${inputClass} px-3.5 py-2 text-xs`}
                      />
                      <button
                        type="button"
                        onClick={() => handleSaveLeadNote(lead._id)}
                        className="px-4 py-2 rounded-xl bg-[#101827] dark:bg-[#14B8A6] text-white text-xs font-bold whitespace-nowrap cursor-pointer"
                      >
                        Save Note
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ══ TAB 2: RESOURCES HUB MANAGER ══ */}
        {activeTab === 'resources' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <select
                  aria-label="Filter by resource type"
                  value={resourceTypeFilter}
                  onChange={(e) => setResourceTypeFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#101827] dark:text-white"
                >
                  {RESOURCE_TYPE_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>

                <select
                  aria-label="Filter by status"
                  value={resourceStatusFilter}
                  onChange={(e) => setResourceStatusFilter(e.target.value)}
                  className="px-3 py-2 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#101827] dark:text-white"
                >
                  <option value="all">All Status</option>
                  <option value="published">Published</option>
                  <option value="draft">Draft</option>
                </select>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <div className="relative flex-1 sm:w-64">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="search"
                    value={resourceSearch}
                    onChange={(e) => setResourceSearch(e.target.value)}
                    placeholder="Search resources..."
                    className={`${inputClass} pl-10 pr-3.5 py-2`}
                  />
                </div>

                <button
                  type="button"
                  onClick={() => {
                    if (showCreateResource) {
                      setShowCreateResource(false);
                      setEditingResourceId(null);
                    } else {
                      setEditingResourceId(null);
                      setNewResource({
                        title: '',
                        resourceType: 'article',
                        category: 'Artificial Intelligence',
                        description: '',
                        content: '',
                        externalUrl: '',
                        featuredImage: '',
                        readingTime: '4 min read',
                        status: 'published',
                        isFeatured: false,
                      });
                      setShowCreateResource(true);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  <FilePlus2 className="w-4 h-4" />
                  <span>{showCreateResource ? 'Close Form' : 'New Resource'}</span>
                </button>
              </div>
            </div>

            {showCreateResource && (
              <form
                onSubmit={handleCreateResource}
                className="rounded-2xl bg-white dark:bg-[#151F32] border border-[#14B8A6]/40 p-5 sm:p-6 space-y-4"
              >
                <h2 className="text-base font-extrabold text-[#101827] dark:text-white">
                  {editingResourceId ? 'Edit Resource' : 'Create Knowledge Hub Resource'}
                </h2>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={newResource.title}
                    onChange={(e) => setNewResource((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Title *"
                    className={`${inputClass} px-3.5 py-2.5`}
                  />
                  <select
                    value={newResource.resourceType}
                    onChange={(e) =>
                      setNewResource((p) => ({ ...p, resourceType: e.target.value }))
                    }
                    className={`${inputClass} px-3.5 py-2.5 font-medium`}
                  >
                    {RESOURCE_TYPE_OPTIONS.filter((o) => o.value !== 'all').map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  <input
                    type="text"
                    required
                    value={newResource.category}
                    onChange={(e) => setNewResource((p) => ({ ...p, category: e.target.value }))}
                    placeholder="Category *"
                    className={`${inputClass} px-3.5 py-2.5`}
                  />
                </div>

                <input
                  type="text"
                  required
                  value={newResource.description}
                  onChange={(e) => setNewResource((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Short description / summary *"
                  className={`${inputClass} px-3.5 py-2.5`}
                />

                {/* Photo Upload or Image URL */}
                <div className="space-y-2">
                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#14B8A6]/12 border border-[#14B8A6]/35 text-xs font-bold text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#14B8A6]/20 transition-colors cursor-pointer whitespace-nowrap">
                      <ImagePlus className="w-4 h-4" />
                      <span>Upload Photo</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handlePhotoFileChange}
                        className="sr-only"
                      />
                    </label>
                    <input
                      type="text"
                      value={newResource.featuredImage}
                      onChange={(e) =>
                        setNewResource((p) => ({
                          ...p,
                          featuredImage: e.target.value,
                          thumbnail: e.target.value,
                        }))
                      }
                      placeholder="Or paste photo URL (https://...) — optional"
                      className={`${inputClass} px-3.5 py-2.5`}
                    />
                  </div>
                  {newResource.featuredImage && (
                    <div className="relative inline-flex items-center gap-3 p-2 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700">
                      <img
                        src={newResource.featuredImage}
                        alt="Selected preview"
                        className="w-16 h-12 rounded-lg object-cover"
                      />
                      <span className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                        Photo ready
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setNewResource((p) => ({ ...p, featuredImage: '', thumbnail: '' }))
                        }
                        aria-label="Remove photo"
                        className="p-1 rounded-lg text-slate-400 hover:text-rose-500 cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}
                </div>

                {newResource.resourceType === 'ai-tool' ? (
                  <input
                    type="url"
                    required
                    value={newResource.externalUrl}
                    onChange={(e) =>
                      setNewResource((p) => ({ ...p, externalUrl: e.target.value }))
                    }
                    placeholder="Official URL (https://...) *"
                    className={`${inputClass} px-3.5 py-2.5`}
                  />
                ) : (
                  <textarea
                    rows={4}
                    value={newResource.content}
                    onChange={(e) => setNewResource((p) => ({ ...p, content: e.target.value }))}
                    placeholder="Markdown body content (required for Articles, Updates & Tutorials)..."
                    className={`${inputClass} px-3.5 py-2.5`}
                  />
                )}

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-4 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    <select
                      value={newResource.status}
                      onChange={(e) => setNewResource((p) => ({ ...p, status: e.target.value }))}
                      className="px-3 py-2 rounded-xl bg-[#F5F7FA] dark:bg-[#0B1221] border border-slate-200 dark:border-slate-700 text-xs font-bold"
                    >
                      <option value="published">Publish Now</option>
                      <option value="draft">Save as Draft</option>
                    </select>

                    <label className="inline-flex items-center gap-2 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={newResource.isFeatured}
                        onChange={(e) =>
                          setNewResource((p) => ({ ...p, isFeatured: e.target.checked }))
                        }
                        className="accent-[#14B8A6]"
                      />
                      <span>Mark as Featured</span>
                    </label>
                  </div>

                  <button
                    type="submit"
                    disabled={creatingResource}
                    className="px-5 py-2.5 rounded-xl bg-[#101827] dark:bg-[#14B8A6] text-white text-xs font-bold cursor-pointer"
                  >
                    {creatingResource ? 'Saving...' : editingResourceId ? 'Save Changes' : 'Create Resource'}
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {filteredResources.map((item) => {
                const hubSlug = TYPE_TO_HUB_SLUG[item.resourceType] || 'knowledge-hub';
                const itemPhoto = item.featuredImage || item.thumbnail || item.logoUrl;
                return (
                  <div
                    key={item._id}
                    className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      {itemPhoto && (
                        <img
                          src={itemPhoto}
                          alt={item.title}
                          className="w-12 h-12 rounded-xl object-cover flex-shrink-0 border border-slate-200 dark:border-slate-700"
                        />
                      )}
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-[#14B8A6]/12 text-[#14B8A6] text-[10px] font-bold uppercase tracking-wider">
                            {item.resourceType}
                          </span>
                          <span className="text-xs font-semibold text-slate-400">
                            {item.category}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              item.status === 'published'
                                ? 'bg-emerald-500/15 text-emerald-500'
                                : 'bg-amber-500/15 text-amber-500'
                            }`}
                          >
                            {item.status}
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base font-extrabold text-[#101827] dark:text-white truncate">
                          {item.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                          {item.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#14B8A6]/12 border border-[#14B8A6]/30 text-xs font-bold text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#14B8A6]/20 transition-colors cursor-pointer">
                        <ImagePlus className="w-3.5 h-3.5" />
                        <span>{itemPhoto ? 'Change Photo' : 'Add Photo'}</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleUploadExistingResourcePhoto(item, e)}
                          className="sr-only"
                        />
                      </label>
                      <button
                        type="button"
                        onClick={() => handleEditResource(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#101827] dark:text-slate-200 hover:border-[#14B8A6] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleFeatured(item)}
                        aria-label={`Toggle featured for ${item.title}`}
                        className={`p-2 rounded-xl border text-xs font-bold cursor-pointer transition-colors ${
                          item.isFeatured
                            ? 'bg-amber-500/15 border-amber-500/30 text-amber-400'
                            : 'border-slate-200 dark:border-slate-700 text-slate-400 hover:text-amber-400'
                        }`}
                      >
                        <Star className="w-4 h-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleResourceStatus(item)}
                        className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#101827] dark:text-slate-200 hover:border-[#14B8A6] cursor-pointer"
                      >
                        {item.status === 'published' ? 'Move to Draft' : 'Publish'}
                      </button>

                      {item.status === 'published' && (
                        <a
                          href={`/resources/${hubSlug}/${item.slug}`}
                          className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-[#14B8A6]"
                          aria-label={`View ${item.title}`}
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                      )}

                      <button
                        type="button"
                        onClick={() => handleDeleteResource(item._id)}
                        aria-label={`Delete ${item.title}`}
                        className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-rose-500 hover:border-rose-500/40 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ══ TAB 3: COURSES MANAGER ══ */}
        {activeTab === 'courses' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm sm:text-base font-extrabold text-[#101827] dark:text-white">
                  Website Courses Catalog
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Changes here update the Courses menu, homepage cards, and course pages automatically.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  if (showCourseForm) {
                    setShowCourseForm(false);
                    setEditingCourseId(null);
                    setCourseForm(emptyCourseForm);
                  } else {
                    setEditingCourseId(null);
                    setCourseForm(emptyCourseForm);
                    setShowCourseForm(true);
                  }
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#14B8A6] hover:bg-[#0D9488] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <FilePlus2 className="w-4 h-4" />
                <span>{showCourseForm ? 'Close Form' : 'New Course'}</span>
              </button>
            </div>

            {showCourseForm && (
              <form
                onSubmit={handleSaveCourse}
                className="rounded-2xl bg-white dark:bg-[#151F32] border border-[#14B8A6]/40 p-5 sm:p-6 space-y-4"
              >
                <h3 className="text-base font-extrabold text-[#101827] dark:text-white">
                  {editingCourseId ? 'Edit Course' : 'Add New Course'}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    value={courseForm.title}
                    onChange={(e) => setCourseForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="Course Title *"
                    className={`${inputClass} px-3.5 py-2.5`}
                  />
                  <select
                    value={courseForm.menuGroup}
                    onChange={(e) => {
                      const menuGroup = e.target.value;
                      const categoryId =
                        menuGroup === 'Languages'
                          ? 'language'
                          : menuGroup === 'Digital & Creative Skills'
                          ? 'creative'
                          : 'tech';
                      setCourseForm((p) => ({ ...p, menuGroup, categoryId }));
                    }}
                    className={`${inputClass} px-3.5 py-2.5 font-medium dark:[color-scheme:dark]`}
                  >
                    <option value="Technology & Computing" className="bg-white text-[#101827] dark:bg-[#151F32] dark:text-white">
                      Technology &amp; Computing
                    </option>
                    <option value="Digital & Creative Skills" className="bg-white text-[#101827] dark:bg-[#151F32] dark:text-white">
                      Digital &amp; Creative Skills
                    </option>
                    <option value="Languages" className="bg-white text-[#101827] dark:bg-[#151F32] dark:text-white">
                      Languages
                    </option>
                  </select>
                  <input
                    type="text"
                    value={courseForm.category}
                    onChange={(e) => setCourseForm((p) => ({ ...p, category: e.target.value }))}
                    placeholder="Category label (e.g. Technology & AI)"
                    className={`${inputClass} px-3.5 py-2.5`}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    value={courseForm.duration}
                    onChange={(e) => setCourseForm((p) => ({ ...p, duration: e.target.value }))}
                    placeholder="Duration (e.g. 12 Weeks)"
                    className={`${inputClass} px-3.5 py-2.5`}
                  />
                  <input
                    type="text"
                    value={courseForm.level}
                    onChange={(e) => setCourseForm((p) => ({ ...p, level: e.target.value }))}
                    placeholder="Level (e.g. Beginner to Pro)"
                    className={`${inputClass} px-3.5 py-2.5`}
                  />
                  <input
                    type="text"
                    value={courseForm.tag}
                    onChange={(e) => setCourseForm((p) => ({ ...p, tag: e.target.value }))}
                    placeholder="Badge Tag (e.g. Trending)"
                    className={`${inputClass} px-3.5 py-2.5`}
                  />
                </div>

                <input
                  type="text"
                  value={courseForm.tagline}
                  onChange={(e) => setCourseForm((p) => ({ ...p, tagline: e.target.value }))}
                  placeholder="Short tagline (shown in mega-menu & hero)"
                  className={`${inputClass} px-3.5 py-2.5`}
                />

                <textarea
                  rows={3}
                  value={courseForm.description}
                  onChange={(e) => setCourseForm((p) => ({ ...p, description: e.target.value }))}
                  placeholder="Course description..."
                  className={`${inputClass} px-3.5 py-2.5`}
                />

                <div className="flex flex-col sm:flex-row gap-2.5">
                  <label className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#14B8A6]/12 border border-[#14B8A6]/35 text-xs font-bold text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#14B8A6]/20 transition-colors cursor-pointer whitespace-nowrap">
                    <ImagePlus className="w-4 h-4" />
                    <span>Upload Course Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleCourseFormPhotoChange}
                      className="sr-only"
                    />
                  </label>
                  <input
                    type="text"
                    value={courseForm.imageUrl}
                    onChange={(e) => setCourseForm((p) => ({ ...p, imageUrl: e.target.value }))}
                    placeholder="Or paste course image URL (https://...) — optional"
                    className={`${inputClass} px-3.5 py-2.5`}
                  />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <label className="inline-flex items-center gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={courseForm.isActive}
                      onChange={(e) => setCourseForm((p) => ({ ...p, isActive: e.target.checked }))}
                      className="accent-[#14B8A6]"
                    />
                    <span>Visible on Website</span>
                  </label>

                  <button
                    type="submit"
                    disabled={savingCourse}
                    className="px-5 py-2.5 rounded-xl bg-[#101827] dark:bg-[#14B8A6] text-white text-xs font-bold cursor-pointer"
                  >
                    {savingCourse ? 'Saving...' : editingCourseId ? 'Save Changes' : 'Create Course'}
                  </button>
                </div>
              </form>
            )}

            <div className="space-y-3">
              {courses.map((course) => {
                const thumb = course.imageUrl || getCourseImage(course.slug);
                return (
                  <div
                    key={course._id}
                    className="rounded-2xl bg-white dark:bg-[#151F32] border border-slate-200/85 dark:border-slate-800 p-4 sm:p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <img
                        src={thumb}
                        alt={course.title}
                        className="w-14 h-12 rounded-xl object-cover flex-shrink-0 border border-slate-200 dark:border-slate-700"
                      />
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="px-2 py-0.5 rounded-md bg-[#14B8A6]/12 text-[#14B8A6] text-[10px] font-bold uppercase tracking-wider">
                            {course.menuGroup}
                          </span>
                          {course.duration && (
                            <span className="text-xs font-semibold text-slate-400">
                              {course.duration}
                            </span>
                          )}
                          <span
                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                              course.isActive
                                ? 'bg-emerald-500/15 text-emerald-500'
                                : 'bg-amber-500/15 text-amber-500'
                            }`}
                          >
                            {course.isActive ? 'Visible' : 'Hidden'}
                          </span>
                        </div>
                        <h3 className="text-sm sm:text-base font-extrabold text-[#101827] dark:text-white truncate">
                          {course.title}
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-1">
                          {course.tagline || course.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 flex-shrink-0">
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#14B8A6]/12 border border-[#14B8A6]/30 text-xs font-bold text-[#0D9488] dark:text-[#14B8A6] hover:bg-[#14B8A6]/20 transition-colors cursor-pointer">
                        <ImagePlus className="w-3.5 h-3.5" />
                        <span>Photo</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={(e) => handleUploadCoursePhoto(course, e)}
                          className="sr-only"
                        />
                      </label>

                      <button
                        type="button"
                        onClick={() => handleEditCourse(course)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#101827] dark:text-slate-200 hover:border-[#14B8A6] cursor-pointer"
                      >
                        <Pencil className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleToggleCourseActive(course)}
                        className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-[#101827] dark:text-slate-200 hover:border-[#14B8A6] cursor-pointer"
                      >
                        {course.isActive ? 'Hide' : 'Show'}
                      </button>

                      <a
                        href={`/courses/${course.slug}`}
                        className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-[#14B8A6]"
                        aria-label={`View ${course.title}`}
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>

                      <button
                        type="button"
                        onClick={() => handleDeleteCourse(course._id)}
                        aria-label={`Delete ${course.title}`}
                        className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-rose-500 hover:border-rose-500/40 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

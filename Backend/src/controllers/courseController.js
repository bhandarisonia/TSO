import Course from '../models/Course.js';

function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

export async function getPublicCourses(req, res, next) {
  try {
    const courses = await Course.find({ isActive: true })
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();
    return res.json({ success: true, items: courses });
  } catch (err) {
    return next(err);
  }
}

export async function getPublicCourseBySlug(req, res, next) {
  try {
    const course = await Course.findOne({
      slug: String(req.params.slug || '').toLowerCase(),
      isActive: true,
    }).lean();

    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }
    return res.json({ success: true, course });
  } catch (err) {
    return next(err);
  }
}

export async function listAdminCourses(req, res, next) {
  try {
    const courses = await Course.find({})
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();
    return res.json({ success: true, items: courses });
  } catch (err) {
    return next(err);
  }
}

export async function createAdminCourse(req, res, next) {
  try {
    const body = req.body || {};
    const title = String(body.title || '').trim();
    if (!title) {
      return res.status(400).json({ success: false, message: 'Course title is required.' });
    }

    const baseSlug = slugify(body.slug || title);
    const slug = baseSlug || `tso-course-${Date.now()}`;

    const course = await Course.create({
      slug,
      title,
      category: String(body.category || 'Technology & AI').trim(),
      categoryId: ['tech', 'creative', 'language'].includes(body.categoryId)
        ? body.categoryId
        : 'tech',
      menuGroup: [
        'Technology & Computing',
        'Digital & Creative Skills',
        'Languages',
      ].includes(body.menuGroup)
        ? body.menuGroup
        : 'Technology & Computing',
      tag: String(body.tag || '').trim(),
      theme: ['teal', 'navy', 'orange'].includes(body.theme) ? body.theme : 'teal',
      icon: String(body.icon || 'Bot').trim(),
      tagline: String(body.tagline || '').trim(),
      description: String(body.description || '').trim(),
      overview: String(body.overview || '').trim(),
      duration: String(body.duration || '').trim(),
      level: String(body.level || '').trim(),
      mode: String(body.mode || 'Live Online & Classroom').trim(),
      certification: String(body.certification || 'TSO Industry Certificate').trim(),
      batchType: String(body.batchType || 'Weekday & Weekend Batches').trim(),
      imageUrl: String(body.imageUrl || '').trim(),
      highlights: Array.isArray(body.highlights) ? body.highlights : [],
      tools: Array.isArray(body.tools) ? body.tools : [],
      curriculum: Array.isArray(body.curriculum) ? body.curriculum : [],
      careerOutcomes: Array.isArray(body.careerOutcomes) ? body.careerOutcomes : [],
      isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
      displayOrder: Number(body.displayOrder) || 0,
    });

    return res.status(201).json({ success: true, course });
  } catch (err) {
    return next(err);
  }
}

export async function updateAdminCourse(req, res, next) {
  try {
    const course = await Course.findById(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }

    const body = req.body || {};
    const stringFields = [
      'title',
      'category',
      'tag',
      'icon',
      'tagline',
      'description',
      'overview',
      'duration',
      'level',
      'mode',
      'certification',
      'batchType',
      'imageUrl',
    ];
    stringFields.forEach((field) => {
      if (body[field] !== undefined) {
        course[field] = String(body[field]).trim();
      }
    });

    if (body.categoryId && ['tech', 'creative', 'language'].includes(body.categoryId)) {
      course.categoryId = body.categoryId;
    }
    if (
      body.menuGroup &&
      ['Technology & Computing', 'Digital & Creative Skills', 'Languages'].includes(body.menuGroup)
    ) {
      course.menuGroup = body.menuGroup;
    }
    if (body.theme && ['teal', 'navy', 'orange'].includes(body.theme)) {
      course.theme = body.theme;
    }
    if (body.isActive !== undefined) {
      course.isActive = Boolean(body.isActive);
    }
    if (body.displayOrder !== undefined) {
      course.displayOrder = Number(body.displayOrder) || 0;
    }
    if (Array.isArray(body.highlights)) course.highlights = body.highlights;
    if (Array.isArray(body.tools)) course.tools = body.tools;
    if (Array.isArray(body.curriculum)) course.curriculum = body.curriculum;
    if (Array.isArray(body.careerOutcomes)) course.careerOutcomes = body.careerOutcomes;

    await course.save();
    return res.json({ success: true, course });
  } catch (err) {
    return next(err);
  }
}

export async function deleteAdminCourse(req, res, next) {
  try {
    const course = await Course.findByIdAndDelete(req.params.id);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found.' });
    }
    return res.json({ success: true, message: 'Course deleted.' });
  } catch (err) {
    return next(err);
  }
}

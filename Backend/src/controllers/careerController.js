import CareerRole from '../models/CareerRole.js';
import CareerApplication, { APPLICATION_STATUSES } from '../models/CareerApplication.js';

function slugify(value = '') {
  return String(value)
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseSkills(skillsInput) {
  if (Array.isArray(skillsInput)) {
    return skillsInput.map((s) => String(s).trim()).filter(Boolean);
  }
  if (typeof skillsInput === 'string') {
    return skillsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  }
  return [];
}

// ── Public Endpoints ──

export async function getPublicCareerRoles(req, res, next) {
  try {
    const items = await CareerRole.find({ isActive: true })
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();
    return res.json({ success: true, items });
  } catch (err) {
    return next(err);
  }
}

export async function submitCareerApplication(req, res, next) {
  try {
    const {
      name,
      phone,
      email,
      roleId,
      roleTitle,
      workMode,
      qualification,
      experience,
      portfolioUrl,
      message,
    } = req.body || {};

    const cleanName = String(name || '').trim();
    const cleanPhone = String(phone || '').trim();
    const cleanRoleTitle = String(roleTitle || '').trim();

    if (!cleanName) {
      return res.status(400).json({ success: false, message: 'Full name is required.' });
    }
    if (!cleanPhone || cleanPhone.replace(/\D/g, '').length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit phone or WhatsApp number.',
      });
    }
    if (!cleanRoleTitle) {
      return res.status(400).json({ success: false, message: 'Please select a role to apply for.' });
    }

    const application = await CareerApplication.create({
      name: cleanName,
      phone: cleanPhone,
      email: String(email || '').trim(),
      roleId: roleId || null,
      roleTitle: cleanRoleTitle,
      workMode: String(workMode || 'Flexible (Online + Classroom)').trim(),
      qualification: String(qualification || '').trim(),
      experience: String(experience || '').trim(),
      portfolioUrl: String(portfolioUrl || '').trim(),
      message: String(message || '').trim(),
    });

    return res.status(201).json({
      success: true,
      message: 'Career application submitted successfully.',
      application: {
        id: application._id,
        name: application.name,
        roleTitle: application.roleTitle,
        status: application.status,
      },
    });
  } catch (err) {
    return next(err);
  }
}

// ── Admin Role Management ──

export async function listAdminCareerRoles(req, res, next) {
  try {
    const items = await CareerRole.find({})
      .sort({ displayOrder: 1, createdAt: 1 })
      .lean();
    return res.json({ success: true, items });
  } catch (err) {
    return next(err);
  }
}

export async function createAdminCareerRole(req, res, next) {
  try {
    const body = req.body || {};
    const title = String(body.title || '').trim();
    if (!title) {
      return res.status(400).json({ success: false, message: 'Role title is required.' });
    }

    const baseSlug = slugify(body.slug || title);
    const existing = baseSlug ? await CareerRole.findOne({ slug: baseSlug }).lean() : null;
    const slug = existing ? `${baseSlug}-${Date.now().toString().slice(-4)}` : baseSlug || `tso-role-${Date.now()}`;

    const role = await CareerRole.create({
      slug,
      title,
      dept: ['tech', 'creative', 'lang-ops'].includes(body.dept) ? body.dept : 'tech',
      icon: String(body.icon || 'Briefcase').trim(),
      type: String(body.type || 'Full-Time / Part-Time').trim(),
      location: String(body.location || 'Online & Tech Zone 4, Greater Noida').trim(),
      experience: String(body.experience || '1+ Year Experience').trim(),
      skills: parseSkills(body.skills),
      summary: String(body.summary || '').trim(),
      isActive: body.isActive !== undefined ? Boolean(body.isActive) : true,
      displayOrder: Number(body.displayOrder) || 0,
    });

    return res.status(201).json({ success: true, role });
  } catch (err) {
    return next(err);
  }
}

export async function updateAdminCareerRole(req, res, next) {
  try {
    const role = await CareerRole.findById(req.params.id);
    if (!role) {
      return res.status(404).json({ success: false, message: 'Career role not found.' });
    }

    const body = req.body || {};
    const stringFields = ['title', 'icon', 'type', 'location', 'experience', 'summary'];
    stringFields.forEach((field) => {
      if (body[field] !== undefined) {
        role[field] = String(body[field]).trim();
      }
    });

    if (body.dept && ['tech', 'creative', 'lang-ops'].includes(body.dept)) {
      role.dept = body.dept;
    }
    if (body.skills !== undefined) {
      role.skills = parseSkills(body.skills);
    }
    if (body.isActive !== undefined) {
      role.isActive = Boolean(body.isActive);
    }
    if (body.displayOrder !== undefined) {
      role.displayOrder = Number(body.displayOrder) || 0;
    }

    await role.save();
    return res.json({ success: true, role });
  } catch (err) {
    return next(err);
  }
}

export async function deleteAdminCareerRole(req, res, next) {
  try {
    const deleted = await CareerRole.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Career role not found.' });
    }
    return res.json({ success: true, message: 'Role deleted.' });
  } catch (err) {
    return next(err);
  }
}

// ── Admin Application Management ──

export async function listAdminCareerApplications(req, res, next) {
  try {
    const { status, q } = req.query;
    const query = {};
    if (status && status !== 'all' && APPLICATION_STATUSES.includes(status)) {
      query.status = status;
    }
    if (q && String(q).trim()) {
      const regex = new RegExp(escapeRegex(String(q).trim()), 'i');
      query.$or = [
        { name: regex },
        { phone: regex },
        { email: regex },
        { roleTitle: regex },
        { qualification: regex },
        { message: regex },
      ];
    }

    const items = await CareerApplication.find(query).sort({ createdAt: -1 }).limit(200).lean();
    return res.json({ success: true, items, total: items.length });
  } catch (err) {
    return next(err);
  }
}

export async function updateAdminCareerApplication(req, res, next) {
  try {
    const { status, adminNote } = req.body || {};
    const update = {};
    if (status && APPLICATION_STATUSES.includes(status)) {
      update.status = status;
    }
    if (adminNote !== undefined) {
      update.adminNote = String(adminNote).trim();
    }

    const application = await CareerApplication.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    }).lean();

    if (!application) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }

    return res.json({ success: true, application });
  } catch (err) {
    return next(err);
  }
}

export async function deleteAdminCareerApplication(req, res, next) {
  try {
    const deleted = await CareerApplication.findByIdAndDelete(req.params.id).lean();
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Application not found.' });
    }
    return res.json({ success: true, message: 'Application deleted.' });
  } catch (err) {
    return next(err);
  }
}

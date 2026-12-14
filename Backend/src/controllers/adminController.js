import Lead, { LEAD_STATUSES } from '../models/Lead.js';
import Resource, { RESOURCE_TYPES, slugify } from '../models/Resource.js';
import CareerRole from '../models/CareerRole.js';
import CareerApplication from '../models/CareerApplication.js';
import { createAdminToken, verifyAdminCredentials } from '../utils/adminAuth.js';

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function normalizeTagsInput(rawTags) {
  if (Array.isArray(rawTags)) {
    return rawTags.map((t) => String(t || '').trim()).filter(Boolean);
  }
  if (typeof rawTags === 'string') {
    return rawTags
      .split(',')
      .map((t) => t.trim())
      .filter(Boolean);
  }
  return [];
}

export async function adminLogin(req, res, next) {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Email and password are required.',
      });
    }

    const isValid = verifyAdminCredentials(email, password);
    if (!isValid) {
      return res.status(401).json({
        success: false,
        message: 'Invalid admin email or password.',
      });
    }

    const normalizedEmail = String(email).trim().toLowerCase();
    const token = createAdminToken(normalizedEmail);
    return res.json({
      success: true,
      token,
      admin: {
        email: normalizedEmail,
        role: 'admin',
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function getAdminSession(req, res) {
  return res.json({
    success: true,
    admin: {
      email: req.admin.email,
      role: req.admin.role,
    },
  });
}

export async function getAdminOverview(req, res, next) {
  try {
    const [
      totalLeads,
      newLeads,
      demoLeads,
      enrolledLeads,
      totalResources,
      publishedResources,
      draftResources,
      activeCareerRoles,
      totalCareerApplications,
      newCareerApplications,
      recentLeads,
    ] = await Promise.all([
      Lead.countDocuments(),
      Lead.countDocuments({ status: 'new' }),
      Lead.countDocuments({ status: 'demo-scheduled' }),
      Lead.countDocuments({ status: 'enrolled' }),
      Resource.countDocuments(),
      Resource.countDocuments({ status: 'published' }),
      Resource.countDocuments({ status: 'draft' }),
      CareerRole.countDocuments({ isActive: true }),
      CareerApplication.countDocuments(),
      CareerApplication.countDocuments({ status: 'new' }),
      Lead.find().sort({ createdAt: -1 }).limit(5).lean(),
    ]);

    return res.json({
      success: true,
      stats: {
        totalLeads,
        newLeads,
        demoLeads,
        enrolledLeads,
        totalResources,
        publishedResources,
        draftResources,
        activeCareerRoles,
        totalCareerApplications,
        newCareerApplications,
      },
      recentLeads,
    });
  } catch (err) {
    return next(err);
  }
}

export async function listAdminLeads(req, res, next) {
  try {
    const { status, q } = req.query;
    const query = {};
    if (status && status !== 'all' && LEAD_STATUSES.includes(status)) {
      query.status = status;
    }
    if (q && String(q).trim()) {
      const regex = new RegExp(escapeRegex(String(q).trim()), 'i');
      query.$or = [
        { name: regex },
        { phone: regex },
        { email: regex },
        { course: regex },
        { message: regex },
      ];
    }

    const items = await Lead.find(query).sort({ createdAt: -1 }).limit(200).lean();
    return res.json({ success: true, items, total: items.length });
  } catch (err) {
    return next(err);
  }
}

export async function updateAdminLead(req, res, next) {
  try {
    const { id } = req.params;
    const { status, adminNote } = req.body || {};

    const updates = {};
    if (status !== undefined) {
      if (!LEAD_STATUSES.includes(status)) {
        return res.status(400).json({ success: false, message: 'Invalid lead status.' });
      }
      updates.status = status;
    }
    if (adminNote !== undefined) {
      updates.adminNote = String(adminNote).trim();
    }

    const updated = await Lead.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).lean();

    if (!updated) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }
    return res.json({ success: true, lead: updated });
  } catch (err) {
    return next(err);
  }
}

export async function deleteAdminLead(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await Lead.findByIdAndDelete(id).lean();
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Lead not found.' });
    }
    return res.json({ success: true, message: 'Lead deleted.' });
  } catch (err) {
    return next(err);
  }
}

export async function listAdminResources(req, res, next) {
  try {
    const { type, status, q } = req.query;
    const query = {};
    if (type && type !== 'all' && RESOURCE_TYPES.includes(type)) {
      query.resourceType = type;
    }
    if (status && status !== 'all' && ['published', 'draft'].includes(status)) {
      query.status = status;
    }
    if (q && String(q).trim()) {
      const regex = new RegExp(escapeRegex(String(q).trim()), 'i');
      query.$or = [
        { title: regex },
        { category: regex },
        { description: regex },
        { focusKeyword: regex },
        { tags: regex },
      ];
    }

    const rawItems = await Resource.find(query)
      .select('-steps -features -useCases')
      .sort({ createdAt: -1 })
      .limit(150)
      .lean();
    const items = rawItems.map((item) => {
      if (item.featuredImage && item.thumbnail === item.featuredImage) {
        item.thumbnail = '';
      }
      if (item.featuredImage && item.logoUrl === item.featuredImage && item.resourceType !== 'ai-tool') {
        item.logoUrl = '';
      }
      return item;
    });
    return res.json({ success: true, items, total: items.length });
  } catch (err) {
    return next(err);
  }
}

export async function createAdminResource(req, res, next) {
  try {
    const body = req.body || {};
    const title = String(body.title || '').trim();
    const baseSlug = slugify(body.slug || title);
    const uniqueSlug = baseSlug || `tso-resource-${Date.now()}`;

    const resource = await Resource.create({
      title,
      slug: uniqueSlug,
      description: String(body.description || '').trim(),
      content: String(body.content || '').trim(),
      resourceType: body.resourceType || 'article',
      category: String(body.category || 'Technology').trim(),
      author: String(body.author || 'TSO Editorial Team').trim(),
      tags: normalizeTagsInput(body.tags),
      focusKeyword: String(body.focusKeyword || '').trim(),
      secondaryKeyword: String(body.secondaryKeyword || '').trim(),
      seoTitle: String(body.seoTitle || '').trim(),
      seoDescription: String(body.seoDescription || '').trim(),
      readingTime: String(body.readingTime || '').trim(),
      duration: String(body.duration || '').trim(),
      difficulty: body.difficulty || '',
      externalUrl: String(body.externalUrl || '').trim(),
      fileUrl: String(body.fileUrl || '').trim(),
      featuredImage: String(body.featuredImage || '').trim(),
      thumbnail: String(body.thumbnail || body.featuredImage || '').trim(),
      logoUrl: String(body.logoUrl || body.featuredImage || '').trim(),
      pricingType: String(body.pricingType || '').trim(),
      isFeatured: Boolean(body.isFeatured),
      status: body.status === 'published' ? 'published' : 'draft',
    });

    return res.status(201).json({ success: true, resource });
  } catch (err) {
    return next(err);
  }
}

export async function updateAdminResource(req, res, next) {
  try {
    const { id } = req.params;
    const body = req.body || {};
    const resource = await Resource.findById(id);

    if (!resource) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }

    if (body.status && ['draft', 'published'].includes(body.status)) {
      resource.status = body.status;
      if (body.status === 'published' && !resource.publishedAt) {
        resource.publishedAt = new Date();
      }
    }
    if (body.isFeatured !== undefined) {
      resource.isFeatured = Boolean(body.isFeatured);
    }
    if (body.title !== undefined) {
      resource.title = String(body.title).trim();
    }
    if (body.description !== undefined) {
      resource.description = String(body.description).trim();
    }
    if (body.resourceType !== undefined) {
      resource.resourceType = body.resourceType;
    }
    if (body.category !== undefined) {
      resource.category = String(body.category).trim();
    }
    if (body.content !== undefined) {
      resource.content = String(body.content).trim();
    }
    if (body.tags !== undefined) {
      resource.tags = normalizeTagsInput(body.tags);
    }
    if (body.focusKeyword !== undefined) {
      resource.focusKeyword = String(body.focusKeyword).trim();
    }
    if (body.secondaryKeyword !== undefined) {
      resource.secondaryKeyword = String(body.secondaryKeyword).trim();
    }
    if (body.seoTitle !== undefined) {
      resource.seoTitle = String(body.seoTitle).trim();
    }
    if (body.seoDescription !== undefined) {
      resource.seoDescription = String(body.seoDescription).trim();
    }
    if (body.readingTime !== undefined) {
      resource.readingTime = String(body.readingTime).trim();
    }
    if (body.externalUrl !== undefined) {
      resource.externalUrl = String(body.externalUrl).trim();
    }
    if (body.featuredImage !== undefined) {
      resource.featuredImage = String(body.featuredImage).trim();
    }
    if (body.thumbnail !== undefined) {
      resource.thumbnail = String(body.thumbnail).trim();
    }
    if (body.logoUrl !== undefined) {
      resource.logoUrl = String(body.logoUrl).trim();
    }

    await resource.save();
    return res.json({ success: true, resource });
  } catch (err) {
    return next(err);
  }
}

export async function deleteAdminResource(req, res, next) {
  try {
    const { id } = req.params;
    const deleted = await Resource.findByIdAndDelete(id).lean();
    if (!deleted) {
      return res.status(404).json({ success: false, message: 'Resource not found.' });
    }
    return res.json({ success: true, message: 'Resource deleted.' });
  } catch (err) {
    return next(err);
  }
}

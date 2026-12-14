import Resource, {
  RESOURCE_TYPES,
  HUB_SLUG_TO_TYPE,
  TYPE_TO_HUB_SLUG,
} from '../models/Resource.js';

function escapeRegex(str) {
  return String(str).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function buildCategoryFilter(categoryParam) {
  const clean = decodeURIComponent(String(categoryParam || '')).trim();
  if (!clean || clean.toLowerCase() === 'all') return null;
  const tokens = clean.split('-').filter(Boolean).map(escapeRegex);
  if (clean.includes('-') && tokens.length > 1) {
    const pattern = tokens.join('[\\s&/-]+');
    return { $regex: new RegExp(`^${pattern}$`, 'i') };
  }
  return { $regex: new RegExp(`^${escapeRegex(clean)}$`, 'i') };
}

function buildSearchFilter(keyword) {
  const q = String(keyword || '').trim();
  if (!q) return null;
  const regex = new RegExp(escapeRegex(q), 'i');
  return {
    $or: [
      { title: regex },
      { description: regex },
      { category: regex },
      { tags: regex },
      { focusKeyword: regex },
      { secondaryKeyword: regex },
      { content: regex },
      { author: regex },
    ],
  };
}

function resolveResourceType(typeOrHub) {
  if (!typeOrHub) return null;
  const normalized = String(typeOrHub).toLowerCase().trim();
  if (RESOURCE_TYPES.includes(normalized)) return normalized;
  if (HUB_SLUG_TO_TYPE[normalized]) return HUB_SLUG_TO_TYPE[normalized];
  return null;
}

function parsePagination(query) {
  const page = Math.max(1, parseInt(query.page, 10) || 1);
  const limit = Math.min(50, Math.max(1, parseInt(query.limit, 10) || 9));
  const skip = (page - 1) * limit;
  return { page, limit, skip };
}

function buildPublicQuery(queryParams, overrides = {}) {
  const conditions = [{ status: 'published' }];

  const resolvedType = resolveResourceType(overrides.type || queryParams.type || queryParams.hub);
  if (resolvedType) {
    conditions.push({ resourceType: resolvedType });
  }

  const catFilter = buildCategoryFilter(overrides.category || queryParams.category);
  if (catFilter) {
    conditions.push({ category: catFilter });
  }

  if (queryParams.difficulty && queryParams.difficulty !== 'all') {
    conditions.push({
      difficulty: new RegExp(`^${escapeRegex(queryParams.difficulty)}$`, 'i'),
    });
  }

  if (queryParams.format && queryParams.format !== 'all') {
    conditions.push({
      tutorialFormat: new RegExp(`^${escapeRegex(queryParams.format)}$`, 'i'),
    });
  }

  if (queryParams.featured === 'true') {
    conditions.push({ isFeatured: true });
  }

  const searchFilter = buildSearchFilter(overrides.q || queryParams.q);
  if (searchFilter) {
    conditions.push(searchFilter);
  }

  return conditions.length === 1 ? conditions[0] : { $and: conditions };
}

export async function listPublishedResources(req, res) {
  const { page, limit, skip } = parsePagination(req.query);
  const filter = buildPublicQuery(req.query);

  const sortOrder =
    req.query.sort === 'oldest'
      ? { publishedAt: 1, createdAt: 1 }
      : { publishedAt: -1, createdAt: -1 };

  const [items, total] = await Promise.all([
    Resource.find(filter).sort(sortOrder).skip(skip).limit(limit),
    Resource.countDocuments(filter),
  ]);

  res.json({
    success: true,
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit) || 1,
    hasMore: skip + items.length < total,
  });
}

export async function getResourceStats(req, res) {
  const [byType, byCategory, totalPublished, featuredCount] = await Promise.all([
    Resource.aggregate([
      { $match: { status: 'published' } },
      { $group: { _id: '$resourceType', count: { $sum: 1 } } },
    ]),
    Resource.aggregate([
      { $match: { status: 'published' } },
      { $group: { _id: { type: '$resourceType', category: '$category' }, count: { $sum: 1 } } },
    ]),
    Resource.countDocuments({ status: 'published' }),
    Resource.countDocuments({ status: 'published', isFeatured: true }),
  ]);

  const countsByType = {};
  const countsByHub = {};
  for (const row of byType) {
    countsByType[row._id] = row.count;
    const hub = TYPE_TO_HUB_SLUG[row._id];
    if (hub) countsByHub[hub] = row.count;
  }

  const categories = byCategory.map((row) => ({
    resourceType: row._id.type,
    category: row._id.category,
    count: row.count,
  }));

  res.json({
    success: true,
    totalPublished,
    featuredCount,
    countsByType,
    countsByHub,
    categories,
  });
}

export async function listFeaturedResources(req, res) {
  const limit = Math.min(20, Math.max(1, parseInt(req.query.limit, 10) || 6));
  const items = await Resource.find({ status: 'published', isFeatured: true })
    .sort({ publishedAt: -1, createdAt: -1 })
    .limit(limit);

  res.json({
    success: true,
    items,
    total: items.length,
  });
}

export async function searchPublishedResources(req, res) {
  const keyword = String(req.query.q || '').trim();
  const { page, limit, skip } = parsePagination(req.query);

  if (!keyword) {
    return res.json({
      success: true,
      query: '',
      items: [],
      total: 0,
      page: 1,
      totalPages: 1,
      hasMore: false,
    });
  }

  const filter = buildPublicQuery(req.query, { q: keyword });
  const [items, total] = await Promise.all([
    Resource.find(filter)
      .sort({ isFeatured: -1, publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Resource.countDocuments(filter),
  ]);

  res.json({
    success: true,
    query: keyword,
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit) || 1,
    hasMore: skip + items.length < total,
  });
}

export async function listResourcesByCategory(req, res) {
  const { page, limit, skip } = parsePagination(req.query);
  const filter = buildPublicQuery(req.query, { category: req.params.category });

  const [items, total] = await Promise.all([
    Resource.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Resource.countDocuments(filter),
  ]);

  res.json({
    success: true,
    category: decodeURIComponent(req.params.category),
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit) || 1,
    hasMore: skip + items.length < total,
  });
}

export async function listResourcesByType(req, res) {
  const resolvedType = resolveResourceType(req.params.type);
  if (!resolvedType) {
    return res.status(400).json({
      success: false,
      message: 'Unknown resource type or hub category.',
    });
  }

  const { page, limit, skip } = parsePagination(req.query);
  const filter = buildPublicQuery(req.query, { type: resolvedType });

  const [items, total, distinctCategories] = await Promise.all([
    Resource.find(filter)
      .sort({ publishedAt: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit),
    Resource.countDocuments(filter),
    Resource.distinct('category', { status: 'published', resourceType: resolvedType }),
  ]);

  res.json({
    success: true,
    resourceType: resolvedType,
    hubSlug: TYPE_TO_HUB_SLUG[resolvedType],
    categories: distinctCategories.sort(),
    items,
    total,
    page,
    limit,
    totalPages: Math.ceil(total / limit) || 1,
    hasMore: skip + items.length < total,
  });
}

export async function getPublishedResourceBySlug(req, res) {
  const slug = String(req.params.slug || '').toLowerCase().trim();
  const resource = await Resource.findOne({ slug, status: 'published' });

  if (!resource) {
    return res.status(404).json({
      success: false,
      message: 'Resource not found.',
    });
  }

  const related = await Resource.find({
    _id: { $ne: resource._id },
    status: 'published',
    resourceType: resource.resourceType,
  })
    .sort({ isFeatured: -1, publishedAt: -1 })
    .limit(3);

  res.json({
    success: true,
    resource,
    related,
  });
}

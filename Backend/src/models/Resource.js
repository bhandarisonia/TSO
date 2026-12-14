import mongoose from 'mongoose';

export const RESOURCE_TYPES = [
  'article',
  'tutorial',
  'ai-tool',
  'guide',
  'update',
  'practice',
];

export const TYPE_TO_HUB_SLUG = {
  article: 'knowledge-hub',
  tutorial: 'learning-lab',
  'ai-tool': 'ai-discovery',
  guide: 'skill-guides',
  update: 'digital-pulse',
  practice: 'practice-zone',
};

export const HUB_SLUG_TO_TYPE = {
  'knowledge-hub': 'article',
  blogs: 'article',
  'learning-lab': 'tutorial',
  tutorials: 'tutorial',
  'ai-discovery': 'ai-tool',
  'ai-tools': 'ai-tool',
  'skill-guides': 'guide',
  'learning-guides': 'guide',
  'digital-pulse': 'update',
  'tech-updates': 'update',
  'practice-zone': 'practice',
  'learning-materials': 'practice',
};

const stepSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
    codeSnippet: { type: String, default: '' },
  },
  { _id: false }
);

const resourceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Title is required'],
      trim: true,
      maxlength: [200, 'Title cannot exceed 200 characters'],
    },
    slug: {
      type: String,
      required: [true, 'Slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true,
      maxlength: [600, 'Description cannot exceed 600 characters'],
    },
    content: {
      type: String,
      default: '',
    },
    resourceType: {
      type: String,
      required: [true, 'Resource type is required'],
      enum: {
        values: RESOURCE_TYPES,
        message: 'Invalid resourceType. Must be one of: article, tutorial, ai-tool, guide, update, practice',
      },
      index: true,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      trim: true,
      index: true,
    },
    featuredImage: {
      type: String,
      default: '',
      trim: true,
    },
    thumbnail: {
      type: String,
      default: '',
      trim: true,
    },
    logoUrl: {
      type: String,
      default: '',
      trim: true,
    },
    author: {
      type: String,
      default: 'TSO Editorial Team',
      trim: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    difficulty: {
      type: String,
      enum: ['Beginner', 'Intermediate', 'Advanced', 'All Levels', ''],
      default: '',
    },
    readingTime: {
      type: String,
      default: '',
      trim: true,
    },
    duration: {
      type: String,
      default: '',
      trim: true,
    },
    tutorialFormat: {
      type: String,
      enum: ['Video', 'Article', ''],
      default: '',
    },
    videoUrl: {
      type: String,
      default: '',
      trim: true,
    },
    steps: {
      type: [stepSchema],
      default: [],
    },
    features: {
      type: [String],
      default: [],
    },
    useCases: {
      type: [String],
      default: [],
    },
    pricingType: {
      type: String,
      default: '',
      trim: true,
    },
    externalUrl: {
      type: String,
      default: '',
      trim: true,
    },
    fileUrl: {
      type: String,
      default: '',
      trim: true,
    },
    fileType: {
      type: String,
      default: '',
      trim: true,
      uppercase: true,
    },
    fileSize: {
      type: String,
      default: '',
      trim: true,
    },
    isFeatured: {
      type: Boolean,
      default: false,
      index: true,
    },
    status: {
      type: String,
      enum: ['draft', 'published'],
      default: 'draft',
      index: true,
    },
    focusKeyword: {
      type: String,
      default: '',
      trim: true,
      maxlength: [140, 'Focus keyword cannot exceed 140 characters'],
    },
    secondaryKeyword: {
      type: String,
      default: '',
      trim: true,
      maxlength: [140, 'Secondary keyword cannot exceed 140 characters'],
    },
    seoTitle: {
      type: String,
      default: '',
      trim: true,
      maxlength: [160, 'SEO title cannot exceed 160 characters'],
    },
    seoDescription: {
      type: String,
      default: '',
      trim: true,
      maxlength: [320, 'SEO description cannot exceed 320 characters'],
    },
    publishedAt: {
      type: Date,
      default: null,
      index: true,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

resourceSchema.virtual('hubSlug').get(function () {
  return TYPE_TO_HUB_SLUG[this.resourceType] || 'knowledge-hub';
});

// Resource-type specific validation
resourceSchema.pre('validate', function (next) {
  if (this.resourceType === 'article' || this.resourceType === 'update') {
    if (!this.content || !this.content.trim()) {
      this.invalidate('content', `Content is required for ${this.resourceType} resources`);
    }
  }

  if (this.resourceType === 'tutorial') {
    const hasSteps = Array.isArray(this.steps) && this.steps.length > 0;
    const hasContent = Boolean(this.content && this.content.trim());
    if (!hasSteps && !hasContent) {
      this.invalidate('content', 'Tutorial requires either step-by-step steps or content');
    }
    if (!this.difficulty) {
      this.difficulty = 'Beginner';
    }
    if (!this.tutorialFormat) {
      this.tutorialFormat = this.videoUrl ? 'Video' : 'Article';
    }
  }

  if (this.resourceType === 'ai-tool') {
    if (!this.externalUrl || !this.externalUrl.trim()) {
      this.invalidate('externalUrl', 'Official website URL (externalUrl) is required for AI tools');
    }
  }

  if (this.externalUrl && this.externalUrl.trim()) {
    try {
      const parsed = new URL(this.externalUrl.trim());
      if (!['http:', 'https:'].includes(parsed.protocol)) {
        this.invalidate('externalUrl', 'External URL must start with http:// or https://');
      }
    } catch {
      this.invalidate('externalUrl', 'External URL must be a valid URL');
    }
  }

  if (this.fileUrl && this.fileUrl.trim() && !this.fileType) {
    const ext = this.fileUrl.split('?')[0].split('.').pop();
    if (ext && ext.length <= 8) {
      this.fileType = ext.toUpperCase();
    }
  }

  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }

  next();
});

resourceSchema.index({
  title: 'text',
  description: 'text',
  content: 'text',
  category: 'text',
  tags: 'text',
});

resourceSchema.index({ status: 1, resourceType: 1, publishedAt: -1 });
resourceSchema.index({ status: 1, isFeatured: 1, publishedAt: -1 });
resourceSchema.index({ createdAt: -1 });

export function slugify(text) {
  return String(text || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const Resource = mongoose.model('Resource', resourceSchema);
export default Resource;

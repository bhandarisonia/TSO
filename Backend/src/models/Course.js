import mongoose from 'mongoose';

const curriculumModuleSchema = new mongoose.Schema(
  {
    module: { type: String, trim: true, default: '' },
    title: { type: String, trim: true, default: '' },
    duration: { type: String, trim: true, default: '' },
    topics: [{ type: String, trim: true }],
    project: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const faqItemSchema = new mongoose.Schema(
  {
    q: { type: String, trim: true, default: '' },
    a: { type: String, trim: true, default: '' },
  },
  { _id: false }
);

const courseSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: [true, 'Course slug is required'],
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Course title is required'],
      trim: true,
      maxlength: 140,
    },
    category: {
      type: String,
      required: true,
      trim: true,
      default: 'Technology & AI',
    },
    categoryId: {
      type: String,
      enum: ['tech', 'creative', 'language'],
      default: 'tech',
      index: true,
    },
    menuGroup: {
      type: String,
      enum: ['Technology & Computing', 'Digital & Creative Skills', 'Languages'],
      default: 'Technology & Computing',
    },
    tag: { type: String, trim: true, default: '' },
    theme: {
      type: String,
      enum: ['teal', 'navy', 'orange'],
      default: 'teal',
    },
    icon: { type: String, trim: true, default: 'Bot' },
    tagline: { type: String, trim: true, default: '' },
    description: { type: String, trim: true, default: '' },
    overview: { type: String, trim: true, default: '' },
    duration: { type: String, trim: true, default: '' },
    level: { type: String, trim: true, default: '' },
    mode: { type: String, trim: true, default: 'Live Online & Classroom' },
    certification: { type: String, trim: true, default: 'TSO Industry Certificate' },
    batchType: { type: String, trim: true, default: 'Weekday & Weekend Batches' },
    imageUrl: { type: String, trim: true, default: '' },
    highlights: [{ type: String, trim: true }],
    tools: [{ type: String, trim: true }],
    curriculum: [curriculumModuleSchema],
    whoIsThisFor: [{ type: String, trim: true }],
    careerOutcomes: [{ type: String, trim: true }],
    faqs: [faqItemSchema],
    isActive: { type: Boolean, default: true, index: true },
    displayOrder: { type: Number, default: 0, index: true },
  },
  { timestamps: true }
);

const Course = mongoose.model('Course', courseSchema);

export default Course;

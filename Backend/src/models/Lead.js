import mongoose from 'mongoose';

export const LEAD_STATUSES = [
  'new',
  'contacted',
  'demo-scheduled',
  'enrolled',
  'archived',
];

const leadSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: [120, 'Name cannot exceed 120 characters'],
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: [32, 'Phone number cannot exceed 32 characters'],
    },
    email: {
      type: String,
      default: '',
      trim: true,
      lowercase: true,
      maxlength: [160, 'Email cannot exceed 160 characters'],
    },
    course: {
      type: String,
      default: 'General Enquiry',
      trim: true,
      maxlength: [160, 'Course title cannot exceed 160 characters'],
    },
    mode: {
      type: String,
      default: 'Online',
      trim: true,
      maxlength: [60, 'Mode cannot exceed 60 characters'],
    },
    stage: {
      type: String,
      default: '',
      trim: true,
      maxlength: [100, 'Stage cannot exceed 100 characters'],
    },
    topic: {
      type: String,
      default: '',
      trim: true,
      maxlength: [140, 'Topic cannot exceed 140 characters'],
    },
    message: {
      type: String,
      default: '',
      trim: true,
      maxlength: [1200, 'Message cannot exceed 1200 characters'],
    },
    source: {
      type: String,
      enum: ['lead-form', 'contact-page', 'career-guidance', 'course-detail', 'careers-page', 'admin-manual'],
      default: 'lead-form',
      index: true,
    },
    status: {
      type: String,
      enum: LEAD_STATUSES,
      default: 'new',
      index: true,
    },
    adminNote: {
      type: String,
      default: '',
      trim: true,
      maxlength: [600, 'Admin note cannot exceed 600 characters'],
    },
  },
  { timestamps: true }
);

leadSchema.index({ createdAt: -1, status: 1 });

const Lead = mongoose.model('Lead', leadSchema);
export default Lead;

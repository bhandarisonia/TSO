import mongoose from 'mongoose';

export const APPLICATION_STATUSES = [
  'new',
  'shortlisted',
  'interview-scheduled',
  'hired',
  'rejected',
];

const careerApplicationSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: 120,
    },
    phone: {
      type: String,
      required: [true, 'Phone or WhatsApp number is required'],
      trim: true,
      maxlength: 32,
    },
    email: {
      type: String,
      default: '',
      trim: true,
      lowercase: true,
      maxlength: 160,
    },
    roleId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'CareerRole',
      default: null,
    },
    roleTitle: {
      type: String,
      required: [true, 'Role title is required'],
      trim: true,
      maxlength: 160,
    },
    workMode: {
      type: String,
      default: 'Flexible (Online + Classroom)',
      trim: true,
      maxlength: 80,
    },
    qualification: {
      type: String,
      default: '',
      trim: true,
      maxlength: 160,
    },
    experience: {
      type: String,
      default: '',
      trim: true,
      maxlength: 100,
    },
    portfolioUrl: {
      type: String,
      default: '',
      trim: true,
      maxlength: 400,
    },
    message: {
      type: String,
      default: '',
      trim: true,
      maxlength: 1500,
    },
    status: {
      type: String,
      enum: APPLICATION_STATUSES,
      default: 'new',
      index: true,
    },
    adminNote: {
      type: String,
      default: '',
      trim: true,
      maxlength: 600,
    },
  },
  { timestamps: true }
);

careerApplicationSchema.index({ createdAt: -1, status: 1 });

const CareerApplication = mongoose.model('CareerApplication', careerApplicationSchema);

export default CareerApplication;

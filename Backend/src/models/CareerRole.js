import mongoose from 'mongoose';

const careerRoleSchema = new mongoose.Schema(
  {
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    title: {
      type: String,
      required: [true, 'Role title is required'],
      trim: true,
      maxlength: 140,
    },
    dept: {
      type: String,
      enum: ['tech', 'creative', 'lang-ops'],
      default: 'tech',
      index: true,
    },
    icon: {
      type: String,
      trim: true,
      default: 'Briefcase',
    },
    type: {
      type: String,
      trim: true,
      default: 'Full-Time / Part-Time',
    },
    location: {
      type: String,
      trim: true,
      default: 'Online & Tech Zone 4, Greater Noida',
    },
    experience: {
      type: String,
      trim: true,
      default: '1+ Year / Freshers Welcome',
    },
    skills: [{ type: String, trim: true }],
    summary: {
      type: String,
      trim: true,
      default: '',
    },
    isActive: {
      type: Boolean,
      default: true,
      index: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
  },
  { timestamps: true }
);

const CareerRole = mongoose.model('CareerRole', careerRoleSchema);

export default CareerRole;

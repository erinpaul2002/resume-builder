import mongoose, { Schema, Document } from 'mongoose';

// Interface definitions
export interface IResumeHeader {
  name: string;
  email: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  location?: string;
}

export interface IResumeExperience {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface IResumeEducation {
  degree: string;
  institution: string;
  year: string;
}

export interface IResumeProject {
  name: string;
  description: string;
  technologies?: string[];
}

export interface IResumeSections {
  header: IResumeHeader;
  summary: string;
  experience: IResumeExperience[];
  skills: string[];
  education: IResumeEducation[];
  projects?: IResumeProject[];
  certifications?: string[];
}

export interface IResumeEdit {
  section: string;
  change: string;
  timestamp: Date;
}

export interface IResume extends Document {
  userId: mongoose.Types.ObjectId;
  title: string;
  jobDescription: string;
  format: 'chronological' | 'functional' | 'hybrid';
  sections: IResumeSections;
  fullContent: string;
  edits: IResumeEdit[];
  exported: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// Schema definitions
const ResumeHeaderSchema = new Schema<IResumeHeader>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  linkedin: { type: String },
  github: { type: String },
  location: { type: String }
});

const ResumeExperienceSchema = new Schema<IResumeExperience>({
  title: { type: String, required: true },
  company: { type: String, required: true },
  duration: { type: String, required: true },
  description: { type: String, required: true }
});

const ResumeEducationSchema = new Schema<IResumeEducation>({
  degree: { type: String, required: true },
  institution: { type: String, required: true },
  year: { type: String, required: true }
});

const ResumeProjectSchema = new Schema<IResumeProject>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [{ type: String }]
});

const ResumeSectionsSchema = new Schema<IResumeSections>({
  header: { type: ResumeHeaderSchema, required: true },
  summary: { type: String, required: true },
  experience: [{ type: ResumeExperienceSchema, required: true }],
  skills: [{ type: String, required: true }],
  education: [{ type: ResumeEducationSchema, required: true }],
  projects: [{ type: ResumeProjectSchema }],
  certifications: [{ type: String }]
});

const ResumeEditSchema = new Schema<IResumeEdit>({
  section: { type: String, required: true },
  change: { type: String, required: true },
  timestamp: { type: Date, default: Date.now }
});

const ResumeSchema = new Schema<IResume>({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  title: { type: String, required: true },
  jobDescription: { type: String, required: true },
  format: {
    type: String,
    enum: ['chronological', 'functional', 'hybrid'],
    default: 'chronological',
    required: true
  },
  sections: { type: ResumeSectionsSchema, required: true },
  fullContent: { type: String, required: true },
  edits: [{ type: ResumeEditSchema }],
  exported: { type: Boolean, default: false }
}, {
  timestamps: true
});

// Indexes for performance
ResumeSchema.index({ userId: 1, createdAt: -1 });
ResumeSchema.index({ userId: 1, format: 1 });

// Create and export the model
const Resume = mongoose.models.Resume || mongoose.model<IResume>('Resume', ResumeSchema);

export default Resume;
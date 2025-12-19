import mongoose, { Schema, Document } from 'mongoose';

// Interface definitions
export interface IEducation {
  degree: string;
  institution: string;
  year: string;
  gpa?: string;
}

export interface IExperience {
  title: string;
  company: string;
  duration: string;
  description: string;
}

export interface IProject {
  name: string;
  description: string;
  technologies?: string[];
  link?: string;
}

export interface IProfile {
  name: string;
  email: string;
  phone?: string;
  location?: string;
  linkedin?: string;
  github?: string;
  photo?: string;
}

export interface IUser extends Document {
  profile: IProfile;
  education: IEducation[];
  experiences: IExperience[];
  projects: IProject[];
  createdAt: Date;
  updatedAt: Date;
}

// Schema definitions
const EducationSchema = new Schema<IEducation>({
  degree: { type: String, required: true },
  institution: { type: String, required: true },
  year: { type: String, required: true },
  gpa: { type: String }
});

const ExperienceSchema = new Schema<IExperience>({
  title: { type: String, required: true },
  company: { type: String, required: true },
  duration: { type: String, required: true },
  description: { type: String, required: true }
});

const ProjectSchema = new Schema<IProject>({
  name: { type: String, required: true },
  description: { type: String, required: true },
  technologies: [{ type: String }],
  link: { type: String }
});

const ProfileSchema = new Schema<IProfile>({
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  location: { type: String },
  linkedin: { type: String },
  github: { type: String },
  photo: { type: String }
});

const UserSchema = new Schema<IUser>({
  profile: { type: ProfileSchema, required: true },
  education: [{ type: EducationSchema }],
  experiences: [{ type: ExperienceSchema }],
  projects: [{ type: ProjectSchema }]
}, {
  timestamps: true
});

// Create and export the model
const User = mongoose.models.User || mongoose.model<IUser>('User', UserSchema);

export default User;
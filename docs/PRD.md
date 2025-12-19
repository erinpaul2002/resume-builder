# Resume Builder - Product Requirements Document (PRD)

## Project Overview
**Resume Builder** is a personal web application designed to help users manage and customize their resumes for job applications. It allows incremental input of personal and professional data, then generates tailored resumes based on uploaded job descriptions using AI. The app emphasizes simplicity, professionalism, and ease of use, starting as a solo tool with potential for broader scaling.

**Target Audience**: Primarily the developer (personal use), with extensibility for job seekers in general.

**Core Value Proposition**: Streamlines resume creation by automating tailoring to specific job requirements, saving time and ensuring relevance without manual rework.

## Key Features
- **Dashboard**: Central hub displaying a list of all generated resumes, with options to view or create new ones.
- **Profile Section**: Editable form for personal details (name, email, contact info, social links, optional photo with placeholder fallback).
- **Education/Experiences/Projects Section**: Separate area for adding and managing static (education) and incremental (experiences, projects) data.
- **Resume Generation**: Upload a job description (JD) to generate a customized resume using AI (Gemini API), pulling from stored data.
- **Resume Viewer**: Page to browse and view all created resumes.
- **Post-Generation Editing**: Basic editor with drag-and-drop for manual tweaks to the generated resume.
- **Export Functionality**: Convert resumes to PDF using libraries like jsPDF.
- **AI Customization**: Leverages Gemini for intelligent tailoring via custom prompts and system context.

## MVP Scope
- Core data input (profile, education, experiences/projects).
- Basic dashboard and navigation.
- JD upload and AI-powered resume generation.
- Simple PDF export.
- One professional template (modern, clean, no flashy elements).
- Local/cloud data persistence (MongoDB for scalability).

**Out of Scope for MVP**: Multi-user support, advanced analytics, multiple templates, full auth system.

## Technical Stack
- **Frontend**: Next.js (React, TypeScript, Tailwind CSS) for responsive UI and routing.
- **Backend**: Next.js API routes for serverless data handling.
- **Database**: MongoDB Atlas (NoSQL) for flexible data storage (users and resumes collections).
- **AI Integration**: Google Gemini API (free tier) for resume tailoring.
- **Deployment**: Vercel for hosting.
- **Other Libraries**: jsPDF for PDF generation, potential WYSIWYG editor (e.g., React Quill) for editing.

## Database Schema
- **Users Collection**: Embedded documents for profile (personal details), education, experiences (array), projects (array).
- **Resumes Collection**: Stores generated resume data, linked by user ID.

## Assumptions & Constraints
- Personal use only (no multi-user features initially).
- AI output is text-based; handled via prompts for consistency.
- Free tiers for MongoDB and Gemini; monitor for scaling costs.
- Simple UI/UX; design refinements post-MVP.

## Success Criteria
- User can input data, upload JD, and generate/export a professional, tailored resume in under 5 minutes.
- App runs smoothly on web browsers with minimal errors.
- Data persists across sessions (via MongoDB).

## Risks & Mitigations
- **AI Accuracy**: Gemini may produce irrelevant content; mitigate with refined prompts and fallback to basic generation.
- **API Limits**: Free tier constraints; switch to paid or alternatives if needed.
- **Data Privacy**: Ensure no sensitive info in AI prompts; use secure connections.
- **Scalability**: Start simple; add features iteratively.

## Next Steps
1. Set up Next.js project with TypeScript and Tailwind.
2. Connect MongoDB and implement basic data models.
3. Build profile and experiences forms.
4. Integrate Gemini API for generation.
5. Develop dashboard and export functionality.
6. Test end-to-end flow and iterate.

*Last Updated: December 19, 2025*</content>
<parameter name="filePath">c:\Users\user\OneDrive\Desktop\ERIN_PAUL_MANJALY\PersonalGithub\resume-builder\resume-builder\docs\PRD.md
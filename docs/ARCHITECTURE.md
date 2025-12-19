# Resume Builder - Architecture & Technical Specification

## 1. System Overview

Resume Builder is a personal web application that enables users to create AI-tailored resumes from their professional data and job descriptions. The system follows a **monolithic architecture** using Next.js, optimized for simplicity and rapid development.

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                            │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────────────────┐  │
│  │  Dashboard  │  │   Forms     │  │   Resume Viewer/Editor  │  │
│  └─────────────┘  └─────────────┘  └─────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
┌─────────────────────────────────────────────────────────────────┐
│                       APPLICATION LAYER                         │
│  ┌─────────────────────────────────────────────────────────────┐│
│  │              Next.js API Routes (Serverless)                ││
│  │  ┌───────────┐  ┌───────────┐  ┌────────────────────────┐   ││
│  │  │  /api/    │  │  /api/    │  │      /api/generate     │   ││
│  │  │  user     │  │  resumes  │  │    (AI Integration)    │   ││
│  │  └───────────┘  └───────────┘  └────────────────────────┘   ││
│  └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
                              │
              ┌───────────────┴───────────────┐
              ▼                               ▼
┌──────────────────────┐         ┌──────────────────────┐
│    DATA LAYER        │         │   EXTERNAL SERVICES  │
│  ┌────────────────┐  │         │  ┌────────────────┐  │
│  │  MongoDB Atlas │  │         │  │  Gemini API    │  │
│  │  (Cloud DB)    │  │         │  │  (AI Engine)   │  │
│  └────────────────┘  │         │  └────────────────┘  │
└──────────────────────┘         └──────────────────────┘
```

---

## 2. Architecture Decisions

| Decision | Choice | Rationale |
|----------|--------|-----------|
| **Framework** | Next.js 16 (App Router) | Full-stack capability, SSR/SSG support, built-in API routes |
| **Styling** | Tailwind CSS 4 | Utility-first, rapid UI development, minimal bundle size |
| **Database** | MongoDB Atlas | NoSQL flexibility, embedded documents, free tier available |
| **AI Provider** | Google Gemini API | Free tier, good text generation, easy integration |
| **Deployment** | Vercel | Native Next.js support, serverless, auto-scaling |
| **PDF Export** | jsPDF / html2canvas | Client-side generation, no server dependency |

---

## 3. Directory Structure

```
resume-builder/
├── app/                          # Next.js App Router
│   ├── layout.tsx                # Root layout with providers
│   ├── page.tsx                  # Landing/Dashboard page
│   ├── globals.css               # Global styles
│   │
│   ├── (dashboard)/              # Dashboard route group
│   │   ├── page.tsx              # Resume list view
│   │   └── layout.tsx            # Dashboard layout
│   │
│   ├── profile/                  # Profile management
│   │   └── page.tsx              # Profile form
│   │
│   ├── data/                     # Data entry section
│   │   ├── education/page.tsx    # Education form
│   │   ├── experience/page.tsx   # Experience form
│   │   └── projects/page.tsx     # Projects form
│   │
│   ├── generate/                 # Resume generation
│   │   └── page.tsx              # JD upload & generation
│   │
│   ├── resume/                   # Resume views
│   │   ├── page.tsx              # All resumes list
│   │   └── [id]/                 # Dynamic resume routes
│   │       ├── page.tsx          # View resume
│   │       └── edit/page.tsx     # Edit resume
│   │
│   └── api/                      # API Routes
│       ├── user/
│       │   └── route.ts          # GET/PUT user data
│       ├── resumes/
│       │   ├── route.ts          # GET all / POST new
│       │   └── [id]/route.ts     # GET/PUT/DELETE single
│       └── generate/
│           └── route.ts          # POST - AI generation
│
├── components/                   # Reusable UI components
│   ├── ui/                       # Base components (buttons, inputs)
│   ├── forms/                    # Form components
│   ├── resume/                   # Resume display components
│   └── layout/                   # Layout components (nav, sidebar)
│
├── lib/                          # Utilities & services
│   ├── db/
│   │   ├── mongodb.ts            # MongoDB connection
│   │   └── models/               # Mongoose models
│   │       ├── User.ts
│   │       └── Resume.ts
│   ├── ai/
│   │   ├── gemini.ts             # Gemini API client
│   │   └── prompts.ts            # System prompts & templates
│   ├── utils/
│   │   ├── pdf.ts                # PDF generation helpers
│   │   └── helpers.ts            # General utilities
│   └── types/                    # TypeScript definitions
│       └── index.ts
│
├── hooks/                        # Custom React hooks
│   ├── useUser.ts
│   └── useResumes.ts
│
├── docs/                         # Documentation
│   ├── PRD.md
│   ├── schema.md
│   └── Architecture.md
│
└── public/                       # Static assets
    └── placeholder-avatar.png
```

---

## 4. Data Flow

### 4.1 User Data Flow
```
User Input → Form Component → API Route → MongoDB → Response → UI Update
```

### 4.2 Resume Generation Flow
```
┌────────────┐    ┌────────────┐    ┌──────────────┐    ┌────────────┐
│   Upload   │───▶│   Fetch    │───▶│   Gemini     │───▶│   Store    │
│    JD      │    │  User Data │    │   Process    │    │   Resume   │
└────────────┘    └────────────┘    └──────────────┘    └────────────┘
                                           │
                                           ▼
                                    ┌──────────────┐
                                    │  Structured  │
                                    │   Response   │
                                    └──────────────┘
```

**Generation Process:**
1. User uploads/pastes job description
2. System fetches user's profile, education, experiences, projects
3. Construct AI prompt with user data + JD
4. Gemini generates tailored resume content
5. Parse response into structured sections
6. Save to Resumes collection
7. Redirect to resume viewer

---

## 5. API Design

### 5.1 Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/api/user` | Fetch user profile & data |
| `PUT` | `/api/user` | Update user data |
| `GET` | `/api/resumes` | List all resumes |
| `POST` | `/api/resumes` | Create new resume (manual) |
| `GET` | `/api/resumes/[id]` | Get single resume |
| `PUT` | `/api/resumes/[id]` | Update resume |
| `DELETE` | `/api/resumes/[id]` | Delete resume |
| `POST` | `/api/generate` | Generate AI resume |

### 5.2 Request/Response Examples

**POST `/api/generate`**
```typescript
// Request
{
  jobDescription: string;    // Raw JD text
  format?: "chronological" | "functional" | "hybrid";
}

// Response
{
  success: boolean;
  resumeId: string;          // Created resume ID
  message: string;
}
```

---

## 6. Component Architecture

### 6.1 Component Hierarchy
```
<RootLayout>
  ├── <Header />
  ├── <Sidebar />
  └── <MainContent>
        ├── <Dashboard>
        │     └── <ResumeCard />[]
        ├── <ProfileForm />
        ├── <DataForms>
        │     ├── <EducationForm />
        │     ├── <ExperienceForm />
        │     └── <ProjectsForm />
        ├── <GeneratePage>
        │     └── <JDUploader />
        └── <ResumeViewer>
              ├── <ResumeTemplate />
              ├── <ResumeEditor />
              └── <ExportButton />
```

### 6.2 State Management Strategy
- **Server State**: React Query / SWR for API data fetching & caching
- **Local State**: React useState for form inputs
- **Form State**: React Hook Form for complex forms
- **No Global Store**: Minimal app complexity doesn't require Redux/Zustand

---

## 7. AI Integration Design

### 7.1 Prompt Strategy
```
┌─────────────────────────────────────────────────────────────┐
│                     SYSTEM PROMPT                           │
│  - Role: Expert resume writer                               │
│  - Output format: JSON structure                            │
│  - Constraints: Professional tone, ATS-friendly             │
└─────────────────────────────────────────────────────────────┘
                              +
┌─────────────────────────────────────────────────────────────┐
│                     USER CONTEXT                            │
│  - Profile data (name, contact, links)                      │
│  - Education history                                        │
│  - Work experiences (titles, descriptions)                  │
│  - Projects & technologies                                  │
└─────────────────────────────────────────────────────────────┘
                              +
┌─────────────────────────────────────────────────────────────┐
│                     JOB DESCRIPTION                         │
│  - Target role & company                                    │
│  - Required skills & qualifications                         │
│  - Keywords for optimization                                │
└─────────────────────────────────────────────────────────────┘
                              ▼
┌─────────────────────────────────────────────────────────────┐
│                     AI OUTPUT                               │
│  - Tailored summary                                         │
│  - Prioritized skills (matched to JD)                       │
│  - Rewritten experience bullets                             │
│  - Relevant projects highlighted                            │
└─────────────────────────────────────────────────────────────┘
```

### 7.2 Error Handling
- **Retry Logic**: 3 attempts with exponential backoff
- **Fallback**: Return raw user data if AI fails
- **Validation**: Parse & validate JSON response
- **Rate Limiting**: Queue requests, display loading state

---

## 8. Security Considerations

| Area | Approach |
|------|----------|
| **API Keys** | Environment variables (`.env.local`), never exposed to client |
| **Database** | MongoDB Atlas IP whitelisting, connection string in env vars |
| **Input Validation** | Zod schemas for all API inputs |
| **Data Privacy** | No sensitive data in AI prompts (strip PII if needed) |
| **HTTPS** | Enforced via Vercel deployment |

---

## 9. Performance Considerations

- **Image Optimization**: Next.js Image component for photos
- **Code Splitting**: Next.js automatic route-based splitting
- **DB Queries**: Index on `userId` for resume queries
- **Caching**: SWR/React Query with stale-while-revalidate
- **PDF Generation**: Client-side to avoid server load

---

## 10. Development Phases

### Phase 1: Foundation
- [x] Project setup (Next.js, TypeScript, Tailwind)
- [ ] MongoDB connection & models
- [ ] Basic layout components (header, sidebar, navigation)

### Phase 2: Data Management
- [ ] Profile form & API
- [ ] Education/Experience/Projects forms
- [ ] Data persistence & retrieval

### Phase 3: Core Features
- [ ] Dashboard with resume list
- [ ] JD upload interface
- [ ] Gemini integration & generation

### Phase 4: Output & Polish
- [ ] Resume template component
- [ ] Basic drag-and-drop editor
- [ ] PDF export functionality
- [ ] UI refinements

---

## 11. Tech Stack Summary

```
┌────────────────────────────────────────────────────────────┐
│  FRONTEND          │  BACKEND           │  SERVICES        │
├────────────────────┼────────────────────┼──────────────────┤
│  Next.js 16        │  Next.js API       │  MongoDB Atlas   │
│  React 19          │  Mongoose          │  Google Gemini   │
│  TypeScript 5      │  Zod (validation)  │  Vercel          │
│  Tailwind CSS 4    │                    │                  │
│  React Hook Form   │                    │                  │
│  SWR / React Query │                    │                  │
│  jsPDF             │                    │                  │
└────────────────────┴────────────────────┴──────────────────┘
```

---

## 12. Environment Variables

```bash
# .env.local
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster.mongodb.net/resume-builder
GEMINI_API_KEY=<your-gemini-api-key>
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

*Last Updated: December 19, 2025*

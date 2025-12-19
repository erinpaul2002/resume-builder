# Resume Builder - Design System & UI/UX Plan

## 1. Design Philosophy: "Modular Clarity"

The design will focus on **structure, readability, and efficiency**. Since the core value is organizing complex data (career history) into a clean output, the UI itself should reflect this.

*   **Style:** **Bento Grid / Modular**. Everything is a "block" or "card". This makes the UI responsive and organized.
*   **Vibe:** Modern, Professional, Tech-Forward. Not "corporate boring," but "startup crisp."
*   **Visuals:** Subtle glassmorphism for overlays, clean lines, generous whitespace.

## 2. Color Palette

We will use a semantic color system compatible with Tailwind CSS.

### Light Mode (Default)
*   **Background:** `#F8FAFC` (Slate 50) - Soft off-white, easier on eyes than pure white.
*   **Surface (Cards):** `#FFFFFF` (White) - Clean canvas.
*   **Primary Accent:** `#4F46E5` (Indigo 600) - Vibrant, trustworthy, energetic.
*   **Secondary Accent:** `#0EA5E9` (Sky 500) - For gradients or secondary actions.
*   **Text Primary:** `#0F172A` (Slate 900) - High contrast.
*   **Text Secondary:** `#64748B` (Slate 500) - For labels and metadata.
*   **Borders:** `#E2E8F0` (Slate 200).

### Dark Mode (Future Proofing)
*   **Background:** `#0F172A` (Slate 900).
*   **Surface:** `#1E293B` (Slate 800).
*   **Text Primary:** `#F1F5F9` (Slate 100).

## 3. Typography

*   **Font Family:** `Inter` or `Plus Jakarta Sans` (Google Fonts).
    *   *Why?* Highly legible, multiple weights, modern geometric feel.
*   **Headings:** Bold, tight tracking (letter-spacing).
*   **Body:** Regular, comfortable line-height (1.6).

## 4. UI Components & Elements

*   **Cards:** `rounded-2xl`, `border border-slate-200`, `shadow-sm`, `hover:shadow-md transition-all`.
*   **Buttons:**
    *   *Primary:* `bg-indigo-600 text-white rounded-lg px-4 py-2 hover:bg-indigo-700 active:scale-95 transition-all`.
    *   *Secondary:* `bg-white text-slate-700 border border-slate-300 hover:bg-slate-50`.
    *   *Ghost:* `text-slate-500 hover:text-indigo-600 hover:bg-indigo-50`.
*   **Inputs:** `bg-slate-50 border-slate-200 focus:ring-2 focus:ring-indigo-500 rounded-lg`.
*   **Tags/Badges:** `bg-indigo-50 text-indigo-700 rounded-full px-2 py-0.5 text-xs font-medium`.

## 5. Animations (Framer Motion)

*   **Page Load:** Staggered fade-in for dashboard grids.
*   **Interactions:**
    *   Buttons: `whileTap={{ scale: 0.95 }}`.
    *   Cards: `whileHover={{ y: -4 }}`.
*   **State Changes:** Smooth layout transitions (`layout` prop in Framer Motion) when expanding/collapsing sections.

## 6. Layouts & Mockups

### A. Dashboard (Home)
*   **Goal:** Quick access to existing resumes and "Create New" action.
*   **Layout:** Sidebar + Grid Content.

```text
+---------------------------------------------------------------+
|  [Logo] ResumeAI   |  Search Resumes...           [User Icon] |
+--------------------+------------------------------------------+
|                    |                                          |
|  [+] New Resume    |  +------------------+  +--------------+  |
|                    |  |  Software Eng.   |  |  Product Mgr |  |
|  [=] My Resumes    |  |  Google App      |  |  Startup X   |  |
|                    |  |  [PDF] [Edit]    |  |  [PDF] [Edit]|  |
|  [@] Profile       |  +------------------+  +--------------+  |
|                    |                                          |
|  [%] Settings      |  +------------------+  +--------------+  |
|                    |  |  Frontend Dev    |  |  (Draft)     |  |
|                    |  |  Freelance       |  |  Untitled    |  |
|                    |  |  [PDF] [Edit]    |  |  [Resume]    |  |
|                    |  +------------------+  +--------------+  |
|                    |                                          |
+--------------------+------------------------------------------+
```

### B. Profile Editor (Data Entry)
*   **Goal:** Painless data entry.
*   **Layout:** Single column centered (focus mode) or Split (Nav + Form).

```text
+---------------------------------------------------------------+
|  < Back to Dashboard         Profile Settings                 |
+---------------------------------------------------------------+
|  [ Personal ]      |  **Personal Details**                    |
|  [ Education ]     |                                          |
|  [ Experience ]    |  [ Name Input       ] [ Email Input    ] |
|  [ Projects ]      |  [ Phone Input      ] [ Location       ] |
|  [ Skills ]        |                                          |
|                    |  [ LinkedIn URL                        ] |
|                    |  [ Portfolio URL                       ] |
|                    |                                          |
|                    |  [ Save Changes ]                        |
+--------------------+------------------------------------------+
```

### C. Resume Generator (The "Magic" Step)
*   **Goal:** Paste JD -> Get Resume.
*   **Layout:** Two-step process.

**Step 1: Input**
```text
+---------------------------------------------------------------+
|  Create New Resume                                            |
+---------------------------------------------------------------+
|                                                               |
|  1. Select Base Profile: [ Default Profile v ]                |
|                                                               |
|  2. Paste Job Description:                                    |
|  +---------------------------------------------------------+  |
|  |  We are looking for a Senior React Developer...         |  |
|  |                                                         |  |
|  |                                                         |  |
|  +---------------------------------------------------------+  |
|                                                               |
|           [ Generate Resume with AI (Sparkles) ]              |
|                                                               |
+---------------------------------------------------------------+
```

**Step 2: Review & Edit (Split Screen)**
```text
+---------------------------------------------------------------+
|  < Back      Editing: Software Eng @ Google        [Export PDF] |
+---------------------------------------------------------------+
|  **Editor** (Markdown)     |  **Live Preview** (A4 Paper)     |
|                            |                                  |
|  # Experience              |  +----------------------------+  |
|                            |  | JOHN DOE                   |  |
|  ## Senior Dev             |  |                            |  |
|  * Led team of 5...        |  | EXPERIENCE                 |  |
|  * Optimized DB...         |  |                            |  |
|                            |  | Senior Dev                 |  |
|  [Regenerate Section]      |  | - Led team of 5...         |  |
|                            |  | - Optimized DB...          |  |
|                            |  +----------------------------+  |
+----------------------------+----------------------------------+
```

## 7. Implementation Plan

1.  **Setup:** Install `framer-motion`, `lucide-react` (icons), `clsx`, `tailwind-merge`.
2.  **Components:** Build atomic UI components (`Button`, `Card`, `Input`, `Badge`).
3.  **Layouts:** Create `DashboardLayout` and `EditorLayout`.
4.  **Theming:** Configure `tailwind.config.ts` with the color palette.

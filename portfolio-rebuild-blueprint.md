# Portfolio Rebuild Blueprint

## Imran Olubodun --- Product-minded Software Engineer \| AI & Automation

> **Purpose:** Rebuild the portfolio as a clear, modern, credible
> representation of the work I can do today and the engineering
> direction I am actively developing. This is a product and
> implementation brief for Codex---not a request to clone an existing
> portfolio.

------------------------------------------------------------------------

## 1. Product direction

Build a personal portfolio that feels like a small, carefully designed
engineering publication---not a generic developer template.

The site should communicate three things within the first few seconds:

1.  I can build complete software products, from interface to API and
    database.
2.  I have practical experience with AI-enabled applications,
    evaluation, and automation.
3.  I care about engineering quality: clear problem definitions,
    sensible architecture, reliability, and useful documentation.

### Positioning

**Primary positioning:** Software Engineer focused on AI-powered
applications, backend systems, and automation.

Do not present me as an established AI researcher, senior engineer, or
infrastructure specialist. Show current strengths honestly and make
ongoing learning visible through real projects.

### Audience

-   Recruiters hiring junior software engineers and AI engineering
    interns.
-   Engineering managers looking for practical builders.
-   Founders and small teams who need software, integrations, or
    automation.
-   Developers who may want to collaborate.

### Core design principle

**Quiet confidence.** Strong typography, generous whitespace, restrained
color, crisp project presentation, subtle motion, and excellent
responsive behavior. Avoid visual noise.

------------------------------------------------------------------------

## 2. Visual identity and design system

Create an original visual language. Do not reproduce another developer's
layout, copy, component arrangement, or branding.

### Recommended direction

-   Editorial / technical journal aesthetic.
-   Light-first interface with a warm off-white or very light neutral
    canvas.
-   Near-black text, muted secondary text, and one distinctive accent
    (deep cobalt, electric blue, or restrained lime).
-   Optional dark mode, but make the light theme excellent first.
-   Large, expressive typography with a clear hierarchy.
-   Thin borders, subtle separators, restrained shadows, and consistent
    corner radii.
-   Small technical details such as section indices, timestamps, status
    labels, and monospace metadata.

### Avoid

-   Giant gradient blobs and excessive glassmorphism.
-   Floating 3D planets, animated backgrounds, or decorative effects
    that compete with content.
-   Typewriter text on every heading.
-   Skill percentage bars and meaningless proficiency scores.
-   Generic "I turn coffee into code" copy.
-   Too many cards with identical layouts.
-   Fake metrics, fake client logos, fake testimonials, or invented
    project usage numbers.
-   Animations that delay access to content or make the site feel slow.

### Typography

Use a high-quality sans-serif for headings and body copy, paired with a
monospace face for technical labels. Use a limited type scale and
consistent line lengths. Load fonts efficiently and include system
fallbacks.

### Motion

Use motion only to clarify hierarchy or provide feedback: - Short,
subtle entrance transitions when sections enter view. - Small
hover/focus transitions on links and project cards. - Respect
`prefers-reduced-motion`. - Avoid scroll hijacking, parallax-heavy
sections, and long intro animations.

### Responsive behavior

Design mobile-first. The page must feel intentionally composed at 360px,
768px, 1024px, and wide desktop sizes. No horizontal overflow, tiny tap
targets, or desktop-only interactions.

------------------------------------------------------------------------

## 3. Information architecture

Use a focused single-page experience with a few useful detail routes
only if the existing project setup benefits from them.

### Main navigation

-   Home
-   Work
-   About
-   Notes (optional; only if I will publish consistently)
-   Contact

Keep navigation compact and sticky only if it improves usability.
Include a clear contact action. On mobile, use a simple accessible menu.

### Page structure

1.  **Hero / introduction**
2.  **Selected work**
3.  **What I build / technical focus**
4.  **Experience**
5.  **About / working approach**
6.  **Currently exploring**
7.  **Contact / availability**
8.  **Footer**

Do not create separate pages just to make the site look larger. Every
section must earn its place.

------------------------------------------------------------------------

## 4. Section requirements

### 4.1 Hero

The hero should immediately explain who I am and what I build.

Suggested content direction (refine the wording naturally; do not use
generic marketing copy):

-   Name: **Imran Olubodun**
-   Role: **Software Engineer**
-   Focus: **AI-powered applications, backend systems, and automation**
-   Location: Lagos, Nigeria
-   A concise two-sentence introduction describing practical software
    development and current AI/automation interests.

Primary actions: - View selected work - Contact me

Secondary links: - GitHub - LinkedIn - Download CV (only when the
current CV PDF is available and verified)

Optional small availability label: "Open to junior software engineering
roles and internships." Keep this accurate and easy to update.

Do not use a fabricated "X years of experience" claim.

### 4.2 Selected work

This is the most important section after the hero.

Show 3--5 strong projects, not every repository. Each project entry
should contain:

-   Project name
-   One-line problem statement
-   What I built
-   My contribution / engineering decisions
-   Stack
-   Current status: Live, Source available, In progress, or Concept
-   Live demo and source links where available
-   A real screenshot or product image, when available

Use varied but consistent project layouts. One featured project can
receive a larger editorial treatment; the rest can use a compact grid or
list.

Project detail pages or expandable case studies should explain: 1.
Problem and intended users 2. Why the project matters 3. Key features 4.
Architecture and data flow 5. Important technical decisions and
trade-offs 6. Challenges and what changed 7. What I would improve next

Never claim a feature is implemented unless it exists in the repository
or deployed product.

### 4.3 Technical focus

Group technologies by the work they support, not by arbitrary skill
bars.

Suggested groups: - **Application development:** JavaScript, React,
React Native, Expo, Node.js, Express - **Data and persistence:**
PostgreSQL, SQL, Supabase - **AI and automation:** Python, LLM API
integration, prompt/evaluation workflows, workflow automation -
**Engineering tools:** Git, GitHub, Postman, Vercel, Render; Docker and
cloud fundamentals as learning areas where appropriate

Only list technologies I can discuss honestly. Separate "Used in
projects" from "Currently learning" if needed.

### 4.4 Experience

Include concise, factual experience entries:

**Software Engineering Intern --- HIIT PLC** - May 2025 -- October
2025 - Worked within the software development lifecycle. - Supported
PostgreSQL schema normalization and internal reporting data
structures. - Prepared migration documentation and used Git and
Postman. - Built or maintained Python utilities and automation scripts.

**Data Entry and Data Organization --- Blueprints** - 2025--2026
(confirm exact dates before publishing) - Supported data entry,
spreadsheet organization, and data handling workflows.

Do not describe Blueprints work as AI evaluation, transcription, or
annotation.

If including Halden AI experience, verify the dates, title, company
description, and measurable claims before publishing. Do not merge it
with Blueprints.

### 4.5 About

Use a short, human introduction. Explain: - Computer Science background
at Lagos State University. - Interest in building practical software and
understanding how systems work end to end. - Enjoyment of solving
problems across interfaces, APIs, data, and AI integrations. -
Preference for learning through shipping, testing, documenting, and
improving real projects.

Avoid a long biography or unsupported claims about personality and
expertise.

### 4.6 Currently exploring

A small, honest section that can evolve: - LLM-powered applications and
agent workflows. - Tool calling, retrieval, and structured outputs. -
Reliable backend services and data pipelines. - Testing, observability,
deployment, and cloud fundamentals.

Label experiments as experiments. Do not make this section look like a
list of professional specializations already mastered.

### 4.7 Contact

Provide: - Email contact link (use the verified address from the
existing site or ask me; do not invent one). - LinkedIn. - GitHub. -
Optional contact form only if it is reliable, validated, protected
against spam, and has a clear success/error state.

If the existing contact backend is retained, inspect it for security,
validation, environment-variable handling, and deployment compatibility
before reusing it.

------------------------------------------------------------------------

## 5. Project portfolio: what to feature now

Prioritize projects that demonstrate depth, not just visual polish.

### A. SnapStudy AI --- Featured project

**Status:** Final-year project completed and defended; verify what is
currently deployed before calling it live.

An AI-assisted learning application that turns study materials into
structured revision resources and supports personalized study.

Known project scope: - React Native / Expo mobile application. - Upload
and process PDF/DOCX learning materials. - Generate flashcards, notes,
multiple-choice questions, and question-and-answer material. - Track
learning progress and provide study insights. - Personalized revision
using spaced-repetition concepts. - Express backend, PostgreSQL, and
Supabase authentication. - AI generation through an LLM API; describe
the exact provider and current integration accurately.

The case study should make the workflow understandable:
`Learning material → extraction → AI generation → review/edit → study session → progress`

Explain which parts are implemented, which are prototype-level, and
which are planned. Do not imply the system has validated learning
outcomes unless measured.

### B. Inks & Echoes --- Full-stack web application

A book discovery and review application.

Highlight: - Node.js, Express, EJS, PostgreSQL. - Server-rendered
application architecture. - Database-backed book/review features. -
External book data integration where implemented. - Deployment and
database migration experience, if verified.

### C. HIIT PLC engineering work --- Experience, not a personal project

Use this as evidence of working with an existing software team and real
development workflows. Do not present internal company work or
confidential code as a public project.

### D. Other existing work

Review the repositories and keep only projects that have a working demo,
meaningful implementation, or a clear technical story. Older exercises
and small tutorial clones should not dominate the homepage.

Possible secondary entries after code review: - Family Travel Tracker -
Wedding gallery - Portfolio itself (do not feature the portfolio as a
major project on its own) - Other deployed applications with meaningful
functionality

------------------------------------------------------------------------

## 6. New projects to build

The goal is to create a small portfolio of technically credible projects
aligned with AI application engineering, agentic workflows, backend
development, and automation. Build fewer projects deeply. A polished
chatbot wrapper is not enough.

### Project 1 --- DeskPilot: Tool-using personal work assistant

**Priority:** Very high\
**Category:** AI agents / application engineering

Build an assistant that can complete a constrained set of useful tasks
through tools, rather than only answering questions.

Possible capabilities: - Accept a natural-language request. - Decide
which approved tool to call. - Validate tool arguments with schemas. -
Execute tools such as task creation, document search, or structured data
lookup. - Return a clear summary of actions taken. - Ask for
confirmation before consequential actions. - Keep an execution history.

Engineering requirements: - Python backend (FastAPI is a reasonable
option). - LLM API with tool/function calling. - Explicit tool registry
and JSON schemas. - Conversation/session persistence. - Permission
boundaries and confirmation gates. - Timeouts, retries, error handling,
and structured logs. - Unit tests for tools and agent decisions. - A
visible trace showing the plan, tool calls, results, and final response,
without exposing secrets or private chain-of-thought.

MVP: Start with 2--3 safe tools, such as searching a local knowledge
base, creating a task in a local database, and retrieving task status.
Do not start with unrestricted computer control.

Portfolio proof: architecture diagram, tool-call trace, demo video,
tests, and a clear explanation of failure handling.

### Project 2 --- SupportFlow: AI customer-support assistant with knowledge retrieval

**Priority:** Very high\
**Category:** RAG / backend / AI applications

Build a support assistant for a fictional product or a real open
dataset.

Core capabilities: - Ingest FAQs, Markdown, and PDF documents. - Clean
and chunk source content. - Generate embeddings and store them in
PostgreSQL with pgvector or a suitable vector database. - Retrieve
relevant passages for a question. - Generate an answer grounded in
retrieved sources. - Show citations or source references in the UI. -
Say when the knowledge base does not contain the answer. - Provide an
admin page to upload, replace, and remove documents.

Engineering requirements: - Python API. - Document ingestion pipeline
separated from request handling. - Retrieval and answer-generation
components. - Evaluation dataset with expected answers / relevant
sources. - Measure retrieval quality and answer faithfulness on a small
test set. - Handle malformed files, duplicate documents, and empty
retrieval results.

MVP: FAQ/Markdown ingestion, retrieval, cited answers, and a small
evaluation script.

Portfolio proof: data-flow diagram, sample source documents, evaluation
results, and demo.

### Project 3 --- AgentBench Lite: LLM evaluation and regression testing

**Priority:** High\
**Category:** AI evaluation / quality engineering

Build a lightweight evaluation harness for comparing prompts or model
configurations on a repeatable dataset.

Core capabilities: - Store test cases with inputs, expected behavior,
and evaluation criteria. - Run the same cases against different prompts
or model configurations. - Support deterministic checks for schema
validity, required fields, and tool selection. - Add rubric-based model
evaluation only as a separate, clearly identified signal. - Record
latency, token usage, failures, and output versions. - Compare runs and
highlight regressions.

Engineering requirements: - Python CLI and API or simple dashboard. -
Versioned datasets and run results. - Reproducible configuration. -
JSONL/CSV export. - Tests for the evaluator itself. - Clear distinction
between objective checks and subjective LLM-as-judge scores.

MVP: 30--50 test cases, two prompt versions, structured scoring, and a
regression report.

Portfolio proof: benchmark dataset, comparison report, methodology, and
known limitations.

### Project 4 --- FlowForge: Event-driven automation and data pipeline

**Priority:** High\
**Category:** Backend / automation / data engineering

Build a small automation platform that receives events, validates them,
processes jobs, and records outcomes.

Example workflow:
`Webhook/event → validation → queue → worker → external/API action → status + logs`

Core capabilities: - Accept webhook events. - Validate and normalize
incoming payloads. - Queue jobs and process them asynchronously. - Retry
transient failures with backoff. - Send failed jobs to a dead-letter
queue or equivalent failure store. - Track job status and execution
history. - Provide a small dashboard or API for monitoring.

Engineering requirements: - Python or Node.js backend. - PostgreSQL
persistence. - Redis/queue technology if practical. - Idempotency
keys. - Structured logs and health checks. - Integration tests for
retries and duplicate events. - Docker Compose for local development.

MVP: webhook receiver, background worker, retry policy, job history, and
tests.

Portfolio proof: architecture diagram, sample event, failure/retry
demonstration, and operational notes.

### Project 5 --- RepoLens: Codebase documentation and repository Q&A

**Priority:** Medium\
**Category:** Developer tools / RAG / automation

Build a tool that helps a developer understand a repository.

Core capabilities: - Read a selected local Git repository. - Respect
ignore rules and skip secrets, binaries, and oversized files. - Build a
searchable index of source files and documentation. - Answer questions
with file-path and line references. - Generate a high-level architecture
summary. - Identify likely entry points and dependencies.

Engineering requirements: - Local-first indexing. - Clear file
inclusion/exclusion policy. - Retrieval grounded in actual repository
content. - File and line citations in answers. - Never execute arbitrary
repository code. - Tests using sample repositories.

MVP: index Markdown and common source files, answer questions with
path/line references, and provide a simple CLI or web UI.

Portfolio proof: demo against a sample project, retrieval examples, and
privacy/safety design.

### Project selection rule

Do not attempt all five simultaneously.

Recommended sequence: 1. DeskPilot 2. SupportFlow 3. AgentBench Lite 4.
FlowForge 5. RepoLens

Complete one useful MVP, write tests, deploy or package it, document the
architecture, and publish a short build log before moving to the next.

------------------------------------------------------------------------

## 7. Project case-study template

Every serious project should follow this structure:

``` text
Project name
Short outcome-oriented summary

The problem
Who experiences it and why it matters.

The solution
What the application does and the main user workflow.

Architecture
Frontend, API, services, database, external APIs, and data flow.

Engineering decisions
Why these technologies and patterns were chosen.
What alternatives were considered.

Key implementation details
Important features, data model, integrations, background jobs, or evaluation.

Challenges
A real technical issue and how it was resolved.

Validation
Tests, evaluation data, performance observations, or user feedback.
Do not invent numbers.

Limitations
What is not solved yet.

Next steps
The most valuable improvements.

Links
Live demo | Source code | Demo video (where available)
```

------------------------------------------------------------------------

## 8. Technical implementation direction

### First, inspect before replacing

The current `portfolio-app` repository is a React 18 Create React App
project with React Router, Tailwind CSS, Framer Motion, React Three
Fiber / Drei, Lottie, and an Express-based contact backend. It already
has route-based pages for Home, About, Projects, Contact, and Blog, plus
shared components.

Do not assume all existing code is worth keeping. Inspect the current
implementation and identify reusable content, assets, links, and backend
behavior. Preserve useful project data and verified contact
functionality, but do not carry forward old visual decisions just
because they exist.

### Recommended frontend direction

-   Prefer a modern, maintainable React setup.
-   Consider Vite if migrating away from Create React App.
-   Keep JavaScript unless TypeScript provides a clear benefit and can
    be introduced consistently.
-   Use CSS variables/design tokens for color, spacing, type, borders,
    and motion.
-   Use semantic HTML and accessible components.
-   Keep content (projects, experience, links, skills) in structured
    data files rather than hardcoding it into large components.
-   Use a small number of dependencies. Remove obsolete animation/3D
    packages if the new design does not need them.
-   Avoid adding a UI library just to build a small portfolio.

### Suggested architecture

``` text
src/
  app/
    App.jsx
    routes.jsx
  components/
    layout/
      Header.jsx
      Footer.jsx
      Container.jsx
    ui/
      Button.jsx
      SectionHeading.jsx
      Tag.jsx
      ProjectCard.jsx
      ThemeToggle.jsx
  sections/
    Hero.jsx
    SelectedWork.jsx
    TechnicalFocus.jsx
    Experience.jsx
    About.jsx
    Now.jsx
    Contact.jsx
  data/
    projects.js
    experience.js
    skills.js
    links.js
  pages/
    HomePage.jsx
    ProjectPage.jsx        # only if detailed project routes are needed
    NotFoundPage.jsx
  styles/
    tokens.css
    global.css
    components.css
  assets/
    projects/
    profile/
```

Adapt this to the actual codebase; it is a suggested organization, not a
mandate to create unnecessary abstractions.

### Quality requirements

-   Good Lighthouse performance, accessibility, SEO, and best-practice
    scores.
-   Correct page title, description, canonical URL, Open Graph metadata,
    and favicon.
-   Sitemap and robots configuration if appropriate.
-   Keyboard-accessible navigation and visible focus states.
-   Descriptive alt text for meaningful images.
-   Proper form labels and error messages.
-   No console errors or broken links.
-   Optimized images and lazy loading below the fold.
-   Avoid layout shifts and excessive JavaScript.
-   Add a 404 page.
-   Add analytics only if there is a real need and privacy implications
    are understood.
-   Test on mobile and desktop before deployment.

------------------------------------------------------------------------

## 9. Content and credibility rules

These rules are mandatory:

1.  Never invent work experience, dates, users, customers, performance
    metrics, testimonials, or production usage.
2.  Clearly distinguish completed projects, prototypes, experiments, and
    planned projects.
3.  Do not list a project as live unless the link works.
4.  Do not display a GitHub link if the repository is private, empty, or
    unrelated.
5.  Do not publish internal company code or confidential information.
6.  Do not expose API keys, `.env` files, private endpoints, or personal
    data.
7.  Use real screenshots from the actual application.
8.  Keep copy specific. Replace generic claims with concrete features
    and engineering decisions.
9.  Use the same professional identity and links consistently across the
    portfolio, CV, GitHub, and LinkedIn.
10. Make it easy to contact me without forcing visitors through a long
    form.

------------------------------------------------------------------------

## 10. Implementation phases

### Phase 0 --- Audit

-   Inspect all current pages, components, styles, assets, routes, and
    backend behavior.
-   Identify which content is accurate and reusable.
-   Check all external links and deployed URLs.
-   Check repository for accidentally committed secrets; never print or
    copy secret values into logs.
-   Produce a short audit summary before major changes.

### Phase 1 --- Foundation

-   Establish design tokens, typography, layout primitives, and
    responsive breakpoints.
-   Set up the new page structure.
-   Implement accessible navigation and footer.
-   Remove unused visual dependencies only after confirming they are no
    longer referenced.

### Phase 2 --- Core content

-   Implement the hero, selected work, technical focus, experience,
    about, and contact sections.
-   Add SnapStudy AI and Inks & Echoes as the first case studies.
-   Add accurate source/demo links and real screenshots.

### Phase 3 --- Polish

-   Add subtle motion and optional theme toggle.
-   Improve SEO, metadata, loading behavior, and accessibility.
-   Test responsive layouts, keyboard navigation, forms, and all links.

### Phase 4 --- New project publishing

-   Add new projects only after they have a working MVP and credible
    documentation.
-   Update project data rather than redesigning the site for every new
    entry.
-   Publish architecture diagrams, demo clips, tests, and build notes.

------------------------------------------------------------------------

## 11. Acceptance checklist

### Design

-   [ ] The new site looks and feels distinct from the old portfolio.
-   [ ] The design is coherent, restrained, and recognizable.
-   [ ] No unnecessary 3D or decorative effects.
-   [ ] Typography, spacing, and layout are consistent.
-   [ ] Mobile and desktop layouts are both intentional.

### Content

-   [ ] The first screen communicates role, focus, and next action.
-   [ ] SnapStudy AI is the featured project.
-   [ ] Inks & Echoes is presented accurately.
-   [ ] HIIT PLC and Blueprints experience are described correctly.
-   [ ] Completed, in-progress, and planned work are clearly
    distinguished.
-   [ ] No fabricated metrics or claims.

### Engineering

-   [ ] Components and content data are maintainable.
-   [ ] No secrets are exposed.
-   [ ] Contact flow works or a direct email link is provided.
-   [ ] No broken links or console errors.
-   [ ] Keyboard navigation and reduced-motion preferences work.
-   [ ] Images are optimized.
-   [ ] Build and deployment succeed.

### Recruiter experience

-   [ ] CV is easy to find.
-   [ ] GitHub and LinkedIn are visible.
-   [ ] Project case studies explain my actual contribution.
-   [ ] Contact is easy and direct.
-   [ ] The site loads quickly and reads well on a phone.

------------------------------------------------------------------------

## 12. Instructions to Codex

Treat this document as the product brief.

1.  Start by auditing the current repository. Do not immediately
    overwrite the app.
2.  Summarize the existing implementation, reusable assets, content
    gaps, and technical risks.
3.  Propose the new visual direction and component architecture in a
    concise plan.
4.  Implement the redesign in small, reviewable steps.
5.  Preserve verified content and working functionality; remove obsolete
    design elements where appropriate.
6.  Ask before inventing or publishing missing personal details, dates,
    contact information, or project claims.
7.  Use placeholder content only when clearly marked for my review.
8.  Do not build the future AI projects inside the portfolio repository.
    The portfolio should link to separate project repositories when
    those projects exist.
9.  Run the production build and fix errors.
10. Finish with a summary of changed files, design decisions, remaining
    placeholders, and verification results.

**The goal is not to make the portfolio louder. The goal is to make the
work, engineering judgment, and professional direction unmistakably
clear.**

------------------------------------------------------------------------

## 13. Mandatory Codex execution protocol — incremental rebuild

This section overrides any interpretation that the redesign should be
implemented in one large pass. Work in small, reviewable batches. Do not
skip ahead, combine batches, or make unrelated changes.

### Branch and safety rules

1. The existing redesign PR is not approved for merging. Do not merge it,
   close it, or continue building on its branch.
2. Start a new branch named `portfolio-rebuild-v2` directly from the
   repository's current `main` branch. Confirm the branch base before
   editing. The existing `portfolio-refresh` branch and PR #1 must remain
   untouched.
3. Keep all work isolated on `portfolio-rebuild-v2`. Never push directly
   to `main`.
4. Do not delete the existing implementation until the audit is complete
   and the replacement plan is agreed.
5. Do not make speculative changes to deployment settings, environment
   variables, secrets, DNS, or production configuration.
6. Commit each completed batch separately with a clear commit message.
7. After each batch, report: what changed, important files changed,
   build/test results, known issues, and the next proposed batch. Then
   STOP and wait for approval before proceeding.

### Batch 0 — Repository audit only (no implementation)

- Inspect the full repository, including all routes, components, styles,
  assets, project data, package scripts, backend/contact implementation,
  deployment configuration, and existing tests.
- Identify reusable assets and verified content.
- Identify obsolete dependencies and risky or broken functionality.
- Verify project links and current live URLs where possible.
- Do not print secret values or copy them into reports.
- Do not change application files in this batch.
- Deliver a concise audit report and a proposed file/component structure.
- STOP for approval.

### Batch 1 — New foundation and shell

After approval of Batch 0:
- Set up the new maintainable application structure and design tokens.
- Implement global typography, spacing, color, responsive containers,
  buttons, links, focus states, header/navigation, and footer.
- Build a minimal home-page shell using the new design system.
- Remove or replace old dependencies only when confirmed unused.
- Keep the app runnable and deployable.
- Run the production build and available tests.
- Commit this batch, report results, and STOP for approval.

### Batch 2 — Hero and page composition

After approval of Batch 1:
- Implement the complete hero and the overall home-page section order.
- Ensure the first viewport clearly communicates name, role, focus,
  location, and primary actions.
- Implement responsive layouts at approximately 360px, 768px, 1024px,
  and desktop widths.
- Use restrained motion only; respect reduced-motion preferences.
- Do not add unverified claims or fake availability.
- Run build/tests, commit, report, and STOP for approval.

### Batch 3 — Selected work and case studies

After approval of Batch 2:
- Create structured project data separate from presentation components.
- Feature SnapStudy AI first and Inks & Echoes second.
- Clearly label project status and distinguish implemented features
  from prototype or planned features.
- Use real project screenshots and verified repository/demo links only.
- Review secondary projects and omit weak, broken, duplicated, or
  tutorial-only entries from the main showcase.
- Add useful case-study detail views only where they add substance.
- Run build/tests and verify every displayed link; commit, report, STOP.

### Batch 4 — Technical focus, experience, and about

After approval of Batch 3:
- Add a technical-focus section grouped by real engineering use cases.
- Add factual HIIT PLC experience: May–October 2025, software
  development lifecycle exposure, PostgreSQL schema normalization and
  internal reporting structures, migration documentation, Git, Postman,
  and Python utilities/automation scripts.
- Describe Blueprints only as data entry and data organization. Do not
  describe it as AI evaluation, transcription, or annotation.
- Include Halden AI only as a separate experience entry and only if its
  dates, title, description, and claims are verified from existing
  source material. Do not merge it with Blueprints.
- Present LASU Computer Science accurately; do not call the user a
  current final-year student. Do not invent graduation/certificate dates.
- Keep skills honest and distinguish hands-on tools from learning areas.
- Run build/tests, commit, report, and STOP for approval.

### Batch 5 — Contact, navigation, and functional behavior

After approval of Batch 4:
- Inspect the existing contact backend before reusing it.
- A contact form is allowed only if the end-to-end delivery path works,
  validates input, handles errors, protects secrets, and provides clear
  success/failure feedback.
- If a reliable backend cannot be verified, remove the nonfunctional
  form and provide a direct `mailto:` contact action instead.
- Verify email, GitHub, LinkedIn, CV, navigation, project links, and 404
  behavior. Do not invent or silently alter personal contact details.
- Run build/tests and functional checks, commit, report, STOP.

### Batch 6 — Quality, accessibility, and release readiness

After approval of Batch 5:
- Check responsive behavior, keyboard navigation, visible focus,
  semantic headings, labels, alt text, contrast, reduced motion,
  loading states, image optimization, and layout shifts.
- Check browser console and network errors.
- Check SEO metadata, social preview metadata, favicon, and canonical
  URL where appropriate.
- Run a clean production install/build using the repository's package
  manager and lockfile. Do not suppress lint errors or set CI=false to
  conceal warnings.
- Verify the Vercel preview deployment and document any limitations.
- Commit fixes, report all checks and remaining issues, and STOP.

### Completion rules

- Do not merge any pull request. The owner will review the preview and
  decide whether to merge.
- Do not begin the five future AI projects in this portfolio repository.
  They are separate project ideas, not portfolio features to fabricate.
- Do not publish planned projects as completed work. A future-project
  teaser is optional and must be clearly labelled as exploration/planned.
- Do not claim a batch is complete unless its build and checks were run.
- At the end of each batch, provide the commit hash and changed-file
  summary so the work is easy to review or revert.

### First instruction to Codex

Read this entire Markdown brief before doing anything. Then execute
**Batch 0 only** on a new branch created from `main`. Do not implement
or edit application files yet. Return the audit report and proposed
architecture, then wait for explicit approval to start Batch 1.

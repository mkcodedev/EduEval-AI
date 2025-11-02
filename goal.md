# EduEval AI – Project Goals and End-to-End Plan

A concise, living roadmap for building the AI-based exam evaluation SaaS.  
It explains the vision, features, what’s already built, and what remains until launch and beyond.

---

## 🎯 Vision

Make grading of subjective exam PDFs effortless and accurate for universities and exam-conducting organizations.  
Teachers upload answer sheets, AI evaluates and drafts feedback, and humans approve—delivering fast, fair, auditable results.

---

## 🧭 Core Objectives

- Reduce manual grading time by 70–90% while keeping human oversight.  
- Provide an admin-grade platform with organization management, analytics, and billing.  
- Ensure privacy, auditability, role-based access, and secure storage.  
- Make onboarding frictionless: sign up, create organization, start evaluating within minutes.

---

## 👥 Primary Personas

- **Admin:** Runs the platform; manages organizations, users, billing, and system health.  
- **Organization Admin:** Sets up their institution; manages teachers/students; monitors results.  
- **Teacher:** Uploads/evaluates papers; verifies AI suggestions; gives final scores.  
- **Student:** Views results and feedback (optional future scope).

---

## ⚙️ Tech Stack

### 🧱 Frontend
- **Framework:** React + Vite  
- **Styling:** Tailwind CSS  
- **Routing:** React Router DOM  
- **State Management:** Context API (with custom AuthContext)  
- **Build Tools:** ESLint, Prettier, Vite  
- **Deployment:** Vercel / Netlify (MVP)

### ⚙️ Backend / BaaS
- **Platform:** Supabase (PostgreSQL + Auth + Realtime + Storage)  
- **Auth:** Supabase Auth (email/password, OAuth ready)  
- **Database:** PostgreSQL with RLS and triggers  
- **Edge Functions:** Supabase Functions for secure backend logic  
- **Realtime:** Supabase Realtime for auto-refreshing orgs/users  

### 🤖 AI / Evaluation Layer (Phase-2)
- **OCR:** Tesseract.js / AWS Textract / Google Vision API (evaluation TBD)  
- **LLM / Scoring Models:** OpenAI GPT-4 / Claude / Local fine-tuned models  
- **Prompt & Feedback Engine:** Node-based microservice pipeline  
- **Queue Management:** Supabase Functions + Serverless cron for job polling  

### 🧩 Infrastructure & DevOps
- **Version Control:** Git + GitHub  
- **CI/CD:** GitHub Actions (deploy + test workflows)  
- **Monitoring:** Logflare / Sentry / Supabase Observability  
- **Secrets Management:** Supabase + GitHub Actions secrets  
- **Environment Management:** `.env` files + Supabase Project Config  

### 🧮 Future Integrations
- **Billing:** Stripe Subscription API  
- **Email / Notifications:** Resend or SendGrid  
- **AI Model Hosting:** Hugging Face / Replicate / OpenAI APIs  
- **Analytics:** PostHog / Supabase Analytics  

---

## 🚀 MVP Feature Set

- Authentication and profiles (email/password, optional OAuth)  
- Role-based routing and protected areas (admin, organization, teacher, student)  
- Organization management (list, view, manage); realtime updates  
- User oversight (list profiles; roles, organizations; realtime updates)  
- Upload PDFs to private storage; secure access rules  
- Basic evaluations pipeline placeholder with data model for future AI integration  
- Admin dashboard with metrics placeholders and quick actions  

---

## 🔁 Phase-2+ Feature Set (Post-MVP)

- End-to-end AI evaluation pipeline: OCR → Question mapping → Answer scoring → Feedback  
- Teacher review workspace (accept/adjust scores, annotate PDFs, rubric checklists)  
- Reports and exports (CSV/PDF), organization-level analytics  
- Billing and subscriptions (Stripe), usage metering, quotas  
- Invitations, email templates, passwordless magic links  
- Multi-organization isolation hardening and activity audit trails  
- System health dashboard with alerts  

---

## 🧠 Current Architecture (what’s in the repo)

- **Frontend:** React + Vite + Tailwind (`src/` and configs)  
- **State & Auth:** Supabase Auth via `src/contexts/AuthContext.jsx`, role-based `ProtectedRoute`  
- **Backend (BaaS):** Supabase Postgres, RLS policies, Realtime, Storage  
- **Data Access:** `src/lib/*` services (supabase client, orgs, evaluations, storage, user profiles)  
- **Pages:** Authentication portal, Organization dashboard, Admin Control Center with tabs  
- **Tooling:** Build via Vite, ESLint config, seed script for Supabase  

---

## 🗂️ Data Model (Supabase)

| Table | Description |
|--------|--------------|
| **profiles** | user metadata (id, email, role, organization, names, etc.) |
| **organizations** | institutions with type, contact fields, subscription tier, status |
| **evaluations** | records of uploaded exams; status, scores, feedback JSON, references |
| **evaluation_comments** | teacher comments per evaluation |
| **Storage bucket** | `exam-pdfs` (private) with RLS rules |
| **Triggers** | profile auto-create on new auth user; `updated_at` maintenance |

---

## 🔐 Security & RLS (key points)

- **Profiles:** users can read/update/insert their own rows; admins can read all.  
- **Organizations:**  
  - Authenticated users can `SELECT` (for listings)  
  - Admins can manage all (insert/update/delete)  
  - Org/Admin users can insert their own org row (auto-create on first sign-in)  
- **Storage:** users can access only their own files; admins can manage all.  

---

## ⚡ Realtime

Realtime is enabled (via SQL publication) on `public.organizations` and `public.profiles`  
so Admin/User lists auto-refresh automatically.

---

## ✅ What’s Already Built (Done)

- Supabase schema, triggers, and RLS policies  
- Supabase client integration  
- Auth context with session and profile sync  
- Organization service with CRUD + realtime  
- Admin Control Center with tables and search  
- Evaluation service scaffolding  
- Storage upload/download helpers  
- Seed script and data  
- Edge function guide for secure user creation  

---

## 🧩 What Remains for MVP

- Organization manage forms (full CRUD)  
- Teacher review UI (basic evaluation + manual scoring)  
- Minimal AI stub (upload → queue → status → manual entry)  
- Reports page (CSV export)  
- Metrics wiring for admin dashboard  
- Hardening: 403/401 UX, error boundaries, audit logging  

---

## 🚧 Post-MVP Roadmap

- Full AI stack (OCR + scoring + rubric + feedback)  
- PDF annotator and side-by-side rubric review  
- Billing, subscription plans, and metering  
- Invitations/roles per organization, SSO  
- Student portal for results and appeals  
- Observability dashboards and tracing  

---

## 📊 Success Metrics

- ⏱ Evaluation time reduced by **70%+**  
- 🎓 Teacher satisfaction (CSAT) ≥ **4.5/5**  
- 🧩 Data security: **Zero major incidents**  
- 💰 Free → Paid conversion ≥ **15%** for active orgs  

---

## 🧾 Launch Checklist (MVP)

- [ ] Review all RLS policies  
- [ ] Verify E2E flow: sign-up → org auto-create → upload → review → report export  
- [ ] Stabilize admin org/user CRUD  
- [ ] Add storage quotas and file validation  
- [ ] Backup, audit log, and error notifications ready  
- [ ] Add pricing and upgrade flow  
- [ ] Write documentation (onboarding, FAQ, support)  

---

**EduEval AI** – The foundation of next-generation AI-powered academic evaluation.  
Keep this file updated after every major milestone.

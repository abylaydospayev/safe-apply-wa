# SafeApply – Privacy‑First Immigration & Benefits Assistant

SafeApply is a Next.js web app designed to help immigrants in Washington State understand eligibility for public benefits and prepare key USCIS forms (starting with **Form I‑765 – Application for Employment Authorization**) in a **privacy‑first, pro se** way. No accounts, no backend storage of PII: all sensitive data stays in the browser and is written directly into a fillable PDF you can download, print, and mail.

---

## Features

- **Hub & Spokes UX**
  - **Home page (`/`)** with a clear value prop (“Built by immigrants, for immigrants”) and a focused fork:
    - 🔴 **Find Benefits** (`/screener`) – simple 5‑question eligibility checker for SNAP, Apple Health, etc.
    - 🔵 **Prepare Forms** (`/forms`) – dashboard for immigration‑related forms (I‑765, I‑912, AR‑11, G‑639).

- **Survival Track – Benefits Screener (`/screener`)**
  - 5‑question, mobile‑friendly wizard using `FormInput` and `SelectionCard` components.
  - Real‑time eligibility logic via `src/services/eligibility/eligibility.ts`.
  - Results panel with “You likely qualify…” summary, per‑program cards, and a **Cheat Sheet** modal (`GuideModal`) with step‑by‑step instructions and immigration safety disclaimers.
  - **Anonymous analytics** via Supabase (`src/lib/db.ts`, `src/app/api/analytics/log/route.ts`) to track how many families are helped, without storing PII (no names, SSN, DOB, etc.).

- **Status Track – Form Assistant (`/forms/i765`)**
  - “Scrivener” style I‑765 assistant: helps users type their answers into the official **I‑765 fillable PDF** (`public/forms/i-765-flat-smart-comb.pdf`).
  - **Client‑side PDF filling** via [`pdf-lib`](https://github.com/Hopding/pdf-lib), using `src/services/pdf/pdfFiller.ts`.
  - Coordinates mapped with a custom **Precision Mapper** tool (`/dev/mapper`) to draw text exactly into each box (including comb fields).
  - **Auto‑save to `localStorage`** via `useLocalStorage` hook; `SaveStatus` component shows “Saving…” / “Saved to device”.
  - **Input masking** for A‑Number, SSN, and date fields via `MaskedInput` component.
  - **Review mode** (`ReviewPage` + `ReviewCard`) so users can double‑check critical info (name, A‑Number, SSN, address, DOB, eligibility category) before generating the PDF.
  - **PDF preview & download** with a single “Ver y descargar el PDF I‑765” / “Preview & Download I‑765 PDF” button.

- **Contextual “Visual Helper” Tooltips**
  - `Tooltip` component provides **text‑only, safe explanations** for confusing fields:
    - A‑Number
    - I‑94 Number
    - Passport Number
    - Social Security Number
    - Eligibility Category

- **Design System**
  - `FormInput` – accessible, consistent input component with label, helper text, and error states.
  - `SelectionCard` – large, thumb‑friendly cards for “choose one” options (e.g., reason for applying, gender, marital status).
  - `ActionBar` – sticky mobile footer for primary actions (Back / Next / Download).
  - Global typography & color tokens in `src/app/globals.css` for **high contrast and readability** (e.g., `text-slate-900`, `placeholder-gray-400`).

- **Multilingual UI (Critical + High‑priority languages)**
  - Centralized translations in `src/locales/*.ts`, typed via `Dictionary` from `src/locales/en.ts`.
  - **Supported languages** (via `LanguageSelector` + `useLanguage`):
    - English (`en`)
    - Español / Spanish (`es`)
    - 中文 / Chinese (`zh`)
    - हिन्दी / Hindi (`hi`)
    - 한국어 / Korean (`ko`)
    - Tiếng Việt / Vietnamese (`vi`)
    - العربية / Arabic (`ar`)
    - Русский / Russian (`ru`)
  - All high‑visibility strings (home hero, `/screener`, `/forms`, I‑765 titles/disclaimers, many labels) are localized; any missing keys safely fall back to English to match official USCIS wording.

- **Privacy‑by‑Design**
  - No user accounts; no server‑side storage of PII.
  - All form data lives in the browser (`localStorage`) and is written directly into the PDF.
  - Supabase is used **only for anonymous usage analytics** (e.g., “families helped this week”), with no names/SSN/DOB stored.

---

## Tech Stack

- **Frontend**
  - [Next.js](https://nextjs.org/) (App Router, React 18)
  - TypeScript
  - [Tailwind CSS](https://tailwindcss.com/)
  - [`react-pdf`](https://github.com/wojtekmaj/react-pdf) for PDF preview
  - Custom hooks (`useLocalStorage`, `useFormValidation`)

- **PDF Generation**
  - [`pdf-lib`](https://github.com/Hopding/pdf-lib) – draws text into a pre‑flattened, comb‑enabled USCIS I‑765 PDF (`public/forms/i-765-flat-smart-comb.pdf`).

- **Backend / Analytics**
  - [Supabase](https://supabase.com/) (PostgreSQL + REST API) via `@supabase/supabase-js`
  - `src/app/api/analytics/` – logs anonymous “screening completed” events for aggregate reporting.

---

## Getting Started

### Prerequisites

- Node.js **18+**
- npm or yarn
- A Supabase project (for anonymous analytics)

### 1. Install dependencies

```bash
cd safe-apply-wa
npm install
```

### 2. Configure environment variables

Create a `.env.local` file in `safe-apply-wa/` with your Supabase credentials:

```bash
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
SUPABASE_URL=your_supabase_url
```

> Note: The service role key is only used server‑side (e.g., in API routes). Never expose it in client code.

Make sure your Supabase project has the `screenings` table created as described in `src/lib/db.ts` (or in your SQL migrations):

```sql
create extension if not exists pgcrypto;

create table if not exists public.screenings (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  zip_code text,
  household_size int not null,
  income_bracket text not null,
  eligible_programs text[] not null
);
```

### 3. Run the app locally

```bash
npm run dev
```

Then open `http://localhost:3000` in your browser.

---

## Development Notes

- Key source directories:
  - `src/app/` – Next.js routes (`/`, `/screener`, `/forms`, `/forms/i765`, `/dev/mapper`, API routes).
  - `src/components/` – shared UI, form components, and helper modals.
  - `src/services/` – `pdf/` (PDF filler + mapper) and `eligibility/` logic.
  - `src/locales/` – localization dictionaries + `useLanguage` hook.
  - `public/` – static assets (`forms/i-765-flat-smart-comb.pdf`, images, etc.).
- Linting:
  - ESLint is configured via `src/.eslintrc` / Next.js defaults.
  - Run `npx next lint` or `npm run lint` to check for issues.

---

## Deploying to GitHub & Vercel

1. **Initialize git (if not already):**

   ```bash
   cd safe-apply-wa
   git init
   git add .
   git commit -m "Initial commit: SafeApply MVP"
   ```

2. **Create a GitHub repository:**

   - Go to GitHub → “New repository”.
   - Name it, e.g. `safe-apply-wa`.
   - Don’t add a README/License there if you’ve already added them locally.
   - Copy the repo’s **HTTPS** URL, e.g. `https://github.com/your-username/safe-apply-wa.git`.

3. **Add remote & push:**

   ```bash
   git remote add origin https://github.com/<YOUR_GITHUB_USERNAME>/safe-apply-wa.git
   git branch -M main
   git push -u origin main
   ```

4. **Deploy with Vercel (recommended)**

   - Go to [vercel.com](https://vercel.com), import your GitHub repo.
   - Set environment variables in Vercel dashboard (same as `.env.local`).
   - Deploy; Vercel will detect Next.js and build automatically.

---

## Notes / Roadmap

- Add more granular translations (all I‑765 field labels, helper text, and review copy) for all languages.
- Wire up additional forms (I‑912, AR‑11, G‑639) using the existing `pdfFiller` patterns.
- Consider adding:
  - “Download draft for review” PDF with a **DRAFT** watermark.
  - Simple volunteer translator contribution page (`/volunteer`).
  - Optional email export of filled data (while preserving the no‑backend PII principle, e.g. via client‑side generation).

---

## License

TBD – add your preferred license (e.g., MIT) here.

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

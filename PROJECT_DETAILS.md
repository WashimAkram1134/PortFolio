# Washim Akram's Portfolio Project

## Project Overview
This project is a modern, responsive, and dynamic personal portfolio built for **Washim Akram**, an AI/ML Engineer and Software Engineer. It showcases your skills, featured projects, research publications, and live GitHub statistics in a sleek, interactive user interface.

## What We Currently Use (Tech Stack & Tools)

### Core Technologies
- **Next.js (App Router):** The React framework used for routing, Server-Side Rendering (SSR), and organizing the application structure (`src/app`).
- **React 19:** Utilizing the latest React features and hooks for building interactive UI components.
- **TypeScript:** Ensuring type safety, better developer experience, and catching errors early in development.

### UI & Styling
- **Vanilla CSS / CSS Modules:** Custom-built styling (`globals.css`, `page.module.css`) for maximum flexibility, control, and performance without the overhead of heavy CSS frameworks.
- **Framer Motion:** Used for declarative, smooth, and professional micro-animations (like fade-ups and viewport transitions on scroll).
- **Lucide React:** A clean, customizable icon library used extensively throughout the portfolio (e.g., `Cpu`, `Globe`, `BrainCircuit`).
- **react-github-calendar:** Integrated for real-time visualization of your GitHub contribution graph directly on the frontend.

### Backend & Database
- **Supabase (PostgreSQL):** The database backend for dynamically storing and retrieving your portfolio data. You have defined SQL schemas for:
  - `skills`: Categorized into Roles and Technologies.
  - `projects`: Contains metadata like title, description, tech stack, image URL, and live links.
  - `research_publications`: Tracks research papers, their status, technical stack, and performance metrics.
- **@supabase/supabase-js:** The official client used in Next.js Server Components to fetch data asynchronously.

### Current Architecture & Data Flow
- **Server Components:** `src/app/page.tsx` acts as a server component that fetches data directly from Supabase before rendering the client UI.
- **Fallback Mechanism:** The application is resilient. It gracefully falls back to local data (`src/lib/data.ts`) if the Supabase connection fails or if the remote tables haven't been populated yet.

---

## What We Will Use (Future Roadmap & Plans)

Based on the project's foundation and best practices for modern web apps, here is what we can/will implement in the future:

### Enhanced Backend Integration
- **Admin Dashboard:** We can build an authenticated admin interface using **Supabase Auth** to seamlessly add, edit, or delete projects and skills without touching the source code.
- **PostgreSQL Triggers & Storage:** Using Supabase Storage to host project images and resumes rather than storing them in the local `/public` folder.

### Deployment & CI/CD
- **Vercel Deployments:** As a Next.js project, it is highly recommended to deploy this on **Vercel**. This will give you integrated CI/CD, automatic builds, and preview environments on every Git push.

### Performance & SEO
- **Next.js Image Optimization:** Continuing to leverage the `<Image />` component to serve optimized images in WebP/AVIF formats, significantly reducing load times.
- **SEO Enhancements:** Implementing dynamic `metadata` in Next.js for better search engine visibility (Google) and Open Graph tags for rich previews when sharing the link on LinkedIn or Twitter.

### Advanced Features
- **Dynamic Blogs / Articles:** We can expand the database to include a `blogs` table, allowing you to write and publish articles sharing your insights on AI, ML, and software engineering.
- **Interactive 3D Elements:** Potential future integration with **Three.js** or **React Three Fiber** for a more immersive experience tailored to an AI Engineer's portfolio.
- **Web Analytics:** Integration of **Vercel Analytics** or Google Analytics to track visitor demographics, clicks, and page views to see how recruiters interact with your site.

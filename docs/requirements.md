# Product Requirements Document
## VibeBraco CMS - Lightweight Content Management System

**Version:** 1.0  
**Date:** October 7, 2025  
**Project Goal:** Build a working CMS MVP autonomously using Claude Code

---

## Executive Summary

Build VibeBraco - a lightweight, modern content management system inspired by Umbraco CMS. The system allows users to create, edit, and manage web content through an intuitive admin interface with that special "vibe" of AI-driven development.

**Success Criteria:**
- ✅ Create, edit, publish, and delete content pages
- ✅ Upload and manage media files
- ✅ Secure admin authentication
- ✅ Working public frontend
- ✅ Deployable to production

---

## Technology Stack

| Component | Technology | Why |
|-----------|-----------|-----|
| Framework | Next.js 14 (App Router) | Full-stack, great DX, easy deployment |
| Language | TypeScript | Type safety |
| Database | SQLite + Prisma | Zero-config, perfect for MVP |
| Auth | NextAuth.js | Industry standard |
| Editor | TipTap | Modern rich text editor |
| UI | shadcn/ui + Tailwind | Beautiful, customizable components |
| Validation | Zod | Type-safe validation |

---

## Core Features

### 1. Content Management
**Pages Table Schema:**
```typescript
{
  id: string (cuid)
  title: string
  slug: string (unique, url-friendly)
  content: string (HTML from rich text editor)
  status: 'draft' | 'published'
  authorId: string
  createdAt: DateTime
  updatedAt: DateTime
  publishedAt: DateTime?
}
```

**Requirements:**
- Create new pages with title, slug, and rich text content
- Edit existing pages
- Delete pages (with confirmation)
- Publish/unpublish pages
- List all pages with status indicators
- Slug validation: lowercase, alphanumeric, hyphens only

### 2. Media Management
**Media Table Schema:**
```typescript
{
  id: string (cuid)
  filename: string (original)
  filepath: string (/uploads/xyz.jpg)
  filesize: number (bytes)
  mimetype: string (image/jpeg, etc.)
  alt: string? (accessibility)
  uploadedBy: string
  createdAt: DateTime
}
```

**Requirements:**
- Upload images (JPEG, PNG, GIF, WebP)
- Max file size: 5MB
- Store in `/public/uploads/`
- Display media grid with thumbnails
- Delete media files
- Insert media into page content

### 3. Authentication
**Users Table Schema:**
```typescript
{
  id: string (cuid)
  email: string (unique)
  username: string (unique)
  password: string (bcrypt hashed)
  name: string?
  createdAt: DateTime
  updatedAt: DateTime
}
```

**Requirements:**
- Login page with email/password
- Session-based authentication
- Protect all `/admin/*` routes
- Logout functionality
- Seed admin user: admin@example.com / admin123

### 4. Admin Interface
**Routes:**
```
/admin/dashboard          - Stats overview
/admin/content            - List all pages
/admin/content/new        - Create page
/admin/content/[id]       - Edit page
/admin/media              - Media manager
/login                    - Login page
```

**Features:**
- Clean sidebar navigation
- Dashboard with page/media counts
- Content list with status badges
- Rich text editor with toolbar (bold, italic, headings, lists, links, images)
- Media grid with upload dropzone
- Success/error toast notifications

### 5. Public Frontend
**Routes:**
```
/                    - Home page
/[slug]              - Dynamic page render
```

**Requirements:**
- Render published pages only
- Display page title and formatted content
- Show images from content
- 404 page for invalid slugs
- Clean, responsive design

---

## Implementation Plan

### Phase 1: Project Setup
```bash
npx create-next-app@latest umbraco-cms --typescript --tailwind --app
cd umbraco-cms
npm install prisma @prisma/client next-auth bcryptjs zod react-hook-form @hookform/resolvers
npm install -D @types/bcryptjs
npx shadcn-ui@latest init
npx shadcn-ui@latest add button input label textarea card table badge
```

**Setup Prisma:**
```bash
npx prisma init --datasource-provider sqlite
```

### Phase 2: Database Schema
Create complete Prisma schema with User, Session, Page, and Media models.

### Phase 3: Authentication
- Set up NextAuth.js with credentials provider
- Create login page
- Add middleware to protect admin routes
- Create seed script for admin user

### Phase 4: Page Management
- Create page CRUD API routes
- Build admin content list page
- Build page editor with TipTap
- Implement publish/unpublish

### Phase 5: Media Management
- Create media upload API route
- Build media grid component
- Add file upload handling
- Integrate media into page editor

### Phase 6: Public Frontend
- Create dynamic page route
- Render published pages
- Style with Tailwind
- Add 404 page

### Phase 7: Polish
- Add loading states
- Error handling
- Form validation
- UI improvements
- README documentation

---

## API Routes Specification

### Authentication
```typescript
POST /api/auth/[...nextauth]  // NextAuth handler
GET  /api/auth/session        // Get current session
```

### Pages
```typescript
GET    /api/pages              // List all pages
POST   /api/pages              // Create page
GET    /api/pages/[id]         // Get page by ID
PUT    /api/pages/[id]         // Update page
DELETE /api/pages/[id]         // Delete page
PATCH  /api/pages/[id]/publish // Publish page
```

### Media
```typescript
GET    /api/media              // List all media
POST   /api/media              // Upload media (multipart/form-data)
DELETE /api/media/[id]         // Delete media
```

---

## Security Requirements

**Must Implement:**
- ✅ Password hashing with bcrypt (12 rounds)
- ✅ httpOnly, secure, sameSite cookies for sessions
- ✅ Middleware to protect admin routes
- ✅ File type validation (MIME type)
- ✅ File size limits (5MB)
- ✅ Sanitize filenames
- ✅ Validate and sanitize user input (Zod)
- ✅ XSS protection (React auto-escaping + DOMPurify for HTML)

---

## File Structure

```
/app
  /(admin)
    /layout.tsx           # Auth-protected layout
    /dashboard/page.tsx
    /content/page.tsx
    /content/new/page.tsx
    /content/[id]/page.tsx
    /media/page.tsx
  /login/page.tsx
  /[slug]/page.tsx        # Public pages
  /page.tsx               # Home
  /api
    /auth/[...nextauth]/route.ts
    /pages/route.ts
    /pages/[id]/route.ts
    /media/route.ts
/components
  /ui/                    # shadcn components
  /admin/
    /page-editor.tsx
    /media-grid.tsx
    /navbar.tsx
/lib
  /prisma.ts
  /auth.ts
  /validations.ts
/prisma
  /schema.prisma
  /seed.ts
/public
  /uploads/               # Media storage
```

---

## Validation Schemas (Zod)

```typescript
// Page validation
const createPageSchema = z.object({
  title: z.string().min(1).max(200),
  slug: z.string().min(1).max(100).regex(/^[a-z0-9-]+$/),
  content: z.string().optional(),
  status: z.enum(['draft', 'published']).default('draft')
})

// Media validation
const uploadMediaSchema = z.object({
  file: z.custom<File>(val => val instanceof File),
  alt: z.string().max(200).optional()
})
```

---

## Environment Variables

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
```

---

## Testing Checklist

**Before considering MVP complete:**
- [ ] Can create a new page with title, slug, and content
- [ ] Can edit an existing page
- [ ] Can delete a page
- [ ] Can publish/unpublish pages
- [ ] Published pages appear on frontend at /[slug]
- [ ] Draft pages do NOT appear on frontend
- [ ] Can upload an image (< 5MB)
- [ ] Uploaded images appear in media grid
- [ ] Can delete media
- [ ] Can insert media into page content
- [ ] Can login with admin credentials
- [ ] Cannot access /admin routes without login
- [ ] Can logout
- [ ] Session persists on page refresh
- [ ] Invalid slugs show 404 page
- [ ] Forms show validation errors
- [ ] No console errors on any page
- [ ] App builds successfully (`npm run build`)
- [ ] App runs in production mode (`npm run start`)

---

## Deployment Guide

**Option 1: Railway (Recommended for MVP)**
- Supports SQLite + filesystem storage
- Simple deployment
- Free tier available

**Option 2: Render**
- Similar to Railway
- Good free tier

**Option 3: Vercel**
- Need to switch to Vercel Postgres (no SQLite)
- Use Vercel Blob for file storage
- More complex for MVP

**Recommended:** Start with Railway for simplicity, migrate to Vercel later if needed.

---

## Out of Scope (Post-MVP)

- Custom content types
- Version history
- User roles/permissions
- Multi-language
- SEO fields
- Content scheduling
- Headless API
- Media folders
- Video support
- Content search

---

## Success Definition

**MVP is complete when:**
1. A user can log in to the admin panel
2. Create a page with text and images
3. Publish the page
4. View the published page on the public site
5. Upload and manage media files
6. The app can be deployed without errors
7. Code is clean and follows TypeScript best practices

**That's it. Keep it simple. Build it working.**
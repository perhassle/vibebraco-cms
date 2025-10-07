# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

VibeBraco CMS is a lightweight, modern content management system built with Next.js 14, inspired by Umbraco CMS. The goal is to create an AI-driven CMS with an intuitive admin interface for creating, editing, and managing web content.

## Technology Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Database**: SQLite + Prisma ORM
- **Authentication**: NextAuth.js (credentials provider)
- **Rich Text Editor**: TipTap
- **UI Components**: shadcn/ui + Tailwind CSS
- **Validation**: Zod

## Development Commands

### Project Setup (First Time)
```bash
# Install dependencies
npm install

# Initialize Prisma and run migrations
npx prisma migrate dev --name init

# Seed database with admin user and sample content
npm run db:seed

# Start development server
npm run dev
```

### Common Development Tasks
```bash
# Development server (runs on http://localhost:3000)
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Database commands
npm run db:migrate    # Create new migration
npm run db:seed       # Seed database
npm run db:studio     # Open Prisma Studio
npm run db:reset      # Reset database and reseed
```

### Default Admin Credentials
- Email: `admin@example.com`
- Password: `admin123`

## Architecture Overview

### Route Structure

**Admin Routes** (protected by NextAuth middleware):
- `/admin/dashboard` - Stats overview
- `/admin/content` - List all pages
- `/admin/content/new` - Create new page
- `/admin/content/[id]` - Edit existing page
- `/admin/media` - Media manager

**Public Routes**:
- `/` - Home page
- `/[slug]` - Dynamic page rendering (published pages only)
- `/login` - Authentication page

**API Routes**:
- `/api/auth/[...nextauth]` - NextAuth handlers
- `/api/pages` - CRUD operations for pages
- `/api/pages/[id]` - Individual page operations
- `/api/media` - Media upload and management
- `/api/media/[id]` - Individual media operations

### Database Schema

**Core Models**:
- `User` - Admin users with authentication
- `Page` - Content pages with title, slug, content, and status (draft/published)
- `Media` - Uploaded files with metadata
- `Session/Account/VerificationToken` - NextAuth session management

### Key Files

- `lib/auth.ts` - NextAuth configuration and session helpers
- `lib/prisma.ts` - Prisma client singleton
- `lib/validations.ts` - Zod validation schemas
- `middleware.ts` - Route protection for `/admin/*` routes
- `prisma/schema.prisma` - Database schema
- `prisma/seed.ts` - Database seeding script

### Authentication Flow

1. Uses NextAuth.js with JWT strategy
2. Credentials provider validates against Prisma User model
3. Passwords hashed with bcrypt (12 rounds)
4. Middleware protects all `/admin/*` routes
5. Session helpers available via `getSession()` in server components

### Content Management

**Pages**:
- Rich text content stored as HTML
- Unique slugs (lowercase, alphanumeric, hyphens only)
- Status: `draft` or `published`
- Only published pages visible on public frontend
- TipTap editor with formatting toolbar (bold, italic, headings, lists, links, images)

**Media**:
- Upload images (JPEG, PNG, GIF, WebP)
- Max file size: 5MB
- Stored in `/public/uploads/`
- Files named with UUID + timestamp for uniqueness
- Metadata stored in database (filename, size, MIME type, alt text)

## Development Guidelines

### Git Flow
- Always create feature branches for changes
- Follow conventional branch naming: `feature/description`, `fix/description`
- Never delete branches without permission

### Code Standards
- All code, comments, and commit messages in English
- TypeScript for all application code
- Zod schemas for API validation
- React Server Components by default
- Client components only when needed ('use client' directive)

### Testing Location
- Store all Playwright tests in `dotplaywright-mcp/` directory in project root
- Do not place tests in root directory

### Security Requirements
- Password hashing with bcrypt (12 rounds minimum)
- File type validation via MIME type checking
- File size limits enforced (5MB max)
- Input validation with Zod schemas
- Protected routes via NextAuth middleware
- Sanitized filenames for uploads
- XSS protection via React auto-escaping and DOMPurify for HTML content

## Implementation Status

This is a **greenfield project** - implementation follows the detailed specifications in:
- `docs/requirements.md` - Complete PRD with feature specifications
- `docs/implementation-guide.md` - Technical implementation details and code examples

When implementing features, follow the phase-by-phase approach outlined in the implementation guide.

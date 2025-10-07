# VibeBraco CMS

<div align="center">
  <img src="/public/images/logo.svg" alt="VibeBraco CMS Logo" width="120" height="120">
  <p><strong>A modern, lightweight content management system built with AI</strong></p>
  <p>Clean code, good vibes ✨</p>
</div>

---

## 🚀 Features

- ✅ **Content Management** - Create, edit, publish, and delete pages with a powerful TipTap rich text editor
- ✅ **Media Management** - Upload and manage images with drag-and-drop support (JPEG, PNG, GIF, WebP)
- ✅ **Authentication** - Secure admin panel with NextAuth.js session-based authentication
- ✅ **Public Frontend** - Beautiful, responsive dynamic page rendering for published content
- ✅ **Modern Stack** - Built with Next.js 14, TypeScript, Prisma, and Tailwind CSS
- ✅ **Real-time Updates** - Hot module replacement for instant development feedback
- ✅ **Type-Safe** - Full TypeScript implementation with strict type checking
- ✅ **SEO Ready** - Dynamic metadata generation and semantic HTML

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| **Next.js 14** | React framework with App Router |
| **TypeScript** | Type-safe JavaScript |
| **Prisma** | Next-generation ORM |
| **SQLite** | Lightweight database |
| **NextAuth.js** | Authentication solution |
| **TipTap** | Headless rich text editor |
| **shadcn/ui** | Beautiful UI components |
| **Tailwind CSS** | Utility-first CSS framework |
| **Zod** | TypeScript-first schema validation |

## 📦 Getting Started

### Prerequisites

- Node.js 20 or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd vibebraco-cms
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` with your configuration (optional - defaults work for development)

4. **Set up the database**
   ```bash
   npx prisma migrate dev
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**

   Navigate to [http://localhost:3000](http://localhost:3000)

### 🔐 Default Credentials

- **Email**: `admin@example.com`
- **Password**: `admin123`

> ⚠️ **Important**: Change these credentials in production!

## 📝 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm run lint` | Run ESLint |
| `npm run db:migrate` | Create new database migration |
| `npm run db:seed` | Seed database with sample data |
| `npm run db:studio` | Open Prisma Studio (database GUI) |
| `npm run db:reset` | Reset database and reseed |

## 📁 Project Structure

```
vibebraco-cms/
├── src/
│   ├── app/
│   │   ├── admin/              # Admin panel
│   │   │   ├── dashboard/      # Dashboard page
│   │   │   ├── content/        # Content management
│   │   │   ├── media/          # Media manager
│   │   │   └── layout.tsx      # Admin layout with logo
│   │   ├── api/                # API routes
│   │   │   ├── auth/           # NextAuth endpoints
│   │   │   ├── pages/          # Page CRUD
│   │   │   └── media/          # Media upload
│   │   ├── [slug]/             # Dynamic public pages
│   │   ├── login/              # Login page
│   │   ├── layout.tsx          # Root layout
│   │   ├── page.tsx            # Home page
│   │   └── not-found.tsx       # 404 page
│   ├── components/
│   │   ├── ui/                 # shadcn/ui components
│   │   ├── admin/              # Admin components
│   │   │   └── rich-text-editor.tsx
│   │   └── providers/          # Context providers
│   ├── lib/
│   │   ├── auth.ts             # NextAuth configuration
│   │   ├── prisma.ts           # Prisma client
│   │   ├── utils.ts            # Utility functions
│   │   └── validations.ts      # Zod schemas
│   └── types/
│       └── next-auth.d.ts      # Type definitions
├── prisma/
│   ├── schema.prisma           # Database schema
│   ├── migrations/             # Database migrations
│   └── seed.ts                 # Database seeding
├── public/
│   ├── images/                 # Static images (logo, etc.)
│   └── uploads/                # User uploaded media
├── docs/                       # Documentation
│   ├── requirements.md         # PRD
│   └── implementation-guide.md # Technical guide
└── CLAUDE.md                   # AI development guide

```

## 🗺 Routes

### Public Routes
| Route | Description |
|-------|-------------|
| `/` | Landing page with navigation |
| `/[slug]` | Dynamic page rendering (e.g., `/home`, `/about`) |
| `/login` | Admin login page |

### Admin Routes (Protected)
| Route | Description |
|-------|-------------|
| `/admin/dashboard` | Dashboard with stats overview |
| `/admin/content` | List all pages with actions |
| `/admin/content/new` | Create new page |
| `/admin/content/[id]` | Edit existing page |
| `/admin/media` | Media library and upload |

### API Routes
| Route | Method | Description |
|-------|--------|-------------|
| `/api/auth/[...nextauth]` | GET/POST | NextAuth endpoints |
| `/api/pages` | GET/POST | List/create pages |
| `/api/pages/[id]` | GET/PUT/DELETE | Get/update/delete page |
| `/api/media` | GET/POST | List/upload media |
| `/api/media/[id]` | DELETE | Delete media file |

## 🗄 Database Schema

### User
Stores admin user accounts with bcrypt-hashed passwords

**Fields**: id, email, username, password, name, createdAt, updatedAt

### Page
Content pages with rich text content

**Fields**: id, title, slug (unique), content, status (draft/published), publishedAt, authorId, createdAt, updatedAt

### Media
Uploaded media files with metadata

**Fields**: id, filename, filepath, filesize, mimetype, alt, uploadedBy, createdAt

### Session/Account/VerificationToken
NextAuth.js session management tables

## 🔒 Security Features

- ✅ **Password Hashing** - bcrypt with 12 rounds
- ✅ **Session Management** - Secure httpOnly cookies with sameSite protection
- ✅ **Route Protection** - Middleware-based authentication for admin routes
- ✅ **File Validation** - MIME type and size validation (max 5MB)
- ✅ **Input Validation** - Zod schemas for all API inputs
- ✅ **XSS Protection** - React auto-escaping and sanitized HTML rendering
- ✅ **CSRF Protection** - Built-in NextAuth CSRF tokens

## 🎨 Customization

### Logo
The VibeBraco logo is located at `/public/images/logo.svg` and is used in:
- Admin sidebar header (40x40px)
- Login page
- Public pages

To customize, replace the SVG file with your own logo.

### Theme
Colors and styling can be customized in:
- `tailwind.config.ts` - Tailwind configuration
- `src/app/globals.css` - CSS variables and global styles

### Content Types
Extend the schema in `prisma/schema.prisma` to add new content types, then run:
```bash
npx prisma migrate dev --name your-migration-name
```

## 🚀 Deployment

### Production Build
```bash
npm run build
npm start
```

### Deployment Platforms

#### Railway (Recommended for SQLite)
1. Push your code to GitHub
2. Create a new project on Railway
3. Connect your repository
4. Add environment variables
5. Deploy!

Railway supports SQLite and filesystem storage out of the box.

#### Render
1. Create a new Web Service
2. Connect your repository
3. Set build command: `npm run build`
4. Set start command: `npm start`
5. Add environment variables

#### Vercel (Requires Database Migration)
> ⚠️ Vercel's serverless architecture doesn't support SQLite

1. Migrate to Vercel Postgres or another cloud database
2. Update Prisma schema datasource
3. Use Vercel Blob for file storage
4. Deploy via Vercel CLI or GitHub integration

### Environment Variables (Production)

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="generate-with-openssl-rand-base64-32"
NEXTAUTH_URL="https://your-domain.com"
NODE_ENV="production"
```

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 is in use, Next.js will automatically try ports 3001, 3002, etc.

### Database Issues
Reset the database:
```bash
npm run db:reset
```

### Build Errors
Clear Next.js cache:
```bash
rm -rf .next
npm run build
```

### Prisma Client Issues
Regenerate Prisma client:
```bash
npx prisma generate
```

## 🤝 Contributing

This project was built as a proof-of-concept by Claude Code AI. Contributions are welcome!

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🙏 Acknowledgments

- Built entirely by **Claude Code** (Anthropic's AI coding assistant)
- UI components from **shadcn/ui**
- Icons from **Lucide React**

---

<div align="center">
  <p><strong>Built with good vibes by AI 🤖</strong></p>
  <p>VibeBraco CMS - Where content management meets artificial intelligence</p>
</div>

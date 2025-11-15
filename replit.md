# DoBu Martial Arts - Replit Configuration

## Overview

DoBu Martial Arts is a comprehensive martial arts gym website built as a full-stack TypeScript application. The platform promotes the gym's offerings (Jiu-jitsu, Karate, Judo, Muay Thai) and provides member account management capabilities. The site features a modern, premium aesthetic inspired by fitness platforms like Equinox and F45 Training, combined with clean SaaS design patterns.

**Core Purpose**: Promote the martial arts gym, provide class/pricing information, and enable customer account creation and membership management.

**Tech Stack**: React + TypeScript frontend, Express backend, PostgreSQL database (via Drizzle ORM), shadcn/ui components, TailwindCSS styling.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework**: React 18 with TypeScript using Vite as the build tool and development server.

**Routing**: Client-side routing implemented with Wouter, a lightweight React router. Routes include:
- `/` - Homepage with hero section and gym overview
- `/martial-arts` - Detailed discipline information
- `/membership` - Pricing tables and membership options
- `/timetable` - Weekly class schedule
- `/instructors` - Staff profiles
- `/account` - User registration/login/dashboard
- `/community` - Forum placeholder and social features
- `/contact` - Contact form

**Component System**: Built on shadcn/ui (Radix UI primitives + TailwindCSS). Uses a "new-york" style variant with custom theming. Components are located in `client/src/components/ui/` and follow the shadcn pattern of being copied into the project rather than installed as dependencies.

**State Management**: TanStack Query (React Query) v5 for server state management. Query client configured with infinite stale time and disabled refetching to optimize performance. No global client state management library - relies on React hooks and Query for data.

**Styling System**: TailwindCSS with extensive custom theming. Design tokens defined in CSS variables for colors, spacing, shadows. Custom utility classes for elevation effects (`hover-elevate`, `active-elevate-2`). Typography and layout follow specific guidelines from `design_guidelines.md` emphasizing martial arts intensity with modern clarity.

**Path Aliases**: TypeScript path mapping configured for clean imports:
- `@/` → `client/src/`
- `@shared/` → `shared/`
- `@assets/` → `attached_assets/`

### Backend Architecture

**Server Framework**: Express.js running on Node.js with TypeScript compilation via tsx (development) and esbuild (production).

**API Design**: RESTful endpoints under `/api` prefix. Current implementation includes:
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User authentication

**Authentication**: Simple credential-based authentication without sessions/JWT in current implementation. Passwords stored in plain text (development only - not production-ready). No session management middleware configured despite `connect-pg-simple` being installed.

**Data Layer**: 
- **Current**: In-memory storage (`MemStorage` class) using JavaScript Map for user data. Data lost on server restart.
- **Intended**: PostgreSQL via Drizzle ORM (configured but not actively used). Migration setup exists with schema definition.

**Validation**: Zod schemas for request validation, generated from Drizzle schema definitions using `drizzle-zod`.

**Development Features**: Custom logging middleware tracking API request duration and response data. Vite integration for HMR during development. Request body capture middleware for debugging.

### Database Schema

**ORM**: Drizzle ORM v0.39 configured for PostgreSQL dialect.

**Tables**:
- `users` table with columns:
  - `id` (varchar, primary key, auto-generated UUID)
  - `name` (text, not null)
  - `email` (text, unique, not null)
  - `password` (text, not null)
  - `membership_type` (text, not null)
  - `created_at` (timestamp, default now)

**Schema Location**: `shared/schema.ts` - shared between client and server for type safety.

**Membership Types**: Predefined constants array defining valid membership options (Basic, Intermediate, Advanced, Elite, Junior).

**Migration Strategy**: Drizzle-kit configured to output migrations to `./migrations` directory. `db:push` script available for schema synchronization.

### External Dependencies

**UI Component Libraries**:
- Radix UI primitives (20+ packages for accessible components)
- shadcn/ui configuration and components
- Lucide React for icons
- React Icons (specifically `react-icons/si` for social media icons)

**Database**:
- Neon Serverless PostgreSQL driver (`@neondatabase/serverless`)
- Drizzle ORM for database operations
- `connect-pg-simple` for PostgreSQL session store (installed but not configured)

**Form Management**:
- React Hook Form for form state
- `@hookform/resolvers` for Zod validation integration

**Utility Libraries**:
- `class-variance-authority` for component variant management
- `clsx` + `tailwind-merge` for conditional class merging
- `date-fns` for date formatting
- `cmdk` for command palette components
- `embla-carousel-react` for carousels

**Development Tools**:
- `@replit/vite-plugin-runtime-error-modal` for error overlays
- `@replit/vite-plugin-cartographer` for Replit integration
- `@replit/vite-plugin-dev-banner` for development indicators

**Build Tools**:
- Vite for frontend bundling
- esbuild for backend bundling
- PostCSS with Tailwind and Autoprefixer

**Design Assets**: Generated images stored in `attached_assets/generated_images/` for hero sections, martial arts disciplines, and instructor profiles.
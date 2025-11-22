# MLera Linear Regression Platform

## Overview

MLera is an interactive machine learning education platform focused on teaching linear regression concepts through hands-on visualizations and guided practice. The platform provides an engaging learning experience inspired by modern e-learning interfaces like Duolingo and Khan Academy, with clean aesthetics and professional polish.

The application is a full-stack TypeScript web application that combines educational content with interactive controls, allowing learners to experiment with hyperparameters and observe real-time model behavior through visual feedback.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- React with TypeScript for type-safe component development
- Vite as the build tool and development server
- Wouter for lightweight client-side routing
- React Query (TanStack Query) for server state management

**UI Component System**
- shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for utility-first styling with custom design tokens
- Custom theme system supporting light/dark modes via ThemeProvider
- Design system following educational platform patterns with gradient treatments (purple-to-pink)

**State Management**
- React hooks for local component state
- Theme persistence via localStorage
- Query client for caching and server state synchronization

**Typography & Styling**
- Primary fonts: Inter, DM Sans via Google Fonts
- Monospace: JetBrains Mono for parameter values
- Custom CSS variables for theme colors and elevation effects
- Gradient-based visual treatments for primary UI elements

### Backend Architecture

**Server Framework**
- Express.js with TypeScript
- Development and production build configurations (separate entry points)
- Custom logging middleware with timestamp formatting
- Request body parsing with raw buffer access

**Development vs Production**
- Development mode: Vite middleware integration with HMR support
- Production mode: Static file serving from pre-built dist directory
- Separate index files (index-dev.ts, index-prod.ts) for environment-specific setup

**Storage Layer**
- In-memory storage implementation (MemStorage class)
- Interface-based design (IStorage) for potential database migration
- User management with UUID-based identifiers
- Schema validation using Drizzle-Zod

### Data Architecture

**Database Schema**
- Drizzle ORM configured for PostgreSQL
- Users table with UUID primary keys, username/password fields
- Schema definitions in shared directory for client-server type sharing
- Migration support configured but currently using in-memory storage

**Type Safety**
- Shared schema types between frontend and backend
- Zod schemas for runtime validation
- TypeScript path aliases (@, @shared, @assets) for clean imports

### Design System

**Color System**
- HSL-based color variables for light/dark theme support
- Semantic color tokens (primary, secondary, muted, accent, destructive)
- Gradient-based primary actions (purple-600 to pink-600)
- Elevation effects using rgba overlays

**Component Patterns**
- Card-based content containers with consistent padding
- Graph containers with placeholder visualization states
- Progress indicators with gradient fills
- Slider controls with monospace value display
- Breadcrumb navigation for learning path context

**Spacing & Layout**
- Tailwind spacing units (4, 6, 8, 12, 16, 24)
- Max-width constraints for content readability (max-w-4xl, max-w-7xl)
- Responsive grid layouts with mobile-first breakpoints
- Sticky navigation with backdrop blur effects

### Routing Structure

**Current Routes**
- `/` - Home page with platform introduction
- `/linear-regression` - Interactive linear regression learning module
- 404 fallback for unmatched routes

**Planned Navigation**
- Learning Path, Challenges, My Courses, Achievements, Buddy, Lexicon (navigation links present but routes not implemented)

## External Dependencies

### UI & Styling
- **Radix UI**: Accessible component primitives (accordion, dialog, dropdown, slider, tabs, toast, tooltip, etc.)
- **Tailwind CSS**: Utility-first CSS framework with custom configuration
- **class-variance-authority**: Component variant management
- **clsx & tailwind-merge**: Class name utilities

### State & Data Management
- **@tanstack/react-query**: Server state management and caching
- **react-hook-form**: Form state management
- **@hookform/resolvers**: Form validation resolvers
- **zod**: Runtime type validation
- **drizzle-zod**: Drizzle schema to Zod conversion

### Database & ORM
- **Drizzle ORM**: TypeScript ORM for SQL databases
- **@neondatabase/serverless**: Serverless PostgreSQL driver
- **drizzle-kit**: Database migration toolkit
- **connect-pg-simple**: PostgreSQL session store (configured but not actively used)

### Development Tools
- **Vite**: Build tool and dev server
- **@replit/vite-plugin-runtime-error-modal**: Error overlay for development
- **@replit/vite-plugin-cartographer**: Replit-specific development plugin
- **@replit/vite-plugin-dev-banner**: Development environment banner

### Utilities
- **date-fns**: Date manipulation
- **embla-carousel-react**: Carousel component support
- **cmdk**: Command palette functionality
- **lucide-react**: Icon library
- **nanoid**: Unique ID generation
- **wouter**: Lightweight routing library

### Server Dependencies
- **Express**: Web application framework
- **esbuild**: Production build bundler for server code
- **tsx**: TypeScript execution for development
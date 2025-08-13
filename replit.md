# Overview

This is a full-stack web application built with React (Vite) on the frontend and Express.js on the backend, featuring a spinning wheel game interface. The application uses PostgreSQL with Drizzle ORM for data persistence and shadcn/ui components for the user interface. The project implements a 100-segment spinning wheel that appears to be themed around ClickUp's branding with unicorn-inspired visual elements.

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript, bundled using Vite
- **UI Components**: shadcn/ui component library with Radix UI primitives
- **Styling**: Tailwind CSS with custom design tokens and CSS variables
- **State Management**: TanStack Query (React Query) for server state management
- **Routing**: Wouter for client-side routing
- **Build System**: Vite with custom configuration for development and production builds

## Backend Architecture
- **Framework**: Express.js with TypeScript running on Node.js
- **API Structure**: RESTful API design with `/api` prefix for all endpoints
- **Development Server**: tsx for TypeScript execution in development
- **Production Build**: esbuild for server-side bundling
- **Storage Layer**: Abstract storage interface with in-memory implementation for development

## Data Storage Solutions
- **Database**: PostgreSQL configured through Drizzle ORM
- **ORM**: Drizzle ORM with Drizzle Kit for migrations
- **Schema**: Centralized schema definition in shared directory
- **Connection**: Neon Database serverless PostgreSQL connector
- **Development Storage**: In-memory storage implementation for rapid development

## Authentication and Authorization
- **Session Management**: PostgreSQL session storage using connect-pg-simple
- **Schema**: Basic user model with username/password fields and UUID primary keys
- **Validation**: Zod schema validation integrated with Drizzle

## Project Structure
- **Monorepo Setup**: Shared types and schemas between frontend and backend
- **Client Directory**: Contains all React application code and assets
- **Server Directory**: Express.js server implementation and API routes
- **Shared Directory**: Common TypeScript definitions and database schema

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting
- **Connection Pooling**: Built-in connection management through Neon's serverless driver

## UI and Component Libraries
- **Radix UI**: Comprehensive set of accessible UI primitives
- **shadcn/ui**: Pre-built component system built on Radix UI
- **Lucide React**: Icon library for consistent iconography
- **Embla Carousel**: Carousel/slider functionality
- **cmdk**: Command palette and search interface components

## Development Tools
- **Vite Plugins**: Runtime error overlay and development enhancements for Replit
- **PostCSS**: CSS processing with Autoprefixer
- **esbuild**: Fast JavaScript bundler for production builds

## Utility Libraries
- **class-variance-authority**: Type-safe variant API for component styling
- **clsx**: Conditional CSS class composition
- **date-fns**: Date manipulation and formatting
- **nanoid**: Unique identifier generation

## Form Handling
- **React Hook Form**: Form state management and validation
- **Hookform Resolvers**: Integration layer for external validation libraries
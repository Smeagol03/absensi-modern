# Attendance SaaS

A modern, offline-first attendance management system built with React, Appwrite, and TypeScript.

## Features

- ✅ Offline-first architecture with PWA support
- ✅ Feature-Sliced Design (FSD) architecture
- ✅ Multi-tenant support with RBAC
- ✅ Geolocation-based attendance tracking
- ✅ Real-time analytics dashboard
- ✅ Modern UI with Shadcn UI components
- ✅ TypeScript for type safety
- ✅ TanStack Query for data management
- ✅ IndexedDB for offline storage

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite
- **Backend**: Appwrite (self-hosted)
- **UI Library**: Shadcn UI + Tailwind CSS
- **State Management**: TanStack Query, Zustand
- **Offline**: IndexedDB (Dexie)
- **Routing**: React Router DOM v7
- **Validation**: Zod
- **Forms**: React Hook Form

## Architecture

This project follows Feature-Sliced Design (FSD) architecture:

```
src/
├── app/                 # Global configuration
│   ├── config.ts       # Appwrite & database config
│   ├── router.tsx      # React Router setup
│   ├── providers.tsx   # Global providers (Query, Theme, Toast)
│   └── services/       # Service layer (Appwrite, Offline, Sync, Auth)
├── shared/              # Reusable utilities
│   ├── ui/            # Shadcn UI components
│   ├── lib/           # Utilities (cn, formatDate, etc.)
│   ├── hooks/         # Custom hooks (useOnlineStatus, useDebounce)
│   └── constants/     # Constants (error codes, roles, etc.)
├── entities/           # Domain models
│   ├── user/
│   ├── tenant/
│   ├── attendance/
│   └── location/
├── features/           # Business features
│   ├── auth/
│   ├── check-in/
│   ├── check-out/
│   └── dashboard/
├── widgets/           # Complex UI blocks
│   └── sidebar/
└── pages/             # Route pages
    ├── dashboard/
    ├── login/
    └── attendance/
```

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn
- Appwrite instance (local or cloud)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd absensi-modern
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
```bash
cp .env.example .env
```

4. Configure your Appwrite credentials in `.env`:
```env
VITE_APPWRITE_PROJECT_ID=your-project-id
VITE_APPWRITE_PROJECT_NAME=absensi
VITE_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
VITE_APPWRITE_DATABASE_ID=default
```

5. Start the development server:
```bash
npm run dev
```

6. Open `http://localhost:5173` in your browser

### Building for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

### Linting

```bash
npm run lint
```

## Appwrite Setup

1. Create a new project in Appwrite Console
2. Create the following collections:
   - `users` - User profiles
   - `attendance` - Attendance records
   - `tenants` - Tenant/Organization data
   - `locations` - Location/Geofencing data

3. Configure permissions with RBAC:
   - Admin: Full access
   - Manager: Read/write for attendance
   - Employee: Read-only for self

4. Set up storage buckets (optional):
   - `attendance-photos` - For facial recognition/photos

## Project Status

- ✅ Core architecture (FSD + Clean Architecture)
- ✅ Service layer (Appwrite, Offline, Auth)
- ✅ Basic UI pages (Login, Dashboard, Attendance)
- ✅ PWA configuration
- ✅ Offline infrastructure (Dexie, IndexedDB)
- ✅ Multi-tenant support
- ✅ Geolocation utilities
- 🚧 Authentication flow (UI ready, need Appwrite integration)
- 🚧 Check-in/check-out with geolocation
- 🚧 Offline sync engine
- 🚧 Analytics dashboard
- 🚧 Employee management (admin panel)
- 🚧 Reports & export
- 🚧 Testing (Vitest + React Testing Library)

## License

MIT

## Credits

Built with Appwrite, React, and modern frontend architecture patterns.

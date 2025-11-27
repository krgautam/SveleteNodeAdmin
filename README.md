# SvelteNodeAdmin

A modern, full-stack admin dashboard application built with React, Express.js, and TypeScript. Features a beautiful UI powered by shadcn/ui components and Tailwind CSS, with a robust backend API using Drizzle ORM and PostgreSQL.

## 🚀 Features

- **Modern UI**: Built with React 19 and shadcn/ui components
- **Type-Safe**: Full TypeScript support across frontend and backend
- **Database**: PostgreSQL with Drizzle ORM for type-safe database operations
- **State Management**: TanStack Query (React Query) for efficient data fetching
- **Routing**: Wouter for lightweight client-side routing
- **Authentication**: Passport.js integration ready
- **Session Management**: Express sessions with PostgreSQL storage
- **Responsive Design**: Mobile-friendly layout with sidebar navigation
- **Development**: Hot module replacement with Vite

## 📋 Prerequisites

- Node.js 18+ 
- PostgreSQL database
- npm or yarn

## 🛠️ Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd SvelteNodeAdmin
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
Create a `.env` file in the root directory:
```env
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
PORT=5000
NODE_ENV=development
```

4. Set up the database:
```bash
npm run db:push
```

## 🏃 Running the Application

### Development Mode

Start the development server (runs both client and server):
```bash
npm run dev
```

The application will be available at `http://localhost:5000`

### Client Only (Development)

To run only the client development server:
```bash
npm run dev:client
```

### Production Build

Build the application for production:
```bash
npm run build
```

Start the production server:
```bash
npm start
```

## 📁 Project Structure

```
SvelteNodeAdmin/
├── client/                 # Frontend React application
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── layout/    # Layout components (Sidebar, etc.)
│   │   │   └── ui/        # shadcn/ui components
│   │   ├── hooks/         # Custom React hooks
│   │   ├── lib/           # Utility functions and configurations
│   │   ├── pages/         # Page components
│   │   └── App.tsx        # Main App component
│   └── index.html
├── server/                 # Backend Express application
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Database operations
│   └── static.ts          # Static file serving
├── shared/                 # Shared code between client and server
│   └── schema.ts          # Drizzle ORM schema definitions
├── drizzle.config.ts       # Drizzle configuration
├── vite.config.ts         # Vite configuration
└── package.json
```

## 🎨 Tech Stack

### Frontend
- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality component library
- **TanStack Query** - Data fetching and caching
- **Wouter** - Lightweight routing
- **React Hook Form** - Form management
- **Zod** - Schema validation

### Backend
- **Express.js** - Web framework
- **TypeScript** - Type safety
- **Drizzle ORM** - Type-safe ORM
- **PostgreSQL** - Database
- **Passport.js** - Authentication
- **Express Session** - Session management

## 📝 Available Scripts

- `npm run dev` - Start development server (full-stack)
- `npm run dev:client` - Start client-only development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run check` - Type check with TypeScript
- `npm run db:push` - Push database schema changes

## 🔧 Configuration

### Database

The application uses Drizzle ORM with PostgreSQL. Configure your database connection in the `.env` file:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/dbname
```

### Port

The default port is `5000`. You can change it by setting the `PORT` environment variable:

```env
PORT=3000
```

## 📄 License

MIT

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on the repository.


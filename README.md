# Picsum Gallery

A modern, enterprise-grade image gallery application built with Next.js 15 and the Picsum Photos API. This project demonstrates senior frontend development practices suitable for B2B applications.

## 🚀 Features

- **Modern Stack**: Next.js 15 with App Router, React 19, TypeScript, Tailwind CSS v4
- **State Management**: Zustand for efficient global state management
- **Error Handling**: Comprehensive ErrorBoundary and API error handling
- **Performance**: Optimized image loading, infinite scroll, lazy loading
- **Responsive Design**: Mobile-first approach with modern UI components
- **Type Safety**: Full TypeScript coverage with strict configuration
- **Enterprise Ready**: Scalable architecture with proper separation of concerns

## 🏗️ Architecture

### Directory Structure
```
src/
├── app/                 # Next.js App Router
├── components/          # Reusable components
│   ├── common/         # Shared components
│   ├── ui/             # Basic UI components
│   └── layout/         # Layout components
├── hooks/              # Custom React hooks
├── lib/                # Core utilities (fetch client)
├── services/           # API service layer
├── stores/             # Zustand stores
├── types/              # TypeScript type definitions
├── constants/          # App constants and configuration
└── utils/              # Utility functions
```

### Key Components

- **ErrorBoundary**: React error boundary with user-friendly fallbacks
- **ApiClient**: Advanced fetch wrapper with retry logic, timeouts, and error handling
- **PicsumService**: Type-safe API service for Picsum Photos integration
- **ImageStore**: Zustand store managing image state, pagination, and loading states
- **ImageGrid**: Infinite scroll image gallery with error recovery
- **ImageCard**: Optimized image component with loading states

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.0 with Turbopack
- **Runtime**: React 19.1.0
- **Language**: TypeScript with strict configuration
- **Styling**: Tailwind CSS v4 with CSS variables for theming
- **State Management**: Zustand 5.0.8
- **HTTP Client**: Custom fetch wrapper with advanced features
- **Development**: ESLint with Next.js and TypeScript rules

## 🚦 Getting Started

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd picsum-next
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production with Turbopack  
- `npm start` - Start production server
- `npm run lint` - Run ESLint

## 🎨 Features Overview

### Image Gallery
- Grid layout with responsive design
- Infinite scroll pagination
- Image lazy loading with Next.js Image optimization
- Hover effects and metadata display
- Error handling with retry mechanisms

### State Management
- Centralized state with Zustand
- Optimized selectors to prevent unnecessary re-renders
- Async actions for API calls
- Loading and error state management

### Error Handling
- Global ErrorBoundary component
- API-specific error types and handling
- User-friendly error messages
- Retry mechanisms for failed requests

### Performance Optimizations
- Next.js Image component with priority loading
- Infinite scroll with pagination
- Component-level loading states
- Optimized re-renders with Zustand selectors

## 🔧 Configuration

### Next.js Configuration
Remote image domains are configured in `next.config.ts` to allow Picsum Photos images.

### TypeScript Configuration
Strict TypeScript configuration with path aliases (`@/*` → `./src/*`).

### Tailwind CSS
Custom theme with CSS variables for dark mode support and consistent design tokens.

## 🏢 B2B Considerations

This project implements enterprise-grade patterns:

- **Scalability**: Modular architecture supports feature growth
- **Maintainability**: Clear separation of concerns and typed interfaces
- **Reliability**: Comprehensive error handling and recovery mechanisms
- **Performance**: Optimized loading and state management
- **Developer Experience**: TypeScript, ESLint, and clear documentation
- **User Experience**: Loading states, error recovery, and responsive design

## 📚 API Reference

The application uses the [Picsum Photos API](https://picsum.photos/) for image data:

- **Image List**: `/v2/list` - Get paginated list of images
- **Image Info**: `/id/{id}/info` - Get specific image metadata  
- **Image URLs**: `/id/{id}/{width}/{height}` - Get resized images

## 🚀 Deployment

This project is ready for deployment on platforms like Vercel, Netlify, or any Node.js hosting service.

For Vercel deployment:
```bash
npm run build
```

The application will automatically configure for production with optimizations enabled.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Make your changes following the established patterns
4. Run linting: `npm run lint`
5. Commit your changes: `git commit -m 'Add new feature'`
6. Push to the branch: `git push origin feature/new-feature`
7. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

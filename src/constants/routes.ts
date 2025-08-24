export const ROUTES = {
  HOME: '/',
  GALLERY: '/gallery',
  IMAGE_DETAIL: (id: string) => `/gallery/${id}`,
  FAVORITES: '/favorites',
  SETTINGS: '/settings',
  PROFILE: '/profile',
  LOGIN: '/auth/login',
  REGISTER: '/auth/register',
  DASHBOARD: '/dashboard',
  ADMIN: '/admin',
} as const;

export const API_ROUTES = {
  AUTH: {
    LOGIN: '/api/auth/login',
    LOGOUT: '/api/auth/logout',
    REFRESH: '/api/auth/refresh',
    PROFILE: '/api/auth/profile',
  },
  IMAGES: {
    LIST: '/api/images',
    DETAIL: (id: string) => `/api/images/${id}`,
    FAVORITES: '/api/images/favorites',
  },
} as const;
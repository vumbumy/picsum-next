export const API_ENDPOINTS = {
  PICSUM: {
    BASE_URL: 'https://picsum.photos',
    LIST: '/v2/list',
    IMAGE: (id: string) => `/${id}`,
    IMAGE_INFO: (id: string) => `/id/${id}/info`,
    RANDOM: '/200/300',
    SEED: (seed: string) => `/seed/${seed}`,
  },
} as const;

export const API_CONFIG = {
  TIMEOUT: 10000,
  RETRIES: 3,
  RETRY_DELAY: 1000,
  DEFAULT_PAGE_SIZE: 20,
  MAX_PAGE_SIZE: 100,
} as const;

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
  BAD_GATEWAY: 502,
  SERVICE_UNAVAILABLE: 503,
} as const;

export const ERROR_CODES = {
  NETWORK_ERROR: 'NETWORK_ERROR',
  TIMEOUT_ERROR: 'TIMEOUT_ERROR',
  PARSING_ERROR: 'PARSING_ERROR',
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  UNAUTHORIZED: 'UNAUTHORIZED',
  FORBIDDEN: 'FORBIDDEN',
  NOT_FOUND: 'NOT_FOUND',
  SERVER_ERROR: 'SERVER_ERROR',
} as const;
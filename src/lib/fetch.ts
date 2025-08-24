import { ApiError, FetchConfig } from '@/types';
import { API_CONFIG, ERROR_CODES, HTTP_STATUS } from '@/constants';

class FetchError extends Error {
  constructor(
    public code: string,
    message: string,
    public status?: number,
    public details?: Record<string, unknown>
  ) {
    super(message);
    this.name = 'FetchError';
  }
}

class ApiClient {
  private baseURL: string;
  private defaultConfig: FetchConfig;

  constructor(baseURL: string = '', config: FetchConfig = {}) {
    this.baseURL = baseURL;
    this.defaultConfig = {
      timeout: API_CONFIG.TIMEOUT,
      retries: API_CONFIG.RETRIES,
      retryDelay: API_CONFIG.RETRY_DELAY,
      headers: {
        'Content-Type': 'application/json',
      },
      ...config,
    };
  }

  private async delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  private createTimeoutPromise(ms: number): Promise<never> {
    return new Promise((_, reject) =>
      setTimeout(() => reject(new FetchError(ERROR_CODES.TIMEOUT_ERROR, `Request timeout after ${ms}ms`)), ms)
    );
  }

  private async executeRequest(url: string, config: FetchConfig): Promise<Response> {
    const controller = new AbortController();
    const timeoutId = config.timeout 
      ? setTimeout(() => controller.abort(), config.timeout) 
      : null;

    try {
      const response = await fetch(url, {
        ...config,
        signal: controller.signal,
      });

      if (timeoutId) clearTimeout(timeoutId);
      return response;
    } catch (error) {
      if (timeoutId) clearTimeout(timeoutId);
      
      if (error instanceof Error) {
        if (error.name === 'AbortError') {
          throw new FetchError(ERROR_CODES.TIMEOUT_ERROR, 'Request was aborted due to timeout');
        }
        throw new FetchError(ERROR_CODES.NETWORK_ERROR, error.message);
      }
      throw error;
    }
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    const contentType = response.headers.get('content-type');
    const isJson = contentType?.includes('application/json');

    if (!response.ok) {
      let errorMessage = `HTTP ${response.status}: ${response.statusText}`;
      let errorDetails: Record<string, unknown> = {};

      try {
        if (isJson) {
          const errorData = await response.json();
          errorMessage = errorData.message || errorMessage;
          errorDetails = errorData;
        } else {
          errorMessage = await response.text() || errorMessage;
        }
      } catch {
        // Use default error message if parsing fails
      }

      const errorCode = this.getErrorCodeFromStatus(response.status);
      throw new FetchError(errorCode, errorMessage, response.status, errorDetails);
    }

    try {
      if (isJson) {
        return await response.json();
      }
      // For non-JSON responses (like image URLs), return the response object
      return response as unknown as T;
    } catch (error) {
      throw new FetchError(
        ERROR_CODES.PARSING_ERROR, 
        'Failed to parse response',
        response.status
      );
    }
  }

  private getErrorCodeFromStatus(status: number): string {
    switch (status) {
      case HTTP_STATUS.BAD_REQUEST:
        return ERROR_CODES.VALIDATION_ERROR;
      case HTTP_STATUS.UNAUTHORIZED:
        return ERROR_CODES.UNAUTHORIZED;
      case HTTP_STATUS.FORBIDDEN:
        return ERROR_CODES.FORBIDDEN;
      case HTTP_STATUS.NOT_FOUND:
        return ERROR_CODES.NOT_FOUND;
      case HTTP_STATUS.INTERNAL_SERVER_ERROR:
      case HTTP_STATUS.BAD_GATEWAY:
      case HTTP_STATUS.SERVICE_UNAVAILABLE:
        return ERROR_CODES.SERVER_ERROR;
      default:
        return ERROR_CODES.NETWORK_ERROR;
    }
  }

  async request<T>(
    endpoint: string,
    config: FetchConfig = {}
  ): Promise<T> {
    const url = endpoint.startsWith('http') ? endpoint : `${this.baseURL}${endpoint}`;
    const requestConfig: FetchConfig = { ...this.defaultConfig, ...config };
    const { retries = API_CONFIG.RETRIES, retryDelay = API_CONFIG.RETRY_DELAY } = requestConfig;

    let lastError: FetchError | null = null;

    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const response = await this.executeRequest(url, requestConfig);
        return await this.handleResponse<T>(response);
      } catch (error) {
        lastError = error as FetchError;
        
        // Don't retry on client errors (4xx) except for timeout
        if (
          lastError.status && 
          lastError.status >= 400 && 
          lastError.status < 500 &&
          lastError.code !== ERROR_CODES.TIMEOUT_ERROR
        ) {
          throw lastError;
        }

        // Don't retry on last attempt
        if (attempt === retries) {
          throw lastError;
        }

        // Wait before retrying
        await this.delay(retryDelay * Math.pow(2, attempt)); // Exponential backoff
      }
    }

    throw lastError;
  }

  async get<T>(endpoint: string, config: FetchConfig = {}): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'GET' });
  }

  async post<T>(endpoint: string, data?: unknown, config: FetchConfig = {}): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'POST',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async put<T>(endpoint: string, data?: unknown, config: FetchConfig = {}): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PUT',
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  async delete<T>(endpoint: string, config: FetchConfig = {}): Promise<T> {
    return this.request<T>(endpoint, { ...config, method: 'DELETE' });
  }

  async patch<T>(endpoint: string, data?: unknown, config: FetchConfig = {}): Promise<T> {
    return this.request<T>(endpoint, {
      ...config,
      method: 'PATCH',
      body: data ? JSON.stringify(data) : undefined,
    });
  }
}

// Default instance
export const apiClient = new ApiClient();

// Export for creating custom instances
export { ApiClient, FetchError };
export type { FetchConfig };
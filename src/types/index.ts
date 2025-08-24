export * from './api';
export * from './picsum';

export interface BaseEntity {
  id: string;
  createdAt: string;
  updatedAt: string;
}

export interface User extends BaseEntity {
  email: string;
  name: string;
  role: 'admin' | 'user';
  avatar?: string;
}

export interface AppConfig {
  apiBaseUrl: string;
  picsumBaseUrl: string;
  environment: 'development' | 'staging' | 'production';
  version: string;
}
export interface PicsumImage {
  id: string;
  author: string;
  width: number;
  height: number;
  url: string;
  download_url: string;
}

export interface PicsumImageParams {
  width?: number;
  height?: number;
  grayscale?: boolean;
  blur?: number; // 1-10
  seed?: string;
  format?: 'jpg' | 'webp';
}

export interface PicsumListParams {
  page?: number;
  limit?: number;
}

export interface ImageDimensions {
  width: number;
  height: number;
  aspectRatio: number;
}

export interface ImageMetadata extends PicsumImage {
  aspectRatio: number;
  thumbnailUrl: string;
  downloadUrl: string;
}
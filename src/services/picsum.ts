import { ApiClient } from '@/lib/fetch';
import { PicsumImage, PicsumImageParams, PicsumListParams, ImageMetadata } from '@/types';
import { API_ENDPOINTS, API_CONFIG } from '@/constants';

class PicsumService {
  private client: ApiClient;

  constructor() {
    this.client = new ApiClient(API_ENDPOINTS.PICSUM.BASE_URL);
  }

  async getImageList(params: PicsumListParams = {}): Promise<PicsumImage[]> {
    const { page = 1, limit = API_CONFIG.DEFAULT_PAGE_SIZE } = params;
    
    const queryParams = new URLSearchParams({
      page: page.toString(),
      limit: Math.min(limit, API_CONFIG.MAX_PAGE_SIZE).toString(),
    });

    const images = await this.client.get<PicsumImage[]>(
      `${API_ENDPOINTS.PICSUM.LIST}?${queryParams.toString()}`
    );

    return images;
  }

  async getImageInfo(id: string): Promise<PicsumImage> {
    return this.client.get<PicsumImage>(API_ENDPOINTS.PICSUM.IMAGE_INFO(id));
  }

  generateImageUrl(id: string, params: PicsumImageParams = {}): string {
    const { width = 400, height = 300, grayscale, blur, seed, format } = params;
    
    let url = `${API_ENDPOINTS.PICSUM.BASE_URL}/id/${id}/${width}/${height}`;
    
    const queryParams = new URLSearchParams();
    
    if (grayscale) queryParams.append('grayscale', '');
    if (blur && blur >= 1 && blur <= 10) queryParams.append('blur', blur.toString());
    if (seed) queryParams.append('random', seed);
    if (format && format !== 'jpg') queryParams.append('format', format);
    
    const query = queryParams.toString();
    return query ? `${url}?${query}` : url;
  }

  generateRandomImageUrl(params: PicsumImageParams = {}): string {
    const { width = 400, height = 300, grayscale, blur, seed } = params;
    
    let url = `${API_ENDPOINTS.PICSUM.BASE_URL}/${width}/${height}`;
    
    const queryParams = new URLSearchParams();
    
    if (grayscale) queryParams.append('grayscale', '');
    if (blur && blur >= 1 && blur <= 10) queryParams.append('blur', blur.toString());
    if (seed) queryParams.append('random', seed);
    
    const query = queryParams.toString();
    return query ? `${url}?${query}` : url;
  }

  async getEnhancedImageList(params: PicsumListParams = {}): Promise<ImageMetadata[]> {
    const images = await this.getImageList(params);
    
    return images.map((image): ImageMetadata => ({
      ...image,
      aspectRatio: image.width / image.height,
      thumbnailUrl: this.generateImageUrl(image.id, { width: 200, height: 200 }),
      downloadUrl: image.download_url,
    }));
  }

  async searchImagesByAuthor(author: string, params: PicsumListParams = {}): Promise<PicsumImage[]> {
    const images = await this.getImageList({ 
      ...params, 
      limit: API_CONFIG.MAX_PAGE_SIZE 
    });
    
    return images.filter(image => 
      image.author.toLowerCase().includes(author.toLowerCase())
    );
  }

  getImageDimensions(image: PicsumImage) {
    return {
      width: image.width,
      height: image.height,
      aspectRatio: image.width / image.height,
    };
  }

  isLandscape(image: PicsumImage): boolean {
    return image.width > image.height;
  }

  isPortrait(image: PicsumImage): boolean {
    return image.height > image.width;
  }

  isSquare(image: PicsumImage): boolean {
    return image.width === image.height;
  }
}

export const picsumService = new PicsumService();
export { PicsumService };
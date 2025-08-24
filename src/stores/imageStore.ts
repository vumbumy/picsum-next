import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import { ImageMetadata, PicsumListParams } from '@/types';
import { picsumService } from '@/services';

interface ImageState {
  images: ImageMetadata[];
  selectedImage: ImageMetadata | null;
  loading: boolean;
  error: string | null;
  currentPage: number;
  hasNextPage: boolean;
  filters: PicsumListParams;
}

interface ImageActions {
  fetchImages: (params?: PicsumListParams) => Promise<void>;
  fetchMoreImages: () => Promise<void>;
  selectImage: (image: ImageMetadata | null) => void;
  setFilters: (filters: Partial<PicsumListParams>) => void;
  clearError: () => void;
  reset: () => void;
}

type ImageStore = ImageState & ImageActions;

const initialState: ImageState = {
  images: [],
  selectedImage: null,
  loading: false,
  error: null,
  currentPage: 1,
  hasNextPage: true,
  filters: {
    page: 1,
    limit: 20,
  },
};

export const useImageStore = create<ImageStore>()(
  devtools(
    (set, get) => ({
      ...initialState,

      fetchImages: async (params) => {
        set({ loading: true, error: null });
        
        try {
          const filters = params || get().filters;
          const images = await picsumService.getEnhancedImageList({
            ...filters,
            page: 1, // Always start from page 1 for new fetch
          });

          set({
            images,
            loading: false,
            currentPage: 1,
            hasNextPage: images.length === (filters.limit || 20),
            filters,
          });
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : 'Failed to fetch images',
          });
        }
      },

      fetchMoreImages: async () => {
        const { loading, hasNextPage, currentPage, filters, images } = get();
        
        if (loading || !hasNextPage) return;

        set({ loading: true, error: null });

        try {
          const nextPage = currentPage + 1;
          const newImages = await picsumService.getEnhancedImageList({
            ...filters,
            page: nextPage,
          });

          if (newImages.length === 0) {
            set({
              loading: false,
              hasNextPage: false,
            });
            return;
          }

          set({
            images: [...images, ...newImages],
            loading: false,
            currentPage: nextPage,
            hasNextPage: newImages.length === (filters.limit || 20),
          });
        } catch (error) {
          set({
            loading: false,
            error: error instanceof Error ? error.message : 'Failed to load more images',
          });
        }
      },

      selectImage: (image) => {
        set({ selectedImage: image });
      },

      setFilters: (newFilters) => {
        set((state) => ({
          filters: { ...state.filters, ...newFilters },
        }));
      },

      clearError: () => {
        set({ error: null });
      },

      reset: () => {
        set(initialState);
      },
    }),
    {
      name: 'image-store',
      store: 'image-store',
    }
  )
);

// Selectors for optimized component re-renders
export const useImages = () => useImageStore((state) => state.images);
export const useSelectedImage = () => useImageStore((state) => state.selectedImage);
export const useImageLoading = () => useImageStore((state) => state.loading);
export const useImageError = () => useImageStore((state) => state.error);
export const useImagePagination = () => useImageStore((state) => ({
  currentPage: state.currentPage,
  hasNextPage: state.hasNextPage,
}));
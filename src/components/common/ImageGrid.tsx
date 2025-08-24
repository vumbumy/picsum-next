'use client';

import { useEffect } from 'react';
import { ImageCard } from './ImageCard';
import { LoadingState, ErrorMessage } from '@/components/ui';
import { useImageStore } from '@/stores';
import { ImageMetadata } from '@/types';

interface ImageGridProps {
  onImageClick?: (image: ImageMetadata) => void;
  className?: string;
}

export function ImageGrid({ onImageClick, className = '' }: ImageGridProps) {
  const { 
    images, 
    loading, 
    error, 
    hasNextPage,
    fetchImages, 
    fetchMoreImages, 
    clearError 
  } = useImageStore();

  useEffect(() => {
    if (images.length === 0 && !loading) {
      fetchImages();
    }
  }, [images.length, loading, fetchImages]);

  const handleLoadMore = () => {
    if (!loading && hasNextPage) {
      fetchMoreImages();
    }
  };

  const handleRetry = () => {
    clearError();
    fetchImages();
  };

  if (error && images.length === 0) {
    return (
      <ErrorMessage
        message={error}
        onRetry={handleRetry}
        className={className}
      />
    );
  }

  if (loading && images.length === 0) {
    return (
      <LoadingState
        message="Loading images..."
        className={className}
      />
    );
  }

  return (
    <div className={className}>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
        {images.map((image, index) => (
          <ImageCard
            key={image.id}
            image={image}
            onClick={onImageClick}
            priority={index < 10} // Prioritize first 10 images
          />
        ))}
      </div>

      {/* Load More Section */}
      {hasNextPage && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={handleLoadMore}
            disabled={loading}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white font-medium py-3 px-6 rounded-md transition-colors flex items-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Loading...
              </>
            ) : (
              'Load More'
            )}
          </button>
        </div>
      )}

      {/* Error banner for load more errors */}
      {error && images.length > 0 && (
        <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-md">
          <div className="flex items-center justify-between">
            <p className="text-red-800 dark:text-red-200">{error}</p>
            <button
              onClick={handleRetry}
              className="text-red-600 dark:text-red-400 hover:text-red-800 dark:hover:text-red-200 font-medium"
            >
              Retry
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
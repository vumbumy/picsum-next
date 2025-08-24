'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ImageMetadata } from '@/types';
import { LoadingSpinner } from '@/components/ui';

interface ImageCardProps {
  image: ImageMetadata;
  onClick?: (image: ImageMetadata) => void;
  className?: string;
  priority?: boolean;
}

export function ImageCard({ image, onClick, className = '', priority = false }: ImageCardProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const handleClick = () => {
    if (onClick) {
      onClick(image);
    }
  };

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setIsLoading(false);
    setHasError(true);
  };

  return (
    <div
      className={`group relative bg-white dark:bg-gray-800 rounded-lg overflow-hidden shadow-md hover:shadow-lg transition-all duration-200 cursor-pointer ${className}`}
      onClick={handleClick}
    >
      <div className="relative aspect-square overflow-hidden">
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 dark:bg-gray-700">
            <LoadingSpinner size="md" />
          </div>
        )}
        
        {hasError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-gray-100 dark:bg-gray-700">
            <svg
              className="w-12 h-12 text-gray-400 mb-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
            <span className="text-sm text-gray-500">Failed to load</span>
          </div>
        ) : (
          <Image
            src={image.thumbnailUrl}
            alt={`Photo by ${image.author}`}
            fill
            className={`object-cover group-hover:scale-105 transition-transform duration-200 ${isLoading ? 'opacity-0' : 'opacity-100'}`}
            onLoad={handleLoad}
            onError={handleError}
            priority={priority}
          />
        )}
        
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-opacity duration-200" />
        
        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <p className="text-white text-sm font-medium truncate">
            by {image.author}
          </p>
          <p className="text-white/80 text-xs">
            {image.width} × {image.height}
          </p>
        </div>
      </div>
    </div>
  );
}
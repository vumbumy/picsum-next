'use client';

import { MainLayout, ImageGrid } from "@/components";
import { ImageMetadata } from "@/types";

export default function Home() {
  const handleImageClick = (image: ImageMetadata) => {
    console.log('Selected image:', image);
    // TODO: Implement image modal or navigation
  };

  return (
    <MainLayout className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          Picsum Gallery
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Discover beautiful photography from talented creators around the world
        </p>
      </div>
      
      <ImageGrid onImageClick={handleImageClick} />
    </MainLayout>
  );
}

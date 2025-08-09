import React, { useCallback } from 'react';
import { Upload, Image as ImageIcon } from 'lucide-react';

interface ImageUploaderProps {
  onImageUpload: (imageUrl: string) => void;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const handleFileUpload = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        onImageUpload(imageUrl);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const handleDrop = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    const file = event.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const imageUrl = e.target?.result as string;
        onImageUpload(imageUrl);
      };
      reader.readAsDataURL(file);
    }
  }, [onImageUpload]);

  const handleDragOver = useCallback((event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
  }, []);

  return (
    <div className="text-center">
      <h3 className="text-xl font-semibold mb-4 flex items-center justify-center gap-2">
        <ImageIcon className="w-5 h-5" />
        Upload Your Image
      </h3>
      
      <div
        className="border-2 border-dashed border-purple-300 rounded-lg p-8 hover:border-purple-400 transition-colors cursor-pointer"
        onDrop={handleDrop}
        onDragOver={handleDragOver}
      >
        <Upload className="w-12 h-12 mx-auto mb-4 text-purple-300" />
        <p className="text-purple-200 mb-4">
          Drag and drop an image here, or click to select
        </p>
        
        <input
          type="file"
          accept="image/*"
          onChange={handleFileUpload}
          className="hidden"
          id="image-upload"
        />
        
        <label
          htmlFor="image-upload"
          className="inline-block px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white font-medium rounded-lg cursor-pointer transition-colors"
        >
          Choose Image
        </label>
        
        <p className="text-sm text-purple-300 mt-4">
          Supports JPG, PNG, GIF, and WebP formats
        </p>
      </div>
    </div>
  );
};

export default ImageUploader;
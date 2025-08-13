import React from 'react';
import { Download, RotateCcw } from 'lucide-react';

interface ImageComparisonProps {
  originalImage: string;
  processedImage: string;
  onDownload: () => void;
  onNewImage: () => void;
}

const ImageComparison: React.FC<ImageComparisonProps> = ({
  originalImage,
  processedImage,
  onDownload,
  onNewImage
}) => {
  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">
          Dönüşüm Tamamlandı!
        </h2>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-700 text-center">
              Orijinal Görsel
            </h3>
            <div className="relative overflow-hidden rounded-lg shadow-md">
              <img
                src={originalImage}
                alt="Orijinal görsel"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
          
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-gray-700 text-center">
              AI İşlenmiş Görsel
            </h3>
            <div className="relative overflow-hidden rounded-lg shadow-md">
              <img
                src={processedImage}
                alt="İşlenmiş görsel"
                className="w-full h-64 object-cover"
              />
            </div>
          </div>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={onDownload}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Download className="w-5 h-5" />
            <span>İşlenmiş Görseli İndir</span>
          </button>
          
          <button
            onClick={onNewImage}
            className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Başka Görsel Dönüştür</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ImageComparison;
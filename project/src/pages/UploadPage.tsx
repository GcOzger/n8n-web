import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import ImageUploader from '../components/ImageUploader';
import { processImage } from '../utils/api';

const UploadPage: React.FC = () => {
  const navigate = useNavigate();
  const [selectedImageUrl, setSelectedImageUrl] = useState<string>('');
  const [isUploading, setIsUploading] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleImageSelect = async (imageUrl: string) => {
    setSelectedImageUrl(imageUrl);
  };

  const handleProcessImage = async () => {
    if (!selectedImageUrl) return;

    setIsProcessing(true);
    
    try {
      // Process image
      const result = await processImage(selectedImageUrl, 'user-123');
      
      // Navigate to processing page
      navigate(`/processing/${result.id}`, {
        state: {
          originalImage: selectedImageUrl,
          imageId: result.id
        }
      });
    } catch (error) {
      console.error('Error processing image:', error);
      setIsProcessing(false);
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/')}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <ArrowLeft className="w-6 h-6 text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">Görsel Yükle</h1>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">
              Görselinizi Seçin
            </h2>
            <p className="text-lg text-gray-600">
              AI ile dönüştürmek istediğiniz görseli yükleyin
            </p>
          </div>

          <div className="space-y-8">
            {/* Image Uploader */}
            <ImageUploader
              onImageSelect={handleImageSelect}
              isUploading={isUploading}
            />

            {/* Preview */}
            {selectedImageUrl && (
              <div className="bg-white rounded-lg shadow-lg p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                  Görsel Önizleme
                </h3>
                <div className="max-w-md mx-auto">
                  <img
                    src={selectedImageUrl}
                    alt="Seçilen görsel"
                    className="w-full h-64 object-cover rounded-lg shadow-md"
                  />
                </div>
                
                <div className="mt-6 text-center">
                  <button
                    onClick={handleProcessImage}
                    disabled={isProcessing || isUploading}
                    className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {isProcessing ? 'İşleniyor...' : 'Görseli Dönüştür'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

export default UploadPage;
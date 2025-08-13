import React, { useState } from 'react';
import { Link, AlertCircle, Loader2 } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (imageUrl: string) => void;
  isUploading?: boolean;
}

const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageSelect, isUploading = false }) => {
  const [imageUrl, setImageUrl] = useState('');
  const [isValidating, setIsValidating] = useState(false);
  const [error, setError] = useState('');

  const validateImageUrl = async (url: string): Promise<boolean> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => resolve(true);
      img.onerror = () => resolve(false);
      img.src = url;
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!imageUrl.trim()) {
      setError('Lütfen bir görsel URL\'si girin');
      return;
    }

    // Basic URL validation
    try {
      new URL(imageUrl);
    } catch {
      setError('Geçerli bir URL girin');
      return;
    }

    setIsValidating(true);
    setError('');

    // Validate if URL points to an image
    const isValid = await validateImageUrl(imageUrl);
    
    if (!isValid) {
      setError('Bu URL geçerli bir görsel dosyasına işaret etmiyor');
      setIsValidating(false);
      return;
    }

    setIsValidating(false);
    onImageSelect(imageUrl);
  };

  const handleUrlChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setImageUrl(e.target.value);
    setError('');
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex flex-col items-center space-y-6">
          <div className="flex items-center space-x-3">
            <Link className="w-12 h-12 text-blue-500" />
            <div>
              <h3 className="text-xl font-semibold text-gray-800">
                Görsel URL'si Girin
              </h3>
              <p className="text-gray-600">
                Dönüştürmek istediğiniz görselin URL'sini yapıştırın
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="w-full space-y-4">
            <div>
              <input
                type="url"
                value={imageUrl}
                onChange={handleUrlChange}
                placeholder="https://example.com/image.jpg"
                disabled={isUploading || isValidating}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:opacity-50 disabled:cursor-not-allowed"
              />
            </div>

            <button
              type="submit"
              disabled={isUploading || isValidating || !imageUrl.trim()}
              className="w-full px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center space-x-2"
            >
              {isValidating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Görsel Kontrol Ediliyor...</span>
                </>
              ) : isUploading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Yükleniyor...</span>
                </>
              ) : (
                <span>Görseli Yükle</span>
              )}
            </button>
          </form>

          {error && (
            <div className="w-full p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-red-500" />
                <span className="text-red-700 font-medium">{error}</span>
              </div>
            </div>
          )}

          <div className="text-center">
            <p className="text-sm text-gray-500 mb-2">
              Desteklenen formatlar: JPG, PNG, WEBP, GIF
            </p>
            <p className="text-xs text-gray-400">
              Görsel URL'sinin doğrudan bir görsel dosyasına işaret ettiğinden emin olun
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageUploader;
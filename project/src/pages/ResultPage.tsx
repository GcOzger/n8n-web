import React from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import ImageComparison from '../components/ImageComparison';

const ResultPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  
  const originalImage = location.state?.originalImage;
  const processedImage = location.state?.processedImage;

  // Redirect if no images
  if (!originalImage || !processedImage) {
    navigate('/upload');
    return null;
  }

  const handleDownload = () => {
    // Create download link
    const link = document.createElement('a');
    link.href = processedImage;
    link.download = `ai-processed-image-${id}.jpg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleNewImage = () => {
    navigate('/upload');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Dönüşüm Sonucu
          </h1>
          <p className="text-lg text-gray-600">
            AI görselinizi başarıyla işledi!
          </p>
        </div>

        <ImageComparison
          originalImage={originalImage}
          processedImage={processedImage}
          onDownload={handleDownload}
          onNewImage={handleNewImage}
        />
      </div>
    </div>
  );
};

export default ResultPage;
import React, { useState, useEffect } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import ProgressTracker from '../components/ProgressTracker';
import { checkProcessingStatus } from '../utils/api';

const ProcessingPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  
  const [status, setStatus] = useState<'uploading' | 'processing' | 'completed' | 'failed'>('processing');
  const [progress, setProgress] = useState(0);
  
  const originalImage = location.state?.originalImage;
  const imageId = location.state?.imageId || id;

  useEffect(() => {
    if (!originalImage) {
      navigate('/upload');
      return;
    }

    let progressInterval: NodeJS.Timeout;
    let statusCheckTimeout: NodeJS.Timeout;

    // Simulate progress
    progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 90) return prev;
        return prev + Math.random() * 10;
      });
    }, 500);

    // Check status after 3 seconds
    statusCheckTimeout = setTimeout(async () => {
      try {
        const result = await checkProcessingStatus(imageId!);
        
        if (result.status === 'completed') {
          setStatus('completed');
          setProgress(100);
          
          // Navigate to result page after a short delay
          setTimeout(() => {
            navigate(`/result/${imageId}`, {
              state: {
                originalImage,
                processedImage: result.processedUrl
              }
            });
          }, 1500);
        } else if (result.status === 'failed') {
          setStatus('failed');
        }
      } catch (error) {
        console.error('Error checking status:', error);
        setStatus('failed');
      }
    }, 3000);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(statusCheckTimeout);
    };
  }, [imageId, originalImage, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="w-full max-w-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">
            Görsel İşleniyor
          </h1>
          <p className="text-lg text-gray-600">
            AI görselinizi analiz ediyor ve geliştiriyor...
          </p>
        </div>

        <ProgressTracker status={status} progress={progress} />

        {status === 'failed' && (
          <div className="mt-8 text-center">
            <button
              onClick={() => navigate('/upload')}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Tekrar Dene
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProcessingPage;
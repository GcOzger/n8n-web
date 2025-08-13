import React from 'react';
import { Loader2, CheckCircle, AlertCircle } from 'lucide-react';

interface ProgressTrackerProps {
  status: 'uploading' | 'processing' | 'completed' | 'failed';
  progress?: number;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ status, progress = 0 }) => {
  const getStatusInfo = () => {
    switch (status) {
      case 'uploading':
        return {
          icon: <Loader2 className="w-8 h-8 animate-spin text-blue-500" />,
          title: 'Görsel Yükleniyor',
          description: 'Görseliniz sunucuya yükleniyor...',
          color: 'blue'
        };
      case 'processing':
        return {
          icon: <Loader2 className="w-8 h-8 animate-spin text-blue-500" />,
          title: 'AI İşleme Yapıyor',
          description: 'Görseliniz AI tarafından işleniyor...',
          color: 'blue'
        };
      case 'completed':
        return {
          icon: <CheckCircle className="w-8 h-8 text-green-500" />,
          title: 'İşlem Tamamlandı',
          description: 'Görseliniz başarıyla işlendi!',
          color: 'green'
        };
      case 'failed':
        return {
          icon: <AlertCircle className="w-8 h-8 text-red-500" />,
          title: 'İşlem Başarısız',
          description: 'Görsel işlenirken bir hata oluştu.',
          color: 'red'
        };
      default:
        return {
          icon: <Loader2 className="w-8 h-8 animate-spin text-gray-500" />,
          title: 'Bekliyor',
          description: 'İşlem başlatılıyor...',
          color: 'gray'
        };
    }
  };

  const statusInfo = getStatusInfo();

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-white rounded-lg shadow-lg p-8">
        <div className="flex flex-col items-center space-y-6">
          {statusInfo.icon}
          
          <div className="text-center">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {statusInfo.title}
            </h3>
            <p className="text-gray-600">
              {statusInfo.description}
            </p>
          </div>

          {(status === 'uploading' || status === 'processing') && (
            <div className="w-full">
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div 
                  className={`h-2 rounded-full transition-all duration-300 ${
                    statusInfo.color === 'blue' ? 'bg-blue-500' : 'bg-gray-400'
                  }`}
                  style={{ width: `${Math.min(progress, 100)}%` }}
                />
              </div>
              <p className="text-sm text-gray-500 mt-2 text-center">
                {Math.round(progress)}% tamamlandı
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProgressTracker;
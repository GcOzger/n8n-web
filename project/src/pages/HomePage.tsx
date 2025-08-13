import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Upload, Zap, Download, ArrowRight } from 'lucide-react';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: <Upload className="w-8 h-8 text-blue-500" />,
      title: "Görsel Yükle",
      description: "JPG, PNG veya WEBP formatında görselinizi yükleyin"
    },
    {
      icon: <Zap className="w-8 h-8 text-blue-500" />,
      title: "AI İşleme",
      description: "Gelişmiş AI algoritmaları görselinizi dönüştürür"
    },
    {
      icon: <Download className="w-8 h-8 text-blue-500" />,
      title: "Sonucu İndir",
      description: "İşlenmiş görselinizi yüksek kalitede indirin"
    }
  ];

  const examples = [
    {
      before: "https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=400",
      after: "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=400",
      title: "Portre Geliştirme"
    },
    {
      before: "https://images.pexels.com/photos/1366919/pexels-photo-1366919.jpeg?auto=compress&cs=tinysrgb&w=400",
      after: "https://images.pexels.com/photos/1366957/pexels-photo-1366957.jpeg?auto=compress&cs=tinysrgb&w=400",
      title: "Manzara Optimizasyonu"
    },
    {
      before: "https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=400",
      after: "https://images.pexels.com/photos/1040881/pexels-photo-1040881.jpeg?auto=compress&cs=tinysrgb&w=400",
      title: "Renk Düzeltme"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-8 h-8 text-blue-600" />
              <h1 className="text-2xl font-bold text-gray-800">AI Görsel Editör</h1>
            </div>
            <button
              onClick={() => navigate('/upload')}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Başla
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-5xl font-bold text-gray-800 mb-6">
            AI ile Görselinizi
            <span className="text-blue-600 block">Dönüştürün</span>
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Gelişmiş yapay zeka teknolojisi ile görsellerinizi profesyonel kalitede 
            düzenleyin ve geliştirin. Sadece birkaç tıkla muhteşem sonuçlar alın.
          </p>
          <button
            onClick={() => navigate('/upload')}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-blue-600 text-white text-lg font-semibold rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl"
          >
            <span>Hemen Başla</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">
            Nasıl Çalışır?
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h4 className="text-xl font-semibold text-gray-800 mb-3">
                  {feature.title}
                </h4>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Examples */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-gray-800 text-center mb-12">
            Örnek Dönüşümler
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            {examples.map((example, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-4">
                  <h4 className="text-lg font-semibold text-gray-800 mb-4 text-center">
                    {example.title}
                  </h4>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Önce:</p>
                      <img
                        src={example.before}
                        alt="Önce"
                        className="w-full h-32 object-cover rounded"
                      />
                    </div>
                    <div>
                      <p className="text-sm text-gray-600 mb-2">Sonra:</p>
                      <img
                        src={example.after}
                        alt="Sonra"
                        className="w-full h-32 object-cover rounded"
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-blue-600">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl font-bold text-white mb-6">
            Görsellerinizi Dönüştürmeye Hazır mısınız?
          </h3>
          <p className="text-xl text-blue-100 mb-8">
            Ücretsiz olarak başlayın ve AI'ın gücünü keşfedin.
          </p>
          <button
            onClick={() => navigate('/upload')}
            className="inline-flex items-center space-x-2 px-8 py-4 bg-white text-blue-600 text-lg font-semibold rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
          >
            <span>Şimdi Dene</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Sparkles className="w-6 h-6 text-blue-400" />
            <span className="text-xl font-bold">AI Görsel Editör</span>
          </div>
          <p className="text-gray-400">
            © 2024 AI Görsel Editör. Tüm hakları saklıdır.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
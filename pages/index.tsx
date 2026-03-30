import { useState, useCallback } from 'react';
import Head from 'next/head';
import { Image as ImageIcon, Github, Heart } from 'lucide-react';
import ApiKeyInput from '../components/ApiKeyInput';
import ImageUploader from '../components/ImageUploader';
import ResultViewer from '../components/ResultViewer';

export default function Home() {
  const [apiKey, setApiKey] = useState('');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [originalPreview, setOriginalPreview] = useState<string>('');
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageSelect = useCallback((file: File) => {
    setSelectedFile(file);
    const url = URL.createObjectURL(file);
    setOriginalPreview(url);
    setResultImage(null);
    setError(null);
    
    // 自动开始处理
    processImage(file);
  }, []);

  const handleClear = useCallback(() => {
    if (originalPreview) {
      URL.revokeObjectURL(originalPreview);
    }
    if (resultImage) {
      URL.revokeObjectURL(resultImage);
    }
    setSelectedFile(null);
    setOriginalPreview('');
    setResultImage(null);
    setError(null);
  }, [originalPreview, resultImage]);

  const processImage = async (file: File) => {
    const key = apiKey.trim();
    if (!key) {
      setError('请先输入 Remove.bg API Key');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const formData = new FormData();
      formData.append('image_file', file);
      formData.append('size', 'auto');

      const response = await fetch('https://api.remove.bg/v1.0/removebg', {
        method: 'POST',
        headers: {
          'X-Api-Key': key,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        const errorMessage = errorData.errors?.[0]?.title || errorData.error || '';
        
        if (response.status === 402) {
          throw new Error('API 额度已用完，请检查您的 Remove.bg 账户');
        } else if (response.status === 403) {
          throw new Error('API Key 无效，请检查是否正确');
        } else if (response.status === 429) {
          throw new Error('请求过于频繁，请稍后再试');
        } else {
          throw new Error(errorMessage || `处理失败 (${response.status})`);
        }
      }

      const blob = await response.blob();
      const resultUrl = URL.createObjectURL(blob);
      setResultImage(resultUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : '网络错误，请检查网络连接');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <Head>
        <title>AI 背景去除工具 | Remove.bg</title>
        <meta name="description" content="一键去除图片背景，简单、快速、免费" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <main className="min-h-screen py-8 px-4 sm:py-12 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-16 h-16 mb-4 bg-white rounded-2xl shadow-lg">
              <ImageIcon className="w-8 h-8 text-primary-500" />
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-2">
              AI 背景去除
            </h1>
            <p className="text-white/80">
              Powered by <span className="font-semibold">Remove.bg</span>
            </p>
          </div>

          {/* Main Card */}
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
            <div className="p-6 sm:p-10">
              {/* API Key Input */}
              <ApiKeyInput apiKey={apiKey} onApiKeyChange={setApiKey} />

              {/* Image Upload */}
              {!resultImage && !isLoading && (
                <ImageUploader
                  onImageSelect={handleImageSelect}
                  selectedFile={selectedFile}
                  onClear={handleClear}
                />
              )}

              {/* Result Viewer */}
              {(resultImage || isLoading || error) && (
                <ResultViewer
                  originalImage={originalPreview}
                  resultImage={resultImage}
                  isLoading={isLoading}
                  error={error}
                  onReset={handleClear}
                />
              )}
            </div>

            {/* Footer */}
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-100">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-gray-500">
                <div className="flex items-center gap-1">
                  <span>Made with</span>
                  <Heart className="w-4 h-4 text-red-500 fill-red-500" />
                  <span>by OpenClaw</span>
                </div>
                <div className="flex items-center gap-4">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-gray-700 transition-colors"
                  >
                    <Github className="w-4 h-4" />
                    <span>GitHub</span>
                  </a>
                  <a
                    href="https://www.remove.bg/api"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gray-700 transition-colors"
                  >
                    API 文档
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center text-white">
              <div className="text-2xl mb-2">⚡</div>
              <h3 className="font-medium mb-1">快速处理</h3>
              <p className="text-sm text-white/70">5 秒内完成背景去除</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center text-white">
              <div className="text-2xl mb-2">🔒</div>
              <h3 className="font-medium mb-1">隐私安全</h3>
              <p className="text-sm text-white/70">图片仅在浏览器处理</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4 text-center text-white">
              <div className="text-2xl mb-2">💰</div>
              <h3 className="font-medium mb-1">免费使用</h3>
              <p className="text-sm text-white/70">使用自己的 API Key</p>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

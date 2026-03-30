import { Download, RefreshCw, AlertCircle } from 'lucide-react';

interface ResultViewerProps {
  originalImage: string;
  resultImage: string | null;
  isLoading: boolean;
  error: string | null;
  onReset: () => void;
}

export default function ResultViewer({
  originalImage,
  resultImage,
  isLoading,
  error,
  onReset,
}: ResultViewerProps) {
  if (isLoading) {
    return (
      <div className="text-center py-16">
        <div className="relative w-16 h-16 mx-auto mb-6">
          <div className="absolute inset-0 border-4 border-gray-200 rounded-full"></div>
          <div className="absolute inset-0 border-4 border-primary-500 rounded-full border-t-transparent animate-spin"></div>
        </div>
        <p className="text-lg text-gray-700 font-medium">🤖 AI 正在处理中...</p>
        <p className="text-sm text-gray-500 mt-2">预计需要 2-5 秒</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="font-medium text-red-900">处理失败</h4>
            <p className="text-sm text-red-700 mt-1">{error}</p>
            <button
              onClick={onReset}
              className="mt-3 text-sm text-red-600 hover:text-red-800 font-medium"
            >
              重新上传
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (!resultImage) return null;

  return (
    <div className="space-y-6">
      <div className="text-center">
        <h3 className="text-xl font-semibold text-gray-900">✨ 处理完成！</h3>
        <p className="text-sm text-gray-500 mt-1">左右对比查看效果</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* 原图 */}
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-3 text-center">原图</h4>
          <div className="aspect-square rounded-lg overflow-hidden bg-gray-200">
            <img
              src={originalImage}
              alt="Original"
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* 结果图 */}
        <div className="bg-gray-50 rounded-xl p-4 border border-gray-200">
          <h4 className="text-sm font-medium text-gray-700 mb-3 text-center">去除背景后</h4>
          <div className="aspect-square rounded-lg overflow-hidden checkerboard">
            <img
              src={resultImage}
              alt="Result"
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      </div>

      {/* 操作按钮 */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={resultImage}
          download="no-bg.png"
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-green-500 hover:bg-green-600 text-white font-medium rounded-xl transition-colors shadow-lg shadow-green-500/30"
        >
          <Download className="w-5 h-5" />
          下载结果 (PNG)
        </a>
        <button
          onClick={onReset}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium rounded-xl transition-colors"
        >
          <RefreshCw className="w-5 h-5" />
          处理新图片
        </button>
      </div>
    </div>
  );
}

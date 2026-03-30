import { useState, useCallback } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  onImageSelect: (file: File) => void;
  selectedFile: File | null;
  onClear: () => void;
}

export default function ImageUploader({ onImageSelect, selectedFile, onClear }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFile(files[0]);
    }
  }, []);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  }, []);

  const handleFile = (file: File) => {
    // 验证文件类型
    if (!file.type.startsWith('image/')) {
      alert('请上传图片文件（JPG 或 PNG）');
      return;
    }

    // 验证文件大小 (12MB)
    if (file.size > 12 * 1024 * 1024) {
      alert('文件过大，请上传小于 12MB 的图片');
      return;
    }

    // 创建预览
    const url = URL.createObjectURL(file);
    setPreviewUrl(url);
    onImageSelect(file);
  };

  const handleClear = () => {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl('');
    onClear();
  };

  if (selectedFile) {
    return (
      <div className="relative bg-gray-50 rounded-2xl p-6 border-2 border-dashed border-primary-500">
        <button
          onClick={handleClear}
          className="absolute top-2 right-2 p-1.5 bg-white rounded-full shadow-md hover:shadow-lg transition-shadow text-gray-500 hover:text-red-500"
        >
          <X className="w-4 h-4" />
        </button>
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-lg overflow-hidden bg-gray-100 flex-shrink-0">
            <img
              src={previewUrl}
              alt="Preview"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="font-medium text-gray-900 truncate">{selectedFile.name}</p>
            <p className="text-sm text-gray-500">
              {(selectedFile.size / 1024 / 1024).toFixed(2)} MB
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => document.getElementById('fileInput')?.click()}
      className={`
        relative cursor-pointer bg-gray-50 rounded-2xl p-12 border-2 border-dashed
        transition-all duration-300 ease-in-out
        ${isDragging 
          ? 'border-primary-600 bg-blue-50 scale-[1.02]' 
          : 'border-gray-300 hover:border-primary-500 hover:bg-gray-100'
        }
      `}
    >
      <input
        id="fileInput"
        type="file"
        accept="image/*"
        onChange={handleFileInput}
        className="hidden"
      />
      <div className="text-center">
        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-primary-500 to-secondary-500 rounded-2xl flex items-center justify-center shadow-lg">
          <Upload className="w-8 h-8 text-white" />
        </div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">
          拖放图片到此处
        </h3>
        <p className="text-gray-500 mb-2">或点击选择文件</p>
        <div className="flex items-center justify-center gap-2 text-sm text-gray-400">
          <ImageIcon className="w-4 h-4" />
          <span>支持 JPG、PNG（最大 12MB）</span>
        </div>
      </div>
    </div>
  );
}

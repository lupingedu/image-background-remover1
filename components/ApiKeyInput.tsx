import { useState, useEffect } from 'react';
import { Key, Eye, EyeOff, ExternalLink } from 'lucide-react';

interface ApiKeyInputProps {
  apiKey: string;
  onApiKeyChange: (key: string) => void;
}

export default function ApiKeyInput({ apiKey, onApiKeyChange }: ApiKeyInputProps) {
  const [showKey, setShowKey] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    // 从 localStorage 读取
    const savedKey = localStorage.getItem('removebg_api_key');
    if (savedKey) {
      onApiKeyChange(savedKey);
    }
  }, [onApiKeyChange]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    onApiKeyChange(value);
    localStorage.setItem('removebg_api_key', value);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  return (
    <div className="bg-gray-50 rounded-xl p-4 mb-6 border border-gray-200">
      <div className="flex items-center gap-2 mb-2">
        <Key className="w-4 h-4 text-primary-500" />
        <label className="text-sm font-medium text-gray-700">
          Remove.bg API Key
        </label>
        <a
          href="https://www.remove.bg/api"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-primary-500 hover:text-primary-600 flex items-center gap-0.5 ml-auto"
        >
          免费获取
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
      <div className="relative">
        <input
          type={showKey ? 'text' : 'password'}
          value={apiKey}
          onChange={handleChange}
          placeholder="输入你的 API Key，仅保存在本地浏览器"
          className="w-full px-4 py-2.5 pr-20 border-2 border-gray-200 rounded-lg focus:border-primary-500 focus:outline-none transition-colors text-sm"
        />
        <button
          type="button"
          onClick={() => setShowKey(!showKey)}
          className="absolute right-12 top-1/2 -translate-y-1/2 p-1.5 text-gray-400 hover:text-gray-600"
        >
          {showKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
        {isSaved && (
          <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs text-green-600 font-medium">
            已保存
          </span>
        )}
      </div>
      <p className="text-xs text-gray-500 mt-2">
        💡 API Key 仅存储在您的浏览器本地，不会上传到任何服务器
      </p>
    </div>
  );
}

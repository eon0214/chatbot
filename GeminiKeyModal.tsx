import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  KeyRound,
  ShieldAlert,
  Trash2,
  X,
} from 'lucide-react';

interface GeminiKeyModalProps {
  isOpen: boolean;
  onClose: () => void;
  hasKey: boolean;
  onSaveKey: (apiKey: string) => void;
  onClearKey: () => void;
}

export function GeminiKeyModal({
  isOpen,
  onClose,
  hasKey,
  onSaveKey,
  onClearKey,
}: GeminiKeyModalProps) {
  const [apiKeyInput, setApiKeyInput] = useState('');
  const [errorText, setErrorText] = useState<string | null>(null);
  const [noticeText, setNoticeText] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) {
      setApiKeyInput('');
      setErrorText(null);
      setNoticeText(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = apiKeyInput.trim();
    if (!trimmed) {
      setErrorText('Gemini API 키를 입력해 주세요.');
      return;
    }

    onSaveKey(trimmed);
    setApiKeyInput('');
    setErrorText(null);
    setNoticeText('현재 탭의 sessionStorage에 임시 저장되었습니다. 이제 [질문하기]를 사용할 수 있습니다.');
  };

  const handleClear = () => {
    onClearKey();
    setApiKeyInput('');
    setErrorText(null);
    setNoticeText('임시 저장된 Gemini API 키를 삭제했습니다.');
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="gemini-key-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1C1917]/45 backdrop-blur-[2px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-lg bg-[#FBF9F5] border border-[#E5DEC9] rounded-xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 bg-white border-b border-[#E5DEC9]">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#1B4332]" aria-hidden="true" />
            <h2
              id="gemini-key-modal-title"
              className="font-serif text-lg font-semibold text-[#1C1917]"
            >
              Gemini API 키 설정
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="설정창 닫기"
            className="p-1.5 text-[#5C554C] hover:text-[#1C1917] hover:bg-[#F5F1E8] rounded-md transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
          {/* Status */}
          <div
            className={`border rounded-lg p-4 space-y-1.5 ${
              hasKey
                ? 'text-[#1B4332] bg-[#ECFDF5] border-[#A7F3D0]'
                : 'text-[#5C554C] bg-[#F5F1E8] border-[#E5DEC9]'
            }`}
          >
            <div className="flex items-center gap-2 text-sm font-semibold">
              {hasKey ? (
                <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              ) : (
                <Clock className="w-4 h-4 shrink-0" aria-hidden="true" />
              )}
              <span>
                현재 상태: {hasKey ? '임시 저장됨 (현재 탭)' : '키 미입력'}
              </span>
            </div>
            <p className="text-xs leading-relaxed">
              {hasKey
                ? '입력한 키가 현재 브라우저 탭의 sessionStorage에 보관되어 있습니다. 탭을 닫으면 자동으로 사라집니다.'
                : '아직 API 키가 입력되지 않았습니다. 본인의 Gemini API 키를 입력하면 정적 웹앱에서 바로 학사 안내를 받을 수 있습니다.'}
            </p>
          </div>

          {/* Security Notice */}
          <div className="bg-white border border-[#E5DEC9] rounded-lg p-4 space-y-2">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#78350F]">
              <ShieldAlert className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>정적 웹사이트(브라우저 직접 호출) 보안 안내</span>
            </div>
            <p className="text-xs leading-relaxed text-[#4A453E]">
              이 앱은 별도 서버 없이 GitHub Pages에서 동작하는 정적 웹앱입니다. 입력하신 API 키는{' '}
              <code className="font-mono text-[#1C1917]">sessionStorage</code>에만 임시 보관되어 브라우저 탭을 닫으면 즉시 삭제되지만, 브라우저에서 직접 API를 호출하므로 네트워크 요청상 키가 노출될 수 있습니다.
            </p>
            <p className="text-xs leading-relaxed text-[#5C554C]">
              개인용으로 발급받고 도메인(HTTP 리퍼러) 제한이 설정된 키를 사용하시고, 공용 PC에서는 사용 후 반드시 [임시 키 삭제]를 눌러 주세요.
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-3">
            <label
              htmlFor="gemini-api-key-input"
              className="block text-xs font-semibold text-[#1C1917]"
            >
              본인의 Gemini API 키 입력
            </label>
            <input
              id="gemini-api-key-input"
              type="password"
              autoComplete="off"
              spellCheck={false}
              value={apiKeyInput}
              onChange={(e) => setApiKeyInput(e.target.value)}
              placeholder="AIza... 형태의 Gemini API 키를 입력하세요"
              className="w-full bg-white border border-[#E5DEC9] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15 rounded-lg px-3.5 py-2.5 text-sm text-[#1C1917] placeholder:text-[#8C8377]"
            />

            {errorText && (
              <p role="alert" className="text-xs text-[#991B1B] font-medium">
                {errorText}
              </p>
            )}
            {noticeText && (
              <p className="text-xs text-[#1B4332] font-medium">
                {noticeText}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <button
                type="button"
                disabled={!hasKey}
                onClick={handleClear}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#991B1B] bg-white border border-[#FECACA] hover:bg-[#FEF2F2] disabled:opacity-45 disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>임시 키 삭제</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-xs font-medium text-[#5C554C] hover:text-[#1C1917] bg-white border border-[#E5DEC9] hover:bg-[#F5F1E8] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  닫기
                </button>
                <button
                  type="submit"
                  disabled={!apiKeyInput.trim()}
                  className="px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143326] disabled:bg-[#94A39B] disabled:cursor-not-allowed rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                >
                  임시 저장
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

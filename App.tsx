import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  BookMarked,
  CornerDownLeft,
  KeyRound,
  Loader2,
  RotateCcw,
  Send,
  Sparkles,
} from 'lucide-react';
import heroDeskImg from './assets/images/humanities_study_desk_1796971673046.jpg';
import { HUMANITIES_MAJORS, getMajorById } from './data/humanitiesCurricula.ts';
import {
  GeminiAdvisorError,
  requestGeminiAdvice,
} from './services/geminiAdvisor.ts';
import type { AdviceCard, MajorId } from './types/academic.ts';
import { MajorGuideRail } from './components/MajorGuideRail.tsx';
import { AnswerCard } from './components/AnswerCard.tsx';
import { GeminiKeyModal } from './components/GeminiKeyModal.tsx';

const STORAGE_CARDS_KEY = 'humanities_advisor_cards_v1';
const STORAGE_MAJOR_KEY = 'humanities_advisor_major_v1';
const SESSION_API_KEY_STORAGE = 'humanities_advisor_gemini_key';

function loadStoredCards(): AdviceCard[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_CARDS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as AdviceCard[]) : [];
  } catch {
    return [];
  }
}

function loadStoredMajor(): MajorId {
  try {
    const raw = window.localStorage.getItem(STORAGE_MAJOR_KEY);
    if (raw && HUMANITIES_MAJORS.some((m) => m.id === raw)) {
      return raw as MajorId;
    }
  } catch {
    // ignore storage errors
  }
  return 'common';
}

function loadSessionApiKey(): string {
  try {
    return window.sessionStorage.getItem(SESSION_API_KEY_STORAGE) ?? '';
  } catch {
    return '';
  }
}

export default function App() {
  const [selectedMajorId, setSelectedMajorId] = useState<MajorId>(() => loadStoredMajor());
  const [cards, setCards] = useState<AdviceCard[]>(() => loadStoredCards());
  const [apiKey, setApiKey] = useState<string>(() => loadSessionApiKey());
  const [questionInput, setQuestionInput] = useState('');
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastFailedQuestion, setLastFailedQuestion] = useState<string | null>(null);
  const [feedScope, setFeedScope] = useState<'all' | 'major'>('all');
  const [confirmClear, setConfirmClear] = useState(false);
  const [heroImageError, setHeroImageError] = useState(false);
  const [isKeyModalOpen, setIsKeyModalOpen] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const composerSectionRef = useRef<HTMLElement>(null);

  const activeMajor = getMajorById(selectedMajorId);
  const hasApiKey = apiKey.trim().length > 0;

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_MAJOR_KEY, selectedMajorId);
    } catch {
      // ignore
    }
  }, [selectedMajorId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_CARDS_KEY, JSON.stringify(cards));
    } catch {
      // ignore
    }
  }, [cards]);

  const handleSaveApiKey = (newKey: string) => {
    const trimmed = newKey.trim();
    setApiKey(trimmed);
    setErrorMsg(null);
    try {
      window.sessionStorage.setItem(SESSION_API_KEY_STORAGE, trimmed);
    } catch {
      // ignore
    }
  };

  const handleClearApiKey = () => {
    setApiKey('');
    try {
      window.sessionStorage.removeItem(SESSION_API_KEY_STORAGE);
    } catch {
      // ignore
    }
  };

  const submitQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed) {
      setErrorMsg('질문 내용을 입력해 주세요.');
      textareaRef.current?.focus();
      return;
    }
    if (isLoading) return;

    if (!hasApiKey) {
      setErrorMsg(
        'Gemini API 키가 입력되지 않았습니다. 상단의 [API 키 설정]에서 본인의 키를 입력해 주세요.'
      );
      setIsKeyModalOpen(true);
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    setLastFailedQuestion(null);
    setPendingQuestion(trimmed);
    setConfirmClear(false);

    try {
      const recentContext = cards.slice(0, 3).map((c) => ({
        question: c.question,
        summary: c.summary,
      }));

      const payload = await requestGeminiAdvice({
        apiKey,
        question: trimmed,
        majorId: selectedMajorId,
        recentContext,
      });

      const newCard: AdviceCard = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        majorId: selectedMajorId,
        majorName: activeMajor.name,
        question: trimmed,
        category: payload.category || '학사안내',
        title: payload.title || trimmed,
        summary: payload.summary || '',
        criteria: Array.isArray(payload.criteria) ? payload.criteria : [],
        cautions: Array.isArray(payload.cautions) ? payload.cautions : [],
        contact:
          payload.contact || `${activeMajor.officeLocation} (${activeMajor.officePhone})`,
        followUpQuestions: Array.isArray(payload.followUpQuestions)
          ? payload.followUpQuestions
          : [],
        createdAt: new Date().toISOString(),
      };

      setCards((prev) => [newCard, ...prev]);
      setQuestionInput('');
      setPendingQuestion(null);
    } catch (err: unknown) {
      if (err instanceof GeminiAdvisorError && err.isAuthError) {
        setIsKeyModalOpen(true);
      }
      const message =
        err instanceof Error
          ? err.message
          : '학사 안내를 생성하는 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.';
      setErrorMsg(message);
      setLastFailedQuestion(trimmed);
      setPendingQuestion(null);
    } finally {
      setIsLoading(false);
    }
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void submitQuestion(questionInput);
  };

  const handleTextareaKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey && !e.nativeEvent.isComposing) {
      e.preventDefault();
      void submitQuestion(questionInput);
    }
  };

  const handleDeleteCard = (id: string) => {
    setCards((prev) => prev.filter((c) => c.id !== id));
  };

  const handleClearAllCards = () => {
    if (!confirmClear) {
      setConfirmClear(true);
      return;
    }
    setCards([]);
    setConfirmClear(false);
  };

  const visibleCards =
    feedScope === 'major'
      ? cards.filter((c) => c.majorId === selectedMajorId)
      : cards;

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917] flex flex-col">
      {/* Top Bar Contract: 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-30 bg-[#FBF9F5]/95 backdrop-blur-sm border-b border-[#E5DEC9]">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="font-serif text-lg font-bold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0"
          >
            인문대학 학사안내
          </a>

          <nav
            aria-label="주요 섹션 이동"
            className="hidden md:flex items-center gap-6 text-sm font-medium text-[#5C554C]"
          >
            <a
              href="#major-guide"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              전공 가이드
            </a>
            <a
              href="#question-composer"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              질문하기
            </a>
            <a
              href="#answer-feed"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              답변 카드
            </a>
            <a
              href="#office-info"
              className="hover:text-[#1C1917] hover:underline underline-offset-4 transition-colors whitespace-nowrap shrink-0"
            >
              행정실 안내
            </a>
          </nav>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setIsKeyModalOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
              <span>API 키 설정</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-[1320px] w-full mx-auto px-6 lg:px-10 py-8 lg:py-12">
        {/* Editorial Page Masthead */}
        <section className="pb-8 mb-8 border-b border-[#E5DEC9]">
          <div className="max-w-3xl space-y-3">
            <p className="text-xs font-medium tracking-wider text-[#6B645B]">
              인문대학 학부생 학사 상담 아카이브 · 6개 주요 전공 및 공통 학칙 지원
            </p>
            <h1 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#1C1917] leading-tight text-balance">
              전공 이수부터 졸업 요건까지, 한눈에 읽히는 학사 안내
            </h1>
            <p className="text-[15px] sm:text-base leading-relaxed text-[#4A453E]">
              궁금한 전공을 선택한 뒤 질문을 입력해 보세요. 핵심 결론과 세부 이수 기준, 놓치기 쉬운 주의사항과 학과 행정실 문의처까지 구조화된 카드로 정리해 드립니다.
            </p>
          </div>
        </section>

        {/* Two-Column Asymmetric Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Main Advising Canvas */}
          <div className="lg:col-span-8 lg:order-2 space-y-8">
            {/* Major Filter Selector */}
            <section aria-label="전공 선택 필터" className="space-y-3">
              <div className="flex items-center justify-between gap-4">
                <span className="text-xs font-semibold tracking-wide text-[#5C554C]">
                  안내받을 전공 선택
                </span>
                <span className="text-xs text-[#6B645B] hidden sm:inline">
                  선택한 전공의 학사 규정을 기준으로 답변합니다
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {HUMANITIES_MAJORS.map((major) => {
                  const isActive = major.id === selectedMajorId;
                  return (
                    <button
                      key={major.id}
                      type="button"
                      onClick={() => setSelectedMajorId(major.id)}
                      className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#1B4332] text-white border-[#1B4332]'
                          : 'bg-white text-[#292524] border-[#E5DEC9] hover:bg-[#F5F1E8]'
                      }`}
                    >
                      {major.name}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Question Input Composer */}
            <section
              id="question-composer"
              ref={composerSectionRef}
              className="bg-white border border-[#E5DEC9] rounded-xl p-5 sm:p-6 space-y-4 shadow-[0_1px_2px_rgba(28,25,23,0.03)]"
            >
              <form onSubmit={handleFormSubmit} className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="academic-question-input"
                    className="text-sm font-semibold text-[#1C1917]"
                  >
                    {activeMajor.name} 학사 질문 입력
                  </label>

                  <div className="flex items-center gap-3 text-xs">
                    <button
                      type="button"
                      onClick={() => setIsKeyModalOpen(true)}
                      className={`font-medium hover:underline underline-offset-4 cursor-pointer ${
                        hasApiKey ? 'text-[#1B4332]' : 'text-[#78350F]'
                      }`}
                    >
                      {hasApiKey
                        ? 'Gemini API 키 입력됨 (현재 탭 유지)'
                        : 'Gemini API 키 미입력'}
                    </button>
                    <span aria-hidden="true" className="text-[#D6CEBE]">
                      ·
                    </span>
                    <span className="text-[#6B645B] font-mono tabular-nums">
                      {questionInput.length} / 1000
                    </span>
                  </div>
                </div>

                {/* Missing API Key Prompt */}
                {!hasApiKey && (
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-4 py-3 bg-[#F5F1E8] border border-[#E5DEC9] rounded-lg text-xs text-[#4A453E]">
                    <span>
                      아직 Gemini API 키가 입력되지 않았습니다. 상단의 [API 키 설정]에서 본인의 API 키를 입력하면 AI 학사 안내 카드를 생성할 수 있습니다(키를 입력하지 않아도 왼쪽 전공 가이드 탐색은 가능합니다).
                    </span>
                    <button
                      type="button"
                      onClick={() => setIsKeyModalOpen(true)}
                      className="px-3 py-1.5 text-xs font-semibold text-[#1B4332] bg-white border border-[#E5DEC9] hover:bg-[#FBF9F5] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      API 키 입력하기
                    </button>
                  </div>
                )}

                <textarea
                  id="academic-question-input"
                  ref={textareaRef}
                  rows={3}
                  maxLength={1000}
                  value={questionInput}
                  onChange={(e) => setQuestionInput(e.target.value)}
                  onKeyDown={handleTextareaKeyDown}
                  placeholder={`예: ${activeMajor.suggestedQuestions[0]}`}
                  className="w-full resize-none bg-[#FBF9F5] border border-[#E5DEC9] focus:border-[#1B4332] focus:outline-none focus:ring-2 focus:ring-[#1B4332]/15 rounded-lg px-4 py-3 text-[15px] leading-relaxed text-[#1C1917] placeholder:text-[#8C8377] transition-colors"
                />

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-1.5 text-xs text-[#6B645B]">
                    <CornerDownLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Enter로 바로 질문 · Shift+Enter로 줄바꿈</span>
                  </div>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1B4332] hover:bg-[#143326] disabled:bg-[#94A39B] disabled:cursor-not-allowed rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[42px]"
                  >
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                        <span>답변 작성 중...</span>
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" aria-hidden="true" />
                        <span>질문하기</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Suggested Quick Questions */}
              <div className="pt-4 border-t border-[#EAE3D2] space-y-2.5">
                <div className="flex items-center gap-1.5 text-xs font-medium text-[#5C554C]">
                  <Sparkles className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                  <span>{activeMajor.name} 추천 질문 바로 묻기</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeMajor.suggestedQuestions.map((q) => (
                    <button
                      key={q}
                      type="button"
                      disabled={isLoading}
                      onClick={() => void submitQuestion(q)}
                      className="px-3.5 py-2.5 text-xs leading-relaxed text-left text-[#292524] bg-[#FBF9F5] hover:bg-[#F2EDE4] border border-[#E5DEC9] rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            </section>

            {/* Error Boundary Banner */}
            {errorMsg && (
              <div
                role="alert"
                className="bg-[#FEF2F2] border border-[#FECACA] rounded-xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-[#991B1B] shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <div className="text-sm font-semibold text-[#7F1D1D]">
                      안내 카드를 불러오지 못했습니다
                    </div>
                    <p className="text-sm text-[#991B1B]">{errorMsg}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {!hasApiKey ? (
                    <button
                      type="button"
                      onClick={() => setIsKeyModalOpen(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-white bg-[#1B4332] hover:bg-[#143326] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <KeyRound className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>API 키 설정</span>
                    </button>
                  ) : (
                    lastFailedQuestion && (
                      <button
                        type="button"
                        onClick={() => void submitQuestion(lastFailedQuestion)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#7F1D1D] bg-white border border-[#FCA5A5] hover:bg-[#FEE2E2] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>다시 시도</span>
                      </button>
                    )
                  )}
                </div>
              </div>
            )}

            {/* Answer Cards Feed */}
            <section id="answer-feed" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E5DEC9]">
                <div className="flex items-baseline gap-2.5">
                  <h2 className="font-serif text-xl font-semibold text-[#1C1917]">
                    답변 카드 기록
                  </h2>
                  <span className="font-mono tabular-nums text-xs text-[#6B645B]">
                    {visibleCards.length}건
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center p-1 bg-[#F2EDE4] rounded-lg border border-[#E5DEC9]">
                    <button
                      type="button"
                      onClick={() => setFeedScope('all')}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        feedScope === 'all'
                          ? 'bg-white text-[#1C1917] shadow-sm'
                          : 'text-[#5C554C] hover:text-[#1C1917]'
                      }`}
                    >
                      전체 보기
                    </button>
                    <button
                      type="button"
                      onClick={() => setFeedScope('major')}
                      className={`px-3 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        feedScope === 'major'
                          ? 'bg-white text-[#1C1917] shadow-sm'
                          : 'text-[#5C554C] hover:text-[#1C1917]'
                      }`}
                    >
                      {activeMajor.name}만
                    </button>
                  </div>

                  {cards.length > 0 && (
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={handleClearAllCards}
                        className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                          confirmClear
                            ? 'bg-[#991B1B] text-white border-[#991B1B]'
                            : 'bg-white text-[#5C554C] border-[#E5DEC9] hover:text-[#991B1B]'
                        }`}
                      >
                        {confirmClear ? '정말 모두 삭제할까요?' : '기록 비우기'}
                      </button>
                      {confirmClear && (
                        <button
                          type="button"
                          onClick={() => setConfirmClear(false)}
                          className="px-2.5 py-1.5 text-xs font-medium text-[#5C554C] hover:text-[#1C1917] cursor-pointer"
                        >
                          취소
                        </button>
                      )}
                    </div>
                  )}
                </div>
              </div>

              {/* Loading Card Preview */}
              {isLoading && pendingQuestion && (
                <div className="bg-white border border-[#E5DEC9] rounded-xl p-6 sm:p-8 space-y-5">
                  <div className="space-y-2 pb-4 border-b border-[#EAE3D2]">
                    <div className="flex items-center gap-2 text-xs text-[#6B645B]">
                      <span className="font-semibold text-[#1B4332]">
                        {activeMajor.name}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>답변 카드 생성 중</span>
                    </div>
                    <p className="text-sm font-medium text-[#1C1917]">
                      Q. {pendingQuestion}
                    </p>
                  </div>
                  <div className="space-y-3 animate-pulse">
                    <div className="h-4 bg-[#EFEAE0] rounded w-1/3" />
                    <div className="h-3.5 bg-[#F5F1E8] rounded w-full" />
                    <div className="h-3.5 bg-[#F5F1E8] rounded w-5/6" />
                    <div className="pt-3 h-3.5 bg-[#F5F1E8] rounded w-2/3" />
                  </div>
                </div>
              )}

              {/* Card List or Editorial Empty State */}
              {visibleCards.length > 0 ? (
                <div className="space-y-5">
                  {visibleCards.map((card) => (
                    <AnswerCard
                      key={card.id}
                      card={card}
                      onDelete={handleDeleteCard}
                      onFollowUp={(q) => void submitQuestion(q)}
                      isLoading={isLoading}
                    />
                  ))}
                </div>
              ) : (
                !isLoading && (
                  <div className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden">
                    <div className="aspect-[16/9] w-full bg-[#EFEAE0] relative overflow-hidden">
                      {!heroImageError ? (
                        <img
                          src={heroDeskImg}
                          alt="아침 햇살이 드는 인문학 도서관 열람실 책상과 펼쳐진 전공 서적"
                          referrerPolicy="no-referrer"
                          onError={() => setHeroImageError(true)}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#F5F1E8] to-[#E8E0D0] text-[#4A453E] p-6">
                          <BookMarked className="w-10 h-10 text-[#1B4332]" aria-hidden="true" />
                          <span className="font-serif text-base font-medium">
                            인문대학 학사 안내 아카이브
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="p-6 sm:p-8 space-y-3">
                      <div className="text-xs font-medium text-[#6B645B]">
                        {feedScope === 'major' && cards.length > 0
                          ? `${activeMajor.name} 필터 결과 없음`
                          : '첫 번째 학사 상담 시작하기'}
                      </div>
                      <h3 className="font-serif text-xl font-semibold text-[#1C1917] text-balance">
                        {feedScope === 'major' && cards.length > 0
                          ? `${activeMajor.name}으로 등록된 답변 카드가 아직 없습니다.`
                          : '궁금한 전공 학사 규정을 질문 카드로 받아보세요.'}
                      </h3>
                      <p className="text-sm leading-relaxed text-[#4A453E] max-w-prose">
                        {feedScope === 'major' && cards.length > 0
                          ? '상단의 추천 질문 버튼을 클릭하거나 질문 입력창에 궁금한 내용을 입력하면 즉시 이 전공 기준의 안내 카드가 생성됩니다.'
                          : '상단 [API 키 설정]에 본인의 Gemini API 키를 입력한 뒤 질문을 적고 [질문하기] 버튼을 누르거나 추천 질문을 선택하면, 핵심 요약 · 세부 기준 · 주의사항 및 문의처가 담긴 카드가 생성됩니다.'}
                      </p>
                    </div>
                  </div>
                )
              )}
            </section>
          </div>

          {/* Left Editorial Reference Rail */}
          <div className="lg:col-span-4 lg:order-1">
            <MajorGuideRail
              major={activeMajor}
              onSelectQuestion={(q) => void submitQuestion(q)}
              isLoading={isLoading}
            />
          </div>
        </div>
      </main>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#E5DEC9] bg-[#F5F1E8]/60 mt-12">
        <div className="max-w-[1320px] mx-auto px-6 lg:px-10 py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#6B645B]">
          <span>
            인문대학 전공 학사 안내 · 표준 인문대 학칙 데이터 기반 안내 (세부 기준은 소속 대학 학사요람 우선)
          </span>
          <span>API 키는 sessionStorage에 임시 보관되며 탭을 닫으면 사라집니다</span>
        </div>
      </footer>

      <GeminiKeyModal
        isOpen={isKeyModalOpen}
        onClose={() => setIsKeyModalOpen(false)}
        hasKey={hasApiKey}
        onSaveKey={handleSaveApiKey}
        onClearKey={handleClearApiKey}
      />
    </div>
  );
}

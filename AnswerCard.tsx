import { useState } from 'react';
import { motion } from 'motion/react';
import { AlertTriangle, ArrowUpRight, Check, Copy, MapPin, Trash2 } from 'lucide-react';
import type { AdviceCard } from '../types/academic.ts';

interface AnswerCardProps {
  card: AdviceCard;
  onDelete: (id: string) => void;
  onFollowUp: (question: string) => void;
  isLoading: boolean;
}

function formatTimestamp(iso: string): string {
  try {
    const date = new Date(iso);
    return new Intl.DateTimeFormat('ko-KR', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(date);
  } catch {
    return '';
  }
}

export function AnswerCard({
  card,
  onDelete,
  onFollowUp,
  isLoading,
}: AnswerCardProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const formatted = [
      `[${card.majorName} · ${card.category}] ${card.title}`,
      `질문: ${card.question}`,
      '',
      `01. 핵심 요약`,
      card.summary,
      '',
      `02. 세부 기준`,
      ...card.criteria.map((c) => `- ${c.label}: ${c.detail}`),
      '',
      `03. 주의사항 및 문의처`,
      ...card.cautions.map((c) => `- ${c}`),
      `문의처: ${card.contact}`,
    ].join('\n');

    try {
      await navigator.clipboard.writeText(formatted);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="bg-white border border-[#E5DEC9] rounded-xl p-6 sm:p-8 space-y-6 shadow-[0_1px_2px_rgba(28,25,23,0.03)]"
    >
      {/* Card Header: Unboxed Metadata + Actions */}
      <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#EAE3D2]">
        <div className="space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#6B645B]">
            <span className="font-semibold text-[#1B4332]">{card.majorName}</span>
            <span aria-hidden="true">·</span>
            <span>{card.category}</span>
            <span aria-hidden="true">·</span>
            <time dateTime={card.createdAt} className="font-mono tabular-nums">
              {formatTimestamp(card.createdAt)}
            </time>
          </div>
          <h3 className="font-serif text-xl sm:text-[22px] font-semibold text-[#1C1917] leading-snug text-balance">
            {card.title}
          </h3>
          <p className="text-sm text-[#5C554C] leading-relaxed">
            <span className="font-medium text-[#1C1917] mr-1.5">Q.</span>
            {card.question}
          </p>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            title="답변 내용 복사"
            aria-label="답변 내용 복사"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-[#5C554C] hover:text-[#1C1917] hover:bg-[#F5F1E8] rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#1B4332]" aria-hidden="true" />
                <span className="text-[#1B4332]">복사됨</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                <span>복사</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={() => onDelete(card.id)}
            title="이 카드 삭제"
            aria-label="이 답변 카드 삭제"
            className="inline-flex items-center justify-center p-1.5 text-[#6B645B] hover:text-[#991B1B] hover:bg-[#FEF2F2] rounded-md transition-colors cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Section 01: Executive Summary */}
      <section className="space-y-2.5">
        <h4 className="text-xs font-semibold tracking-wide text-[#1B4332]">
          01. 핵심 요약
        </h4>
        <p className="text-[15px] leading-[1.7] text-[#1C1917] max-w-prose">
          {card.summary}
        </p>
      </section>

      {/* Section 02: Detailed Criteria */}
      {card.criteria.length > 0 && (
        <section className="space-y-3 pt-5 border-t border-[#EAE3D2]">
          <h4 className="text-xs font-semibold tracking-wide text-[#1B4332]">
            02. 세부 기준
          </h4>
          <dl className="divide-y divide-[#F0EAE0]">
            {card.criteria.map((item, idx) => (
              <div
                key={`${item.label}-${idx}`}
                className="py-3 first:pt-1 last:pb-0 grid grid-cols-1 sm:grid-cols-12 gap-1.5 sm:gap-4"
              >
                <dt className="sm:col-span-4 text-sm font-semibold text-[#292524]">
                  {item.label}
                </dt>
                <dd className="sm:col-span-8 text-sm leading-relaxed text-[#44403C]">
                  {item.detail}
                </dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Section 03: Cautions & Contact */}
      <section className="space-y-3.5 pt-5 border-t border-[#EAE3D2]">
        <div className="flex items-center gap-1.5 text-xs font-semibold tracking-wide text-[#78350F]">
          <AlertTriangle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span>03. 주의사항 및 문의처</span>
        </div>

        {card.cautions.length > 0 && (
          <ul className="space-y-2 text-sm leading-relaxed text-[#44403C]">
            {card.cautions.map((caution, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="text-[#78350F] font-mono text-xs mt-1 shrink-0"
                >
                  •
                </span>
                <span>{caution}</span>
              </li>
            ))}
          </ul>
        )}

        <div className="flex items-start gap-2 pt-2 text-xs leading-relaxed text-[#5C554C]">
          <MapPin className="w-3.5 h-3.5 mt-0.5 text-[#1B4332] shrink-0" aria-hidden="true" />
          <span>
            <strong className="font-semibold text-[#1C1917] mr-1">문의처</strong>
            {card.contact}
          </span>
        </div>
      </section>

      {/* Follow-up Questions */}
      {card.followUpQuestions.length > 0 && (
        <section className="pt-4 border-t border-[#EAE3D2] space-y-2.5">
          <div className="text-xs font-medium text-[#6B645B]">
            이어서 물어보기
          </div>
          <div className="flex flex-wrap gap-2">
            {card.followUpQuestions.map((q, idx) => (
              <button
                key={idx}
                type="button"
                disabled={isLoading}
                onClick={() => onFollowUp(q)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#292524] bg-[#F5F1E8] hover:bg-[#EBE4D6] border border-[#E5DEC9] rounded-md transition-colors disabled:opacity-50 text-left cursor-pointer"
              >
                <span>{q}</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#1B4332] shrink-0" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      )}
    </motion.article>
  );
}

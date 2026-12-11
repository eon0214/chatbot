import { BookOpen, Building2, Clock, GraduationCap, Phone } from 'lucide-react';
import type { MajorCurriculum } from '../types/academic.ts';

interface MajorGuideRailProps {
  major: MajorCurriculum;
  onSelectQuestion: (question: string) => void;
  isLoading: boolean;
}

export function MajorGuideRail({
  major,
  onSelectQuestion,
  isLoading,
}: MajorGuideRailProps) {
  return (
    <aside
      id="major-guide"
      className="bg-[#F5F1E8] border border-[#E5DEC9] rounded-xl p-6 lg:p-7 space-y-6"
    >
      <div className="space-y-2 pb-5 border-b border-[#E5DEC9]">
        <div className="text-xs tracking-wider text-[#6B645B] uppercase font-medium">
          {major.englishName}
        </div>
        <h2 className="font-serif text-2xl font-semibold text-[#1C1917] text-balance">
          {major.name}
        </h2>
        <p className="text-sm leading-relaxed text-[#4A453E]">
          {major.shortDesc}
        </p>
      </div>

      {/* Credit Overview */}
      <div className="space-y-3 pb-5 border-b border-[#E5DEC9]">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#1B4332]">
          <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>이수 학점 기준</span>
        </div>
        <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
          <div className="py-1.5 border-b border-[#EAE3D2]">
            <dt className="text-xs text-[#6B645B]">총 졸업학점</dt>
            <dd className="font-mono tabular-nums font-medium text-[#1C1917] mt-0.5">
              {major.creditSummary.totalGraduation}학점
            </dd>
          </div>
          <div className="py-1.5 border-b border-[#EAE3D2]">
            <dt className="text-xs text-[#6B645B]">단일전공 최소</dt>
            <dd className="font-mono tabular-nums font-medium text-[#1C1917] mt-0.5">
              {major.creditSummary.singleMajorMin}학점
            </dd>
          </div>
          <div className="py-1.5 border-b border-[#EAE3D2]">
            <dt className="text-xs text-[#6B645B]">전공필수 / 선택</dt>
            <dd className="font-mono tabular-nums font-medium text-[#1C1917] mt-0.5">
              {major.creditSummary.majorRequired} / {major.creditSummary.majorElective}학점
            </dd>
          </div>
          <div className="py-1.5 border-b border-[#EAE3D2]">
            <dt className="text-xs text-[#6B645B]">복수 / 부전공</dt>
            <dd className="font-mono tabular-nums font-medium text-[#1C1917] mt-0.5">
              {major.creditSummary.doubleMajorMin} / {major.creditSummary.minorMin}학점
            </dd>
          </div>
        </dl>
      </div>

      {/* Core Courses */}
      <div className="space-y-3 pb-5 border-b border-[#E5DEC9]">
        <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#1B4332]">
          <BookOpen className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>주요 전공필수 교과목</span>
        </div>
        <ul className="divide-y divide-[#EAE3D2]">
          {major.coreCourses.map((course) => (
            <li key={course.code} className="py-2.5 first:pt-1 last:pb-0">
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-sm font-medium text-[#1C1917]">
                  {course.name}
                </span>
                <span className="font-mono tabular-nums text-xs text-[#6B645B] shrink-0">
                  {course.code}
                </span>
              </div>
              <div className="text-xs text-[#6B645B] mt-0.5 flex items-center gap-1.5">
                <span>{course.semester}</span>
                <span aria-hidden="true">·</span>
                <span>{course.note}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      {/* Graduation & Teaching Note */}
      <div className="space-y-3 pb-5 border-b border-[#E5DEC9]">
        <div className="text-xs font-semibold tracking-wide text-[#1B4332]">
          졸업 요건 요약
        </div>
        <p className="text-sm leading-relaxed text-[#4A453E]">
          {major.graduationRequirement}
        </p>
        <div className="pt-1">
          <button
            type="button"
            disabled={isLoading}
            onClick={() =>
              onSelectQuestion(
                `${major.name} 졸업 요건과 필수 이수 과목 체크리스트를 정리해 주세요.`
              )
            }
            className="text-xs font-medium text-[#1B4332] hover:underline underline-offset-4 disabled:opacity-50 cursor-pointer text-left"
          >
            이 전공 졸업 요건 자세히 물어보기 →
          </button>
        </div>
      </div>

      {/* Office Contact */}
      <div id="office-info" className="space-y-2.5 text-xs text-[#4A453E]">
        <div className="font-semibold tracking-wide text-[#1C1917]">
          학과 행정실 안내
        </div>
        <div className="flex items-start gap-2">
          <Building2 className="w-3.5 h-3.5 mt-0.5 text-[#6B645B] shrink-0" aria-hidden="true" />
          <span>{major.officeLocation}</span>
        </div>
        <div className="flex items-center gap-2">
          <Phone className="w-3.5 h-3.5 text-[#6B645B] shrink-0" aria-hidden="true" />
          <span className="font-mono tabular-nums">{major.officePhone}</span>
        </div>
        <div className="flex items-center gap-2">
          <Clock className="w-3.5 h-3.5 text-[#6B645B] shrink-0" aria-hidden="true" />
          <span>{major.officeHours}</span>
        </div>
      </div>
    </aside>
  );
}

import { GoogleGenAI, Type } from '@google/genai';
import {
  COMMON_ACADEMIC_RULES,
  HUMANITIES_MAJORS,
  getMajorById,
} from '../data/humanitiesCurricula.ts';
import type { AdviseResponsePayload, MajorId } from '../types/academic.ts';

export class GeminiAdvisorError extends Error {
  readonly isAuthError: boolean;

  constructor(message: string, isAuthError = false) {
    super(message);
    this.name = 'GeminiAdvisorError';
    this.isAuthError = isAuthError;
  }
}

function formatMajorContext(majorId: MajorId): string {
  const selected = getMajorById(majorId);
  const allMajorsSummary = HUMANITIES_MAJORS.filter((m) => m.id !== 'common')
    .map(
      (m) =>
        `- ${m.name}(${m.englishName}): 단일 ${m.creditSummary.singleMajorMin}학점(전필 ${m.creditSummary.majorRequired}), 복수 ${m.creditSummary.doubleMajorMin}학점, 부전공 ${m.creditSummary.minorMin}학점 | 졸업요건: ${m.graduationRequirement} | 사무실: ${m.officeLocation} (${m.officePhone})`
    )
    .join('\n');

  const selectedCourses = selected.coreCourses
    .map((c) => `  · [${c.code}] ${c.name} (${c.semester}, ${c.note})`)
    .join('\n');

  return `
${COMMON_ACADEMIC_RULES}

[현재 학생이 선택한 전공 기준: ${selected.name} (${selected.englishName})]
- 학과 설명: ${selected.shortDesc}
- 사무실 및 연락처: ${selected.officeLocation}, 전화 ${selected.officePhone}, 운영시간 ${selected.officeHours}
- 이수 학점 기준: 총 졸업 ${selected.creditSummary.totalGraduation}학점 / 단일전공 ${selected.creditSummary.singleMajorMin}학점(전필 ${selected.creditSummary.majorRequired}, 전선 ${selected.creditSummary.majorElective}) / 복수전공 ${selected.creditSummary.doubleMajorMin}학점 / 부전공 ${selected.creditSummary.minorMin}학점
- 대표 전공필수 교과목:
${selectedCourses}
- 졸업 요건: ${selected.graduationRequirement}
- 복수·부전공 참고: ${selected.doubleMajorNote}
- 교직이수 참고: ${selected.teachingCertNote}

[인문대학 6개 전공 요약 참고]
${allMajorsSummary}
`;
}

export async function requestGeminiAdvice(params: {
  apiKey: string;
  question: string;
  majorId: MajorId;
  recentContext: Array<{ question: string; summary: string }>;
}): Promise<AdviseResponsePayload> {
  const trimmedKey = params.apiKey.trim();
  if (!trimmedKey) {
    throw new GeminiAdvisorError(
      'Gemini API 키가 입력되지 않았습니다. 상단의 [API 키 설정]에서 키를 입력해 주세요.',
      true
    );
  }

  const ai = new GoogleGenAI({ apiKey: trimmedKey });
  const selectedMajor = getMajorById(params.majorId);

  const recentContextText = params.recentContext
    .slice(0, 3)
    .map(
      (item) =>
        `이전 질문: ${item.question.slice(0, 200)} -> 이전 요약: ${item.summary.slice(0, 300)}`
    )
    .join('\n');

  const systemInstruction = `당신은 대한민국 4년제 대학교 인문대학의 친절하고 정확한 '전공 학사 안내 어드바이저'입니다.
반드시 아래 제공된 인문대학 공통 학사 규정 및 전공별 커리큘럼 데이터를 우선 근거로 삼아 답변하세요.

응답 작성 원칙:
1. 모든 답변은 정중하고 읽기 쉬운 한국어 해요체로 작성하세요.
2. 카드 형식 UI에 딱 맞도록 간결하면서도 핵심 학점, 필수 과목, 시기 등 구체적 기준을 빠짐없이 담으세요.
3. 제공된 데이터에 없는 학교/학번별 세부 예외 사항이나 확정 날짜는 임의로 지어내지 말고, 표준 학사 관례를 안내한 뒤 주의사항과 문의처에서 '소속 대학 학사 포털 요람 및 학과 사무실 확인'을 안내하세요.
4. 질문이 인문대 전공이나 학사 행정과 무관한 내용이라면, 학사 안내 어드바이저 역할을 부드럽게 안내하고 관련 학사 질문을 제안하세요.

${formatMajorContext(params.majorId)}`;

  const promptContent = recentContextText
    ? `[최근 상담 맥락]\n${recentContextText}\n\n[학생의 현재 질문]\n${params.question}`
    : params.question;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-4-hydrogen',
      contents: promptContent,
      config: {
        systemInstruction,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            category: {
              type: Type.STRING,
              description:
                '학사 질문 분류 (졸업요건, 전공이수, 복수·부전공, 수강신청, 교직이수, 학적·일반 중 택1)',
            },
            title: {
              type: Type.STRING,
              description: '답변 카드 상단에 표시할 명확한 한국어 제목 (25자 이내 권장)',
            },
            summary: {
              type: Type.STRING,
              description: '질문에 대한 핵심 결론을 2~3문장으로 명료하게 요약한 단락',
            },
            criteria: {
              type: Type.ARRAY,
              description: '구체적인 세부 기준 항목 목록 (3~5개)',
              items: {
                type: Type.OBJECT,
                properties: {
                  label: {
                    type: Type.STRING,
                    description: '세부 기준 항목명',
                  },
                  detail: {
                    type: Type.STRING,
                    description: '해당 기준에 대한 구체적 설명',
                  },
                },
              },
            },
            cautions: {
              type: Type.ARRAY,
              description: '학생이 놓치기 쉬운 주의사항 및 확인 사항 (2~3개)',
              items: {
                type: Type.STRING,
              },
            },
            contact: {
              type: Type.STRING,
              description: '관련 학과 사무실 또는 인문대학 행정실 위치, 연락처 및 방문·문의 안내',
            },
            followUpQuestions: {
              type: Type.ARRAY,
              description: '학생이 이어서 물어볼 수 있는 자연스러운 후속 질문 2~3개',
              items: {
                type: Type.STRING,
              },
            },
          },
          required: [
            'category',
            'title',
            'summary',
            'criteria',
            'cautions',
            'contact',
            'followUpQuestions',
          ],
        },
      },
    });

    const rawText = (response.text ?? '').trim();
    if (!rawText) {
      throw new GeminiAdvisorError(
        'Gemini 응답이 비어 있습니다. 잠시 후 다시 시도해 주세요.'
      );
    }

    const parsed = JSON.parse(rawText) as Partial<AdviseResponsePayload>;
    const fallbackTitle =
      params.question.length > 26
        ? `${params.question.slice(0, 26)}…`
        : params.question;
    const fallbackContact = `${selectedMajor.officeLocation} (${selectedMajor.officePhone})`;

    return {
      category:
        typeof parsed.category === 'string' && parsed.category.trim()
          ? parsed.category.trim()
          : '학사안내',
      title:
        typeof parsed.title === 'string' && parsed.title.trim()
          ? parsed.title.trim()
          : fallbackTitle,
      summary:
        typeof parsed.summary === 'string' && parsed.summary.trim()
          ? parsed.summary.trim()
          : rawText,
      criteria: Array.isArray(parsed.criteria)
        ? parsed.criteria.filter(
            (c): c is { label: string; detail: string } =>
              Boolean(c) &&
              typeof c === 'object' &&
              typeof c.label === 'string' &&
              typeof c.detail === 'string'
          )
        : [],
      cautions: Array.isArray(parsed.cautions)
        ? parsed.cautions.filter(
            (c): c is string => typeof c === 'string' && c.trim().length > 0
          )
        : ['소속 대학 학사 포털 요람과 학과 사무실의 최신 공지를 함께 확인해 주세요.'],
      contact:
        typeof parsed.contact === 'string' && parsed.contact.trim()
          ? parsed.contact.trim()
          : fallbackContact,
      followUpQuestions: Array.isArray(parsed.followUpQuestions)
        ? parsed.followUpQuestions.filter(
            (q): q is string => typeof q === 'string' && q.trim().length > 0
          )
        : [],
    };
  } catch (err: unknown) {
    if (err instanceof GeminiAdvisorError) {
      throw err;
    }

    const msg = err instanceof Error ? err.message : String(err);
    if (
      msg.includes('API_KEY_INVALID') ||
      msg.includes('PERMISSION_DENIED') ||
      msg.includes('API key not valid') ||
      msg.includes('401') ||
      msg.includes('403')
    ) {
      throw new GeminiAdvisorError(
        '입력하신 Gemini API 키가 올바르지 않거나 권한이 없습니다. 키를 다시 확인해 주세요.',
        true
      );
    }
    if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
      throw new GeminiAdvisorError(
        'Gemini API 사용 한도를 초과했습니다. 잠시 기다린 뒤 다시 시도해 주세요.'
      );
    }

    throw new GeminiAdvisorError(
      '학사 안내를 생성하는 중 오류가 발생했습니다. 네트워크 상태와 API 키를 확인한 뒤 다시 시도해 주세요.'
    );
  }
}

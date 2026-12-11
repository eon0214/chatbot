import type { MajorCurriculum, MajorId } from '../types/academic.ts';

export const COMMON_ACADEMIC_RULES = `
[인문대학 공통 학사 규정 기준 (표준 학사요람 모델)]
1. 졸업 최저 이수학점: 총 130학점 이상, 전체 평점평균(GPA) 2.0/4.5 이상(교직이수자는 전공 2.5 이상 등 별도 기준).
2. 교양 이수 기준: 기초교양(글쓰기, 대학영어, 디지털 리터러시 등 12학점) + 균형/핵심교양(인문·사회·자연·예술 영역별 이수 18~24학점) 포함 최소 35학점 이상(최대 48학점까지 졸업학점 인정).
3. 전공 이수 유형:
   - 단일(심화)전공: 제1전공만 이수 시 전공 60학점 이상 (전공필수 + 전공선택 포함, 각 학과별 심화 기준 충족).
   - 복수전공: 제1전공 39~42학점 이상 + 복수전공 36학점 이상 이수. (2학년 1학기~3학년 2학기 매 학기 말 신청, 직전 학기까지 평점평균 2.5 이상 권장, 일부 학과는 면접 또는 학점 커트라인 적용).
   - 부전공: 제1전공 45학점 이상 + 부전공 21학점 이상 이수. (졸업학위기에는 부전공 이수 내역 부기).
   - 연계/융합전공: 인문데이터과학, 문화콘텐츠 등 지정 학제간 전공 36학점(복수) 또는 21학점(부전공) 이수.
4. 수강신청 및 정정·철회:
   - 학기당 기본 수강신청 학점은 최소 12학점~최대 18학점(직전 학기 평점 3.75 이상 시 최대 21학점 이수 가능).
   - 수강정정 기간은 개강 첫 주(5일간), 수강철회(W)는 학기 1/3 시점(보통 4주차) 이내 과목당 신청 가능(철회 후 잔여 학점이 최소 이수학점 이상이어야 함).
   - 재수강: 기존 성적이 C+ 이하(또는 B0 이하 학칙 기준)인 과목에 한해 재수강 가능하며, 재수강 시 최고 취득 가능 성적은 A0(또는 B+)로 제한.
5. 교직이수(중등학교 정교사 2급):
   - 인문대 내 교직설치학과(국어국문, 영어영문, 사학, 철학, 불어불문, 중어중문 등) 소속 학생 중 2학년 1학기 말(또는 2학년 진급 후) 입학정원의 약 10% 내외로 선발.
   - 교직과목 22학점 이상(교직이론 12 + 교직소양 6 + 교육실습 4) 및 전공 내 기본이수과목 21학점(7과목) 이상, 교과교육영역 8학점 이상 필수 이수, 성적 및 인·적성검사 2회·응급처치 2회 합격 필요.
6. 휴학·복학 및 학사경고:
   - 일반휴학은 통산 최대 6학기(3년)까지 가능(군입대·질병·임신출산 휴학 별도 산정). 1학년 1학기 신입생 첫 학기 일반휴학은 질병 등 특수 사유 외 원칙적으로 제한.
   - 매 학기 평점평균 1.75 미만 시 학사경고 부여(연속 2회 시 수강학점 제한 및 지도교수 면담 필수, 누적 3회 시 제적 대상).
7. 안내 원칙:
   - 위 기준은 대한민국 4년제 종합대학 인문대학 표준 학사 규정을 바탕으로 한 안내이며, 입학년도(학번) 및 소속 대학별 세부 학칙에 차이가 있을 수 있으므로 최종 신청 전 소속 대학 포털 학사요람과 학과 사무실 확인을 반드시 권장합니다.
`;

export const HUMANITIES_MAJORS: MajorCurriculum[] = [
  {
    id: 'common',
    name: '인문대 공통',
    englishName: 'College of Humanities',
    shortDesc: '졸업학점, 교양 이수, 복수·부전공, 교직, 수강신청 및 휴·복학 등 인문대학 공통 학사 기준',
    officeLocation: '인문관 1층 104호 인문대학 행정실',
    officePhone: '02-000-1100',
    officeHours: '평일 09:00 – 17:30 (점심 12:00 – 13:00)',
    creditSummary: {
      totalGraduation: 130,
      singleMajorMin: 60,
      majorRequired: 18,
      majorElective: 42,
      doubleMajorMin: 36,
      minorMin: 21,
    },
    coreCourses: [
      { code: 'HUM101', name: '인문고전읽기와 토론', semester: '1학년 1학기', note: '인문대 공통 기초' },
      { code: 'HUM102', name: '학술적 글쓰기와 논증', semester: '1학년 2학기', note: '기초교양 필수' },
      { code: 'HUM201', name: '인문데이터와 디지털 아카이브', semester: '2학년 권장', note: '인문 융합 기초' },
    ],
    graduationRequirement:
      '총 130학점 이상 이수, 전체 평점 2.0 이상, 교양 필수/영역별 최소 학점 충족, 제1전공(단일전공 또는 다전공) 졸업사정 및 학과별 졸업논문·시험 통과.',
    doubleMajorNote:
      '복수전공은 최소 36학점, 부전공은 최소 21학점 이수가 표준입니다. 다전공 이수 시 제1전공 최소 요구학점이 42학점으로 완화됩니다.',
    teachingCertNote:
      '교직과정 설치 학과에 한해 2학년 신청·선발하며, 교직과목 22학점 및 전공 기본이수과목 21학점을 별도로 충족해야 합니다.',
    suggestedQuestions: [
      '단일전공과 복수전공의 최소 전공 이수학점 차이가 궁금해요',
      '1학년인데 이번 학기 수강철회(W)를 하면 장학금이나 학점에 불이익이 있나요?',
      '교직이수를 신청하려면 2학년 때 어떤 준비를 해야 하나요?',
      '직전 학기 성적이 3.8을 넘었는데 다음 학기 최대 수강학점이 늘어나나요?',
    ],
  },
  {
    id: 'korean',
    name: '국어국문학과',
    englishName: 'Korean Language & Literature',
    shortDesc: '한국어학, 고전문학, 현대문학의 이론과 비평을 아우르며 문학적 통찰과 국어 연구 역량을 기르는 전공',
    officeLocation: '인문관 3층 308호 국어국문학과 사무실',
    officePhone: '02-000-1210',
    officeHours: '평일 09:00 – 17:30 (점심 12:00 – 13:00)',
    creditSummary: {
      totalGraduation: 130,
      singleMajorMin: 60,
      majorRequired: 18,
      majorElective: 42,
      doubleMajorMin: 36,
      minorMin: 21,
    },
    coreCourses: [
      { code: 'KOR101', name: '국어학개론', semester: '1학년 2학기', note: '전공필수 · 3학점' },
      { code: 'KOR102', name: '한국문학개론', semester: '1학년 1학기', note: '전공필수 · 3학점' },
      { code: 'KOR201', name: '국어음운론', semester: '2학년 1학기', note: '전공필수 · 3학점' },
      { code: 'KOR204', name: '한국고전시가론', semester: '2학년 1학기', note: '전공필수 · 3학점' },
      { code: 'KOR208', name: '한국현대소설론', semester: '2학년 2학기', note: '전공필수 · 3학점' },
      { code: 'KOR302', name: '국어문법론', semester: '3학년 1학기', note: '전공필수 · 3학점' },
    ],
    graduationRequirement:
      '전공필수 6과목(18학점)을 포함하여 단일전공 60학점(다전공 시 42학점) 이수 및 4학년 졸업논문(국어학·고전문학·현대문학 중 택1) 또는 한문·국어능력 인증 대체 심사 통과.',
    doubleMajorNote:
      '복수전공자는 36학점 이상 이수(전공필수 중 국어학개론, 한국문학개론, 국어문법론 또는 현대문학 영역 포함 최소 4과목 필수). 부전공자는 21학점 이상(전공기초 2과목 포함).',
    teachingCertNote:
      '국어 정교사 2급 자격 취득을 위해 기본이수영역(국어학개론, 국어사, 국어문법론, 국어정서법, 국문학개론, 현대문학사, 고전문학사 등 7과목 21학점)과 국어교육론·국어교재연구 및 지도법 등 교과교육 8학점을 이수해야 합니다.',
    suggestedQuestions: [
      '국어국문학과 단일전공과 복수전공 졸업 시 필수 과목이 어떻게 다른가요?',
      '국문과 졸업논문은 언제 주제를 정하고, 대체 가능한 자격증이 있나요?',
      '국어 정교사 교직이수를 하려면 어떤 기본이수과목을 꼭 들어야 하나요?',
      '고전문학과 현대문학 과목을 균형 있게 들어야 하는 이수 제한이 있나요?',
    ],
  },
  {
    id: 'english',
    name: '영어영문학과',
    englishName: 'English Language & Literature',
    shortDesc: '영미 문학 비평과 영어학·응용언어학을 탐구하며 심층적 독해와 학술 영어 역량을 함양하는 전공',
    officeLocation: '인문관 4층 405호 영어영문학과 사무실',
    officePhone: '02-000-1320',
    officeHours: '평일 09:00 – 17:30 (점심 12:00 – 13:00)',
    creditSummary: {
      totalGraduation: 130,
      singleMajorMin: 60,
      majorRequired: 15,
      majorElective: 45,
      doubleMajorMin: 36,
      minorMin: 21,
    },
    coreCourses: [
      { code: 'ENG103', name: '영어학의 이해', semester: '1학년 2학기', note: '전공필수 · 3학점' },
      { code: 'ENG104', name: '영미문학의 이해', semester: '1학년 1학기', note: '전공필수 · 3학점' },
      { code: 'ENG201', name: '영어음성학 및 음운론', semester: '2학년 1학기', note: '전공필수 · 3학점' },
      { code: 'ENG205', name: '영국문학사', semester: '2학년 1학기', note: '전공필수 · 3학점' },
      { code: 'ENG208', name: '미국문학사', semester: '2학년 2학기', note: '전공필수 · 3학점' },
    ],
    graduationRequirement:
      '전공필수 15학점(5과목) 이수 및 원어(영어) 진행 전공수업 최소 4과목(12학점) 이수 필수. 졸업요건으로 졸업종합시험 또는 공인영어성적(TOEIC 850 / TOEFL iBT 95 / IELTS 7.0 이상 등) + 영문 에세이 제출.',
    doubleMajorNote:
      '복수전공 이수 시 총 36학점(전공필수 3과목 포함) 및 원어강의 2과목 이상 이수를 권장합니다. 부전공은 21학점 이상입니다.',
    teachingCertNote:
      '영어 정교사 교직이수자는 영어학개론, 영어음성학, 영어통사론, 영미문학개론, 영어작문, 영미문화 등 기본이수 21학점과 영어교육론·영어교재연구 등 교과교육 8학점이 필수입니다.',
    suggestedQuestions: [
      '영어영문학과 졸업에 필요한 원어(영어) 전공 강의 최소 이수 개수가 있나요?',
      '졸업인증 공인영어 성적 기준과 제출 마감 시기가 궁금합니다',
      '영문학 트랙과 영어학 트랙 과목을 골고루 들어야 졸업이 되나요?',
      '타과생이 영문과 복수전공을 신청할 때 성적이나 어학 요건이 있나요?',
    ],
  },
  {
    id: 'history',
    name: '사학과',
    englishName: 'Department of History',
    shortDesc: '한국사·동양사·서양사 3대 분과의 사료 비평과 역사 서술 방법론을 탐구하는 인문학 핵심 전공',
    officeLocation: '인문관 2층 211호 사학과 사무실',
    officePhone: '02-000-1430',
    officeHours: '평일 09:00 – 17:30 (점심 12:00 – 13:00)',
    creditSummary: {
      totalGraduation: 130,
      singleMajorMin: 60,
      majorRequired: 18,
      majorElective: 42,
      doubleMajorMin: 36,
      minorMin: 21,
    },
    coreCourses: [
      { code: 'HIS101', name: '역사학입문', semester: '1학년 1학기', note: '전공필수 · 3학점' },
      { code: 'HIS102', name: '한국사통론', semester: '1학년 2학기', note: '전공필수 · 3학점' },
      { code: 'HIS201', name: '동양사개론', semester: '2학년 1학기', note: '전공필수 · 3학점' },
      { code: 'HIS202', name: '서양사개론', semester: '2학년 1학기', note: '전공필수 · 3학점' },
      { code: 'HIS301', name: '한국사사료강독', semester: '3학년 1학기', note: '전공필수 · 3학점' },
      { code: 'HIS305', name: '역사연구방법론세미나', semester: '3학년 2학기', note: '전공필수 · 3학점' },
    ],
    graduationRequirement:
      '한국사·동양사·서양사 3개 분과에서 각각 최소 9학점(3과목) 이상 균형 이수 필수. 3학년 또는 4학년 정기 답사(사적 답사) 2회 이상 참여 및 4학년 졸업논문(사료 기반 연구 논문) 심사에 합격해야 합니다.',
    doubleMajorNote:
      '복수전공자는 36학점 이상 이수하며, 한국사·동양사·서양사 3대 분과에서 각 최소 6학점 이상씩 골고루 수강하고 역사학입문을 필수 이수해야 합니다.',
    teachingCertNote:
      '역사 정교사 교직이수자는 한국고대~현대사, 동양사개론, 서양사개론, 역사교육론, 역사논리 및 논술 등 기본이수 21학점 및 교과교육 8학점을 이수해야 합니다.',
    suggestedQuestions: [
      '사학과는 한국사·동양사·서양사 분과별로 최소 몇 학점씩 들어야 하나요?',
      '사학과 정기 답사(유적 답사) 참여가 졸업 필수 요건인가요?',
      '사학과 졸업논문은 어떤 형식으로 작성하며, 답사 보고서로 대체되나요?',
      '복수전공으로 사학과를 선택했을 때도 세 분과 균형 이수가 적용되나요?',
    ],
  },
  {
    id: 'philosophy',
    name: '철학과',
    englishName: 'Department of Philosophy',
    shortDesc: '동·서양 철학사의 원전 강독과 논리학·윤리학·형이상학 탐구를 통해 비판적 사유를 훈련하는 전공',
    officeLocation: '인문관 3층 315호 철학과 사무실',
    officePhone: '02-000-1540',
    officeHours: '평일 09:00 – 17:30 (점심 12:00 – 13:00)',
    creditSummary: {
      totalGraduation: 130,
      singleMajorMin: 60,
      majorRequired: 15,
      majorElective: 45,
      doubleMajorMin: 36,
      minorMin: 21,
    },
    coreCourses: [
      { code: 'PHI101', name: '철학개론', semester: '1학년 1학기', note: '전공필수 · 3학점' },
      { code: 'PHI104', name: '기초논리학', semester: '1학년 2학기', note: '전공필수 · 3학점' },
      { code: 'PHI201', name: '서양고대중세철학사', semester: '2학년 1학기', note: '전공필수 · 3학점' },
      { code: 'PHI202', name: '동양유가철학사', semester: '2학년 2학기', note: '전공필수 · 3학점' },
      { code: 'PHI301', name: '서양근대철학사', semester: '3학년 1학기', note: '전공필수 · 3학점' },
    ],
    graduationRequirement:
      '전공필수 15학점 및 동양철학·서양철학·이론철학(논리/인식/윤리) 각 영역에서 최소 6학점 이상 이수. 4학년 졸업논문(원전 강독 비평 또는 주제 논문 200자 원고지 70매 내외) 구술·서면 심사 통과.',
    doubleMajorNote:
      '복수전공자는 36학점(철학개론·기초논리학 필수, 동·서양 철학사 각 1과목 이상 포함), 부전공자는 21학점 이상 이수합니다.',
    teachingCertNote:
      '철학/윤리 교과 교직이수 설치 여부에 따라 기본이수과목(서양윤리사, 동양윤리사, 한국윤리사, 논리학, 사회철학 등 21학점)과 철학교육론 등 교과교육 8학점 이수가 요구됩니다.',
    suggestedQuestions: [
      '철학과에서 동양철학과 서양철학 과목의 필수 균형 이수 기준이 있나요?',
      '기초논리학을 1학년 때 못 들었는데 2·3학년에 수강해도 괜찮나요?',
      '철학과 졸업논문 분량과 지도교수 배정 일정이 궁금해요',
      '철학과 학생이 인지과학이나 AI 윤리 연계전공을 함께 들으면 유리한가요?',
    ],
  },
  {
    id: 'french',
    name: '불어불문학과',
    englishName: 'French Language & Literature',
    shortDesc: '프랑스어 구사 능력과 프랑스 문학·문화·예술 비평을 결합해 유럽 인문학 소양을 기르는 전공',
    officeLocation: '인문관 4층 412호 불어불문학과 사무실',
    officePhone: '02-000-1650',
    officeHours: '평일 09:00 – 17:30 (점심 12:00 – 13:00)',
    creditSummary: {
      totalGraduation: 130,
      singleMajorMin: 60,
      majorRequired: 18,
      majorElective: 42,
      doubleMajorMin: 36,
      minorMin: 21,
    },
    coreCourses: [
      { code: 'FRE101', name: '초급프랑스어강독 I', semester: '1학년 1학기', note: '전공필수 · 3학점' },
      { code: 'FRE102', name: '프랑스어회화 및 문법 I', semester: '1학년 2학기', note: '전공필수 · 3학점' },
      { code: 'FRE201', name: '중급프랑스어강독', semester: '2학년 1학기', note: '전공필수 · 3학점' },
      { code: 'FRE205', name: '프랑스문학의 이해', semester: '2학년 2학기', note: '전공필수 · 3학점' },
      { code: 'FRE301', name: '프랑스어학개론', semester: '3학년 1학기', note: '전공필수 · 3학점' },
      { code: 'FRE304', name: '프랑스현대문화와 비평', semester: '3학년 2학기', note: '전공필수 · 3학점' },
    ],
    graduationRequirement:
      '전공필수 18학점 이수 및 졸업어학인증(DELF B1 이상 또는 FLEX 프랑스어 600점 이상 권장) 충족, 4학년 졸업논문 또는 프랑스어 원서 번역·비평 보고서 통과.',
    doubleMajorNote:
      '복수전공은 36학점(기초~중급 어학 필수 3과목 포함), 부전공은 21학점입니다. 초급 수강 전 교양 프랑스어를 먼저 듣거나 배치고사를 권장합니다.',
    teachingCertNote:
      '프랑스어 정교사 교직이수 시 프랑스어음운론, 프랑스어문법, 프랑스어회화, 프랑스문학사, 프랑스문화 등 기본이수 21학점과 프랑스어교육론 등 교과교육 8학점을 이수합니다.',
    suggestedQuestions: [
      '고등학교 때 프랑스어를 안 배웠는데 1학년 전공수업을 따라갈 수 있나요?',
      '불어불문학과 졸업요건으로 DELF 몇 급 이상을 제출해야 하나요?',
      '프랑스 교환학생 학점은 불문과 전공선택으로 얼마나 인정되나요?',
      '복수전공으로 불문과를 신청할 때 선수과목 조건이 있나요?',
    ],
  },
  {
    id: 'chinese',
    name: '중어중문학과',
    englishName: 'Chinese Language & Literature',
    shortDesc: '현대 중국어와 한문 고전, 중국 문학·문화사를 균형 있게 탐구하여 동아시아 인문 역량을 기르는 전공',
    officeLocation: '인문관 2층 219호 중어중문학과 사무실',
    officePhone: '02-000-1760',
    officeHours: '평일 09:00 – 17:30 (점심 12:00 – 13:00)',
    creditSummary: {
      totalGraduation: 130,
      singleMajorMin: 60,
      majorRequired: 18,
      majorElective: 42,
      doubleMajorMin: 36,
      minorMin: 21,
    },
    coreCourses: [
      { code: 'CHI101', name: '기초중국어회화 및 발음', semester: '1학년 1학기', note: '전공필수 · 3학점' },
      { code: 'CHI102', name: '중국어문법기초', semester: '1학년 2학기', note: '전공필수 · 3학점' },
      { code: 'CHI201', name: '중급중국어강독', semester: '2학년 1학기', note: '전공필수 · 3학점' },
      { code: 'CHI204', name: '중국고전문학개론', semester: '2학년 1학기', note: '전공필수 · 3학점' },
      { code: 'CHI208', name: '중국현대문학개론', semester: '2학년 2학기', note: '전공필수 · 3학점' },
      { code: 'CHI302', name: '중국어학개론', semester: '3학년 1학기', note: '전공필수 · 3학점' },
    ],
    graduationRequirement:
      '전공필수 18학점 포함 단일 60학점 이수, 졸업어학인증(신 HSK 5급 210점 이상 또는 HSK 6급 180점 이상 기준) 충족 및 졸업논문(또는 졸업종합시험) 통과.',
    doubleMajorNote:
      '복수전공 36학점, 부전공 21학점 기준. HSK 고득점자라도 전공기초 회화·문법 과목의 학점 대체는 원칙적으로 불가하므로 2학년 이전에 기초 과목을 이수하는 것이 좋습니다.',
    teachingCertNote:
      '중국어 정교사 교직이수자는 중국어음운론, 중국어문법, 중국어작문, 중국문학사, 한문강독, 중국문화 등 기본이수 21학점과 중국어교육론 등 교과교육 8학점을 이수해야 합니다.',
    suggestedQuestions: [
      '중어중문학과 졸업에 필요한 신 HSK 급수와 점수 기준이 궁금해요',
      '중국어 특기자나 HSK 6급 소지자도 1학년 기초 과목을 꼭 들어야 하나요?',
      '고전문학과 현대어학 과목 사이에 필수로 맞춰야 할 이수 비율이 있나요?',
      '중국 파견 교환학생에서 이수한 과목은 전공 학점으로 어떻게 인정받나요?',
    ],
  },
];

export function getMajorById(id: MajorId): MajorCurriculum {
  return HUMANITIES_MAJORS.find((m) => m.id === id) ?? HUMANITIES_MAJORS[0];
}

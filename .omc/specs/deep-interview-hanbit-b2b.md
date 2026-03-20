# Deep Interview Spec: 한빛미디어 B2B 기업교육 페이지 개선

## Metadata
- Interview ID: hanbit-b2b-2026-03-20
- Rounds: 9
- Final Ambiguity Score: 16%
- Type: greenfield
- Generated: 2026-03-20
- Threshold: 20%
- Status: PASSED

## Clarity Breakdown
| Dimension | Score | Weight | Weighted |
|-----------|-------|--------|----------|
| Goal Clarity | 0.90 | 0.40 | 0.36 |
| Constraint Clarity | 0.80 | 0.30 | 0.24 |
| Success Criteria | 0.80 | 0.30 | 0.24 |
| **Total Clarity** | | | **0.84** |
| **Ambiguity** | | | **0.16** |

## Goal

한빛미디어 B2B 기업교육 랜딩페이지(hanbit.co.kr/b2b)의 **전환율(문의 전환)을 극대화**하기 위한 종합 PRD를 작성한다. HR/교육담당자를 주요 타겟으로, 게이트 콘텐츠(샘플 커리큘럼 PDF + 기업교육 사례집 + 무료 체험 강의)를 리드 마그넷으로 활용하여, 방문자 → 리드 → 문의 전환 퍼널을 최적화한다. 섹션 구성과 UX 설계는 전환 최적화 전문가 관점에서 재설계한다.

## Constraints
- **산출물**: PRD 문서만 작성 (구현은 별도 지시 시 진행)
- **타겟 페르소나**: HR/교육담당자 (임직원 역량 개발, 교육 예산 의사결정자)
- **게이트 콘텐츠**: 한빛미디어 기존 자산 활용 (새로 제작하지 않음)
  - 샘플 커리큘럼 PDF
  - 기업교육 성공 사례집
  - 무료 체험 강의 콘텐츠
- **벤치마크 경쟁사**: 패스트캠퍼스, 인프런, 멀티캠퍼스 등 국내 IT 기업교육 업체
- **기술 기반**: Next.js + TypeScript + Tailwind CSS (이미 스캐폴딩 완료)
- **디자인/섹션 구성**: 전문가 재량으로 전환 최적화 관점에서 재설계
- **브랜드**: 한빛미디어 30년 IT 출판 노하우 + 신뢰성 강조

## Non-Goals
- 백엔드 서버 구현 (이번 PRD 범위 외, 별도 결정)
- CMS/관리자 패널 설계
- 가격 정책 수립 (기업교육은 맞춤 견적 방식)
- SEO/마케팅 캠페인 전략 (페이지 자체의 전환 최적화에 집중)
- 모바일 앱 개발

## Acceptance Criteria
- [ ] 종합 PRD 문서가 `.omc/specs/` 또는 프로젝트 루트에 완성됨
- [ ] PRD에 비즈니스 목표와 KPI가 정의되어 있음
- [ ] PRD에 타겟 페르소나(HR/교육담당자) 프로필이 포함됨
- [ ] PRD에 전환 퍼널(방문 → 게이트콘텐츠 → 문의) 흐름이 정의됨
- [ ] PRD에 섹션별 와이어프레임/구조가 포함됨
- [ ] PRD에 게이트 콘텐츠 3종(커리큘럼, 사례집, 체험강의)의 배치 전략이 포함됨
- [ ] PRD에 경쟁사 분석(패스트캠퍼스, 인프런 등)이 포함됨
- [ ] PRD에 문의 폼 필드 구성과 UX 흐름이 정의됨
- [ ] PRD에 기능 명세(섹션별 상세)가 포함됨
- [ ] PRD에 성공 지표와 측정 방법이 정의됨

## Assumptions Exposed & Resolved
| Assumption | Challenge | Resolution |
|------------|-----------|------------|
| "개선"의 범위가 불명확 | 디자인만? 전환율? 정보구조? 전부? | **전환율 문의 증대**가 핵심 목표. UX, 게이트 콘텐츠, 섹션 구조 모두 포함 |
| 게이트 콘텐츠를 새로 만들어야 함 | 기존 자산이 있는가? | **기존 한빛미디어 콘텐츠 활용** (도서, 커리큘럼, 강의 등) |
| 백엔드 구현이 필요함 | 프론트엔드만인지 end-to-end인지? | **문서화만 우선**, 구현 범위는 별도 결정 |
| 섹션 구성을 사용자가 결정해야 함 | 기존 유지? 재설계? | **전문가에게 위임** — 전환 최적화 관점에서 재설계 |
| 타겟 고객이 다양함 | HR? CTO? 경영진? | **HR/교육담당자** 단일 페르소나에 집중 |
| PRD 범위가 불명확 | 간단한 기능명세? 종합 문서? | **종합 PRD** — 비즈니스 목표 + 와이어프레임 + 기능명세 + 콘텐츠 전략 |

## Technical Context
- **현재 프로젝트**: `/Users/macbook/Claude_code_260318/hanbit-b2b/`
- **기술 스택**: Next.js 16 + React 19 + TypeScript + Tailwind CSS 4
- **기존 코드**: Header, HeroSection 컴포넌트만 존재 (초기 스캐폴딩)
- **빌드 설정**: `next.config.ts`에 `output: "export"` (정적 사이트 생성)
- **원본 사이트**: hanbit.co.kr/b2b (Next.js 기반, 10개 섹션 스크롤 랜딩페이지)

## Ontology (Key Entities)

| Entity | Type | Fields | Relationships |
|--------|------|--------|---------------|
| B2B 랜딩페이지 | core domain | 섹션 구조, 반응형 레이아웃, 전환 퍼널 | 방문자를 리드/문의로 전환 |
| 게이트 콘텐츠 | core domain | 3종(커리큘럼, 사례집, 체험강의), 기존 자산 활용 | 리드 정보와 교환, 페이지 내 배치 |
| 문의 폼 | core domain | 입력 필드(TBD), 제출 액션, CTA 배치 | 전환 퍼널 최종 단계 |
| 리드(Lead) | core domain | 연락처, 회사명, 관심 분야 | 게이트 콘텐츠 교환으로 획득 |
| HR/교육담당자 | supporting | 역할, 의사결정 권한, 교육 예산 | 페이지의 주요 타겟 페르소나 |
| 방문자 | supporting | 유입 경로, 행동 패턴 | 콘텐츠 소비 → 리드/문의 전환 |
| PRD 문서 | supporting | 비즈니스 목표, 와이어프레임, 기능명세, 경쟁분석 | 이번 단계의 최종 산출물 |
| 샘플 커리큘럼 PDF | supporting | 주제별 교육과정, 다운로드 형식 | 게이트 콘텐츠의 유형 1 |
| 무료 체험 강의 | supporting | 영상/텍스트 콘텐츠, 접근 제한 | 게이트 콘텐츠의 유형 3 |
| 경쟁사 | external system | 패스트캠퍼스, 인프런, 멀티캠퍼스 | 벤치마크 분석 대상 |

## Ontology Convergence

| Round | Entity Count | New | Changed | Stable | Stability Ratio |
|-------|-------------|-----|---------|--------|----------------|
| 1 | 4 | 4 | - | - | - |
| 2 | 5 | 1 | 0 | 4 | 80% |
| 3 | 5 | 0 | 0 | 5 | 100% |
| 4 | 6 | 1 | 0 | 5 | 83% |
| 5 | 6 | 0 | 0 | 6 | 100% |
| 6 | 7 | 1 | 0 | 6 | 86% |
| 7 | 7 | 0 | 0 | 7 | 100% |
| 8 | 9 | 2 | 0 | 7 | 78% |
| 9 | 10 | 1 | 0 | 9 | 90% |

## Interview Transcript
<details>
<summary>Full Q&A (9 rounds)</summary>

### Round 1
**Q:** 이 프로젝트의 핵심 목표는 무엇인가요? 현재 hanbit.co.kr/b2b 페이지에서 '구체적으로 무엇이 문제'라고 느끼셨나요?
**A:** 전환율 문의 증대를 위해서 필요한 모든 것. 게이트 콘텐츠 배치. UX 수정 등
**Ambiguity:** 71% (Goal: 0.50, Constraints: 0.10, Criteria: 0.20)

### Round 2
**Q:** '게이트 콘텐츠'를 말씀하셨는데, 이것은 방문자가 이메일/연락처를 남기면 받을 수 있는 콘텐츠를 의미하나요? 한빛미디어에서 실제로 보유하고 있나요?
**A:** 기존 콘텐츠 활용
**Ambiguity:** 63% (Goal: 0.55, Constraints: 0.30, Criteria: 0.20)

### Round 3
**Q:** 이 개선 프로젝트가 '성공했다'고 판단할 기준이 뭔가요?
**A:** 문의 폼 + 게이트 콘텐츠 동작
**Ambiguity:** 52% (Goal: 0.60, Constraints: 0.30, Criteria: 0.50)

### Round 4 (🔥 Contrarian Mode)
**Q:** 이 프로젝트의 범위가 '프론트엔드 UI만'인지, 'end-to-end 동작하는 시스템'인지?
**A:** 일단 구현은 하지말고 문서화만. 구현은 별도 지시 예정.
**Ambiguity:** 46% (Goal: 0.65, Constraints: 0.45, Criteria: 0.50)

### Round 5
**Q:** 개선된 페이지의 구체적인 섹션 구성을 어떻게 하시겠습니까?
**A:** 전문가에게 위임
**Ambiguity:** 41% (Goal: 0.70, Constraints: 0.50, Criteria: 0.55)

### Round 6 (🧹 Simplifier Mode prep)
**Q:** 이 B2B 페이지의 타겟 방문자는 누구인가요?
**A:** HR/교육담당자
**Ambiguity:** 36% (Goal: 0.75, Constraints: 0.60, Criteria: 0.55)

### Round 7 (🧹 Simplifier Mode)
**Q:** PRD 문서의 범위를 좁혀보겠습니다. 핵심 요소는?
**A:** 종합 PRD (비즈니스 목표 + 와이어프레임 + 기능명세 + 콘텐츠 전략)
**Ambiguity:** 28% (Goal: 0.80, Constraints: 0.65, Criteria: 0.70)

### Round 8
**Q:** 게이트 콘텐츠로 어떤 유형이 가장 효과적일까요?
**A:** 복수 유형 조합 (커리큘럼 + 사례집 + 체험강의)
**Ambiguity:** 21% (Goal: 0.88, Constraints: 0.70, Criteria: 0.75)

### Round 9
**Q:** 경쟁 분석 시 벤치마킹할 대상이 있나요?
**A:** 패스트캠퍼스/인프런 등 IT교육
**Ambiguity:** 16% (Goal: 0.90, Constraints: 0.80, Criteria: 0.80)

</details>

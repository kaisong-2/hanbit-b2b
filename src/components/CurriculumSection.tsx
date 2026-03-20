const levels = [
  {
    level: "입문 / 초급",
    tagline: "AI 시대의 문해력",
    color: "from-emerald-400 to-teal-500",
    courses: [
      "ChatGPT & AI 도구 활용법",
      "데이터 리터러시 기초",
      "Python 프로그래밍 입문",
      "엑셀 자동화와 데이터 분석",
    ],
  },
  {
    level: "중급 / 실무",
    tagline: "IT 시대의 튼튼한 기본기",
    color: "from-blue-400 to-indigo-500",
    courses: [
      "머신러닝 실무 프로젝트",
      "클라우드 인프라 구축 (AWS/GCP)",
      "웹 풀스택 개발",
      "데이터 엔지니어링 파이프라인",
    ],
  },
  {
    level: "고급 / 심화",
    tagline: "트렌드를 리딩하는 원천 기술",
    color: "from-violet-400 to-purple-500",
    courses: [
      "LLM 파인튜닝 & RAG 구축",
      "MLOps & 모델 서빙",
      "시스템 설계 & 아키텍처",
      "보안 엔지니어링 심화",
    ],
  },
  {
    level: "경영 / 리더",
    tagline: "의사결정을 위한 큰 그림",
    color: "from-amber-400 to-orange-500",
    courses: [
      "AI 전략 수립과 ROI 분석",
      "디지털 트랜스포메이션 리더십",
      "기술 조직 관리와 채용 전략",
      "데이터 기반 의사결정",
    ],
  },
];

export default function CurriculumSection() {
  return (
    <section id="커리큘럼" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-wide mb-3">
            CURRICULUM
          </p>
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary mb-4">
            레벨별 맞춤 커리큘럼
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            임직원의 역량 수준에 맞춰 입문부터 경영진까지, 단계별 교육 과정을 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {levels.map((lv) => (
            <div
              key={lv.level}
              className="relative overflow-hidden rounded-2xl border border-border p-8 hover:shadow-lg transition-shadow"
            >
              <div
                className={`absolute top-0 left-0 w-full h-1 bg-gradient-to-r ${lv.color}`}
              />
              <div className="mb-4">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-bold text-white bg-gradient-to-r ${lv.color}`}
                >
                  {lv.level}
                </span>
              </div>
              <p className="text-lg font-bold text-text-primary mb-4">
                {lv.tagline}
              </p>
              <ul className="space-y-3">
                {lv.courses.map((course) => (
                  <li
                    key={course}
                    className="flex items-start gap-3 text-sm text-text-secondary"
                  >
                    <svg
                      className="w-4 h-4 mt-0.5 text-primary shrink-0"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                    {course}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

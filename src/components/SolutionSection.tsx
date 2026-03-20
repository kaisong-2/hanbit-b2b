const solutions = [
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
      </svg>
    ),
    title: "영상 & 도서 기반 통합 교육",
    desc: "한빛미디어의 500+ IT 전문 도서와 저자 직강 영상을 결합한 멀티모달 학습 환경을 제공합니다. 이론은 도서로, 실습은 영상으로.",
    features: ["저자 직강 영상 강의", "전자책 + 실습 자료", "오프라인 워크숍 병행"],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    title: "학습관리 및 운영지원",
    desc: "LMS(학습관리시스템)를 통한 수강 현황 추적, 진도 관리, 평가 시스템을 제공하여 교육 담당자의 운영 부담을 줄여드립니다.",
    features: ["실시간 수강 현황 대시보드", "자동 출결 및 진도 관리", "성과 리포트 제공"],
  },
  {
    icon: (
      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
      </svg>
    ),
    title: "교육 컨설팅 및 과정 개발",
    desc: "기업의 교육 목표와 임직원 역량 수준을 분석하여, 최적의 교육 과정을 설계하고 개발합니다.",
    features: ["교육 니즈 분석", "맞춤형 커리큘럼 설계", "효과 측정 프레임워크"],
  },
];

export default function SolutionSection() {
  return (
    <section id="교육 솔루션" className="py-20 md:py-28 bg-bg-alt">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-wide mb-3">
            SOLUTIONS
          </p>
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary mb-4">
            기업에 맞는 교육 솔루션
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            한빛+는 영상, 도서, 오프라인을 결합한 통합 교육 플랫폼과 운영 지원, 컨설팅까지 제공합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {solutions.map((sol) => (
            <div
              key={sol.title}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow border border-border"
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6">
                {sol.icon}
              </div>
              <h3 className="text-xl font-bold text-text-primary mb-3">
                {sol.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-6">
                {sol.desc}
              </p>
              <ul className="space-y-2">
                {sol.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm text-text-secondary">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                    {f}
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

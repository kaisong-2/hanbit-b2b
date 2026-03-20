const steps = [
  {
    num: "01",
    title: "상담 및 요구조사",
    desc: "기업의 교육 목표, 대상 인원, 현재 역량 수준을 파악하여 최적의 교육 방향을 설계합니다.",
  },
  {
    num: "02",
    title: "제안서 및 설계",
    desc: "맞춤형 커리큘럼과 일정, 강사진, 예산안을 포함한 상세 제안서를 제공합니다.",
  },
  {
    num: "03",
    title: "실행 및 운영",
    desc: "온/오프라인 교육을 실행하고, LMS를 통해 실시간으로 진도와 성과를 관리합니다.",
  },
  {
    num: "04",
    title: "평가 및 사후관리",
    desc: "교육 효과를 정량적으로 측정하고, 후속 학습 로드맵과 개선 방안을 제안합니다.",
  },
];

export default function ProcessSection() {
  return (
    <section id="도입 프로세스" className="py-20 md:py-28 bg-bg-alt">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-wide mb-3">
            PROCESS
          </p>
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary mb-4">
            교육 도입 프로세스
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            상담부터 사후관리까지, 체계적인 4단계 프로세스로 교육 성과를 보장합니다.
          </p>
        </div>

        <div className="relative">
          <div className="hidden md:block absolute top-16 left-[12.5%] right-[12.5%] h-0.5 bg-border" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={step.num} className="relative text-center">
                <div className="relative z-10 w-12 h-12 rounded-full bg-primary text-white font-bold text-lg flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/25">
                  {step.num}
                </div>

                {i < steps.length - 1 && (
                  <div className="md:hidden flex justify-center my-2">
                    <svg className="w-5 h-5 text-border" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                    </svg>
                  </div>
                )}

                <h3 className="text-lg font-bold text-text-primary mb-2">
                  {step.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

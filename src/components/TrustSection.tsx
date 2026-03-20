const trustReasons = [
  {
    icon: "📚",
    title: "30년 IT 출판 노하우",
    desc: "1993년부터 IT 전문 도서를 출판해 온 한빛미디어의 콘텐츠 역량을 교육에 그대로 담았습니다.",
  },
  {
    icon: "👨‍🏫",
    title: "저자 직강 커리큘럼",
    desc: "베스트셀러 저자가 직접 설계하고 강의하는 커리큘럼으로, 책 이상의 깊이를 제공합니다.",
  },
  {
    icon: "🏢",
    title: "100+ 기업 파트너",
    desc: "대기업부터 스타트업까지 다양한 기업의 교육 니즈를 성공적으로 지원해 왔습니다.",
  },
  {
    icon: "🎯",
    title: "실무 중심 교육",
    desc: "이론이 아닌 현업에서 바로 적용할 수 있는 실습 중심의 커리큘럼을 제공합니다.",
  },
  {
    icon: "📊",
    title: "맞춤형 교육 설계",
    desc: "기업의 업종, 직무, 레벨에 맞춘 커스터마이징 교육 과정을 설계합니다.",
  },
  {
    icon: "🔄",
    title: "사후 관리 시스템",
    desc: "교육 종료 후에도 학습 효과를 측정하고, 후속 학습을 지원합니다.",
  },
];

const partners = [
  "삼성전자", "LG전자", "SK텔레콤", "네이버", "카카오",
  "현대자동차", "롯데그룹", "CJ그룹", "한화", "두산",
];

export default function TrustSection() {
  return (
    <section id="신뢰" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-16">
          <p className="text-primary font-semibold text-sm tracking-wide mb-3">
            WHY HANBIT+
          </p>
          <h2 className="text-2xl md:text-4xl font-bold text-text-primary mb-4">
            한빛+를 선택하는 이유
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            수백만 IT 전문가들이 신뢰하는 한빛미디어의 교육 역량을 기업 현장에 적용합니다.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {trustReasons.map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl border border-border hover:border-primary/30 hover:shadow-lg transition-all group"
            >
              <div className="text-3xl mb-4">{item.icon}</div>
              <h3 className="text-lg font-bold text-text-primary mb-2 group-hover:text-primary transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

        <div className="text-center">
          <p className="text-sm text-text-muted mb-8 font-medium">
            신뢰하는 파트너사
          </p>
          <div className="flex flex-wrap justify-center gap-x-10 gap-y-4">
            {partners.map((name) => (
              <span
                key={name}
                className="text-text-muted/60 font-semibold text-lg hover:text-text-secondary transition-colors"
              >
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

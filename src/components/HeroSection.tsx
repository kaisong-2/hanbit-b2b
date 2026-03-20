export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center bg-gradient-to-br from-[#0a1628] via-[#0d2137] to-[#162d50] text-white overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/30 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-5 py-32 md:py-0">
        <p className="text-accent font-semibold text-sm md:text-base tracking-wide mb-4">
          30년 IT 출판 콘텐츠의 신뢰
        </p>
        <h1 className="text-3xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
          기업의 성장과 성과로
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300">
            나타나는 시간
          </span>
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mb-10">
          수백만 IT 전문가들과 함께해 온 한빛미디어가 기업 맞춤형 교육
          솔루션으로 임직원의 실무 역량을 강화합니다.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <a
            href="#contact"
            className="px-8 py-4 bg-accent text-white font-bold rounded-xl text-center hover:bg-accent/90 transition-colors shadow-lg shadow-accent/25"
          >
            기업교육 문의하기
          </a>
          <a
            href="#교육 솔루션"
            className="px-8 py-4 border border-white/30 text-white font-semibold rounded-xl text-center hover:bg-white/10 transition-colors"
          >
            솔루션 살펴보기
          </a>
        </div>

        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg">
          {[
            { num: "30+", label: "년 교육 노하우" },
            { num: "500+", label: "권 IT 전문 도서" },
            { num: "100+", label: "기업 파트너" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-accent">
                {stat.num}
              </p>
              <p className="text-xs md:text-sm text-gray-400 mt-1">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

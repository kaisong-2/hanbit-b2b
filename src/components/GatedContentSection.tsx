"use client";

import { useState } from "react";

const gatedItems = [
  {
    id: "curriculum",
    icon: "📄",
    title: "샘플 커리큘럼 PDF",
    desc: "AI, 데이터, 클라우드 등 주요 분야별 교육 커리큘럼 샘플을 무료로 다운로드하세요.",
    cta: "커리큘럼 받기",
  },
  {
    id: "casestudy",
    icon: "📊",
    title: "기업교육 성공 사례집",
    desc: "한빛+와 함께한 기업들의 교육 도입 후기와 성과 데이터를 확인하세요.",
    cta: "사례집 받기",
  },
  {
    id: "trial",
    icon: "🎬",
    title: "무료 체험 강의",
    desc: "저자 직강 인기 강의 중 엄선된 콘텐츠를 무료로 체험해 보세요.",
    cta: "체험 강의 보기",
  },
];

function LeadForm({
  itemTitle,
  onClose,
}: {
  itemTitle: string;
  onClose: () => void;
}) {
  const [submitted, setSubmitted] = useState(false);
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name && company) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="text-center py-8">
        <div className="text-4xl mb-4">🎉</div>
        <h4 className="text-lg font-bold text-text-primary mb-2">
          감사합니다!
        </h4>
        <p className="text-sm text-text-secondary mb-4">
          <strong>{itemTitle}</strong>이(가) 입력하신 이메일로 발송됩니다.
        </p>
        <button
          onClick={onClose}
          className="px-6 py-2 text-sm font-semibold text-primary border border-primary rounded-lg hover:bg-primary/5 transition-colors"
        >
          닫기
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h4 className="text-lg font-bold text-text-primary">
        {itemTitle} 받기
      </h4>
      <p className="text-sm text-text-secondary">
        아래 정보를 입력하시면 이메일로 보내드립니다.
      </p>
      <input
        type="text"
        placeholder="이름"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
      />
      <input
        type="text"
        placeholder="회사명"
        value={company}
        onChange={(e) => setCompany(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
      />
      <input
        type="email"
        placeholder="업무용 이메일"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        className="w-full px-4 py-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
      />
      <div className="flex gap-3">
        <button
          type="submit"
          className="flex-1 px-6 py-3 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors"
        >
          무료로 받기
        </button>
        <button
          type="button"
          onClick={onClose}
          className="px-6 py-3 text-sm text-text-secondary border border-border rounded-lg hover:bg-gray-50 transition-colors"
        >
          취소
        </button>
      </div>
    </form>
  );
}

export default function GatedContentSection() {
  const [activeForm, setActiveForm] = useState<string | null>(null);

  return (
    <section className="py-20 md:py-28 bg-gradient-to-br from-[#0a1628] via-[#0d2137] to-[#162d50] text-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="text-center mb-16">
          <p className="text-accent font-semibold text-sm tracking-wide mb-3">
            FREE RESOURCES
          </p>
          <h2 className="text-2xl md:text-4xl font-bold mb-4">
            무료 리소스 다운로드
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto">
            기업교육 도입을 검토 중이시라면, 아래 자료를 먼저 확인해 보세요.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {gatedItems.map((item) => (
            <div
              key={item.id}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/10 hover:border-white/25 transition-all"
            >
              {activeForm === item.id ? (
                <div className="bg-white rounded-xl p-6 text-text-primary">
                  <LeadForm
                    itemTitle={item.title}
                    onClose={() => setActiveForm(null)}
                  />
                </div>
              ) : (
                <>
                  <div className="text-4xl mb-6">{item.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-6">
                    {item.desc}
                  </p>
                  <button
                    onClick={() => setActiveForm(item.id)}
                    className="w-full px-6 py-3 bg-accent text-white font-semibold rounded-xl hover:bg-accent/90 transition-colors"
                  >
                    {item.cta}
                  </button>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

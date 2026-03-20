"use client";

import { useState } from "react";

const educationFields = [
  "AI / 머신러닝",
  "데이터 분석 / 엔지니어링",
  "클라우드 / DevOps",
  "웹 / 앱 개발",
  "보안",
  "경영 / 리더십",
  "기타",
];

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    company: "",
    name: "",
    email: "",
    phone: "",
    field: "",
    headcount: "",
    message: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!form.company.trim()) errs.company = "회사명을 입력해주세요";
    if (!form.name.trim()) errs.name = "담당자명을 입력해주세요";
    if (!form.email.trim()) errs.email = "이메일을 입력해주세요";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      errs.email = "올바른 이메일 형식이 아닙니다";
    if (!form.phone.trim()) errs.phone = "전화번호를 입력해주세요";
    if (!form.field) errs.field = "관심 분야를 선택해주세요";
    return errs;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate();
    setErrors(errs);
    if (Object.keys(errs).length === 0) {
      setSubmitted(true);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: "" });
    }
  };

  if (submitted) {
    return (
      <section id="contact" className="py-20 md:py-28 bg-white">
        <div className="max-w-2xl mx-auto px-5 text-center">
          <div className="text-5xl mb-6">✅</div>
          <h2 className="text-2xl md:text-3xl font-bold text-text-primary mb-4">
            문의가 접수되었습니다!
          </h2>
          <p className="text-text-secondary mb-8">
            담당 매니저가 1~2 영업일 내에 <strong>{form.email}</strong>로 연락드리겠습니다.
          </p>
          <button
            onClick={() => {
              setSubmitted(false);
              setForm({ company: "", name: "", email: "", phone: "", field: "", headcount: "", message: "" });
            }}
            className="px-8 py-3 border border-primary text-primary font-semibold rounded-xl hover:bg-primary/5 transition-colors"
          >
            추가 문의하기
          </button>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-20 md:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="text-primary font-semibold text-sm tracking-wide mb-3">
              CONTACT US
            </p>
            <h2 className="text-2xl md:text-4xl font-bold text-text-primary mb-4">
              기업교육 문의하기
            </h2>
            <p className="text-text-secondary mb-8 leading-relaxed">
              교육 도입을 검토 중이시라면 언제든 문의해 주세요.
              전문 매니저가 귀사에 맞는 최적의 교육 솔루션을 제안해 드립니다.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-lg">📧</span>
                </div>
                <div>
                  <p className="font-semibold text-text-primary text-sm">이메일</p>
                  <p className="text-text-secondary text-sm">b2b@hanbit.co.kr</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-lg">📞</span>
                </div>
                <div>
                  <p className="font-semibold text-text-primary text-sm">전화</p>
                  <p className="text-text-secondary text-sm">02-336-7112</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="text-lg">📍</span>
                </div>
                <div>
                  <p className="font-semibold text-text-primary text-sm">주소</p>
                  <p className="text-text-secondary text-sm">서울시 서대문구 연희로2길 62 한빛미디어</p>
                </div>
              </div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">회사명 *</label>
                <input type="text" name="company" value={form.company} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${errors.company ? "border-red-400" : "border-border"}`}
                  placeholder="주식회사 한빛" />
                {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">담당자명 *</label>
                <input type="text" name="name" value={form.name} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${errors.name ? "border-red-400" : "border-border"}`}
                  placeholder="홍길동" />
                {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">이메일 *</label>
                <input type="email" name="email" value={form.email} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${errors.email ? "border-red-400" : "border-border"}`}
                  placeholder="example@company.com" />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">전화번호 *</label>
                <input type="tel" name="phone" value={form.phone} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${errors.phone ? "border-red-400" : "border-border"}`}
                  placeholder="010-1234-5678" />
                {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">관심 교육 분야 *</label>
                <select name="field" value={form.field} onChange={handleChange}
                  className={`w-full px-4 py-3 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary ${errors.field ? "border-red-400" : "border-border"}`}>
                  <option value="">선택해주세요</option>
                  {educationFields.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
                {errors.field && <p className="text-red-500 text-xs mt-1">{errors.field}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-text-primary mb-1.5">예상 교육 인원</label>
                <input type="text" name="headcount" value={form.headcount} onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary"
                  placeholder="약 30명" />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-1.5">문의 내용</label>
              <textarea name="message" value={form.message} onChange={handleChange} rows={4}
                className="w-full px-4 py-3 rounded-lg border border-border text-sm focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary resize-none"
                placeholder="교육 일정, 요구사항 등을 자유롭게 적어주세요" />
            </div>

            <button type="submit"
              className="w-full px-8 py-4 bg-primary text-white font-bold rounded-xl hover:bg-primary-dark transition-colors shadow-lg shadow-primary/20 text-base">
              교육 문의 보내기
            </button>
            <p className="text-xs text-text-muted text-center">
              제출하신 정보는 교육 상담 목적으로만 사용되며, 개인정보처리방침에 따라 관리됩니다.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

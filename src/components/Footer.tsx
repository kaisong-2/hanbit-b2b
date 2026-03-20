export default function Footer() {
  return (
    <footer className="bg-[#0a1628] text-gray-400 py-16">
      <div className="max-w-7xl mx-auto px-5">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold text-white mb-4">
              한빛<span className="text-accent">+</span> 기업교육
            </h3>
            <p className="text-sm leading-relaxed mb-4">
              30년 IT 출판 노하우를 기반으로 기업 맞춤형 교육 솔루션을 제공합니다.
              임직원의 실무 역량 강화부터 조직의 디지털 전환까지 한빛+가 함께합니다.
            </p>
            <div className="flex gap-4">
              {["Instagram", "YouTube", "Facebook", "Blog"].map((sns) => (
                <a
                  key={sns}
                  href="#"
                  className="text-xs px-3 py-1.5 rounded-full border border-gray-700 hover:border-gray-500 hover:text-gray-300 transition-colors"
                >
                  {sns}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">바로가기</h4>
            <ul className="space-y-2.5 text-sm">
              {["교육 솔루션", "커리큘럼", "도입 프로세스", "교육 문의"].map((link) => (
                <li key={link}>
                  <a href={`#${link}`} className="hover:text-white transition-colors">
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white mb-4">고객지원</h4>
            <ul className="space-y-2.5 text-sm">
              <li>이메일: b2b@hanbit.co.kr</li>
              <li>전화: 02-336-7112</li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  이용약관
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  개인정보처리방침
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-xs text-gray-500 leading-relaxed">
            한빛앤(주) | 대표이사: 김태헌 | 사업자등록번호: 105-87-53492
            <br />
            서울시 서대문구 연희로2길 62 한빛미디어(주) | 통신판매업신고: 제2023-서울서대문-0268호
            <br />
            &copy; 2026 Hanbit Media, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

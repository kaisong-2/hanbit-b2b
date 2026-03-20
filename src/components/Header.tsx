"use client";

import { useState } from "react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-border">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        <a href="#" className="text-xl font-bold text-primary">
          한빛<span className="text-accent">+</span> 기업교육
        </a>

        <nav className="hidden md:flex items-center gap-8">
          {["교육 솔루션", "커리큘럼", "교육 과정", "도입 프로세스", "파트너"].map(
            (item) => (
              <a
                key={item}
                href={`#${item}`}
                className="text-sm font-medium text-text-secondary hover:text-primary transition-colors"
              >
                {item}
              </a>
            )
          )}
          <a
            href="#contact"
            className="px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-dark transition-colors"
          >
            교육 문의하기
          </a>
        </nav>

        <button
          className="md:hidden p-2"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴 열기"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-border px-5 py-4 space-y-3">
          {["교육 솔루션", "커리큘럼", "교육 과정", "도입 프로세스", "파트너"].map(
            (item) => (
              <a
                key={item}
                href={`#${item}`}
                className="block text-sm font-medium text-text-secondary hover:text-primary"
                onClick={() => setMenuOpen(false)}
              >
                {item}
              </a>
            )
          )}
          <a
            href="#contact"
            className="block w-full text-center px-5 py-2.5 bg-primary text-white text-sm font-semibold rounded-lg"
            onClick={() => setMenuOpen(false)}
          >
            교육 문의하기
          </a>
        </div>
      )}
    </header>
  );
}

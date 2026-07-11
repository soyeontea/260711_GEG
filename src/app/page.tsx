"use client";

import React from "react";
import Link from "next/link";

export default function Home() {
  return (
    <div className="relative min-h-screen lg:h-screen lg:overflow-hidden bg-gradient-to-br from-blue-50 via-white to-yellow-50/50 flex flex-col bg-grid-dots select-none">
      
      {/* 배경 장식 요소 (텍스트 시인성을 저해하지 않도록 매우 은은하게 설정) */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {/* 흐릿한 파란색 원 */}
        <div className="absolute -top-20 -left-20 w-72 h-72 md:w-96 md:h-96 rounded-full bg-pokemon-blue-light/50 blur-3xl" />
        {/* 흐릿한 노란색 원 */}
        <div className="absolute -bottom-20 -right-20 w-80 h-80 md:w-[480px] md:h-[480px] rounded-full bg-pokemon-yellow-light/60 blur-3xl" />
        
        {/* 은은하게 부유하는 번개 SVG */}
        <svg 
          className="absolute top-1/4 right-[40%] w-12 h-12 text-pokemon-yellow opacity-[0.18] animate-floatBgSlow hidden md:block" 
          viewBox="0 0 24 24" 
          fill="currentColor"
        >
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
        
        {/* 은은하게 부유하는 별 SVG */}
        <svg 
          className="absolute bottom-1/4 left-1/4 w-8 h-8 text-pokemon-blue opacity-[0.15] animate-floatBgMedium hidden md:block" 
          viewBox="0 0 24 24" 
          fill="currentColor"
        >
          <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
        </svg>

        {/* 작은 둥근 장식 점들 */}
        <div className="absolute top-1/3 left-10 w-4 h-4 rounded-full bg-pokemon-yellow/20 animate-pulse" />
        <div className="absolute bottom-1/3 right-12 w-6 h-6 rounded-full bg-pokemon-blue/15 animate-ping duration-[4s]" />
      </div>

      {/* 상단 메뉴 헤더 */}
      <header className="relative w-full max-w-7xl mx-auto px-6 sm:px-12 py-5 sm:py-6 flex items-center justify-between z-10">
        <div className="flex items-center gap-2 group cursor-pointer">
          {/* 로고 장식 아이콘 */}
          <div className="w-8 h-8 rounded-lg bg-pokemon-yellow flex items-center justify-center shadow-md shadow-yellow-200 group-hover:rotate-12 transition-transform duration-300">
            <svg className="w-5 h-5 text-pokemon-blue-navy" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <span className="font-black text-xl sm:text-2xl text-pokemon-blue-navy tracking-tight">
            포켓몬 탐험대
          </span>
        </div>
        
        {/* 네비게이션 메뉴 (모바일에서도 간결하게 한 줄로 배치) */}
        <nav className="flex items-center gap-4 sm:gap-8">
          <a href="#" className="text-sm sm:text-base font-bold text-slate-600 hover:text-pokemon-blue-dark transition-colors">
            포켓몬 소개
          </a>
          <Link href="/dogam" className="text-sm sm:text-base font-bold text-slate-600 hover:text-pokemon-blue-dark transition-colors">
            포켓몬 도감
          </Link>
          <a href="#" className="px-4 py-1.5 sm:px-5 sm:py-2 text-sm sm:text-base font-extrabold text-pokemon-blue-navy bg-pokemon-yellow hover:bg-pokemon-yellow-dark rounded-full shadow-sm hover:shadow transition-all duration-300">
            모험 시작
          </a>
        </nav>
      </header>

      {/* 메인 히어로 영역 */}
      <main className="relative flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 flex flex-col justify-center pb-12 lg:pb-20 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center h-full">
          
          {/* 왼쪽: 메인 문구 및 버튼 */}
          <div className="lg:col-span-7 flex flex-col justify-center text-center lg:text-left space-y-6 sm:space-y-8 animate-fadeInUp">
            <div className="space-y-3 sm:space-y-4">
              <span className="inline-block px-4 py-1.5 rounded-full text-xs sm:text-sm font-extrabold text-pokemon-blue bg-pokemon-blue-light border border-blue-200">
                ✨ 신나는 포켓몬 세계로!
              </span>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-slate-900 leading-[1.25] sm:leading-[1.2] tracking-tight">
                오늘, 어떤 포켓몬을 <br className="hidden sm:inline lg:hidden" />
                <span className="text-pokemon-blue bg-clip-text">만나 볼래?</span>
              </h1>
              <p className="text-base sm:text-lg text-slate-600 font-medium leading-relaxed max-w-xl mx-auto lg:mx-0">
                서로 다른 모습과 특별한 능력을 가진 포켓몬을 만나 보세요. <br className="hidden md:inline" />
                새로운 포켓몬과 함께 신나는 모험을 시작해요!
              </p>
            </div>

            {/* 버튼 그룹 */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button className="w-full sm:w-auto px-8 py-4 bg-pokemon-yellow hover:bg-pokemon-yellow-dark text-pokemon-blue-navy font-black text-lg rounded-2xl shadow-lg shadow-yellow-200/60 hover:scale-105 active:scale-95 transition-all duration-300">
                포켓몬 만나기
              </button>
              <button className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-slate-50 text-pokemon-blue font-bold text-lg rounded-2xl border-2 border-pokemon-blue-light hover:border-pokemon-blue hover:scale-105 active:scale-95 transition-all duration-300">
                포켓몬 알아보기
              </button>
            </div>
          </div>

          {/* 오른쪽: 대표 포켓몬 이미지 */}
          <div className="lg:col-span-5 flex justify-center items-center">
            {/* 둥실둥실 움직이는 프레임 카드 */}
            <div className="relative w-full aspect-square max-w-[280px] sm:max-w-[340px] lg:max-w-[400px] bg-white/80 backdrop-blur-md rounded-[32px] border-4 border-pokemon-yellow shadow-2xl p-6 flex items-center justify-center overflow-hidden animate-float">
              
              {/* 이미지 로딩 실패 시 노출되는 플레이스홀더 텍스트 */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400 font-bold z-0">
                <svg className="w-12 h-12 mb-2 text-slate-300 animate-bounce" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm tracking-widest text-slate-500">포켓몬 이미지</span>
              </div>
              
              {/* 실제 이미지 */}
              <img
                src="/pokemon.png"
                alt="포켓몬 이미지"
                className="w-full h-full object-contain rounded-2xl relative z-10 hover:scale-105 transition-transform duration-500"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
              
              {/* 카드 장식 요소 */}
              <div className="absolute bottom-3 right-3 w-8 h-8 rounded-full bg-pokemon-yellow/40 flex items-center justify-center text-xs font-bold text-pokemon-blue-navy z-20">
                ⭐
              </div>
            </div>
          </div>

        </div>
      </main>

    </div>
  );
}

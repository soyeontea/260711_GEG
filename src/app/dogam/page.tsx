"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { pokemonNames, pokemonTypes, typeColors, statNames } from "./pokemonNames";

interface PokemonBasic {
  name: string;
  url: string;
  id: number;
}

interface PokemonDetail {
  id: number;
  name: string;
  sprites: {
    front_default: string;
    other: {
      "official-artwork": {
        front_default: string | null;
      };
    };
  };
  types: Array<{
    type: {
      name: string;
    };
  }>;
  height: number; // decimeters
  weight: number; // hectograms
  stats: Array<{
    base_stat: number;
    stat: {
      name: string;
    };
  }>;
}

const PAGE_SIZE = 24;

const FILTER_TYPES = [
  { id: "all", name: "전체" },
  { id: "normal", name: "노말" },
  { id: "fire", name: "불꽃" },
  { id: "water", name: "물" },
  { id: "grass", name: "풀" },
  { id: "electric", name: "전기" },
  { id: "ice", name: "얼음" },
  { id: "fighting", name: "격투" },
  { id: "poison", name: "독" },
  { id: "ground", name: "땅" },
  { id: "flying", name: "비행" },
  { id: "psychic", name: "에스퍼" },
  { id: "bug", name: "벌레" },
  { id: "rock", name: "바위" },
  { id: "ghost", name: "고스트" },
  { id: "dragon", name: "드래곤" },
  { id: "steel", name: "강철" },
  { id: "fairy", name: "페어리" },
];

export default function DogamPage() {
  const [allPokemon, setAllPokemon] = useState<PokemonBasic[]>([]);
  const [filteredPokemon, setFilteredPokemon] = useState<PokemonBasic[]>([]);
  const [displayedDetails, setDisplayedDetails] = useState<PokemonDetail[]>([]);
  
  const [selectedType, setSelectedType] = useState<string>("all");
  const [currentPage, setCurrentPage] = useState<number>(1);
  
  const [isLoadingList, setIsLoadingList] = useState<boolean>(true);
  const [isLoadingDetails, setIsLoadingDetails] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string>("");
  
  const [selectedPokemon, setSelectedPokemon] = useState<PokemonDetail | null>(null);

  // 1. 컴포넌트 마운트 시 1세대 포켓몬 151마리의 목록 가져오기
  useEffect(() => {
    const fetchAllPokemonList = async () => {
      try {
        setIsLoadingList(true);
        setIsError(false);
        // 1세대 포켓몬 151마리 목록 호출
        const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=151");
        if (!response.ok) throw new Error("포켓몬 목록을 불러오는 데 실패했습니다.");
        const data = await response.json();
        
        // URL에서 ID 추출하여 추가
        const listWithIds = data.results.map((pokemon: { name: string; url: string }) => {
          const idMatch = pokemon.url.match(/\/pokemon\/(\d+)\//);
          const id = idMatch ? parseInt(idMatch[1], 10) : 0;
          return { ...pokemon, id };
        });

        setAllPokemon(listWithIds);
        setFilteredPokemon(listWithIds);
      } catch (err: any) {
        setIsError(true);
        setErrorMessage(err.message || "서버 통신 중 오류가 발생했습니다.");
      } finally {
        setIsLoadingList(false);
      }
    };

    fetchAllPokemonList();
  }, []);

  // 2. 타입 필터링 처리
  useEffect(() => {
    const filterByType = async () => {
      // 151마리 기본 목록이 로드되지 않았으면 중단
      if (allPokemon.length === 0) return;

      try {
        setIsLoadingDetails(true);
        setIsError(false);
        setCurrentPage(1); // 필터링 시 첫 페이지로 리셋

        if (selectedType === "all") {
          setFilteredPokemon(allPokemon);
        } else {
          // 특정 타입 정보 호출
          const response = await fetch(`https://pokeapi.co/api/v2/type/${selectedType}`);
          if (!response.ok) throw new Error(`${pokemonTypes[selectedType]} 타입 포켓몬 목록을 가져올 수 없습니다.`);
          const data = await response.json();
          
          // 해당 타입 포켓몬 중 1세대(ID <= 151)만 필터링
          const typePokemonWithIds = data.pokemon
            .map((item: any) => {
              const url = item.pokemon.url;
              const idMatch = url.match(/\/pokemon\/(\d+)\//);
              const id = idMatch ? parseInt(idMatch[1], 10) : 0;
              return { name: item.pokemon.name, url, id };
            })
            .filter((p: any) => p.id > 0 && p.id <= 151);

          setFilteredPokemon(typePokemonWithIds);
        }
      } catch (err: any) {
        setIsError(true);
        setErrorMessage(err.message || "타입 데이터를 불러오는 중 오류가 발생했습니다.");
      } finally {
        setIsLoadingDetails(false);
      }
    };

    filterByType();
  }, [selectedType, allPokemon]);

  // 3. 페이지가 바뀌거나 필터링된 포켓몬 목록이 바뀌면 24마리 정보 병렬 fetch
  useEffect(() => {
    if (filteredPokemon.length === 0) {
      setDisplayedDetails([]);
      return;
    }

    const fetchPageDetails = async () => {
      try {
        setIsLoadingDetails(true);
        setIsError(false);

        // 현재 페이지의 24마리 슬라이싱
        const startIndex = (currentPage - 1) * PAGE_SIZE;
        const endIndex = startIndex + PAGE_SIZE;
        const pageItems = filteredPokemon.slice(startIndex, endIndex);

        // 각 포켓몬의 상세 정보 호출
        const detailPromises = pageItems.map(async (pokemon) => {
          const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon.id}`);
          if (!res.ok) throw new Error(`${pokemonNames[pokemon.name] || pokemon.name} 정보를 불러오는 데 실패했습니다.`);
          return res.json();
        });

        const details = await Promise.all(detailPromises);
        setDisplayedDetails(details);
      } catch (err: any) {
        setIsError(true);
        setErrorMessage(err.message || "포켓몬 상세 정보를 가져오는 도중 네트워크 에러가 발생했습니다.");
      } finally {
        setIsLoadingDetails(false);
      }
    };

    fetchPageDetails();
  }, [currentPage, filteredPokemon]);

  // 페이지네이션 값 계산
  const totalPages = Math.ceil(filteredPokemon.length / PAGE_SIZE) || 1;

  // 번호 포맷팅 (예: 25 -> #025)
  const formatDexNumber = (id: number) => {
    return `#${String(id).padStart(3, "0")}`;
  };

  // 포켓몬 한글 이름 반환
  const getKoreanName = (englishName: string) => {
    const cleanName = englishName.toLowerCase().replace(/[^a-z0-9-]/g, "");
    return pokemonNames[cleanName] || englishName;
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-blue-50 via-white to-yellow-50/30 flex flex-col bg-grid-dots">
      
      {/* 상단 메뉴 헤더 */}
      <header className="relative w-full max-w-7xl mx-auto px-6 sm:px-12 py-5 sm:py-6 flex items-center justify-between z-10 border-b border-blue-100">
        <Link href="/" className="flex items-center gap-2 group cursor-pointer">
          <div className="w-8 h-8 rounded-lg bg-pokemon-yellow flex items-center justify-center shadow-md shadow-yellow-200 group-hover:rotate-12 transition-transform duration-300">
            <svg className="w-5 h-5 text-pokemon-blue-navy" viewBox="0 0 24 24" fill="currentColor">
              <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
            </svg>
          </div>
          <span className="font-black text-xl sm:text-2xl text-pokemon-blue-navy tracking-tight">
            포켓몬 탐험대
          </span>
        </Link>
        
        <nav className="flex items-center">
          <Link 
            href="/" 
            className="px-5 py-2 text-sm sm:text-base font-extrabold text-pokemon-blue hover:text-pokemon-blue-dark border-2 border-pokemon-blue/20 hover:border-pokemon-blue rounded-full transition-all duration-300 bg-white"
          >
            🏠 홈으로 가기
          </Link>
        </nav>
      </header>

      {/* 메인 콘텐츠 영역 */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-6 sm:px-12 py-10 z-10 flex flex-col">
        <div className="text-center lg:text-left mb-10 space-y-3">
          <h1 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            포켓몬 도감
          </h1>
          <p className="text-slate-600 font-medium text-sm sm:text-base">
            1세대를 빛낸 151마리의 오리지널 포켓몬들을 만나보세요!
          </p>
        </div>

        {/* 타입별 필터 버튼 그룹 */}
        <div className="mb-10 space-y-3">
          <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider pl-1">
            타입 필터
          </h3>
          <div className="flex flex-wrap gap-2.5 max-h-48 overflow-y-auto p-1 bg-white/50 backdrop-blur-sm rounded-2xl border border-slate-100 shadow-sm scrollbar-thin">
            {FILTER_TYPES.map((type) => {
              const isSelected = selectedType === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => setSelectedType(type.id)}
                  className={`px-4 py-2 text-xs sm:text-sm font-bold rounded-full border transition-all duration-200 ${
                    isSelected
                      ? "bg-pokemon-blue border-pokemon-blue text-white shadow-md shadow-blue-200"
                      : "bg-white border-slate-200 text-slate-600 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  {type.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* 로딩 상태 화면 */}
        {(isLoadingList || isLoadingDetails) && displayedDetails.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center py-24 space-y-4">
            <div className="w-16 h-16 rounded-full border-4 border-slate-800 relative overflow-hidden animate-spin" style={{ animationDuration: "1.2s" }}>
              <div className="absolute top-0 left-0 right-0 h-1/2 bg-red-500 border-b-2 border-slate-800" />
              <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-white" />
              <div className="absolute top-1/2 left-1/2 w-6 h-6 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white border-4 border-slate-800 z-10" />
            </div>
            <p className="text-slate-600 font-extrabold text-lg animate-pulse text-center">
              도감에서 포켓몬들을 소환하는 중입니다...
            </p>
          </div>
        ) : isError ? (
          /* 오류 안내 화면 */
          <div className="flex-1 flex flex-col items-center justify-center py-20 px-4">
            <div className="bg-red-50 border border-red-200 rounded-3xl p-8 max-w-md w-full text-center space-y-4 shadow-lg shadow-red-100">
              <div className="text-4xl">⚠️</div>
              <h3 className="text-lg font-black text-red-800">문제가 발생했습니다</h3>
              <p className="text-sm text-red-600 font-medium leading-relaxed">
                {errorMessage}
              </p>
              <button
                onClick={() => {
                  // 현재 시각으로 상태 갱신 유발해 재호출
                  setCurrentPage(currentPage);
                  setSelectedType(selectedType);
                }}
                className="w-full py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-2xl shadow transition-colors"
              >
                다시 시도하기
              </button>
            </div>
          </div>
        ) : filteredPokemon.length === 0 ? (
          /* 검색 결과 없음 */
          <div className="flex-1 flex flex-col items-center justify-center py-24 text-center">
            <div className="text-5xl mb-4">🔍</div>
            <p className="text-slate-500 font-bold text-lg">해당 타입의 포켓몬을 찾을 수 없습니다.</p>
            <p className="text-slate-400 text-sm mt-1">다른 필터를 선택해 주세요!</p>
          </div>
        ) : (
          /* 포켓몬 카드 목록 레이아웃 */
          <div className="flex-1 flex flex-col space-y-10">
            
            {/* 카드 목록 그리드 */}
            <div className="relative">
              {/* 목록 내부 로딩 오버레이 */}
              {isLoadingDetails && (
                <div className="absolute inset-0 bg-white/60 backdrop-blur-[1px] z-20 flex items-center justify-center rounded-3xl">
                  <div className="px-6 py-4 bg-white/90 shadow-md border border-slate-100 rounded-full flex items-center gap-3">
                    <div className="w-5 h-5 border-3 border-slate-200 border-t-pokemon-blue rounded-full animate-spin" />
                    <span className="text-sm font-bold text-slate-700">페이지 갱신 중...</span>
                  </div>
                </div>
              )}
              
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {displayedDetails.map((pokemon) => {
                  const mainType = pokemon.types[0]?.type.name || "normal";
                  const colorScheme = typeColors[mainType] || typeColors.normal;
                  
                  return (
                    <div
                      key={pokemon.id}
                      onClick={() => setSelectedPokemon(pokemon)}
                      className="group cursor-pointer bg-white rounded-3xl border-2 border-slate-100 hover:border-pokemon-yellow hover:-translate-y-2 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col p-4 relative"
                    >
                      {/* 포켓몬 번호 */}
                      <span className="text-xs font-black text-slate-400 self-start bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                        {formatDexNumber(pokemon.id)}
                      </span>

                      {/* 포켓몬 일러스트 영역 */}
                      <div className="flex items-center justify-center p-3 aspect-square relative my-2">
                        {/* 타입 매칭 미세 배경 광원 */}
                        <div 
                          className="absolute inset-4 rounded-full filter blur-xl opacity-[0.25] group-hover:opacity-[0.4] transition-opacity duration-300"
                          style={{ backgroundColor: colorScheme.accent }}
                        />
                        
                        <img
                          src={pokemon.sprites.other["official-artwork"].front_default || pokemon.sprites.front_default}
                          alt={getKoreanName(pokemon.name)}
                          className="w-40 h-40 object-contain relative z-10 group-hover:scale-110 transition-transform duration-300"
                        />
                      </div>

                      {/* 이름 & 타입 */}
                      <div className="mt-auto space-y-2 text-center">
                        <h4 className="font-extrabold text-base sm:text-lg text-slate-800 tracking-tight group-hover:text-pokemon-blue transition-colors">
                          {getKoreanName(pokemon.name)}
                        </h4>
                        
                        <div className="flex items-center justify-center gap-1.5 flex-wrap">
                          {pokemon.types.map((typeObj) => {
                            const tName = typeObj.type.name;
                            const tColors = typeColors[tName] || typeColors.normal;
                            return (
                              <span
                                key={tName}
                                className={`px-2.5 py-0.5 text-[10px] sm:text-xs font-extrabold rounded-full border ${tColors.bg} ${tColors.text} ${tColors.border}`}
                              >
                                {pokemonTypes[tName] || tName}
                              </span>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* 하단 페이지네이션 조작계 */}
            <div className="flex items-center justify-center gap-6 pt-4 border-t border-slate-100">
              <button
                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                disabled={currentPage === 1 || isLoadingDetails}
                className="px-5 py-2.5 bg-white border border-slate-200 hover:border-pokemon-blue text-slate-600 disabled:text-slate-300 hover:text-pokemon-blue disabled:hover:border-slate-200 rounded-full font-bold text-sm shadow-sm transition-all duration-200 disabled:opacity-50"
              >
                ◀ 이전
              </button>
              
              <span className="font-extrabold text-slate-700 text-sm bg-slate-100 px-4 py-2 rounded-full">
                {currentPage} / {totalPages}
              </span>
              
              <button
                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages || isLoadingDetails}
                className="px-5 py-2.5 bg-white border border-slate-200 hover:border-pokemon-blue text-slate-600 disabled:text-slate-300 hover:text-pokemon-blue disabled:hover:border-slate-200 rounded-full font-bold text-sm shadow-sm transition-all duration-200 disabled:opacity-50"
              >
                다음 ▶
              </button>
            </div>

          </div>
        )}
      </main>

      {/* 상세 보기 오버레이 모달 */}
      {selectedPokemon && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="relative bg-white rounded-[32px] border-4 border-pokemon-yellow shadow-2xl max-w-md w-full overflow-hidden p-6 sm:p-8 animate-fadeIn animate-scaleUp">
            
            {/* 닫기 버튼 */}
            <button
              onClick={() => setSelectedPokemon(null)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-500 hover:text-slate-800 transition-colors z-20"
            >
              ✕
            </button>

            {/* 모달 상단 정보 */}
            <div className="flex items-center justify-between">
              <span className="text-sm font-black text-slate-400 bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
                {formatDexNumber(selectedPokemon.id)}
              </span>
              <div className="flex gap-1">
                {selectedPokemon.types.map((typeObj) => {
                  const tName = typeObj.type.name;
                  const tColors = typeColors[tName] || typeColors.normal;
                  return (
                    <span
                      key={tName}
                      className={`px-3 py-1 text-xs font-extrabold rounded-full border ${tColors.bg} ${tColors.text} ${tColors.border}`}
                    >
                      {pokemonTypes[tName] || tName}
                    </span>
                  );
                })}
              </div>
            </div>

            {/* 모달 이미지 영역 */}
            <div className="flex items-center justify-center p-6 aspect-square max-w-[200px] mx-auto relative my-4">
              <div 
                className="absolute inset-0 rounded-full filter blur-2xl opacity-[0.2]"
                style={{ backgroundColor: typeColors[selectedPokemon.types[0]?.type.name || "normal"]?.accent }}
              />
              <img
                src={selectedPokemon.sprites.other["official-artwork"].front_default || selectedPokemon.sprites.front_default}
                alt={getKoreanName(selectedPokemon.name)}
                className="w-full h-full object-contain relative z-10"
              />
            </div>

            {/* 한글 / 영문 이름 */}
            <div className="text-center space-y-1 mb-6">
              <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
                {getKoreanName(selectedPokemon.name)}
              </h2>
              <span className="text-sm font-bold text-slate-400 capitalize">
                {selectedPokemon.name.replace("-", " ")}
              </span>
            </div>

            {/* 신체 스펙 카드 레이아웃 */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-3 text-center">
                <span className="text-xs font-bold text-slate-400 block mb-1">키</span>
                <span className="text-sm font-extrabold text-pokemon-blue-navy">
                  {(selectedPokemon.height / 10).toFixed(1)} m
                </span>
              </div>
              <div className="bg-yellow-50/50 border border-yellow-100 rounded-2xl p-3 text-center">
                <span className="text-xs font-bold text-slate-400 block mb-1">몸무게</span>
                <span className="text-sm font-extrabold text-pokemon-blue-navy">
                  {(selectedPokemon.weight / 10).toFixed(1)} kg
                </span>
              </div>
            </div>

            {/* 능력치 스탯 리스트 */}
            <div className="space-y-3.5">
              <h3 className="text-sm font-bold text-slate-500 border-b border-slate-100 pb-1.5 uppercase tracking-wider pl-1">
                기본 능력치
              </h3>
              
              <div className="space-y-2.5">
                {selectedPokemon.stats.map((statObj) => {
                  const statKey = statObj.stat.name;
                  const statLabel = statNames[statKey] || statKey;
                  const baseVal = statObj.base_stat;
                  // 최고 수치는 약 160 기준으로 퍼센티지 바 계산
                  const percentage = Math.min((baseVal / 160) * 100, 100);
                  
                  return (
                    <div key={statKey} className="flex items-center gap-3 text-xs">
                      {/* 스탯 이름 */}
                      <span className="w-20 font-bold text-slate-600">{statLabel}</span>
                      
                      {/* 게이지 바 영역 */}
                      <div className="flex-1 h-3 bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-pokemon-blue rounded-full transition-all duration-500" 
                          style={{ width: `${percentage}%`, backgroundColor: typeColors[selectedPokemon.types[0]?.type.name || "normal"]?.accent }}
                        />
                      </div>

                      {/* 수치 */}
                      <span className="w-8 text-right font-black text-slate-700">{baseVal}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { 
  Heart, 
  Calendar, 
  Compass, 
  Grid, 
  Award, 
  Copy, 
  Check, 
  Sparkles, 
  FileCode, 
  Instagram,
  Smile,
  Activity,
  ChevronRight,
  Clock,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// Import our beautiful pre-generated assets
import luckyHero from './assets/images/lucky_hero_1782270466636.jpg';
import luckyProfile from './assets/images/lucky_profile_1782270482345.jpg';
import luckyGallery1 from './assets/images/lucky_gallery1_1782270497146.jpg';
import luckyGallery2 from './assets/images/lucky_gallery2_1782270509692.jpg';
import luckySmiling from './assets/images/lucky_smiling_1782270978386.jpg';
import luckyWithAjumma from './assets/images/lucky_with_ajumma_younger_1782271121308.jpg';

interface HeartBubble {
  id: number;
  x: number;
  y: number;
}

export default function App() {
  const [copied, setCopied] = useState(false);
  const [petCount, setPetCount] = useState(128);
  const [hearts, setHearts] = useState<HeartBubble[]>([]);
  const [timePassed, setTimePassed] = useState({
    years: 0,
    months: 0,
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    totalDays: 0
  });

  const birthday = new Date('2017-05-02T00:00:00');

  // Update dynamic counters
  useEffect(() => {
    const calculateTime = () => {
      const now = new Date();
      const diffMs = now.getTime() - birthday.getTime();
      
      const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
      
      // Calculate precise years, months, days
      let years = now.getFullYear() - birthday.getFullYear();
      let months = now.getMonth() - birthday.getMonth();
      let days = now.getDate() - birthday.getDate();
      
      if (days < 0) {
        months -= 1;
        // get days in previous month
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
      }
      
      if (months < 0) {
        years -= 1;
        months += 12;
      }

      const hours = now.getHours();
      const minutes = now.getMinutes();
      const seconds = now.getSeconds();

      setTimePassed({
        years,
        months,
        days,
        hours,
        minutes,
        seconds,
        totalDays
      });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Heart click handler
  const handlePet = (e: React.MouseEvent<HTMLButtonElement>) => {
    setPetCount(prev => prev + 1);
    
    // Create floating heart coordinates near the button
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.random() * 80 - 40; // randomize offsets
    const id = Date.now() + Math.random();
    
    setHearts(prev => [...prev, { id, x, y: -20 }]);
    
    // Remove heart after animation
    setTimeout(() => {
      setHearts(prev => prev.filter(h => h.id !== id));
    }, 1200);
  };

  // Full raw HTML code for the user to copy
  const standaloneHTMLCode = `<!DOCTYPE html>
<html lang="ko">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Lucky's World - 이탈리안 그레이하운드 럭키 소개</title>
    <!-- Tailwind CSS v3 CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Google Fonts -->
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&family=Playfair+Display:ital,wght@0,400;0,600;0,700;1,400&family=Outfit:wght@300;400;500;600;700&display=swap" rel="stylesheet">
    <script>
        // Tailwind Config Customization
        tailwind.config = {
            theme: {
                extend: {
                    fontFamily: {
                        sans: ["Noto Sans KR", "sans-serif"],
                        display: ["Outfit", "sans-serif"],
                        serif: ["Playfair Display", "serif"],
                    },
                    colors: {
                        brand: {
                            beige: {
                                50: '#faf7f2',
                                100: '#f4eee1',
                                200: '#e8dcc4',
                                300: '#dac49f',
                                400: '#cbab7c',
                                500: '#b58d55',
                                600: '#9e7542',
                                700: '#835e36',
                            },
                            warmgray: {
                                50: '#fbfbfa',
                                100: '#f5f5f3',
                                200: '#e9e8e3',
                                300: '#d5d3ca',
                                700: '#57534e',
                                800: '#44403c',
                                900: '#292524',
                            }
                        }
                    }
                }
            }
        }
    </script>
    <style>
        html {
            scroll-behavior: smooth;
        }
        .floating-heart {
            position: absolute;
            pointer-events: none;
            animation: floatUp 1.2s ease-out forwards;
            font-size: 1.5rem;
        }
        @keyframes floatUp {
            0% {
                transform: translateY(0) scale(0.8) rotate(0deg);
                opacity: 1;
            }
            100% {
                transform: translateY(-100px) scale(1.3) rotate(15deg);
                opacity: 0;
            }
        }
    </style>
</head>
<body class="bg-brand-warmgray-50 text-brand-warmgray-800 font-sans min-h-screen">

    <!-- 1. Header Navigation -->
    <header class="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-brand-warmgray-200/40">
        <div class="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
            <a href="#" class="flex items-center gap-2 text-xl font-display font-semibold tracking-tight text-brand-warmgray-900 group">
                <span class="text-brand-beige-500 transform group-hover:scale-125 transition-transform duration-300">🐶</span>
                <span class="font-serif italic font-semibold text-brand-beige-600">Lucky's</span> World
            </a>
            <nav class="flex items-center gap-6 md:gap-10 text-sm font-medium text-brand-warmgray-700">
                <a href="#intro" class="hover:text-brand-beige-600 transition-colors">소개</a>
                <a href="#profile" class="hover:text-brand-beige-600 transition-colors">프로필</a>
                <a href="#gallery" class="hover:text-brand-beige-600 transition-colors">갤러리</a>
            </nav>
        </div>
    </header>

    <!-- 2. Hero Section -->
    <section id="intro" class="relative py-16 md:py-24 overflow-hidden">
        <div class="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
            <!-- Left Text Content -->
            <div class="md:col-span-7 space-y-6">
                <div class="inline-flex items-center gap-2 px-3 py-1 bg-brand-beige-100 rounded-full text-brand-beige-700 text-xs font-semibold tracking-wide">
                    <span class="flex h-2 w-2 relative">
                        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-beige-400 opacity-75"></span>
                        <span class="relative inline-flex rounded-full h-2 w-2 bg-brand-beige-500"></span>
                    </span>
                    이탈리안 그레이하운드 럭키의 세계
                </div>
                <h1 class="text-3xl md:text-5xl font-bold font-sans text-brand-warmgray-900 leading-tight">
                    우리 집 귀염둥이,<br>
                    <span class="font-serif italic font-normal text-brand-beige-600">이탈리안 그레이하운드</span><br>
                    럭키를 소개합니다
                </h1>
                <p class="text-brand-warmgray-700 leading-relaxed text-base md:text-lg">
                    우아한 회색 빛깔의 매력적인 털을 가진 럭키는 슬림하고 날렵한 체형의 소유자랍니다. 
                    수줍음이 많으면서도 가족 앞에선 애교가 철철 넘치는, 2017년 봄날에 찾아온 우리 집 최고의 선물입니다.
                </p>
                
                <!-- Interative Area -->
                <div class="p-6 bg-white border border-brand-warmgray-200/50 rounded-2xl shadow-sm inline-block w-full sm:w-auto">
                    <div class="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                        <button id="petBtn" onclick="triggerHeart(event)" class="relative px-6 py-3 bg-brand-beige-500 hover:bg-brand-beige-600 active:scale-95 text-white font-medium rounded-xl shadow-md transition-all flex items-center gap-2 select-none">
                            ❤️ 럭키 쓰다듬기
                        </button>
                        <div>
                            <div class="text-xs text-brand-warmgray-700 font-medium">럭키의 기분 지수</div>
                            <div class="text-lg font-bold text-brand-warmgray-900 font-display">
                                ❤️ <span id="petCounter">1,024</span>회 사랑받음!
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Right Image Panel -->
            <div class="md:col-span-5 relative">
                <!-- Decorative background shapes -->
                <div class="absolute -top-10 -left-10 w-40 h-40 bg-brand-beige-100 rounded-full blur-3xl opacity-60"></div>
                <div class="absolute -bottom-10 -right-10 w-48 h-48 bg-brand-beige-200 rounded-full blur-3xl opacity-40"></div>
                
                <div class="relative bg-white p-4 rounded-3xl shadow-lg border border-brand-warmgray-200/40">
                    <div class="aspect-[4/5] rounded-2xl overflow-hidden bg-brand-warmgray-100 relative group">
                        <!-- STANDALONE FILE PLACEHOLDER IMAGE -->
                        <img id="mainHeroImg" src="images/lucky1.jpg" alt="럭키 메인 사진" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" onerror="this.src='https://picsum.photos/seed/lucky_hero/800/1000'">
                        <div class="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/50 to-transparent p-6 text-white">
                            <p class="font-serif italic text-sm text-brand-beige-200">Lucky • 2017</p>
                            <h3 class="font-bold text-lg">바람을 가르며 달리는 럭키</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 3. Profile Section -->
    <section id="profile" class="py-20 bg-brand-beige-50/50 border-y border-brand-beige-200/30">
        <div class="max-w-6xl mx-auto px-6">
            <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
                <span class="text-xs uppercase tracking-widest font-bold text-brand-beige-600 font-display">LUCKY PROFILE</span>
                <h2 class="text-3xl md:text-4xl font-bold font-sans text-brand-warmgray-900">상세 프로필</h2>
                <div class="h-1 w-12 bg-brand-beige-400 mx-auto rounded-full"></div>
            </div>

            <div class="grid md:grid-cols-12 gap-10 items-stretch">
                <!-- Left Image card -->
                <div class="md:col-span-5 flex flex-col justify-between bg-white border border-brand-warmgray-200/60 p-6 rounded-3xl shadow-sm">
                    <div class="space-y-6">
                        <div class="aspect-square rounded-2xl overflow-hidden bg-brand-warmgray-100 relative shadow-inner">
                            <img src="images/lucky2.jpg" alt="럭키 프로필 사진" class="w-full h-full object-cover" onerror="this.src='https://picsum.photos/seed/lucky_portrait/800/800'">
                        </div>
                        <div>
                            <div class="flex flex-wrap gap-2 mb-3">
                                <span class="px-2.5 py-1 bg-brand-beige-100 text-brand-beige-700 text-xs font-semibold rounded-lg">#우아한 회색</span>
                                <span class="px-2.5 py-1 bg-brand-beige-100 text-brand-beige-700 text-xs font-semibold rounded-lg">#흰양말_신은_발</span>
                                <span class="px-2.5 py-1 bg-brand-beige-100 text-brand-beige-700 text-xs font-semibold rounded-lg">#애교둥이</span>
                            </div>
                            <h3 class="text-2xl font-bold text-brand-warmgray-900">럭키 <span class="text-sm font-normal text-brand-warmgray-700">(황소자리 ♉)</span></h3>
                            <p class="text-brand-warmgray-700 mt-2 text-sm leading-relaxed">
                                이탈리안 그레이하운드 특유의 우아함과 날렵한 실루엣이 매력적이며, 슬림하지만 탄탄한 체격을 지니고 있습니다.
                            </p>
                        </div>
                    </div>
                </div>

                <!-- Right Metadata Info -->
                <div class="md:col-span-7 flex flex-col justify-between space-y-6">
                    <!-- Cards layout -->
                    <div class="bg-white border border-brand-warmgray-200/60 p-8 rounded-3xl shadow-sm flex-1 space-y-6">
                        <div class="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label class="text-xs text-brand-beige-600 font-bold uppercase tracking-wider block mb-1">견종 (Breed)</label>
                                <span class="text-base font-semibold text-brand-warmgray-900">이탈리안 그레이하운드 (I.G.)</span>
                            </div>
                            <div>
                                <label class="text-xs text-brand-beige-600 font-bold uppercase tracking-wider block mb-1">생년월일 (Birthday)</label>
                                <span class="text-base font-semibold text-brand-warmgray-900">2017년 5월 2일</span>
                            </div>
                        </div>

                        <hr class="border-brand-warmgray-200/50">

                        <div class="space-y-2">
                            <label class="text-xs text-brand-beige-600 font-bold uppercase tracking-wider block">특징 및 외모 (Visual Traits)</label>
                            <ul class="text-sm text-brand-warmgray-700 space-y-2 list-none pl-0">
                                <li class="flex items-start gap-2">
                                    <span class="text-brand-beige-500">✦</span>
                                    <span>은빛이 살짝 도는 우아하고 슬림한 솔리드 그레이 모색</span>
                                </li>
                                <li class="flex items-start gap-2">
                                    <span class="text-brand-beige-500">✦</span>
                                    <span>마치 하얀 양말을 신은 듯 끝부분만 하얀색으로 무늬가 들어간 신기하고 귀여운 네 발</span>
                                </li>
                                <li class="flex items-start gap-2">
                                    <span class="text-brand-beige-500">✦</span>
                                    <span>바람 같은 가속도를 보여주는 날렵한 에어로다이내믹 실루엣</span>
                                </li>
                                <li class="flex items-start gap-2">
                                    <span class="text-brand-beige-500">✦</span>
                                    <span>사람 품을 너무나 파고드는 극강의 개냥이형 성격</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <!-- Live Ticking counter card -->
                    <div class="bg-brand-warmgray-900 text-brand-beige-100 p-8 rounded-3xl shadow-md space-y-4">
                        <div>
                            <span class="text-xs uppercase tracking-widest font-bold text-brand-beige-400 block mb-1 font-display">LUCKY'S AGE & TOGETHER TIME</span>
                            <h4 class="text-xl font-bold text-white font-serif">럭키와 함께한 찬란한 순간들</h4>
                        </div>
                        <div class="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                            <div class="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                                <span class="text-2xl md:text-3xl font-display font-bold text-brand-beige-300 block" id="yearsSpan">0</span>
                                <span class="text-[10px] text-brand-warmgray-300 tracking-wider">나이 (만)</span>
                            </div>
                            <div class="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                                <span class="text-2xl md:text-3xl font-display font-bold text-brand-beige-300 block" id="daysTotalSpan">0</span>
                                <span class="text-[10px] text-brand-warmgray-300 tracking-wider">함께한 일수</span>
                            </div>
                            <div class="p-4 bg-white/5 rounded-2xl border border-white/10 text-center col-span-2">
                                <span class="text-lg md:text-xl font-display font-bold text-white block mt-1 tracking-tight" id="liveClock">00:00:00</span>
                                <span class="text-[10px] text-brand-warmgray-300 tracking-wider">실시간 경과 시간</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 4. Gallery Section -->
    <section id="gallery" class="py-20 bg-white">
        <div class="max-w-6xl mx-auto px-6">
            <div class="text-center max-w-2xl mx-auto mb-16 space-y-3">
                <span class="text-xs uppercase tracking-widest font-bold text-brand-beige-600 font-display">GALLERY</span>
                <h2 class="text-3xl md:text-4xl font-bold font-sans text-brand-warmgray-900">럭키의 소중한 일상</h2>
                <p class="text-brand-warmgray-700 text-sm">기억하고 싶은 럭키의 반짝이는 매일매일의 조각들입니다.</p>
                <div class="h-1 w-12 bg-brand-beige-400 mx-auto rounded-full"></div>
            </div>

            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Gallery Item 1 -->
                <div class="group bg-brand-warmgray-50 rounded-3xl overflow-hidden border border-brand-warmgray-200/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div class="aspect-[4/3] w-full overflow-hidden bg-brand-warmgray-200 relative">
                        <img src="images/lucky3.jpg" alt="초원을 달리는 럭키" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.src='https://picsum.photos/seed/lucky_field/800/600'">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-brand-warmgray-900 mb-1 text-base">날쌘돌이 푸른 초원</h3>
                        <p class="text-xs text-brand-warmgray-700 leading-relaxed">넓은 잔디밭만 보면 눈이 동그랗게 커지며 우아하고 날렵하게 바람을 가르며 질주해요!</p>
                    </div>
                </div>

                <!-- Gallery Item 2 -->
                <div class="group bg-brand-warmgray-50 rounded-3xl overflow-hidden border border-brand-warmgray-200/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div class="aspect-[4/3] w-full overflow-hidden bg-brand-warmgray-200 relative">
                        <img src="images/lucky4.jpg" alt="낮잠자는 럭키" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.src='https://picsum.photos/seed/lucky_sleep/800/600'">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-brand-warmgray-900 mb-1 text-base">겨울날 니트 입은 천사</h3>
                        <p class="text-xs text-brand-warmgray-700 leading-relaxed">이탈리안 그레이하운드는 추위를 아주 많이 타요. 예쁜 베이지색 니트를 입고 포근하게 낮잠을 청합니다.</p>
                    </div>
                </div>

                <!-- Gallery Item 3 -->
                <div class="group bg-brand-warmgray-50 rounded-3xl overflow-hidden border border-brand-warmgray-200/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div class="aspect-[4/3] w-full overflow-hidden bg-brand-warmgray-200 relative">
                        <img src="images/lucky5.jpg" alt="해맑게 웃고 있는 이탈리안 그레이하운드 럭키" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.src='https://picsum.photos/seed/lucky_smile/800/600'">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-brand-warmgray-900 mb-1 text-base">럭키의 해맑은 미소</h3>
                        <p class="text-xs text-brand-warmgray-700 leading-relaxed">카메라를 바라보며 입을 헤 벌리고 환하게 웃는 럭키입니다. 보기만 해도 주변이 밝아지는 해맑은 미소예요.</p>
                    </div>
                </div>

                <!-- Gallery Item 4 -->
                <div class="group bg-brand-warmgray-50 rounded-3xl overflow-hidden border border-brand-warmgray-200/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div class="aspect-[4/3] w-full overflow-hidden bg-brand-warmgray-200 relative">
                        <img src="images/lucky6.jpg" alt="리본을 단 50대 초반 아줌마와 장난치는 럭키" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.src='https://picsum.photos/seed/lucky_ajumma/800/600'">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-brand-warmgray-900 mb-1 text-base">아줌마와 즐거운 놀이 시간</h3>
                        <p class="text-xs text-brand-warmgray-700 leading-relaxed">화려하고 반짝이는 보석 반지를 가득 낀 친근한 아줌마의 따뜻한 손길에 신이 나 함께 장난치며 놀고 있답니다.</p>
                    </div>
                </div>

                <!-- Gallery Item 5 -->
                <div class="group bg-brand-warmgray-50 rounded-3xl overflow-hidden border border-brand-warmgray-200/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div class="aspect-[4/3] w-full overflow-hidden bg-brand-warmgray-200 relative">
                        <img src="images/lucky7.jpg" alt="햇살 비치는 럭키" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.src='https://picsum.photos/seed/lucky_sun/800/600'">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-brand-warmgray-900 mb-1 text-base">따스한 오후의 일광욕</h3>
                        <p class="text-xs text-brand-warmgray-700 leading-relaxed">햇살이 들어오는 베란다 옆 자리를 제일 먼저 찾아내어 지그시 눈을 감고 광합성을 즐깁니다.</p>
                    </div>
                </div>

                <!-- Gallery Item 6 -->
                <div class="group bg-brand-warmgray-50 rounded-3xl overflow-hidden border border-brand-warmgray-200/50 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                    <div class="aspect-[4/3] w-full overflow-hidden bg-brand-warmgray-200 relative">
                        <img src="images/lucky8.jpg" alt="간식 럭키" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" onerror="this.src='https://picsum.photos/seed/lucky_treat/800/600'">
                    </div>
                    <div class="p-6">
                        <h3 class="font-bold text-brand-warmgray-900 mb-1 text-base">간식 앞 초집중 모드</h3>
                        <p class="text-xs text-brand-warmgray-700 leading-relaxed">"앉아", "기다려"라는 속삭임이 끝남과 동시에 우주에서 가장 집중도 높은 촉촉한 눈망울로 간식을 응시해요.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 5. Footer Section -->
    <footer class="bg-brand-warmgray-900 text-brand-warmgray-300 py-12 border-t border-brand-warmgray-800">
        <div class="max-w-6xl mx-auto px-6 text-center space-y-4">
            <div class="text-lg font-serif italic text-white">Lucky's World</div>
            <p class="text-xs text-brand-warmgray-300 max-w-md mx-auto">
                이탈리안 그레이하운드 럭키의 아늑하고 따뜻한 일상을 공유하는 모던한 단일 페이지 웹사이트입니다.
            </p>
            <hr class="border-brand-warmgray-800 max-w-xs mx-auto">
            <p class="text-xs text-brand-warmgray-300">
                &copy; 2026 Lucky's World. All Rights Reserved.
            </p>
        </div>
    </footer>

    <!-- Interactive JS Script -->
    <script>
        // Age and Time Together Live Calculations
        const birthDate = new Date('2017-05-02T00:00:00');
        
        function updateAgeAndClock() {
            const now = new Date();
            const diffMs = now.getTime() - birthDate.getTime();
            
            // Total Days
            const totalDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
            
            // Exact Years
            let years = now.getFullYear() - birthDate.getFullYear();
            let months = now.getMonth() - birthDate.getMonth();
            let days = now.getDate() - birthDate.getDate();
            
            if (days < 0) {
                months -= 1;
                const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
                days += prevMonth.getDate();
            }
            if (months < 0) {
                years -= 1;
                months += 12;
            }
            
            // Realtime ticking clock values
            const h = String(now.getHours()).padStart(2, '0');
            const m = String(now.getMinutes()).padStart(2, '0');
            const s = String(now.getSeconds()).padStart(2, '0');
            
            // Render to HTML Elements
            document.getElementById('yearsSpan').textContent = years;
            document.getElementById('daysTotalSpan').textContent = totalDays.toLocaleString() + '일';
            document.getElementById('liveClock').textContent = h + ':' + m + ':' + s;
        }

        // Run immediately and start interval
        updateAgeAndClock();
        setInterval(updateAgeAndClock, 1000);

        // Hearts generation click handler
        let petCount = 1024;
        function triggerHeart(event) {
            petCount++;
            document.getElementById('petCounter').textContent = petCount.toLocaleString();
            
            // Generate heart element
            const heart = document.createElement('div');
            heart.className = 'floating-heart';
            heart.textContent = '❤️';
            
            // Set position relative to the cursor inside screen bounds
            const btn = event.currentTarget;
            const rect = btn.getBoundingClientRect();
            
            // Spawn offset position near cursor click or center of button
            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;
            
            heart.style.left = x + 'px';
            heart.style.top = y + 'px';
            
            btn.appendChild(heart);
            
            // Cleanup
            setTimeout(() => {
                heart.remove();
            }, 1200);
        }
    </script>
</body>
</html>`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(standaloneHTMLCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="top" className="bg-[#F7F5F2] text-[#4A4540] font-sans min-h-screen selection:bg-[#E8E2D9] selection:text-[#4A4540]">
      
      {/* 1. Header (Navigation) */}
      <header className="sticky top-0 z-50 backdrop-blur-md bg-white/70 border-b border-[#E8E2D9]">
        <div className="max-w-6xl mx-auto px-6 h-16 flex justify-between items-center">
          <a href="#top" className="flex items-center space-x-2 group">
            <div className="w-8 h-8 bg-[#B8A898] rounded-full flex items-center justify-center text-white font-serif italic text-lg transform group-hover:rotate-12 transition-transform duration-300">L</div>
            <span className="text-xl font-bold tracking-tight uppercase text-[#4A4540]">Lucky's World</span>
          </a>
          <nav className="flex items-center space-x-6 md:space-x-8 text-xs font-semibold uppercase tracking-widest text-[#4A4540]">
            <a href="#intro" className="hover:text-[#B8A898] transition-colors border-b border-transparent hover:border-[#B8A898] pb-1">소개</a>
            <a href="#profile" className="hover:text-[#B8A898] transition-colors border-b border-transparent hover:border-[#B8A898] pb-1">프로필</a>
            <a href="#gallery" className="hover:text-[#B8A898] transition-colors border-b border-transparent hover:border-[#B8A898] pb-1">갤러리</a>
            <a href="#code" className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 bg-[#E8E2D9] hover:bg-[#B8A898] hover:text-white rounded-full text-xs transition-colors">
              <FileCode className="w-3 h-3" /> HTML 받기
            </a>
          </nav>
        </div>
      </header>

      {/* 2. Hero Section (소개) */}
      <section id="intro" className="relative py-16 md:py-24 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-12 gap-12 items-center">
          {/* Left Text Column */}
          <div className="md:col-span-7 space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2 px-3 py-1 bg-white border border-[#E8E2D9] rounded-full text-xs font-semibold uppercase tracking-widest text-[#B8A898]"
            >
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#B8A898] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[#B8A898]"></span>
              </span>
              The Italian Greyhound
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-3xl md:text-5xl font-serif italic text-[#4A4540] leading-tight"
            >
              우리 집 귀염둥이,<br />
              럭키를 소개합니다
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[#666666] leading-relaxed text-sm md:text-base"
            >
              우아한 회색 빛깔의 매력적인 털을 가진 럭키는 슬림하고 날렵한 체형의 소유자랍니다. 
              수줍음이 많으면서도 가족 앞에선 애교가 철철 넘치는, 2017년 봄날에 찾아온 우리 집 최고의 선물입니다.
            </motion.p>
            
            {/* Click Petting Interaction Area */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="p-6 bg-white border border-[#F0ECE7] rounded-3xl shadow-sm inline-block w-full sm:w-auto"
            >
              <div class="flex flex-col sm:flex-row items-start sm:items-center gap-6">
                <button 
                  onClick={handlePet}
                  className="relative overflow-visible px-6 py-3 bg-[#B8A898] hover:bg-[#9A948D] active:scale-95 text-white font-medium text-sm rounded-xl shadow-sm transition-all flex items-center gap-2 select-none cursor-pointer"
                >
                  <Heart className="w-4 h-4 fill-white animate-pulse" /> 럭키 쓰다듬기
                  
                  {/* Floating hearts */}
                  <AnimatePresence>
                    {hearts.map(h => (
                      <motion.span
                        key={h.id}
                        initial={{ opacity: 1, y: 0, x: h.x, scale: 0.8 }}
                        animate={{ opacity: 0, y: -100, scale: 1.4, rotate: 15 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                        className="absolute pointer-events-none text-xl"
                      >
                        ❤️
                      </motion.span>
                    ))}
                  </AnimatePresence>
                </button>
                <div>
                  <div className="text-xs text-[#9A948D] font-bold uppercase tracking-widest mb-1">PETTING METER</div>
                  <div className="text-lg font-bold text-[#4A4540] font-display">
                    ❤️ {petCount.toLocaleString()}회 사랑받음
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Image Frame Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 relative"
          >
            <div className="relative bg-white p-4 rounded-3xl shadow-sm border border-[#F0ECE7]">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden bg-[#E8E2D9] relative group">
                <img 
                  src={luckyHero} 
                  alt="럭키 메인 히어로 사진" 
                  className="w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-transform duration-700 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <p className="font-serif italic text-xs text-[#E8E2D9] opacity-80 mb-1">Lucky • 2017</p>
                  <h3 className="font-serif italic text-lg leading-tight">바람을 가르며 달리는 럭키</h3>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Profile Section */}
      <section id="profile" className="py-20 bg-white border-y border-[#E8E2D9]">
        <div className="max-w-6xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-widest font-bold text-[#B8A898] block">Detailed Profile</span>
            <h2 className="text-3xl font-serif italic text-[#4A4540]">럭키의 상세 정보</h2>
            <div className="h-px w-16 bg-[#B8A898] mx-auto"></div>
          </div>

          <div className="grid md:grid-cols-12 gap-10 items-stretch">
            {/* Left Column: Avatar & Character */}
            <div className="md:col-span-5 flex flex-col justify-between bg-[#F7F5F2] border border-[#E8E2D9] p-6 rounded-3xl shadow-sm">
              <div className="space-y-6">
                <div className="aspect-square rounded-2xl overflow-hidden bg-[#E8E2D9] relative shadow-inner">
                  <img 
                    src={luckyProfile} 
                    alt="럭키 동그란 프로필 사진" 
                    className="w-full h-full object-cover grayscale-[0.1] hover:grayscale-0 transition-all"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    <span className="px-2.5 py-1 bg-white text-[#B8A898] border border-[#E8E2D9] text-xs font-semibold rounded-lg">#우아한 회색</span>
                    <span class="px-2.5 py-1 bg-white text-[#B8A898] border border-[#E8E2D9] text-xs font-semibold rounded-lg">#흰양말_신은_발</span>
                    <span className="px-2.5 py-1 bg-white text-[#B8A898] border border-[#E8E2D9] text-xs font-semibold rounded-lg">#애교둥이</span>
                  </div>
                  <h3 className="text-2xl font-serif italic text-[#4A4540] flex items-center gap-2">
                    럭키 <span className="text-xs font-sans not-italic font-normal text-[#9A948D] bg-white border border-[#E8E2D9] px-2.5 py-0.5 rounded-full">황소자리 ♉</span>
                  </h3>
                  <p className="text-[#666666] mt-3 text-sm leading-relaxed">
                    이탈리안 그레이하운드 특유의 우아함과 날렵한 실루엣이 매력적이며, 슬림하지만 탄탄한 체격을 지니고 있습니다. 
                    하얀 털이 귀여운 양말처럼 살포시 덮고 있는 발이 최고의 매력 포인트랍니다.
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Key Details & Dynamic Counter */}
            <div className="md:col-span-7 flex flex-col justify-between space-y-6">
              {/* Detailed Metadata card */}
              <div className="bg-white border border-[#E8E2D9] p-8 rounded-3xl shadow-sm flex-1 space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex justify-between items-end border-b border-[#F7F5F2] pb-2">
                    <span className="text-xs text-[#9A948D] uppercase tracking-widest font-semibold">이름</span>
                    <span className="font-medium text-sm text-[#4A4540]">럭키 (Lucky)</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-[#F7F5F2] pb-2">
                    <span className="text-xs text-[#9A948D] uppercase tracking-widest font-semibold">견종</span>
                    <span className="font-medium text-sm text-[#4A4540]">이탈리안 그레이하운드</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-[#F7F5F2] pb-2">
                    <span className="text-xs text-[#9A948D] uppercase tracking-widest font-semibold">생년월일</span>
                    <span className="font-medium text-sm text-[#4A4540]">2017. 05. 02</span>
                  </div>
                  <div className="flex justify-between items-end border-b border-[#F7F5F2] pb-2">
                    <span className="text-xs text-[#9A948D] uppercase tracking-widest font-semibold">성별</span>
                    <span className="font-medium text-sm text-[#4A4540]">남아 (Boy)</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs text-[#B8A898] font-bold uppercase tracking-widest block">특징 (Traits)</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-4 bg-[#F7F5F2] rounded-2xl border border-[#F0ECE7]">
                      <h5 className="text-xs font-bold text-[#4A4540] mb-1">우아한 그레이 코트</h5>
                      <p className="text-xs text-[#666666] leading-relaxed">부드러운 회색 단색 모를 가졌으며 슬림한 체형을 더 돋보이게 합니다.</p>
                    </div>
                    <div className="p-4 bg-[#F7F5F2] rounded-2xl border border-[#F0ECE7]">
                      <h5 className="text-xs font-bold text-[#4A4540] mb-1">사랑스러운 흰 양말 발</h5>
                      <p className="text-xs text-[#666666] leading-relaxed">네 발끝 부근이 귀엽고 선명하게 흰색 털로 뒤덮여 있어 독보적입니다.</p>
                    </div>
                    <div className="p-4 bg-[#F7F5F2] rounded-2xl border border-[#F0ECE7]">
                      <h5 className="text-xs font-bold text-[#4A4540] mb-1">놀라운 스피드 & 탄력</h5>
                      <p className="text-xs text-[#666666] leading-relaxed">그레이하운드 가문답게 뛰거나 비행하듯 날아오를 때 날렵합니다.</p>
                    </div>
                    <div className="p-4 bg-[#F7F5F2] rounded-2xl border border-[#F0ECE7]">
                      <h5 className="text-xs font-bold text-[#4A4540] mb-1">가족 바라기 애교쟁이</h5>
                      <p className="text-xs text-[#666666] leading-relaxed">수줍은 표정 뒤에 무한한 밀착 꾹꾹이와 꼬리치기 세례가 숨어있어요.</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Dynamic ticking counter card */}
              <div className="bg-[#4A4540] text-[#F7F5F2] p-8 rounded-3xl shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <span className="text-xs uppercase tracking-widest font-bold text-[#B8A898] block mb-1">LUCKY'S AGE & TIME WITH US</span>
                    <h4 className="text-lg font-serif italic text-white">럭키가 전해준 행복의 나날들</h4>
                  </div>
                  <Clock className="w-5 h-5 text-[#B8A898] animate-spin-slow" />
                </div>
                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                    <span className="text-2xl font-display font-bold text-[#B8A898] block">
                      {timePassed.years}
                    </span>
                    <span className="text-[10px] text-[#9A948D] tracking-wider uppercase block mt-1">나이 (만)</span>
                  </div>
                  
                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center">
                    <span className="text-2xl font-display font-bold text-[#B8A898] block">
                      {timePassed.totalDays.toLocaleString()}일
                    </span>
                    <span className="text-[10px] text-[#9A948D] tracking-wider uppercase block mt-1">함께한 일수</span>
                  </div>

                  <div className="p-4 bg-white/5 rounded-2xl border border-white/10 text-center col-span-2 flex flex-col justify-center items-center">
                    <span className="text-xl font-display font-bold text-white tracking-tight leading-none mb-2">
                      {String(timePassed.hours).padStart(2, '0')}:
                      {String(timePassed.minutes).padStart(2, '0')}:
                      {String(timePassed.seconds).padStart(2, '0')}
                    </span>
                    <span className="text-[10px] text-[#9A948D] tracking-wider uppercase block">실시간 경과 시간</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Gallery Section */}
      <section id="gallery" className="py-20 bg-[#F7F5F2]">
        <div className="max-w-6xl mx-auto px-6">
          
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-widest font-bold text-[#B8A898] block">Daily Moments</span>
            <h2 className="text-3xl font-serif italic text-[#4A4540]">럭키의 소중한 일상</h2>
            <p className="text-[#666666] text-xs uppercase tracking-widest">01 — 06 GALLERY</p>
            <div className="h-px w-16 bg-[#B8A898] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Gallery Item 1 */}
            <div className="group bg-white rounded-3xl overflow-hidden border border-[#E8E2D9] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8E2D9] relative">
                <img 
                  src={luckyGallery1} 
                  alt="들판을 달리는 이탈리안 그레이하운드 럭키" 
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 border-t border-[#F0ECE7]">
                <h3 className="font-serif italic text-[#4A4540] mb-1 text-base">날쌘돌이 푸른 초원</h3>
                <p className="text-xs text-[#666666] leading-relaxed">넓은 잔디밭만 보면 눈이 동그랗게 커지며 우아하고 날렵하게 바람을 가르며 질주해요!</p>
              </div>
            </div>

            {/* Gallery Item 2 */}
            <div className="group bg-white rounded-3xl overflow-hidden border border-[#E8E2D9] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8E2D9] relative">
                <img 
                  src={luckyGallery2} 
                  alt="스웨터를 입고 누워 잠자는 럭키" 
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 border-t border-[#F0ECE7]">
                <h3 className="font-serif italic text-[#4A4540] mb-1 text-base">겨울날 니트 입은 천사</h3>
                <p className="text-xs text-[#666666] leading-relaxed">이탈리안 그레이하운드는 추위를 아주 많이 타요. 예쁜 베이지색 니트를 입고 포근하게 낮잠을 청합니다.</p>
              </div>
            </div>

            {/* Gallery Item 3 - Lucky Smiling */}
            <div className="group bg-white rounded-3xl overflow-hidden border border-[#E8E2D9] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8E2D9] relative">
                <img 
                  src={luckySmiling} 
                  alt="해맑게 웃고 있는 이탈리안 그레이하운드 럭키" 
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 border-t border-[#F0ECE7]">
                <h3 className="font-serif italic text-[#4A4540] mb-1 text-base">럭키의 해맑은 미소</h3>
                <p className="text-xs text-[#666666] leading-relaxed">카메라를 바라보며 입을 헤 벌리고 환하게 웃는 럭키입니다. 보기만 해도 주변이 밝아지는 해맑은 미소예요.</p>
              </div>
            </div>

            {/* Gallery Item 4 - Playing with Ajumma */}
            <div className="group bg-white rounded-3xl overflow-hidden border border-[#E8E2D9] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#E8E2D9] relative">
                <img 
                  src={luckyWithAjumma} 
                  alt="리본 머리핀을 하고 머리를 묶은 50대 초반 아줌마가 보석 반지를 낀 채 럭키와 즐겁게 놀아주는 모습" 
                  className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-transform duration-500 group-hover:scale-103"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-6 border-t border-[#F0ECE7]">
                <h3 className="font-serif italic text-[#4A4540] mb-1 text-base">아줌마와 즐거운 놀이 시간</h3>
                <p className="text-xs text-[#666666] leading-relaxed">예쁜 리본 머리 장식을 한 젊고 고우신 50대 초반 아줌마가 반짝이는 보석 반지를 낀 채 럭키와 다정하게 눈을 맞추며 장난치고 계십니다.</p>
              </div>
            </div>

            {/* Gallery Item 5 - Placeholder */}
            <div className="group bg-white rounded-3xl overflow-hidden border border-[#E8E2D9] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F5F2] relative flex items-center justify-center p-4">
                <div className="w-full h-full rounded-2xl border border-dashed border-[#B8A898]/40 flex flex-col items-center justify-center text-center p-6 bg-white/50">
                  <span className="text-2xl mb-2">☀️</span>
                  <p className="text-xs font-bold text-[#B8A898] uppercase tracking-widest font-display mb-1">Sunny Afternoon</p>
                  <p className="text-[11px] text-[#666666]">베란다 일광욕 사진 들어갈 자리</p>
                </div>
              </div>
              <div className="p-6 border-t border-[#F0ECE7]">
                <h3 className="font-serif italic text-[#4A4540] mb-1 text-base">따스한 오후의 일광욕</h3>
                <p className="text-xs text-[#666666] leading-relaxed">햇살이 들어오는 베란다 옆 자리를 제일 먼저 찾아내어 지그시 눈을 감고 광합성을 즐깁니다.</p>
              </div>
            </div>

            {/* Gallery Item 6 - Placeholder */}
            <div className="group bg-white rounded-3xl overflow-hidden border border-[#E8E2D9] shadow-sm hover:shadow-md transition-all duration-300 flex flex-col justify-between">
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#F7F5F2] relative flex items-center justify-center p-4">
                <div className="w-full h-full rounded-2xl border border-dashed border-[#B8A898]/40 flex flex-col items-center justify-center text-center p-6 bg-white/50">
                  <span className="text-2xl mb-2">🍖</span>
                  <p className="text-xs font-bold text-[#B8A898] uppercase tracking-widest font-display mb-1">Waiting Treat</p>
                  <p className="text-[11px] text-[#666666]">기다려! 교육 중인 사진 들어갈 자리</p>
                </div>
              </div>
              <div className="p-6 border-t border-[#F0ECE7]">
                <h3 className="font-serif italic text-[#4A4540] mb-1 text-base">간식 앞 초집중 모드</h3>
                <p className="text-xs text-[#666666] leading-relaxed">"앉아", "기다려"라는 속삭임이 끝남과 동시에 우주에서 가장 집중도 높은 촉촉한 눈망울로 간식을 응시해요.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Standalone Code Section (HTML/CSS 받기) */}
      <section id="code" className="py-20 bg-white border-t border-[#E8E2D9] relative">
        <div className="max-w-4xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#F7F5F2] border border-[#E8E2D9] text-[#B8A898] text-xs font-bold rounded-full uppercase tracking-widest">
              <Sparkles className="w-3 h-3" /> Standalone Single HTML Code
            </div>
            <h2 className="text-3xl font-serif italic text-[#4A4540]">내 컴퓨터로 럭키 홈피 가져가기</h2>
            <p className="text-[#666666] text-sm leading-relaxed">
              이 페이지의 모든 디자인과 기능(실시간 경과 시간 및 사랑 주기 버튼 포함)을 단 하나의 아름다운 HTML 파일로 정리했습니다. 
              아래 코드를 복사하여 컴퓨터에 <strong>lucky.html</strong> 파일로 저장하고 더블 클릭하면 오프라인에서도 똑같이 작동합니다!
            </p>
          </div>

          <div className="bg-[#4A4540] rounded-3xl overflow-hidden shadow-sm border border-[#E8E2D9] flex flex-col">
            {/* Code header bar */}
            <div className="bg-black/15 px-6 py-4 flex justify-between items-center border-b border-white/10">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-white/20"></span>
                <span className="w-3 h-3 rounded-full bg-white/20"></span>
                <span className="w-3 h-3 rounded-full bg-white/20"></span>
                <span className="text-xs text-[#E8E2D9] font-mono ml-2">lucky.html</span>
              </div>
              
              <button 
                onClick={copyToClipboard}
                className="px-4 py-2 bg-[#B8A898] hover:bg-[#9A948D] active:scale-95 text-white font-medium text-xs rounded-xl flex items-center gap-1.5 shadow-sm transition-all cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> 복사 완료!
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" /> 전체 코드 복사하기
                  </>
                )}
              </button>
            </div>

            {/* Code Block Container */}
            <div className="p-6 overflow-y-auto max-h-[400px] text-xs text-[#E8E2D9] font-mono leading-relaxed bg-black/10">
              <pre className="whitespace-pre">{standaloneHTMLCode}</pre>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Footer (푸터) */}
      <footer className="bg-white border-t border-[#E8E2D9] py-16">
        <div className="max-w-6xl mx-auto px-6 text-center space-y-6">
          <div className="text-xl font-bold tracking-tight uppercase text-[#4A4540] flex justify-center items-center gap-2">
            <div className="w-7 h-7 bg-[#B8A898] rounded-full flex items-center justify-center text-white font-serif italic text-sm">L</div>
            Lucky's World
          </div>
          <p className="text-xs text-[#9A948D] max-w-md mx-auto leading-relaxed uppercase tracking-wider">
            이탈리안 그레이하운드 럭키의 아늑하고 따뜻한 일상을 공유하는 모던한 단일 페이지 웹사이트입니다.
          </p>
          <hr className="border-[#E8E2D9] max-w-xs mx-auto" />
          <div className="flex justify-center items-center space-x-6">
            <p className="text-[10px] font-medium tracking-[0.2em] text-[#9A948D] uppercase">
              © 2026 Lucky's World. All Rights Reserved.
            </p>
            <div className="flex space-x-2">
              <div className="w-1.5 h-1.5 rounded-full bg-[#B8A898]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#E8E2D9]"></div>
              <div className="w-1.5 h-1.5 rounded-full bg-[#E8E2D9]"></div>
            </div>
          </div>
        </div>
      </footer>

    </div>
  );
}


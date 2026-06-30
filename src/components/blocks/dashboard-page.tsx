'use client'

import { useState } from 'react'

import {
  House,
  CreditCard,
  Globe,
  Wrench,
  BookOpen,
  Settings,
  Users,
  SlidersHorizontal,
  CircleHelp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Rocket,
  Calendar,
  Search,
  Bell,
  FolderPlus,
  User,
  Star,
  TrendingUp,
  CheckCircle,
  Medal,
  Crown,
  ChevronUp,
  Award,
  Lock,
  Gift,
  Copy,
  LifeBuoy,
  Network,
  Loader,
  PanelLeftOpen,
  PanelLeftClose,
} from 'lucide-react'

export function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(true)

  return (
    <div className="flex h-screen overflow-hidden text-gray-300" style={{ backgroundColor: '#060608', fontFamily: "'Inter', sans-serif" }}>
      <style>{`
        .sidebar-scroll::-webkit-scrollbar { width: 4px; }
        .sidebar-scroll::-webkit-scrollbar-track { background: transparent; }
        .sidebar-scroll::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 4px; }
        .wallet-texture {
          background-color: #161616;
          background-image: radial-gradient(#1f1f1f 1px, transparent 1px);
          background-size: 4px 4px;
        }

        .sidebar-menu-item {
          position: relative;
          padding: 10px 12px;
          border-radius: 12px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 500;
          color: #858585;
          transition: all 0.2s ease;
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
        }
        .sidebar-menu-item:hover {
          color: #ffffff;
          background-color: rgba(255, 255, 255, 0.03);
        }

        .sidebar-menu-item.active {
          color: #ffffff;
          background-color: #1e1f24;
          box-shadow:
            inset 0 1px 1px rgba(255, 255, 255, 0.05),
            0 4px 12px rgba(0, 0, 0, 0.2);
        }

        .sidebar-menu-item.active::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          pointer-events: none;
          background-image:
            radial-gradient(circle at 85% 35%, rgba(255,255,255,0.7) 1px, transparent 1px),
            radial-gradient(circle at 72% 65%, rgba(255,255,255,0.4) 1px, transparent 1px),
            radial-gradient(circle at 65% 30%, rgba(255,255,255,0.5) 1.5px, transparent 2px),
            radial-gradient(circle at 92% 50%, rgba(255,255,255,0.8) 1px, transparent 1px),
            radial-gradient(circle at 78% 75%, rgba(255,255,255,0.3) 1px, transparent 1px),
            radial-gradient(circle at 55% 55%, rgba(255,255,255,0.4) 1px, transparent 1px);
          animation: twinkle 4s ease-in-out infinite alternate;
        }

        .sidebar-menu-item.active::after {
          content: '';
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          width: 4px;
          height: 16px;
          background-color: #ffffff;
          border-radius: 4px;
          box-shadow: 0 0 8px 1px rgba(255, 255, 255, 0.4);
        }

        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }

        @keyframes twinkle {
          0% { opacity: 0.6; }
          100% { opacity: 1; }
        }
      `}</style>

      {/* SIDEBAR */}
      <aside className={`relative z-20 flex h-full flex-col border-r bg-[#000000] transition-all duration-300 ${sidebarOpen ? 'w-[260px]' : 'w-0 overflow-hidden border-r-0'}`} style={{ borderColor: '#1a1a1c' }}>
        <div className="flex h-20 shrink-0 items-center px-6">
          <span className="text-xl font-light tracking-[0.4em] text-white">ORION</span>
        </div>

        <div className="sidebar-scroll flex-1 overflow-y-auto px-3 pb-24">
          {/* MAIN */}
          <div className="mb-6">
            <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-[#5a5e66]">Main</div>
            <div className="space-y-0.5">
              <a href="#" className="sidebar-menu-item active">
                <div className="flex items-center gap-3">
                  <House className="size-4" />
                  <span>Overview</span>
                </div>
              </a>
              <a href="#" className="sidebar-menu-item">
                <div className="flex items-center gap-3">
                  <CreditCard className="size-4" />
                  <span>Accounts</span>
                </div>
                <ChevronDown className="size-[10px]" />
              </a>
              <a href="#" className="sidebar-menu-item">
                <div className="flex items-center gap-3">
                  <Globe className="size-4" />
                  <span>Market</span>
                </div>
                <ChevronDown className="size-[10px]" />
              </a>
              <a href="#" className="sidebar-menu-item">
                <div className="flex items-center gap-3">
                  <Wrench className="size-4" />
                  <span>Tools</span>
                </div>
                <ChevronDown className="size-[10px]" />
              </a>
            </div>
          </div>

          {/* LEARNING */}
          <div className="mb-6">
            <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-[#5a5e66]">Learning</div>
            <div className="space-y-0.5">
              <a href="#" className="sidebar-menu-item">
                <div className="flex items-center gap-3">
                  <BookOpen className="size-4" />
                  <span>Learn</span>
                </div>
                <ChevronDown className="size-[10px]" />
              </a>
            </div>
          </div>

          {/* ACCOUNT */}
          <div>
            <div className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-[#5a5e66]">Account</div>
            <div className="space-y-0.5">
              <a href="#" className="sidebar-menu-item">
                <div className="flex items-center gap-3">
                  <Settings className="size-4" />
                  <span>Manage</span>
                </div>
                <ChevronDown className="size-[10px]" />
              </a>
              <a href="#" className="sidebar-menu-item">
                <div className="flex items-center gap-3">
                  <Users className="size-4" />
                  <span>Community</span>
                </div>
                <ChevronDown className="size-[10px]" />
              </a>
              <a href="#" className="sidebar-menu-item">
                <div className="flex items-center gap-3">
                  <SlidersHorizontal className="size-4" />
                  <span>Settings</span>
                </div>
              </a>
              <a href="#" className="sidebar-menu-item">
                <div className="flex items-center gap-3">
                  <CircleHelp className="size-4" />
                  <span>Help</span>
                </div>
                <ChevronDown className="size-[10px]" />
              </a>
            </div>
          </div>
        </div>

        {/* Fixed Bottom CTA */}
        <div className="border-t bg-[#000000] p-4" style={{ borderColor: '#1a1a1c' }}>
          <button className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#1c5df0] px-4 py-3 text-sm font-medium text-white shadow-[0_0_15px_rgba(28,93,240,0.4)] transition-all hover:bg-blue-600">
            <Rocket className="size-4" /> Start New Challenge
          </button>
          <div className="ml-2 mt-4 text-[11px] text-[#464a53]">Shortcuts</div>
        </div>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex h-full flex-1 flex-col" style={{ backgroundColor: '#060608' }}>
        {/* Header */}
        <header className="flex h-16 shrink-0 items-center gap-2 px-4 md:gap-5 md:px-8">
          <button className="mr-auto text-[#858585] transition-colors hover:text-white md:mr-0 xl:hidden" onClick={() => setSidebarOpen(!sidebarOpen)}>
            {sidebarOpen ? <PanelLeftClose className="size-5" /> : <PanelLeftOpen className="size-5" />}
          </button>
          <div className="flex items-center gap-2 text-[12px] font-medium text-[#6b7280]">
            <Calendar className="size-3.5" /> <span className="hidden sm:inline">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</span>
          </div>
          <div className="flex items-center gap-4 text-[#858585]">
            <button className="transition-colors hover:text-white"><Search className="size-[15px]" /></button>
            <button className="transition-colors hover:text-white"><Bell className="size-[15px]" /></button>
            <button className="transition-colors hover:text-white"><Globe className="size-[15px]" /></button>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-full border bg-[#1c1d21] text-[11px] font-bold text-white" style={{ borderColor: '#333' }}>
            IB
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="mx-auto w-full max-w-[1400px] flex-1 space-y-4 overflow-y-auto p-4 md:space-y-6 md:p-6 lg:p-8">
          {/* Welcome Card */}
          <div className="flex flex-col items-center gap-5 rounded-2xl border p-6 text-center sm:flex-row sm:text-left" style={{ backgroundColor: '#080d15', borderColor: '#141b28' }}>
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border bg-[#131926] text-[#8e9bb0]" style={{ borderColor: '#1e2738' }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-6">
                <path d="M12 10V2" stroke="#858585" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M4.92969 10.93L6.33969 12.34" stroke="#858585" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 18H4" stroke="#858585" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M20 18H22" stroke="#858585" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M19.0702 10.93L17.6602 12.34" stroke="#858585" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M22 22H2" stroke="#858585" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 6L12 10L8 6" stroke="#858585" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 18C16 16.9391 15.5786 15.9217 14.8284 15.1716C14.0783 14.4214 13.0609 14 12 14C10.9391 14 9.92172 14.4214 9.17157 15.1716C8.42143 15.9217 8 16.9391 8 18" stroke="#858585" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="flex-1 space-y-3">
              <div>
                <h1 className="text-[22px] font-semibold text-white">Good morning, Md Atta!</h1>
                <p className="mt-0.5 text-[13px] text-[#6b7280]">Welcome to your trading dashboard. View your accounts and market activity at a glance.</p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button className="flex items-center gap-2 rounded-lg border px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-[#1a202c]" style={{ borderColor: '#262c38', backgroundColor: 'transparent' }}>
                  <FolderPlus className="size-4 text-[#858585]" /> Start Challenge
                </button>
                <button className="flex items-center gap-2 rounded-lg border px-4 py-2 text-[12px] font-medium text-white transition-colors hover:bg-[#1a202c]" style={{ borderColor: '#262c38', backgroundColor: 'transparent' }}>
                  <svg width="14" height="19" viewBox="0 0 14 19" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-4">
                    <path d="M5.14062 9.16071C4.63021 8.63294 4.375 7.99206 4.375 7.2381C4.375 6.48413 4.63021 5.84325 5.14062 5.31548C5.65104 4.7877 6.27083 4.52381 7 4.52381C7.72917 4.52381 8.34896 4.7877 8.85938 5.31548C9.36979 5.84325 9.625 6.48413 9.625 7.2381C9.625 7.99206 9.36979 8.63294 8.85938 9.16071C8.34896 9.68849 7.72917 9.95238 7 9.95238C6.27083 9.95238 5.65104 9.68849 5.14062 9.16071ZM1.75 19V12.0107C1.19583 11.3774 0.765625 10.6536 0.459375 9.83929C0.153125 9.025 0 8.15794 0 7.2381C0 5.21746 0.678125 3.50595 2.03437 2.10357C3.39062 0.70119 5.04583 0 7 0C8.95417 0 10.6094 0.70119 11.9656 2.10357C13.3219 3.50595 14 5.21746 14 7.2381C14 8.15794 13.8469 9.025 13.5406 9.83929C13.2344 10.6536 12.8042 11.3774 12.25 12.0107V19L7 17.1905L1.75 19ZM10.7188 11.0833C11.7396 10.0278 12.25 8.74603 12.25 7.2381C12.25 5.73016 11.7396 4.44841 10.7188 3.39286C9.69792 2.3373 8.45833 1.80952 7 1.80952C5.54167 1.80952 4.30208 2.3373 3.28125 3.39286C2.26042 4.44841 1.75 5.73016 1.75 7.2381C1.75 8.74603 2.26042 10.0278 3.28125 11.0833C4.30208 12.1389 5.54167 12.6667 7 12.6667C8.45833 12.6667 9.69792 12.1389 10.7188 11.0833Z" fill="#858585"/>
                  </svg> View Certificates
                </button>
                <button className="flex items-center gap-2 rounded-lg border px-4 py-2 text-[12px] font-medium text-[#3b82f6] transition-colors hover:bg-[#1e3a8a]/20" style={{ borderColor: '#1e3a8a', backgroundColor: 'transparent' }}>
                  <User className="size-4" /> Go to My Account
                </button>
              </div>
            </div>
          </div>

          {/* Metrics Row */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Equity Card */}
            <div className="flex min-h-[200px] flex-col justify-between rounded-2xl border p-6 md:min-h-[260px]" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-[14px] font-medium text-white">
                  <span className="block h-[14px] w-[14px] rounded-full bg-white"></span>
                  Equity
                  <CircleHelp className="size-3 text-[#6b7280]" />
                </div>
                <div className="text-[13px] text-[#6b7280]">Balance: $1,000.00</div>
                <div className="flex items-center">
                  <div className="mr-3 h-8 w-[3px] rounded-full bg-[#3b82f6]"></div>
                  <div className="text-[32px] font-bold tracking-tight text-white">$1,000.00</div>
                </div>
              </div>
              <div className="h-[2px] w-full rounded-full bg-[#294eaf]"></div>
            </div>

            {/* Wallet/Withdrawals Card */}
            <div className="flex min-h-[200px] items-center justify-center rounded-2xl border p-6 md:min-h-[260px]" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
              <div className="relative h-[180px] w-full max-w-[340px]">
                {/* Credit Card (Back Layer) */}
                <div className="absolute left-4 right-4 top-2 flex h-24 items-start justify-between rounded-t-[14px] bg-gradient-to-r from-[#2c4082] via-[#7d4872] to-[#d47631] p-4 shadow-lg">
                  <span className="text-[10px] font-light tracking-[0.2em] text-white/90">ORION</span>
                  <svg width="24" height="18" viewBox="0 0 24 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="0.5" y="0.5" width="23" height="17" rx="3.5" fill="#EAB308" stroke="#CA8A04"/>
                    <path d="M6 0.5V17.5M18 0.5V17.5M0.5 9H6M18 9H23.5M6 4.5H18M6 13.5H18" stroke="#CA8A04"/>
                  </svg>
                </div>

                {/* Leather Pocket (Front Layer) */}
                <div className="absolute bottom-0 left-0 right-0 top-12 flex flex-col items-center justify-center rounded-[20px] border pt-5 shadow-[0px_-8px_20px_rgba(0,0,0,0.6)]" style={{ backgroundColor: '#161616', borderColor: '#2c2c2c' }}>
                  <div className="absolute -top-[1px] left-1/2 z-10 h-4 w-14 -translate-x-1/2 rounded-b-[20px] border-b border-l border-r" style={{ backgroundColor: '#121214', borderColor: '#2c2c2c' }}></div>
                  <div className="pointer-events-none absolute inset-2 rounded-[14px] border" style={{ borderColor: '#222222' }}></div>

                  <button className="z-20 mb-3 flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] text-[#9ca3af] transition-colors hover:bg-[#252525]" style={{ backgroundColor: '#1e1e1e', borderColor: '#333' }}>
                    Hide Balance <svg width="14" height="8" viewBox="0 0 14 8" fill="none" xmlns="http://www.w3.org/2000/svg" className="size-[10px]">
                      <path d="M8.25269 6.54534L7.84177 4.69563M0.853882 0.853943C1.2798 2.02112 2.05427 3.02913 3.07233 3.74136C4.09039 4.45358 5.30281 4.83558 6.54528 4.83558C7.78774 4.83558 9.00016 4.45358 10.0182 3.74136C11.0363 3.02913 11.8108 2.02112 12.2367 0.853943M11.0984 4.83792L10.1161 3.67118M1.99216 4.83792L2.9745 3.67118M4.83786 6.54534L5.24878 4.69563" stroke="#A1A1A1" strokeWidth="1.70742" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </button>
                  <div className="z-20 text-[26px] font-bold text-white">$0.00</div>
                  <div className="z-20 mt-1 text-[11px] text-[#6b7280]">Total Withdrawals</div>
                </div>
              </div>
            </div>
          </div>

          {/* ACCOUNTS SECTION */}
          <div className="flex flex-col gap-4 pt-2">
            <div className="flex flex-col items-start gap-2 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-[16px] font-medium tracking-wide text-white sm:text-[18px]">Your different accounts</h2>
              </div>
              <div className="flex gap-2">
                <button className="flex h-8 w-8 items-center justify-center rounded-full border text-[10px] text-[#858585] transition-colors hover:bg-[#1a1a1d] hover:text-white" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
                  <ChevronLeft className="size-3" />
                </button>
                <button className="flex h-8 w-8 items-center justify-center rounded-full border text-[10px] text-[#858585] transition-colors hover:bg-[#1a1a1d] hover:text-white" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
                  <ChevronRight className="size-3" />
                </button>
              </div>
            </div>

            <div className="no-scrollbar flex gap-5 overflow-x-auto">
              <div className="flex w-[280px] min-w-[280px] flex-col rounded-2xl border p-5" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <Star className="size-[13px] cursor-pointer text-[#858585] transition-colors hover:text-white" />
                    <TrendingUp className="size-3 text-[#858585]" />
                    <span className="text-[14px] font-semibold text-white">80594083</span>
                  </div>
                  <div className="flex items-center gap-1.5 rounded-full border px-2 py-1 text-[10px] font-medium text-[#858585]" style={{ backgroundColor: '#1a1a1d', borderColor: '#2a2a2d' }}>
                    <CheckCircle className="size-3 text-[#22c55e]" /> Funded
                  </div>
                </div>
                <div className="mb-3 flex items-center gap-2">
                  <span className="text-[12px] text-[#858585]">P/L:</span>
                  <span className="text-[12px] text-white">-$0.28</span>
                  <span className="ml-1 rounded bg-[#ef4444]/10 px-1.5 py-0.5 text-[10px] font-medium text-[#ef4444]">-0.03%</span>
                </div>
                <div className="mb-6 flex items-center">
                  <div className="mr-3 h-7 w-[3px] rounded-full bg-[#ef4444]"></div>
                  <div className="text-[28px] font-bold tracking-tight text-white">$999.72</div>
                </div>
                <div className="relative -mx-1 mb-5 h-16 w-full">
                  <svg className="h-full w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 40">
                    <defs>
                      <linearGradient id="accountsRedGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ef4444" stopOpacity="0.25"/>
                        <stop offset="100%" stopColor="#ef4444" stopOpacity="0"/>
                      </linearGradient>
                    </defs>
                    <path d="M 0 5 Q 15 35 30 35 L 100 35 L 100 40 L 0 40 Z" fill="url(#accountsRedGradient)"/>
                    <path d="M 0 5 Q 15 35 30 35 L 100 35" fill="none" stroke="#ef4444" strokeWidth="1"/>
                    <circle cx="0" cy="5" r="2" fill="#ef4444" stroke="#4b5563" strokeWidth="1"/>
                    <circle cx="30" cy="35" r="2" fill="#ef4444" stroke="#4b5563" strokeWidth="1"/>
                    <circle cx="100" cy="35" r="2" fill="#ef4444" stroke="#4b5563" strokeWidth="1"/>
                  </svg>
                </div>
                <div className="mt-auto flex items-center justify-between rounded-lg border p-2.5" style={{ backgroundColor: '#0b0b0c', borderColor: 'rgba(31,31,34,0.5)' }}>
                  <span className="text-[10px] text-[#6b7280]">Daily Loss</span>
                  <span className="text-[11px] font-medium text-white">$0.28 / $30.00</span>
                </div>
              </div>
            </div>
          </div>

          {/* LEADERBOARD & CERTIFICATES ROW */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">

            {/* Trader Leaderboard Card */}
            <div className="flex flex-col rounded-2xl border p-6" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
              <div className="mb-6 flex items-center justify-between">
                <div className="flex items-center gap-2 text-[14px] font-medium text-white">
                  <Medal className="size-4 text-[#3b82f6]" /> Trader Leaderboard
                </div>
                <div className="flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-medium tracking-wide text-[#34d399]" style={{ backgroundColor: 'rgba(6,78,59,0.4)', borderColor: 'rgba(6,78,59,0.8)' }}>
                  <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]" style={{ boxShadow: '0 0 5px #34d399' }}></span> Live Rankings
                </div>
              </div>

              <div className="flex-1 space-y-2">
                <div className="relative flex items-center justify-between rounded-xl border p-3.5" style={{ backgroundImage: 'linear-gradient(to right, rgba(202,138,4,0.1), transparent)', borderColor: 'rgba(202,138,4,0.3)' }}>
                  <div className="flex items-center gap-4">
                    <div className="relative ml-2">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full border text-[15px] font-medium text-[#ca8a04]" style={{ backgroundColor: '#1a1a1d', borderColor: '#ca8a04' }}>X</div>
                      <div className="absolute -right-2 -top-1.5 flex h-5 w-5 items-center justify-center rounded-full border text-[10px] text-white" style={{ backgroundColor: '#ca8a04', borderColor: '#1a1a1d' }}>
                        <Crown className="size-3" />
                      </div>
                    </div>
                    <div>
                      <div className="text-[14px] font-medium text-white">XXXXX</div>
                      <div className="mt-0.5 text-[11px] font-medium text-[#858585]">ES &middot; NOVA STANDARD</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-[14px] font-semibold tracking-wide text-[#34d399]">+5.5% <ChevronUp className="size-3" /></div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-transparent p-3.5 transition-colors hover:bg-[#1a1a1d]">
                  <div className="flex items-center gap-4">
                    <div className="w-6 text-center text-[12px] font-semibold text-[#6b7280]">2</div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border text-[15px] font-medium text-white" style={{ backgroundColor: '#1a1a1d', borderColor: '#2a2a2d' }}>X</div>
                    <div>
                      <div className="text-[14px] font-medium text-white">XXXXX</div>
                      <div className="mt-0.5 text-[11px] font-medium text-[#858585]">ES &middot; Swing</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-[14px] font-semibold tracking-wide text-[#34d399]">+7.7% <ChevronUp className="size-3" /></div>
                </div>

                <div className="flex items-center justify-between rounded-xl border border-transparent p-3.5 transition-colors hover:bg-[#1a1a1d]">
                  <div className="flex items-center gap-4">
                    <div className="w-6 text-center text-[12px] font-semibold text-[#6b7280]">3</div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border text-[15px] font-medium text-[#ca8a04]" style={{ backgroundColor: '#1a1a1d', borderColor: '#2a2a2d' }}>X</div>
                    <div>
                      <div className="text-[14px] font-medium text-white">XXXXX</div>
                      <div className="mt-0.5 text-[11px] font-medium text-[#858585]">AN &middot; 2STEP</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-0.5 text-[14px] font-semibold tracking-wide text-[#34d399]">+6.8% <ChevronUp className="size-3" /></div>
                </div>
              </div>

              <button className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#3b82f6] py-3.5 text-[13px] font-medium text-white transition-colors hover:bg-blue-600">
                <Medal className="size-3.5" /> View Full Leaderboard
              </button>
            </div>

            {/* Your Certificates Card */}
            <div className="flex h-full flex-col rounded-2xl border p-6" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-[14px] font-medium text-white">
                  <Award className="size-4 text-purple-500" /> Your Certificates
                </div>
                <button className="self-start rounded-lg border px-3.5 py-1.5 text-[11px] font-medium text-[#858585] transition-colors hover:bg-[#1a1a1d] hover:text-white sm:self-auto" style={{ borderColor: '#2a2a2d', backgroundColor: 'transparent' }}>
                  View All Certificates
                </button>
              </div>

              <div className="relative flex min-h-[260px] flex-1 items-center justify-center overflow-hidden rounded-xl border" style={{ backgroundColor: '#0b0b0c', borderColor: '#1f1f22' }}>
                <div className="pointer-events-none absolute inset-0 flex select-none flex-col items-center justify-center p-6 text-center opacity-[0.15]">
                  <div className="mb-6 text-[11px] font-light tracking-[0.4em] text-white">ORION <span className="ml-2 text-[8px] font-normal tracking-normal text-[#858585]">www.orionfunded.com</span></div>
                  <div className="text-[26px] font-bold leading-tight text-white">REWARD</div>
                  <div className="mb-4 text-[26px] font-light leading-tight text-white">CERTIFICATE</div>
                  <div className="mb-6 text-[32px] font-bold tracking-tight text-[#34d399]">$5,000.00</div>
                  <div className="w-full max-w-[200px] text-left">
                    <div className="text-[10px] text-[#858585]">Proudly presented to</div>
                    <div className="mt-0.5 text-[13px] font-medium text-white">Md Atta Amaan</div>
                  </div>
                  <div className="mt-6 flex w-full max-w-[200px] items-end justify-between border-t pt-2" style={{ borderColor: '#333' }}>
                    <div className="text-[8px] text-[#858585]">25.06.2026<br/>Date</div>
                    <div className="text-right text-[8px] italic text-[#858585]" style={{ fontFamily: 'serif' }}>David Vartor<br/><span className="not-italic">Chief Executive Officer</span></div>
                  </div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[2px] transition-all duration-300">
                  <Lock className="size-10 text-[#e5e7eb] drop-shadow-lg" />
                </div>
              </div>
            </div>

          </div>

          {/* AFFILIATE PROGRAM SECTION */}
          <div className="relative flex min-h-[340px] flex-col overflow-hidden rounded-2xl border" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>

            <div className="pointer-events-none flex flex-1 select-none flex-col gap-4 p-4 opacity-[0.15] blur-[3px] md:gap-6 md:p-8">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-[14px] border text-[#4f4f7a]" style={{ backgroundColor: '#1a1a24', borderColor: '#2a2a35' }}>
                  <Gift className="text-xl" />
                </div>
                <div>
                  <h2 className="text-[16px] font-medium tracking-wide text-white">Affiliate Program</h2>
                  <p className="mt-0.5 text-[12px] text-[#6b7280]">Refer &amp; Earn Commission</p>
                </div>
              </div>

              <div className="mt-2 flex items-center justify-between rounded-xl border p-3.5" style={{ backgroundColor: '#0b0b0c', borderColor: '#1f1f22' }}>
                <div className="flex items-center gap-3">
                  <div className="flex h-6 w-6 items-center justify-center rounded text-[10px] text-[#3b82f6]" style={{ backgroundColor: '#1e293b' }}>-</div>
                  <span className="text-[13px] font-medium text-[#6b7280]">Loading...</span>
                </div>
                <div className="flex items-center gap-2 text-[13px] font-medium text-[#6b7280]">
                  <Copy className="size-3.5" /> Copy Link
                </div>
              </div>

              <div className="mt-2 flex flex-col gap-6 lg:flex-row">
                <div className="flex flex-col gap-4 sm:flex-row lg:w-3/5">
                  <div className="flex-1 rounded-xl p-5" style={{ backgroundColor: '#0b0b0c' }}>
                    <div className="mb-3 text-[12px] font-medium text-[#6b7280]">Total earned</div>
                    <div className="mb-2 text-[26px] font-bold text-[#10b981]">$0</div>
                    <div className="text-[11px] text-[#4b5563]">Lifetime &middot; $0 paid</div>
                  </div>
                  <div className="flex-1 rounded-xl p-5" style={{ backgroundColor: '#0b0b0c' }}>
                    <div className="mb-3 text-[12px] font-medium text-[#6b7280]">Active Referrals</div>
                    <div className="mb-2 text-[26px] font-bold text-[#6b7280]">0</div>
                    <div className="text-[11px] text-[#4b5563]">Total referred<br/>traders</div>
                  </div>
                  <div className="flex-1 rounded-xl p-5" style={{ backgroundColor: '#0b0b0c' }}>
                    <div className="mb-3 text-[12px] font-medium text-[#6b7280]">Pending</div>
                    <div className="mb-2 text-[26px] font-bold text-[#3b82f6]">$0</div>
                    <div className="text-[11px] text-[#4b5563]">Available: $0</div>
                  </div>
                </div>

                <div className="relative flex flex-1 flex-col justify-end rounded-xl p-5" style={{ backgroundColor: '#0b0b0c' }}>
                  <div className="absolute right-5 top-5 text-right">
                    <div className="text-[13px] font-medium text-[#10b981]">$0 <span className="font-normal text-[#6b7280]">this week</span></div>
                    <div className="mt-2 inline-block rounded px-2.5 py-1 text-[11px] font-medium text-[#3b82f6]" style={{ backgroundColor: '#1e293b' }}>$0</div>
                  </div>

                  <div className="relative mt-6 h-[80px] w-full">
                    <svg className="h-full w-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 40">
                      <path d="M 0 30 L 100 30" fill="none" stroke="#1e293b" strokeWidth="2"/>
                      <circle cx="100" cy="30" r="4" fill="#0b0b0c" stroke="#1e293b" strokeWidth="3"/>
                    </svg>
                  </div>

                  <div className="mt-4 flex justify-between text-[11px] font-medium text-[#4b5563]">
                    <span>Sat</span><span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span className="text-[#6b7280]">Fri</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/40 p-4">
              <div className="flex w-full max-w-[440px] flex-col items-center rounded-2xl p-6 text-center md:p-8" style={{ backgroundColor: '#222225', boxShadow: '0 10px 40px rgba(0,0,0,0.5)' }}>
                <Lock className="mb-5 size-6 text-[#f3f4f6]" />
                <p className="mb-6 text-[14px] font-medium leading-relaxed text-[#e5e7eb]">
                  You haven't joined the affiliate program yet. Join<br/>now to start referring traders and earning<br/>commission.
                </p>
                <button className="rounded-lg bg-[#2563eb] px-8 py-2.5 text-[13px] font-medium text-white transition-colors hover:bg-blue-600" style={{ boxShadow: '0 0 15px rgba(37,99,235,0.2)' }}>
                  Join Now
                </button>
              </div>
            </div>
          </div>

          {/* ALERTS & SUPPORT SECTION */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

            {/* Alerts Card */}
            <div className="flex flex-col rounded-2xl border p-6 lg:col-span-2" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
                <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-2 text-[15px] font-medium text-white">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#f97316]">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-white"></span>
                  </div>
                  Alerts
                </div>
                <div className="flex flex-wrap gap-1.5">
                  <button className="rounded-full bg-[#1e293b] px-4 py-1.5 text-[11px] font-medium text-white sm:px-5 sm:text-[12px]">All</button>
                  <button className="rounded-full px-4 py-1.5 text-[11px] font-medium text-[#6b7280] transition-colors hover:text-white sm:px-5 sm:text-[12px]">Risk</button>
                  <button className="rounded-full px-4 py-1.5 text-[11px] font-medium text-[#6b7280] transition-colors hover:text-white sm:px-5 sm:text-[12px]">Payout</button>
                  <button className="rounded-full px-4 py-1.5 text-[11px] font-medium text-[#6b7280] transition-colors hover:text-white sm:px-5 sm:text-[12px]">Info</button>
                </div>
              </div>
              <div className="flex flex-1 items-center justify-center py-10 text-[13px] font-medium text-[#4b5563]">
                No alerts available
              </div>
            </div>

            {/* Right Column: Trade Live & Help */}
            <div className="flex flex-col gap-6">
              {/* Trade Live Card */}
              <div className="relative overflow-hidden rounded-2xl border p-6" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
                <div className="relative z-10">
                  <div className="mb-3 inline-flex items-center gap-1.5 rounded border px-2 py-1 text-[10px] font-medium text-[#34d399]" style={{ backgroundColor: 'rgba(6,78,59,0.3)', borderColor: '#064e3b' }}>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#34d399]"></span> Trading Floor Live Section
                  </div>
                  <h3 className="text-[16px] font-medium text-white">Trade Live With Orion</h3>
                  <p className="mb-4 mt-1 text-[12px] leading-relaxed text-[#6b7280]">Real-time analysis, collaborative strategies &amp; expert coaching</p>
                  <button className="flex items-center gap-2 rounded-lg bg-[#1c5df0] px-4 py-2.5 text-[12px] font-medium text-white transition-colors hover:bg-blue-600">
                    <Users className="size-3.5" /> Join Trading Floor
                  </button>
                </div>
                <div className="absolute right-0 top-0 opacity-10">
                  <svg width="200" height="120" viewBox="0 0 200 120" fill="none">
                    <path d="M0 80 Q 50 30, 100 60 T 200 20" stroke="#3b82f6" strokeWidth="2"/>
                  </svg>
                </div>
              </div>

              {/* Help Card */}
              <div className="flex flex-col items-center rounded-2xl border p-6 text-center" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#1e293b] text-[#3b82f6]">
                  <LifeBuoy className="size-5" />
                </div>
                <h3 className="mb-2 text-[16px] font-medium text-white">Hey, Need Any Help?</h3>
                <p className="mb-6 text-[12px] text-[#6b7280]">Browse our knowledge base and FAQs or reach support directly for account specific questions.</p>
                <div className="relative mb-3 w-full">
                  <Search className="absolute left-3 top-2.5 size-3 text-[#4b5563]" />
                  <input type="text" placeholder="Search Our Knowledge Base..." className="w-full rounded-lg border py-2 pl-9 pr-3 text-[12px] text-white placeholder-[#4b5563] focus:border-[#3b82f6] focus:outline-none" style={{ backgroundColor: '#0b0b0c', borderColor: '#1f1f22' }} />
                </div>
                <div className="mt-1 flex w-full flex-col gap-2 sm:flex-row">
                  <button className="flex-1 rounded-lg bg-[#1e293b] px-2 py-2 text-[10px] font-medium text-white transition-colors hover:bg-[#2d3748] sm:px-3 sm:text-[11px]">support@orionfunded.com</button>
                  <button className="flex-1 rounded-lg bg-[#1e293b] px-2 py-2 text-[10px] font-medium text-white transition-colors hover:bg-[#2d3748] sm:px-3 sm:text-[11px]">Chat With Us Now</button>
                </div>
              </div>
            </div>
          </div>

          {/* CONNECT WITH ORION SECTION */}
          <div>
            <div className="mb-6 flex items-center gap-2 text-lg font-medium text-white">
              <Network className="size-5 text-[#10b981]" />
              Connect With Orion
            </div>

            <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* YouTube Card */}
              <div className="flex flex-col overflow-hidden rounded-2xl border" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
                <div className="relative flex h-40 items-center justify-center bg-gradient-to-r from-gray-900 to-black">
                  <div className="text-xl font-bold uppercase tracking-widest text-[#333]">Orion Trading</div>
                </div>
                <div className="p-6">
                  <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-gray-400 sm:text-sm">Subscribe our Channel</span>
                    <button className="flex items-center gap-2 self-start rounded bg-[#ff0000] px-4 py-1.5 text-[12px] font-bold text-white transition-colors hover:bg-red-700 sm:self-auto">
                      <svg width="16" height="12" viewBox="0 0 24 18" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="size-4">
                        <path d="M23.498 2.457C23.22 1.416 22.394 0.59 21.353 0.312 19.48 0 12 0 12 0S4.52 0 2.647 0.312C1.606 0.59 0.78 1.416 0.502 2.457 0.19 4.33 0.19 8.32 0.19 8.32S0.19 12.31 0.502 14.183C0.78 15.224 1.606 16.05 2.647 16.328 4.52 16.64 12 16.64 12 16.64s7.48 0 9.353-0.312c1.041-0.278 1.867-1.104 2.145-2.145C19.81 12.31 19.81 8.32 19.81 8.32s0-3.99-0.312-5.863zM9.564 11.854V4.786l6.24 3.534-6.24 3.534z"/>
                      </svg>
                      Subscribe
                    </button>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">Watch &amp; Learn with Orion!</h3>
                  <p className="text-[13px] leading-relaxed text-[#6b7280]">Subscribe to Orion Funded Room for trading insights, market analysis, and educational content to help you level up your trading game!</p>
                </div>
              </div>

              {/* Discord Card */}
              <div className="flex flex-col overflow-hidden rounded-2xl border" style={{ backgroundColor: '#121214', borderColor: '#1f1f22' }}>
                <div className="relative flex h-40 flex-col justify-end bg-gradient-to-r from-[#5865F2] to-[#23272A] p-6">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-black/30">
                      <Loader className="size-4 animate-spin text-white" />
                    </div>
                    <div className="rounded-full bg-black/20 px-3 py-1 text-xs text-white">8,000 + Members</div>
                  </div>
                </div>
                <div className="p-6">
                  <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                    <span className="text-xs text-gray-400 sm:text-sm">Click to Join our Discord</span>
                    <button className="flex items-center gap-2 self-start rounded bg-[#5865F2] px-4 py-1.5 text-[12px] font-bold text-white transition-colors hover:bg-[#4752C4] sm:self-auto">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" className="size-4">
                        <path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277.0838.0838 0 01.0741-.0313 7.34 7.34 0 01.0955.0561c.2855.1944.5763.3823.8717.5635 1.0436.6668 2.272 1.0997 3.6457 1.0997 1.3737 0 2.6021-.4329 3.6468-1.0997a18.93 18.93 0 01.8803-.5635.0809.0809 0 01.0741.0313.077.077 0 01-.0076.1277c-.5979.3428-1.2194.6447-1.8722.8923a.077.077 0 00-.0416.1057c.3529.699.7644 1.3638 1.226 1.9942a.076.076 0 00.0842.0276c1.9615-.6066 3.9501-1.5218 6.0029-3.0294a.077.077 0 00.0312-.0561c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189z"/>
                      </svg>
                      Join Now
                    </button>
                  </div>
                  <h3 className="mb-2 text-lg font-semibold text-white">Join the OGM Community!</h3>
                  <p className="text-[13px] leading-relaxed text-[#6b7280]">Join our OGM Discord Community, your go-to hub for daily market insights, free lessons, and a community of traders leveling up together!</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-auto flex shrink-0 flex-col items-center gap-2 border-t px-4 py-5 text-[10px] text-[#6b7280] sm:flex-row sm:justify-between sm:px-8 sm:text-[11px]" style={{ borderColor: '#1a1a1c' }}>
          <div>2026 &copy; Orion Funded</div>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            <a href="#" className="transition-colors hover:text-gray-400">Terms &amp; Conditions</a>
            <a href="#" className="transition-colors hover:text-gray-400">Privacy Policy</a>
            <a href="#" className="transition-colors hover:text-gray-400">Contact Us</a>
            <a href="#" className="transition-colors hover:text-gray-400">Help Center</a>
          </div>
        </footer>
      </main>
    </div>
  )
}

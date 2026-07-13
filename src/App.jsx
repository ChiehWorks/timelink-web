import React, { useState } from 'react';
import { 
  CheckCircle2, 
  Clock, 
  CalendarDays, 
  Smartphone, 
  Coins, 
  Menu,
  X,
  ChevronRight,
  Phone,
  Mail
} from 'lucide-react';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // 定義收費方案資料
  const pricingPlans = [
    {
      title: "銅板入門包",
      price: "99",
      points: "33",
      bonus: "17",
      totalPoints: "50",
      description: "適合輕度需求，體驗智能管家的便利。",
      isPopular: false,
      color: "bg-amber-700"
    },
    {
      title: "日常實用包",
      price: "299",
      points: "150",
      bonus: "50",
      totalPoints: "200",
      description: "日常提醒必備，上班族與學生的最愛。",
      isPopular: true,
      color: "bg-slate-400"
    },
    {
      title: "重度超值包",
      price: "499",
      points: "500",
      bonus: null,
      totalPoints: "500",
      description: "重度使用者專屬，大量排程不斷線。",
      isPopular: false,
      color: "bg-yellow-500"
    }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-800 selection:bg-[#06C755] selection:text-white">
      {/* 導覽列 */}
      <nav className="fixed w-full bg-white/90 backdrop-blur-md z-50 border-b border-slate-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              {/* 完美讀取 public/logo.png */}
              <img src="/logo.png" alt="時刻通 LOGO" className="w-8 h-8 object-contain" />
              <span className="text-xl font-bold text-slate-900 tracking-wider">時刻通</span>
            </div>
            
            <div className="hidden md:flex space-x-8 items-center">
              <a href="#features" className="text-slate-600 hover:text-[#06C755] font-medium transition-colors">特色功能</a>
              <a href="#how-it-works" className="text-slate-600 hover:text-[#06C755] font-medium transition-colors">如何使用</a>
              <a href="#pricing" className="text-slate-600 hover:text-[#06C755] font-medium transition-colors">收費方案</a>
              <a href="https://line.me/R/ti/p/@061lkzvq" target="_blank" rel="noopener noreferrer" className="bg-[#06C755] text-white px-5 py-2 rounded-full font-bold hover:bg-[#05a044] transition-colors shadow-lg shadow-[#06C755]/30">
                立即加入 LINE
              </a>
            </div>

            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-slate-600">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* 手機版選單 */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 px-4 pt-2 pb-4 space-y-1 shadow-lg">
            <a href="#features" className="block px-3 py-2 text-slate-600 font-medium">特色功能</a>
            <a href="#how-it-works" className="block px-3 py-2 text-slate-600 font-medium">如何使用</a>
            <a href="#pricing" className="block px-3 py-2 text-slate-600 font-medium">收費方案</a>
            <a href="https://line.me/R/ti/p/@061lkzvq" target="_blank" rel="noopener noreferrer" className="block text-center w-full mt-2 bg-[#06C755] text-white px-5 py-2 rounded-lg font-bold">
              立即加入 LINE
            </a>
          </div>
        )}
      </nav>

      {/* 首圖區 (Hero Section) */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-8 text-center md:text-left">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#06C755]/10 text-[#06C755] text-sm font-semibold mb-4">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#06C755] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#06C755]"></span>
            </span>
            全新升級 智能排程引擎
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-slate-900">
            <span className="block text-2xl md:text-3xl text-slate-500 font-bold mb-3 tracking-wide">重要的事，準時提醒</span>
            你的專屬 LINE <br/>
            <span className="text-[#06C755]">智能提醒小管家</span>
          </h1>
          <p className="text-lg text-slate-600 md:pr-12 leading-relaxed">
            告別忘東忘西！免下載繁雜的 App，直接在 LINE 裡設定單次、每日或上班日提醒。時刻通為你準時推播，重要事項絕不漏接。
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <a href="https://line.me/R/ti/p/@061lkzvq" target="_blank" rel="noopener noreferrer" className="bg-[#06C755] text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-[#05a044] transition-all transform hover:-translate-y-1 shadow-xl shadow-[#06C755]/30 flex items-center justify-center gap-2">
              免費加入體驗 <ChevronRight size={20} />
            </a>
            <a href="#pricing" className="bg-white text-slate-700 border border-slate-200 px-8 py-4 rounded-full font-bold text-lg hover:bg-slate-50 transition-colors flex items-center justify-center">
              查看收費方案
            </a>
          </div>
        </div>

        {/* 模擬 LIFF 畫面 */}
        <div className="flex-1 w-full max-w-md relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-[#06C755]/20 to-teal-400/20 rounded-3xl blur-3xl transform rotate-6"></div>
          <div className="relative bg-white border-[8px] border-slate-900 rounded-[2.5rem] shadow-2xl overflow-hidden aspect-[9/19]">
            {/* 瀏海 */}
            <div className="absolute top-0 inset-x-0 h-6 bg-slate-900 rounded-b-3xl w-40 mx-auto z-20"></div>
            {/* LIFF 網頁內容模擬 */}
            <div className="bg-slate-50 h-full w-full pt-12 p-5 flex flex-col">
              <h2 className="text-[#06C755] text-xl font-bold text-center mb-6">時刻通 - 新增提醒</h2>
              <div className="bg-white p-4 rounded-xl shadow-sm space-y-4 flex-1 border border-slate-100">
                <div>
                  <label className="text-xs font-bold text-slate-500 mb-1 block">提醒時間 (必填)</label>
                  <div className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 font-medium">09:00</div>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 mb-1 block">重複週期</label>
                  <div className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 font-medium flex justify-between">
                    上班日 (週一至週五) <ChevronRight size={16} className="text-slate-400"/>
                  </div>
                </div>
                <div>
                  <label className="text-xs font-bold text-slate-500 mb-1 block">提醒內容 (必填)</label>
                  <div className="w-full bg-slate-50 border border-slate-200 rounded-lg p-3 text-slate-800 font-medium h-24">
                    記得提交本週專案進度報告給主管！
                  </div>
                </div>
                <button className="w-full bg-[#06C755] text-white py-3 rounded-lg font-bold mt-4 shadow-md">
                  建立任務
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 特色功能 (Features) */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">為什麼選擇時刻通？</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">我們將複雜的自動化技術，化作 LINE 裡最簡單直覺的操作介面。</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#06C755]/10 rounded-xl flex items-center justify-center text-[#06C755] mb-6">
                <Smartphone size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">原生 LINE 體驗</h3>
              <p className="text-slate-600 leading-relaxed">
                採用官方 LIFF 技術，點擊即可開啟設定介面。無須另外下載 App、無須記憶帳號密碼，一切都在 LINE 裡完成。
              </p>
            </div>
            
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#06C755]/10 rounded-xl flex items-center justify-center text-[#06C755] mb-6">
                <CalendarDays size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">靈活的週期設定</h3>
              <p className="text-slate-600 leading-relaxed">
                支援單次指定日期、每天重複，甚至貼心內建「上班日(週一至週五)」與「每月底」模式，滿足各種排程需求。
              </p>
            </div>

            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-[#06C755]/10 rounded-xl flex items-center justify-center text-[#06C755] mb-6">
                <Coins size={24} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">彈性的額度機制</h3>
              <p className="text-slate-600 leading-relaxed">
                用多少算多少！系統嚴格把關，每次成功發送才扣除 1 次服務額度。可用次數不足時將自動暫停並通知，絕不超收費用。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 如何使用 (How it Works) */}
      <section id="how-it-works" className="py-20 bg-slate-50 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">超簡單！三步驟啟用智能管家</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">無痛上手，只需在 LINE 聊天室中即可完成所有排程設定。</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            {/* 桌面版連接線 */}
            <div className="hidden md:block absolute top-12 left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-[#06C755]/10 via-[#06C755]/50 to-[#06C755]/10 z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 flex items-center justify-center shadow-lg mb-6 text-[#06C755]">
                <Smartphone size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">1. 加入官方帳號</h3>
              <p className="text-slate-600">點擊網頁上的按鈕，將「時刻通」加入為 LINE 好友，立即開通專屬服務。</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-white rounded-full border-4 border-slate-50 flex items-center justify-center shadow-lg mb-6 text-[#06C755]">
                <Clock size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">2. 打開圖文選單設定</h3>
              <p className="text-slate-600">點擊聊天室下方的「建立任務」，在彈出的介面中設定提醒時間與內容。</p>
            </div>

            <div className="relative z-10 flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-[#06C755] rounded-full border-4 border-slate-50 flex items-center justify-center shadow-lg shadow-[#06C755]/30 mb-6 text-white">
                <CheckCircle2 size={40} />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">3. 準時接收推播</h3>
              <p className="text-slate-600">設定完成即可關閉視窗！系統引擎會準確在指定時間，將提醒傳送給您。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 收費方案 (Pricing) */}
      <section id="pricing" className="py-24 bg-slate-900 text-white relative overflow-hidden">
        {/* 背景裝飾 */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full flex justify-center opacity-10 pointer-events-none">
           <div className="w-[800px] h-[800px] bg-[#06C755] rounded-full blur-[120px]"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">彈性服務方案，靈活擴充</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              無月費綁約，購買專屬服務額度，用完再擴充即可（每發送 1 則成功訊息扣除 1 次額度）。<br/>
              <span className="text-[#06C755] font-bold mt-2 inline-block">✨ 慶祝上線！新戶首購享有專屬加碼額度 ✨</span>
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, index) => (
              <div key={index} className={`relative bg-slate-800 rounded-3xl p-8 border ${plan.isPopular ? 'border-[#06C755] shadow-2xl shadow-[#06C755]/20 transform md:-translate-y-4' : 'border-slate-700'} flex flex-col`}>
                
                {plan.isPopular && (
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#06C755] text-white px-4 py-1 rounded-full text-sm font-bold tracking-wide shadow-lg">
                    最受歡迎
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white">{plan.title}</h3>
                </div>

                <div className="mb-6">
                  <span className="text-4xl font-extrabold">NT$ {plan.price}</span>
                </div>

                <p className="text-slate-400 text-sm mb-8 min-h-[40px]">
                  {plan.description}
                </p>

                <div className="bg-slate-900/50 rounded-xl p-4 mb-8 flex-1 border border-slate-700/50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-slate-300">基本額度</span>
                    <span className="font-bold">{plan.points} 則</span>
                  </div>
                  {plan.bonus && (
                    <div className="flex justify-between items-center mb-2 text-[#06C755]">
                      <span className="text-sm font-bold flex items-center gap-1">✨ 新戶加碼</span>
                      <span className="font-bold">+{plan.bonus} 則</span>
                    </div>
                  )}
                  <div className="h-px bg-slate-700 my-3"></div>
                  <div className="flex justify-between items-center">
                    <span className="text-white font-bold">總服務額度</span>
                    <span className="text-2xl font-black text-white">{plan.totalPoints} <span className="text-sm font-normal text-slate-400">則</span></span>
                  </div>
                </div>

                <button className={`w-full py-4 rounded-xl font-bold text-lg transition-colors ${plan.isPopular ? 'bg-[#06C755] hover:bg-[#05a044] text-white' : 'bg-slate-700 hover:bg-slate-600 text-white'}`}>
                  選擇此方案
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 腳註 (Footer) */}
      <footer className="bg-white border-t border-slate-200 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-start gap-8">
            {/* 品牌與版權區 */}
            <div className="flex flex-col items-center md:items-start">
              <div className="flex items-center gap-2 mb-4">
                <img src="/logo.png" alt="時刻通 LOGO" className="w-6 h-6 object-contain" />
                <span className="text-lg font-bold text-slate-900 tracking-wider">時刻通</span>
                <span className="hidden md:inline-block ml-3 pl-3 border-l border-slate-300 text-slate-500 font-medium tracking-wide">重要的事，準時提醒</span>
              </div>
              <div className="text-slate-500 text-sm hidden md:block">
                &copy; {new Date().getFullYear()} 時刻通 TimeLink. All rights reserved.
              </div>
            </div>

            {/* 聯絡我們區 */}
            <div className="flex flex-col items-center md:items-end text-slate-600 space-y-3">
              <h4 className="font-bold text-slate-900 mb-1">聯絡我們</h4>
              <a href="tel:0955606185" className="flex items-center gap-2 hover:text-[#06C755] transition-colors">
                <Phone size={18} />
                <span className="font-medium">0955606185</span>
              </a>
              <a href="mailto:chiehworks@gmail.com" className="flex items-center gap-2 hover:text-[#06C755] transition-colors">
                <Mail size={18} />
                <span className="font-medium">chiehworks@gmail.com</span>
              </a>
            </div>

            {/* 手機版版權 (置底) */}
            <div className="text-slate-500 text-sm md:hidden mt-4">
              &copy; {new Date().getFullYear()} 時刻通 TimeLink. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
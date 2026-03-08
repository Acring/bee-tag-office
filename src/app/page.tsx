import React from 'react';
import { 
  Share2, 
  Target, 
  TrendingUp, 
  Users, 
  Award, 
  MessageCircle, 
  Smartphone,
  Globe,
  ChevronRight,
  Zap,
  BarChart3
} from 'lucide-react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-blue-50 font-sans text-slate-800 pb-24 md:pb-0">
      {/* --- Header / Hero Section --- */}
      <header className="relative overflow-hidden bg-gradient-to-b from-blue-400 via-blue-500 to-blue-600 text-white pb-16 rounded-b-[2.5rem] shadow-xl">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-white rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -left-24 w-64 h-64 bg-blue-300 rounded-full blur-3xl"></div>
        </div>

        <nav className="relative z-10 container mx-auto px-6 py-6 flex justify-between items-center">
          <div className="text-2xl font-bold tracking-tight">BeeTag Card</div>
          <button className="hidden md:block bg-white/20 hover:bg-white/30 backdrop-blur-sm px-6 py-2 rounded-full text-sm font-medium transition-all">
            联系我们
          </button>
        </nav>

        <div className="relative z-10 container mx-auto px-6 pt-8 pb-12 flex flex-col md:flex-row items-center text-center md:text-left">
          <div className="md:w-1/2 space-y-6">
            <div className="inline-block px-4 py-1.5 bg-white/20 backdrop-blur-md rounded-full text-xs font-semibold tracking-wide uppercase border border-white/30 mb-2">
              全新升级
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight tracking-tight drop-shadow-sm">
              BeeTag Card <br />
              <span className="text-blue-100">"新一代智能营销神器"</span>
            </h1>
            <p className="text-xl md:text-2xl text-blue-50 font-light">
              碰一碰，让顾客主动成为你的推广者
            </p>
            
            <div className="pt-8 flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <button className="px-8 py-4 bg-white text-blue-600 rounded-full font-bold shadow-lg hover:shadow-xl hover:scale-105 transition-all flex items-center justify-center gap-2">
                立即免费领取 <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          {/* Hero Image / Graphic Representation */}
          <div className="md:w-1/2 mt-12 md:mt-0 relative flex justify-center">
            <div className="relative w-64 h-[500px] bg-black rounded-[3rem] border-8 border-slate-800 shadow-2xl overflow-hidden z-10 transform rotate-[-5deg] hover:rotate-0 transition-transform duration-500">
               {/* Mockup Screen Content */}
               <div className="w-full h-full bg-gradient-to-b from-indigo-500 to-purple-600 p-4 flex flex-col items-center pt-12 relative">
                  <div className="absolute top-0 w-32 h-6 bg-black rounded-b-xl"></div>
                  <div className="w-20 h-20 rounded-full bg-white border-4 border-white/50 shadow-lg mb-4 flex items-center justify-center overflow-hidden">
                    <span className="text-2xl font-bold text-indigo-600">B</span>
                  </div>
                  <h3 className="text-white font-bold text-lg">Bistro Restaurant</h3>
                  <div className="flex gap-1 mt-1 mb-6">
                    {[1,2,3,4,5].map(i => <span key={i} className="text-yellow-400 text-xs">★</span>)}
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3 w-full px-2">
                    <div className="bg-white/10 backdrop-blur rounded-xl p-3 flex flex-col items-center justify-center gap-2 aspect-square hover:bg-white/20 cursor-pointer">
                        <div className="bg-pink-500 p-2 rounded-full text-white"><Smartphone size={20} /></div>
                        <span className="text-white text-xs">Instagram</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur rounded-xl p-3 flex flex-col items-center justify-center gap-2 aspect-square hover:bg-white/20 cursor-pointer">
                        <div className="bg-blue-600 p-2 rounded-full text-white"><Globe size={20} /></div>
                        <span className="text-white text-xs">Facebook</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur rounded-xl p-3 flex flex-col items-center justify-center gap-2 aspect-square hover:bg-white/20 cursor-pointer">
                        <div className="bg-red-500 p-2 rounded-full text-white"><Target size={20} /></div>
                        <span className="text-white text-xs">Yelp</span>
                    </div>
                    <div className="bg-white/10 backdrop-blur rounded-xl p-3 flex flex-col items-center justify-center gap-2 aspect-square hover:bg-white/20 cursor-pointer">
                        <div className="bg-green-500 p-2 rounded-full text-white"><MessageCircle size={20} /></div>
                        <span className="text-white text-xs">Review</span>
                    </div>
                  </div>
               </div>
            </div>
            
            {/* Floating Elements mimicking the screenshot */}
            <div className="absolute top-20 -right-4 md:right-10 bg-white p-3 rounded-2xl shadow-lg animate-bounce duration-[3000ms]">
              <div className="bg-blue-100 p-2 rounded-xl">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/LinkedIn_logo_initials.png/600px-LinkedIn_logo_initials.png" className="w-8 h-8 object-contain" alt="Social" />
              </div>
            </div>
            <div className="absolute bottom-32 -left-4 md:left-10 bg-white p-3 rounded-2xl shadow-lg animate-bounce duration-[4000ms]">
               <div className="bg-red-50 p-2 rounded-xl">
                 <div className="w-8 h-8 bg-red-500 rounded-full flex items-center justify-center text-white text-xs font-bold">小红书</div>
               </div>
            </div>
          </div>
        </div>
      </header>

      {/* --- Section 1: Introduction --- */}
      <section className="container mx-auto px-6 -mt-8 relative z-20 mb-16">
        <div className="bg-white rounded-3xl p-8 shadow-xl border border-blue-100 max-w-4xl mx-auto text-center transform hover:-translate-y-1 transition-transform duration-300">
           <h2 className="text-2xl md:text-3xl font-bold text-blue-600 mb-6 flex items-center justify-center gap-2">
             <span className="w-2 h-8 bg-blue-400 rounded-full inline-block"></span>
             店铺营销小白，必备工具
           </h2>
           <div className="bg-blue-50 rounded-2xl p-8 md:p-12 border-2 border-dashed border-blue-200">
              <div className="w-20 h-20 bg-white rounded-full mx-auto mb-6 flex items-center justify-center shadow-md text-blue-500">
                 <Zap className="w-10 h-10" />
              </div>
              <p className="text-xl text-slate-700 font-medium max-w-2xl mx-auto leading-relaxed">
                顾客只需 <span className="text-blue-600 font-bold bg-blue-100 px-2 py-1 rounded">刷NFC</span> 或 <span className="text-blue-600 font-bold bg-blue-100 px-2 py-1 rounded">扫描二维码</span>
                <br className="hidden md:block" />
                即可一键分享至各大社交平台
              </p>
           </div>
        </div>
      </section>

      {/* --- Section 2: Pain Points --- */}
      <section className="container mx-auto px-6 mb-20 max-w-4xl">
         <div className="flex items-center gap-3 mb-8">
            <div className="bg-blue-500 p-2 rounded-lg text-white shadow-lg shadow-blue-500/30">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-bold text-slate-800">
              商家面临的问题，<span className="text-blue-600">痛点分析</span>
            </h2>
         </div>

         <div className="space-y-4">
            {[
              { id: "01", text: "广告成本高，但性价比和回报率低" },
              { id: "02", text: "顾客来店消费后，不会主动为你的店宣传" },
              { id: "03", text: "社交媒体上难以获取真实且好评的口碑" },
              { id: "04", text: "店铺的 Google 评价 & TikTok 流量难以提升" },
              { id: "05", text: "预访达人收费高，且不一定能带来真实转化" },
            ].map((point) => (
              <div key={point.id} className="group flex items-center bg-white p-4 md:p-5 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md hover:border-blue-200 transition-all duration-300">
                 <div className="flex-shrink-0 w-10 h-10 md:w-12 md:h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center font-bold text-lg md:text-xl mr-4 group-hover:bg-green-500 group-hover:text-white transition-colors">
                    {point.id}
                 </div>
                 <p className="text-slate-700 font-medium md:text-lg">{point.text}</p>
              </div>
            ))}
         </div>

         <div className="mt-10 text-center">
            <div className="inline-flex items-center gap-2 bg-yellow-50 border border-yellow-200 text-yellow-800 px-6 py-3 rounded-full text-sm md:text-base font-medium">
               <span className="text-xl">💡</span> 如果你也遇到这些问题，BeeTag Card 可以帮助你传播口碑！
            </div>
         </div>
      </section>

      {/* --- Section 3: Solutions --- */}
      <section className="container mx-auto px-6 mb-24 max-w-4xl">
        <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 flex items-center gap-2">
              <span className="text-blue-600">BeeTag Card,</span> 解决方案
            </h2>
            <span className="hidden md:inline-block px-3 py-1 bg-cyan-400 text-white text-xs font-bold rounded-full rotate-12 shadow-lg">NEW!</span>
        </div>

        <div className="bg-white rounded-3xl shadow-xl border border-blue-50 overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-blue-400 to-cyan-400"></div>
          <div className="p-6 md:p-10 space-y-8">
            
            <SolutionItem 
              num="1" 
              title="一签在手，轻松搞定店铺营销" 
              desc="一张卡即可让顾客分享内容，留下评价，关注您的社媒。支持平台：Instagram, Facebook, 小红书, Yelp, Google等"
              icon={<Share2 className="w-5 h-5" />}
            />
            
            <SolutionItem 
              num="2" 
              title="AI 帮写内容助手" 
              desc="系统自动为顾客生成吸引人的分享文案与海报。即使顾客不会写、不会配图，也能轻松帮你发火。"
              icon={<MessageCircle className="w-5 h-5" />}
            />

            <SolutionItem 
              num="3" 
              title="顾客分享给奖赏" 
              desc="顾客完成分享后即可参与抽奖或领取优惠。让推广更有趣、更主动，还能提升回头率！"
              icon={<Award className="w-5 h-5" />}
            />

            <SolutionItem 
              num="4" 
              title="数据追踪与复盘" 
              desc="每一次顾客分享都会被自动记录。商家可实时查看浏览量，关注平台粉丝转化率。"
              icon={<TrendingUp className="w-5 h-5" />}
            />

            <SolutionItem 
              num="5" 
              title="员工一起推广" 
              desc="为员工、前台、分店分配更多 Tag Card！每个人带的流量单独统计提成内容，曝光更高。"
              icon={<Users className="w-5 h-5" />}
            />

          </div>
          
          <div className="bg-blue-50 p-6 text-center border-t border-blue-100">
             <p className="font-medium text-slate-600 flex items-center justify-center gap-2">
               <span className="text-xl">💡</span> BeeTag Card 让你把顾客变成推广员，帮你免费带来更多新客！
             </p>
          </div>
        </div>
      </section>

      {/* --- Footer / Sticky CTA --- */}
      <div className="fixed bottom-0 left-0 w-full p-4 z-50 md:hidden bg-gradient-to-t from-white via-white to-transparent pt-8">
         <button className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-4 rounded-full shadow-xl shadow-blue-500/40 flex items-center justify-between px-8 active:scale-95 transition-transform">
            <span className="text-blue-100 text-sm font-normal">领取免费版</span>
            <div className="flex items-center gap-1">
               立即领取 <ChevronRight className="w-4 h-4" />
            </div>
         </button>
      </div>

      <footer className="hidden md:block fixed bottom-8 left-1/2 transform -translate-x-1/2 z-50">
        <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold py-3 px-10 rounded-full shadow-2xl shadow-blue-500/50 hover:shadow-blue-500/70 hover:-translate-y-1 transition-all flex items-center gap-3 text-lg border-2 border-white/20">
           <span>领取免费版</span>
           <span className="bg-white/20 h-5 w-[1px]"></span>
           <span className="flex items-center">立即领取 <ChevronRight className="w-5 h-5 ml-1" /></span>
        </button>
      </footer>

    </div>
  );
}

function SolutionItem({ num, title, desc, icon }: { num: string, title: string, desc: string, icon: React.ReactNode }) {
  return (
    <div className="flex gap-4 group">
      <div className="flex-shrink-0 mt-1">
        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-sm border border-blue-200 group-hover:bg-blue-600 group-hover:text-white transition-colors">
          {num}.
        </div>
      </div>
      <div>
        <h3 className="font-bold text-lg text-slate-800 mb-2 flex items-center gap-2">
          {title}
        </h3>
        <p className="text-slate-600 text-sm leading-relaxed bg-slate-50 p-3 rounded-xl group-hover:bg-blue-50 transition-colors">
          {desc}
        </p>
      </div>
    </div>
  )
}

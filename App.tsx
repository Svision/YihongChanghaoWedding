import React from 'react';
import { HashRouter, Routes, Route, useParams, Navigate, Link } from 'react-router-dom';
import MagicBackground from './components/MagicBackground';
import Timeline from './components/Timeline';
import CharacterGallery from './components/CharacterGallery';
import RSVPPage from './components/RSVPPage';
import { SparkleIcon, HeartIcon } from './components/Icons';

const InvitationPage: React.FC = () => {
  const { name } = useParams<{ name: string }>();
  
  // Format name: capitalize first letter. Default to "James" if accessed from root or invalid.
  const rawName = name || "James";
  const guestName = decodeURIComponent(rawName).charAt(0).toUpperCase() + decodeURIComponent(rawName).slice(1);

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-start pt-8 pb-12 w-full">
      
      {/* Header / Hero Section */}
      <header className="text-center px-4 w-full max-w-4xl mx-auto mt-4 animate-float relative z-20">
        <div className="mb-2 inline-flex items-center justify-center space-x-2 text-yellow-600 opacity-80">
          <SparkleIcon className="w-4 h-4 md:w-5 md:h-5" />
          <span className="font-royal text-xs md:text-sm tracking-[0.2em] md:tracking-[0.3em] uppercase">The Wedding Of</span>
          <SparkleIcon className="w-4 h-4 md:w-5 md:h-5" />
        </div>
        
        {/* Names in one line: Uses VW (viewport width) units for small screens to guarantee fit without wrapping */}
        <h1 className="font-cursive text-yellow-800 mb-1 drop-shadow-sm leading-none whitespace-nowrap flex items-center justify-center gap-1 md:gap-4 px-1 w-full overflow-visible">
          <span className="text-[11vw] sm:text-6xl md:text-8xl lg:text-9xl">Yihong</span>
          <span className="text-[5vw] sm:text-3xl md:text-5xl text-orange-400 font-royal mx-1">&</span> 
          <span className="text-[11vw] sm:text-6xl md:text-8xl lg:text-9xl">Changhao</span>
        </h1>
        
        <div className="flex justify-center my-4 md:my-8">
           <HeartIcon className="w-6 h-6 md:w-8 md:h-8 text-red-400 animate-pulse" />
        </div>

        <div className="glass-card p-6 md:p-14 rounded-[2rem] md:rounded-[3rem] border-2 border-yellow-100 shadow-2xl mx-auto w-full max-w-3xl transform transition-all relative mt-4">
          {/* Decorative Flowers (Simulated with circles for now, or imagine SVGs) */}
          <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-12 h-12 md:w-16 md:h-16 bg-pink-200 rounded-full blur-xl opacity-60"></div>
          <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-16 h-16 md:w-20 md:h-20 bg-yellow-200 rounded-full blur-xl opacity-60"></div>

          <p className="font-body text-gray-500 uppercase tracking-widest text-[10px] md:text-xs mb-4 md:mb-6">
            We cordially invite
          </p>
          <h2 className="font-royal text-2xl md:text-5xl text-gray-800 leading-snug">
            Welcome to our Wedding <br/>
            <span className="font-cursive text-5xl md:text-7xl text-orange-500 block mt-4 md:mt-6 break-words px-2">{guestName} ~</span>
          </h2>
          
          {/* Chinese Welcome Text with Magical Serif Font */}
          <p className="font-magical-cn text-gray-600 italic mt-6 md:mt-8 text-lg md:text-xl px-2">
            加入我们，一同迎接这场充满爱、欢笑与童话色彩的奇妙庆典吧!
          </p>
        </div>
      </header>

      {/* Character Gallery: Mulan, Judy, Gru, Minions */}
      <CharacterGallery />

      {/* The Timeline */}
      <Timeline />

      {/* Details Section: Dress Code & Transport */}
      <div className="w-full max-w-4xl mx-auto px-4 mb-12 z-20 relative">
        <div className="glass-card p-6 md:p-10 rounded-[2rem] border border-yellow-200/60 shadow-lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
            
            {/* Dress Code Section */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-3">
              <h3 className="font-cute-cn text-2xl md:text-3xl text-[#8ABDD2] flex items-center gap-2">
                <span>👗</span> 着装要求 (Dress Code)
              </h3>
              <div className="font-magical-cn text-gray-700 text-lg md:text-xl leading-relaxed">
                <p>穿你们想穿的任何衣服</p>
                <p className="text-sm text-gray-500 mt-1 font-body">(Wear whatever you like!)</p>
              </div>
            </div>

            {/* Parking & Transport Section */}
            <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-3">
              <h3 className="font-cute-cn text-2xl md:text-3xl text-[#F083A2] flex items-center gap-2">
                <span>🚗</span> 交通与停车 (Info)
              </h3>
              <div className="font-magical-cn text-gray-700 space-y-4 text-base md:text-lg w-full">
                
                <div>
                  <p className="font-bold text-yellow-800 flex items-center justify-center md:justify-start gap-2">
                    🚇 地铁 (Subway)
                  </p>
                  <p className="text-gray-600 pl-1">Queen / Metropolitan Centre Station 下车</p>
                </div>

                <div>
                   <p className="font-bold text-yellow-800 flex items-center justify-center md:justify-start gap-2">
                    🅿️ 停车 (Parking)
                  </p>
                  <ul className="space-y-3 mt-1 text-gray-600">
                    <li className="flex flex-col">
                      <span className="font-semibold text-gray-800">📍 City Hall (Green P)</span>
                      <span className="text-sm">楼下地下停车场 — $9/hr</span>
                    </li>
                    <li className="flex flex-col">
                      <span className="font-semibold text-gray-800">📍 483 Bay St</span>
                      <span className="text-sm">无人无杆地下停车场 — $3/hr</span>
                      <span className="text-xs text-gray-400">(就在旁边 / Right nearby)</span>
                    </li>
                  </ul>
                </div>

              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Footer / RSVP Area */}
      <footer className="mt-auto text-center px-4 w-full max-w-4xl mx-auto mb-8 z-20">
        <div className="glass-card p-6 md:p-10 rounded-3xl border border-yellow-200/60 shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-50/50 to-orange-50/50"></div>
          <div className="relative z-10">
            <h3 className="font-royal text-xl md:text-2xl text-yellow-900 mb-2">Toronto City Hall</h3>
            <p className="font-body text-sm md:text-base text-gray-600">
              100 Queen St W, Toronto, ON <br/>
              <span className="font-semibold text-yellow-800">Wedding Chamber, 3rd Floor, East Tower</span>
            </p>
            
            <div className="mt-6 md:mt-8">
               <Link 
                 to={`/rsvp?name=${encodeURIComponent(rawName)}`}
                 className="bg-gradient-to-r from-yellow-400 to-orange-400 text-white font-cute-cn font-bold py-3 px-8 md:py-4 md:px-10 rounded-full shadow-lg hover:shadow-orange-300/50 hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-3 mx-auto text-lg md:text-xl tracking-wide w-full md:w-auto inline-flex"
               >
                 <span>回复邀请 (RSVP)</span>
                 <SparkleIcon className="w-5 h-5" />
               </Link>
            </div>
          </div>
        </div>
        <p className="mt-8 md:mt-12 font-cursive text-2xl md:text-3xl text-yellow-800/60">Hope to see you at the chamber...</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="relative w-full min-h-screen">
        <MagicBackground />
        {/* Explicit Z-Index Container for Content */}
        <div className="relative z-10 w-full h-full">
          <Routes>
            <Route path="/wedding_invitation/:name" element={<InvitationPage />} />
            <Route path="/rsvp" element={<RSVPPage />} />
            {/* Direct match for root to render invitation instead of redirect loop */}
            <Route path="/" element={<InvitationPage />} />
            {/* Catch all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;
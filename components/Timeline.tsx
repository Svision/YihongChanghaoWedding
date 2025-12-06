import React from 'react';
import { CastleIcon, CarriageIcon, RingIcon } from './Icons';
import { TimelineEvent } from '../types';

const events: TimelineEvent[] = [
  {
    time: "12:20 PM",
    title: "宾客入场",
    description: "请提前10分钟到达，准备见证幸福时刻。",
    icon: "carriage"
  },
  {
    time: "12:30 PM",
    title: "婚礼仪式",
    description: "Toronto City Hall Wedding Chamber (3rd Floor, East Tower)。",
    icon: "ring"
  },
  {
    time: "01:00 PM",
    title: "圆满礼成",
    description: "仪式结束，开启幸福新篇章。",
    icon: "castle"
  }
];

const Timeline: React.FC = () => {
  return (
    <div className="relative w-full max-w-2xl mx-auto mt-12 md:mt-16 mb-12 md:mb-24 px-4">
      <h3 className="text-center font-royal text-2xl md:text-3xl text-yellow-700 mb-12 md:mb-16 tracking-widest uppercase flex items-center justify-center gap-2 md:gap-4">
        <span className="h-px w-8 md:w-12 bg-yellow-400"></span>
        The Schedule
        <span className="h-px w-8 md:w-12 bg-yellow-400"></span>
      </h3>

      {/* The Magical Path Line 
          Mobile: Left aligned
          Desktop: Center aligned 
      */}
      <div className="absolute left-6 md:left-1/2 top-20 bottom-10 w-0.5 bg-gradient-to-b from-yellow-200 via-pink-200 to-yellow-200 md:-translate-x-1/2 border-l-2 border-dashed border-yellow-400 opacity-50"></div>

      <div className="space-y-12 md:space-y-16">
        {events.map((event, index) => {
          const Icon = event.icon === 'castle' ? CastleIcon : event.icon === 'carriage' ? CarriageIcon : RingIcon;
          const isEven = index % 2 === 0;

          return (
            <div key={index} className={`relative flex items-center ${isEven ? 'md:flex-row-reverse' : ''} group`}>
              
              {/* Timeline Dot/Icon 
                  Mobile: Fixed left positioning
                  Desktop: Centered
              */}
              <div className="absolute left-6 md:left-1/2 w-10 h-10 md:w-14 md:h-14 -ml-5 md:-ml-7 bg-[#FFFDF5] border-2 md:border-4 border-yellow-300 rounded-full flex items-center justify-center z-10 shadow-lg text-yellow-600 group-hover:scale-110 transition-transform duration-300 group-hover:border-[#F083A2]">
                <Icon className="w-5 h-5 md:w-7 md:h-7" />
              </div>

              {/* Content Card 
                  Mobile: Pushed right by margin
                  Desktop: Alternating sides
              */}
              <div className="pl-12 md:pl-0 md:w-1/2 md:px-16 w-full">
                <div className={`
                  glass-card p-5 md:p-6 rounded-xl border border-yellow-200/50 shadow-sm hover:shadow-xl transition-all duration-500
                  relative overflow-hidden
                  ${isEven ? 'md:text-left' : 'md:text-right text-left'}
                `}>
                  {/* Decorative corner */}
                  <div className={`absolute -top-6 -right-6 w-16 h-16 bg-yellow-100/50 rounded-full blur-xl transition-all group-hover:bg-pink-100/50`}></div>
                  
                  <div className="font-royal text-yellow-800 font-bold text-base md:text-lg mb-1 md:mb-2 tracking-wide">{event.time}</div>
                  
                  {/* Use font-cute-cn for the Chinese Title with Custom Pink */}
                  <h4 className="font-cute-cn text-2xl md:text-3xl text-[#F083A2] mb-1 md:mb-2">{event.title}</h4>
                  
                  {/* Use font-magical-cn for the Chinese Description */}
                  <p className="font-magical-cn text-gray-700 text-sm leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Timeline;
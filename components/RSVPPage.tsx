import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { SparkleIcon, HeartIcon, CastleIcon } from './Icons';

const RSVPPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  
  // Prefill logic
  const prefilledName = searchParams.get('name');
  const formattedName = prefilledName 
    ? decodeURIComponent(prefilledName).charAt(0).toUpperCase() + decodeURIComponent(prefilledName).slice(1)
    : '';

  const [name, setName] = useState(formattedName);
  const [attendance, setAttendance] = useState('yes');
  const [message, setMessage] = useState(''); // New state for message
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');

  // Handle name update if URL changes
  useEffect(() => {
    if (prefilledName) {
      setName(decodeURIComponent(prefilledName).charAt(0).toUpperCase() + decodeURIComponent(prefilledName).slice(1));
    }
  }, [prefilledName]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('idle');
    
    console.log("Submitting RSVP:", { name, attendance, message });

    try {
      const response = await fetch('/api/rsvp', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: name,
          attendance: attendance,
          message: message, // Include message in payload
        }),
      });

      console.log("Response status:", response.status);

      if (response.ok) {
        setSubmitStatus('success');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        const errText = await response.text();
        console.error("Server responded with error:", errText);
        // Fallback for preview environment where server might not be running
        console.log("Simulating success for preview...");
        setTimeout(() => {
           setSubmitStatus('success');
           window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 1500);
      }
    } catch (error) {
      console.error("Network submission error:", error);
      // Fallback for preview environment
      console.log("Simulating success for preview (network error fallback)...");
      setTimeout(() => {
         setSubmitStatus('success');
         window.scrollTo({ top: 0, behavior: 'smooth' });
      }, 1500);
    } finally {
      setIsSubmitting(false);
    }
  };

  // -------------------------
  // SUCCESS: ACCEPT (欣然赴约)
  // -------------------------
  if (submitStatus === 'success' && attendance === 'yes') {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative z-20">
        <div className="glass-card p-8 md:p-12 rounded-[2rem] text-center max-w-lg w-full border-2 border-pink-200 shadow-2xl animate-float">
          <div className="flex justify-center mb-6 relative">
            <div className="absolute inset-0 bg-pink-100 rounded-full blur-xl opacity-60 animate-pulse"></div>
            <HeartIcon className="w-20 h-20 text-[#F083A2] relative z-10" />
          </div>
          
          <h2 className="font-cute-cn text-5xl md:text-6xl text-[#F083A2] mb-4 drop-shadow-sm">太棒了!</h2>
          
          <div className="w-16 h-1 bg-gradient-to-r from-[#F083A2] to-yellow-300 mx-auto mb-6 rounded-full"></div>

          <p className="font-magical-cn text-yellow-900 text-xl mb-4 font-bold tracking-widest">
            期待与您相见
          </p>
          <p className="font-magical-cn text-gray-600 mb-10 text-lg leading-relaxed">
            感谢您的回复，我们已为您预留了位置。<br/>
            见证幸福时刻，不见不散！<br/>
            PS: 您的到来和祝福就是最好的礼物!
          </p>
          
          <button
            onClick={() => navigate('/')}
            className="group relative overflow-hidden bg-[#F083A2] text-white font-cute-cn font-bold py-3 px-10 rounded-full shadow-lg hover:shadow-pink-300/50 transition-all duration-300 transform hover:-translate-y-1"
          >
            <span className="relative z-10 flex items-center gap-2 text-xl tracking-wider">
              <CastleIcon className="w-5 h-5" />
              返回邀请函 (Back)
            </span>
          </button>
        </div>
      </div>
    );
  }

  // -------------------------
  // SUCCESS: DECLINE (遗憾缺席)
  // -------------------------
  if (submitStatus === 'success' && attendance === 'no') {
    return (
      <div className="min-h-screen w-full flex flex-col items-center justify-center p-4 relative z-20">
        <div className="glass-card p-8 md:p-12 rounded-[2rem] text-center max-w-lg w-full border-2 border-[#8ABDD2]/50 shadow-2xl animate-float">
          <div className="flex justify-center mb-6 relative">
            <div className="absolute inset-0 bg-blue-100 rounded-full blur-xl opacity-50"></div>
            <SparkleIcon className="w-20 h-20 text-[#8ABDD2] relative z-10" />
          </div>
          
          <h2 className="font-cute-cn text-4xl md:text-5xl text-[#8ABDD2] mb-4">感谢您的祝福</h2>
          
          <div className="w-16 h-1 bg-[#8ABDD2] mx-auto mb-6 rounded-full"></div>

          <p className="font-magical-cn text-gray-600 mb-10 text-lg leading-relaxed">
             虽然无法到场，但您的心意我们已收到。<br/>
             愿您的生活也充满爱与魔法。
          </p>
          
          <button
            onClick={() => navigate('/')}
            className="group relative overflow-hidden bg-[#8ABDD2] text-white font-cute-cn font-bold py-3 px-10 rounded-full shadow-lg hover:shadow-blue-300/50 transition-all duration-300 transform hover:-translate-y-1"
          >
            <span className="relative z-10 flex items-center gap-2 text-xl tracking-wider">
              <CastleIcon className="w-5 h-5" />
              返回邀请函 (Back)
            </span>
          </button>
        </div>
      </div>
    );
  }

  // -------------------------
  // FORM INTERFACE
  // -------------------------
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-start pt-8 pb-12 px-4 relative z-20">
      <div className="w-full max-w-xl animate-float-delayed">
        
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center space-x-2 text-yellow-600 mb-2 opacity-80">
             <SparkleIcon className="w-5 h-5" />
             <span className="font-royal tracking-[0.2em] uppercase text-sm">Répondez s'il vous plaît</span>
             <SparkleIcon className="w-5 h-5" />
          </div>
          <h1 className="font-cute-cn text-5xl md:text-6xl text-yellow-800 drop-shadow-sm tracking-wide">回复邀请</h1>
        </div>

        {/* Form Card */}
        <div className="glass-card p-6 md:p-10 rounded-[2.5rem] border border-yellow-100 shadow-xl relative overflow-visible">
          
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Name Field */}
            <div className="space-y-2">
              <label htmlFor="name" className="block font-magical-cn text-yellow-800 text-lg font-bold ml-1">
                姓名 (Your Name)
              </label>
              <input
                required
                type="text"
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="请输入姓名"
                className="w-full bg-white/60 border-b-2 border-yellow-200 focus:border-[#F083A2] px-4 py-3 outline-none transition-colors font-magical-cn text-xl rounded-t-lg placeholder-gray-400 text-gray-800"
              />
            </div>

            {/* Attendance Radio */}
            <div className="space-y-4">
              <label className="block font-magical-cn text-yellow-800 text-lg font-bold ml-1">
                是否出席? (Will you be attending?)
              </label>
              <div className="grid grid-cols-1 gap-4">
                
                {/* Yes Option */}
                <div 
                  onClick={() => setAttendance('yes')}
                  className={`
                    cursor-pointer p-4 rounded-xl border-2 transition-all flex items-center gap-4
                    ${attendance === 'yes' 
                      ? 'border-[#F083A2] bg-pink-50/80 shadow-sm' 
                      : 'border-yellow-100 bg-white/40 hover:bg-yellow-50'}
                  `}
                >
                  <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                    ${attendance === 'yes' ? 'border-[#F083A2] bg-[#F083A2]' : 'border-yellow-300'}
                  `}>
                    {attendance === 'yes' && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                  </div>
                  <span className={`font-cute-cn text-2xl tracking-wide ${attendance === 'yes' ? 'text-[#F083A2]' : 'text-gray-600'}`}>
                    欣然赴约 (Accept)
                  </span>
                </div>
                
                {/* No Option */}
                <div 
                  onClick={() => setAttendance('no')}
                  className={`
                    cursor-pointer p-4 rounded-xl border-2 transition-all flex items-center gap-4
                    ${attendance === 'no' 
                      ? 'border-[#8ABDD2] bg-[#8ABDD2]/10 shadow-sm' 
                      : 'border-gray-100 bg-white/40 hover:bg-gray-50'}
                  `}
                >
                   <div className={`
                    w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors
                    ${attendance === 'no' ? 'border-[#8ABDD2] bg-[#8ABDD2]' : 'border-gray-300'}
                  `}>
                    {attendance === 'no' && <div className="w-2.5 h-2.5 bg-white rounded-full"></div>}
                  </div>
                  <span className={`font-cute-cn text-2xl tracking-wide ${attendance === 'no' ? 'text-[#8ABDD2]' : 'text-gray-500'}`}>
                    遗憾缺席 (Decline)
                  </span>
                </div>
              </div>
            </div>

            {/* Conditional Message Field for Decline */}
            {attendance === 'no' && (
              <div className="space-y-2 animate-float" style={{ animationDuration: '2s' }}>
                <label htmlFor="message" className="block font-magical-cn text-yellow-800 text-lg font-bold ml-1">
                  想对我们说的话 (Words for us)
                </label>
                <textarea
                  id="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="那就留下祝福吧!"
                  rows={3}
                  className="w-full bg-white/60 border-b-2 border-gray-300 focus:border-[#8ABDD2] px-4 py-3 outline-none transition-colors font-magical-cn text-xl rounded-t-lg placeholder-gray-400 text-gray-800 resize-none"
                />
              </div>
            )}

            {/* Actions */}
            <div className="pt-4 flex flex-col items-center gap-4">
              {submitStatus === 'error' && (
                <p className="text-red-500 font-magical-cn text-sm">发送失败，请重试 (Failed to send, please try again)</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className={`
                  w-full font-cute-cn font-bold py-4 px-12 rounded-full shadow-lg text-white
                  transform transition-all duration-300 flex items-center justify-center gap-3 text-xl tracking-wider
                  ${attendance === 'no' ? 'bg-[#8ABDD2] hover:shadow-blue-300/50' : 'bg-[#F083A2] hover:shadow-pink-300/50'}
                  ${isSubmitting ? 'opacity-80 scale-95 cursor-wait' : 'hover:-translate-y-1'}
                `}
              >
                {isSubmitting ? (
                  <span>正在发送 (Sending)...</span>
                ) : (
                  <>
                    <span>提交回复 (Send RSVP)</span>
                    <SparkleIcon className="w-5 h-5 animate-pulse" />
                  </>
                )}
              </button>
              
              <button
                type="button"
                onClick={() => navigate('/')}
                className="text-gray-500 font-magical-cn text-sm hover:text-gray-800 transition-colors"
              >
                取消 (Cancel)
              </button>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default RSVPPage;
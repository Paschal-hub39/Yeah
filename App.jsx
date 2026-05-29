import React from 'react';
import { 
  ArrowLeft, 
  Video, 
  Phone, 
  MoreVertical, 
  Smile, 
  Paperclip, 
  Camera, 
  Mic, 
  CheckCheck 
} from 'lucide-react';

// Mocked asset URLs matching the image content
const ASSETS = {
  avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80",
  memeReaction: "https://i.ibb.co/V9Xm8Yn/meme-guy.jpg", // Replace with actual side-eye meme link
  stickerLeftEye: "https://i.ibb.co/8mXfG7X/eye-left.png",
  stickerRightEye: "https://i.ibb.co/8mXfG7X/eye-left.png", 
  stickerLeftNose: "https://i.ibb.co/Hq6Ndfb/nose-left.png",
  stickerRightNose: "https://i.ibb.co/Hq6Ndfb/nose-left.png",
  stickerLeftTeeth: "https://i.ibb.co/jWyGv4S/teeth-left.png",
  stickerRightTeeth: "https://i.ibb.co/jWyGv4S/teeth-left.png",
};

export default function WhatsAppChat() {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-[#0b141a] text-[#e9edef] font-sans select-none">
      
      {/* --- HEADER --- */}
      <header className="flex items-center justify-between bg-[#202c33] px-3 py-2 shrink-0 border-b border-[#222d34]">
        <div className="flex items-center gap-2">
          <ArrowLeft className="w-6 h-6 text-[#aebac1] cursor-pointer" />
          <div className="relative w-10 h-10">
            <img 
              src={ASSETS.avatar} 
              alt="Profile" 
              className="w-full h-full rounded-full object-cover"
            />
          </div>
          <div className="ml-1">
            <h1 className="text-[16px] font-medium text-[#e9edef] tracking-wide font-serif">
              STECCIE
            </h1>
          </div>
        </div>
        
        <div className="flex items-center gap-6 text-[#aebac1]">
          <Video className="w-[22px] h-[22px] cursor-pointer" />
          <Phone className="w-[20px] h-[20px] cursor-pointer" />
          <MoreVertical className="w-[20px] h-[20px] cursor-pointer" />
        </div>
      </header>

      {/* --- CHAT BODY --- */}
      <main className="flex-1 overflow-y-auto px-4 py-3 space-y-4 bg-[#0b141a] custom-scrollbar">
        
        {/* Steccie's Incoming Messages Row */}
        <div className="flex items-start gap-2 max-w-[85%]">
          {/* Left Stickman Text/Meme bubble */}
          <div className="flex flex-col gap-1">
            <div className="bg-[#202c33] rounded-2xl rounded-tl-none p-2 relative shadow-md">
              <div className="text-center text-sm font-serif italic text-pink-200 mb-1 px-2">
                My Daddy is my life 🥹❤️❤️
              </div>
              <div className="w-28 h-24 flex items-center justify-center bg-transparent border border-dashed border-gray-600 rounded">
                {/* Simulated stickman flipping off meme */}
                <span className="text-2xl">🖕(•_•)🖕</span>
              </div>
              <span className="block text-[10px] text-[#8696a0] text-right mt-1">11:54 AM</span>
            </div>
          </div>

          {/* Right Reaction Image bubble */}
          <div className="bg-[#202c33] rounded-2xl p-1 shadow-md self-end">
            <img 
              src={ASSETS.memeReaction} 
              alt="Shocked face meme" 
              className="w-36 h-36 rounded-xl object-cover"
            />
            <span className="block text-[10px] text-[#8696a0] text-right mt-1 pr-1">11:54 AM</span>
          </div>
        </div>

        {/* --- Outgoing Sticker Spam (Your Sent Messages) --- */}
        <div className="flex flex-col items-end gap-3 w-full">
          
          {/* Row 1: The Eyes */}
          <div className="flex gap-4 justify-end w-full">
            <StickerBubble src={ASSETS.stickerLeftEye} time="12:00 PM" />
            <StickerBubble src={ASSETS.stickerRightEye} time="12:00 PM" />
          </div>

          {/* Row 2: The Nose */}
          <div className="flex gap-4 justify-end w-full">
            <StickerBubble src={ASSETS.stickerLeftNose} time="12:00 PM" flip />
            <StickerBubble src={ASSETS.stickerRightNose} time="12:00 PM" />
          </div>

          {/* Row 3: The Teeth */}
          <div className="flex gap-4 justify-end w-full">
            <StickerBubble src={ASSETS.stickerLeftTeeth} time="12:00 PM" />
            <StickerBubble src={ASSETS.stickerRightTeeth} time="12:00 PM" />
          </div>

        </div>
      </main>

      {/* --- FOOTER INPUT --- */}
      <footer className="bg-[#202c33] p-2 flex items-center gap-2 shrink-0">
        <div className="flex-1 bg-[#2a3942] rounded-xl flex items-center px-3 py-2.5 gap-3">
          <Smile className="w-6 h-6 text-[#8696a0] cursor-pointer" />
          <Paperclip className="w-5 h-5 text-[#8696a0] rotate-45 cursor-pointer" />
          <input 
            type="text" 
            placeholder="Message" 
            className="bg-transparent flex-1 outline-none text-[#e9edef] placeholder-[#8696a0] text-sm"
          />
          <Camera className="w-6 h-6 text-[#8696a0] cursor-pointer" />
        </div>
        
        <button className="bg-[#00a884] p-3 rounded-full flex items-center justify-center shadow-md active:scale-95 transition-transform">
          <Mic className="w-5 h-5 text-[#111b21]" />
        </button>
      </footer>

    </div>
  );
}

{/* --- HELPER STICKER COMPONENT --- */}
function StickerBubble({ src, time, flip = false }) {
  return (
    <div className="relative flex flex-col items-end group max-w-[45%]">
      <div className="relative rounded-xl overflow-hidden bg-transparent">
        <img 
          src={src} 
          alt="Sticker segment" 
          className={`w-32 h-32 object-contain ${flip ? 'scale-x-[-1]' : ''}`}
        />
      </div>
      {/* Custom WhatsApp style timestamp badge overlaid or below transparent stickers */}
      <div className="flex items-center gap-1 bg-[#111b21]/60 px-1.5 py-0.5 rounded-md mt-1 self-center">
        <span className="text-[10px] text-[#8696a0]">{time}</span>
        <CheckCheck className="w-3.5 h-3.5 text-[#53bdeb]" />
      </div>
    </div>
  );
}

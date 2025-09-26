import { Button } from './ui/button';
import { MessageCircle, Phone } from 'lucide-react';

export default function ContactButtons() {
  return (
    <div className="fixed bottom-24 right-6 flex flex-col space-y-3 z-40">
      {/* Zalo Button */}
      <Button
        className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-400 to-blue-500 hover:from-blue-500 hover:to-blue-600 shadow-2xl p-0 group relative"
        onClick={() => window.open('https://zalo.me/0123456789', '_blank')}
      >
        <div className="relative">
          <MessageCircle className="h-7 w-7 text-white" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
        </div>
        
        {/* Tooltip */}
        <div className="absolute right-full mr-3 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Liên hệ qua Zalo
          <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-black rotate-45"></div>
        </div>
      </Button>

      {/* Facebook Button */}
      <Button
        className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 shadow-2xl p-0 group relative"
        onClick={() => window.open('https://m.me/minhnhatmusic', '_blank')}
      >
        <div className="relative">
          <svg className="h-7 w-7 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 0C5.37 0 0 4.97 0 11.11c0 3.5 1.74 6.62 4.47 8.65V24l4.09-2.24c1.09.3 2.24.46 3.44.46 6.63 0 12-4.97 12-11.11S18.63 0 12 0zm1.2 14.93L11.53 13l-2.67 1.93L6.19 12l2.67-1.93L10.53 12l2.67-1.93L15.87 12l-2.67 1.93z"/>
          </svg>
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
        </div>
        
        {/* Tooltip */}
        <div className="absolute right-full mr-3 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Liên hệ qua Facebook
          <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-black rotate-45"></div>
        </div>
      </Button>

      {/* Phone Button */}
      <Button
        className="w-14 h-14 rounded-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 shadow-2xl p-0 group relative"
        onClick={() => window.open('tel:0123456789', '_self')}
      >
        <div className="relative">
          <Phone className="h-7 w-7 text-white" />
          <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
        </div>
        
        {/* Tooltip */}
        <div className="absolute right-full mr-3 bg-black text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
          Gọi điện tư vấn
          <div className="absolute top-1/2 -right-1 transform -translate-y-1/2 w-2 h-2 bg-black rotate-45"></div>
        </div>
      </Button>
    </div>
  );
}
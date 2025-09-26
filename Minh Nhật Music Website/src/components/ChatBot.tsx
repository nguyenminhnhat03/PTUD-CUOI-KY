import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader } from './ui/card';
import { Badge } from './ui/badge';
import { Bot, Send, X, MessageCircle, Zap, Calendar, BookOpen, User } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  isBot: boolean;
  timestamp: Date;
  type?: 'text' | 'course-suggestion' | 'schedule-reminder';
  data?: any;
}

const initialMessages: Message[] = [
  {
    id: '1',
    text: 'Xin chào! Tôi là trợ lý AI của Minh Nhật Music. Tôi có thể giúp bạn:',
    isBot: true,
    timestamp: new Date(),
    type: 'text'
  },
  {
    id: '2',
    text: '🎯 Tư vấn chọn khóa học phù hợp\n📅 Nhắc nhở lịch học\n💡 Đưa ra gợi ý luyện tập\n❓ Trả lời thắc mắc về học phí, giảng viên',
    isBot: true,
    timestamp: new Date(),
    type: 'text'
  }
];

const quickQuestions = [
  'Tôi muốn học guitar',
  'Khóa học nào phù hợp với người mới?',
  'Học phí bao nhiêu?',
  'Có thể học online không?',
  'Lịch học như thế nào?',
  'Giảng viên có kinh nghiệm không?'
];

const botResponses: { [key: string]: string } = {
  'guitar': 'Tuyệt vời! Chúng tôi có 2 khóa Guitar:\n\n🎸 Guitar cơ bản (3 tháng): 1.200.000đ\n- Dành cho người mới bắt đầu\n- Học các hợp âm cơ bản\n- Chơi được 10+ bài hát\n\n🎸 Guitar nâng cao (6 tháng): 2.000.000đ\n- Fingerpicking chuyên sâu\n- Lead guitar và solo\n- Improvisation\n\nBạn muốn tìm hiểu khóa nào?',
  
  'người mới': 'Dành cho người mới bắt đầu, tôi khuyên bạn các khóa cơ bản:\n\n🎯 Guitar cơ bản: Dễ học, hiệu quả nhanh\n🎯 Piano nhập môn: Nền tảng vững chắc\n🎯 Thanh nhạc sơ cấp: Phát triển giọng hát\n\nTất cả đều có giảng viên kinh nghiệm và lộ trình từ A-Z. Bạn quan tâm nhạc cụ nào nhất?',
  
  'học phí': 'Học phí của chúng tôi rất cạnh tranh:\n\n💰 Thanh nhạc sơ cấp: 1.000.000đ (2 tháng)\n💰 Guitar cơ bản: 1.200.000đ (3 tháng)\n💰 Piano nhập môn: 1.500.000đ (4 tháng)\n💰 Guitar nâng cao: 2.000.000đ (6 tháng)\n💰 Sáng tác nhạc: 3.000.000đ (8 tháng)\n\n🎁 Ưu đãi hiện tại: Giảm 20% cho học viên đăng ký trong tháng này!',
  
  'online': 'Có! Chúng tôi hỗ trợ 3 hình thức học:\n\n💻 Online: Học qua Zoom, tương tác trực tiếp\n🏠 Offline: Tại studio với đầy đủ thiết bị\n🔄 Hybrid: Kết hợp cả online và offline\n\nTất cả khóa học đều có video bài giảng để xem lại. Bạn thích hình thức nào?',
  
  'lịch học': 'Lịch học rất linh hoạt:\n\n📅 Buổi tối: 18:00-21:30 (Thứ 2-7)\n📅 Cuối tuần: 9:00-17:00 (Thứ 7, CN)\n📅 Có thể sắp xếp lịch riêng theo yêu cầu\n\nMỗi buổi học 1.5 tiếng, 2-3 buổi/tuần tùy khóa học. Tôi sẽ nhắc bạn trước mỗi buổi học!',
  
  'giảng viên': 'Đội ngũ giảng viên của chúng tôi rất xuất sắc:\n\n👨‍🏫 15+ năm kinh nghiệm trung bình\n🏆 Có bằng cấp quốc tế (Berklee, Juilliard...)\n🎭 Kinh nghiệm biểu diễn chuyên nghiệp\n⭐ Đánh giá 4.8-5.0 sao từ học viên\n\nBạn có thể xem chi tiết từng giảng viên trên website!'
};

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const generateBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();
    
    for (const [key, response] of Object.entries(botResponses)) {
      if (lowerMessage.includes(key)) {
        return response;
      }
    }

    // Default responses
    const defaultResponses = [
      'Cảm ơn bạn đã quan tâm! Để được tư vấn chi tiết hơn, bạn có thể:\n\n📞 Gọi hotline: 0123.456.789\n💬 Chat Zalo/Facebook\n📧 Email: info@minhnhatmusic.com\n\nHoặc để lại thông tin, chúng tôi sẽ liên hệ lại!',
      'Tôi hiểu bạn muốn tìm hiểu thêm. Hãy thử hỏi về:\n- Khóa học cụ thể\n- Học phí\n- Lịch học\n- Giảng viên\n\nHoặc liên hệ trực tiếp để được tư vấn 1-1!',
      'Câu hỏi rất hay! Để có thông tin chính xác nhất, tôi khuyên bạn nên liên hệ trực tiếp với tư vấn viên qua Zalo hoặc Facebook. Họ sẽ tư vấn chi tiết theo nhu cầu của bạn!'
    ];
    
    return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
  };

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMessage: Message = {
      id: Date.now().toString(),
      text: text,
      isBot: false,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot thinking time
    setTimeout(() => {
      const botResponse = generateBotResponse(text);
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: botResponse,
        isBot: true,
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botMessage]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleQuickQuestion = (question: string) => {
    sendMessage(question);
  };

  return (
    <>
      {/* Floating Chat Button */}
      {!isOpen && (
        <Button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 shadow-2xl z-50 p-0 group"
        >
          <div className="relative">
            <Bot className="h-8 w-8 text-white" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
          </div>
        </Button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <Card className="fixed bottom-6 right-6 w-96 h-[500px] bg-gray-900 border-blue-500/30 shadow-2xl z-50 flex flex-col">
          {/* Header */}
          <CardHeader className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-4 rounded-t-lg flex flex-row items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <Bot className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg">Trợ lý AI</h3>
                <p className="text-xs opacity-90">Minh Nhật Music</p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 p-1"
            >
              <X className="h-5 w-5" />
            </Button>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 p-4 overflow-y-auto space-y-4 bg-gray-800">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.isBot
                      ? 'bg-blue-500/20 text-blue-100 border border-blue-500/30'
                      : 'bg-gray-700 text-gray-100'
                  }`}
                >
                  {message.isBot && (
                    <div className="flex items-center space-x-2 mb-1">
                      <Bot className="h-4 w-4 text-blue-400" />
                      <span className="text-xs text-blue-400">AI Assistant</span>
                    </div>
                  )}
                  <p className="text-sm whitespace-pre-line">{message.text}</p>
                  <span className="text-xs opacity-60 mt-1 block">
                    {message.timestamp.toLocaleTimeString('vi-VN', { 
                      hour: '2-digit', 
                      minute: '2-digit' 
                    })}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-blue-500/20 text-blue-100 border border-blue-500/30 p-3 rounded-2xl">
                  <div className="flex items-center space-x-2">
                    <Bot className="h-4 w-4 text-blue-400" />
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Quick Questions */}
            {messages.length <= 2 && (
              <div className="space-y-2">
                <p className="text-xs text-gray-400 text-center">Câu hỏi thường gặp:</p>
                <div className="grid grid-cols-1 gap-2">
                  {quickQuestions.map((question, index) => (
                    <Button
                      key={index}
                      variant="outline"
                      size="sm"
                      onClick={() => handleQuickQuestion(question)}
                      className="text-xs border-blue-500/30 text-blue-300 hover:bg-blue-500/20 justify-start"
                    >
                      {question}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </CardContent>

          {/* Input */}
          <div className="p-4 bg-gray-900 border-t border-gray-700">
            <div className="flex space-x-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && sendMessage(inputValue)}
                placeholder="Nhập tin nhắn..."
                className="bg-gray-800 border-gray-600 text-white placeholder-gray-400"
              />
              <Button
                onClick={() => sendMessage(inputValue)}
                className="bg-blue-500 hover:bg-blue-600 p-2"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-gray-500 mt-2 text-center">
              Powered by AI • Minh Nhật Music
            </p>
          </div>
        </Card>
      )}
    </>
  );
}
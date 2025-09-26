import { Button } from './ui/button';
import { Input } from './ui/input';
import { Music, MapPin, Phone, Mail, Clock, Facebook, Instagram, Youtube, Send } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black border-t border-yellow-400/20">
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
              <div className="p-2 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg">
                <Music className="h-6 w-6 text-black" />
              </div>
              <div>
                <h3 className="text-xl text-white">Minh Nhật Music</h3>
                <p className="text-xs text-yellow-400">Học nhạc từ cơ bản đến nâng cao</p>
              </div>
            </div>
            
            <p className="text-gray-400 leading-relaxed">
              Học viện âm nhạc hàng đầu Việt Nam với đội ngũ giảng viên chuyên nghiệp, 
              cơ sở vật chất hiện đại và phương pháp giảng dạy tiên tiến.
            </p>
            
            <div className="flex space-x-4">
              <Button 
                size="sm" 
                className="bg-blue-600 hover:bg-blue-700 p-2"
                onClick={() => window.open('https://facebook.com/minhnhatmusic', '_blank')}
              >
                <Facebook className="h-4 w-4" />
              </Button>
              <Button 
                size="sm" 
                className="bg-pink-600 hover:bg-pink-700 p-2"
                onClick={() => window.open('https://instagram.com/minhnhatmusic', '_blank')}
              >
                <Instagram className="h-4 w-4" />
              </Button>
              <Button 
                size="sm" 
                className="bg-red-600 hover:bg-red-700 p-2"
                onClick={() => window.open('https://youtube.com/minhnhatmusic', '_blank')}
              >
                <Youtube className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-6">
            <h4 className="text-white text-lg border-l-4 border-yellow-400 pl-3">Liên kết nhanh</h4>
            <div className="space-y-3">
              {[
                { name: 'Trang chủ', href: '#home' },
                { name: 'Khóa học', href: '#courses' },
                { name: 'Giảng viên', href: '#instructors' },
                { name: 'Lịch học', href: '#schedule' },
                { name: 'Tin tức', href: '#news' },
                { name: 'Liên hệ', href: '#contact' }
              ].map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="block text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

          {/* Courses */}
          <div className="space-y-6">
            <h4 className="text-white text-lg border-l-4 border-yellow-400 pl-3">Khóa học phổ biến</h4>
            <div className="space-y-3">
              {[
                'Guitar cơ bản',
                'Piano nhập môn',
                'Thanh nhạc sơ cấp',
                'Guitar nâng cao',
                'Piano đệm hát',
                'Sáng tác nhạc'
              ].map((course) => (
                <a
                  key={course}
                  href="#courses"
                  className="block text-gray-400 hover:text-yellow-400 transition-colors duration-300"
                >
                  {course}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Info & Newsletter */}
          <div className="space-y-6">
            <h4 className="text-white text-lg border-l-4 border-yellow-400 pl-3">Thông tin liên hệ</h4>
            
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div>
                  <p className="text-gray-300 text-sm">
                    123 Đường Âm Nhạc, Phường Nghệ Thuật<br />
                    Quận 1, TP. Hồ Chí Minh
                  </p>
                </div>
              </div>
              
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-yellow-400" />
                <a href="tel:0123456789" className="text-gray-300 text-sm hover:text-yellow-400 transition-colors">
                  0123.456.789
                </a>
              </div>
              
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-yellow-400" />
                <a href="mailto:info@minhnhatmusic.com" className="text-gray-300 text-sm hover:text-yellow-400 transition-colors">
                  info@minhnhatmusic.com
                </a>
              </div>
              
              <div className="flex items-start space-x-3">
                <Clock className="h-5 w-5 text-yellow-400 mt-0.5" />
                <div className="text-gray-300 text-sm">
                  <p>T2-T6: 8:00 - 21:30</p>
                  <p>T7-CN: 9:00 - 18:00</p>
                </div>
              </div>
            </div>

            {/* Newsletter */}
            <div className="space-y-3">
              <h5 className="text-white">Đăng ký nhận tin</h5>
              <div className="flex space-x-2">
                <Input
                  type="email"
                  placeholder="your@email.com"
                  className="bg-gray-800 border-gray-600 text-white text-sm"
                />
                <Button 
                  size="sm" 
                  className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 px-3"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
              <p className="text-gray-500 text-xs">
                Nhận tin tức mới nhất về khóa học và ưu đãi đặc biệt
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © {currentYear} Minh Nhật Music. Tất cả quyền được bảo lưu.
            </div>
            
            <div className="flex space-x-6 text-sm">
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                Chính sách bảo mật
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                Điều khoản sử dụng
              </a>
              <a href="#" className="text-gray-400 hover:text-yellow-400 transition-colors">
                Chính sách hoàn tiền
              </a>
            </div>
          </div>
        </div>

        {/* Certification Badges */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-center items-center space-y-4 md:space-y-0 md:space-x-8 text-center">
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <div className="w-8 h-8 bg-yellow-400/20 rounded-full flex items-center justify-center">
                <Music className="h-4 w-4 text-yellow-400" />
              </div>
              <span>Được cấp phép bởi Sở GD-ĐT</span>
            </div>
            
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <div className="w-8 h-8 bg-yellow-400/20 rounded-full flex items-center justify-center">
                <Music className="h-4 w-4 text-yellow-400" />
              </div>
              <span>Chứng nhận ISO 9001:2015</span>
            </div>
            
            <div className="flex items-center space-x-2 text-gray-400 text-sm">
              <div className="w-8 h-8 bg-yellow-400/20 rounded-full flex items-center justify-center">
                <Music className="h-4 w-4 text-yellow-400" />
              </div>
              <span>Thành viên hiệp hội âm nhạc VN</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
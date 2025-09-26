import { Button } from './ui/button';
import { Play, Star, Users, Award } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen bg-black flex items-center overflow-hidden">
      {/* Background with overlay */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1685603084426-2fdb03be0931?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWFubyUyMGd1aXRhciUyMG11c2ljJTIwaW5zdHJ1bWVudHN8ZW58MXx8fHwxNzU4NjgyNjc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Musical instruments"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/70 to-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
      </div>

      {/* Floating musical notes decoration */}
      <div className="absolute top-20 left-10 text-yellow-400/20 text-6xl animate-bounce">♪</div>
      <div className="absolute top-32 right-20 text-yellow-400/20 text-4xl animate-bounce" style={{animationDelay: '0.5s'}}>♫</div>
      <div className="absolute bottom-40 left-20 text-yellow-400/20 text-5xl animate-bounce" style={{animationDelay: '1s'}}>♬</div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-2 bg-yellow-400/10 border border-yellow-400/30 rounded-full px-4 py-2">
                <Star className="h-4 w-4 text-yellow-400" />
                <span className="text-yellow-400 text-sm">Học viện âm nhạc hàng đầu Việt Nam</span>
              </div>
              
              <h1 className="text-5xl lg:text-7xl bg-gradient-to-r from-white via-yellow-200 to-yellow-400 bg-clip-text text-transparent leading-tight">
                Minh Nhật<br />
                <span className="text-4xl lg:text-6xl">Music</span>
              </h1>
              
              <p className="text-xl text-gray-300 max-w-lg leading-relaxed">
                Khơi dậy đam mê âm nhạc, nâng tầm tài năng từ những bước đầu cơ bản đến trình độ chuyên nghiệp. 
                Học cùng đội ngũ giảng viên giàu kinh nghiệm.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 text-lg px-8 py-4">
                Bắt đầu học ngay
              </Button>
              <Button size="lg" variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black text-lg px-8 py-4">
                <Play className="mr-2 h-5 w-5" />
                Xem video giới thiệu
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Users className="h-6 w-6 text-yellow-400 mr-2" />
                  <span className="text-3xl text-white">2000+</span>
                </div>
                <p className="text-gray-400 text-sm">Học viên</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Award className="h-6 w-6 text-yellow-400 mr-2" />
                  <span className="text-3xl text-white">50+</span>
                </div>
                <p className="text-gray-400 text-sm">Khóa học</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Star className="h-6 w-6 text-yellow-400 mr-2" />
                  <span className="text-3xl text-white">4.9</span>
                </div>
                <p className="text-gray-400 text-sm">Đánh giá</p>
              </div>
            </div>
          </div>

          {/* Right content - Feature highlights */}
          <div className="space-y-6">
            <div className="bg-white/5 backdrop-blur-sm border border-yellow-400/20 rounded-2xl p-6">
              <h3 className="text-xl text-white mb-4">Tại sao chọn Minh Nhật Music?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-white">Giảng viên chuyên nghiệp</h4>
                    <p className="text-gray-400 text-sm">Đội ngũ giảng viên có bằng cấp quốc tế và kinh nghiệm biểu diễn</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-white">Lộ trình cá nhân hóa</h4>
                    <p className="text-gray-400 text-sm">Chương trình học được thiết kế riêng cho từng học viên</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-white">Cơ sở vật chất hiện đại</h4>
                    <p className="text-gray-400 text-sm">Studio thu âm chuyên nghiệp và nhạc cụ cao cấp</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                  <div>
                    <h4 className="text-white">Học online & offline</h4>
                    <p className="text-gray-400 text-sm">Linh hoạt lựa chọn hình thức học phù hợp</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Card */}
            <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 border border-yellow-400/30 rounded-2xl p-6 text-center">
              <h3 className="text-xl text-white mb-2">Học thử miễn phí</h3>
              <p className="text-gray-300 mb-4">Trải nghiệm 1 buổi học miễn phí trước khi đăng ký</p>
              <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700">
                Đăng ký học thử
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-yellow-400/50 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-yellow-400 rounded-full mt-2 animate-bounce"></div>
        </div>
      </div>
    </section>
  );
}
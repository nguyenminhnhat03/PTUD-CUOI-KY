import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4 bg-gradient-to-r from-white to-yellow-400 bg-clip-text text-transparent">
            Liên Hệ
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Hãy liên hệ với chúng tôi để được tư vấn và bắt đầu hành trình âm nhạc của bạn
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-2xl">Gửi tin nhắn cho chúng tôi</CardTitle>
              <p className="text-gray-400">Chúng tôi sẽ phản hồi trong vòng 24 giờ</p>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="firstName" className="text-white">Họ *</Label>
                  <Input
                    id="firstName"
                    placeholder="Nguyen"
                    className="bg-gray-800 border-gray-600 text-white"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName" className="text-white">Tên *</Label>
                  <Input
                    id="lastName"
                    placeholder="Van A"
                    className="bg-gray-800 border-gray-600 text-white"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="email" className="text-white">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="your@email.com"
                  className="bg-gray-800 border-gray-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone" className="text-white">Số điện thoại</Label>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="0123 456 789"
                  className="bg-gray-800 border-gray-600 text-white"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="course" className="text-white">Khóa học quan tâm</Label>
                <select 
                  id="course"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-600 rounded-md text-white focus:outline-none focus:border-yellow-400"
                >
                  <option value="">Chọn khóa học</option>
                  <option value="guitar-basic">Guitar cơ bản</option>
                  <option value="piano-basic">Piano nhập môn</option>
                  <option value="vocal-basic">Thanh nhạc sơ cấp</option>
                  <option value="guitar-advanced">Guitar nâng cao</option>
                  <option value="piano-advanced">Piano đệm hát</option>
                  <option value="composition">Sáng tác nhạc</option>
                  <option value="other">Khác</option>
                </select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="message" className="text-white">Tin nhắn *</Label>
                <Textarea
                  id="message"
                  placeholder="Hãy chia sẻ mục tiêu học nhạc của bạn và những câu hỏi bạn muốn tư vấn..."
                  rows={5}
                  className="bg-gray-800 border-gray-600 text-white"
                />
              </div>

              <Button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700">
                <Send className="mr-2 h-4 w-4" />
                Gửi tin nhắn
              </Button>

              <p className="text-sm text-gray-400 text-center">
                Hoặc liên hệ trực tiếp qua các kênh bên dưới để được tư vấn nhanh hơn
              </p>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <div className="space-y-8">
            {/* Contact Methods */}
            <div className="grid gap-6">
              <Card className="bg-gray-800/50 border-gray-700 hover:border-yellow-400/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg flex items-center justify-center">
                      <MapPin className="h-6 w-6 text-black" />
                    </div>
                    <div>
                      <h3 className="text-white text-lg mb-2">Địa chỉ</h3>
                      <p className="text-gray-300">
                        123 Đường Âm Nhạc, Phường Nghệ Thuật<br />
                        Quận 1, TP. Hồ Chí Minh
                      </p>
                      <Button 
                        variant="link" 
                        className="text-yellow-400 hover:text-yellow-300 p-0 h-auto mt-2"
                        onClick={() => window.open('https://maps.google.com', '_blank')}
                      >
                        Xem trên Google Maps →
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700 hover:border-yellow-400/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 rounded-lg flex items-center justify-center">
                      <Phone className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white text-lg mb-2">Hotline</h3>
                      <p className="text-gray-300">
                        <a href="tel:0123456789" className="hover:text-yellow-400 transition-colors">
                          0123.456.789
                        </a>
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        Tư vấn miễn phí 24/7
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700 hover:border-yellow-400/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg flex items-center justify-center">
                      <Mail className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white text-lg mb-2">Email</h3>
                      <p className="text-gray-300">
                        <a href="mailto:info@minhnhatmusic.com" className="hover:text-yellow-400 transition-colors">
                          info@minhnhatmusic.com
                        </a>
                      </p>
                      <p className="text-sm text-gray-400 mt-1">
                        Phản hồi trong 2-4 giờ
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700 hover:border-yellow-400/50 transition-colors">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 rounded-lg flex items-center justify-center">
                      <MessageCircle className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="text-white text-lg mb-2">Chat trực tuyến</h3>
                      <div className="space-y-2">
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-blue-500 text-blue-400 hover:bg-blue-500 hover:text-white"
                          onClick={() => window.open('https://zalo.me/0123456789', '_blank')}
                        >
                          Chat qua Zalo
                        </Button>
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="border-blue-600 text-blue-500 hover:bg-blue-600 hover:text-white ml-2"
                          onClick={() => window.open('https://m.me/minhnhatmusic', '_blank')}
                        >
                          Chat qua Messenger
                        </Button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Opening Hours */}
            <Card className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 border border-yellow-400/30">
              <CardHeader>
                <CardTitle className="text-white flex items-center">
                  <Clock className="h-5 w-5 text-yellow-400 mr-2" />
                  Giờ hoạt động
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Thứ 2 - Thứ 6</span>
                  <span className="text-white">8:00 - 21:30</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Thứ 7 - Chủ nhật</span>
                  <span className="text-white">9:00 - 18:00</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-gray-300">Tư vấn online</span>
                  <span className="text-yellow-400">24/7</span>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Đăng ký nhanh</CardTitle>
                <p className="text-gray-400">Bắt đầu ngay hôm nay với ưu đãi đặc biệt</p>
              </CardHeader>
              <CardContent className="space-y-4">
                <Button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700">
                  Đăng ký học thử miễn phí
                </Button>
                <Button 
                  variant="outline" 
                  className="w-full border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
                >
                  Tải brochure khóa học
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Map Section */}
        <div className="mt-16">
          <Card className="bg-gray-800/50 border-gray-700 overflow-hidden">
            <CardHeader>
              <CardTitle className="text-white">Vị trí trường học</CardTitle>
              <p className="text-gray-400">123 Đường Âm Nhạc, Phường Nghệ Thuật, Quận 1, TP. Hồ Chí Minh</p>
            </CardHeader>
            <CardContent className="p-0">
              <div className="w-full h-96 bg-gray-700 flex items-center justify-center">
                <div className="text-center text-gray-400">
                  <MapPin className="h-16 w-16 mx-auto mb-4 text-yellow-400" />
                  <p className="text-lg">Bản đồ Google Maps</p>
                  <p className="text-sm">Tích hợp bản đồ tương tác</p>
                  <Button 
                    className="mt-4 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                    onClick={() => window.open('https://maps.google.com', '_blank')}
                  >
                    Mở trong Google Maps
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
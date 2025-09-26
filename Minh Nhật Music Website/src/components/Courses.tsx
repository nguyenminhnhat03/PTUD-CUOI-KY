import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Clock, Users, Star, Play, BookOpen, Award, Filter } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Course {
  id: string;
  title: string;
  level: 'basic' | 'intermediate' | 'advanced';
  instrument: string;
  price: number;
  originalPrice?: number;
  duration: string;
  students: number;
  rating: number;
  instructor: string;
  image: string;
  description: string;
  objectives: string[];
  schedule: string;
  format: 'offline' | 'online' | 'hybrid';
}

interface CoursesProps {
  onCourseRegister?: () => void;
}

const courses: Course[] = [
  {
    id: '1',
    title: 'Guitar cơ bản',
    level: 'basic',
    instrument: 'Guitar',
    price: 1200000,
    originalPrice: 1500000,
    duration: '3 tháng',
    students: 245,
    rating: 4.8,
    instructor: 'Thầy Minh Tuấn',
    image: 'https://images.unsplash.com/photo-1685603084426-2fdb03be0931?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWFubyUyMGd1aXRhciUyMG11c2ljJTIwaW5zdHJ1bWVudHN8ZW58MXx8fHwxNzU4NjgyNjc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Khóa học guitar cơ bản dành cho người mới bắt đầu, từ cách cầm đàn đến chơi được những bài hát đầu tiên.',
    objectives: ['Học cách cầm đàn và tư thế đúng', 'Nắm vững các hợp âm cơ bản', 'Chơi được 10+ bài hát phổ biến', 'Hiểu về rhythm và strumming patterns'],
    schedule: 'Thứ 2, 4, 6 - 19:00-20:30',
    format: 'hybrid'
  },
  {
    id: '2',
    title: 'Piano nhập môn',
    level: 'basic',
    instrument: 'Piano',
    price: 1500000,
    duration: '4 tháng',
    students: 189,
    rating: 4.9,
    instructor: 'Cô Thanh Hương',
    image: 'https://images.unsplash.com/photo-1636581563713-5ead3fb53a80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHRlYWNoZXIlMjBzdHVkZW50JTIwbGVzc29ufGVufDF8fHx8MTc1ODY4MjY3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Khởi đầu hành trình piano với những kỹ thuật cơ bản và các bài hát kinh điển.',
    objectives: ['Tư thế ngồi và vị trí tay chuẩn', 'Đọc nốt nhạc cơ bản', 'Chơi các scale và arpeggio', 'Biểu diễn các bài hát cổ điển'],
    schedule: 'Thứ 3, 5, 7 - 18:00-19:30',
    format: 'offline'
  },
  {
    id: '3',
    title: 'Thanh nhạc sơ cấp',
    level: 'basic',
    instrument: 'Vocal',
    price: 1000000,
    duration: '2 tháng',
    students: 156,
    rating: 4.7,
    instructor: 'Thầy Đức Minh',
    image: 'https://images.unsplash.com/photo-1700087209989-5a83d1a7c484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGNvbmNlcnQlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NTg2MTk2NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Khám phá giọng hát của bạn với những kỹ thuật thanh nhạc cơ bản.',
    objectives: ['Kỹ thuật thở đúng cách', 'Phát âm rõ ràng', 'Điều khiển âm sắc', 'Hát được các bài dân ca'],
    schedule: 'Chủ nhật - 9:00-11:00',
    format: 'online'
  },
  {
    id: '4',
    title: 'Guitar nâng cao',
    level: 'intermediate',
    instrument: 'Guitar',
    price: 2000000,
    duration: '6 tháng',
    students: 98,
    rating: 4.9,
    instructor: 'Thầy Hoàng Nam',
    image: 'https://images.unsplash.com/photo-1674319836004-f9cb376147c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMHJlY29yZGluZ3xlbnwxfHx8fDE3NTg1ODg3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Nâng cao kỹ thuật guitar với fingerpicking, lead guitar và improvisation.',
    objectives: ['Kỹ thuật fingerpicking chuyên sâu', 'Lead guitar và solo', 'Improvisation cơ bản', 'Chơi các thể loại nhạc khác nhau'],
    schedule: 'Thứ 2, 4, 6 - 20:00-21:30',
    format: 'hybrid'
  },
  {
    id: '5',
    title: 'Piano đệm hát',
    level: 'intermediate',
    instrument: 'Piano',
    price: 1800000,
    duration: '5 tháng',
    students: 87,
    rating: 4.8,
    instructor: 'Cô Minh Châu',
    image: 'https://images.unsplash.com/photo-1676201452204-fdeeec78221a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW9saW4lMjBjbGFzc2ljYWwlMjBtdXNpY3xlbnwxfHx8fDE3NTg2NDU4MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Học cách đệm piano cho các bài hát pop, ballad và jazz.',
    objectives: ['Các pattern đệm phổ biến', 'Chuyển tone thành thạo', 'Kết hợp hát và đệm', 'Sáng tác đệm cho bài hát'],
    schedule: 'Thứ 3, 5 - 19:30-21:00',
    format: 'offline'
  },
  {
    id: '6',
    title: 'Sáng tác nhạc',
    level: 'advanced',
    instrument: 'Composition',
    price: 3000000,
    duration: '8 tháng',
    students: 45,
    rating: 5.0,
    instructor: 'Thầy Quang Dũng',
    image: 'https://images.unsplash.com/photo-1674319836004-f9cb376147c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMHJlY29yZGluZ3xlbnwxfHx8fDE3NTg1ODg3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    description: 'Khóa học sáng tác chuyên sâu từ melody đến arrangement hoàn chỉnh.',
    objectives: ['Lý thuyết âm nhạc nâng cao', 'Sáng tác melody và harmony', 'Arrangement và orchestration', 'Sản xuất demo chuyên nghiệp'],
    schedule: 'Thứ 7 - 14:00-17:00',
    format: 'offline'
  }
];

export default function Courses({ onCourseRegister }: CoursesProps) {
  const [selectedLevel, setSelectedLevel] = useState<string>('all');
  const [selectedInstrument, setSelectedInstrument] = useState<string>('all');

  const filteredCourses = courses.filter(course => {
    const levelMatch = selectedLevel === 'all' || course.level === selectedLevel;
    const instrumentMatch = selectedInstrument === 'all' || course.instrument === selectedInstrument;
    return levelMatch && instrumentMatch;
  });

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('vi-VN', {
      style: 'currency',
      currency: 'VND'
    }).format(price);
  };

  const getLevelColor = (level: string) => {
    switch (level) {
      case 'basic': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'intermediate': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      case 'advanced': return 'bg-red-500/20 text-red-400 border-red-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getLevelText = (level: string) => {
    switch (level) {
      case 'basic': return 'Cơ bản';
      case 'intermediate': return 'Trung cấp';
      case 'advanced': return 'Nâng cao';
      default: return level;
    }
  };

  return (
    <section id="courses" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4 bg-gradient-to-r from-white to-yellow-400 bg-clip-text text-transparent">
            Khóa Học Đa Dạng
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Từ cơ bản đến nâng cao, chúng tôi có đầy đủ các khóa học phù hợp với mọi trình độ và mục tiêu của bạn
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap gap-4 mb-12 justify-center">
          <div className="flex items-center space-x-2">
            <Filter className="h-5 w-5 text-yellow-400" />
            <span className="text-white">Lọc theo:</span>
          </div>
          
          <Tabs value={selectedLevel} onValueChange={setSelectedLevel} className="w-auto">
            <TabsList className="bg-gray-800 border border-yellow-400/20">
              <TabsTrigger value="all" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">Tất cả</TabsTrigger>
              <TabsTrigger value="basic" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">Cơ bản</TabsTrigger>
              <TabsTrigger value="intermediate" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">Trung cấp</TabsTrigger>
              <TabsTrigger value="advanced" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">Nâng cao</TabsTrigger>
            </TabsList>
          </Tabs>

          <Tabs value={selectedInstrument} onValueChange={setSelectedInstrument} className="w-auto">
            <TabsList className="bg-gray-800 border border-yellow-400/20">
              <TabsTrigger value="all" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">Tất cả</TabsTrigger>
              <TabsTrigger value="Guitar" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">Guitar</TabsTrigger>
              <TabsTrigger value="Piano" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">Piano</TabsTrigger>
              <TabsTrigger value="Vocal" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">Thanh nhạc</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Courses Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCourses.map((course) => (
            <Dialog key={course.id}>
              <DialogTrigger asChild>
                <Card className="bg-gray-800/50 border-gray-700 hover:border-yellow-400/50 transition-all duration-300 cursor-pointer group overflow-hidden">
                  <div className="relative overflow-hidden">
                    <ImageWithFallback
                      src={course.image}
                      alt={course.title}
                      className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-4 left-4">
                      <Badge className={`${getLevelColor(course.level)} border`}>
                        {getLevelText(course.level)}
                      </Badge>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className="bg-black/50 backdrop-blur-sm px-2 py-1 rounded-full flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-white text-sm">{course.rating}</span>
                      </div>
                    </div>
                  </div>
                  
                  <CardHeader>
                    <CardTitle className="text-white group-hover:text-yellow-400 transition-colors">
                      {course.title}
                    </CardTitle>
                    <p className="text-gray-400 text-sm">{course.description}</p>
                  </CardHeader>
                  
                  <CardContent className="space-y-4">
                    <div className="flex items-center justify-between text-sm text-gray-400">
                      <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{course.duration}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{course.students}</span>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl text-yellow-400">{formatPrice(course.price)}</span>
                        {course.originalPrice && (
                          <span className="text-gray-500 line-through ml-2">
                            {formatPrice(course.originalPrice)}
                          </span>
                        )}
                      </div>
                      <Button size="sm" className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700">
                        Xem chi tiết
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>

              <DialogContent className="bg-black border-yellow-400/30 max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-white text-2xl">{course.title}</DialogTitle>
                  <DialogDescription className="text-gray-400">
                    Khám phá chi tiết khóa học {course.title} với giảng viên {course.instructor}
                  </DialogDescription>
                </DialogHeader>
                
                <div className="space-y-6">
                  <ImageWithFallback
                    src={course.image}
                    alt={course.title}
                    className="w-full h-64 object-cover rounded-lg"
                  />
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <p className="text-gray-400">Giảng viên</p>
                      <p className="text-white">{course.instructor}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-400">Thời lượng</p>
                      <p className="text-white">{course.duration}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-400">Lịch học</p>
                      <p className="text-white">{course.schedule}</p>
                    </div>
                    <div className="space-y-2">
                      <p className="text-gray-400">Hình thức</p>
                      <p className="text-white">
                        {course.format === 'offline' ? 'Trực tiếp' : 
                         course.format === 'online' ? 'Trực tuyến' : 'Linh hoạt'}
                      </p>
                    </div>
                  </div>
                  
                  <div>
                    <h4 className="text-white text-lg mb-3">Mục tiêu khóa học</h4>
                    <ul className="space-y-2">
                      {course.objectives.map((objective, index) => (
                        <li key={index} className="flex items-start space-x-2">
                          <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                          <span className="text-gray-300">{objective}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex items-center justify-between pt-6 border-t border-gray-700">
                    <div>
                      <span className="text-3xl text-yellow-400">{formatPrice(course.price)}</span>
                      {course.originalPrice && (
                        <span className="text-gray-500 line-through ml-2">
                          {formatPrice(course.originalPrice)}
                        </span>
                      )}
                    </div>
                    <div className="flex space-x-3">
                      <Button variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black">
                        <Play className="mr-2 h-4 w-4" />
                        Video giới thiệu
                      </Button>
                      <Button 
                        className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                        onClick={onCourseRegister}
                      >
                        Đăng ký ngay
                      </Button>
                    </div>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 border border-yellow-400/30 rounded-2xl p-8 max-w-2xl mx-auto">
            <BookOpen className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl text-white mb-4">Không tìm thấy khóa học phù hợp?</h3>
            <p className="text-gray-300 mb-6">
              Liên hệ với chúng tôi để được tư vấn lộ trình học cá nhân hóa
            </p>
            <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700">
              Tư vấn miễn phí
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
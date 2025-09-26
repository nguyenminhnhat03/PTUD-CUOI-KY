import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Badge } from './ui/badge';
import { Star, Award, Users, Play, Music, GraduationCap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface Instructor {
  id: string;
  name: string;
  title: string;
  specialties: string[];
  experience: number;
  students: number;
  rating: number;
  bio: string;
  achievements: string[];
  education: string[];
  image: string;
  videoUrl?: string;
}

const instructors: Instructor[] = [
  {
    id: '1',
    name: 'Thầy Minh Tuấn',
    title: 'Giảng viên Guitar chuyên nghiệp',
    specialties: ['Classical Guitar', 'Fingerstyle', 'Rock & Blues'],
    experience: 15,
    students: 500,
    rating: 4.9,
    bio: 'Với hơn 15 năm kinh nghiệm giảng dạy và biểu diễn, thầy Minh Tuấn đã đào tạo hàng trăm học viên thành những nghệ sĩ guitar tài năng. Thầy có phong cách giảng dạy dễ hiểu, tận tâm và luôn khuyến khích học viên phát triển phong cách riêng.',
    achievements: [
      'Giải nhất Guitar fingerstyle toàn quốc 2015',
      'Album solo "Những điệu guitar Việt" đạt 1 triệu view',
      'Giảng viên tại Nhạc viện TPHCM (2010-2018)',
      'Sáng lập Guitar Club với 1000+ thành viên'
    ],
    education: [
      'Thạc sĩ Guitar Performance - Berklee College of Music',
      'Cử nhân Sư phạm Âm nhạc - Nhạc viện TPHCM',
      'Chứng chỉ Guitar cổ điển - Madrid Conservatory'
    ],
    image: 'https://images.unsplash.com/photo-1636581563713-5ead3fb53a80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHRlYWNoZXIlMjBzdHVkZW50JTIwbGVzc29ufGVufDF8fHx8MTc1ODY4MjY3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '2',
    name: 'Cô Thanh Hương',
    title: 'Giảng viên Piano & Keyboard',
    specialties: ['Classical Piano', 'Jazz Piano', 'Pop Arrangement'],
    experience: 12,
    students: 380,
    rating: 4.8,
    bio: 'Cô Thanh Hương là một trong những giảng viên piano được yêu thích nhất với phương pháp giảng dạy độc đáo, kết hợp lý thuyết vững chắc và thực hành sáng tạo. Cô đặc biệt giỏi trong việc giúp học viên phát triển kỹ thuật và cảm xúc âm nhạc.',
    achievements: [
      'Học bổng toàn phần tại Royal Academy of Music, London',
      'Giải ba cuộc thi Piano quốc tế Warsaw 2018',
      'Biểu diễn tại Carnegie Hall, New York',
      'Album "Piano Stories" top 10 iTunes Việt Nam'
    ],
    education: [
      'Master of Music - Royal Academy of Music, London',
      'Cử nhân Piano Performance - Nhạc viện Hà Nội',
      'Chứng chỉ Pedagogy - Juilliard School'
    ],
    image: 'https://images.unsplash.com/photo-1674319836004-f9cb376147c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMHJlY29yZGluZ3xlbnwxfHx8fDE3NTg1ODg3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '3',
    name: 'Thầy Đức Minh',
    title: 'Chuyên gia Thanh nhạc & Vocal Coach',
    specialties: ['Classical Voice', 'Pop Vocal', 'Vocal Technique'],
    experience: 18,
    students: 290,
    rating: 4.9,
    bio: 'Với giọng hát tenor tuyệt vời và kinh nghiệm dày dạn, thầy Đức Minh đã đào tạo nhiều ca sĩ nổi tiếng. Thầy chuyên về kỹ thuật phát âm, hơi thở và giúp học viên tìm ra âm sắc độc đáo của riêng mình.',
    achievements: [
      'Ca sĩ chính Nhà hát Lớn Hà Nội (2005-2015)',
      'Huấn luyện viên The Voice Vietnam mùa 3',
      'Giải vàng Liên hoan Ca nhạc Châu Á 2019',
      '50+ học trò trở thành ca sĩ chuyên nghiệp'
    ],
    education: [
      'Thạc sĩ Thanh nhạc - Manhattan School of Music',
      'Cử nhân Thanh nhạc - Nhạc viện Hà Nội',
      'Masterclass với Luciano Pavarotti Foundation'
    ],
    image: 'https://images.unsplash.com/photo-1700087209989-5a83d1a7c484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGNvbmNlcnQlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NTg2MTk2NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '4',
    name: 'Thầy Hoàng Nam',
    title: 'Master Guitar & Music Production',
    specialties: ['Electric Guitar', 'Music Production', 'Song Arrangement'],
    experience: 20,
    students: 420,
    rating: 5.0,
    bio: 'Thầy Hoàng Nam là nghệ sĩ guitar và nhà sản xuất âm nhạc với 20 năm kinh nghiệm. Thầy đã tham gia sản xuất hơn 100 album và là guitar lead cho nhiều ban nhạc nổi tiếng. Phong cách giảng dạy của thầy kết hợp hoàn hảo giữa kỹ thuật cổ điển và xu hướng hiện đại.',
    achievements: [
      'Guitar lead cho ban nhạc Black Infinity',
      'Sản xuất 100+ album cho các nghệ sĩ Vpop',
      'Đại diện Việt Nam tại Asia Guitar Festival',
      'Sáng lập studio Green Music Production'
    ],
    education: [
      'Diploma Guitar Performance - Musicians Institute',
      'Certificate Audio Engineering - Abbey Road Institute',
      'Masterclass với Joe Satriani & Steve Vai'
    ],
    image: 'https://images.unsplash.com/photo-1676201452204-fdeeec78221a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW9saW4lMjBjbGFzc2ljYWwlMjBtdXNpY3xlbnwxfHx8fDE3NTg2NDU4MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '5',
    name: 'Cô Minh Châu',
    title: 'Piano Performance & Composition',
    specialties: ['Contemporary Piano', 'Music Composition', 'Film Scoring'],
    experience: 14,
    students: 310,
    rating: 4.8,
    bio: 'Cô Minh Châu là nghệ sĩ piano đa tài với khả năng sáng tác xuất sắc. Cô chuyên về piano đương đại và đã sáng tác nhạc phim cho nhiều tác phẩm điện ảnh. Phương pháp giảng dạy của cô tập trung vào việc phát triển tư duy sáng tạo và cảm xúc âm nhạc.',
    achievements: [
      'Nhạc sĩ cho 20+ phim điện ảnh Việt Nam',
      'Album "Moonlight Sonata" đạt Platinum',
      'Giải thưởng Composer of the Year 2021',
      'Concert tour 15 thành phố châu Á'
    ],
    education: [
      'Master of Composition - Eastman School of Music',
      'Bachelor Piano Performance - Nhạc viện TPHCM',
      'Film Scoring Certificate - USC Thornton'
    ],
    image: 'https://images.unsplash.com/photo-1685603084426-2fdb03be0931?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWFubyUyMGd1aXRhciUyMG11c2ljJTIwaW5zdHJ1bWVudHN8ZW58MXx8fHwxNzU4NjgyNjc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
  },
  {
    id: '6',
    name: 'Thầy Quang Dũng',
    title: 'Music Theory & Composition Master',
    specialties: ['Music Theory', 'Composition', 'Orchestration', 'Jazz Harmony'],
    experience: 25,
    students: 200,
    rating: 5.0,
    bio: 'Thầy Quang Dũng là một trong những chuyên gia lý thuyết âm nhạc hàng đầu Việt Nam. Với 25 năm kinh nghiệm giảng dạy và sáng tác, thầy đã đào tạo nhiều thế hệ nhạc sĩ tài năng. Thầy đặc biệt giỏi trong việc giải thích những khái niệm phức tạp một cách dễ hiểu.',
    achievements: [
      'Tiến sĩ Lý thuyết Âm nhạc đầu tiên của Việt Nam',
      'Tác giả 50+ tác phẩm giao hưởng',
      'Chủ tịch Hội Nhạc sĩ Việt Nam (2018-2022)',
      'Giải thưởng Lifetime Achievement in Music Education'
    ],
    education: [
      'Ph.D Music Theory - Yale University',
      'Master of Composition - Juilliard School',
      'Professor Emeritus - Nhạc viện Hà Nội'
    ],
    image: 'https://images.unsplash.com/photo-1674319836004-f9cb376147c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMHJlY29yZGluZ3xlbnwxfHx8fDE3NTg1ODg3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral'
    }
];

export default function Instructors() {
  return (
    <section id="instructors" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4 bg-gradient-to-r from-white to-yellow-400 bg-clip-text text-transparent">
            Đội Ngũ Giảng Viên
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Học hỏi từ những chuyên gia hàng đầu với kinh nghiệm quốc tế và đam mê giảng dạy
          </p>
        </div>

        {/* Instructors Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {instructors.map((instructor) => (
            <Dialog key={instructor.id}>
              <DialogTrigger asChild>
                <Card className="bg-gray-800/50 border-gray-700 hover:border-yellow-400/50 transition-all duration-300 cursor-pointer group overflow-hidden">
                  <div className="relative">
                    <ImageWithFallback
                      src={instructor.image}
                      alt={instructor.name}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    
                    {/* Rating badge */}
                    <div className="absolute top-4 right-4">
                      <div className="bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full flex items-center space-x-1">
                        <Star className="h-4 w-4 text-yellow-400 fill-current" />
                        <span className="text-white text-sm">{instructor.rating}</span>
                      </div>
                    </div>

                    {/* Experience badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">
                        {instructor.experience} năm KN
                      </Badge>
                    </div>

                    {/* Info overlay */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl text-white mb-1">{instructor.name}</h3>
                      <p className="text-yellow-400 text-sm mb-2">{instructor.title}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-300">
                        <div className="flex items-center space-x-1">
                          <Users className="h-4 w-4" />
                          <span>{instructor.students}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <div className="space-y-3">
                      <div className="flex flex-wrap gap-2">
                        {instructor.specialties.slice(0, 2).map((specialty, index) => (
                          <Badge key={index} variant="outline" className="text-xs border-gray-600 text-gray-300">
                            {specialty}
                          </Badge>
                        ))}
                        {instructor.specialties.length > 2 && (
                          <Badge variant="outline" className="text-xs border-gray-600 text-gray-300">
                            +{instructor.specialties.length - 2}
                          </Badge>
                        )}
                      </div>
                      
                      <Button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700">
                        Xem chi tiết
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </DialogTrigger>

              <DialogContent className="bg-black border-yellow-400/30 max-w-4xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-white text-2xl">{instructor.name}</DialogTitle>
                </DialogHeader>
                
                <div className="grid lg:grid-cols-3 gap-6">
                  {/* Left column - Image and basic info */}
                  <div className="space-y-6">
                    <ImageWithFallback
                      src={instructor.image}
                      alt={instructor.name}
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    
                    <div className="space-y-4">
                      <div className="text-center">
                        <h3 className="text-yellow-400 text-lg">{instructor.title}</h3>
                        <div className="flex items-center justify-center space-x-1 mt-2">
                          <Star className="h-5 w-5 text-yellow-400 fill-current" />
                          <span className="text-white text-lg">{instructor.rating}</span>
                          <span className="text-gray-400">({instructor.students} học viên)</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-4 text-center">
                        <div>
                          <div className="text-2xl text-yellow-400">{instructor.experience}</div>
                          <div className="text-gray-400 text-sm">Năm kinh nghiệm</div>
                        </div>
                        <div>
                          <div className="text-2xl text-yellow-400">{instructor.students}</div>
                          <div className="text-gray-400 text-sm">Học viên</div>
                        </div>
                      </div>
                      
                      <div className="flex flex-wrap gap-2">
                        {instructor.specialties.map((specialty, index) => (
                          <Badge key={index} className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">
                            {specialty}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Right column - Detailed info */}
                  <div className="lg:col-span-2 space-y-6">
                    <div>
                      <h4 className="text-white text-lg mb-3 flex items-center">
                        <Music className="h-5 w-5 text-yellow-400 mr-2" />
                        Giới thiệu
                      </h4>
                      <p className="text-gray-300 leading-relaxed">{instructor.bio}</p>
                    </div>
                    
                    <div>
                      <h4 className="text-white text-lg mb-3 flex items-center">
                        <Award className="h-5 w-5 text-yellow-400 mr-2" />
                        Thành tích nổi bật
                      </h4>
                      <ul className="space-y-2">
                        {instructor.achievements.map((achievement, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                            <span className="text-gray-300">{achievement}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="text-white text-lg mb-3 flex items-center">
                        <GraduationCap className="h-5 w-5 text-yellow-400 mr-2" />
                        Học vấn
                      </h4>
                      <ul className="space-y-2">
                        {instructor.education.map((education, index) => (
                          <li key={index} className="flex items-start space-x-2">
                            <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2"></div>
                            <span className="text-gray-300">{education}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div className="flex space-x-3 pt-6 border-t border-gray-700">
                      <Button variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black">
                        <Play className="mr-2 h-4 w-4" />
                        Video demo
                      </Button>
                      <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700">
                        Đăng ký học với {instructor.name.split(' ').pop()}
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
            <GraduationCap className="h-12 w-12 text-yellow-400 mx-auto mb-4" />
            <h3 className="text-2xl text-white mb-4">Bạn muốn trở thành giảng viên?</h3>
            <p className="text-gray-300 mb-6">
              Gia nhập đội ngũ giảng viên chuyên nghiệp của Minh Nhật Music
            </p>
            <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700">
              Ứng tuyển ngay
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
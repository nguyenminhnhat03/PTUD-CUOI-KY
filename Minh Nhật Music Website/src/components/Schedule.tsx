import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Clock, MapPin, Users, ChevronLeft, ChevronRight, Filter } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

interface ScheduleEvent {
  id: string;
  title: string;
  instructor: string;
  time: string;
  date: string;
  duration: number;
  location: string;
  type: 'offline' | 'online';
  level: 'basic' | 'intermediate' | 'advanced';
  students: number;
  maxStudents: number;
  color: string;
}

const events: ScheduleEvent[] = [
  {
    id: '1',
    title: 'Guitar Cơ Bản',
    instructor: 'Thầy Minh Tuấn',
    time: '19:00',
    date: '2024-09-25',
    duration: 90,
    location: 'Phòng A1',
    type: 'offline',
    level: 'basic',
    students: 8,
    maxStudents: 10,
    color: 'bg-green-500'
  },
  {
    id: '2',
    title: 'Piano Nhập Môn',
    instructor: 'Cô Thanh Hương',
    time: '18:00',
    date: '2024-09-25',
    duration: 90,
    location: 'Phòng B2',
    type: 'offline',
    level: 'basic',
    students: 6,
    maxStudents: 8,
    color: 'bg-blue-500'
  },
  {
    id: '3',
    title: 'Thanh Nhạc Sơ Cấp',
    instructor: 'Thầy Đức Minh',
    time: '20:00',
    date: '2024-09-25',
    duration: 120,
    location: 'Online',
    type: 'online',
    level: 'basic',
    students: 12,
    maxStudents: 15,
    color: 'bg-purple-500'
  },
  {
    id: '4',
    title: 'Guitar Nâng Cao',
    instructor: 'Thầy Hoàng Nam',
    time: '20:00',
    date: '2024-09-26',
    duration: 90,
    location: 'Phòng A2',
    type: 'offline',
    level: 'intermediate',
    students: 5,
    maxStudents: 6,
    color: 'bg-yellow-500'
  },
  {
    id: '5',
    title: 'Piano Đệm Hát',
    instructor: 'Cô Minh Châu',
    time: '19:30',
    date: '2024-09-26',
    duration: 90,
    location: 'Phòng B1',
    type: 'offline',
    level: 'intermediate',
    students: 4,
    maxStudents: 6,
    color: 'bg-indigo-500'
  },
  {
    id: '6',
    title: 'Sáng Tác Nhạc',
    instructor: 'Thầy Quang Dũng',
    time: '14:00',
    date: '2024-09-28',
    duration: 180,
    location: 'Studio C',
    type: 'offline',
    level: 'advanced',
    students: 3,
    maxStudents: 5,
    color: 'bg-red-500'
  }
];

const daysOfWeek = ['Chủ Nhật', 'Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy'];
const months = [
  'Tháng 1', 'Tháng 2', 'Tháng 3', 'Tháng 4', 'Tháng 5', 'Tháng 6',
  'Tháng 7', 'Tháng 8', 'Tháng 9', 'Tháng 10', 'Tháng 11', 'Tháng 12'
];

export default function Schedule() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedView, setSelectedView] = useState<'week' | 'month'>('week');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  const formatDate = (date: Date) => {
    return `${date.getDate()} ${months[date.getMonth()]} ${date.getFullYear()}`;
  };

  const getWeekDates = (date: Date) => {
    const week = [];
    const startOfWeek = new Date(date);
    startOfWeek.setDate(date.getDate() - date.getDay());
    
    for (let i = 0; i < 7; i++) {
      const day = new Date(startOfWeek);
      day.setDate(startOfWeek.getDate() + i);
      week.push(day);
    }
    return week;
  };

  const getEventsForDate = (date: Date) => {
    const dateString = date.toISOString().split('T')[0];
    return events.filter(event => {
      const eventDate = new Date(event.date).toISOString().split('T')[0];
      const levelMatch = selectedLevel === 'all' || event.level === selectedLevel;
      return eventDate === dateString && levelMatch;
    });
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentDate);
    newDate.setDate(currentDate.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentDate(newDate);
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
    <section id="schedule" className="py-20 bg-gradient-to-b from-black to-gray-900">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4 bg-gradient-to-r from-white to-yellow-400 bg-clip-text text-transparent">
            Lịch Học
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Theo dõi lịch học và đăng ký tham gia các buổi học phù hợp với bạn
          </p>
        </div>

        {/* Controls */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-8 space-y-4 lg:space-y-0">
          {/* View Toggle */}
          <Tabs value={selectedView} onValueChange={(value) => setSelectedView(value as 'week' | 'month')}>
            <TabsList className="bg-gray-800 border border-yellow-400/20">
              <TabsTrigger value="week" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                Tuần
              </TabsTrigger>
              <TabsTrigger value="month" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                Tháng
              </TabsTrigger>
            </TabsList>
          </Tabs>

          {/* Level Filter */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-2">
              <Filter className="h-5 w-5 text-yellow-400" />
              <span className="text-white">Cấp độ:</span>
            </div>
            <Tabs value={selectedLevel} onValueChange={setSelectedLevel}>
              <TabsList className="bg-gray-800 border border-yellow-400/20">
                <TabsTrigger value="all" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                  Tất cả
                </TabsTrigger>
                <TabsTrigger value="basic" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                  Cơ bản
                </TabsTrigger>
                <TabsTrigger value="intermediate" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                  Trung cấp
                </TabsTrigger>
                <TabsTrigger value="advanced" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                  Nâng cao
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          {/* Navigation */}
          <div className="flex items-center space-x-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateWeek('prev')}
              className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h3 className="text-white text-lg min-w-[200px] text-center">
              {formatDate(currentDate)}
            </h3>
            <Button
              variant="outline"
              size="sm"
              onClick={() => navigateWeek('next')}
              className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Week View */}
        {selectedView === 'week' && (
          <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
            {getWeekDates(currentDate).map((date, index) => {
              const dayEvents = getEventsForDate(date);
              const isToday = date.toDateString() === new Date().toDateString();
              
              return (
                <Card
                  key={index}
                  className={`bg-gray-800/50 border-gray-700 ${isToday ? 'ring-2 ring-yellow-400/50' : ''}`}
                >
                  <CardHeader className="pb-3">
                    <CardTitle className="text-white text-center">
                      <div className="text-sm text-gray-400">{daysOfWeek[date.getDay()]}</div>
                      <div className={`text-2xl ${isToday ? 'text-yellow-400' : 'text-white'}`}>
                        {date.getDate()}
                      </div>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {dayEvents.length === 0 ? (
                      <p className="text-gray-500 text-center text-sm">Không có lịch học</p>
                    ) : (
                      dayEvents.map((event) => (
                        <div
                          key={event.id}
                          className={`${event.color}/20 border border-current/30 rounded-lg p-3 text-sm`}
                        >
                          <div className="flex items-start justify-between mb-2">
                            <h4 className="text-white truncate">{event.title}</h4>
                            <Badge className={getLevelColor(event.level)} variant="outline">
                              {getLevelText(event.level)}
                            </Badge>
                          </div>
                          
                          <div className="space-y-1 text-gray-300">
                            <div className="flex items-center space-x-1">
                              <Clock className="h-3 w-3" />
                              <span className="text-xs">{event.time} ({event.duration}p)</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <MapPin className="h-3 w-3" />
                              <span className="text-xs">{event.location}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Users className="h-3 w-3" />
                              <span className="text-xs">{event.students}/{event.maxStudents}</span>
                            </div>
                          </div>
                          
                          <div className="flex justify-between items-center mt-2">
                            <span className="text-xs text-gray-400">{event.instructor}</span>
                            <Badge variant={event.type === 'online' ? 'default' : 'outline'} className="text-xs">
                              {event.type === 'online' ? 'Online' : 'Offline'}
                            </Badge>
                          </div>
                          
                          <Button size="sm" className="w-full mt-2 bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 text-xs">
                            Đăng ký tham gia
                          </Button>
                        </div>
                      ))
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}

        {/* Month View - Simplified for demo */}
        {selectedView === 'month' && (
          <Card className="bg-gray-800/50 border-gray-700">
            <CardHeader>
              <CardTitle className="text-white text-center">
                {months[currentDate.getMonth()]} {currentDate.getFullYear()}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center text-gray-400 py-8">
                <Calendar className="h-16 w-16 mx-auto mb-4 text-yellow-400" />
                <p className="text-lg">Tính năng lịch tháng đang được phát triển</p>
                <p className="text-sm">Hiện tại hãy sử dụng chế độ xem tuần để xem chi tiết lịch học</p>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-12">
          <Card className="bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500/30">
            <CardContent className="p-6 text-center">
              <Calendar className="h-12 w-12 text-blue-400 mx-auto mb-4" />
              <h3 className="text-white text-lg mb-2">Lịch học linh hoạt</h3>
              <p className="text-gray-300 text-sm">
                Chọn lịch học phù hợp với thời gian rảnh của bạn
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-500/30">
            <CardContent className="p-6 text-center">
              <Users className="h-12 w-12 text-green-400 mx-auto mb-4" />
              <h3 className="text-white text-lg mb-2">Lớp học nhỏ</h3>
              <p className="text-gray-300 text-sm">
                Tối đa 10-15 học viên mỗi lớp để đảm bảo chất lượng
              </p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500/10 to-purple-600/10 border border-purple-500/30">
            <CardContent className="p-6 text-center">
              <Clock className="h-12 w-12 text-purple-400 mx-auto mb-4" />
              <h3 className="text-white text-lg mb-2">Nhắc nhở thông minh</h3>
              <p className="text-gray-300 text-sm">
                Chatbot AI sẽ nhắc nhở bạn trước mỗi buổi học
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
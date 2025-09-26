import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  BookOpen, 
  Play, 
  Calendar, 
  Clock, 
  Users, 
  Award, 
  Video, 
  FileText, 
  Download,
  ArrowLeft,
  CheckCircle,
  PlayCircle,
  User,
  Globe
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface EnrolledCourse {
  id: string;
  title: string;
  instructor: string;
  progress: number;
  totalLessons: number;
  completedLessons: number;
  nextLesson: {
    title: string;
    date: string;
    time: string;
    type: 'online' | 'offline';
    meetingLink?: string;
  };
  image: string;
  level: string;
  enrollDate: string;
  status: 'active' | 'completed' | 'paused';
  schedule: string;
  assignments: number;
  completedAssignments: number;
}

interface Props {
  onBack: () => void;
  studentName: string;
}

const enrolledCourses: EnrolledCourse[] = [
  {
    id: '1',
    title: 'Guitar Cơ Bản',
    instructor: 'Thầy Minh Tuấn',
    progress: 65,
    totalLessons: 24,
    completedLessons: 16,
    nextLesson: {
      title: 'Kỹ thuật fingerpicking cơ bản',
      date: '2024-09-25',
      time: '19:00',
      type: 'online',
      meetingLink: 'https://meet.google.com/abc-defg-hij'
    },
    image: 'https://images.unsplash.com/photo-1685603084426-2fdb03be0931?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWFubyUyMGd1aXRhciUyMG11c2ljJTIwaW5zdHJ1bWVudHN8ZW58MXx8fHwxNzU4NjgyNjc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    level: 'Cơ bản',
    enrollDate: '2024-08-15',
    status: 'active',
    schedule: 'Thứ 2, 4, 6 - 19:00-20:30',
    assignments: 8,
    completedAssignments: 5
  },
  {
    id: '2',
    title: 'Piano Nhập Môn',
    instructor: 'Cô Thanh Hương',
    progress: 30,
    totalLessons: 32,
    completedLessons: 10,
    nextLesson: {
      title: 'Scale và arpeggio nâng cao',
      date: '2024-09-26',
      time: '18:00',
      type: 'offline',
    },
    image: 'https://images.unsplash.com/photo-1636581563713-5ead3fb53a80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHRlYWNoZXIlMjBzdHVkZW50JTIwbGVzc29ufGVufDF8fHx8MTc1ODY4MjY3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    level: 'Cơ bản',
    enrollDate: '2024-09-01',
    status: 'active',
    schedule: 'Thứ 3, 5, 7 - 18:00-19:30',
    assignments: 6,
    completedAssignments: 2
  },
  {
    id: '3',
    title: 'Thanh Nhạc Sơ Cấp',
    instructor: 'Thầy Đức Minh',
    progress: 90,
    totalLessons: 16,
    completedLessons: 15,
    nextLesson: {
      title: 'Buổi kiểm tra cuối khóa',
      date: '2024-09-28',
      time: '09:00',
      type: 'online',
      meetingLink: 'https://teams.microsoft.com/l/meetup-join/xyz123'
    },
    image: 'https://images.unsplash.com/photo-1700087209989-5a83d1a7c484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGNvbmNlcnQlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NTg2MTk2NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    level: 'Cơ bản',
    enrollDate: '2024-07-20',
    status: 'active',
    schedule: 'Chủ nhật - 9:00-11:00',
    assignments: 4,
    completedAssignments: 4
  }
];

export default function StudentDashboard({ onBack, studentName }: Props) {
  const [selectedCourse, setSelectedCourse] = useState<string | null>(null);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      weekday: 'long',
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'bg-green-500/20 text-green-400 border-green-500/30';
      case 'completed': return 'bg-blue-500/20 text-blue-400 border-blue-500/30';
      case 'paused': return 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-400 border-gray-500/30';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active': return 'Đang học';
      case 'completed': return 'Hoàn thành';
      case 'paused': return 'Tạm dừng';
      default: return status;
    }
  };

  const joinMeeting = (meetingLink: string) => {
    window.open(meetingLink, '_blank');
  };

  if (selectedCourse) {
    const course = enrolledCourses.find(c => c.id === selectedCourse);
    if (!course) return null;

    return (
      <div className="min-h-screen bg-black pt-20">
        <div className="container mx-auto px-4 py-8">
          {/* Back Button */}
          <Button
            variant="outline"
            onClick={() => setSelectedCourse(null)}
            className="mb-6 border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Quay lại danh sách
          </Button>

          {/* Course Detail */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Course Header */}
              <Card className="bg-gray-800/50 border-gray-700">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4">
                    <ImageWithFallback
                      src={course.image}
                      alt={course.title}
                      className="w-24 h-24 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h1 className="text-2xl text-white mb-2">{course.title}</h1>
                      <p className="text-gray-400 mb-3">Giảng viên: {course.instructor}</p>
                      <div className="flex items-center space-x-4 mb-4">
                        <Badge className={getStatusColor(course.status)} variant="outline">
                          {getStatusText(course.status)}
                        </Badge>
                        <Badge className="bg-blue-500/20 text-blue-400 border-blue-500/30" variant="outline">
                          {course.level}
                        </Badge>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm text-gray-400">
                          <span>Tiến độ học tập</span>
                          <span>{course.progress}%</span>
                        </div>
                        <Progress value={course.progress} className="h-2" />
                        <div className="flex justify-between text-sm text-gray-400">
                          <span>{course.completedLessons}/{course.totalLessons} bài học</span>
                          <span>{course.completedAssignments}/{course.assignments} bài tập</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Next Lesson */}
              <Card className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 border border-yellow-400/30">
                <CardHeader>
                  <CardTitle className="text-white flex items-center">
                    <Calendar className="mr-2 h-5 w-5 text-yellow-400" />
                    Buổi học tiếp theo
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h3 className="text-lg text-white mb-2">{course.nextLesson.title}</h3>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4 text-yellow-400" />
                        <span className="text-gray-300">{formatDate(course.nextLesson.date)}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-yellow-400" />
                        <span className="text-gray-300">{course.nextLesson.time}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        {course.nextLesson.type === 'online' ? (
                          <Globe className="h-4 w-4 text-yellow-400" />
                        ) : (
                          <Users className="h-4 w-4 text-yellow-400" />
                        )}
                        <span className="text-gray-300">
                          {course.nextLesson.type === 'online' ? 'Học trực tuyến' : 'Học trực tiếp'}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {course.nextLesson.type === 'online' && course.nextLesson.meetingLink && (
                    <Button 
                      className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                      onClick={() => joinMeeting(course.nextLesson.meetingLink!)}
                    >
                      <Video className="mr-2 h-4 w-4" />
                      Tham gia buổi học trực tuyến
                    </Button>
                  )}
                </CardContent>
              </Card>

              {/* Lesson List */}
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Danh sách bài học</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {Array.from({ length: course.totalLessons }, (_, index) => {
                      const isCompleted = index < course.completedLessons;
                      const isCurrent = index === course.completedLessons;
                      
                      return (
                        <div
                          key={index}
                          className={`flex items-center justify-between p-3 rounded-lg ${
                            isCompleted 
                              ? 'bg-green-500/10 border border-green-500/30' 
                              : isCurrent 
                                ? 'bg-yellow-500/10 border border-yellow-500/30'
                                : 'bg-gray-700/50'
                          }`}
                        >
                          <div className="flex items-center space-x-3">
                            {isCompleted ? (
                              <CheckCircle className="h-5 w-5 text-green-400" />
                            ) : isCurrent ? (
                              <PlayCircle className="h-5 w-5 text-yellow-400" />
                            ) : (
                              <div className="w-5 h-5 border-2 border-gray-500 rounded-full"></div>
                            )}
                            <div>
                              <h4 className={`${isCompleted ? 'text-green-400' : isCurrent ? 'text-yellow-400' : 'text-gray-400'}`}>
                                Bài {index + 1}: {index === 0 ? 'Giới thiệu khóa học' : index === course.completedLessons ? course.nextLesson.title : `Bài học ${index + 1}`}
                              </h4>
                              <p className="text-sm text-gray-500">45 phút</p>
                            </div>
                          </div>
                          
                          {(isCompleted || isCurrent) && (
                            <Button size="sm" variant="outline" className="text-yellow-400 border-yellow-400/30">
                              <Play className="h-4 w-4" />
                            </Button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Course Info */}
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Thông tin khóa học</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <p className="text-gray-400 text-sm">Lịch học</p>
                    <p className="text-white">{course.schedule}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Ngày đăng ký</p>
                    <p className="text-white">{formatDate(course.enrollDate)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Số bài học</p>
                    <p className="text-white">{course.totalLessons} bài</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Bài tập</p>
                    <p className="text-white">{course.assignments} bài</p>
                  </div>
                </CardContent>
              </Card>

              {/* Resources */}
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Tài liệu học tập</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button variant="outline" className="w-full justify-start border-gray-600 text-gray-300">
                    <FileText className="mr-2 h-4 w-4" />
                    Giáo trình PDF
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-gray-600 text-gray-300">
                    <Download className="mr-2 h-4 w-4" />
                    Backing tracks
                  </Button>
                  <Button variant="outline" className="w-full justify-start border-gray-600 text-gray-300">
                    <BookOpen className="mr-2 h-4 w-4" />
                    Bài tập thực hành
                  </Button>
                </CardContent>
              </Card>

              {/* Instructor Contact */}
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Liên hệ giảng viên</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center space-x-3 mb-4">
                    <div className="w-12 h-12 bg-yellow-400/20 rounded-full flex items-center justify-center">
                      <User className="h-6 w-6 text-yellow-400" />
                    </div>
                    <div>
                      <h4 className="text-white">{course.instructor}</h4>
                      <p className="text-gray-400 text-sm">Giảng viên</p>
                    </div>
                  </div>
                  <Button className="w-full bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700">
                    Gửi tin nhắn
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black pt-20">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <Button
              variant="outline"
              onClick={onBack}
              className="mb-4 border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Quay lại trang chủ
            </Button>
            <h1 className="text-3xl text-white mb-2">Chào mừng {studentName}!</h1>
            <p className="text-gray-400">Quản lý và theo dõi tiến độ học tập của bạn</p>
          </div>
          <div className="text-right">
            <p className="text-gray-400 text-sm">Ngày hôm nay</p>
            <p className="text-white">{new Date().toLocaleDateString('vi-VN')}</p>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <Card className="bg-gradient-to-r from-blue-500/10 to-blue-600/10 border border-blue-500/30">
            <CardContent className="p-6 text-center">
              <BookOpen className="h-8 w-8 text-blue-400 mx-auto mb-2" />
              <h3 className="text-2xl text-white">{enrolledCourses.length}</h3>
              <p className="text-gray-400 text-sm">Khóa học đã đăng ký</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-green-500/10 to-green-600/10 border border-green-500/30">
            <CardContent className="p-6 text-center">
              <CheckCircle className="h-8 w-8 text-green-400 mx-auto mb-2" />
              <h3 className="text-2xl text-white">
                {enrolledCourses.reduce((acc, course) => acc + course.completedLessons, 0)}
              </h3>
              <p className="text-gray-400 text-sm">Bài học hoàn thành</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-yellow-500/10 to-yellow-600/10 border border-yellow-500/30">
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-yellow-400 mx-auto mb-2" />
              <h3 className="text-2xl text-white">
                {Math.round(enrolledCourses.reduce((acc, course) => acc + course.progress, 0) / enrolledCourses.length)}%
              </h3>
              <p className="text-gray-400 text-sm">Tiến độ trung bình</p>
            </CardContent>
          </Card>

          <Card className="bg-gradient-to-r from-purple-500/10 to-purple-600/10 border border-purple-500/30">
            <CardContent className="p-6 text-center">
              <Award className="h-8 w-8 text-purple-400 mx-auto mb-2" />
              <h3 className="text-2xl text-white">
                {enrolledCourses.filter(c => c.status === 'completed').length}
              </h3>
              <p className="text-gray-400 text-sm">Khóa học hoàn thành</p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs defaultValue="courses" className="space-y-8">
          <TabsList className="bg-gray-800 border border-yellow-400/20">
            <TabsTrigger value="courses" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
              Khóa học của tôi
            </TabsTrigger>
            <TabsTrigger value="schedule" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
              Lịch học
            </TabsTrigger>
            <TabsTrigger value="achievements" className="data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
              Thành tích
            </TabsTrigger>
          </TabsList>

          <TabsContent value="courses" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {enrolledCourses.map((course) => (
                <Card key={course.id} className="bg-gray-800/50 border-gray-700 hover:border-yellow-400/50 transition-all duration-300 group">
                  <div className="relative">
                    <ImageWithFallback
                      src={course.image}
                      alt={course.title}
                      className="w-full h-48 object-cover rounded-t-lg"
                    />
                    <div className="absolute top-4 right-4">
                      <Badge className={getStatusColor(course.status)} variant="outline">
                        {getStatusText(course.status)}
                      </Badge>
                    </div>
                  </div>

                  <CardContent className="p-6 space-y-4">
                    <div>
                      <h3 className="text-lg text-white mb-1">{course.title}</h3>
                      <p className="text-gray-400 text-sm">{course.instructor}</p>
                    </div>

                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-gray-400">Tiến độ</span>
                        <span className="text-yellow-400">{course.progress}%</span>
                      </div>
                      <Progress value={course.progress} className="h-2" />
                      <div className="flex justify-between text-xs text-gray-500">
                        <span>{course.completedLessons}/{course.totalLessons} bài học</span>
                        <span>{course.completedAssignments}/{course.assignments} bài tập</span>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {course.nextLesson.type === 'online' && course.nextLesson.meetingLink && (
                        <Button 
                          size="sm"
                          className="w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
                          onClick={() => joinMeeting(course.nextLesson.meetingLink!)}
                        >
                          <Video className="mr-2 h-4 w-4" />
                          Vào lớp học
                        </Button>
                      )}
                      
                      <Button 
                        variant="outline"
                        className="w-full border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10"
                        onClick={() => setSelectedCourse(course.id)}
                      >
                        Xem chi tiết
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="schedule" className="space-y-6">
            <Card className="bg-gray-800/50 border-gray-700">
              <CardHeader>
                <CardTitle className="text-white">Lịch học tuần này</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {enrolledCourses.map((course) => (
                    <div key={course.id} className="flex items-center justify-between p-4 bg-gray-700/50 rounded-lg">
                      <div className="flex items-center space-x-4">
                        <ImageWithFallback
                          src={course.image}
                          alt={course.title}
                          className="w-12 h-12 object-cover rounded-lg"
                        />
                        <div>
                          <h4 className="text-white">{course.title}</h4>
                          <p className="text-gray-400 text-sm">{course.nextLesson.title}</p>
                          <p className="text-yellow-400 text-sm">
                            {formatDate(course.nextLesson.date)} - {course.nextLesson.time}
                          </p>
                        </div>
                      </div>
                      
                      {course.nextLesson.type === 'online' && course.nextLesson.meetingLink && (
                        <Button 
                          size="sm"
                          className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700"
                          onClick={() => joinMeeting(course.nextLesson.meetingLink!)}
                        >
                          <Video className="mr-2 h-4 w-4" />
                          Join
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achievements" className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Chứng chỉ đã đạt được</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <Award className="h-16 w-16 text-gray-500 mx-auto mb-4" />
                    <p className="text-gray-400">Chưa có chứng chỉ nào</p>
                    <p className="text-gray-500 text-sm mt-2">Hoàn thành khóa học để nhận chứng chỉ</p>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-gray-800/50 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-white">Thống kê học tập</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Tổng thời gian học</span>
                    <span className="text-white">45 giờ</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Số buổi đã tham gia</span>
                    <span className="text-white">31 buổi</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Điểm trung bình</span>
                    <span className="text-yellow-400">8.5/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Xếp hạng trong lớp</span>
                    <span className="text-green-400">Top 3</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
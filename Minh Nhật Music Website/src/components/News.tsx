import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Calendar, Clock, User, ArrowRight, Eye, Heart, MessageSquare } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  author: string;
  publishDate: string;
  readTime: number;
  category: string;
  image: string;
  views: number;
  likes: number;
  comments: number;
  featured: boolean;
}

const articles: NewsArticle[] = [
  {
    id: '1',
    title: 'Bí quyết luyện tập guitar hiệu quả cho người mới bắt đầu',
    excerpt: 'Những tips vàng giúp bạn tiến bộ nhanh chóng trong hành trình học guitar từ những ngày đầu tiên.',
    content: '',
    author: 'Thầy Minh Tuấn',
    publishDate: '2024-09-20',
    readTime: 5,
    category: 'Kỹ thuật',
    image: 'https://images.unsplash.com/photo-1685603084426-2fdb03be0931?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaWFubyUyMGd1aXRhciUyMG11c2ljJTIwaW5zdHJ1bWVudHN8ZW58MXx8fHwxNzU4NjgyNjc3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    views: 1245,
    likes: 89,
    comments: 23,
    featured: true
  },
  {
    id: '2',
    title: 'Cách phát triển cảm xúc âm nhạc qua thanh nhạc',
    excerpt: 'Tìm hiểu cách truyền tải cảm xúc qua giọng hát và kết nối với khán giả một cách sâu sắc nhất.',
    content: '',
    author: 'Thầy Đức Minh',
    publishDate: '2024-09-18',
    readTime: 7,
    category: 'Biểu diễn',
    image: 'https://images.unsplash.com/photo-1700087209989-5a83d1a7c484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGNvbmNlcnQlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NTg2MTk2NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    views: 987,
    likes: 76,
    comments: 18,
    featured: false
  },
  {
    id: '3',
    title: 'Piano: Từ classical đến pop - Làm sao để chuyển đổi phong cách?',
    excerpt: 'Khám phá cách thức chuyển đổi linh hoạt giữa các thể loại nhạc khác nhau trên piano.',
    content: '',
    author: 'Cô Thanh Hương',
    publishDate: '2024-09-15',
    readTime: 6,
    category: 'Lý thuyết',
    image: 'https://images.unsplash.com/photo-1636581563713-5ead3fb53a80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHRlYWNoZXIlMjBzdHVkZW50JTIwbGVzc29ufGVufDF8fHx8MTc1ODY4MjY3OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    views: 1567,
    likes: 134,
    comments: 41,
    featured: true
  },
  {
    id: '4',
    title: 'Câu chuyện thành công: Từ học viên đến nghệ sĩ chuyên nghiệp',
    excerpt: 'Hành trình đầy cảm hứng của các học viên Minh Nhật Music trở thành những nghệ sĩ tài năng.',
    content: '',
    author: 'Minh Nhật Music',
    publishDate: '2024-09-12',
    readTime: 8,
    category: 'Câu chuyện',
    image: 'https://images.unsplash.com/photo-1674319836004-f9cb376147c1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMHN0dWRpbyUyMHJlY29yZGluZ3xlbnwxfHx8fDE3NTg1ODg3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    views: 2341,
    likes: 187,
    comments: 56,
    featured: false
  },
  {
    id: '5',
    title: 'Top 10 bài hát nên học đầu tiên cho người mới chơi piano',
    excerpt: 'Danh sách những bài hát phù hợp để bắt đầu hành trình piano của bạn một cách hiệu quả nhất.',
    content: '',
    author: 'Cô Minh Châu',
    publishDate: '2024-09-10',
    readTime: 4,
    category: 'Thực hành',
    image: 'https://images.unsplash.com/photo-1676201452204-fdeeec78221a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aW9saW4lMjBjbGFzc2ljYWwlMjBtdXNpY3xlbnwxfHx8fDE3NTg2NDU4MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    views: 1834,
    likes: 142,
    comments: 67,
    featured: false
  },
  {
    id: '6',
    title: 'Xu hướng âm nhạc 2024: Những điều bạn cần biết',
    excerpt: 'Cập nhật những xu hướng âm nhạc mới nhất và cách áp dụng vào việc học tập của bạn.',
    content: '',
    author: 'Thầy Quang Dũng',
    publishDate: '2024-09-08',
    readTime: 9,
    category: 'Xu hướng',
    image: 'https://images.unsplash.com/photo-1700087209989-5a83d1a7c484?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtdXNpYyUyMGNvbmNlcnQlMjBwZXJmb3JtYW5jZXxlbnwxfHx8fDE3NTg2MTk2NTN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    views: 1678,
    likes: 98,
    comments: 29,
    featured: false
  }
];

const categories = ['Tất cả', 'Kỹ thuật', 'Biểu diễn', 'Lý thuyết', 'Câu chuyện', 'Thực hành', 'Xu hướng'];

export default function News() {
  const featuredArticles = articles.filter(article => article.featured);
  const regularArticles = articles.filter(article => !article.featured);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('vi-VN', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getCategoryColor = (category: string) => {
    const colors: { [key: string]: string } = {
      'Kỹ thuật': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      'Biểu diễn': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
      'Lý thuyết': 'bg-green-500/20 text-green-400 border-green-500/30',
      'Câu chuyện': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
      'Thực hành': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
      'Xu hướng': 'bg-red-500/20 text-red-400 border-red-500/30'
    };
    return colors[category] || 'bg-gray-500/20 text-gray-400 border-gray-500/30';
  };

  return (
    <section id="news" className="py-20 bg-gradient-to-b from-gray-900 to-black">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl mb-4 bg-gradient-to-r from-white to-yellow-400 bg-clip-text text-transparent">
            Tin Tức & Blog
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Cập nhật kiến thức âm nhạc, kinh nghiệm học tập và câu chuyện truyền cảm hứng
          </p>
        </div>

        {/* Featured Articles */}
        {featuredArticles.length > 0 && (
          <div className="mb-16">
            <h3 className="text-2xl text-white mb-8 flex items-center">
              <span className="w-1 h-8 bg-yellow-400 mr-3"></span>
              Bài viết nổi bật
            </h3>
            <div className="grid lg:grid-cols-2 gap-8">
              {featuredArticles.map((article) => (
                <Card key={article.id} className="bg-gray-800/50 border-gray-700 hover:border-yellow-400/50 transition-all duration-300 group overflow-hidden">
                  <div className="relative">
                    <ImageWithFallback
                      src={article.image}
                      alt={article.title}
                      className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 left-4">
                      <Badge className={`${getCategoryColor(article.category)} border`}>
                        {article.category}
                      </Badge>
                    </div>

                    {/* Featured Badge */}
                    <div className="absolute top-4 right-4">
                      <Badge className="bg-yellow-400/20 text-yellow-400 border-yellow-400/30">
                        Nổi bật
                      </Badge>
                    </div>

                    {/* Article Meta */}
                    <div className="absolute bottom-4 left-4 right-4">
                      <h3 className="text-xl text-white mb-2 line-clamp-2 group-hover:text-yellow-400 transition-colors">
                        {article.title}
                      </h3>
                      <div className="flex items-center space-x-4 text-sm text-gray-300">
                        <div className="flex items-center space-x-1">
                          <User className="h-4 w-4" />
                          <span>{article.author}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-4 w-4" />
                          <span>{formatDate(article.publishDate)}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="h-4 w-4" />
                          <span>{article.readTime} phút đọc</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <CardContent className="p-6">
                    <p className="text-gray-300 mb-4 line-clamp-3">{article.excerpt}</p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 text-sm text-gray-400">
                        <div className="flex items-center space-x-1">
                          <Eye className="h-4 w-4" />
                          <span>{article.views}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Heart className="h-4 w-4" />
                          <span>{article.likes}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <MessageSquare className="h-4 w-4" />
                          <span>{article.comments}</span>
                        </div>
                      </div>
                      
                      <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700">
                        Đọc tiếp
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Category Filter */}
        <div className="mb-8">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <Button
                key={category}
                variant="outline"
                size="sm"
                className="border-yellow-400/30 text-yellow-400 hover:bg-yellow-400/10"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {/* Regular Articles */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularArticles.map((article) => (
            <Card key={article.id} className="bg-gray-800/50 border-gray-700 hover:border-yellow-400/50 transition-all duration-300 group overflow-hidden">
              <div className="relative">
                <ImageWithFallback
                  src={article.image}
                  alt={article.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className={`${getCategoryColor(article.category)} border text-xs`}>
                    {article.category}
                  </Badge>
                </div>
              </div>

              <CardHeader className="pb-3">
                <CardTitle className="text-white group-hover:text-yellow-400 transition-colors line-clamp-2">
                  {article.title}
                </CardTitle>
                <div className="flex items-center space-x-3 text-sm text-gray-400">
                  <div className="flex items-center space-x-1">
                    <User className="h-3 w-3" />
                    <span>{article.author}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Calendar className="h-3 w-3" />
                    <span>{formatDate(article.publishDate)}</span>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="space-y-4">
                <p className="text-gray-300 text-sm line-clamp-3">{article.excerpt}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-3 text-xs text-gray-400">
                    <div className="flex items-center space-x-1">
                      <Eye className="h-3 w-3" />
                      <span>{article.views}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock className="h-3 w-3" />
                      <span>{article.readTime}p</span>
                    </div>
                  </div>
                  
                  <Button size="sm" className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 text-xs">
                    Đọc
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-12">
          <Button 
            variant="outline" 
            size="lg"
            className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
          >
            Xem thêm bài viết
          </Button>
        </div>

        {/* Newsletter Signup */}
        <div className="mt-16">
          <Card className="bg-gradient-to-r from-yellow-400/10 to-yellow-600/10 border border-yellow-400/30">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl text-white mb-4">Đăng ký nhận bản tin</h3>
              <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
                Nhận những bài viết mới nhất, tips học nhạc và thông tin về các khóa học trực tiếp qua email
              </p>
              <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                <input
                  type="email"
                  placeholder="Nhập email của bạn"
                  className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:border-yellow-400"
                />
                <Button className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700 px-8">
                  Đăng ký
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
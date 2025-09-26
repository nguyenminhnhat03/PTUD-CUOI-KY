import { useState } from 'react';
import { Button } from './ui/button';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Music, Menu, X, User, Lock, Mail, BookOpen, LogOut, Settings } from 'lucide-react';

interface HeaderProps {
  isLoggedIn?: boolean;
  studentName?: string;
  onLogin?: (name: string) => void;
  onLogout?: () => void;
  onGoToDashboard?: () => void;
}

export default function Header({ isLoggedIn = false, studentName = '', onLogin, onLogout, onGoToDashboard }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);

  const menuItems = [
    { name: 'Trang chủ', href: '#home' },
    { name: 'Khóa học', href: '#courses' },
    { name: 'Giảng viên', href: '#instructors' },
    { name: 'Lịch học', href: '#schedule' },
    { name: 'Tin tức', href: '#news' },
    { name: 'Liên hệ', href: '#contact' }
  ];

  return (
    <header className="fixed top-0 w-full z-50 bg-black/95 backdrop-blur-sm border-b border-yellow-400/20">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-lg">
              <Music className="h-6 w-6 text-black" />
            </div>
            <div>
              <h1 className="text-xl text-white">Minh Nhật Music</h1>
              <p className="text-xs text-yellow-400">Học nhạc từ cơ bản đến nâng cao</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-white hover:text-yellow-400 transition-colors duration-300 relative group"
              >
                {item.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-yellow-400 to-yellow-600 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black">
                    <User className="mr-2 h-4 w-4" />
                    {studentName}
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="bg-gray-800 border-gray-700">
                  <DropdownMenuItem 
                    onClick={onGoToDashboard}
                    className="text-gray-300 hover:text-yellow-400 hover:bg-gray-700"
                  >
                    <BookOpen className="mr-2 h-4 w-4" />
                    Khóa học của tôi
                  </DropdownMenuItem>
                  <DropdownMenuItem className="text-gray-300 hover:text-yellow-400 hover:bg-gray-700">
                    <Settings className="mr-2 h-4 w-4" />
                    Cài đặt
                  </DropdownMenuItem>
                  <DropdownMenuItem 
                    onClick={onLogout}
                    className="text-gray-300 hover:text-yellow-400 hover:bg-gray-700"
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Đăng xuất
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Dialog open={isAuthOpen} onOpenChange={setIsAuthOpen}>
                  <DialogTrigger asChild>
                    <Button variant="outline" className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black">
                      Đăng nhập
                    </Button>
                  </DialogTrigger>
              <DialogContent className="bg-black border-yellow-400/30">
                <DialogHeader>
                  <DialogTitle className="text-white text-center">Chào mừng đến với Minh Nhật Music</DialogTitle>
                  <DialogDescription className="text-gray-400 text-center">
                    Đăng nhập hoặc tạo tài khoản để bắt đầu hành trình âm nhạc của bạn
                  </DialogDescription>
                </DialogHeader>
                
                <Tabs defaultValue="login" className="w-full">
                  <TabsList className="grid w-full grid-cols-2 bg-gray-800">
                    <TabsTrigger value="login" className="text-white data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                      Đăng nhập
                    </TabsTrigger>
                    <TabsTrigger value="register" className="text-white data-[state=active]:bg-yellow-400 data-[state=active]:text-black">
                      Đăng ký
                    </TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="login" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="login-email" className="text-white">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input 
                          id="login-email" 
                          type="email" 
                          placeholder="your@email.com"
                          className="pl-10 bg-gray-800 border-gray-600 text-white"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="login-password" className="text-white">Mật khẩu</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input 
                          id="login-password" 
                          type="password" 
                          placeholder="••••••••"
                          className="pl-10 bg-gray-800 border-gray-600 text-white"
                        />
                      </div>
                    </div>
                    <Button 
                      className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                      onClick={() => {
                        onLogin?.(studentName || 'Nguyễn Văn A');
                        setIsAuthOpen(false);
                      }}
                    >
                      Đăng nhập
                    </Button>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 h-px bg-gray-600"></div>
                      <span className="text-gray-400 text-sm">hoặc</span>
                      <div className="flex-1 h-px bg-gray-600"></div>
                    </div>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white">
                        Đăng nhập với Google
                      </Button>
                      <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                        Đăng nhập với Facebook
                      </Button>
                    </div>
                  </TabsContent>
                  
                  <TabsContent value="register" className="space-y-4 mt-6">
                    <div className="space-y-2">
                      <Label htmlFor="register-name" className="text-white">Họ và tên</Label>
                      <div className="relative">
                        <User className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input 
                          id="register-name" 
                          placeholder="Nguyễn Văn A"
                          className="pl-10 bg-gray-800 border-gray-600 text-white"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="register-email" className="text-white">Email</Label>
                      <div className="relative">
                        <Mail className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input 
                          id="register-email" 
                          type="email" 
                          placeholder="your@email.com"
                          className="pl-10 bg-gray-800 border-gray-600 text-white"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="register-password" className="text-white">Mật khẩu</Label>
                      <div className="relative">
                        <Lock className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
                        <Input 
                          id="register-password" 
                          type="password" 
                          placeholder="••••••••"
                          className="pl-10 bg-gray-800 border-gray-600 text-white"
                        />
                      </div>
                    </div>
                    <Button 
                      className="w-full bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                      onClick={() => {
                        onLogin?.(studentName || 'Nguyễn Văn A');
                        setIsAuthOpen(false);
                      }}
                    >
                      Đăng ký
                    </Button>
                    <div className="flex items-center space-x-2">
                      <div className="flex-1 h-px bg-gray-600"></div>
                      <span className="text-gray-400 text-sm">hoặc</span>
                      <div className="flex-1 h-px bg-gray-600"></div>
                    </div>
                    <div className="space-y-2">
                      <Button variant="outline" className="w-full border-blue-500 text-blue-500 hover:bg-blue-500 hover:text-white">
                        Đăng ký với Google
                      </Button>
                      <Button variant="outline" className="w-full border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
                        Đăng ký với Facebook
                      </Button>
                    </div>
                  </TabsContent>
                </Tabs>
              </DialogContent>
                </Dialog>

                <Button 
                  className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                  onClick={() => setIsAuthOpen(true)}
                >
                  Đăng ký
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-white"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t border-yellow-400/20">
            <div className="flex flex-col space-y-4 mt-4">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className="text-white hover:text-yellow-400 transition-colors duration-300"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              ))}
              <div className="flex flex-col space-y-2 pt-4 border-t border-yellow-400/20">
                {isLoggedIn ? (
                  <>
                    <Button 
                      variant="outline" 
                      className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
                      onClick={onGoToDashboard}
                    >
                      <BookOpen className="mr-2 h-4 w-4" />
                      Khóa học của tôi
                    </Button>
                    <Button 
                      variant="outline"
                      className="border-red-400 text-red-400 hover:bg-red-400 hover:text-black"
                      onClick={onLogout}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      Đăng xuất
                    </Button>
                  </>
                ) : (
                  <>
                    <Button 
                      variant="outline" 
                      className="border-yellow-400 text-yellow-400 hover:bg-yellow-400 hover:text-black"
                      onClick={() => setIsAuthOpen(true)}
                    >
                      Đăng nhập
                    </Button>
                    <Button 
                      className="bg-gradient-to-r from-yellow-400 to-yellow-600 text-black hover:from-yellow-500 hover:to-yellow-700"
                      onClick={() => setIsAuthOpen(true)}
                    >
                      Đăng ký
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
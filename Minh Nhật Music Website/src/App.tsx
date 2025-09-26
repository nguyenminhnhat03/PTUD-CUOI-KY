import { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Courses from './components/Courses';
import Instructors from './components/Instructors';
import Schedule from './components/Schedule';
import News from './components/News';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';
import ContactButtons from './components/ContactButtons';
import StudentDashboard from './components/StudentDashboard';

type AppState = 'home' | 'student-dashboard';

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppState>('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [studentName, setStudentName] = useState('Nguyễn Văn A');

  const handleLogin = (name: string) => {
    setIsLoggedIn(true);
    setStudentName(name);
    setCurrentPage('student-dashboard');
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setCurrentPage('home');
  };

  const goToStudentDashboard = () => {
    if (isLoggedIn) {
      setCurrentPage('student-dashboard');
    }
  };

  const goToHome = () => {
    setCurrentPage('home');
  };

  if (currentPage === 'student-dashboard' && isLoggedIn) {
    return (
      <div className="min-h-screen bg-black">
        <Header 
          isLoggedIn={isLoggedIn} 
          studentName={studentName} 
          onLogout={handleLogout}
          onGoToDashboard={goToStudentDashboard}
        />
        <StudentDashboard onBack={goToHome} studentName={studentName} />
        <ChatBot />
        <ContactButtons />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <Header 
        isLoggedIn={isLoggedIn} 
        studentName={studentName} 
        onLogin={handleLogin}
        onLogout={handleLogout}
        onGoToDashboard={goToStudentDashboard}
      />
      
      {/* Main Content */}
      <main>
        {/* Hero Section */}
        <Hero />
        
        {/* Courses Section */}
        <Courses onCourseRegister={() => {
          // Simulate course registration - in real app this would trigger login if not logged in
          if (!isLoggedIn) {
            handleLogin('Nguyễn Văn A'); // Simulate login for demo
          } else {
            goToStudentDashboard();
          }
        }} />
        
        {/* Instructors Section */}
        <Instructors />
        
        {/* Schedule Section */}
        <Schedule />
        
        {/* News Section */}
        <News />
        
        {/* Contact Section */}
        <Contact />
      </main>
      
      {/* Footer */}
      <Footer />
      
      {/* Floating Elements */}
      <ChatBot />
      <ContactButtons />
    </div>
  );
}
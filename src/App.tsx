import React, { useState } from 'react';
import { PageType, UserProfile, Course } from './types';
import { INITIAL_COURSES, INITIAL_USER } from './data/coursesData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './components/HomePage';
import { CoursesPage } from './components/CoursesPage';
import { SignInPage } from './components/SignInPage';
import { SignUpPage } from './components/SignUpPage';
import { UserSettingsPage } from './components/UserSettingsPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { CourseDetailModal } from './components/CourseDetailModal';
import { PaymentModal } from './components/PaymentModal';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(INITIAL_USER);
  const [courses] = useState<Course[]>(INITIAL_COURSES);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [paymentCourse, setPaymentCourse] = useState<Course | null>(null);

  // Trigger payment flow for a course
  const handleInitiatePayment = (course: Course) => {
    if (!currentUser) {
      setSelectedCourse(null);
      setCurrentPage('signin');
      return;
    }

    // Check if already enrolled
    const alreadyEnrolled = currentUser.enrolledCourses.some(c => c.courseId === course.id);
    if (alreadyEnrolled) {
      alert(`Bạn đã sở hữu khóa học "${course.title}". Vui lòng kiểm tra trong mục Cài đặt / Khóa học của tôi.`);
      setSelectedCourse(null);
      return;
    }

    // Open Payment Modal
    setPaymentCourse(course);
  };

  // Called after payment verification
  const handlePaymentSuccess = (course: Course) => {
    if (!currentUser) return;

    const updatedUser: UserProfile = {
      ...currentUser,
      enrolledCourses: [
        ...currentUser.enrolledCourses,
        {
          courseId: course.id,
          title: course.title,
          category: course.category,
          progress: 0,
          lastAccessed: 'Vừa kích hoạt',
          completedLessons: 0,
          totalLessons: course.modulesCount * 2,
          certificateEarned: false,
        },
      ],
    };

    setCurrentUser(updatedUser);
    setPaymentCourse(null);
    setSelectedCourse(null);
    setCurrentPage('settings');
  };

  const handleSignInSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setCurrentPage('home');
  };

  const handleSignUpSuccess = (newUser: UserProfile) => {
    setCurrentUser(newUser);
    setCurrentPage('settings');
  };

  const handleSignOut = () => {
    setCurrentUser(null);
    setCurrentPage('home');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#f9f9f9] text-gray-900 font-sans antialiased">
      {/* Top Header */}
      <Header
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        currentUser={currentUser}
        onSignOut={handleSignOut}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
      />

      {/* Main View Router */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <HomePage
            onNavigate={setCurrentPage}
            featuredCourses={courses}
            onSelectCourse={setSelectedCourse}
          />
        )}

        {currentPage === 'courses' && (
          <CoursesPage
            courses={courses}
            onSelectCourse={setSelectedCourse}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
          />
        )}

        {currentPage === 'signin' && (
          <SignInPage
            onNavigate={setCurrentPage}
            onSignInSuccess={handleSignInSuccess}
            defaultUser={INITIAL_USER}
          />
        )}

        {currentPage === 'signup' && (
          <SignUpPage
            onNavigate={setCurrentPage}
            onSignUpSuccess={handleSignUpSuccess}
          />
        )}

        {currentPage === 'settings' && currentUser && (
          <UserSettingsPage
            user={currentUser}
            onUpdateUser={setCurrentUser}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'settings' && !currentUser && (
          <div className="max-w-md mx-auto my-16 p-8 bg-white rounded-2xl border border-gray-200 text-center shadow-xs">
            <h2 className="text-xl font-bold text-gray-900">Chưa Đăng Nhập</h2>
            <p className="text-xs text-gray-500 mt-2">Vui lòng đăng nhập để truy cập cài đặt tài khoản và khóa học cá nhân.</p>
            <button
              onClick={() => setCurrentPage('signin')}
              className="mt-6 px-6 py-2.5 bg-[#004f8f] text-white text-sm font-semibold rounded-lg hover:bg-[#003b6d] transition-colors"
            >
              Đăng Nhập Ngay
            </button>
          </div>
        )}

        {currentPage === 'about' && (
          <AboutPage onNavigate={setCurrentPage} />
        )}

        {currentPage === 'contact' && (
          <ContactPage />
        )}
      </main>

      {/* Course Detail Modal */}
      {selectedCourse && !paymentCourse && (
        <CourseDetailModal
          course={selectedCourse}
          onClose={() => setSelectedCourse(null)}
          onEnroll={handleInitiatePayment}
          isEnrolled={currentUser?.enrolledCourses.some(c => c.courseId === selectedCourse.id)}
        />
      )}

      {/* Payment QR Modal */}
      {paymentCourse && (
        <PaymentModal
          course={paymentCourse}
          onClose={() => setPaymentCourse(null)}
          onSuccess={handlePaymentSuccess}
          userEmail={currentUser?.email}
          userName={currentUser?.fullName}
        />
      )}

      {/* Footer */}
      <Footer onNavigate={setCurrentPage} />
    </div>
  );
}

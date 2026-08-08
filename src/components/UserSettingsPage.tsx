import React, { useState } from 'react';
import { UserProfile, EnrolledCourse, PageType } from '../types';
import { User, Shield, BookOpen, Bell, Save, CheckCircle2, Award, Download, ArrowRight, Camera, Key } from 'lucide-react';

interface UserSettingsPageProps {
  user: UserProfile;
  onUpdateUser: (updatedUser: UserProfile) => void;
  onNavigate: (page: PageType) => void;
}

export const UserSettingsPage: React.FC<UserSettingsPageProps> = ({
  user,
  onUpdateUser,
  onNavigate,
}) => {
  const [activeTab, setActiveTab] = useState<'profile' | 'courses' | 'security' | 'notifications'>('profile');
  
  // Profile form state
  const [fullName, setFullName] = useState(user.fullName);
  const [phone, setPhone] = useState(user.phone);
  const [role, setRole] = useState(user.role);
  const [bio, setBio] = useState(user.bio);
  const [language, setLanguage] = useState(user.language);
  const [avatar, setAvatar] = useState(user.avatar);

  // Security password state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');

  // Notification state
  const [notifications, setNotifications] = useState(user.notifications);

  // Success toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser({
      ...user,
      fullName,
      phone,
      role,
      bio,
      language,
      avatar,
    });
    showToast('Cập nhật thông tin hồ sơ cá nhân thành công!');
  };

  const handlePasswordChange = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentPassword) {
      alert('Vui lòng nhập mật khẩu hiện tại');
      return;
    }
    if (newPassword.length < 6) {
      alert('Mật khẩu mới phải từ 6 ký tự trở lên');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      alert('Mật khẩu mới nhập lại không khớp');
      return;
    }
    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    showToast('Thay đổi mật khẩu tài khoản thành công!');
  };

  const handleToggleNotification = (key: keyof typeof notifications) => {
    const updated = {
      ...notifications,
      [key]: !notifications[key],
    };
    setNotifications(updated);
    onUpdateUser({
      ...user,
      notifications: updated,
    });
    showToast('Cài đặt thông báo đã được lưu!');
  };

  const handleAvatarChangePrompt = () => {
    const sampleAvatars = [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&auto=format&fit=crop&q=80',
    ];
    const nextAvatar = sampleAvatars[(sampleAvatars.indexOf(avatar) + 1) % sampleAvatars.length];
    setAvatar(nextAvatar);
    showToast('Đã đổi ảnh đại diện mới!');
  };

  return (
    <div className="bg-[#f9f9f9] min-h-screen py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Toast Alert */}
        {toastMessage && (
          <div className="fixed top-24 right-6 z-50 bg-[#006e06] text-white px-5 py-3 rounded-xl shadow-xl flex items-center gap-3 animate-in fade-in slide-in-from-top-4 duration-200">
            <CheckCircle2 className="w-5 h-5 shrink-0" />
            <span className="text-sm font-semibold">{toastMessage}</span>
          </div>
        )}

        {/* Page Title & User Summary Card */}
        <div className="bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 mb-8 shadow-2xs flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex items-center gap-5">
            <div className="relative group">
              <img
                src={avatar}
                alt={user.fullName}
                className="w-20 h-20 rounded-full object-cover border-2 border-[#004f8f]/30 shadow-xs"
              />
              <button
                onClick={handleAvatarChangePrompt}
                className="absolute bottom-0 right-0 bg-[#004f8f] text-white p-1.5 rounded-full hover:bg-[#003b6d] shadow-sm cursor-pointer"
                title="Đổi ảnh đại diện"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold text-gray-900">{user.fullName}</h1>
                <span className="bg-blue-50 text-[#004f8f] text-xs font-semibold px-2.5 py-0.5 rounded-md border border-blue-200">
                  MOS Candidate
                </span>
              </div>
              <p className="text-xs text-gray-500 mt-1">{user.email} • {user.phone}</p>
              <p className="text-xs text-gray-600 mt-1 font-medium">{user.role}</p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-gray-50 p-4 rounded-xl border border-gray-100 shrink-0">
            <div className="text-center px-3 border-r border-gray-200">
              <div className="text-xl font-bold text-[#004f8f]">{user.enrolledCourses.length}</div>
              <div className="text-[11px] text-gray-500 font-medium">Khóa Đã Đăng Ký</div>
            </div>
            <div className="text-center px-3">
              <div className="text-xl font-bold text-[#006e06]">{user.certificationsCount}</div>
              <div className="text-[11px] text-gray-500 font-medium">Chứng Chỉ Đạt ĐƯợc</div>
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          <aside className="lg:col-span-3 bg-white rounded-2xl border border-gray-200 p-3 shadow-2xs space-y-1">
            <button
              onClick={() => setActiveTab('profile')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'profile'
                  ? 'bg-[#004f8f] text-white shadow-xs'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <User className="w-4 h-4" />
              <span>Hồ Sơ Cá Nhân</span>
            </button>

            <button
              onClick={() => setActiveTab('courses')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'courses'
                  ? 'bg-[#004f8f] text-white shadow-xs'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <BookOpen className="w-4 h-4" />
              <span>Khóa Học Của Tôi</span>
            </button>

            <button
              onClick={() => setActiveTab('security')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'security'
                  ? 'bg-[#004f8f] text-white shadow-xs'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Shield className="w-4 h-4" />
              <span>Mật Khẩu & Bảo Mật</span>
            </button>

            <button
              onClick={() => setActiveTab('notifications')}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                activeTab === 'notifications'
                  ? 'bg-[#004f8f] text-white shadow-xs'
                  : 'text-gray-700 hover:bg-gray-100'
              }`}
            >
              <Bell className="w-4 h-4" />
              <span>Cài Đặt Thông Báo</span>
            </button>
          </aside>

          {/* Main Tab Content */}
          <main className="lg:col-span-9 bg-white rounded-2xl border border-gray-200 p-6 sm:p-8 shadow-2xs">
            
            {/* Tab 1: Profile */}
            {activeTab === 'profile' && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-6">
                  Thông Tin Cá Nhân
                </h2>

                <form onSubmit={handleSaveProfile} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Họ Và Tên
                      </label>
                      <input
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Email (Không thể đổi)
                      </label>
                      <input
                        type="email"
                        value={user.email}
                        disabled
                        className="w-full px-3.5 py-2.5 bg-gray-100 border border-gray-200 rounded-lg text-sm text-gray-500 cursor-not-allowed"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Số Điện Thoại
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                        Chức Danh / Vị Trí Công Việc
                      </label>
                      <input
                        type="text"
                        value={role}
                        onChange={(e) => setRole(e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                      Giới Thiệu Bản Thân / Mục Tiêu Chứng Chỉ MOS
                    </label>
                    <textarea
                      rows={3}
                      value={bio}
                      onChange={(e) => setBio(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                      Ngôn Ngữ Giao Diện Ưu Thích
                    </label>
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value)}
                      className="w-full sm:w-64 px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f]"
                    >
                      <option value="Tiếng Việt">Tiếng Việt</option>
                      <option value="English">English</option>
                    </select>
                  </div>

                  <div className="pt-4 border-t border-gray-100 flex justify-end">
                    <button
                      type="submit"
                      className="bg-[#004f8f] hover:bg-[#003b6d] text-white font-semibold px-6 py-2.5 rounded-lg shadow-sm transition-all flex items-center gap-2 text-sm cursor-pointer"
                    >
                      <Save className="w-4 h-4" /> Lưu Thay Đổi
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Tab 2: Enrolled Courses */}
            {activeTab === 'courses' && (
              <div>
                <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    Khóa Học Dành Cho Bạn ({user.enrolledCourses.length})
                  </h2>
                  <button
                    onClick={() => onNavigate('courses')}
                    className="text-xs font-semibold text-[#004f8f] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    + Đăng ký khóa mới
                  </button>
                </div>

                <div className="space-y-6">
                  {user.enrolledCourses.map((course: EnrolledCourse) => (
                    <div
                      key={course.courseId}
                      className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 hover:bg-white transition-all shadow-2xs"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                        <div>
                          <span className="text-[11px] font-bold text-[#004f8f] uppercase tracking-wider">
                            {course.category}
                          </span>
                          <h3 className="text-base font-bold text-gray-900">{course.title}</h3>
                          <p className="text-xs text-gray-500 mt-0.5">Truy cập lần cuối: {course.lastAccessed}</p>
                        </div>

                        {course.certificateEarned ? (
                          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-green-100 text-[#006e06] text-xs font-bold rounded-lg border border-green-200">
                            <Award className="w-4 h-4" /> Đã Đạt Chứng Chỉ MOS
                          </div>
                        ) : (
                          <span className="text-xs font-semibold text-gray-600 bg-gray-200/80 px-2.5 py-1 rounded-md self-start sm:self-auto">
                            Đang Học ({course.progress}%)
                          </span>
                        )}
                      </div>

                      {/* Progress bar */}
                      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden my-3">
                        <div
                          className={`h-2.5 rounded-full transition-all duration-500 ${
                            course.certificateEarned ? 'bg-[#006e06]' : 'bg-[#004f8f]'
                          }`}
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>

                      <div className="flex items-center justify-between text-xs text-gray-600 pt-2 border-t border-gray-200/60">
                        <span>Đã hoàn thành {course.completedLessons}/{course.totalLessons} bài học</span>
                        
                        {course.certificateEarned ? (
                          <button
                            onClick={() => alert(`Đang tải chứng chỉ MOS: ${course.certificateUrl}`)}
                            className="text-[#006e06] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            <Download className="w-3.5 h-3.5" /> Tải Chứng Chỉ (PDF)
                          </button>
                        ) : (
                          <button
                            onClick={() => onNavigate('courses')}
                            className="text-[#004f8f] font-bold hover:underline flex items-center gap-1 cursor-pointer"
                          >
                            Tiếp tục học <ArrowRight className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Tab 3: Security */}
            {activeTab === 'security' && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-6">
                  Đổi Mật Khẩu & Bảo Mật
                </h2>

                <form onSubmit={handlePasswordChange} className="space-y-5 max-w-md">
                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                      Mật Khẩu Hiện Tại
                    </label>
                    <input
                      type="password"
                      value={currentPassword}
                      onChange={(e) => setCurrentPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                      Mật Khẩu Mới
                    </label>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Tối thiểu 6 ký tự"
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                      Xác Nhận Mật Khẩu Mới
                    </label>
                    <input
                      type="password"
                      value={confirmNewPassword}
                      onChange={(e) => setConfirmNewPassword(e.target.value)}
                      placeholder="Nhập lại mật khẩu mới"
                      className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f]"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="bg-[#004f8f] hover:bg-[#003b6d] text-white font-semibold px-6 py-2.5 rounded-lg shadow-sm transition-all flex items-center gap-2 text-sm cursor-pointer pt-2"
                  >
                    <Key className="w-4 h-4" /> Cập Nhật Mật Khẩu
                  </button>
                </form>
              </div>
            )}

            {/* Tab 4: Notifications */}
            {activeTab === 'notifications' && (
              <div>
                <h2 className="text-xl font-bold text-gray-900 border-b border-gray-100 pb-4 mb-6">
                  Cài Đặt Thông Báo
                </h2>

                <div className="space-y-6 max-w-lg">
                  <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-gray-50/50">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">Cập nhật nội dung khóa học</h4>
                      <p className="text-xs text-gray-500 mt-0.5">Nhận email khi giảng viên bổ sung bài giảng & tài liệu mới</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.emailCourseUpdates}
                      onChange={() => handleToggleNotification('emailCourseUpdates')}
                      className="w-5 h-5 rounded border-gray-300 text-[#004f8f] focus:ring-[#004f8f] cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-gray-50/50">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">Nhắc nhở lịch học định kỳ</h4>
                      <p className="text-xs text-gray-500 mt-0.5">Email nhắc nhở hoàn thành tiến độ học tập hàng tuần</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.emailReminders}
                      onChange={() => handleToggleNotification('emailReminders')}
                      className="w-5 h-5 rounded border-gray-300 text-[#004f8f] focus:ring-[#004f8f] cursor-pointer"
                    />
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl border border-gray-200 bg-gray-50/50">
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">Thông báo từ trình duyệt</h4>
                      <p className="text-xs text-gray-500 mt-0.5">Hiển thị thông báo tức thì khi có kết quả thi thử MOS</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.browserNotifications}
                      onChange={() => handleToggleNotification('browserNotifications')}
                      className="w-5 h-5 rounded border-gray-300 text-[#004f8f] focus:ring-[#004f8f] cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

          </main>
        </div>

      </div>
    </div>
  );
};

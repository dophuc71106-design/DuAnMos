import React, { useState } from 'react';
import { PageType, UserProfile } from '../types';
import { Award, Mail, Lock, User, Phone, CheckCircle, AlertCircle, ArrowRight } from 'lucide-react';

interface SignUpPageProps {
  onNavigate: (page: PageType) => void;
  onSignUpSuccess: (newUser: UserProfile) => void;
}

export const SignUpPage: React.FC<SignUpPageProps> = ({
  onNavigate,
  onSignUpSuccess,
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!fullName.trim()) {
      setError('Vui lòng nhập Họ và tên');
      return;
    }
    if (!email || !email.includes('@')) {
      setError('Vui lòng nhập Email hợp lệ');
      return;
    }
    if (password.length < 6) {
      setError('Mật khẩu phải từ 6 ký tự trở lên');
      return;
    }
    if (password !== confirmPassword) {
      setError('Mật khẩu nhập lại không khớp');
      return;
    }
    if (!agreeTerms) {
      setError('Bạn cần đồng ý với Điều khoản dịch vụ & Chính sách bảo mật');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      const newUser: UserProfile = {
        id: `user-${Date.now()}`,
        fullName: fullName.trim(),
        email: email.trim(),
        phone: phone.trim() || '0901234567',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        role: 'Học viên mới / MOS Candidate',
        bio: 'Học viên vừa gia nhập nền tảng đào tạo MOS Mastery.',
        language: 'Tiếng Việt',
        joinedDate: new Date().toLocaleDateString('vi-VN'),
        certificationsCount: 0,
        enrolledCourses: [],
        notifications: {
          emailCourseUpdates: true,
          emailPromotions: true,
          emailReminders: true,
          browserNotifications: true,
        },
      };
      onSignUpSuccess(newUser);
    }, 700);
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-gray-200 shadow-lg">
        
        {/* Header */}
        <div className="text-center">
          <button
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 text-2xl font-bold text-[#004f8f] mb-2 focus:outline-hidden"
          >
            <div className="w-9 h-9 rounded-lg bg-[#004f8f] text-white flex items-center justify-center">
              <Award className="w-5 h-5" />
            </div>
            <span>MOS Mastery</span>
          </button>
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight mt-1">
            Tạo Tài Khoản Học Viên
          </h2>
          <p className="mt-1.5 text-xs text-gray-500">
            Bắt đầu lộ trình luyện thi chứng chỉ Microsoft Office Specialist hôm nay
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        <form className="mt-6 space-y-4" onSubmit={handleSubmit}>
          
          {/* Full Name */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Họ Và Tên
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="vd: Nguyễn Văn Minh"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
              />
            </div>
          </div>

          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Địa Chỉ Email
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vd: minh.nguyen@example.com"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Số Điện Thoại (Tùy chọn)
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="0901234567"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Mật Khẩu
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Tối thiểu 6 ký tự"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
              />
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1">
              Nhập Lại Mật Khẩu
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Xác nhận lại mật khẩu"
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
              />
            </div>
          </div>

          {/* Terms checkbox */}
          <div className="flex items-start pt-1">
            <input
              id="agree-terms"
              type="checkbox"
              checked={agreeTerms}
              onChange={(e) => setAgreeTerms(e.target.checked)}
              className="w-4 h-4 mt-0.5 rounded border-gray-300 text-[#004f8f] focus:ring-[#004f8f] cursor-pointer"
            />
            <label htmlFor="agree-terms" className="ml-2 block text-xs text-gray-600 leading-normal cursor-pointer">
              Tôi đồng ý với <a href="#terms" onClick={(e) => e.preventDefault()} className="text-[#004f8f] underline">Điều khoản dịch vụ</a> và <a href="#privacy" onClick={(e) => e.preventDefault()} className="text-[#004f8f] underline">Chính sách bảo mật MOS Mastery</a>
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#006e06] hover:bg-[#005504] text-white font-semibold py-3 px-4 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-50 mt-2"
          >
            {loading ? 'Đang khởi tạo tài khoản...' : 'Tạo Tài Khoản Ngay'}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>

        </form>

        <div className="mt-6 pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-600">
            Đã có tài khoản?{' '}
            <button
              onClick={() => onNavigate('signin')}
              className="text-[#004f8f] font-bold hover:underline cursor-pointer"
            >
              Đăng nhập ngay
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};

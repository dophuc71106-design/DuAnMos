import React, { useState } from 'react';
import { PageType, UserProfile } from '../types';
import { Award, Mail, Lock, ArrowRight, Check, AlertCircle, Eye, EyeOff } from 'lucide-react';

interface SignInPageProps {
  onNavigate: (page: PageType) => void;
  onSignInSuccess: (user: UserProfile) => void;
  defaultUser: UserProfile;
}

export const SignInPage: React.FC<SignInPageProps> = ({
  onNavigate,
  onSignInSuccess,
  defaultUser,
}) => {
  const [email, setEmail] = useState(defaultUser.email);
  const [password, setPassword] = useState('password123');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (!email || !email.includes('@')) {
      setError('Vui lòng nhập địa chỉ Email hợp lệ');
      return;
    }
    if (!password || password.length < 6) {
      setError('Mật khẩu tối thiểu 6 ký tự');
      return;
    }

    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      onSignInSuccess({
        ...defaultUser,
        email: email,
      });
    }, 600);
  };

  const handleQuickDemoUser = () => {
    setEmail(defaultUser.email);
    setPassword('password123');
    onSignInSuccess(defaultUser);
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-gray-50/50">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl border border-gray-200 shadow-lg">
        
        {/* Brand Header */}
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
          <h2 className="text-2xl font-extrabold text-gray-900 tracking-tight mt-2">
            Đăng Nhập Tài Khoản
          </h2>
          <p className="mt-2 text-xs text-gray-500">
            Chào mừng bạn quay trở lại với hệ thống đào tạo chứng chỉ MOS quốc tế
          </p>
        </div>

        {/* Demo Account Quick Login Box */}
        <div className="p-3.5 bg-blue-50/80 border border-blue-200 rounded-xl">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#004f8f]">🚀 Đăng nhập nhanh với tài khoản học viên mẫu:</span>
            <button
              type="button"
              onClick={handleQuickDemoUser}
              className="text-xs font-bold text-white bg-[#004f8f] hover:bg-[#003b6d] px-3 py-1 rounded-md shadow-2xs transition-colors cursor-pointer"
            >
              Vào Ngay
            </button>
          </div>
          <p className="text-[11px] text-gray-600 mt-1">
            Email: <span className="font-mono text-gray-800">{defaultUser.email}</span>
          </p>
        </div>

        {error && (
          <div className="p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
            <span>{error}</span>
          </div>
        )}

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          
          {/* Email */}
          <div>
            <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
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
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white transition-colors"
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider">
                Mật Khẩu
              </label>
              <a
                href="#forgot"
                onClick={(e) => {
                  e.preventDefault();
                  alert('Liên kết đặt lại mật khẩu đã được gửi đến email của bạn!');
                }}
                className="text-xs text-[#004f8f] font-semibold hover:underline"
              >
                Quên mật khẩu?
              </a>
            </div>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type={showPassword ? 'text' : 'password'}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-900 focus:outline-hidden focus:border-[#004f8f] focus:bg-white transition-colors"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center">
            <input
              id="remember-me"
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-gray-300 text-[#004f8f] focus:ring-[#004f8f] cursor-pointer"
            />
            <label htmlFor="remember-me" className="ml-2 block text-xs text-gray-700 cursor-pointer">
              Ghi nhớ đăng nhập trên thiết bị này
            </label>
          </div>

          {/* Submit button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#004f8f] hover:bg-[#003b6d] text-white font-semibold py-3 px-4 rounded-lg shadow-sm transition-all flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-50"
          >
            {loading ? 'Đang xác thực...' : 'Đăng Nhập'}
            {!loading && <ArrowRight className="w-4 h-4" />}
          </button>
        </form>

        {/* Divider */}
        <div className="mt-6 pt-6 border-t border-gray-100 text-center">
          <p className="text-xs text-gray-600">
            Chưa có tài khoản học viên?{' '}
            <button
              onClick={() => onNavigate('signup')}
              className="text-[#004f8f] font-bold hover:underline cursor-pointer"
            >
              Đăng ký tài khoản ngay
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};

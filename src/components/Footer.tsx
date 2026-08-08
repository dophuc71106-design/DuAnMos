import React from 'react';
import { Award, Globe } from 'lucide-react';
import { PageType } from '../types';

interface FooterProps {
  onNavigate: (page: PageType) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#eeeeee] dark:bg-gray-900 border-t border-gray-200 mt-16 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Info */}
          <div className="flex flex-col space-y-3">
            <div className="flex items-center gap-2 text-xl font-bold text-[#004f8f] dark:text-blue-400">
              <Award className="w-6 h-6 text-[#004f8f]" />
              <span>MOS Mastery</span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Nền tảng đào tạo MOS chuyên nghiệp, chuẩn quốc tế Certiport Microsoft Office Specialist.
            </p>
          </div>

          {/* Links */}
          <div className="flex flex-col space-y-2">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
              Liên Kết
            </h4>
            <button
              onClick={() => onNavigate('home')}
              className="text-left text-sm text-gray-600 dark:text-gray-400 hover:text-[#004f8f] transition-colors"
            >
              Trang Chủ
            </button>
            <button
              onClick={() => onNavigate('courses')}
              className="text-left text-sm text-gray-600 dark:text-gray-400 hover:text-[#004f8f] transition-colors"
            >
              Danh Sách Khóa Học
            </button>
            <button
              onClick={() => onNavigate('about')}
              className="text-left text-sm text-gray-600 dark:text-gray-400 hover:text-[#004f8f] transition-colors"
            >
              Lộ Trình Chứng Chỉ
            </button>
            <button
              onClick={() => onNavigate('contact')}
              className="text-left text-sm text-gray-600 dark:text-gray-400 hover:text-[#004f8f] transition-colors"
            >
              Liên Hệ & Hỗ Trợ
            </button>
          </div>

          {/* Legal */}
          <div className="flex flex-col space-y-2">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
              Pháp Lý
            </h4>
            <a href="#privacy" onClick={(e) => e.preventDefault()} className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#004f8f] transition-colors">
              Chính Sách Bảo Mật (Privacy Policy)
            </a>
            <a href="#terms" onClick={(e) => e.preventDefault()} className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#004f8f] transition-colors">
              Điều Khoản Dịch Vụ (Terms of Service)
            </a>
            <a href="#rules" onClick={(e) => e.preventDefault()} className="text-sm text-gray-600 dark:text-gray-400 hover:text-[#004f8f] transition-colors">
              Quy Định Thi MOS Quốc Tế
            </a>
          </div>

          {/* Accreditation */}
          <div className="flex flex-col space-y-2">
            <h4 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-2">
              Chất Lượng & Chứng Nhận
            </h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Chương trình chuẩn theo khung Certiport Microsoft Office Specialist 365 / 2019 / 2016.
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-[#006e06]">
              <span className="w-2 h-2 rounded-full bg-[#006e06] animate-pulse"></span>
              Đối Tác Đào Tạo MOS Ủy Quyền
            </div>
          </div>

        </div>

        {/* Sub-footer copyright & lang */}
        <div className="mt-12 pt-6 border-t border-gray-300 dark:border-gray-800 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© 2024 MOS Mastery. All rights reserved.</p>
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-gray-400" />
            <span>Tiếng Việt (VN) / English (US)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

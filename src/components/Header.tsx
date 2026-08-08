import React, { useState } from 'react';
import { PageType, UserProfile } from '../types';
import { Award, Menu, X, User, LogOut, Settings, BookOpen, Search, CheckCircle2 } from 'lucide-react';

interface HeaderProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  currentUser: UserProfile | null;
  onSignOut: () => void;
  searchQuery?: string;
  onSearchChange?: (query: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPage,
  onNavigate,
  currentUser,
  onSignOut,
  searchQuery = '',
  onSearchChange,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);

  const navItems: { label: string; page: PageType }[] = [
    { label: 'Trang Chủ', page: 'home' },
    { label: 'Khóa Học', page: 'courses' },
    { label: 'Giới Thiệu', page: 'about' },
    { label: 'Liên Hệ', page: 'contact' },
  ];

  return (
    <header className="bg-white border-b border-gray-100 sticky top-0 z-50 shadow-xs transition-all duration-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <button
          onClick={() => {
            onNavigate('home');
            setMobileMenuOpen(false);
          }}
          className="flex items-center gap-2 text-xl sm:text-2xl font-bold text-[#004f8f] hover:opacity-90 transition-opacity focus:outline-hidden"
        >
          <div className="w-10 h-10 rounded-lg bg-[#004f8f] text-white flex items-center justify-center shadow-xs">
            <Award className="w-6 h-6" />
          </div>
          <span className="tracking-tight">MOS Mastery</span>
        </button>

        {/* Search Bar - Shown if on courses page or on desktop when onSearchChange provided */}
        {currentPage === 'courses' && onSearchChange && (
          <div className="hidden md:flex items-center relative max-w-md w-full mx-6">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm kiếm khóa học MOS (Excel, Word...)"
              className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-hidden focus:border-[#004f8f] focus:bg-white transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => onSearchChange('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 text-xs font-semibold"
              >
                Xóa
              </button>
            )}
          </div>
        )}

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-1 h-full">
          {navItems.map((item) => {
            const isActive = currentPage === item.page;
            return (
              <button
                key={item.page}
                onClick={() => onNavigate(item.page)}
                className={`px-4 h-20 flex items-center text-sm font-medium transition-all relative border-b-2 ${
                  isActive
                    ? 'text-[#004f8f] border-[#004f8f] font-semibold'
                    : 'text-gray-600 border-transparent hover:text-[#004f8f] hover:border-gray-200'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Right Actions / Auth buttons */}
        <div className="hidden md:flex items-center gap-3">
          {currentUser ? (
            <div className="relative">
              <button
                onClick={() => setUserDropdownOpen(!userDropdownOpen)}
                className="flex items-center gap-3 p-1.5 rounded-lg hover:bg-gray-50 transition-colors border border-gray-200/80"
              >
                <img
                  src={currentUser.avatar}
                  alt={currentUser.fullName}
                  className="w-9 h-9 rounded-full object-cover border border-[#004f8f]/20"
                />
                <div className="text-left hidden lg:block">
                  <div className="text-xs font-semibold text-gray-900 leading-tight">
                    {currentUser.fullName}
                  </div>
                  <div className="text-[11px] text-gray-500 font-medium">
                    {currentUser.role.split('/')[0]}
                  </div>
                </div>
              </button>

              {/* User Dropdown */}
              {userDropdownOpen && (
                <div
                  className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-lg border border-gray-100 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150"
                  onMouseLeave={() => setUserDropdownOpen(false)}
                >
                  <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50">
                    <p className="text-sm font-semibold text-gray-900">{currentUser.fullName}</p>
                    <p className="text-xs text-gray-500 truncate">{currentUser.email}</p>
                    <div className="mt-2 inline-flex items-center gap-1 text-[11px] font-medium text-[#006e06] bg-green-50 px-2 py-0.5 rounded-full border border-green-200">
                      <CheckCircle2 className="w-3 h-3" /> {currentUser.certificationsCount} Đã hoàn thành
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      onNavigate('settings');
                      setUserDropdownOpen(false);
                    }}
                    className={`w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 hover:bg-gray-50 transition-colors ${
                      currentPage === 'settings' ? 'text-[#004f8f] font-semibold bg-blue-50/50' : 'text-gray-700'
                    }`}
                  >
                    <Settings className="w-4 h-4 text-gray-400" />
                    Cài đặt tài khoản
                  </button>

                  <button
                    onClick={() => {
                      onNavigate('settings');
                      setUserDropdownOpen(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 hover:bg-gray-50 text-gray-700 transition-colors"
                  >
                    <BookOpen className="w-4 h-4 text-gray-400" />
                    Khóa học của tôi
                  </button>

                  <div className="my-1 border-t border-gray-100"></div>

                  <button
                    onClick={() => {
                      onSignOut();
                      setUserDropdownOpen(false);
                    }}
                    className="w-full px-4 py-2.5 text-left text-sm flex items-center gap-2.5 text-red-600 hover:bg-red-50 transition-colors font-medium"
                  >
                    <LogOut className="w-4 h-4" />
                    Đăng xuất
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2.5">
              <button
                onClick={() => onNavigate('signin')}
                className="px-4 py-2 text-sm font-medium text-[#004f8f] bg-transparent border border-[#004f8f] rounded-lg hover:bg-blue-50 transition-all"
              >
                Đăng Nhập
              </button>
              <button
                onClick={() => onNavigate('signup')}
                className="px-4 py-2 text-sm font-medium text-white bg-[#004f8f] rounded-lg hover:bg-[#003b6d] shadow-xs active:scale-95 transition-all"
              >
                Đăng Ký
              </button>
            </div>
          )}
        </div>

        {/* Mobile Menu Toggle Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-gray-600 hover:text-[#004f8f] focus:outline-hidden"
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-6 space-y-3 animate-in slide-in-from-top duration-200">
          {currentPage === 'courses' && onSearchChange && (
            <div className="relative mb-3">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm khóa học..."
                className="w-full pl-9 pr-3 py-2 bg-gray-50 border border-gray-200 rounded-lg text-sm"
              />
            </div>
          )}

          <div className="flex flex-col space-y-1">
            {navItems.map((item) => (
              <button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  currentPage === item.page
                    ? 'bg-blue-50 text-[#004f8f] font-semibold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
            {currentUser ? (
              <>
                <div className="flex items-center gap-3 px-3 py-2 bg-gray-50 rounded-lg mb-1">
                  <img src={currentUser.avatar} alt={currentUser.fullName} className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <div className="font-semibold text-sm text-gray-900">{currentUser.fullName}</div>
                    <div className="text-xs text-gray-500">{currentUser.email}</div>
                  </div>
                </div>
                <button
                  onClick={() => {
                    onNavigate('settings');
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
                >
                  <Settings className="w-4 h-4 text-[#004f8f]" /> Cài đặt & Khóa học của tôi
                </button>
                <button
                  onClick={() => {
                    onSignOut();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4" /> Đăng xuất
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => {
                    onNavigate('signin');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-sm font-medium text-[#004f8f] border border-[#004f8f] rounded-lg"
                >
                  Đăng Nhập
                </button>
                <button
                  onClick={() => {
                    onNavigate('signup');
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-sm font-medium text-white bg-[#004f8f] rounded-lg"
                >
                  Đăng Ký
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

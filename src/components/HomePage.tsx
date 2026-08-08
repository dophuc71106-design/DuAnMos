import React, { useState } from 'react';
import { PageType, Course } from '../types';
import { Award, ArrowRight, CheckCircle, ShieldCheck, Sparkles, BookOpen, FileText, BarChart3, Presentation, Mail, Users, Star } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
  featuredCourses: Course[];
  onSelectCourse: (course: Course) => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  featuredCourses,
  onSelectCourse,
}) => {
  const [roadmapModalOpen, setRoadmapModalOpen] = useState(false);

  return (
    <div className="w-full bg-white">
      {/* Hero Section matching Image #1 */}
      <section className="relative w-full bg-white overflow-hidden py-10 md:py-20 border-b border-gray-100">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-white via-white/85 to-transparent z-10 hidden md:block"></div>
          <img
            src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=1600&auto=format&fit=crop&q=80"
            alt="MOS Mastery Hero background"
            className="w-full h-full object-cover object-right opacity-20 md:opacity-90"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 min-h-[520px] flex items-center">
          <div className="max-w-2xl py-6">
            
            {/* International Badge */}
            <div className="inline-flex items-center gap-2 bg-[#d3e3ff] text-[#001c39] px-3.5 py-1.5 rounded-full text-xs font-semibold mb-6 border border-[#004f8f]/20 shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-[#004f8f]" />
              <span>Chứng chỉ Quốc tế</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight sm:leading-tight">
              Chinh Phục Microsoft Office Specialist (MOS) -{' '}
              <span className="text-[#004f8f] block mt-1 sm:mt-2">
                Nâng Tầm Sự Nghiệp
              </span>
            </h1>

            {/* Description */}
            <p className="mt-5 text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
              Trang bị kỹ năng tin học văn phòng chuẩn quốc tế, tự tin thăng tiến và khẳng định giá trị bản thân trong môi trường làm việc hiện đại cùng chuyên gia.
            </p>

            {/* CTA Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => onNavigate('courses')}
                className="bg-[#006e06] hover:bg-[#005504] text-white font-semibold px-6 py-3.5 rounded-lg shadow-sm hover:shadow-md transition-all active:scale-98 flex items-center justify-center gap-2 text-base cursor-pointer"
              >
                Khám Phá Khóa Học
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={() => setRoadmapModalOpen(true)}
                className="bg-white border border-gray-300 text-gray-800 hover:bg-gray-50 font-semibold px-6 py-3.5 rounded-lg transition-all active:scale-98 flex items-center justify-center gap-2 text-base shadow-2xs cursor-pointer"
              >
                Xem Lộ Trình Mẫu
              </button>
            </div>

            {/* Highlights bullet points */}
            <div className="mt-10 grid grid-cols-3 gap-4 pt-6 border-t border-gray-200/60 max-w-md">
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                <CheckCircle className="w-4 h-4 text-[#006e06]" />
                <span>Thi thử Gmetrix</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                <CheckCircle className="w-4 h-4 text-[#006e06]" />
                <span>Cam kết Pass 100%</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-700">
                <CheckCircle className="w-4 h-4 text-[#006e06]" />
                <span>Cấp chứng chỉ MOS</span>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* MOS Suite Applications Overview */}
      <section className="py-16 bg-gray-50/50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
              Trọn Bộ Chứng Chỉ Microsoft Office Specialist
            </h2>
            <p className="mt-3 text-sm sm:text-base text-gray-600">
              Lựa chọn ứng dụng Microsoft phù hợp với nhu cầu học tập và công việc của bạn
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            {/* Excel */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-2xs hover:shadow-md transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#004f8f] transition-colors">
                MOS Excel
              </h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Phân tích dữ liệu, xử lý bảng tính phức tạp, hàm Nâng cao & tự động hóa PivotTable.
              </p>
              <button
                onClick={() => onNavigate('courses')}
                className="mt-4 text-xs font-semibold text-[#004f8f] flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
              >
                Xem khóa học Excel <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Word */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-2xs hover:shadow-md transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#004f8f] transition-colors">
                MOS Word
              </h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Soạn thảo văn bản chuyên nghiệp, Mail Merge, trộn thư, chỉ mục tự động & định dạng chuẩn.
              </p>
              <button
                onClick={() => onNavigate('courses')}
                className="mt-4 text-xs font-semibold text-[#004f8f] flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
              >
                Xem khóa học Word <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* PowerPoint */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-2xs hover:shadow-md transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Presentation className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#004f8f] transition-colors">
                MOS PowerPoint
              </h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Thiết kế Slide thuyết trình ấn tượng, chuyển cảnh Morph, 3D Models & kỹ năng trình chiếu.
              </p>
              <button
                onClick={() => onNavigate('courses')}
                className="mt-4 text-xs font-semibold text-[#004f8f] flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
              >
                Xem khóa học PowerPoint <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Outlook */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200/80 shadow-2xs hover:shadow-md transition-all hover:-translate-y-1 group">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <Mail className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-gray-900 group-hover:text-[#004f8f] transition-colors">
                MOS Outlook
              </h3>
              <p className="text-xs text-gray-500 mt-2 leading-relaxed">
                Tối ưu hóa hòm thư, quản lý thời gian, lịch làm việc, quy trình Quick Steps & công việc.
              </p>
              <button
                onClick={() => onNavigate('courses')}
                className="mt-4 text-xs font-semibold text-[#004f8f] flex items-center gap-1 group-hover:gap-2 transition-all cursor-pointer"
              >
                Xem khóa học Outlook <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Featured Courses Preview Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#006e06] uppercase tracking-wider mb-2">
                <Sparkles className="w-4 h-4" /> Nổi Bật Nhất
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-gray-900">
                Các Khóa Học Được Đăng Ký Nhiều Nhất
              </h2>
            </div>
            <button
              onClick={() => onNavigate('courses')}
              className="text-sm font-semibold text-[#004f8f] hover:underline flex items-center gap-1 cursor-pointer"
            >
              Xem tất cả khóa học ({featuredCourses.length}) <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredCourses.slice(0, 3).map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl border border-gray-200 overflow-hidden shadow-2xs hover:shadow-lg transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 overflow-hidden bg-gray-100">
                    <img
                      src={course.image}
                      alt={course.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-gray-900 text-xs font-bold px-2.5 py-1 rounded-md shadow-xs">
                      {course.level}
                    </span>
                    {course.badge && (
                      <span className="absolute top-3 left-3 bg-[#004f8f] text-white text-xs font-medium px-2.5 py-1 rounded-md shadow-xs">
                        {course.badge}
                      </span>
                    )}
                  </div>

                  <div className="p-6">
                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2 font-medium">
                      <span className="text-[#004f8f] font-bold uppercase tracking-wider">
                        {course.category}
                      </span>
                      <div className="text-right">
                        <div className="text-base font-black text-[#006e06]">
                          {new Intl.NumberFormat('vi-VN').format(course.priceVnd || (course.price * 10000 > 100000 ? course.price * 10000 : 998000))} VNĐ
                        </div>
                        <div className="text-[10px] text-gray-400 font-medium">~${course.price} USD</div>
                      </div>
                    </div>

                    <h3
                      onClick={() => onSelectCourse(course)}
                      className="text-lg font-bold text-gray-900 group-hover:text-[#004f8f] transition-colors line-clamp-2 cursor-pointer"
                    >
                      {course.title}
                    </h3>

                    <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                      {course.description}
                    </p>

                    <div className="flex items-center gap-2 mt-4 pt-4 border-t border-gray-100">
                      <img
                        src={course.instructor.avatar}
                        alt={course.instructor.name}
                        className="w-7 h-7 rounded-full object-cover"
                      />
                      <span className="text-xs font-medium text-gray-700">
                        {course.instructor.name}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2 flex items-center justify-between text-xs text-gray-500 border-t border-gray-50">
                  <div className="flex items-center gap-1 font-semibold text-amber-500">
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>{course.rating}</span>
                    <span className="text-gray-400 font-normal">({course.reviewsCount})</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-3.5 h-3.5 text-gray-400" />
                    <span>{course.studentsCount.toLocaleString()} học viên</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Roadmap Modal */}
      {roadmapModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative border border-gray-100 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setRoadmapModalOpen(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-lg font-bold p-2"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 text-[#004f8f] text-sm font-bold uppercase tracking-wider mb-1">
              <Award className="w-5 h-5" /> Lộ Trình Đào Tạo MOS Chuẩn Quốc Tế
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Lộ Trình Từng Bước Đến MOS Master
            </h3>

            <div className="space-y-6 my-6">
              <div className="flex gap-4 p-4 rounded-xl bg-blue-50/60 border border-blue-100">
                <div className="w-8 h-8 rounded-full bg-[#004f8f] text-white flex items-center justify-center font-bold text-sm shrink-0">
                  1
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-base">Giai Đoạn 1: Nền Tảng Associate (Word / Excel / PowerPoint)</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    Thời lượng: 2 - 3 tuần. Thành thạo các tính năng cơ bản & nâng cao thông dụng trong môi trường văn phòng.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl bg-green-50/60 border border-green-100">
                <div className="w-8 h-8 rounded-full bg-[#006e06] text-white flex items-center justify-center font-bold text-sm shrink-0">
                  2
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-base">Giai Đoạn 2: Luyện Đề Mô Phỏng Thi Thật trên Gmetrix</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    Thời lượng: 1 - 2 tuần. Thực hành 100% đề thi thử sát với đề thi Certiport quốc tế, làm chủ thời gian thi 50 phút.
                  </p>
                </div>
              </div>

              <div className="flex gap-4 p-4 rounded-xl bg-purple-50/60 border border-purple-100">
                <div className="w-8 h-8 rounded-full bg-purple-700 text-white flex items-center justify-center font-bold text-sm shrink-0">
                  3
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-base">Giai Đoạn 3: Nâng Cấp Trình Độ Expert & Nhận Bằng Master</h4>
                  <p className="text-xs text-gray-600 mt-1">
                    Chinh phục MOS Excel Expert & MOS Word Expert để tự động sở hữu danh hiệu cao nhất MOS Master do Microsoft trực tiếp cấp.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-gray-100 flex justify-end gap-3">
              <button
                onClick={() => setRoadmapModalOpen(false)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Đóng
              </button>
              <button
                onClick={() => {
                  setRoadmapModalOpen(false);
                  onNavigate('courses');
                }}
                className="px-5 py-2 text-sm font-medium text-white bg-[#004f8f] hover:bg-[#003b6d] rounded-lg shadow-xs"
              >
                Bắt Đầu Học Ngay
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

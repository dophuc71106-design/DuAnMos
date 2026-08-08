import React, { useState } from 'react';
import { Course } from '../types';
import { X, Star, Users, CheckCircle, Clock, BookOpen, Award, ShieldCheck, ArrowRight } from 'lucide-react';

interface CourseDetailModalProps {
  course: Course;
  onClose: () => void;
  onEnroll: (course: Course) => void;
  isEnrolled?: boolean;
}

export const CourseDetailModal: React.FC<CourseDetailModalProps> = ({
  course,
  onClose,
  onEnroll,
  isEnrolled = false,
}) => {
  const [enrolling, setEnrolling] = useState(false);

  const handleEnrollClick = () => {
    setEnrolling(true);
    setTimeout(() => {
      setEnrolling(false);
      onEnroll(course);
    }, 200);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-in fade-in duration-150">
      <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative border border-gray-200">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/80 backdrop-blur-md p-2 rounded-full text-gray-500 hover:text-gray-900 transition-colors shadow-2xs"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Course Banner */}
        <div className="relative h-56 sm:h-64 overflow-hidden bg-gray-900">
          <img
            src={course.image}
            alt={course.title}
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent"></div>

          <div className="absolute bottom-6 left-6 right-6 text-white">
            <div className="flex items-center gap-2 mb-2">
              <span className="bg-[#004f8f] text-white text-xs font-bold px-2.5 py-0.5 rounded-md">
                MOS {course.category}
              </span>
              <span className="bg-white/20 text-white text-xs font-semibold px-2.5 py-0.5 rounded-md backdrop-blur-md">
                Level: {course.level}
              </span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold leading-tight">{course.title}</h2>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8 space-y-6">
          
          {/* Rating, students & instructor bar */}
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gray-100">
            <div className="flex items-center gap-4 text-xs font-medium text-gray-600">
              <div className="flex items-center gap-1 font-bold text-amber-500">
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-sm">{course.rating}</span>
                <span className="text-gray-400">({course.reviewsCount} đánh giá)</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Users className="w-4 h-4 text-gray-400" />
                <span>{course.studentsCount.toLocaleString()} học viên</span>
              </div>
              <span>•</span>
              <div className="flex items-center gap-1">
                <Clock className="w-4 h-4 text-gray-400" />
                <span>{course.duration}</span>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <img
                src={course.instructor.avatar}
                alt={course.instructor.name}
                className="w-9 h-9 rounded-full object-cover border border-gray-200"
              />
              <div>
                <div className="text-xs font-bold text-gray-900">{course.instructor.name}</div>
                <div className="text-[11px] text-gray-500">{course.instructor.role}</div>
              </div>
            </div>
          </div>

          {/* Course description */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-2">
              Mô Tả Khóa Học
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">{course.description}</p>
          </div>

          {/* Features list */}
          <div>
            <h3 className="text-sm font-bold text-gray-900 uppercase tracking-wider mb-3">
              Quyền Lợi & Kiến Thức Thu Được
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {course.features.map((feature, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-gray-700 bg-gray-50 p-3 rounded-xl border border-gray-100">
                  <CheckCircle className="w-4 h-4 text-[#006e06] shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pricing & CTA */}
          <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-4 bg-gray-50/80 p-5 rounded-2xl">
            <div>
              <div className="text-xs text-gray-500 font-medium">Học phí trọn gói (Chuyển khoản QR MB Bank):</div>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#006e06]">
                  {new Intl.NumberFormat('vi-VN').format(course.priceVnd || (course.price * 10000 > 100000 ? course.price * 10000 : 998000))} VNĐ
                </span>
                <span className="text-xs text-gray-500 font-semibold bg-gray-200/80 px-2 py-0.5 rounded">
                  ~${course.price} USD
                </span>
              </div>
            </div>

            {isEnrolled ? (
              <div className="inline-flex items-center gap-2 px-5 py-3 bg-green-100 text-[#006e06] font-bold text-sm rounded-xl border border-green-200">
                <CheckCircle className="w-5 h-5" /> Bạn Đã Đăng Ký Khóa Học Này
              </div>
            ) : (
              <button
                onClick={handleEnrollClick}
                disabled={enrolling}
                className="w-full sm:w-auto bg-[#006e06] hover:bg-[#005504] text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer text-sm"
              >
                {enrolling ? 'Đang mở mã QR...' : 'Thanh Toán QR & Đăng Ký Ngay'}
                {!enrolling && <ArrowRight className="w-4 h-4" />}
              </button>
            )}
          </div>

        </div>

      </div>
    </div>
  );
};

import React from 'react';
import { PageType } from '../types';
import { Award, ShieldCheck, CheckCircle2, Star, Users, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageType) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 bg-blue-50 text-[#004f8f] px-3.5 py-1.5 rounded-full text-xs font-bold mb-4 border border-blue-200">
            <ShieldCheck className="w-4 h-4" /> Về Nền Tảng MOS Mastery
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
            Nền Tảng Đào Tạo Tin Học Văn Phòng Chuẩn Quốc Tế Hàng Đầu
          </h1>
          <p className="mt-4 text-base text-gray-600 leading-relaxed">
            Sứ mệnh của MOS Mastery là mang lại phương pháp học tập thực chiến, giúp sinh viên và người đi làm làm chủ các công cụ Microsoft Office, tự tin đạt chứng chỉ MOS quốc tế do Microsoft trực tiếp cấp.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-center">
            <div className="text-3xl font-extrabold text-[#004f8f]">15,000+</div>
            <div className="text-xs font-semibold text-gray-600 mt-1">Học Viên Đã Tốt Nghiệp</div>
          </div>
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-center">
            <div className="text-3xl font-extrabold text-[#006e06]">98.5%</div>
            <div className="text-xs font-semibold text-gray-600 mt-1">Tỷ Lệ Đạt Chứng Chỉ Lần 1</div>
          </div>
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-center">
            <div className="text-3xl font-extrabold text-purple-700">100%</div>
            <div className="text-xs font-semibold text-gray-600 mt-1">Mô Phỏng Thi Thật Gmetrix</div>
          </div>
          <div className="p-6 rounded-2xl bg-gray-50 border border-gray-200 text-center">
            <div className="text-3xl font-extrabold text-amber-500">4.9 / 5</div>
            <div className="text-xs font-semibold text-gray-600 mt-1">Đánh Giá Từ Học Viên</div>
          </div>
        </div>

        {/* Why Choose MOS Mastery */}
        <div className="bg-gray-50 rounded-3xl p-8 md:p-12 border border-gray-200/80 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            Tại Sao Nên Chọn MOS Mastery?
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-[#004f8f] flex items-center justify-center font-bold mb-4">
                01
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">Giáo Trình Cập Nhật Mới Nhất</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Nội dung học liên tục bám sát ma trận đề thi MOS 365 mới nhất từ Microsoft & Certiport, không học tràn lan.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-green-100 text-[#006e06] flex items-center justify-center font-bold mb-4">
                02
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">Phần Mềm Thi Thử Thực Tế</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Thực hành trên hệ thống máy giả lập giống 100% giao diện thi thật, quen thuộc với áp lực thời gian.
              </p>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs">
              <div className="w-10 h-10 rounded-xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold mb-4">
                03
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-2">Giảng Viên Chuyên Gia Đạt MOS Master</h3>
              <p className="text-xs text-gray-600 leading-relaxed">
                Đội ngũ giáo viên giàu kinh nghiệm, trực tiếp giải đáp thắc mắc 1-1 cho học viên trong suốt quá trình học.
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="text-center bg-[#004f8f] text-white rounded-3xl p-8 md:p-12 shadow-lg">
          <h2 className="text-2xl sm:text-3xl font-extrabold">Sẵn Sàng Chinh Phục Chứng Chỉ MOS?</h2>
          <p className="mt-2 text-sm text-blue-100 max-w-xl mx-auto">
            Bắt đầu với khóa học Word, Excel hoặc PowerPoint ngay hôm nay và nhận ưu đãi học phí lên tới 30%.
          </p>
          <button
            onClick={() => onNavigate('courses')}
            className="mt-6 bg-[#006e06] hover:bg-[#005504] text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            Khám Phá Danh Sách Khóa Học <ArrowRight className="w-5 h-5" />
          </button>
        </div>

      </div>
    </div>
  );
};

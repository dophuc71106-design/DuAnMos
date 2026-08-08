import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setName('');
      setEmail('');
      setMessage('');
      setSubmitted(false);
      alert('Cảm ơn bạn đã gửi liên hệ! Tư vấn viên MOS Mastery sẽ phản hồi trong vòng 24 giờ.');
    }, 1500);
  };

  return (
    <div className="bg-[#f9f9f9] min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h1 className="text-3xl font-extrabold text-gray-900">Liên Hệ Hỗ Trợ & Tư Vấn MOS</h1>
          <p className="mt-2 text-sm text-gray-600">
            Bạn có câu hỏi về khóa học, lộ trình thi hoặc đăng ký thi MOS quốc tế? Đội ngũ tư vấn sẵn sàng giải đáp.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-blue-50 text-[#004f8f] flex items-center justify-center shrink-0 font-bold">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">Trụ Sở Trung Tâm</h3>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  Tòa nhà Landmark, 720A Điện Biên Phủ, Phường 22, Q. Bình Thạnh, TP. Hồ Chí Minh
                </p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-green-50 text-[#006e06] flex items-center justify-center shrink-0 font-bold">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">Hotline Tư Vấn Đào Tạo</h3>
                <p className="text-xs text-gray-600 mt-1 font-mono font-semibold">
                  1900 6868 - (028) 3822 9999
                </p>
                <p className="text-[11px] text-gray-400 mt-0.5">Giờ làm việc: 08:00 - 21:00 (Thứ 2 - Chủ Nhật)</p>
              </div>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-2xs flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-700 flex items-center justify-center shrink-0 font-bold">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-gray-900">Email Hỗ Trợ Học Viên</h3>
                <p className="text-xs text-gray-600 mt-1 font-mono">
                  support@mosmastery.edu.vn
                </p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-2xl border border-gray-200 shadow-2xs">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Gửi Yêu Cầu Tư Vấn Mẫu</h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Họ và tên của bạn
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nguyễn Văn A"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Địa chỉ Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@example.com"
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 uppercase tracking-wider mb-1.5">
                  Nội dung cần tư vấn
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tôi cần tư vấn lộ trình học MOS Excel Expert dành cho sinh viên..."
                  className="w-full px-3.5 py-2.5 bg-gray-50 border border-gray-200 rounded-lg text-sm focus:outline-hidden focus:border-[#004f8f] focus:bg-white"
                />
              </div>

              <button
                type="submit"
                disabled={submitted}
                className="w-full bg-[#004f8f] hover:bg-[#003b6d] text-white font-semibold py-3 rounded-lg shadow-xs transition-all flex items-center justify-center gap-2 text-sm cursor-pointer disabled:opacity-50"
              >
                {submitted ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" /> Đang gửi yêu cầu...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" /> Gửi Tin Nhắn Liên Hệ
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </div>
  );
};

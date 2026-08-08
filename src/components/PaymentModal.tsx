import React, { useState } from 'react';
import { Course } from '../types';
import {
  X,
  QrCode,
  Copy,
  Check,
  ShieldCheck,
  Upload,
  ArrowRight,
  Sparkles,
  Building2,
  User,
  CreditCard,
  FileText,
  DollarSign,
  AlertCircle,
  Loader2,
  CheckCircle2,
  Download
} from 'lucide-react';

interface PaymentModalProps {
  course: Course;
  onClose: () => void;
  onSuccess: (course: Course) => void;
  userEmail?: string;
  userName?: string;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({
  course,
  onClose,
  onSuccess,
  userEmail,
  userName
}) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [verifying, setVerifying] = useState(false);
  const [verified, setVerified] = useState(false);
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [transactionRef, setTransactionRef] = useState<string>('');

  // Calculate course-specific price in VND
  const courseVndAmount = course.priceVnd || (course.price * 10000 > 100000 ? course.price * 10000 : 998000);
  const formattedVndAmount = new Intl.NumberFormat('vi-VN').format(courseVndAmount) + ' VND';

  // Fixed bank details as provided by the user image
  const bankInfo = {
    bankName: 'Ngân hàng TMCP Quân đội (MBBank)',
    bankShort: 'MB Bank',
    accountName: 'DO HONG PHUC',
    accountNumber: '094*****809',
    rawAccountNumber: '0940000809', // For QR generation
    amountVnd: formattedVndAmount,
    numericAmount: courseVndAmount,
    transferContent: `Hoc Vien Thanh Toan`,
  };

  const handleCopy = (text: string, fieldName: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(fieldName);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleReceiptUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setReceiptImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVerifyPayment = () => {
    setVerifying(true);
    // Simulate automated bank API reconciliation check
    setTimeout(() => {
      setVerifying(false);
      setVerified(true);
      setTimeout(() => {
        onSuccess(course);
      }, 1200);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4 overflow-y-auto animate-in fade-in duration-200">
      <div className="bg-white rounded-3xl max-w-2xl w-full my-6 shadow-2xl relative border border-gray-100 overflow-hidden">
        
        {/* Header */}
        <div className="bg-gradient-to-r from-[#003b6d] to-[#004f8f] px-6 py-5 text-white relative">
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-white/10 hover:bg-white/20 p-2 rounded-full text-white transition-colors cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-2 mb-1 text-sky-200 text-xs font-semibold uppercase tracking-wider">
            <QrCode className="w-4 h-4" /> Thanh Toán Học Phí Qua Mã QR MB Bank
          </div>
          <h2 className="text-xl sm:text-2xl font-bold pr-8">{course.title}</h2>
          <p className="text-xs text-sky-100 mt-1 flex items-center gap-2">
            <span>Mã khóa học: <strong className="text-white">{course.id.toUpperCase()}</strong></span>
            <span>•</span>
            <span>Cấp độ: <strong className="text-white">{course.level}</strong></span>
          </p>
        </div>

        {/* Modal Content */}
        <div className="p-5 sm:p-6 space-y-6">
          
          {verified ? (
            /* Success View */
            <div className="text-center py-10 space-y-4">
              <div className="w-20 h-20 bg-emerald-100 text-[#006e06] rounded-full flex items-center justify-center mx-auto shadow-inner animate-bounce">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold text-gray-900">Xác Nhận Thanh Toán Thành Công!</h3>
              <p className="text-sm text-gray-600 max-w-md mx-auto">
                Hệ thống đã nhận được học phí chuyển khoản cho khóa học <strong className="text-gray-900">{course.title}</strong>. Khóa học đã được kích hoạt trong tài khoản của bạn.
              </p>
              <div className="pt-4">
                <div className="inline-flex items-center gap-2 text-xs text-emerald-700 bg-emerald-50 px-4 py-2 rounded-full font-medium border border-emerald-200">
                  <Sparkles className="w-4 h-4" /> Đang chuyển hướng đến góc học tập của bạn...
                </div>
              </div>
            </div>
          ) : (
            <>
              {/* Top Banner Notice */}
              <div className="bg-amber-50 border border-amber-200 rounded-2xl p-3.5 flex items-start gap-3">
                <ShieldCheck className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                <div className="text-xs text-amber-900 leading-relaxed">
                  Quét mã QR bằng ứng dụng ngân hàng hoặc MoMo. Nội dung chuyển khoản phải ghi đúng <strong>{bankInfo.transferContent}</strong> để hệ thống duyệt tự động trong vài giây.
                </div>
              </div>

              {/* Grid Layout: QR Code on Left, Info on Right */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
                
                {/* Left: Interactive QR Card matching user's image */}
                <div className="md:col-span-6 flex flex-col items-center bg-gray-50 p-5 rounded-2xl border border-gray-200 shadow-xs">
                  
                  {/* QR Image Container */}
                  <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm w-full max-w-[280px] text-center">
                    <div className="relative aspect-square w-full bg-white flex items-center justify-center rounded-lg overflow-hidden border border-gray-100">
                      
                      {/* VietQR Dynamic standard image with MB Bank info and course price */}
                      <img
                        src={`https://img.vietqr.io/image/MB-0940000809-compact2.png?amount=${bankInfo.numericAmount}&addInfo=Hoc%20Vien%20Thanh%20Toan&accountName=DO%20HONG%20PHUC`}
                        alt={`Mã QR Thanh Toán ${course.title}`}
                        className="w-full h-full object-contain"
                        referrerPolicy="no-referrer"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />

                    </div>

                    {/* QR Details Text (Identical to image) */}
                    <div className="mt-3 pt-3 border-t border-gray-100 text-center space-y-1">
                      <div className="text-[11px] text-gray-500 font-medium">Tên chủ TK: <strong className="text-gray-900 font-bold">{bankInfo.accountName}</strong></div>
                      <div className="text-xs font-bold text-[#004f8f]">Số TK: {bankInfo.accountNumber}</div>
                      <div className="text-sm font-extrabold text-[#004f8f]">Số tiền: {bankInfo.amountVnd}</div>
                      <div className="text-xs font-bold text-[#004f8f]">Nội dung CK: {bankInfo.transferContent}</div>
                      <div className="text-[10px] text-gray-500 pt-1 font-medium">{bankInfo.bankName}</div>
                    </div>
                  </div>

                  <a
                    href={`https://img.vietqr.io/image/MB-0940000809-compact2.png?amount=${bankInfo.numericAmount}&addInfo=Hoc%20Vien%20Thanh%20Toan&accountName=DO%20HONG%20PHUC`}
                    download={`MBBank_QR_${course.id}.png`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-3 text-xs text-[#004f8f] font-semibold hover:underline inline-flex items-center gap-1.5"
                  >
                    <Download className="w-3.5 h-3.5" /> Tải mã QR về máy
                  </a>
                </div>

                {/* Right: Banking Details & Copy Buttons */}
                <div className="md:col-span-6 space-y-3">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                    Thông Tin Chuyển Khoản Trực Tiếp
                  </h3>

                  {/* Bank Name */}
                  <div className="bg-white p-3 rounded-xl border border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <Building2 className="w-4 h-4 text-[#004f8f]" />
                      <div>
                        <div className="text-[11px] text-gray-500">Ngân hàng thụ hưởng</div>
                        <div className="text-xs font-bold text-gray-900">{bankInfo.bankShort}</div>
                      </div>
                    </div>
                    <span className="text-[10px] bg-blue-50 text-[#004f8f] font-bold px-2 py-0.5 rounded">MB Bank</span>
                  </div>

                  {/* Account Name */}
                  <div className="bg-white p-3 rounded-xl border border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <User className="w-4 h-4 text-[#004f8f]" />
                      <div>
                        <div className="text-[11px] text-gray-500">Tên chủ tài khoản</div>
                        <div className="text-xs font-bold text-gray-900">{bankInfo.accountName}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy(bankInfo.accountName, 'accountName')}
                      className="text-xs text-[#004f8f] hover:text-[#003b6d] font-semibold flex items-center gap-1 p-1"
                    >
                      {copiedField === 'accountName' ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                    </button>
                  </div>

                  {/* Account Number */}
                  <div className="bg-white p-3 rounded-xl border border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <CreditCard className="w-4 h-4 text-[#004f8f]" />
                      <div>
                        <div className="text-[11px] text-gray-500">Số tài khoản</div>
                        <div className="text-sm font-extrabold text-[#004f8f]">{bankInfo.accountNumber}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy(bankInfo.accountNumber, 'accountNumber')}
                      className="text-xs bg-blue-50 text-[#004f8f] hover:bg-blue-100 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedField === 'accountNumber' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-600" /> Đã chép
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Sao chép
                        </>
                      )}
                    </button>
                  </div>

                  {/* Amount */}
                  <div className="bg-white p-3 rounded-xl border border-gray-200 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <DollarSign className="w-4 h-4 text-[#006e06]" />
                      <div>
                        <div className="text-[11px] text-gray-500">Số tiền thanh toán</div>
                        <div className="text-base font-black text-[#006e06]">{bankInfo.amountVnd}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy(String(bankInfo.numericAmount), 'amount')}
                      className="text-xs bg-green-50 text-[#006e06] hover:bg-green-100 px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-colors cursor-pointer"
                    >
                      {copiedField === 'amount' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-green-600" /> Đã chép
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Sao chép
                        </>
                      )}
                    </button>
                  </div>

                  {/* Transfer Content */}
                  <div className="bg-blue-50/70 p-3 rounded-xl border border-blue-200 flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <FileText className="w-4 h-4 text-[#004f8f]" />
                      <div>
                        <div className="text-[11px] text-gray-600 font-medium">Nội dung chuyển khoản (bắt buộc)</div>
                        <div className="text-xs font-bold text-gray-900">{bankInfo.transferContent}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleCopy(bankInfo.transferContent, 'content')}
                      className="text-xs bg-[#004f8f] text-white hover:bg-[#003b6d] px-2.5 py-1 rounded-lg font-bold flex items-center gap-1 transition-colors cursor-pointer shadow-2xs"
                    >
                      {copiedField === 'content' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-white" /> Đã chép
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" /> Sao chép
                        </>
                      )}
                    </button>
                  </div>

                </div>

              </div>

              {/* Upload Receipt / Transaction Ref (Optional) */}
              <div className="pt-2 border-t border-gray-100 space-y-3">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-gray-700 flex items-center gap-1.5 cursor-pointer">
                    <Upload className="w-4 h-4 text-gray-500" />
                    <span>Tải ảnh biên lai giao dịch (tùy chọn)</span>
                  </label>
                  {receiptImage && (
                    <span className="text-xs text-green-600 font-bold flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Đã đính kèm biên lai
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleReceiptUpload}
                    id="receipt-file-input"
                    className="hidden"
                  />
                  <label
                    htmlFor="receipt-file-input"
                    className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-xs font-semibold rounded-xl border border-gray-300 cursor-pointer transition-colors inline-flex items-center gap-1.5"
                  >
                    <Upload className="w-3.5 h-3.5" /> Chọn ảnh chuyển khoản...
                  </label>

                  <input
                    type="text"
                    placeholder="Nhập mã giao dịch (nếu có)..."
                    value={transactionRef}
                    onChange={(e) => setTransactionRef(e.target.value)}
                    className="flex-1 text-xs px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:border-[#004f8f]"
                  />
                </div>

                {receiptImage && (
                  <div className="relative w-24 h-24 rounded-lg overflow-hidden border border-gray-300 shadow-xs">
                    <img src={receiptImage} alt="Biên lai" className="w-full h-full object-cover" />
                    <button
                      onClick={() => setReceiptImage(null)}
                      className="absolute top-1 right-1 bg-black/60 text-white rounded-full p-0.5 hover:bg-black"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                )}
              </div>

              {/* Action Buttons */}
              <div className="pt-4 border-t border-gray-100 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="text-[11px] text-gray-500 text-center sm:text-left">
                  Cần hỗ trợ thanh toán? Hotline/Zalo: <strong className="text-gray-900">0987 654 321</strong>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    onClick={onClose}
                    disabled={verifying}
                    className="w-1/2 sm:w-auto px-5 py-2.5 text-xs font-bold text-gray-600 hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
                  >
                    Hủy bỏ
                  </button>

                  <button
                    onClick={handleVerifyPayment}
                    disabled={verifying}
                    className="w-1/2 sm:w-auto bg-[#006e06] hover:bg-[#005504] text-white text-xs font-bold px-6 py-3 rounded-xl shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {verifying ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        <span>Đang kiểm tra MB Bank...</span>
                      </>
                    ) : (
                      <>
                        <span>Tôi Đã Chuyển Khoản</span>
                        <ArrowRight className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </div>
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
};

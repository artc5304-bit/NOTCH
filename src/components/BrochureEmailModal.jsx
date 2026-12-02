import React, { useState, useEffect } from 'react';
import { X, Monitor, Smartphone } from 'lucide-react';

export default function BrochureEmailModal({
  isOpen,
  onClose,
  onSuccess,
  fileName = 'NOTCH_Product_Brochure.pdf',
  fileUrl = '/assets/NOTCH_Product_Brochure.pdf',
  desktopFileName,
  desktopFileUrl,
  mobileFileName,
  mobileFileUrl,
}) {
  const [email, setEmail] = useState('');
  const hasVariants = Boolean(desktopFileUrl && mobileFileUrl);
  const [format, setFormat] = useState('desktop');

  useEffect(() => {
    if (isOpen && hasVariants) {
      setFormat(window.innerWidth < 768 ? 'mobile' : 'desktop');
    }
  }, [isOpen, hasVariants]);

  if (!isOpen) return null;

  const activeUrl = hasVariants
    ? format === 'mobile'
      ? mobileFileUrl
      : desktopFileUrl
    : fileUrl;
  const activeName = hasVariants
    ? format === 'mobile'
      ? mobileFileName || 'NOTCH_Tableware_Catalog_Mobile.pdf'
      : desktopFileName || 'NOTCH_Tableware_Catalog_Desktop.pdf'
    : fileName;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;

    // Trigger browser file download
    const link = document.createElement('a');
    link.href = activeUrl;
    link.setAttribute('download', activeName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    const submittedEmail = email.trim();
    setEmail('');
    onClose?.();
    onSuccess?.(submittedEmail);
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="bg-[#FAF7F2] text-[#1B251D] w-full max-w-sm rounded-2xl p-6 border border-[#D9D1C2] shadow-2xl relative"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close popup"
          className="absolute top-4 right-4 text-[#4B584F] hover:text-[#19241C] p-1 rounded-full hover:bg-[#EAE2D5] transition-colors cursor-pointer"
        >
          <X size={18} />
        </button>

        <h3 className="text-lg font-extrabold text-[#19241C] font-['Outfit'] pr-6">
          Download Brochure
        </h3>
        <p className="text-xs text-[#4B584F] mt-1">
          Enter your email to download the PDF catalogue.
        </p>

        {hasVariants && (
          <div className="mt-4 grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#EDE6D8] border border-[#DED5C3]">
            <button
              type="button"
              onClick={() => setFormat('desktop')}
              className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                format === 'desktop'
                  ? 'bg-[#28543E] text-white shadow-xs'
                  : 'text-[#3B473E] hover:text-[#19241C]'
              }`}
            >
              <Monitor size={14} />
              <span>Desktop (A4)</span>
            </button>
            <button
              type="button"
              onClick={() => setFormat('mobile')}
              className={`flex items-center justify-center gap-1.5 py-2 px-2.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                format === 'mobile'
                  ? 'bg-[#28543E] text-white shadow-xs'
                  : 'text-[#3B473E] hover:text-[#19241C]'
              }`}
            >
              <Smartphone size={14} />
              <span>Mobile (9:16)</span>
            </button>
          </div>
        )}

        <form onSubmit={handleSubmit} className="mt-4 space-y-3">
          <input
            type="email"
            required
            autoFocus
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#D5CCC0] text-sm text-[#19241C] focus:outline-none focus:border-[#28543E]"
          />
          <button
            type="submit"
            className="w-full bg-[#28543E] hover:bg-[#1E4231] text-white py-2.5 rounded-xl font-semibold text-sm transition-all active:scale-[0.99] cursor-pointer"
          >
            {hasVariants
              ? `Download ${format === 'mobile' ? 'Mobile' : 'Desktop'} PDF`
              : 'Download PDF'}
          </button>
        </form>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Download, X } from 'lucide-react';

const DISMISS_KEY = 'savoria_install_banner_dismissed';

// Faqat Android brauzerda va ilova hali o'rnatilmagan/ochilmagan holatda ko'rinadi.
export const InstallAppBanner: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const isAndroid = /android/i.test(navigator.userAgent);
      const isInApp =
        window.matchMedia('(display-mode: standalone)').matches ||
        document.referrer.startsWith('android-app://');
      let dismissed = false;
      try {
        dismissed = sessionStorage.getItem(DISMISS_KEY) === '1';
      } catch {
        /* storage mavjud emas */
      }
      setVisible(isAndroid && !isInApp && !dismissed);
    } catch {
      setVisible(false);
    }
  }, []);

  if (!visible) return null;

  const handleClose = () => {
    setVisible(false);
    try {
      sessionStorage.setItem(DISMISS_KEY, '1');
    } catch {
      /* storage mavjud emas */
    }
  };

  return (
    <div className="w-full bg-gradient-to-r from-[#2a1d0d] via-[#1f160b] to-[#2a1d0d] border-b border-[#d4af37]/40 px-3 py-2 text-xs text-white">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <img src="/icon-192.png" alt="" className="w-7 h-7 rounded-lg shrink-0" />
          <span className="text-neutral-200 truncate">Savoria ilovasini yuklab oling</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href="/savoria.apk"
            download="Savoria.apk"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#d4af37] text-black font-bold hover:bg-[#e5c158] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            Yuklab olish
          </a>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Yopish"
            className="p-1 text-neutral-400 hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useState } from 'react';
import { Download, Smartphone, X, Share, PlusSquare, WifiOff } from 'lucide-react';
import { usePWAInstall, useOnlineStatus } from '../hooks/usePWAInstall';

interface PWAInstallPromptProps {
  variant?: 'banner' | 'menu';
  onAction?: () => void;
}

export const PWAInstallPrompt: React.FC<PWAInstallPromptProps> = ({
  variant = 'banner',
  onAction,
}) => {
  const {
    isMobile,
    isInstalled,
    isInstallable,
    isIOS,
    isDismissed,
    dismissBanner,
    install,
  } = usePWAInstall();

  const [showIOSGuide, setShowIOSGuide] = useState(false);
  const [iconError, setIconError] = useState(false);

  // Only show on mobile devices when the app is NOT already installed
  if (!isMobile || isInstalled) {
    return null;
  }

  if (variant === 'banner' && isDismissed) {
    return null;
  }

  const handleIOSClick = async () => {
    if (isInstallable) {
      await install();
      onAction?.();
      return;
    }
    setShowIOSGuide(true);
  };

  return (
    <>
      {variant === 'banner' ? (
        <div
          role="region"
          aria-label="Ilovani o‘rnatish"
          className="md:hidden w-full bg-gradient-to-r from-[#1c160b] via-[#131521] to-[#1c160b] border-b border-[#d4af37]/35 px-3 py-1.5 text-xs text-white"
        >
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 min-w-0">
              <div className="w-6 h-6 rounded-lg bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center shrink-0 overflow-hidden">
                {iconError ? (
                  <Smartphone className="w-3.5 h-3.5 text-[#d4af37]" />
                ) : (
                  <img
                    src="/pwa-192x192.png"
                    alt=""
                    className="w-full h-full object-cover"
                    onError={() => setIconError(true)}
                  />
                )}
              </div>
              <span className="text-[11px] text-neutral-200 font-medium truncate">
                Savoria mobil ilovasi
              </span>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              {isIOS ? (
                <button
                  type="button"
                  onClick={handleIOSClick}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e6c14c] text-neutral-950 font-bold text-[11px] hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3 h-3" />
                  <span>Ilovani o‘rnatish</span>
                </button>
              ) : (
                <a
                  href="/savoria.apk"
                  download="Savoria.apk"
                  onClick={() => onAction?.()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-gradient-to-r from-[#d4af37] to-[#e6c14c] text-neutral-950 font-bold text-[11px] hover:brightness-110 active:scale-95 transition-all shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <Download className="w-3 h-3" />
                  <span>Ilovani o‘rnatish</span>
                </a>
              )}

              <button
                type="button"
                onClick={dismissBanner}
                aria-label="Eslatmani yopish"
                className="p-1 rounded-md text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      ) : isIOS ? (
        <button
          type="button"
          onClick={handleIOSClick}
          className="md:hidden w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#1d170c] to-[#131624] border border-[#d4af37]/45 hover:border-[#d4af37] text-left transition-all active:scale-[0.99] cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-lg bg-[#d4af37]/15 text-[#d4af37] shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#d4af37]">Ilovani o‘rnatish</div>
              <div className="text-[10px] text-neutral-400 truncate">
                Bosh ekranga tezkor ilova sifatida qo‘shish
              </div>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#d4af37] text-neutral-950 font-bold text-[10px] uppercase tracking-wide shrink-0 flex items-center gap-1">
            <Download className="w-3 h-3" />
            <span>O‘rnatish</span>
          </span>
        </button>
      ) : (
        <a
          href="/savoria.apk"
          download="Savoria.apk"
          onClick={() => onAction?.()}
          className="md:hidden w-full flex items-center justify-between p-3 rounded-xl bg-gradient-to-r from-[#1d170c] to-[#131624] border border-[#d4af37]/45 hover:border-[#d4af37] text-left transition-all active:scale-[0.99] cursor-pointer"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="p-2 rounded-lg bg-[#d4af37]/15 text-[#d4af37] shrink-0">
              <Smartphone className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <div className="text-xs font-bold text-[#d4af37]">Ilovani o‘rnatish</div>
              <div className="text-[10px] text-neutral-400 truncate">
                Android ilovasini (.apk) yuklab olish
              </div>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-[#d4af37] text-neutral-950 font-bold text-[10px] uppercase tracking-wide shrink-0 flex items-center gap-1">
            <Download className="w-3 h-3" />
            <span>Yuklab olish</span>
          </span>
        </a>
      )}

      {/* iOS Safari install instructions (since iOS doesn't support .apk or beforeinstallprompt) */}
      {showIOSGuide && (
        <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-4">
          <div className="w-full max-w-sm rounded-2xl bg-[#10121c] border border-[#d4af37]/40 p-5 shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#d4af37]/15 border border-[#d4af37]/40 flex items-center justify-center text-[#d4af37]">
                  <Smartphone className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-serif font-bold text-sm text-white">
                    Ilovani o‘rnatish
                  </h3>
                  <p className="text-[11px] text-neutral-400">
                    iPhone / iPad (Safari)
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                aria-label="Yopish"
                className="p-1.5 rounded-lg bg-[#181b29] text-neutral-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ol className="space-y-2.5 text-xs text-neutral-300">
              <li className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#151826] border border-[#24293d]">
                <Share className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>
                  1. Safari pastki panelidagi <strong className="text-white">Ulashish</strong> (Share) tugmasini bosing.
                </span>
              </li>
              <li className="flex items-start gap-2.5 p-2.5 rounded-xl bg-[#151826] border border-[#24293d]">
                <PlusSquare className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                <span>
                  2. Pastga surib, <strong className="text-white">«Ekranning boshiga qo‘shish»</strong> (Add to Home Screen) bandini tanlang.
                </span>
              </li>
            </ol>

            <button
              type="button"
              onClick={() => {
                setShowIOSGuide(false);
                onAction?.();
              }}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#e6c14c] text-neutral-950 font-bold text-xs uppercase tracking-wider cursor-pointer"
            >
              Tushunarli
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div className="fixed bottom-16 md:bottom-4 left-3 z-[90] flex items-center gap-2 rounded-xl bg-amber-500/95 px-3 py-1.5 text-[11px] font-bold text-neutral-950 shadow-lg backdrop-blur-sm">
      <WifiOff className="w-3.5 h-3.5 shrink-0" />
      <span>Oflayn rejim — keshlangan ma’lumotlar</span>
    </div>
  );
};

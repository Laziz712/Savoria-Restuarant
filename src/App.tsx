/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { RestaurantProvider, useRestaurant } from './context/RestaurantContext';
import { Navbar } from './components/Navbar';
import { CustomerMenuView } from './views/CustomerMenuView';
import { AdminHubView } from './views/AdminHubView';
import { WaiterOrderView } from './views/WaiterOrderView';
import { ThermalReceiptModal } from './components/ThermalReceiptModal';
import { AdminLoginModal } from './components/AdminLoginModal';
import { RealtimeToastBanner } from './components/RealtimeToastBanner';
import { AdminPushNotificationModal } from './components/AdminPushNotificationModal';
import { PushNotificationToast } from './components/PushNotificationToast';
import { QrDigitalMenuView } from './views/QrDigitalMenuView';
import { LandingPageView } from './views/LandingPageView';
import { SuperadminDashboardView } from './views/SuperadminDashboardView';
import { TenantBanner } from './components/TenantBanner';
import { PWAInstallPrompt, OfflineIndicator } from './components/PWAInstallBanner';
import { 
  ShoppingBag, UtensilsCrossed, ShieldCheck, Lock, Mail, Instagram, Bell,
  AlertTriangle, Home, Sparkles, PlusCircle
} from 'lucide-react';

const AppContent: React.FC = () => {
  const { 
    activeRoute, setRoute, isAdminAuthenticated, 
    setShowAdminLoginModal, orders, t,
    isMenuOnlyMode, currentTableContext, callWaiterFromTable,
    currentPath, navigateTo, settings, currentTenant, tenantSlug, isDemoMode,
    isTenantNotFound, isCheckingTenant
  } = useRestaurant();

  const [waiterCalledMob, setWaiterCalledMob] = React.useState(false);

  const handleAdminNavClick = () => {
    if (!isAdminAuthenticated) {
      setShowAdminLoginModal(true);
    } else {
      setRoute('admin');
    }
  };

  const pendingOrdersCount = orders.filter(o => o.status !== 'yopildi').length;
  const normalizedPath = (currentPath || '/').split('?')[0].replace(/\/+$/, '') || '/';

  // 1. Landing Page (Root URL /)
  if (normalizedPath === '/') {
    return (
      <LandingPageView 
        onOpenDemo={(sub) => navigateTo(sub ? `/demo/${sub}` : '/demo')} 
        onOpenSuperadmin={() => navigateTo('/superadmin')}
      />
    );
  }

  // 2. Buy Modal opened on Landing Page (/buy)
  if (normalizedPath === '/buy') {
    return (
      <LandingPageView 
        onOpenDemo={(sub) => navigateTo(sub ? `/demo/${sub}` : '/demo')} 
        onOpenSuperadmin={() => navigateTo('/superadmin')}
        initialBuyModalOpen={true} 
      />
    );
  }

  // 3. Superadmin Control Center (/superadmin)
  if (normalizedPath === '/superadmin') {
    return (
      <SuperadminDashboardView 
        onBackToHome={() => navigateTo('/')} 
      />
    );
  }

  // 4. Tenant Verification Loader (prevents flashing fake data before DB check completes)
  if (isCheckingTenant) {
    return (
      <div className="min-h-screen bg-[#08090f] text-[#eaeaea] flex items-center justify-center p-4 font-sans">
        <div className="text-center space-y-4">
          <div className="w-12 h-12 rounded-2xl border-2 border-[#d4af37]/30 border-t-[#d4af37] animate-spin mx-auto" />
          <div className="space-y-1">
            <p className="font-serif text-lg font-bold text-white tracking-wide">Yuklanmoqda...</p>
            <p className="text-xs text-neutral-400 font-mono">Restoran ma'lumotlari tekshirilmoqda</p>
          </div>
        </div>
      </div>
    );
  }

  // 5. 404 ERROR for unknown restaurant slugs or invalid paths
  if (isTenantNotFound) {
    return (
      <div className="min-h-screen bg-[#07080d] text-[#eaeaea] flex items-center justify-center p-4 sm:p-6 font-sans selection:bg-[#d4af37]/30">
        <div className="w-full max-w-lg rounded-3xl bg-[#0f111a] border border-rose-500/30 p-7 sm:p-10 text-center shadow-2xl space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-400 flex items-center justify-center mx-auto">
            <AlertTriangle className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <div className="inline-block px-3 py-1 rounded-full bg-rose-500/15 border border-rose-500/30 text-rose-400 font-mono font-bold text-xs tracking-widest uppercase">
              404 ERROR
            </div>
            <h1 className="font-serif font-bold text-2xl sm:text-3xl text-white">
              Restoran yoki sahifa topilmadi
            </h1>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Siz kiritgan manzil tizimda ro‘yxatdan o‘tmagan yoki mavjud emas. Faqat faol restoran sahifalari,{' '}
              <span className="font-mono text-neutral-300">/demo</span> va{' '}
              <span className="font-mono text-neutral-300">/superadmin</span> ishlaydi.
            </p>
          </div>

          <div className="px-4 py-2.5 rounded-xl bg-[#090a10] border border-[#222638] text-xs font-mono text-rose-300 break-all">
            {currentPath || '/'}
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() => navigateTo('/')}
              className="flex-1 py-3 px-4 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#e6c14c] text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:brightness-110 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Bosh Sahifa</span>
            </button>
            <button
              type="button"
              onClick={() => navigateTo('/demo')}
              className="flex-1 py-3 px-4 rounded-xl bg-[#161926] hover:bg-[#1f2436] text-white border border-[#2a3048] text-xs font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#d4af37]" />
              <span>Demoni Ko‘rish</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => navigateTo('/buy')}
            className="w-full py-2.5 px-4 rounded-xl bg-transparent hover:bg-white/5 text-neutral-400 hover:text-[#d4af37] text-xs font-medium transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            <span>O‘z restoraningiz uchun tizim ochmoqchimisiz?</span>
          </button>
        </div>
      </div>
    );
  }

  // When QR code is scanned or table mode is active: Render strictly the pure OsonMenu-style Digital QR Menu!
  if (isMenuOnlyMode) {
    return (
      <div className="min-h-screen bg-[#08090f] text-[#eaeaea] font-sans selection:bg-[#d4af37]/30 selection:text-white">
        <PWAInstallPrompt variant="banner" />
        <PushNotificationToast />
        <QrDigitalMenuView />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#090a0f] text-[#eaeaea] flex flex-col font-sans selection:bg-[#d4af37]/30 selection:text-white overflow-x-clip w-full">
      {/* Mobile PWA Install Check Banner (shown on mobile if not yet installed) */}
      <PWAInstallPrompt variant="banner" />

      {/* Multi-Tenant SaaS Banner (Demo Mode, Subscription Expired/Warning) */}
      <TenantBanner />

      {/* Top Navbar strictly containing Menyu, Ofitsiant and Admin Panel */}
      <Navbar />

      {/* Main View Router */}
      <div className="flex-1 min-w-0 w-full pb-20 md:pb-0">
        {activeRoute === 'mijoz' && <CustomerMenuView />}
        {activeRoute === 'ofitsiant' && <WaiterOrderView />}
        {['admin', 'kassa', 'oshxona', 'dostafka', 'xisobot'].includes(activeRoute) && (
          isAdminAuthenticated ? (
            <AdminHubView />
          ) : (
            <div className="min-h-[70vh] flex items-center justify-center p-4">
              <div className="w-full max-w-md rounded-3xl bg-[#10121c] border border-[#d4af37]/40 p-6 sm:p-8 text-center shadow-2xl space-y-5">
                <div className="w-14 h-14 rounded-2xl bg-[#d4af37]/15 border border-[#d4af37]/40 text-[#d4af37] flex items-center justify-center mx-auto">
                  <Lock className="w-7 h-7" />
                </div>
                <div className="space-y-1.5">
                  <h2 className="font-serif font-bold text-xl text-white">
                    {isDemoMode ? 'DEMO ADMIN PANEL' : `${settings.name || currentTenant?.name || 'Restoran'} Admin Panel`}
                  </h2>
                  <p className="text-xs text-neutral-400">
                    Kassa (POS), Oshxona, Stollar va Hisobotlarni ochish uchun admin parolini kiriting.
                  </p>
                </div>

                {isDemoMode && (
                  <div className="p-3 rounded-xl bg-[#1a160c] border border-[#d4af37]/40 text-xs font-mono text-amber-200">
                    Demo Admin Paroli: <b className="text-[#d4af37] text-sm">admin123</b>
                  </div>
                )}

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowAdminLoginModal(true)}
                    className="w-full py-3 rounded-xl bg-gradient-to-r from-[#d4af37] to-[#e6c14c] text-neutral-950 font-bold text-xs uppercase tracking-wider shadow-lg hover:brightness-110 transition-all cursor-pointer"
                  >
                    Admin Panelga Kirish
                  </button>
                  <button
                    type="button"
                    onClick={() => setRoute('mijoz')}
                    className="w-full py-2.5 rounded-xl bg-[#161926] hover:bg-[#1f2436] text-neutral-300 border border-[#282d42] text-xs font-semibold transition-colors cursor-pointer"
                  >
                    Menyuga Qaytish
                  </button>
                </div>
              </div>
            </div>
          )
        )}
      </div>

      {/* Mobile Sticky Bottom Navigation Bar (Phone-friendly touch controls) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0d0e15]/95 backdrop-blur-lg border-t border-[#232738] px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] flex items-center justify-around shadow-2xl">
        {isMenuOnlyMode ? (
          /* Table Guest Mode: Only Menu & Call Waiter Controls */
          <>
            <button
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex flex-col items-center gap-1 py-1 px-4 rounded-lg text-[11px] font-medium text-[#d4af37]"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Shohona Menyu</span>
            </button>

            <button
              onClick={() => {
                callWaiterFromTable(currentTableContext || 'Stol');
                setWaiterCalledMob(true);
                setTimeout(() => setWaiterCalledMob(false), 3500);
              }}
              className={`flex items-center gap-1.5 py-1.5 px-4 rounded-xl text-xs font-bold transition-all shadow-md active:scale-95 ${
                waiterCalledMob
                  ? 'bg-emerald-500 text-neutral-950'
                  : 'bg-gradient-to-r from-amber-500 to-amber-600 text-neutral-950 shadow-amber-500/20'
              }`}
            >
              <Bell className="w-3.5 h-3.5" />
              <span>{waiterCalledMob ? 'Chaqirildi!' : 'Ofitsiantni Chaqirish'}</span>
            </button>

            <div className="flex flex-col items-center text-[10px] font-mono text-neutral-400">
              <span className="text-amber-400 font-bold">📍 {currentTableContext || 'Stol'}</span>
              <span className="text-[9px] text-emerald-400">Jonli Menyu</span>
            </div>
          </>
        ) : (
          /* Standard Full Navigation */
          <>
            <button
              onClick={() => setRoute('mijoz')}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[11px] font-medium transition-colors ${
                activeRoute === 'mijoz'
                  ? 'text-[#d4af37]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span>{t('nav_menu')}</span>
            </button>

            <button
              onClick={() => setRoute('ofitsiant')}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[11px] font-medium transition-colors ${
                activeRoute === 'ofitsiant'
                  ? 'text-[#d4af37]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <UtensilsCrossed className="w-4 h-4" />
              <span>{t('nav_waiter')}</span>
            </button>

            <button
              onClick={handleAdminNavClick}
              className={`flex flex-col items-center gap-1 py-1 px-3 rounded-lg text-[11px] font-medium transition-colors relative ${
                activeRoute === 'admin'
                  ? 'text-[#d4af37]'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              <div className="relative">
                {isAdminAuthenticated ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Lock className="w-4 h-4" />
                )}
                {pendingOrdersCount > 0 && (
                  <span className="absolute -top-1 -right-2 w-3.5 h-3.5 bg-[#d4af37] text-neutral-950 font-bold text-[9px] rounded-full flex items-center justify-center">
                    {pendingOrdersCount}
                  </span>
                )}
              </div>
              <span>{t('nav_admin')}</span>
            </button>
          </>
        )}
      </div>

      {/* Real-Time Live Notification Toast Banner */}
      <RealtimeToastBanner />

      {/* Real-Time Push Notification Alert Toast (Waiter, Customer, Table alerts) */}
      <PushNotificationToast />

      {/* Admin Real-Time Push Notification Composer Modal */}
      <AdminPushNotificationModal />

      {/* Admin Security Password Login Modal */}
      <AdminLoginModal />

      {/* Thermal Receipt Modal (Active when check opened or paid) */}
      <ThermalReceiptModal />

      {/* Footer */}
      <footer className="border-t border-[#1b1e2a] bg-[#07080c] pt-14 pb-12 px-4 sm:px-6 lg:px-8 text-neutral-400 text-xs">
        <div className="max-w-7xl mx-auto">
          {/* 4-Column Footer Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#181b28]">
            {/* Column 1: Brand & Bio */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg border border-[#ea580c]/50 bg-gradient-to-br from-[#2a1810] to-[#12131a] flex items-center justify-center text-orange-400 font-serif font-bold text-sm shadow-[0_0_12px_rgba(234,88,12,0.25)]">
                  {(settings.name || currentTenant?.name || 'R')[0].toUpperCase()}
                </div>
                <div className="font-serif font-bold text-white tracking-wider text-base">
                  {settings.name || currentTenant?.name || 'Restoran'}
                </div>
              </div>
              <p className="text-xs text-neutral-400 leading-relaxed">
                {settings.bio || settings.slogan || 'Mazali taomlar va sifatli xizmat.'}
              </p>
              <div className="text-[11px] text-amber-400/90 font-medium">
                ★ 4.9/5.0 (Mamnun mehmonlar tanlovi)
              </div>
            </div>

            {/* Column 2: Bog‘lanish */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-white text-sm tracking-wide uppercase">
                Bog‘lanish
              </h4>
              <ul className="space-y-2 text-xs text-neutral-300">
                {settings.address && (
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400">📍</span>
                    <span>{settings.address}</span>
                  </li>
                )}
                {settings.phone && (
                  <li className="flex items-center gap-2">
                    <span className="text-orange-400">📞</span>
                    <a href={`tel:${settings.phone.replace(/\s+/g, '')}`} className="hover:text-orange-400 font-mono transition-colors">
                      {settings.phone}
                    </a>
                  </li>
                )}
                {settings.email && (
                  <li className="flex items-center gap-2">
                    <span className="text-orange-400">✉️</span>
                    <a href={`mailto:${settings.email}`} className="hover:text-orange-400 transition-colors">
                      {settings.email}
                    </a>
                  </li>
                )}
                {!settings.address && !settings.phone && !settings.email && (
                  <li className="text-neutral-500 italic">
                    Aloqa ma'lumotlari Admin Sozlamalarida kiritiladi
                  </li>
                )}
              </ul>
            </div>

            {/* Column 3: Ish Vaqti */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-white text-sm tracking-wide uppercase">
                Ish Vaqti
              </h4>
              <ul className="space-y-2 text-xs text-neutral-300">
                <li className="flex justify-between gap-2">
                  <span className="text-neutral-400">{settings.workingDays || 'Har kuni'}:</span>
                  <span className="font-mono text-white">{settings.workingHours || '09:00 - 23:00'}</span>
                </li>
                {settings.specialHoursLabel && settings.specialHoursValue && (
                  <li className="flex justify-between gap-2">
                    <span className="text-neutral-400">{settings.specialHoursLabel}:</span>
                    <span className="font-mono text-white">{settings.specialHoursValue}</span>
                  </li>
                )}
                {settings.eventsTitle && settings.eventsSchedule && (
                  <li className="pt-2 border-t border-[#181b28]">
                    <span className="text-orange-400 font-medium">{settings.eventsTitle}:</span>
                    <div className="text-[11px] text-neutral-400 mt-0.5">{settings.eventsSchedule}</div>
                  </li>
                )}
              </ul>
            </div>

            {/* Column 4: Tarmoqlar & Admin */}
            <div className="space-y-3">
              <h4 className="font-serif font-bold text-white text-sm tracking-wide uppercase">
                Ijtimoiy Tarmoqlar
              </h4>
              <div className="flex flex-col gap-2">
                {settings.telegram && (
                  <a
                    href={settings.telegram.startsWith('http') ? settings.telegram : `https://t.me/${settings.telegram.replace(/^@/, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-neutral-300 hover:text-orange-400 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#141724] border border-[#282d42] group-hover:border-orange-500/60 flex items-center justify-center text-orange-400 transition-all">
                      <svg className="w-3 h-3 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 00-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.37.74-.56 2.92-1.27 4.86-2.11 5.83-2.52 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.23 0 .37z" />
                      </svg>
                    </div>
                    <span className="text-xs font-mono">
                      {settings.telegram.startsWith('http') ? settings.telegram : (settings.telegram.startsWith('@') ? settings.telegram : `@${settings.telegram}`)}
                    </span>
                  </a>
                )}

                {settings.instagram && (
                  <a
                    href={settings.instagram.startsWith('http') ? settings.instagram : `https://instagram.com/${settings.instagram.replace(/^@/, '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-2 text-neutral-300 hover:text-orange-400 transition-colors"
                  >
                    <div className="w-6 h-6 rounded-full bg-[#141724] border border-[#282d42] group-hover:border-orange-500/60 flex items-center justify-center text-orange-400 transition-all">
                      <Instagram className="w-3 h-3" />
                    </div>
                    <span className="text-xs font-mono">
                      {settings.instagram.startsWith('http') ? settings.instagram : (settings.instagram.startsWith('@') ? settings.instagram : `@${settings.instagram}`)}
                    </span>
                  </a>
                )}

                <div className="pt-1">
                  <button
                    onClick={handleAdminNavClick}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#141624] hover:bg-[#1f2336] border border-[#282d42] hover:border-orange-500/50 text-neutral-300 hover:text-white transition-all text-xs"
                  >
                    <Lock className="w-3.5 h-3.5 text-orange-400" />
                    <span>Admin Panel</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Copyright and URL Bar */}
          {isDemoMode ? (
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-neutral-500 text-[11px]">
              <div>
                © 2026 SAVORIA SaaS Platform. Barcha huquqlar himoyalangan.
              </div>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => navigateTo('/')}
                  className="hover:text-amber-400 transition-colors font-mono cursor-pointer"
                  title="SaaS Bosh Sahifasiga o'tish"
                >
                  https://savoria-restaurant.uz/
                </button>
                <span>·</span>
                <button
                  onClick={() => navigateTo('/superadmin')}
                  className="hover:text-amber-400 text-neutral-500 transition-colors cursor-pointer"
                >
                  Superadmin
                </button>
                <span>·</span>
                <span>100% Bulutli Kafolat</span>
              </div>
            </div>
          ) : (
            <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-neutral-500 text-[11px]">
              <div>
                © 2026 {settings.name || currentTenant?.name || 'Restoran'}. Barcha huquqlar himoyalangan.
              </div>
              <div className="flex items-center gap-4 font-mono">
                <span>https://savoria-restaurant.uz/{tenantSlug}</span>
              </div>
            </div>
          )}
        </div>
      </footer>
    </div>
  );
};

export default function App() {
  return (
    <RestaurantProvider>
      <AppContent />
      <OfflineIndicator />
    </RestaurantProvider>
  );
}

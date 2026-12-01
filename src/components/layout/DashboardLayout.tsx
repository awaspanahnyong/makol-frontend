import React, { useState } from 'react';
import { Link, NavLink, Outlet, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Tractor,
  ShoppingCart,
  Users,
  LogOut,
  Menu,
  X,
  ExternalLink,
  ChevronRight,
  Shield,
  Store,
  FileText
} from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { ToastContainer } from '@/components/common/ToastContainer';

export const DashboardLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, logout, isSuperadmin } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isSuperadminRoute = location.pathname.startsWith('/admin');

  // Navigation Links for Seller
  const sellerLinks = [
    { name: 'Ringkasan Dashboard', path: '/seller', icon: LayoutDashboard, exact: true },
    { name: 'Katalog Produk Saya', path: '/seller/produk', icon: Package },
    { name: 'Penyewaan Alat Saya', path: '/seller/penyewaan', icon: Tractor },
    { name: 'Pesanan & Penjualan', path: '/seller/pesanan', icon: ShoppingCart },
    { name: 'Profil Koperasi', path: '/profil', icon: Users },
  ];

  // Navigation Links for Superadmin
  const adminLinks = [
    { name: 'Dashboard Admin', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Manajemen Anggota', path: '/admin/pengguna', icon: Users },
    { name: 'Manajemen Produk', path: '/admin/produk', icon: Package },
    { name: 'Manajemen Penyewaan', path: '/admin/penyewaan', icon: Tractor },
    { name: 'Monitoring Pesanan', path: '/admin/pesanan', icon: ShoppingCart },
  ];

  const currentLinks = isSuperadminRoute ? adminLinks : sellerLinks;

  return (
    <div className="min-h-screen bg-[#F7F8F5] flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden backdrop-blur-xs"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar Component */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-gray-200/80 flex flex-col transition-transform duration-300 ease-in-out lg:static lg:translate-x-0 ${
          sidebarOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="h-20 flex items-center justify-between px-6 border-b border-gray-100">
          <Link to="/" className="flex items-center gap-3">
            <img src="/logo.png" alt="Logo Koperasi Makol" className="h-10 w-auto object-contain" />
            <div>
              <span className="text-sm font-extrabold text-[#174D2B] tracking-tight block">
                KOPERASI MAKOL
              </span>
              <span className="text-[10px] font-bold text-[#C8102E] tracking-wider uppercase block">
                {isSuperadminRoute ? 'Superadmin Portal' : 'Seller Hub'}
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-600 hover:bg-gray-100"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Current User Info Card */}
        <div className="p-4 mx-4 my-3 rounded-xl bg-gray-50 border border-gray-200/70">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm shadow-xs ${
              isSuperadminRoute ? 'bg-[#C8102E]' : 'bg-[#174D2B]'
            }`}>
              {user?.name ? user.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs font-bold text-[#252525] truncate">
                {user?.name || user?.email.split('@')[0]}
              </p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className={`inline-block w-2 h-2 rounded-full ${
                  isSuperadminRoute ? 'bg-red-500' : 'bg-emerald-500'
                }`} />
                <span className="text-[11px] font-medium text-gray-500 truncate">
                  {user?.role}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 px-4 space-y-1.5 overflow-y-auto pt-2">
          <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
            Menu Utama
          </div>
          {currentLinks.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  isActive
                    ? isSuperadminRoute
                      ? 'bg-[#C8102E] text-white shadow-sm'
                      : 'bg-[#174D2B] text-white shadow-sm'
                    : 'text-gray-700 hover:bg-gray-100/80 hover:text-gray-900'
                }`
              }
            >
              <div className="flex items-center gap-3">
                <item.icon className="w-4 h-4 shrink-0" />
                <span>{item.name}</span>
              </div>
              <ChevronRight className="w-3.5 h-3.5 opacity-50" />
            </NavLink>
          ))}

          {/* Quick link to switch between seller/admin if superadmin */}
          {isSuperadmin() && (
            <div className="pt-4 mt-4 border-t border-gray-100">
              <div className="px-3 pb-2 text-[10px] font-bold uppercase tracking-wider text-gray-400">
                Akses Alternatif
              </div>
              {isSuperadminRoute ? (
                <Link
                  to="/seller"
                  className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs text-gray-600 hover:bg-gray-100"
                >
                  <Store className="w-4 h-4 text-emerald-600" />
                  <span>Lihat Tampilan Seller</span>
                </Link>
              ) : (
                <Link
                  to="/admin"
                  className="flex items-center gap-3 px-3.5 py-2 rounded-xl text-xs text-gray-600 hover:bg-gray-100"
                >
                  <Shield className="w-4 h-4 text-red-600" />
                  <span>Kembali ke Admin</span>
                </Link>
              )}
            </div>
          )}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 border-t border-gray-100 space-y-2">
          <Link
            to="/"
            className="flex items-center justify-center gap-2 w-full py-2 px-3 text-xs font-semibold text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
          >
            <ExternalLink className="w-3.5 h-3.5 text-gray-500" />
            <span>Lihat Marketplace Publik</span>
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2 px-3 text-xs font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Keluar Akun</span>
          </button>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-gray-200/80 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30 shadow-xs">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100 focus:outline-none"
              aria-label="Buka menu navigasi"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2">
              <span className={`px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider ${
                isSuperadminRoute ? 'bg-rose-100 text-[#C8102E]' : 'bg-emerald-100 text-[#174D2B]'
              }`}>
                {isSuperadminRoute ? 'Superadmin' : 'Seller Produsen'}
              </span>
              <span className="hidden sm:inline text-xs text-gray-400">•</span>
              <span className="hidden sm:inline text-xs font-medium text-gray-600">
                Koperasi Makol Maju Bersama
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#174D2B] hover:underline"
            >
              <span>Belanja di Marketplace</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <Outlet />
        </main>
      </div>

      <ToastContainer />
    </div>
  );
};

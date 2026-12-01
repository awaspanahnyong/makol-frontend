import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { ShoppingCart, User as UserIcon, Menu, X, LogOut, LayoutDashboard, Shield, Package, Tractor, UserCheck } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useCartStore } from '@/stores/cartStore';
import { Button } from '@/components/common/Button';

export const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout, isSeller, isSuperadmin } = useAuthStore();
  const { getItemCount } = useCartStore();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const cartCount = getItemCount();

  const handleLogout = () => {
    logout();
    setProfileDropdownOpen(false);
    navigate('/login');
  };

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Tentang Kami', path: '/tentang-kami' },
    { name: 'Produk', path: '/produk' },
    { name: 'Penyewaan Alat', path: '/penyewaan' },
    { name: 'Kontak', path: '/kontak' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-gray-200/80 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo Brand */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <img
              src="/logo.png"
              alt="Logo Koperasi Makol"
              className="h-12 w-auto object-contain transition-transform group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-lg font-extrabold tracking-tight text-[#174D2B] leading-tight">
                KOPERASI MAKOL
              </span>
              <span className="text-[10px] font-semibold text-[#C8102E] tracking-wider uppercase">
                Makol Maju Bersama
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                className={({ isActive }) =>
                  `px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                    isActive
                      ? 'text-[#174D2B] bg-[#174D2B]/5 font-semibold'
                      : 'text-gray-700 hover:text-[#174D2B] hover:bg-gray-50'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>

          {/* Right Actions (Cart & Auth) */}
          <div className="flex items-center space-x-3">
            {/* Cart Icon (Accessible by all, especially authenticated buyers) */}
            <Link
              to="/keranjang"
              className="relative p-2.5 rounded-full text-gray-700 hover:text-[#174D2B] hover:bg-gray-100 transition-colors"
              aria-label="Keranjang Belanja"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-[11px] font-bold leading-none text-white bg-[#C8102E] rounded-full min-w-[18px] h-[18px]">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>

            {/* Auth Dropdown / Buttons */}
            {isAuthenticated && user ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 pl-3 rounded-full border border-gray-200 hover:border-gray-300 hover:bg-gray-50 transition-all focus:outline-none"
                >
                  <div className="w-8 h-8 rounded-full bg-[#174D2B] text-white flex items-center justify-center font-bold text-xs uppercase">
                    {user.name ? user.name.charAt(0) : user.email.charAt(0)}
                  </div>
                  <span className="hidden sm:inline-block text-xs font-semibold text-gray-700 max-w-[120px] truncate">
                    {user.name || user.email.split('@')[0]}
                  </span>
                </button>

                {profileDropdownOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setProfileDropdownOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white shadow-xl border border-gray-100 py-2 z-50 animate-in fade-in-50 zoom-in-95">
                      <div className="px-4 py-3 border-b border-gray-100">
                        <p className="text-xs font-semibold text-[#174D2B] uppercase tracking-wider">
                          {user.role}
                        </p>
                        <p className="text-sm font-bold text-gray-900 truncate">
                          {user.name || 'Anggota Koperasi'}
                        </p>
                        <p className="text-xs text-gray-500 truncate">{user.email}</p>
                      </div>

                      <div className="py-1">
                        {/* Role-specific dashboard links */}
                        {isSeller() && (
                          <Link
                            to="/seller"
                            onClick={() => setProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#174D2B] hover:bg-[#174D2B]/5"
                          >
                            <LayoutDashboard className="w-4 h-4 text-[#174D2B]" />
                            Dashboard Seller
                          </Link>
                        )}

                        {isSuperadmin() && (
                          <Link
                            to="/admin"
                            onClick={() => setProfileDropdownOpen(false)}
                            className="flex items-center gap-2.5 px-4 py-2 text-xs font-medium text-[#C8102E] hover:bg-[#C8102E]/5"
                          >
                            <Shield className="w-4 h-4 text-[#C8102E]" />
                            Dashboard Superadmin
                          </Link>
                        )}

                        <Link
                          to="/pesanan"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50"
                        >
                          <Package className="w-4 h-4 text-gray-500" />
                          Pesanan Saya
                        </Link>

                        <Link
                          to="/keranjang"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50"
                        >
                          <ShoppingCart className="w-4 h-4 text-gray-500" />
                          Keranjang ({cartCount})
                        </Link>

                        <Link
                          to="/profil"
                          onClick={() => setProfileDropdownOpen(false)}
                          className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50"
                        >
                          <UserIcon className="w-4 h-4 text-gray-500" />
                          Profil Saya
                        </Link>
                      </div>

                      <div className="border-t border-gray-100 pt-1">
                        <button
                          type="button"
                          onClick={handleLogout}
                          className="w-full flex items-center gap-2.5 px-4 py-2 text-xs text-red-600 hover:bg-red-50 text-left"
                        >
                          <LogOut className="w-4 h-4" />
                          Keluar dari Akun
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Link to="/login">
                  <Button variant="secondary" size="sm">
                    Masuk
                  </Button>
                </Link>
                <Link to="/daftar">
                  <Button variant="primary" size="sm">
                    Daftar Anggota
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white px-4 pt-3 pb-6 space-y-2">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setMobileMenuOpen(false)}
              className={({ isActive }) =>
                `block px-3 py-2.5 rounded-lg text-sm font-medium ${
                  isActive
                    ? 'text-[#174D2B] bg-[#174D2B]/10 font-bold'
                    : 'text-gray-700 hover:bg-gray-50'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}

          <div className="border-t border-gray-100 pt-3 space-y-2">
            {isAuthenticated ? (
              <>
                <Link
                  to="/pesanan"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
                >
                  Pesanan Saya
                </Link>
                <Link
                  to="/profil"
                  onClick={() => setMobileMenuOpen(false)}
                  className="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-gray-50"
                >
                  Profil Saya
                </Link>
                {isSeller() && (
                  <Link
                    to="/seller"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm text-[#174D2B] font-semibold bg-emerald-50"
                  >
                    Dashboard Seller
                  </Link>
                )}
                {isSuperadmin() && (
                  <Link
                    to="/admin"
                    onClick={() => setMobileMenuOpen(false)}
                    className="block px-3 py-2 rounded-lg text-sm text-[#C8102E] font-semibold bg-rose-50"
                  >
                    Dashboard Superadmin
                  </Link>
                )}
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLogout();
                  }}
                  className="w-full text-left px-3 py-2 text-sm text-red-600 font-medium hover:bg-red-50 rounded-lg"
                >
                  Keluar
                </button>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="secondary" className="w-full">
                    Masuk
                  </Button>
                </Link>
                <Link to="/daftar" onClick={() => setMobileMenuOpen(false)}>
                  <Button variant="primary" className="w-full">
                    Daftar
                  </Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

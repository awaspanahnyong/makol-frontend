import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { User as UserIcon, Mail, Phone, Shield, Calendar, LogOut, LayoutDashboard, ShoppingBag, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { formatDate, getRoleLabel } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';

export const ProfilePage: React.FC = () => {
  const { user, logout, isSeller, isSuperadmin } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) {
    return (
      <div className="max-w-md mx-auto py-20 px-4 text-center space-y-4">
        <p className="text-gray-500 text-sm">Silakan masuk ke akun Anda.</p>
        <Link to="/login">
          <Button variant="primary">Masuk</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#174D2B]">
          Keanggotaan Koperasi
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#252525] mt-1">
          Profil Anggota Koperasi
        </h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Left Column: Avatar & Role Summary */}
        <div className="md:col-span-5 space-y-6">
          <Card className="p-6 text-center space-y-4">
            <div className="w-20 h-20 rounded-full bg-[#174D2B] text-white mx-auto flex items-center justify-center text-3xl font-extrabold shadow-md">
              {user.name ? user.name.charAt(0).toUpperCase() : user.email.charAt(0).toUpperCase()}
            </div>

            <div>
              <h3 className="text-lg font-bold text-gray-900">{user.name || 'Anggota Koperasi'}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{user.email}</p>
            </div>

            <div className="pt-2">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                user.role === 'SUPERADMIN'
                  ? 'bg-rose-100 text-[#C8102E]'
                  : user.role === 'SELLER'
                  ? 'bg-emerald-100 text-[#174D2B]'
                  : 'bg-blue-100 text-blue-800'
              }`}>
                <Shield className="w-3.5 h-3.5" />
                {getRoleLabel(user.role)}
              </span>
            </div>

            <div className="pt-4 border-t border-gray-100 space-y-2">
              {isSeller() && (
                <Link to="/seller" className="block w-full">
                  <Button variant="primary" size="sm" className="w-full" leftIcon={<LayoutDashboard className="w-4 h-4" />}>
                    Buka Dashboard Seller
                  </Button>
                </Link>
              )}
              {isSuperadmin() && (
                <Link to="/admin" className="block w-full">
                  <Button variant="accent" size="sm" className="w-full" leftIcon={<Shield className="w-4 h-4" />}>
                    Buka Dashboard Superadmin
                  </Button>
                </Link>
              )}
              <Link to="/pesanan" className="block w-full">
                <Button variant="outline" size="sm" className="w-full" leftIcon={<ShoppingBag className="w-4 h-4" />}>
                  Lihat Riwayat Pesanan
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                className="w-full text-red-600 hover:bg-red-50"
                onClick={handleLogout}
                leftIcon={<LogOut className="w-4 h-4" />}
              >
                Keluar dari Akun
              </Button>
            </div>
          </Card>
        </div>

        {/* Right Column: Account Details & Role Info */}
        <div className="md:col-span-7 space-y-6">
          <Card className="p-6 sm:p-8 space-y-6">
            <h3 className="text-base font-bold text-[#252525] border-b border-gray-100 pb-3">
              Informasi Data Diri
            </h3>

            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <UserIcon className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-gray-400 block font-medium">Nama Lengkap</span>
                  <span className="text-sm font-bold text-gray-900">{user.name || '-'}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-gray-400 block font-medium">Alamat Email</span>
                  <span className="text-sm font-bold text-gray-900">{user.email}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-gray-400 block font-medium">Nomor Telepon</span>
                  <span className="text-sm font-bold text-gray-900">{user.phone_number}</span>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Calendar className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <span className="text-xs text-gray-400 block font-medium">Terdaftar Sejak</span>
                  <span className="text-sm font-bold text-gray-900">{formatDate(user.created_at, false)}</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Membership Tier & Status Explanation */}
          <Card className="p-6 bg-[#F7F8F5] border border-gray-200/80 space-y-3">
            <h4 className="text-xs font-bold text-[#174D2B] uppercase tracking-wider">
              Status Hak Akses Keanggotaan
            </h4>
            {user.role === 'BUYER' ? (
              <p className="text-xs text-gray-600 leading-relaxed">
                Akun Anda terdaftar sebagai <strong>Anggota Pembeli (BUYER)</strong>. Anda dapat membeli seluruh komoditas hasil tani dan menyewa alat mesin pertanian secara online. Apabila Anda adalah petani produsen yang ingin memasarkan hasil panen kelapa atau jagung melalui koperasi, silakan ajukan kemitraan kepada pengurus Superadmin untuk mendapatkan peran <strong>SELLER</strong>.
              </p>
            ) : user.role === 'SELLER' ? (
              <p className="text-xs text-gray-600 leading-relaxed">
                Akun Anda berstatus <strong>Anggota Produsen / Penjual (SELLER)</strong>. Anda memiliki wewenang untuk menambahkan katalog produk hasil tani, mendaftarkan alat mesin sewa, serta melihat statistik pendapatan di Dashboard Seller.
              </p>
            ) : (
              <p className="text-xs text-gray-600 leading-relaxed">
                Akun Anda berstatus <strong>Superadmin Koperasi (SUPERADMIN)</strong> dengan otoritas penuh atas platform, manajemen anggota pengguna, produk, penyewaan, dan pemantauan transaksi.
              </p>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

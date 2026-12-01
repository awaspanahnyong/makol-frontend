import React from 'react';
import { Link } from 'react-router-dom';
import {
  Users,
  Package,
  Tractor,
  ShoppingCart,
  ShieldCheck,
  ArrowRight,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';

export const AdminDashboardPage: React.FC = () => {
  return (
    <div className="space-y-8 pb-10">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
            Portal Administrator Koperasi
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#252525] mt-1">
            Dashboard Superadmin Koperasi Makol
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Pusat kendali manajemen anggota, katalog hasil panen, armada alat sewa, dan pengawasan pesanan.
          </p>
        </div>
      </div>

      {/* Quick Nav Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link to="/admin/pengguna" className="group">
          <Card hoverable className="p-6 h-full flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900 group-hover:text-[#174D2B] transition-colors">
                Manajemen Anggota
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Kelola hak akses anggota koperasi, aktivasi akun, dan upgrade BUYER menjadi SELLER.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 text-xs font-bold text-[#174D2B]">
              <span>Kelola Anggota</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>
        </Link>

        <Link to="/admin/pesanan" className="group">
          <Card hoverable className="p-6 h-full flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                <ShoppingCart className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900 group-hover:text-[#174D2B] transition-colors">
                Monitoring Pesanan
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Pantau seluruh pesanan masuk dari pembeli, periksa bukti pembayaran, dan perbarui status order.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 text-xs font-bold text-[#174D2B]">
              <span>Pantau Transaksi</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>
        </Link>

        <Link to="/admin/produk" className="group">
          <Card hoverable className="p-6 h-full flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center group-hover:scale-105 transition-transform">
                <Package className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900 group-hover:text-[#174D2B] transition-colors">
                Manajemen Produk
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Supervisi seluruh katalog hasil panen kelapa, jagung, dan turunan dari produsen.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 text-xs font-bold text-[#174D2B]">
              <span>Kelola Produk</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>
        </Link>

        <Link to="/admin/penyewaan" className="group">
          <Card hoverable className="p-6 h-full flex flex-col justify-between">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-rose-50 text-[#C8102E] flex items-center justify-center group-hover:scale-105 transition-transform">
                <Tractor className="w-6 h-6" />
              </div>
              <h3 className="font-extrabold text-base text-gray-900 group-hover:text-[#C8102E] transition-colors">
                Manajemen Penyewaan
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                Awasi ketersediaan armada traktor dan alsintan pertanian yang disewakan di platform.
              </p>
            </div>
            <div className="pt-4 flex items-center gap-1.5 text-xs font-bold text-[#C8102E]">
              <span>Kelola Alat Sewa</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Card>
        </Link>
      </div>

      {/* Guidelines & Role Access Policy */}
      <Card className="p-6 sm:p-8 bg-white border border-gray-200/80 space-y-4">
        <div className="flex items-center gap-3 border-b border-gray-100 pb-4">
          <ShieldCheck className="w-6 h-6 text-[#174D2B]" />
          <div>
            <h3 className="font-bold text-base text-gray-900">
              Kebijakan Akses Peran Anggota Koperasi
            </h3>
            <p className="text-xs text-gray-500">
              Standar operasional pemberian izin transaksi di platform Koperasi Makol
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-gray-50 border border-gray-100 space-y-1.5">
            <span className="font-bold text-blue-800 uppercase block">Anggota Pembeli (BUYER)</span>
            <p className="text-gray-600 leading-relaxed">
              Diberikan secara otomatis kepada anggota baru yang mendaftar melalui halaman registrasi publik. Memiliki hak belanja hasil panen dan menyewa alat mesin.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1.5">
            <span className="font-bold text-[#174D2B] uppercase block">Produsen / Penjual (SELLER)</span>
            <p className="text-emerald-900/80 leading-relaxed">
              Hanya dapat diberikan oleh <strong>SUPERADMIN</strong> setelah verifikasi kepemilikan lahan atau komoditas tani. Membuka akses Dashboard Seller untuk jual beli hasil bumi.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 space-y-1.5">
            <span className="font-bold text-[#C8102E] uppercase block">Superadministrator (SUPERADMIN)</span>
            <p className="text-rose-900/80 leading-relaxed">
              Otoritas tertinggi pengurus inti koperasi untuk mengawasi integritas data, validasi status pesanan, dan penyesuaian hak akses akun pengguna.
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
};

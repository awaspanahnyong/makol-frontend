import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Tractor,
  TrendingUp,
  Users,
  Wheat,
  CheckCircle,
  Sparkles,
  ShoppingBag,
} from 'lucide-react';
import { productService } from '@/services/product.service';
import { rentalService } from '@/services/rental.service';
import { Product, RentalItem } from '@/types';
import { ProductCard } from '@/components/marketplace/ProductCard';
import { RentalCard } from '@/components/marketplace/RentalCard';
import { ProductCardSkeleton } from '@/components/common/Skeleton';
import { Button } from '@/components/common/Button';

export const HomePage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [rentals, setRentals] = useState<RentalItem[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingRentals, setLoadingRentals] = useState(true);

  useEffect(() => {
    // Fetch featured products from API
    productService
      .getProducts({ limit: 4, sortBy: 'created_at', sortOrder: 'desc' })
      .then((res) => {
        setProducts(res.data || []);
      })
      .catch(() => {
        setProducts([]);
      })
      .finally(() => setLoadingProducts(false));

    // Fetch featured rentals from API
    rentalService
      .getRentalItems({ limit: 3, sortBy: 'created_at', sortOrder: 'desc' })
      .then((res) => {
        setRentals(res.data || []);
      })
      .catch(() => {
        setRentals([]);
      })
      .finally(() => setLoadingRentals(false));
  }, []);

  return (
    <div className="space-y-20 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#174D2B]/10 via-[#F7F8F5] to-[#F7F8F5] pt-12 sm:pt-20 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#174D2B]/10 text-[#174D2B] text-xs font-bold border border-[#174D2B]/20">
                <Sparkles className="w-4 h-4 text-[#C8102E]" />
                <span>Makol Maju Bersama — Koperasi Produsen Agrikultur</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold text-[#252525] tracking-tight leading-[1.15]">
                Pemberdayaan Petani,{' '}
                <span className="text-[#174D2B]">Hasil Bumi Berkualitas</span> &{' '}
                <span className="text-[#C8102E]">Mekanisasi Modern</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 max-w-2xl leading-relaxed">
                Platform terpadu Koperasi Makol menghadirkan akses langsung belanja
                kelapa segar, jagung pangan, dan produk turunan terbaik dari petani
                lokal, serta penyewaan alat mesin pertanian modern untuk meningkatkan
                produktivitas lahan.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link to="/produk">
                  <Button
                    size="lg"
                    variant="accent"
                    rightIcon={<ArrowRight className="w-5 h-5" />}
                    className="shadow-lg shadow-red-900/10"
                  >
                    Katalog Hasil Bumi
                  </Button>
                </Link>
                <Link to="/penyewaan">
                  <Button
                    size="lg"
                    variant="outline"
                    leftIcon={<Tractor className="w-5 h-5" />}
                  >
                    Sewa Alat Pertanian
                  </Button>
                </Link>
              </div>

              {/* Key Trust Highlights */}
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-gray-200/80">
                <div>
                  <p className="text-xl sm:text-2xl font-black text-[#174D2B]">100%</p>
                  <p className="text-xs text-gray-500 font-medium">Panen Asli Petani</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-[#C8102E]">Transparan</p>
                  <p className="text-xs text-gray-500 font-medium">Harga Langsung Produsen</p>
                </div>
                <div>
                  <p className="text-xl sm:text-2xl font-black text-[#174D2B]">Terpadu</p>
                  <p className="text-xs text-gray-500 font-medium">Layanan Mesin Modern</p>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Card */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-white bg-white">
                  <img
                    src="https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=800&q=80"
                    alt="Pertanian Modern Koperasi Makol"
                    className="w-full h-80 sm:h-96 object-cover"
                  />
                  <div className="p-6 bg-white space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <img src="/logo.png" alt="Makol" className="h-8 w-auto" />
                        <span className="text-xs font-bold text-[#174D2B]">Koperasi Makol</span>
                      </div>
                      <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                        Ekosistem Gotong Royong
                      </span>
                    </div>
                    <p className="text-xs text-gray-600">
                      Membangun kemandirian pangan nasional melalui digitalisasi
                      koperasi produsen yang inklusif dan berkeadilan.
                    </p>
                  </div>
                </div>

                {/* Floating Badge */}
                <div className="absolute -bottom-5 -left-4 sm:-left-6 bg-white/95 backdrop-blur-md p-3.5 rounded-2xl shadow-xl border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-[#174D2B] text-white flex items-center justify-center shrink-0">
                    <Wheat className="w-5 h-5 text-emerald-300" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Kelapa, Jagung & Olahan</p>
                    <p className="text-[10px] text-gray-500">Kualitas Mutu Terstandarisasi</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Singkat Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200/80 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
                Tentang Koperasi
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#252525]">
                Makol Maju Bersama, Wadah Sinergi Petani & Produsen
              </h2>
              <p className="text-sm text-gray-600 leading-relaxed">
                Koperasi Makol didirikan atas dasar kebersamaan untuk mengangkat
                kesejahteraan petani kelapa, jagung, dan tanaman pangan lainnya.
                Kami memangkas rantai pasok yang panjang, memberikan harga yang layak
                bagi petani, dan menjamin pasokan hasil tani segar langsung ke konsumen.
              </p>
              <Link to="/tentang-kami">
                <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Pelajari Profil Lengkap
                </Button>
              </Link>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-[#F7F8F5] border border-gray-200/70 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#174D2B] text-white flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#252525]">Pemasaran Terintegrasi</h4>
                <p className="text-xs text-gray-600">
                  Akses pasar yang lebih luas untuk penjualan panen petani secara adil dan transparan.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F7F8F5] border border-gray-200/70 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-[#C8102E] text-white flex items-center justify-center">
                  <Tractor className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#252525]">Mekanisasi Terjangkau</h4>
                <p className="text-xs text-gray-600">
                  Penyewaan traktor dan alsintan modern untuk efisiensi waktu serta biaya olah lahan.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F7F8F5] border border-gray-200/70 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#252525]">Transparansi Digital</h4>
                <p className="text-xs text-gray-600">
                  Pembayaran aman, pencatatan transaksi rapi, dan sistem kemitraan yang akuntabel.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-[#F7F8F5] border border-gray-200/70 space-y-2">
                <div className="w-10 h-10 rounded-xl bg-amber-600 text-white flex items-center justify-center">
                  <Users className="w-5 h-5" />
                </div>
                <h4 className="font-bold text-sm text-[#252525]">Keanggotaan Berdaya</h4>
                <p className="text-xs text-gray-600">
                  Seluruh anggota mendapatkan manfaat dari perputaran ekonomi koperasi bersama.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products Section (From API) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#174D2B]">
              Panen Unggulan
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#252525] mt-1">
              Produk Tani Koperasi Makol
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Hasil bumi segar pilihan langsung dari kebun anggota binaan koperasi.
            </p>
          </div>
          <Link to="/produk">
            <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Lihat Semua Produk
            </Button>
          </Link>
        </div>

        {loadingProducts ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center border border-dashed border-gray-300">
            <Wheat className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h4 className="text-base font-bold text-gray-700">Katalog Produk Sedang Diperbarui</h4>
            <p className="text-xs text-gray-500 mt-1 max-w-md mx-auto">
              Produk panen baru sedang dalam proses kurasi kualitas oleh pengurus koperasi.
            </p>
          </div>
        )}
      </section>

      {/* Featured Rental Equipment Section (From API) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
              Mekanisasi Pertanian
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#252525] mt-1">
              Alat Mesin Siap Sewa
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Dukungan alsintan modern untuk meningkatkan efisiensi dan kapasitas panen Anda.
            </p>
          </div>
          <Link to="/penyewaan">
            <Button variant="outline" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Lihat Semua Alat Sewa
            </Button>
          </Link>
        </div>

        {loadingRentals ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <ProductCardSkeleton key={i} />
            ))}
          </div>
        ) : rentals.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rentals.map((r) => (
              <RentalCard key={r.id} item={r} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-2xl p-10 text-center border border-dashed border-gray-300">
            <Tractor className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <h4 className="text-base font-bold text-gray-700">Katalog Alat Sedang Dipersiapkan</h4>
            <p className="text-xs text-gray-500 mt-1 max-w-md mx-auto">
              Peralatan mesin pertanian saat ini sedang dalam jadwal pemeliharaan berkala.
            </p>
          </div>
        )}
      </section>

      {/* CTA Gabung Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-[#174D2B] text-white p-8 sm:p-14 border-4 border-[#C8102E]">
          <div className="relative z-10 max-w-2xl space-y-4">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-emerald-200 text-xs font-bold uppercase tracking-wider">
              Gabung Anggota Koperasi
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white tracking-tight">
              Mari Bergerak Bersama Koperasi Makol Maju Bersama
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/90 leading-relaxed">
              Daftar sekarang sebagai anggota pembeli untuk menikmati produk tani segar
              berkualitas dengan harga langsung produsen, atau ajukan keanggotaan produsen
              melalui pengurus koperasi.
            </p>
            <div className="flex flex-wrap items-center gap-3.5 pt-4">
              <Link to="/daftar">
                <Button size="lg" variant="accent" rightIcon={<ArrowRight className="w-5 h-5" />}>
                  Daftar Anggota Sekarang
                </Button>
              </Link>
              <Link to="/kontak">
                <Button size="lg" variant="secondary" className="text-[#174D2B]">
                  Hubungi Pengurus
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

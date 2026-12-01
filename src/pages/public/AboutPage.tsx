import React from 'react';
import { Target, Eye, Award, Users, CheckCircle, Wheat, Tractor, Shield } from 'lucide-react';
import { Card } from '@/components/common/Card';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-16 py-12">
      {/* Header Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
        <span className="inline-block px-3 py-1 rounded-full bg-[#174D2B]/10 text-[#174D2B] text-xs font-bold uppercase tracking-wider">
          Profil & Identitas
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#252525] tracking-tight">
          Tentang <span className="text-[#174D2B]">Koperasi Makol</span>
        </h1>
        <p className="text-base sm:text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
          Makol Maju Bersama adalah Koperasi Produsen yang bergerak di sektor agrikultur
          dan perkebunan, bertekad memajukan kesejahteraan anggota melalui tata kelola
          modern, adil, dan berdaya saing tinggi.
        </p>
      </section>

      {/* Main Profile Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200/80 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#252525]">
              Latar Belakang & Filosofi Koperasi
            </h2>
            <p className="text-sm text-gray-600 leading-relaxed">
              Koperasi Makol (Makol Maju Bersama) lahir dari kesadaran mendalam bahwa petani
              kelapa, jagung, dan komoditas perkebunan di daerah memiliki potensi besar yang
              seringkali terkendala rantai pasok panjang, fluktuasi harga tidak menentu, serta
              keterbatasan akses terhadap mekanisasi pertanian.
            </p>
            <p className="text-sm text-gray-600 leading-relaxed">
              Dengan mengusung prinsip koperasi sejati — dari anggota, oleh anggota, untuk
              anggota — Koperasi Makol menjadi jembatan langsung yang menghubungkan produsen
              dengan pasar konsumen, sekaligus menyediakan layanan penyewaan traktor dan mesin
              pertanian berkualitas dengan tarif bersahabat.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <div className="flex items-center gap-2 text-xs font-bold text-[#174D2B]">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Koperasi Produsen Berizin</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#174D2B]">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Pemberdayaan Berkelanjutan</span>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold text-[#174D2B]">
                <CheckCircle className="w-4 h-4 text-emerald-600" />
                <span>Teknologi Digital Terbuka</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border-4 border-white">
              <img
                src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80"
                alt="Lahan Pertanian Koperasi"
                className="w-full h-80 sm:h-96 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-6">
                <div className="text-white">
                  <p className="text-xs font-semibold uppercase tracking-wider text-emerald-300">
                    Makol Maju Bersama
                  </p>
                  <p className="text-base sm:text-lg font-bold">
                    Bersama Membangun Kedaulatan Hasil Bumi Lokal
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi Cards */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Visi */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-[#174D2B] flex items-center justify-center">
              <Eye className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#252525]">Visi Koperasi</h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Menjadi koperasi produsen pertanian terdepan dan terpercaya di tingkat nasional
              yang mandiri, berkeadilan sosial, dan adaptif terhadap inovasi digital demi kemakmuran
              anggota serta ketahanan pangan masyarakat.
            </p>
          </div>

          {/* Misi */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200/80 shadow-xs space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-[#C8102E] flex items-center justify-center">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-[#252525]">Misi Koperasi</h3>
            <ul className="space-y-3 text-sm text-gray-600 leading-relaxed">
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-[#174D2B] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  1
                </span>
                <span>
                  Mengoptimalkan tata kelola pemasaran hasil komoditas kelapa, jagung, dan turunan secara transparan dan berkeadilan.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-[#174D2B] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  2
                </span>
                <span>
                  Menyediakan fasilitas mesin dan alat pertanian modern dengan skema penyewaan terjangkau bagi petani binaan.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="w-5 h-5 rounded-full bg-emerald-100 text-[#174D2B] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                  3
                </span>
                <span>
                  Mendorong penerapan teknologi digital dan transparansi transaksi demi mempermudah akses ekonomi seluruh anggota.
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Nilai-Nilai Koperasi */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-10">
          <span className="text-xs font-bold uppercase tracking-wider text-[#C8102E]">
            Prinsip Fundamental
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#252525]">
            Nilai & Budaya Kerja Koperasi
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-[#174D2B] mx-auto flex items-center justify-center">
              <Users className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-[#252525]">Gotong Royong</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Mengutamakan kebersamaan, saling tolong menolong, dan memajukan kesejahteraan bersama di atas kepentingan individu.
            </p>
          </Card>

          <Card className="p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-rose-50 text-[#C8102E] mx-auto flex items-center justify-center">
              <Shield className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-[#252525]">Integritas & Kejujuran</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Setiap takaran, timbangan, penetapan mutu panen, dan transaksi keuangan dijalankan secara amanah dan dapat dipertanggungjawabkan.
            </p>
          </Card>

          <Card className="p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 mx-auto flex items-center justify-center">
              <Award className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-[#252525]">Standar Mutu</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Memastikan seluruh hasil panen kelapa, jagung, serta alat pertanian terawat dengan spesifikasi terbaik demi kepuasan pembeli dan penyewa.
            </p>
          </Card>

          <Card className="p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-700 mx-auto flex items-center justify-center">
              <Wheat className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-[#252525]">Keberlanjutan Lahan</h4>
            <p className="text-xs text-gray-500 leading-relaxed">
              Mendukung praktik budidaya ramah lingkungan yang menjaga kesuburan tanah dan keseimbangan ekosistem pertanian untuk generasi penerus.
            </p>
          </Card>
        </div>
      </section>
    </div>
  );
};

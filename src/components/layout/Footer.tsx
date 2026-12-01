import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#174D2B] text-white pt-16 pb-12 border-t-4 border-[#C8102E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand Profile Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="bg-white p-1.5 rounded-lg inline-block shadow-sm">
                <img
                  src="/logo.png"
                  alt="Logo Koperasi Makol"
                  className="h-12 w-auto object-contain"
                />
              </div>
              <div>
                <h3 className="font-extrabold text-lg tracking-tight text-white">
                  KOPERASI MAKOL
                </h3>
                <p className="text-xs text-emerald-200 uppercase font-semibold tracking-wider">
                  Makol Maju Bersama — Koperasi Produsen
                </p>
              </div>
            </div>
            <p className="text-sm text-emerald-100/90 leading-relaxed max-w-sm">
              Wadah terintegrasi bagi para petani dan produsen agrikultur untuk
              memasarkan hasil bumi unggulan serta menyediakan akses penyewaan
              mesin dan alat pertanian modern secara transparan, adil, dan berdaya guna.
            </p>
            <div className="pt-2">
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 text-xs text-emerald-200 border border-white/10">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                Koperasi Produsen Berbadan Hukum
              </span>
            </div>
          </div>

          {/* Quick Links: Produk */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-300 mb-4">
              Katalog Produk
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <Link to="/produk?category=kelapa" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C8102E]" />
                  Kelapa Segar
                </Link>
              </li>
              <li>
                <Link to="/produk?category=jagung" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C8102E]" />
                  Jagung & Pangan
                </Link>
              </li>
              <li>
                <Link to="/produk?category=turunan" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C8102E]" />
                  Produk Turunan & Olahan
                </Link>
              </li>
              <li>
                <Link to="/produk" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C8102E]" />
                  Semua Produk
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links: Penyewaan & Info */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-300 mb-4">
              Layanan & Info
            </h4>
            <ul className="space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <Link to="/penyewaan" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C8102E]" />
                  Sewa Alat Pertanian
                </Link>
              </li>
              <li>
                <Link to="/tentang-kami" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C8102E]" />
                  Tentang Koperasi
                </Link>
              </li>
              <li>
                <Link to="/daftar" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C8102E]" />
                  Daftar Anggota Baru
                </Link>
              </li>
              <li>
                <Link to="/kontak" className="hover:text-white transition-colors flex items-center gap-1.5">
                  <ArrowRight className="w-3 h-3 text-[#C8102E]" />
                  Kontak & Lokasi
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-emerald-300 mb-4">
              Hubungi Kami
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm text-emerald-100/90">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Kantor Operasional Koperasi Makol, Indonesia</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>(Hubungi Melalui Formulir Kontak)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>info@koperasimakol.id</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-emerald-900/60 flex flex-col sm:flex-row items-center justify-between text-xs text-emerald-300 gap-4">
          <p>© {new Date().getFullYear()} Koperasi Produsen Makol Maju Bersama. Hak Cipta Dilindungi.</p>
          <div className="flex items-center gap-6">
            <span>Standar Mutu Agrikultur Terpercaya</span>
            <span className="text-[#C8102E] font-bold">Integritas • Kebersamaan • Kemakmuran</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

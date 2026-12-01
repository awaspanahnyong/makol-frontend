import React from 'react';
import { Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/common/Button';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md space-y-5">
        <span className="text-6xl sm:text-7xl font-black text-[#C8102E] tracking-tight block">
          404
        </span>
        <h2 className="text-2xl font-extrabold text-[#252525]">Halaman Tidak Ditemukan</h2>
        <p className="text-xs sm:text-sm text-gray-500 leading-relaxed">
          Tautan yang Anda tuju mungkin salah ketik, sudah kedaluwarsa, atau telah dipindahkan oleh pengurus Koperasi Makol.
        </p>
        <div className="pt-2 flex justify-center gap-3">
          <Link to="/">
            <Button variant="primary" leftIcon={<Home className="w-4 h-4" />}>
              Kembali ke Beranda
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

import React from 'react';
import { Link } from 'react-router-dom';
import { Tractor, Clock, Calendar, CheckCircle2, AlertCircle } from 'lucide-react';
import { RentalItem } from '@/types';
import { formatRupiah, getPricingTypeLabel } from '@/utils/formatters';
import { Button } from '@/components/common/Button';

export interface RentalCardProps {
  item: RentalItem;
}

export const RentalCard: React.FC<RentalCardProps> = ({ item }) => {
  const defaultImage =
    'https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?auto=format&fit=crop&w=600&q=80';

  const firstImage =
    item.images && item.images.length > 0 && item.images[0]
      ? item.images[0]
      : defaultImage;

  // Primary rate to showcase
  const primaryRate = item.price_per_day
    ? `${formatRupiah(item.price_per_day)} / Hari`
    : item.price_per_hour
    ? `${formatRupiah(item.price_per_hour)} / Jam`
    : item.price_per_week
    ? `${formatRupiah(item.price_per_week)} / Minggu`
    : 'Hubungi Koperasi';

  return (
    <div className="group bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1">
      {/* Thumbnail */}
      <Link to={`/penyewaan/${item.id}`} className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={firstImage}
          alt={item.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = defaultImage;
          }}
        />

        {/* Pricing Type Badge */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#174D2B] shadow-sm backdrop-blur-xs">
            {getPricingTypeLabel(item.pricing_type)}
          </span>
        </div>

        {/* Available Units Badge */}
        <div className="absolute top-3 right-3">
          {item.available_units > 0 ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-600/90 text-white backdrop-blur-xs">
              <CheckCircle2 className="w-3 h-3" />
              Tersedia ({item.available_units} Unit)
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-rose-600/90 text-white backdrop-blur-xs">
              <AlertCircle className="w-3 h-3" />
              Sedang Disewa Semua
            </span>
          )}
        </div>
      </Link>

      {/* Body Information */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <Link to={`/penyewaan/${item.id}`}>
            <h3 className="font-bold text-base text-[#252525] group-hover:text-[#174D2B] transition-colors line-clamp-2">
              {item.name}
            </h3>
          </Link>

          {item.description && (
            <p className="mt-1 text-xs text-gray-500 line-clamp-2">
              {item.description}
            </p>
          )}

          {/* Pricing Grid Breakdown */}
          <div className="mt-3 grid grid-cols-3 gap-1.5 p-2 rounded-lg bg-gray-50 border border-gray-100 text-[11px]">
            <div className="text-center">
              <span className="text-gray-400 block text-[9px] uppercase font-bold">Jam</span>
              <span className="font-semibold text-gray-700">
                {item.price_per_hour ? formatRupiah(item.price_per_hour) : '-'}
              </span>
            </div>
            <div className="text-center border-x border-gray-200">
              <span className="text-gray-400 block text-[9px] uppercase font-bold">Hari</span>
              <span className="font-semibold text-[#174D2B]">
                {item.price_per_day ? formatRupiah(item.price_per_day) : '-'}
              </span>
            </div>
            <div className="text-center">
              <span className="text-gray-400 block text-[9px] uppercase font-bold">Minggu</span>
              <span className="font-semibold text-gray-700">
                {item.price_per_week ? formatRupiah(item.price_per_week) : '-'}
              </span>
            </div>
          </div>
        </div>

        {/* Pricing & Detail Action */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] text-gray-400 block font-medium">Mulai dari</span>
            <span className="text-base sm:text-lg font-extrabold text-[#C8102E]">
              {primaryRate}
            </span>
          </div>

          <Link to={`/penyewaan/${item.id}`}>
            <Button
              type="button"
              size="sm"
              variant="outline"
              leftIcon={<Tractor className="w-4 h-4" />}
            >
              Lihat Detail
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

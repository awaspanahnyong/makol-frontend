import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, ArrowUpDown, Tractor, RefreshCw, AlertCircle } from 'lucide-react';
import { rentalService } from '@/services/rental.service';
import { PricingType, RentalItem } from '@/types';
import { RentalCard } from '@/components/marketplace/RentalCard';
import { ProductCardSkeleton } from '@/components/common/Skeleton';
import { EmptyState } from '@/components/common/EmptyState';
import { Pagination } from '@/components/common/Pagination';
import { Button } from '@/components/common/Button';

export const RentalsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [rentals, setRentals] = useState<RentalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const currentPricingType = (searchParams.get('pricing_type') as PricingType) || undefined;
  const currentSearch = searchParams.get('search') || '';
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const currentSortBy = searchParams.get('sortBy') || 'created_at';
  const currentSortOrder = (searchParams.get('sortOrder') as 'asc' | 'desc') || 'desc';

  const [searchInput, setSearchInput] = useState(currentSearch);
  const [totalPages, setTotalPages] = useState(1);

  const pricingTypes: { label: string; value: PricingType | 'all' }[] = [
    { label: 'Semua Tipe Tarif', value: 'all' },
    { label: 'Per Jam', value: 'per_hour' },
    { label: 'Per Hari', value: 'per_day' },
    { label: 'Per Minggu', value: 'per_week' },
  ];

  const fetchRentals = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await rentalService.getRentalItems({
        pricing_type: currentPricingType,
        search: currentSearch || undefined,
        page: currentPage,
        limit: 12,
        sortBy: currentSortBy,
        sortOrder: currentSortOrder,
      });

      setRentals(res.data || []);
      if (res.meta?.totalPages) {
        setTotalPages(res.meta.totalPages);
      } else {
        setTotalPages(1);
      }
    } catch {
      setError('Gagal memuat katalog penyewaan alat. Periksa koneksi backend Anda.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();
  }, [currentPricingType, currentSearch, currentPage, currentSortBy, currentSortOrder]);

  const handlePricingTypeChange = (pt: PricingType | 'all') => {
    const nextParams = new URLSearchParams(searchParams);
    if (pt === 'all') {
      nextParams.delete('pricing_type');
    } else {
      nextParams.set('pricing_type', pt);
    }
    nextParams.set('page', '1');
    setSearchParams(nextParams);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextParams = new URLSearchParams(searchParams);
    if (searchInput.trim()) {
      nextParams.set('search', searchInput.trim());
    } else {
      nextParams.delete('search');
    }
    nextParams.set('page', '1');
    setSearchParams(nextParams);
  };

  const handleSortChange = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);
    const [field, order] = value.split(':');
    nextParams.set('sortBy', field);
    nextParams.set('sortOrder', order);
    nextParams.set('page', '1');
    setSearchParams(nextParams);
  };

  const handlePageChange = (page: number) => {
    const nextParams = new URLSearchParams(searchParams);
    nextParams.set('page', page.toString());
    setSearchParams(nextParams);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
          Mekanisasi Pertanian Modern
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#252525] mt-1">
          Katalog Penyewaan Alat & Mesin
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Sewa traktor, mesin perontok, dan alsintan modern dengan skema tarif fleksibel.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/80 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <input
              type="text"
              placeholder="Cari alat (contoh: Traktor Sawah, Pompa Air)..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#174D2B] focus:border-transparent bg-[#F7F8F5]/50"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <button type="submit" className="sr-only">Cari</button>
          </form>

          <div className="flex items-center gap-2 shrink-0">
            <ArrowUpDown className="w-4 h-4 text-gray-400" />
            <select
              value={`${currentSortBy}:${currentSortOrder}`}
              onChange={(e) => handleSortChange(e.target.value)}
              className="text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#174D2B]"
            >
              <option value="created_at:desc">Terbaru</option>
              <option value="price_per_day:asc">Tarif Terendah</option>
              <option value="price_per_day:desc">Tarif Tertinggi</option>
              <option value="name:asc">Nama (A - Z)</option>
            </select>
          </div>
        </div>

        {/* Pricing Type Filter */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
          <span className="text-xs font-semibold text-gray-400 flex items-center gap-1 shrink-0 mr-1">
            <Filter className="w-3.5 h-3.5" />
            Skema Tarif:
          </span>
          {pricingTypes.map((pt) => {
            const isSelected =
              pt.value === 'all' ? !currentPricingType : currentPricingType === pt.value;
            return (
              <button
                key={pt.value}
                type="button"
                onClick={() => handlePricingTypeChange(pt.value)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#174D2B] text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {pt.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Rental Grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-red-200">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-gray-900">{error}</h3>
          <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
            Pastikan server backend telah aktif.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchRentals}
            className="mt-4"
            leftIcon={<RefreshCw className="w-4 h-4" />}
          >
            Coba Lagi
          </Button>
        </div>
      ) : rentals.length > 0 ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {rentals.map((r) => (
              <RentalCard key={r.id} item={r} />
            ))}
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      ) : (
        <EmptyState
          icon={<Tractor className="w-8 h-8 text-gray-400" />}
          title="Tidak Ada Alat Ditemukan"
          description="Coba ubah kata kunci pencarian atau skema tarif."
          actionLabel="Tampilkan Semua Alat"
          onAction={() => {
            setSearchInput('');
            setSearchParams(new URLSearchParams());
          }}
        />
      )}
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  Tractor,
  ArrowLeft,
  Clock,
  Calendar,
  CheckCircle2,
  AlertCircle,
  Plus,
  Minus,
  ShoppingCart,
  ShieldCheck
} from 'lucide-react';
import { rentalService } from '@/services/rental.service';
import { RentalDurationType, RentalItem } from '@/types';
import { formatRupiah, getPricingTypeLabel, getDurationTypeLabel } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useAuthStore } from '@/stores/authStore';
import { useCartStore } from '@/stores/cartStore';
import { useNotificationStore } from '@/stores/notificationStore';

export const RentalDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [item, setItem] = useState<RentalItem | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [selectedDuration, setSelectedDuration] = useState<RentalDurationType>('day');
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  const { isAuthenticated } = useAuthStore();
  const { addToCart } = useCartStore();
  const { success, error: notifyError } = useNotificationStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    rentalService
      .getRentalItemById(id)
      .then((res) => {
        setItem(res.data);
        // Default duration based on available rates
        if (res.data.price_per_day) {
          setSelectedDuration('day');
        } else if (res.data.price_per_hour) {
          setSelectedDuration('hour');
        } else if (res.data.price_per_week) {
          setSelectedDuration('week');
        }
      })
      .catch(() => {
        setError('Alat pertanian tidak ditemukan atau gagal dimuat.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const getPriceForDuration = (duration: RentalDurationType): number => {
    if (!item) return 0;
    if (duration === 'hour') return item.price_per_hour || 0;
    if (duration === 'day') return item.price_per_day || 0;
    if (duration === 'week') return item.price_per_week || 0;
    return 0;
  };

  const currentRate = getPriceForDuration(selectedDuration);
  const subtotal = currentRate * quantity;

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!item || item.available_units <= 0) return;

    try {
      setIsAdding(true);
      await addToCart({
        rental_item_id: item.id,
        duration_type: selectedDuration,
        quantity,
        item_type: 'rental',
      });
      success(`Sewa "${item.name}" (${getDurationTypeLabel(selectedDuration)}) berhasil ditambahkan ke keranjang!`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menambahkan sewa ke keranjang.';
      notifyError(msg);
    } finally {
      setIsAdding(false);
    }
  };

  const handleRentNow = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!item || item.available_units <= 0) return;

    try {
      setIsAdding(true);
      await addToCart({
        rental_item_id: item.id,
        duration_type: selectedDuration,
        quantity,
        item_type: 'rental',
      });
      navigate('/checkout');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memproses pemesanan sewa.';
      notifyError(msg);
      setIsAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <LoadingSpinner size="lg" text="Memuat spesifikasi alat..." />
      </div>
    );
  }

  if (error || !item) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="text-xl font-bold text-gray-900">{error || 'Alat Tidak Ditemukan'}</h2>
        <Link to="/penyewaan">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Kembali ke Katalog Alat
          </Button>
        </Link>
      </div>
    );
  }

  const defaultImage =
    'https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?auto=format&fit=crop&w=800&q=80';

  const imagesList = item.images && item.images.length > 0 ? item.images : [defaultImage];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Link to="/" className="hover:text-[#174D2B]">Beranda</Link>
        <span>/</span>
        <Link to="/penyewaan" className="hover:text-[#174D2B]">Penyewaan Alat</Link>
        <span>/</span>
        <span className="font-semibold text-gray-800 truncate">{item.name}</span>
      </div>

      {/* Main Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Image Gallery */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
            <img
              src={imagesList[activeImageIndex] || defaultImage}
              alt={item.name}
              className="w-full h-full object-cover object-center transition-all"
              onError={(e) => {
                (e.target as HTMLImageElement).src = defaultImage;
              }}
            />
          </div>

          {/* Thumbnails if multiple images */}
          {imagesList.length > 1 && (
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-16 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx
                      ? 'border-[#174D2B] ring-2 ring-[#174D2B]/20'
                      : 'border-gray-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Preview ${idx + 1}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Specifications & Booking */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#C8102E]/10 text-[#C8102E]">
                Mekanisasi Pertanian
              </span>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-500 font-medium">
                Skema: {getPricingTypeLabel(item.pricing_type)}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#252525] tracking-tight">
              {item.name}
            </h1>

            {/* Availability */}
            <div className="flex items-center gap-2">
              {item.available_units > 0 ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-200">
                  <CheckCircle2 className="w-4 h-4" />
                  Unit Tersedia: {item.available_units} Unit
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200">
                  <AlertCircle className="w-4 h-4" />
                  Semua unit sedang disewa
                </span>
              )}
            </div>

            {/* Duration Rate Selector */}
            <div className="space-y-2 pt-2">
              <label className="block text-xs font-bold text-gray-700 uppercase tracking-wider">
                Pilih Durasi Sewa:
              </label>
              <div className="grid grid-cols-3 gap-3">
                {item.price_per_hour !== null && item.price_per_hour !== undefined && (
                  <button
                    type="button"
                    onClick={() => setSelectedDuration('hour')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedDuration === 'hour'
                        ? 'border-[#174D2B] bg-[#174D2B]/5 ring-2 ring-[#174D2B]/20'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase text-gray-400 block">
                      Per Jam
                    </span>
                    <span className="text-sm font-extrabold text-[#174D2B] mt-0.5 block">
                      {formatRupiah(item.price_per_hour)}
                    </span>
                  </button>
                )}

                {item.price_per_day !== null && item.price_per_day !== undefined && (
                  <button
                    type="button"
                    onClick={() => setSelectedDuration('day')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedDuration === 'day'
                        ? 'border-[#174D2B] bg-[#174D2B]/5 ring-2 ring-[#174D2B]/20'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase text-gray-400 block">
                      Per Hari
                    </span>
                    <span className="text-sm font-extrabold text-[#174D2B] mt-0.5 block">
                      {formatRupiah(item.price_per_day)}
                    </span>
                  </button>
                )}

                {item.price_per_week !== null && item.price_per_week !== undefined && (
                  <button
                    type="button"
                    onClick={() => setSelectedDuration('week')}
                    className={`p-3 rounded-xl border text-left transition-all ${
                      selectedDuration === 'week'
                        ? 'border-[#174D2B] bg-[#174D2B]/5 ring-2 ring-[#174D2B]/20'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <span className="text-[10px] font-bold uppercase text-gray-400 block">
                      Per Minggu
                    </span>
                    <span className="text-sm font-extrabold text-[#174D2B] mt-0.5 block">
                      {formatRupiah(item.price_per_week)}
                    </span>
                  </button>
                )}
              </div>
            </div>

            {/* Description */}
            <div className="pt-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                Spesifikasi & Kondisi Alat
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {item.description ||
                  'Mesin dan alat pertanian dalam kondisi siap kerja, terawat secara berkala oleh teknisi mekanisasi Koperasi Makol. Cocok untuk olah lahan dan pascapanen.'}
              </p>
            </div>
          </div>

          {/* Action Area */}
          <div className="pt-6 border-t border-gray-100 space-y-4">
            {/* Quantity Selector */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-gray-700">Jumlah Unit Sewa:</span>
              <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1 || item.available_units <= 0}
                  className="p-2 text-gray-600 hover:text-black rounded-l-lg disabled:opacity-30"
                  aria-label="Kurangi unit"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 py-1 text-sm font-bold text-gray-900 min-w-[36px] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(item.available_units, q + 1))}
                  disabled={quantity >= item.available_units || item.available_units <= 0}
                  className="p-2 text-gray-600 hover:text-black rounded-r-lg disabled:opacity-30"
                  aria-label="Tambah unit"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-xs text-gray-400">Unit</span>
            </div>

            {/* Subtotal Preview */}
            <div className="flex items-center justify-between text-xs text-gray-500 py-1">
              <span>
                Total Sewa ({quantity} unit x {getDurationTypeLabel(selectedDuration)}):
              </span>
              <span className="text-base font-extrabold text-[#C8102E]">
                {formatRupiah(subtotal)}
              </span>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={handleAddToCart}
                isLoading={isAdding}
                disabled={item.available_units <= 0}
                leftIcon={<ShoppingCart className="w-5 h-5" />}
              >
                + Masuk Keranjang
              </Button>
              <Button
                variant="primary"
                size="lg"
                onClick={handleRentNow}
                isLoading={isAdding}
                disabled={item.available_units <= 0}
                leftIcon={<Tractor className="w-5 h-5" />}
              >
                Sewa Sekarang
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

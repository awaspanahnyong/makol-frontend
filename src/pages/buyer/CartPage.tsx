import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, ArrowRight, Trash2, ArrowLeft, ShieldCheck, Tractor, Package } from 'lucide-react';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { formatRupiah } from '@/utils/formatters';
import { CartItemRow } from '@/components/marketplace/CartItemRow';
import { Button } from '@/components/common/Button';
import { EmptyState } from '@/components/common/EmptyState';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export const CartPage: React.FC = () => {
  const { cart, isLoading, fetchCart, clearCart, isUpdating } = useCartStore();
  const { isAuthenticated } = useAuthStore();
  const navigate = useNavigate();

  const [confirmClearOpen, setConfirmClearOpen] = useState(false);
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    if (isAuthenticated) {
      fetchCart();
    }
  }, [isAuthenticated, fetchCart]);

  if (!isAuthenticated) {
    return (
      <div className="max-w-xl mx-auto px-4 py-20 text-center space-y-4">
        <ShoppingCart className="w-16 h-16 text-gray-400 mx-auto" />
        <h2 className="text-2xl font-extrabold text-[#252525]">Keranjang Belanja</h2>
        <p className="text-sm text-gray-500">
          Silakan masuk terlebih dahulu untuk melihat dan mengelola keranjang Anda.
        </p>
        <div className="pt-2">
          <Link to="/login">
            <Button variant="primary" size="lg">
              Masuk Sekarang
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  if (isLoading && !cart) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <LoadingSpinner size="lg" text="Memuat keranjang belanja..." />
      </div>
    );
  }

  const items = cart?.items || [];
  const hasItems = items.length > 0;

  const handleClearCart = async () => {
    try {
      setClearing(true);
      await clearCart();
      setConfirmClearOpen(false);
    } catch {
      // Error handled by store
    } finally {
      setClearing(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#174D2B]">
            Marketplace Koperasi Makol
          </span>
          <h1 className="text-2xl sm:text-4xl font-extrabold text-[#252525] mt-1">
            Keranjang Belanja & Sewa
          </h1>
        </div>

        {hasItems && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setConfirmClearOpen(true)}
            className="text-red-600 hover:text-red-700 hover:bg-red-50 self-start sm:self-auto"
            leftIcon={<Trash2 className="w-4 h-4" />}
          >
            Kosongkan Keranjang
          </Button>
        )}
      </div>

      {hasItems ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-4">
            {items.map((item, idx) => (
              <CartItemRow
                key={`${item.product_id || item.rental_item_id || idx}-${item.item_type}`}
                item={item}
              />
            ))}

            <div className="pt-2 flex items-center justify-between">
              <Link to="/produk">
                <Button variant="ghost" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
                  Lanjut Belanja Hasil Bumi
                </Button>
              </Link>
              <Link to="/penyewaan">
                <Button variant="ghost" size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
                  Tambah Sewa Alat
                </Button>
              </Link>
            </div>
          </div>

          {/* Checkout Summary Card */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-xs space-y-6 sticky top-28">
            <h3 className="text-lg font-bold text-[#252525] border-b border-gray-100 pb-3">
              Ringkasan Transaksi
            </h3>

            <div className="space-y-3 text-xs sm:text-sm text-gray-600">
              <div className="flex items-center justify-between">
                <span>Total Item Terdaftar:</span>
                <span className="font-bold text-gray-900">
                  {cart?.total_items || items.length} Jenis
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Total Kuantitas:</span>
                <span className="font-bold text-gray-900">
                  {items.reduce((acc, it) => acc + (it.quantity || 1), 0)} Unit/Kg
                </span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-sm sm:text-base">
                <span className="font-bold text-gray-900">Total Pembayaran:</span>
                <span className="text-xl font-extrabold text-[#C8102E]">
                  {formatRupiah(cart?.total_amount || 0)}
                </span>
              </div>
            </div>

            <Button
              variant="accent"
              size="lg"
              className="w-full"
              onClick={() => navigate('/checkout')}
              disabled={isUpdating}
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Lanjut ke Pembayaran
            </Button>

            <div className="pt-2 flex items-center gap-2 text-[11px] text-gray-400 justify-center">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Transaksi Aman & Terverifikasi Midtrans Snap</span>
            </div>
          </div>
        </div>
      ) : (
        <EmptyState
          icon={<ShoppingCart className="w-10 h-10 text-gray-400" />}
          title="Keranjang Belanja Anda Kosong"
          description="Jelajahi hasil bumi segar dari petani atau sewa mesin pertanian untuk mulai bertransaksi."
          actionLabel="Mulai Belanja Produk"
          onAction={() => navigate('/produk')}
        />
      )}

      {/* Confirmation Dialog to Clear Cart */}
      <ConfirmDialog
        isOpen={confirmClearOpen}
        onClose={() => setConfirmClearOpen(false)}
        onConfirm={handleClearCart}
        title="Kosongkan Keranjang?"
        message="Seluruh produk dan alat sewa di dalam keranjang belanja Anda akan dihapus."
        confirmText="Ya, Kosongkan"
        cancelText="Batal"
        isDanger={true}
        isLoading={clearing}
      />
    </div>
  );
};

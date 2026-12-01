import React, { useState } from 'react';
import { Trash2, Plus, Minus, Tractor, Package } from 'lucide-react';
import { CartItem } from '@/types';
import { formatRupiah, getDurationTypeLabel } from '@/utils/formatters';
import { useCartStore } from '@/stores/cartStore';
import { useNotificationStore } from '@/stores/notificationStore';

export interface CartItemRowProps {
  item: CartItem;
}

export const CartItemRow: React.FC<CartItemRowProps> = ({ item }) => {
  const { updateQuantity, removeItem, isUpdating } = useCartStore();
  const { success, error } = useNotificationStore();
  const [localUpdating, setLocalUpdating] = useState(false);

  const itemId = item.product_id || item.rental_item_id || '';
  const isRental = item.item_type === 'rental' || Boolean(item.rental_item_id);

  const itemName = isRental
    ? item.rental_item?.name || 'Alat Pertanian'
    : item.product?.name || 'Produk Koperasi';

  const itemImage = isRental
    ? item.rental_item?.images?.[0] ||
      'https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?auto=format&fit=crop&w=400&q=80'
    : item.product?.image_url ||
      'https://images.unsplash.com/photo-1544378730-8b5104b18790?auto=format&fit=crop&w=400&q=80';

  const handleUpdate = async (newQty: number) => {
    if (newQty < 1 || !itemId) return;
    try {
      setLocalUpdating(true);
      await updateQuantity(itemId, newQty);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memperbarui jumlah.';
      error(msg);
    } finally {
      setLocalUpdating(false);
    }
  };

  const handleRemove = async () => {
    if (!itemId) return;
    try {
      setLocalUpdating(true);
      await removeItem(itemId);
      success(`"${itemName}" dihapus dari keranjang.`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menghapus item.';
      error(msg);
    } finally {
      setLocalUpdating(false);
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-4 bg-white rounded-xl border border-gray-200/80 gap-4 transition-shadow hover:shadow-xs">
      {/* Item Info */}
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        <img
          src={itemImage}
          alt={itemName}
          className="w-16 h-16 sm:w-20 sm:h-20 rounded-lg object-cover bg-gray-100 shrink-0"
        />
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span
              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                isRental ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {isRental ? (
                <>
                  <Tractor className="w-3 h-3" />
                  Sewa Alat ({getDurationTypeLabel(item.duration_type)})
                </>
              ) : (
                <>
                  <Package className="w-3 h-3" />
                  Produk
                </>
              )}
            </span>
          </div>

          <h4 className="text-sm sm:text-base font-bold text-[#252525] mt-1 truncate">
            {itemName}
          </h4>

          <p className="text-xs text-gray-500 mt-0.5">
            Harga Satuan:{' '}
            <span className="font-semibold text-gray-700">
              {formatRupiah(item.price_snapshot)}
            </span>
            {isRental && item.duration_type && ` / ${getDurationTypeLabel(item.duration_type)}`}
          </p>
        </div>
      </div>

      {/* Quantity & Actions */}
      <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-3 sm:pt-0 border-t sm:border-t-0 border-gray-100">
        {/* Quantity Controller */}
        <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50">
          <button
            type="button"
            onClick={() => handleUpdate(item.quantity - 1)}
            disabled={item.quantity <= 1 || localUpdating || isUpdating}
            className="p-1.5 sm:p-2 text-gray-600 hover:text-black hover:bg-gray-200/70 rounded-l-lg disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Kurangi kuantitas"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <span className="px-3 py-1 text-xs sm:text-sm font-bold text-gray-900 min-w-[32px] text-center">
            {item.quantity}
          </span>
          <button
            type="button"
            onClick={() => handleUpdate(item.quantity + 1)}
            disabled={localUpdating || isUpdating}
            className="p-1.5 sm:p-2 text-gray-600 hover:text-black hover:bg-gray-200/70 rounded-r-lg disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            aria-label="Tambah kuantitas"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Subtotal */}
        <div className="text-right min-w-[100px]">
          <span className="text-[10px] text-gray-400 block font-medium">Subtotal</span>
          <span className="text-sm sm:text-base font-extrabold text-[#C8102E]">
            {formatRupiah(item.subtotal)}
          </span>
        </div>

        {/* Delete Button */}
        <button
          type="button"
          onClick={handleRemove}
          disabled={localUpdating || isUpdating}
          className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          title="Hapus dari keranjang"
          aria-label="Hapus item"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

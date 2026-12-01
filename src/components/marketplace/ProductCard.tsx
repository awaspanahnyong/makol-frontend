import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Eye, PackageCheck, AlertCircle } from 'lucide-react';
import { Product } from '@/types';
import { formatRupiah, getCategoryLabel } from '@/utils/formatters';
import { Badge } from '@/components/common/Badge';
import { Button } from '@/components/common/Button';
import { useAuthStore } from '@/stores/authStore';
import { useCartStore } from '@/stores/cartStore';
import { useNotificationStore } from '@/stores/notificationStore';

export interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { isAuthenticated } = useAuthStore();
  const { addToCart } = useCartStore();
  const { success, error } = useNotificationStore();
  const [isAdding, setIsAdding] = useState(false);
  const navigate = useNavigate();

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (product.stock <= 0) {
      error('Stok produk habis.');
      return;
    }

    try {
      setIsAdding(true);
      await addToCart({
        product_id: product.id,
        quantity: 1,
        item_type: 'product',
      });
      success(`"${product.name}" berhasil ditambahkan ke keranjang!`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menambahkan produk.';
      error(msg);
    } finally {
      setIsAdding(false);
    }
  };

  // Safe fallback agricultural placeholder image
  const defaultImage =
    product.category === 'kelapa'
      ? 'https://images.unsplash.com/photo-1544378730-8b5104b18790?auto=format&fit=crop&w=600&q=80'
      : product.category === 'jagung'
      ? 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=600&q=80'
      : 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80';

  const imageUrl = product.image_url || defaultImage;

  return (
    <div className="group bg-white rounded-2xl border border-gray-200/80 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden hover:-translate-y-1">
      {/* Image Thumbnail Container */}
      <Link to={`/produk/${product.id}`} className="relative aspect-[4/3] overflow-hidden bg-gray-100">
        <img
          src={imageUrl}
          alt={product.name}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
          onError={(e) => {
            (e.target as HTMLImageElement).src = defaultImage;
          }}
        />

        {/* Category Pill */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-semibold bg-white/95 text-[#174D2B] shadow-sm backdrop-blur-xs">
            {getCategoryLabel(product.category)}
          </span>
        </div>

        {/* Stock Badge */}
        <div className="absolute top-3 right-3">
          {product.stock > 0 ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-600/90 text-white backdrop-blur-xs">
              <PackageCheck className="w-3 h-3" />
              Tersedia ({product.stock} {product.unit})
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-red-600/90 text-white backdrop-blur-xs">
              <AlertCircle className="w-3 h-3" />
              Habis
            </span>
          )}
        </div>
      </Link>

      {/* Body Information */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <Link to={`/produk/${product.id}`} className="block">
            <h3 className="font-bold text-base text-[#252525] group-hover:text-[#174D2B] transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>

          {product.short_description && (
            <p className="mt-1 text-xs text-gray-500 line-clamp-2">
              {product.short_description}
            </p>
          )}
        </div>

        {/* Pricing & Add to Cart Action */}
        <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between gap-2">
          <div>
            <span className="text-[11px] text-gray-400 block font-medium">Harga</span>
            <span className="text-base sm:text-lg font-extrabold text-[#C8102E]">
              {formatRupiah(product.price)}
            </span>
            <span className="text-xs text-gray-500 ml-1 font-medium">/ {product.unit}</span>
          </div>

          <Button
            type="button"
            size="sm"
            variant="primary"
            onClick={handleAddToCart}
            isLoading={isAdding}
            disabled={product.stock <= 0}
            leftIcon={<ShoppingCart className="w-4 h-4" />}
            className="rounded-lg shadow-sm"
          >
            + Keranjang
          </Button>
        </div>
      </div>
    </div>
  );
};

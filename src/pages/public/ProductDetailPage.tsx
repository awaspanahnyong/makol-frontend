import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import {
  ShoppingCart,
  ArrowLeft,
  Package,
  ShieldCheck,
  CheckCircle,
  Truck,
  Plus,
  Minus,
  AlertCircle,
  UserCheck
} from 'lucide-react';
import { productService } from '@/services/product.service';
import { Product } from '@/types';
import { formatRupiah, getCategoryLabel } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useAuthStore } from '@/stores/authStore';
import { useCartStore } from '@/stores/cartStore';
import { useNotificationStore } from '@/stores/notificationStore';

export const ProductDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const { isAuthenticated } = useAuthStore();
  const { addToCart } = useCartStore();
  const { success, error: notifyError } = useNotificationStore();
  const navigate = useNavigate();

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    productService
      .getProductById(id)
      .then((res) => {
        setProduct(res.data);
      })
      .catch(() => {
        setError('Produk tidak ditemukan atau gagal dimuat.');
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleAddToCart = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!product || product.stock <= 0) return;

    try {
      setIsAdding(true);
      await addToCart({
        product_id: product.id,
        quantity,
        item_type: 'product',
      });
      success(`${quantity} ${product.unit} "${product.name}" berhasil ditambahkan ke keranjang!`);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menambahkan ke keranjang.';
      notifyError(msg);
    } finally {
      setIsAdding(false);
    }
  };

  const handleBuyNow = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    if (!product || product.stock <= 0) return;

    try {
      setIsAdding(true);
      await addToCart({
        product_id: product.id,
        quantity,
        item_type: 'product',
      });
      navigate('/checkout');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memproses pembelian.';
      notifyError(msg);
      setIsAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <LoadingSpinner size="lg" text="Memuat detail produk..." />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="text-xl font-bold text-gray-900">{error || 'Produk Tidak Ditemukan'}</h2>
        <Link to="/produk">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Kembali ke Katalog Produk
          </Button>
        </Link>
      </div>
    );
  }

  const defaultImage =
    product.category === 'kelapa'
      ? 'https://images.unsplash.com/photo-1544378730-8b5104b18790?auto=format&fit=crop&w=800&q=80'
      : product.category === 'jagung'
      ? 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=800&q=80'
      : 'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=800&q=80';

  const imageUrl = product.image_url || defaultImage;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Back & Breadcrumbs */}
      <div className="flex items-center gap-2 text-xs text-gray-500">
        <Link to="/" className="hover:text-[#174D2B]">Beranda</Link>
        <span>/</span>
        <Link to="/produk" className="hover:text-[#174D2B]">Produk</Link>
        <span>/</span>
        <span className="font-semibold text-gray-800 truncate">{product.name}</span>
      </div>

      {/* Main Detail Container */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xs grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Left Column: Image */}
        <div className="lg:col-span-6">
          <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 border border-gray-200">
            <img
              src={imageUrl}
              alt={product.name}
              className="w-full h-full object-cover object-center"
              onError={(e) => {
                (e.target as HTMLImageElement).src = defaultImage;
              }}
            />
          </div>
        </div>

        {/* Right Column: Information & Actions */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[#174D2B]/10 text-[#174D2B]">
                {getCategoryLabel(product.category)}
              </span>
              <span className="text-xs text-gray-400">•</span>
              <span className="text-xs text-gray-500 font-medium">
                Komoditas Pertanian Koperasi
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#252525] tracking-tight">
              {product.name}
            </h1>

            {/* Price Box */}
            <div className="p-4 rounded-2xl bg-[#F7F8F5] border border-gray-200/70 flex items-baseline gap-2">
              <span className="text-2xl sm:text-3xl font-black text-[#C8102E]">
                {formatRupiah(product.price)}
              </span>
              <span className="text-sm font-semibold text-gray-500">/ {product.unit}</span>
            </div>

            {/* Stock & Seller Info */}
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-gray-400 block font-medium">Ketersediaan Stok</span>
                <span className="font-bold text-gray-900 mt-0.5 block">
                  {product.stock > 0 ? `${product.stock} ${product.unit}` : 'Stok Habis'}
                </span>
              </div>
              <div className="p-3 rounded-xl bg-gray-50 border border-gray-100">
                <span className="text-gray-400 block font-medium">Petani / Produsen</span>
                <span className="font-bold text-[#174D2B] mt-0.5 block truncate">
                  {product.seller?.name || 'Anggota Makol'}
                </span>
              </div>
            </div>

            {/* Description */}
            <div className="pt-2">
              <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5">
                Deskripsi Produk
              </h3>
              <p className="text-sm text-gray-600 leading-relaxed">
                {product.short_description ||
                  'Produk hasil tani segar berkualitas binaan Koperasi Produsen Makol Maju Bersama. Dipanen langsung dengan kontrol mutu terjamin untuk memenuhi kebutuhan konsumsi dan industri.'}
              </p>
            </div>
          </div>

          {/* Action Area */}
          <div className="pt-6 border-t border-gray-100 space-y-4">
            {/* Quantity Controller */}
            <div className="flex items-center gap-4">
              <span className="text-xs font-semibold text-gray-700">Jumlah Pesanan:</span>
              <div className="flex items-center border border-gray-300 rounded-lg bg-gray-50">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  disabled={quantity <= 1 || product.stock <= 0}
                  className="p-2 text-gray-600 hover:text-black rounded-l-lg disabled:opacity-30"
                  aria-label="Kurangi jumlah"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="px-4 py-1 text-sm font-bold text-gray-900 min-w-[36px] text-center">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.min(product.stock, q + 1))}
                  disabled={quantity >= product.stock || product.stock <= 0}
                  className="p-2 text-gray-600 hover:text-black rounded-r-lg disabled:opacity-30"
                  aria-label="Tambah jumlah"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>
              <span className="text-xs text-gray-400">{product.unit}</span>
            </div>

            {/* Total Calculation Preview */}
            <div className="flex items-center justify-between text-xs text-gray-500 py-1">
              <span>Estimasi Subtotal:</span>
              <span className="text-base font-extrabold text-[#C8102E]">
                {formatRupiah(product.price * quantity)}
              </span>
            </div>

            {/* Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <Button
                variant="outline"
                size="lg"
                onClick={handleAddToCart}
                isLoading={isAdding}
                disabled={product.stock <= 0}
                leftIcon={<ShoppingCart className="w-5 h-5" />}
              >
                + Tambah Keranjang
              </Button>
              <Button
                variant="accent"
                size="lg"
                onClick={handleBuyNow}
                isLoading={isAdding}
                disabled={product.stock <= 0}
              >
                Beli Sekarang
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

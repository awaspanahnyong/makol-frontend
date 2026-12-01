import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter, ArrowUpDown, RefreshCw, AlertCircle } from 'lucide-react';
import { productService } from '@/services/product.service';
import { Product, ProductCategory } from '@/types';
import { ProductCard } from '@/components/marketplace/ProductCard';
import { ProductCardSkeleton } from '@/components/common/Skeleton';
import { EmptyState } from '@/components/common/EmptyState';
import { Pagination } from '@/components/common/Pagination';
import { Button } from '@/components/common/Button';

export const ProductsPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Filter and pagination states from URL params or defaults
  const currentCategory = (searchParams.get('category') as ProductCategory) || undefined;
  const currentSearch = searchParams.get('search') || '';
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const currentSortBy = searchParams.get('sortBy') || 'created_at';
  const currentSortOrder = (searchParams.get('sortOrder') as 'asc' | 'desc') || 'desc';

  const [searchInput, setSearchInput] = useState(currentSearch);
  const [totalPages, setTotalPages] = useState(1);

  const categories: { label: string; value: ProductCategory | 'all' }[] = [
    { label: 'Semua Kategori', value: 'all' },
    { label: 'Kelapa Segar', value: 'kelapa' },
    { label: 'Jagung & Pangan', value: 'jagung' },
    { label: 'Produk Turunan', value: 'turunan' },
  ];

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await productService.getProducts({
        category: currentCategory,
        search: currentSearch || undefined,
        page: currentPage,
        limit: 12,
        sortBy: currentSortBy,
        sortOrder: currentSortOrder,
      });

      setProducts(res.data || []);
      if (res.meta?.totalPages) {
        setTotalPages(res.meta.totalPages);
      } else {
        setTotalPages(1);
      }
    } catch {
      setError('Gagal memuat katalog produk. Periksa koneksi backend Anda.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [currentCategory, currentSearch, currentPage, currentSortBy, currentSortOrder]);

  const handleCategoryChange = (cat: ProductCategory | 'all') => {
    const nextParams = new URLSearchParams(searchParams);
    if (cat === 'all') {
      nextParams.delete('category');
    } else {
      nextParams.set('category', cat);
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
      {/* Page Title & Breadcrumb */}
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#174D2B]">
          Katalog Agrikultur
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#252525] mt-1">
          Hasil Bumi & Komoditas Koperasi
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Dapatkan hasil panen segar langsung dari tangan petani produsen binaan Makol.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-white rounded-2xl p-4 sm:p-5 border border-gray-200/80 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          {/* Search Form */}
          <form onSubmit={handleSearchSubmit} className="relative flex-1">
            <input
              type="text"
              placeholder="Cari produk (contoh: Kelapa Bulat, Jagung Manis)..."
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#174D2B] focus:border-transparent bg-[#F7F8F5]/50"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
            <button type="submit" className="sr-only">Cari</button>
          </form>

          {/* Sort Selector */}
          <div className="flex items-center gap-2 shrink-0">
            <ArrowUpDown className="w-4 h-4 text-gray-400" />
            <select
              value={`${currentSortBy}:${currentSortOrder}`}
              onChange={(e) => handleSortChange(e.target.value)}
              className="text-xs sm:text-sm rounded-xl border border-gray-300 px-3 py-2.5 bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#174D2B]"
            >
              <option value="created_at:desc">Terbaru</option>
              <option value="price:asc">Harga Terendah</option>
              <option value="price:desc">Harga Tertinggi</option>
              <option value="name:asc">Nama (A - Z)</option>
            </select>
          </div>
        </div>

        {/* Category Pill Filters */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 no-scrollbar">
          <span className="text-xs font-semibold text-gray-400 flex items-center gap-1 shrink-0 mr-1">
            <Filter className="w-3.5 h-3.5" />
            Kategori:
          </span>
          {categories.map((cat) => {
            const isSelected =
              cat.value === 'all' ? !currentCategory : currentCategory === cat.value;
            return (
              <button
                key={cat.value}
                type="button"
                onClick={() => handleCategoryChange(cat.value)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-colors ${
                  isSelected
                    ? 'bg-[#174D2B] text-white shadow-xs'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Product Grid Area */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <ProductCardSkeleton key={i} />
          ))}
        </div>
      ) : error ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-red-200">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-gray-900">{error}</h3>
          <p className="text-xs text-gray-500 mt-1 max-w-sm mx-auto">
            Pastikan server backend telah aktif di alamat URL yang benar.
          </p>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchProducts}
            className="mt-4"
            leftIcon={<RefreshCw className="w-4 h-4" />}
          >
            Coba Lagi
          </Button>
        </div>
      ) : products.length > 0 ? (
        <div className="space-y-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>

          {/* Pagination */}
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      ) : (
        <EmptyState
          title="Tidak Ada Produk Ditemukan"
          description="Coba ubah kata kunci pencarian atau pilih kategori lain."
          actionLabel="Tampilkan Semua Produk"
          onAction={() => {
            setSearchInput('');
            setSearchParams(new URLSearchParams());
          }}
        />
      )}
    </div>
  );
};

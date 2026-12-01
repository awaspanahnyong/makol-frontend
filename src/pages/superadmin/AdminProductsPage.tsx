import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, Trash2, Eye, RefreshCw, AlertCircle, Package } from 'lucide-react';
import { productService } from '@/services/product.service';
import { adminService } from '@/services/admin.service';
import { Product } from '@/types';
import { formatRupiah, formatDate, getCategoryLabel } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Pagination } from '@/components/common/Pagination';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { TableRowSkeleton } from '@/components/common/Skeleton';
import { useNotificationStore } from '@/stores/notificationStore';

export const AdminProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const { success, error: notifyError } = useNotificationStore();

  const fetchProducts = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await productService.getProducts({
        search: search || undefined,
        page,
        limit: 10,
        sortBy: 'created_at',
        sortOrder: 'desc',
      });
      setProducts(res.data || []);
      if (res.meta?.totalPages) setTotalPages(res.meta.totalPages);
    } catch {
      setError('Gagal memuat produk.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, [page]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchProducts();
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      setDeleting(true);
      await adminService.deleteProduct(deleteId);
      success('Produk berhasil dihapus oleh Superadmin.');
      setDeleteId(null);
      fetchProducts();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menghapus produk.';
      notifyError(msg);
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
            Superadmin Katalog
          </span>
          <h1 className="text-2xl font-extrabold text-[#252525] mt-1">
            Supervisi Produk Hasil Tani
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Monitoring seluruh komoditas kelapa, jagung, dan olahan yang beredar di platform.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={fetchProducts}
          leftIcon={<RefreshCw className="w-4 h-4" />}
        >
          Muat Ulang
        </Button>
      </div>

      {/* Search */}
      <Card className="p-4">
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari komoditas..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#174D2B]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          </div>
          <Button type="submit" variant="primary" size="md">
            Cari
          </Button>
        </form>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-6 py-4">Produk</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Harga Satuan</th>
                <th className="px-6 py-4">Stok</th>
                <th className="px-6 py-4">Produsen / Seller</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRowSkeleton key={i} cols={6} />
                ))
              ) : products.length > 0 ? (
                products.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            p.image_url ||
                            'https://images.unsplash.com/photo-1544378730-8b5104b18790?auto=format&fit=crop&w=150&q=80'
                          }
                          alt={p.name}
                          className="w-10 h-10 rounded-lg object-cover bg-gray-100 shrink-0"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://images.unsplash.com/photo-1544378730-8b5104b18790?auto=format&fit=crop&w=150&q=80';
                          }}
                        />
                        <span className="font-bold text-gray-900 line-clamp-1">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#174D2B]">
                        {getCategoryLabel(p.category)}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-[#C8102E]">
                      {formatRupiah(p.price)} / {p.unit}
                    </td>
                    <td className="px-6 py-4 font-semibold text-gray-800">
                      {p.stock} {p.unit}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {p.seller?.name || p.seller?.email || 'Produsen Makol'}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/produk/${p.id}`}
                          className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
                          title="Halaman Produk"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteId(p.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                          title="Hapus Produk (Superadmin)"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    Tidak ada produk ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(p) => setPage(p)}
          className="pb-4"
        />
      </Card>

      {/* Delete Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Hapus Produk Secara Permanen?"
        message="Sebagai Superadmin, Anda akan menghapus produk ini dari platform."
        confirmText="Ya, Hapus"
        cancelText="Batal"
        isDanger={true}
        isLoading={deleting}
      />
    </div>
  );
};

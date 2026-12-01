import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Plus, Search, Edit, Trash2, Package, RefreshCw, AlertCircle, Eye } from 'lucide-react';
import { productService } from '@/services/product.service';
import { Product } from '@/types';
import { formatRupiah, formatDate, getCategoryLabel } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Pagination } from '@/components/common/Pagination';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { TableRowSkeleton } from '@/components/common/Skeleton';
import { EmptyState } from '@/components/common/EmptyState';
import { useNotificationStore } from '@/stores/notificationStore';

export const SellerProductsPage: React.FC = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const { success, error: notifyError } = useNotificationStore();
  const navigate = useNavigate();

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
      setError('Gagal memuat daftar produk.');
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
      await productService.deleteProduct(deleteId);
      success('Produk berhasil dihapus.');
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
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#174D2B]">
            Manajemen Komoditas
          </span>
          <h1 className="text-2xl font-extrabold text-[#252525] mt-1">
            Daftar Produk Pertanian
          </h1>
        </div>

        <Link to="/seller/produk/tambah">
          <Button variant="primary" size="md" leftIcon={<Plus className="w-4 h-4" />}>
            Tambah Produk Baru
          </Button>
        </Link>
      </div>

      {/* Filter / Search Bar */}
      <Card className="p-4">
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari berdasarkan nama produk..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#174D2B]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          </div>
          <Button type="submit" variant="secondary" size="md">
            Cari
          </Button>
        </form>
      </Card>

      {/* Data Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-6 py-4">Produk</th>
                <th className="px-6 py-4">Kategori</th>
                <th className="px-6 py-4">Harga Satuan</th>
                <th className="px-6 py-4">Stok</th>
                <th className="px-6 py-4">Tanggal Buat</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRowSkeleton key={i} cols={6} />
                ))
              ) : products.length > 0 ? (
                products.map((prod) => (
                  <tr key={prod.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            prod.image_url ||
                            'https://images.unsplash.com/photo-1544378730-8b5104b18790?auto=format&fit=crop&w=150&q=80'
                          }
                          alt={prod.name}
                          className="w-10 h-10 rounded-lg object-cover bg-gray-100 shrink-0"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://images.unsplash.com/photo-1544378730-8b5104b18790?auto=format&fit=crop&w=150&q=80';
                          }}
                        />
                        <span className="font-bold text-gray-900 line-clamp-1">{prod.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-emerald-50 text-[#174D2B]">
                        {getCategoryLabel(prod.category)}
                      </span>
                    </td>
                    <td className="px-6 py-4 font-bold text-[#C8102E]">
                      {formatRupiah(prod.price)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`font-semibold ${
                          prod.stock > 0 ? 'text-gray-900' : 'text-red-600'
                        }`}
                      >
                        {prod.stock} {prod.unit}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-500">{formatDate(prod.created_at, false)}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/produk/${prod.id}`}
                          className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
                          title="Lihat Halaman Publik"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/seller/produk/${prod.id}/edit`}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                          title="Edit Produk"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteId(prod.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                          title="Hapus Produk"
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
                    Belum ada produk yang ditambahkan.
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

      {/* Delete Confirmation Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deleteId)}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Hapus Produk?"
        message="Produk yang dihapus tidak dapat dipulihkan kembali dan akan hilang dari katalog publik."
        confirmText="Ya, Hapus"
        cancelText="Batal"
        isDanger={true}
        isLoading={deleting}
      />
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit, Trash2, Tractor, Eye } from 'lucide-react';
import { rentalService } from '@/services/rental.service';
import { RentalItem } from '@/types';
import { formatRupiah, getPricingTypeLabel } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Pagination } from '@/components/common/Pagination';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { TableRowSkeleton } from '@/components/common/Skeleton';
import { useNotificationStore } from '@/stores/notificationStore';

export const SellerRentalsPage: React.FC = () => {
  const [rentals, setRentals] = useState<RentalItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const { success, error: notifyError } = useNotificationStore();

  const fetchRentals = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await rentalService.getRentalItems({
        search: search || undefined,
        page,
        limit: 10,
        sortBy: 'created_at',
        sortOrder: 'desc',
      });
      setRentals(res.data || []);
      if (res.meta?.totalPages) setTotalPages(res.meta.totalPages);
    } catch {
      setError('Gagal memuat daftar alat pertanian.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRentals();
  }, [page]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchRentals();
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    try {
      setDeleting(true);
      await rentalService.deleteRentalItem(deleteId);
      success('Alat pertanian berhasil dihapus.');
      setDeleteId(null);
      fetchRentals();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menghapus alat.';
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
            Mekanisasi Pertanian
          </span>
          <h1 className="text-2xl font-extrabold text-[#252525] mt-1">
            Manajemen Alat Mesin Sewa
          </h1>
        </div>

        <Link to="/seller/penyewaan/tambah">
          <Button variant="accent" size="md" leftIcon={<Plus className="w-4 h-4" />}>
            Tambah Alat Mesin Baru
          </Button>
        </Link>
      </div>

      {/* Filter / Search Bar */}
      <Card className="p-4">
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari alat mesin..."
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

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-6 py-4">Alat Mesin</th>
                <th className="px-6 py-4">Skema Tarif</th>
                <th className="px-6 py-4">Tarif Jam</th>
                <th className="px-6 py-4">Tarif Hari</th>
                <th className="px-6 py-4">Tarif Minggu</th>
                <th className="px-6 py-4">Ketersediaan</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                Array.from({ length: 4 }).map((_, i) => (
                  <TableRowSkeleton key={i} cols={7} />
                ))
              ) : rentals.length > 0 ? (
                rentals.map((r) => (
                  <tr key={r.id} className="hover:bg-gray-50/70 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={
                            r.images?.[0] ||
                            'https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?auto=format&fit=crop&w=150&q=80'
                          }
                          alt={r.name}
                          className="w-10 h-10 rounded-lg object-cover bg-gray-100 shrink-0"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src =
                              'https://images.unsplash.com/photo-1592982537447-6f2a6a0c7c18?auto=format&fit=crop&w=150&q=80';
                          }}
                        />
                        <span className="font-bold text-gray-900 line-clamp-1">{r.name}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-gray-100 text-gray-700">
                        {getPricingTypeLabel(r.pricing_type)}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {r.price_per_hour ? formatRupiah(r.price_per_hour) : '-'}
                    </td>
                    <td className="px-6 py-4 font-bold text-[#174D2B]">
                      {r.price_per_day ? formatRupiah(r.price_per_day) : '-'}
                    </td>
                    <td className="px-6 py-4 text-gray-600">
                      {r.price_per_week ? formatRupiah(r.price_per_week) : '-'}
                    </td>
                    <td className="px-6 py-4">
                      <span
                        className={`font-semibold ${
                          r.available_units > 0 ? 'text-emerald-700' : 'text-rose-600'
                        }`}
                      >
                        {r.available_units} Unit
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          to={`/penyewaan/${r.id}`}
                          className="p-1.5 text-gray-400 hover:text-gray-700 hover:bg-gray-100 rounded-lg"
                          title="Lihat Detail Publik"
                        >
                          <Eye className="w-4 h-4" />
                        </Link>
                        <Link
                          to={`/seller/penyewaan/${r.id}/edit`}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg"
                          title="Edit Alat Mesin"
                        >
                          <Edit className="w-4 h-4" />
                        </Link>
                        <button
                          type="button"
                          onClick={() => setDeleteId(r.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg"
                          title="Hapus Alat"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-gray-400">
                    Belum ada alat mesin yang didaftarkan.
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
        title="Hapus Alat Mesin?"
        message="Data alat mesin sewa ini akan dihapus dari sistem."
        confirmText="Ya, Hapus"
        cancelText="Batal"
        isDanger={true}
        isLoading={deleting}
      />
    </div>
  );
};

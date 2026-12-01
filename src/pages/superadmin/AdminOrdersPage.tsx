import React, { useEffect, useState } from 'react';
import { ShoppingCart, Eye, Edit3, RefreshCw, AlertCircle, Package, Tractor } from 'lucide-react';
import { adminService } from '@/services/admin.service';
import { Order, OrderStatus } from '@/types';
import { formatDate, formatRupiah, getDurationTypeLabel } from '@/utils/formatters';
import { OrderStatusBadge } from '@/components/marketplace/OrderStatusBadge';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Modal } from '@/components/common/Modal';
import { Select } from '@/components/common/Select';
import { Pagination } from '@/components/common/Pagination';
import { TableRowSkeleton } from '@/components/common/Skeleton';
import { useNotificationStore } from '@/stores/notificationStore';

export const AdminOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [statusFilter, setStatusFilter] = useState<OrderStatus | 'all'>('all');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Status Change Modal State
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [statusModalOpen, setStatusModalOpen] = useState(false);
  const [newStatus, setNewStatus] = useState<OrderStatus>('pending');
  const [updatingStatus, setUpdatingStatus] = useState(false);

  // Detail Modal State
  const [detailModalOpen, setDetailModalOpen] = useState(false);

  const { success, error: notifyError } = useNotificationStore();

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminService.getOrders({
        page,
        limit: 10,
        status: statusFilter === 'all' ? undefined : statusFilter,
      });
      setOrders(res.data || []);
      if (res.meta?.totalPages) setTotalPages(res.meta.totalPages);
    } catch {
      setError('Gagal memuat daftar pesanan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [page, statusFilter]);

  const handleOpenStatusModal = (order: Order) => {
    setSelectedOrder(order);
    setNewStatus(order.status);
    setStatusModalOpen(true);
  };

  const handleOpenDetailModal = (order: Order) => {
    setSelectedOrder(order);
    setDetailModalOpen(true);
  };

  const handleSaveStatus = async () => {
    if (!selectedOrder) return;
    try {
      setUpdatingStatus(true);
      await adminService.updateOrderStatus(selectedOrder.id, newStatus);
      success(`Status pesanan ${selectedOrder.id} berhasil diubah menjadi ${newStatus}!`);
      setStatusModalOpen(false);
      setSelectedOrder(null);
      fetchOrders();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memperbarui status pesanan.';
      notifyError(msg);
    } finally {
      setUpdatingStatus(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
            Superadmin Transaksi
          </span>
          <h1 className="text-2xl font-extrabold text-[#252525] mt-1">
            Monitoring Seluruh Pesanan
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Pengawasan alur transaksi produk hasil bumi dan penyewaan alat mesin koperasi.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={fetchOrders}
          leftIcon={<RefreshCw className="w-4 h-4" />}
        >
          Muat Ulang
        </Button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-gray-200">
        {[
          { label: 'Semua Status', value: 'all' },
          { label: 'Menunggu Pembayaran', value: 'pending' },
          { label: 'Lunas', value: 'paid' },
          { label: 'Gagal / Dibatalkan', value: 'failed' },
        ].map((item) => (
          <button
            key={item.value}
            type="button"
            onClick={() => {
              setStatusFilter(item.value as OrderStatus | 'all');
              setPage(1);
            }}
            className={`px-3.5 py-1.5 text-xs sm:text-sm font-semibold rounded-xl whitespace-nowrap transition-colors ${
              statusFilter === item.value
                ? 'bg-[#174D2B] text-white shadow-xs'
                : 'text-gray-600 hover:text-black hover:bg-gray-100'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-6 py-4">ID Pesanan</th>
                <th className="px-6 py-4">Tipe Transaksi</th>
                <th className="px-6 py-4">Total Tagihan</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Waktu Dibuat</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRowSkeleton key={i} cols={6} />
                ))
              ) : orders.length > 0 ? (
                orders.map((o) => {
                  const isRentalOrder =
                    o.order_type === 'EQUIPMENT_RENTAL' ||
                    o.items.some((it) => it.item_type === 'rental' || Boolean(it.rental_item_id));

                  return (
                    <tr key={o.id} className="hover:bg-gray-50/70 transition-colors">
                      <td className="px-6 py-4 font-mono font-bold text-gray-900">
                        {o.id.substring(0, 13)}...
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                            isRentalOrder
                              ? 'bg-amber-100 text-amber-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {isRentalOrder ? <Tractor className="w-3 h-3" /> : <Package className="w-3 h-3" />}
                          {isRentalOrder ? 'Sewa Alat' : 'Beli Produk'}
                        </span>
                      </td>
                      <td className="px-6 py-4 font-bold text-[#C8102E]">
                        {formatRupiah(o.total_amount)}
                      </td>
                      <td className="px-6 py-4">
                        <OrderStatusBadge status={o.status} />
                      </td>
                      <td className="px-6 py-4 text-gray-500">{formatDate(o.created_at)}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            type="button"
                            variant="secondary"
                            size="sm"
                            onClick={() => handleOpenDetailModal(o)}
                            leftIcon={<Eye className="w-3.5 h-3.5" />}
                          >
                            Rincian
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenStatusModal(o)}
                            leftIcon={<Edit3 className="w-3.5 h-3.5" />}
                          >
                            Ubah Status
                          </Button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    Tidak ada pesanan ditemukan.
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

      {/* Change Status Modal */}
      <Modal
        isOpen={statusModalOpen}
        onClose={() => {
          setStatusModalOpen(false);
          setSelectedOrder(null);
        }}
        title="Ubah Status Pesanan"
        description={`Perbarui status pembayaran untuk pesanan ID ${selectedOrder?.id}`}
      >
        <div className="space-y-4">
          <Select
            label="Pilih Status Baru"
            value={newStatus}
            onChange={(e) => setNewStatus(e.target.value as OrderStatus)}
          >
            <option value="pending">Menunggu Pembayaran (pending)</option>
            <option value="paid">Lunas / Berhasil (paid)</option>
            <option value="failed">Gagal / Dibatalkan (failed)</option>
          </Select>

          <div className="pt-2 flex items-center justify-end gap-3">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setStatusModalOpen(false)}
              disabled={updatingStatus}
            >
              Batal
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleSaveStatus}
              isLoading={updatingStatus}
            >
              Perbarui Status
            </Button>
          </div>
        </div>
      </Modal>

      {/* Order Detail Modal */}
      <Modal
        isOpen={detailModalOpen}
        onClose={() => {
          setDetailModalOpen(false);
          setSelectedOrder(null);
        }}
        title="Rincian Pesanan Anggota"
        description={`ID: ${selectedOrder?.id}`}
        maxWidth="lg"
      >
        {selectedOrder && (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-gray-50 grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-gray-400 block font-medium">Status</span>
                <div className="mt-1">
                  <OrderStatusBadge status={selectedOrder.status} />
                </div>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">Waktu Transaksi</span>
                <span className="font-bold text-gray-900 mt-1 block">
                  {formatDate(selectedOrder.created_at)}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Daftar Barang / Alat Sewa
              </h4>
              <div className="divide-y divide-gray-100 max-h-60 overflow-y-auto">
                {selectedOrder.items.map((it, idx) => {
                  const isRental = it.item_type === 'rental' || Boolean(it.rental_item_id);
                  const name = isRental
                    ? it.rental_item?.name || 'Alat Pertanian'
                    : it.product?.name || 'Hasil Bumi';

                  return (
                    <div key={idx} className="py-2.5 flex items-center justify-between text-xs">
                      <div>
                        <p className="font-bold text-gray-900">{name}</p>
                        <p className="text-gray-500">
                          {formatRupiah(it.price)} x {it.quantity}
                          {isRental && it.duration_type && ` (${getDurationTypeLabel(it.duration_type)})`}
                        </p>
                      </div>
                      <span className="font-bold text-[#C8102E]">{formatRupiah(it.subtotal)}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-gray-100 flex items-center justify-between">
              <span className="text-xs font-bold text-gray-700">Total Transaksi</span>
              <span className="text-xl font-black text-[#C8102E]">
                {formatRupiah(selectedOrder.total_amount)}
              </span>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

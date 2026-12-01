import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Package, Tractor, Clock, ArrowRight, Eye, RefreshCw, AlertCircle } from 'lucide-react';
import { orderService } from '@/services/order.service';
import { Order, OrderStatus } from '@/types';
import { formatDate, formatRupiah, getDurationTypeLabel } from '@/utils/formatters';
import { OrderStatusBadge } from '@/components/marketplace/OrderStatusBadge';
import { EmptyState } from '@/components/common/EmptyState';
import { Pagination } from '@/components/common/Pagination';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export const OrderHistoryPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const currentStatus = (searchParams.get('status') as OrderStatus) || undefined;
  const currentPage = parseInt(searchParams.get('page') || '1', 10);
  const [totalPages, setTotalPages] = useState(1);

  const statusFilters: { label: string; value: OrderStatus | 'all' }[] = [
    { label: 'Semua Status', value: 'all' },
    { label: 'Menunggu Pembayaran', value: 'pending' },
    { label: 'Lunas', value: 'paid' },
    { label: 'Gagal / Batal', value: 'failed' },
  ];

  const fetchOrders = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await orderService.getMyOrders({
        page: currentPage,
        limit: 10,
        status: currentStatus,
      });

      setOrders(res.data || []);
      if (res.meta?.totalPages) {
        setTotalPages(res.meta.totalPages);
      } else {
        setTotalPages(1);
      }
    } catch {
      setError('Gagal memuat riwayat pesanan Anda.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [currentStatus, currentPage]);

  const handleStatusChange = (st: OrderStatus | 'all') => {
    const nextParams = new URLSearchParams(searchParams);
    if (st === 'all') {
      nextParams.delete('status');
    } else {
      nextParams.set('status', st);
    }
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
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#174D2B]">
          Aktivitas Belanja Anggota
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#252525] mt-1">
          Riwayat Pesanan & Sewa
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Pantau status pemesanan hasil bumi dan jadwal sewa alat pertanian Anda.
        </p>
      </div>

      {/* Status Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-gray-200">
        {statusFilters.map((sf) => {
          const isSelected =
            sf.value === 'all' ? !currentStatus : currentStatus === sf.value;
          return (
            <button
              key={sf.value}
              type="button"
              onClick={() => handleStatusChange(sf.value)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-xl whitespace-nowrap transition-colors ${
                isSelected
                  ? 'bg-[#174D2B] text-white shadow-xs'
                  : 'text-gray-600 hover:text-black hover:bg-gray-100'
              }`}
            >
              {sf.label}
            </button>
          );
        })}
      </div>

      {/* Main Orders List */}
      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <LoadingSpinner size="lg" text="Memuat riwayat pesanan..." />
        </div>
      ) : error ? (
        <div className="bg-white rounded-2xl p-8 text-center border border-red-200">
          <AlertCircle className="w-10 h-10 text-red-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-gray-900">{error}</h3>
          <Button
            variant="outline"
            size="sm"
            onClick={fetchOrders}
            className="mt-4"
            leftIcon={<RefreshCw className="w-4 h-4" />}
          >
            Coba Lagi
          </Button>
        </div>
      ) : orders.length > 0 ? (
        <div className="space-y-4">
          {orders.map((order) => {
            const isRentalOrder =
              order.order_type === 'EQUIPMENT_RENTAL' ||
              order.items.some((it) => it.item_type === 'rental' || Boolean(it.rental_item_id));

            return (
              <div
                key={order.id}
                className="bg-white rounded-2xl p-5 sm:p-6 border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow space-y-4"
              >
                {/* Header Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-3 border-b border-gray-100 gap-2 text-xs">
                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-[#252525]">
                      No. Pesanan: <span className="font-mono">{order.id}</span>
                    </span>
                    <span className="text-gray-400">•</span>
                    <span className="text-gray-500">{formatDate(order.created_at)}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        isRentalOrder
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}
                    >
                      {isRentalOrder ? 'Penyewaan Alat' : 'Pembelian Produk'}
                    </span>
                    <OrderStatusBadge status={order.status} />
                  </div>
                </div>

                {/* Items Preview */}
                <div className="space-y-2">
                  {order.items.map((it, idx) => {
                    const isRental = it.item_type === 'rental' || Boolean(it.rental_item_id);
                    const name = isRental
                      ? it.rental_item?.name || 'Alat Pertanian'
                      : it.product?.name || 'Hasil Bumi';

                    return (
                      <div key={idx} className="flex items-center justify-between text-xs sm:text-sm">
                        <div className="flex items-center gap-2">
                          {isRental ? (
                            <Tractor className="w-4 h-4 text-amber-600 shrink-0" />
                          ) : (
                            <Package className="w-4 h-4 text-[#174D2B] shrink-0" />
                          )}
                          <span className="font-semibold text-gray-800">{name}</span>
                          <span className="text-gray-400">
                            x {it.quantity}
                            {isRental && it.duration_type && ` (${getDurationTypeLabel(it.duration_type)})`}
                          </span>
                        </div>
                        <span className="font-bold text-gray-700">
                          {formatRupiah(it.subtotal)}
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Footer and Action */}
                <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <span className="text-[11px] text-gray-400 block font-medium">Total Pesanan</span>
                    <span className="text-lg font-extrabold text-[#C8102E]">
                      {formatRupiah(order.total_amount)}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link to={`/pesanan/${order.id}`}>
                      <Button variant="outline" size="sm" rightIcon={<Eye className="w-4 h-4" />}>
                        Detail Lengkap
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            );
          })}

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </div>
      ) : (
        <EmptyState
          icon={<Package className="w-10 h-10 text-gray-400" />}
          title="Belum Ada Pesanan"
          description="Anda belum memiliki transaksi pesanan pada kategori status ini."
          actionLabel="Katalog Produk"
          onAction={() => handleStatusChange('all')}
        />
      )}
    </div>
  );
};

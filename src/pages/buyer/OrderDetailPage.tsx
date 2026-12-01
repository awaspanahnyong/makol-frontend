import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Package,
  Tractor,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Clock
} from 'lucide-react';
import { orderService } from '@/services/order.service';
import { paymentService } from '@/services/payment.service';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { Order, MidtransCreatePaymentData } from '@/types';
import { formatDate, formatRupiah, getDurationTypeLabel } from '@/utils/formatters';
import { OrderStatusBadge } from '@/components/marketplace/OrderStatusBadge';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export const OrderDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [midtransData, setMidtransData] = useState<MidtransCreatePaymentData | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  const { user } = useAuthStore();
  const { success, error: notifyError, info } = useNotificationStore();

  const fetchOrderDetail = async () => {
    if (!id) return;
    setLoading(true);
    setError(null);
    try {
      const res = await orderService.getOrderById(id);
      setOrder(res.data);
    } catch {
      setError('Pesanan tidak ditemukan atau gagal dimuat.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrderDetail();
  }, [id]);

  const handleOpenMidtrans = async () => {
    if (!order) return;
    try {
      setIsProcessingPayment(true);
      const res = await paymentService.createMidtransPayment({
        order_id: order.id,
        gross_amount: order.total_amount,
        customer_details: {
          first_name: user?.name || 'Anggota Koperasi',
          email: user?.email,
          phone: user?.phone_number,
        },
        item_details: order.items.map((it) => ({
          id: it.product_id || it.rental_item_id || 'item',
          price: it.price,
          quantity: it.quantity,
          name: it.product?.name || it.rental_item?.name || 'Item Koperasi',
        })),
      });

      setMidtransData(res.data);

      if (window.snap && res.data.snap_token) {
        window.snap.pay(res.data.snap_token, {
          onSuccess: () => {
            success('Pembayaran Midtrans berhasil!');
            fetchOrderDetail();
          },
          onPending: () => {
            info('Menunggu penyelesaian pembayaran.');
            fetchOrderDetail();
          },
          onError: () => {
            notifyError('Pembayaran gagal atau dibatalkan.');
            fetchOrderDetail();
          },
          onClose: () => {
            info('Jendela pembayaran ditutup.');
          },
        });
      } else if (res.data.redirect_url) {
        window.open(res.data.redirect_url, '_blank');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memproses pembayaran Midtrans.';
      notifyError(msg);
    } finally {
      setIsProcessingPayment(false);
    }
  };

  const handleSimulatePayment = async (status: 'success' | 'failure') => {
    if (!order) return;
    try {
      setIsSimulating(true);
      const res = await orderService.simulatePayment(order.id, status);
      if (status === 'success') {
        success('Simulasi pembayaran BERHASIL! Status pesanan kini Lunas.');
      } else {
        notifyError('Simulasi pembayaran GAGAL.');
      }
      if (res.data) setOrder(res.data);
      else fetchOrderDetail();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal mensimulasikan pembayaran.';
      notifyError(msg);
    } finally {
      setIsSimulating(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <LoadingSpinner size="lg" text="Memuat rincian pesanan..." />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center space-y-4">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <h2 className="text-xl font-bold text-gray-900">{error || 'Pesanan Tidak Ditemukan'}</h2>
        <Link to="/pesanan">
          <Button variant="outline" size="sm" leftIcon={<ArrowLeft className="w-4 h-4" />}>
            Kembali ke Riwayat Pesanan
          </Button>
        </Link>
      </div>
    );
  }

  const isPending = order.status === 'pending';
  const isPaid = order.status === 'paid';

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <Link
          to="/pesanan"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-gray-600 hover:text-[#174D2B]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Riwayat Pesanan</span>
        </Link>

        <Button
          variant="ghost"
          size="sm"
          onClick={fetchOrderDetail}
          leftIcon={<RefreshCw className="w-3.5 h-3.5" />}
        >
          Perbarui Status
        </Button>
      </div>

      {/* Main Order Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-gray-200/80 shadow-xs space-y-8">
        {/* Header Information */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between pb-6 border-b border-gray-100 gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-gray-400">
              Rincian Faktur Pesanan
            </span>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#252525] mt-1 font-mono">
              {order.id}
            </h1>
            <p className="text-xs text-gray-500 mt-1">
              Dibuat pada: <strong className="text-gray-700">{formatDate(order.created_at)}</strong>
            </p>
          </div>

          <div className="flex sm:flex-col sm:items-end gap-2">
            <span className="text-xs text-gray-400 font-medium">Status Pembayaran:</span>
            <OrderStatusBadge status={order.status} />
          </div>
        </div>

        {/* Pending Notice & Actions */}
        {isPending && (
          <div className="p-5 rounded-2xl bg-amber-50/70 border border-amber-200 space-y-4">
            <div className="flex items-start gap-3">
              <Clock className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-amber-900">Menunggu Pembayaran</h3>
                <p className="text-xs text-amber-800/90 mt-0.5 leading-relaxed">
                  Pesanan telah tersimpan dalam sistem. Silakan selesaikan pembayaran melalui Midtrans Snap online gateway atau gunakan simulasi uji coba di bawah ini.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="primary"
                size="md"
                onClick={handleOpenMidtrans}
                isLoading={isProcessingPayment}
                leftIcon={<CreditCard className="w-4 h-4" />}
                rightIcon={<ExternalLink className="w-4 h-4" />}
              >
                Bayar Online (Midtrans Snap)
              </Button>

              <Button
                variant="secondary"
                size="md"
                onClick={() => handleSimulatePayment('success')}
                isLoading={isSimulating}
                leftIcon={<CheckCircle2 className="w-4 h-4 text-emerald-600" />}
              >
                Simulasi Lunas
              </Button>
            </div>
          </div>
        )}

        {/* Paid Confirmation Notice */}
        {isPaid && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-xs text-emerald-900">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <span>
              Pembayaran telah terverifikasi secara resmi oleh sistem Koperasi Makol. Pesanan sedang dipersiapkan untuk pengiriman atau jadwal serah terima sewa alat.
            </span>
          </div>
        )}

        {/* Items List */}
        <div className="space-y-4">
          <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
            Daftar Barang & Layanan
          </h3>

          <div className="divide-y divide-gray-100">
            {order.items.map((it, idx) => {
              const isRental = it.item_type === 'rental' || Boolean(it.rental_item_id);
              const name = isRental
                ? it.rental_item?.name || 'Alat Pertanian'
                : it.product?.name || 'Hasil Bumi Koperasi';

              return (
                <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <span className={`p-2 rounded-xl ${isRental ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                      {isRental ? <Tractor className="w-4 h-4" /> : <Package className="w-4 h-4" />}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-gray-900">{name}</h4>
                      <p className="text-xs text-gray-500 mt-0.5">
                        Harga: {formatRupiah(it.price)} x {it.quantity}
                        {isRental && it.duration_type && ` (${getDurationTypeLabel(it.duration_type)})`}
                      </p>
                    </div>
                  </div>

                  <span className="text-sm font-extrabold text-[#C8102E] sm:text-right">
                    {formatRupiah(it.subtotal)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Calculation Total */}
        <div className="pt-6 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="text-xs text-gray-500">
            <span>Metode Penagihan Resmi Koperasi Makol</span>
          </div>

          <div className="sm:text-right">
            <span className="text-xs text-gray-400 block font-medium">Total Pembayaran</span>
            <span className="text-2xl font-black text-[#C8102E]">
              {formatRupiah(order.total_amount)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

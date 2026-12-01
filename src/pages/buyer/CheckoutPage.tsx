import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  ExternalLink,
  RefreshCw,
  Tractor,
  Package,
  Clock
} from 'lucide-react';
import { orderService } from '@/services/order.service';
import { paymentService } from '@/services/payment.service';
import { useCartStore } from '@/stores/cartStore';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { Order, MidtransCreatePaymentData } from '@/types';
import { formatRupiah, getDurationTypeLabel } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        options: {
          onSuccess?: (result: unknown) => void;
          onPending?: (result: unknown) => void;
          onError?: (result: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

export const CheckoutPage: React.FC = () => {
  const { cart, fetchCart, resetCart } = useCartStore();
  const { user } = useAuthStore();
  const { success, error, info } = useNotificationStore();
  const navigate = useNavigate();

  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [createdOrder, setCreatedOrder] = useState<Order | null>(null);
  const [midtransData, setMidtransData] = useState<MidtransCreatePaymentData | null>(null);
  const [isProcessingPayment, setIsProcessingPayment] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  // Load Midtrans Snap script if not loaded
  useEffect(() => {
    const snapUrl =
      import.meta.env.VITE_MIDTRANS_SNAP_URL || 'https://app.sandbox.midtrans.com/snap/snap.js';
    const clientKey = import.meta.env.VITE_MIDTRANS_CLIENT_KEY || 'SB-Mid-client-placeholder';

    if (!document.querySelector(`script[src*="snap.js"]`)) {
      const script = document.createElement('script');
      script.src = snapUrl;
      script.setAttribute('data-client-key', clientKey);
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  const items = cart?.items || [];

  // Step 1: Create Order from Cart
  const handleCreateOrder = async () => {
    if (!cart || items.length === 0) {
      error('Keranjang belanja kosong.');
      return;
    }

    try {
      setIsCheckingOut(true);
      const res = await orderService.checkout();
      const order = res.data;
      setCreatedOrder(order);
      resetCart(); // Cart is cleared on backend upon checkout
      success('Pesanan berhasil dibuat! Silakan lanjutkan pembayaran.');

      // Automatically request Midtrans Snap Token
      await initMidtransPayment(order);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memproses checkout.';
      error(msg);
    } finally {
      setIsCheckingOut(false);
    }
  };

  // Step 2: Request Midtrans Snap Token for Created Order
  const initMidtransPayment = async (order: Order) => {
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
    } catch {
      info('Koneksi Midtrans Snap direct gateway dapat disimulasikan melalui opsi pembayaran.');
    } finally {
      setIsProcessingPayment(false);
    }
  };

  // Step 3A: Open Midtrans Snap Popup or Redirect
  const handleOpenSnap = () => {
    if (!midtransData) return;

    if (window.snap && midtransData.snap_token) {
      window.snap.pay(midtransData.snap_token, {
        onSuccess: () => {
          success('Pembayaran Midtrans berhasil!');
          if (createdOrder) {
            navigate(`/pesanan/${createdOrder.id}`);
          }
        },
        onPending: () => {
          info('Menunggu penyelesaian pembayaran di gerai / bank.');
          if (createdOrder) {
            navigate(`/pesanan/${createdOrder.id}`);
          }
        },
        onError: () => {
          error('Pembayaran gagal atau dibatalkan.');
        },
        onClose: () => {
          info('Jendela pembayaran ditutup.');
        },
      });
    } else if (midtransData.redirect_url) {
      window.open(midtransData.redirect_url, '_blank');
    }
  };

  // Step 3B: Simulate Payment via API
  const handleSimulatePayment = async (status: 'success' | 'failure') => {
    if (!createdOrder) return;
    try {
      setIsSimulating(true);
      const res = await orderService.simulatePayment(createdOrder.id, status);
      if (status === 'success') {
        success('Simulasi pembayaran BERHASIL! Status pesanan kini Lunas.');
        navigate(`/pesanan/${createdOrder.id}`);
      } else {
        error('Simulasi pembayaran GAGAL.');
        if (res.data) setCreatedOrder(res.data);
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal mensimulasikan pembayaran.';
      error(msg);
    } finally {
      setIsSimulating(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Title */}
      <div>
        <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
          Proses Transaksi Resmi
        </span>
        <h1 className="text-2xl sm:text-4xl font-extrabold text-[#252525] mt-1">
          {createdOrder ? 'Menunggu Pembayaran' : 'Checkout & Konfirmasi Pesanan'}
        </h1>
      </div>

      {!createdOrder ? (
        /* PHASE A: REVIEW CART AND CREATE ORDER */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Items Summary Table */}
          <div className="lg:col-span-8 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-xs space-y-6">
            <h3 className="text-lg font-bold text-[#252525] border-b border-gray-100 pb-3">
              Rincian Barang & Alat Sewa
            </h3>

            {items.length > 0 ? (
              <div className="divide-y divide-gray-100">
                {items.map((it, idx) => {
                  const isRental = it.item_type === 'rental' || Boolean(it.rental_item_id);
                  const name = isRental
                    ? it.rental_item?.name || 'Alat Pertanian'
                    : it.product?.name || 'Produk Koperasi';

                  return (
                    <div key={idx} className="py-3 flex items-center justify-between text-xs sm:text-sm">
                      <div className="flex items-center gap-2.5">
                        <span className={`p-1 rounded ${isRental ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                          {isRental ? <Tractor className="w-3.5 h-3.5" /> : <Package className="w-3.5 h-3.5" />}
                        </span>
                        <div>
                          <p className="font-bold text-gray-900">{name}</p>
                          <p className="text-gray-500 text-xs">
                            {it.quantity} x {formatRupiah(it.price_snapshot)}
                            {isRental && it.duration_type && ` (${getDurationTypeLabel(it.duration_type)})`}
                          </p>
                        </div>
                      </div>
                      <span className="font-bold text-[#C8102E]">
                        {formatRupiah(it.subtotal)}
                      </span>
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className="text-sm text-gray-400 py-4">Keranjang belanja Anda kosong.</p>
            )}

            {/* Buyer Contact Information */}
            <div className="pt-4 border-t border-gray-100 space-y-2">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Data Pemesan (Akun Anggota)
              </h4>
              <div className="p-4 rounded-2xl bg-gray-50 border border-gray-100 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-gray-400 block font-medium">Nama Anggota</span>
                  <span className="font-bold text-gray-900">{user?.name || '-'}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Email Terdaftar</span>
                  <span className="font-bold text-gray-900">{user?.email || '-'}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Nomor Telepon</span>
                  <span className="font-bold text-gray-900">{user?.phone_number || '-'}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Status Keanggotaan</span>
                  <span className="font-bold text-emerald-700">{user?.role}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Card */}
          <div className="lg:col-span-4 bg-white rounded-3xl p-6 sm:p-8 border border-gray-200/80 shadow-xs space-y-6">
            <h3 className="text-lg font-bold text-[#252525] border-b border-gray-100 pb-3">
              Total Pembayaran
            </h3>

            <div className="space-y-3 text-xs sm:text-sm text-gray-600">
              <div className="flex items-center justify-between">
                <span>Subtotal Pesanan:</span>
                <span className="font-bold text-gray-900">
                  {formatRupiah(cart?.total_amount || 0)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span>Biaya Layanan Koperasi:</span>
                <span className="font-bold text-emerald-600">Rp 0 (Gratis)</span>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-gray-100 text-sm sm:text-base">
                <span className="font-bold text-gray-900">Total Tagihan:</span>
                <span className="text-xl font-extrabold text-[#C8102E]">
                  {formatRupiah(cart?.total_amount || 0)}
                </span>
              </div>
            </div>

            <Button
              variant="accent"
              size="lg"
              className="w-full"
              onClick={handleCreateOrder}
              isLoading={isCheckingOut}
              disabled={items.length === 0}
              rightIcon={<ArrowRight className="w-5 h-5" />}
            >
              Buat Pesanan & Bayar
            </Button>

            <p className="text-[11px] text-gray-400 text-center leading-relaxed">
              Dengan mengklik tombol di atas, Anda menyetujui transaksi pemesanan sesuai ketentuan Koperasi Makol.
            </p>
          </div>
        </div>
      ) : (
        /* PHASE B: ORDER CREATED - PROCEED TO MIDTRANS OR SIMULATION */
        <div className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-lg space-y-6">
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 mx-auto flex items-center justify-center">
              <Clock className="w-8 h-8 animate-pulse" />
            </div>
            <h2 className="text-2xl font-extrabold text-[#252525]">Pesanan Berhasil Dibuat!</h2>
            <p className="text-xs text-gray-500">
              Nomor Referensi Pesanan: <strong className="text-gray-800">{createdOrder.id}</strong>
            </p>
          </div>

          {/* Amount Box */}
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-1">
            <span className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">
              Total Yang Harus Dibayar
            </span>
            <p className="text-3xl font-black text-[#C8102E]">
              {formatRupiah(createdOrder.total_amount)}
            </p>
          </div>

          {/* Midtrans Snap Gateway Action */}
          <div className="p-5 rounded-2xl border border-gray-200 bg-gray-50/50 space-y-4">
            <div className="flex items-center gap-2.5">
              <CreditCard className="w-5 h-5 text-[#174D2B]" />
              <h3 className="text-sm font-bold text-gray-900">Pembayaran Online (Midtrans Snap)</h3>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed">
              Bayar menggunakan QRIS, Virtual Account Bank (BCA, Mandiri, BNI, BRI), Kartu Kredit, atau GoPay.
            </p>

            {midtransData ? (
              <Button
                variant="primary"
                size="lg"
                className="w-full"
                onClick={handleOpenSnap}
                rightIcon={<ExternalLink className="w-4 h-4" />}
              >
                Buka Jendela Pembayaran Midtrans Snap
              </Button>
            ) : isProcessingPayment ? (
              <div className="py-2 text-center text-xs text-gray-500">
                <LoadingSpinner size="sm" text="Menyiapkan gateway pembayaran..." />
              </div>
            ) : (
              <Button
                variant="outline"
                size="md"
                className="w-full"
                onClick={() => initMidtransPayment(createdOrder)}
              >
                Muat Ulang Token Midtrans
              </Button>
            )}
          </div>

          {/* Payment Simulation Section (Contract-Compliant POST /api/ecommerce/orders/{id}/pay) */}
          <div className="p-5 rounded-2xl border border-dashed border-gray-300 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-gray-700 uppercase tracking-wider">
                Simulasi Pembayaran (Mode Pengujian)
              </span>
              <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-gray-100 text-gray-600">
                API Endpoint /pay
              </span>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed">
              Gunakan opsi simulasi ini untuk menguji perubahan status pesanan secara langsung di backend:
            </p>

            <div className="grid grid-cols-2 gap-3 pt-1">
              <Button
                variant="primary"
                size="sm"
                onClick={() => handleSimulatePayment('success')}
                isLoading={isSimulating}
                leftIcon={<CheckCircle2 className="w-4 h-4" />}
              >
                Simulasi Sukses (Lunas)
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-red-600 border-red-300 hover:bg-red-50"
                onClick={() => handleSimulatePayment('failure')}
                isLoading={isSimulating}
                leftIcon={<AlertCircle className="w-4 h-4" />}
              >
                Simulasi Gagal
              </Button>
            </div>
          </div>

          {/* Navigate to Order History */}
          <div className="pt-2 text-center">
            <Link
              to={`/pesanan/${createdOrder.id}`}
              className="text-xs font-bold text-[#174D2B] hover:underline"
            >
              Lihat Detail Pesanan Ini
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

import React, { useEffect, useState } from 'react';
import { ShoppingCart, Eye, Package, Tractor, RefreshCw } from 'lucide-react';
import { dashboardService } from '@/services/dashboard.service';
import { SellerDashboardResponse } from '@/types';
import { formatRupiah } from '@/utils/formatters';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export const SellerOrdersPage: React.FC = () => {
  const [data, setData] = useState<SellerDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchOrdersSummary = async () => {
    setLoading(true);
    try {
      const res = await dashboardService.getSellerDashboard();
      setData(res.data);
    } catch {
      // Handled
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrdersSummary();
  }, []);

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#174D2B]">
            Transaksi Penjualan & Sewa
          </span>
          <h1 className="text-2xl font-extrabold text-[#252525] mt-1">
            Monitoring Pesanan Masuk
          </h1>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={fetchOrdersSummary}
          leftIcon={<RefreshCw className="w-4 h-4" />}
        >
          Perbarui
        </Button>
      </div>

      {loading ? (
        <div className="min-h-[40vh] flex items-center justify-center">
          <LoadingSpinner size="lg" text="Memuat riwayat transaksi..." />
        </div>
      ) : data ? (
        <div className="space-y-6">
          {/* Summary Banner */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <Card className="p-5">
              <span className="text-xs text-gray-500 font-medium">Total Pesanan Produk</span>
              <p className="text-2xl font-black text-[#174D2B] mt-1">
                {data.total_orders} Transaksi
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Total Omset: {formatRupiah(data.total_sales_revenue)}
              </p>
            </Card>

            <Card className="p-5">
              <span className="text-xs text-gray-500 font-medium">Total Penyewaan Alat</span>
              <p className="text-2xl font-black text-[#C8102E] mt-1">
                {data.total_rental_orders} Sewa
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Total Sewa: {formatRupiah(data.total_rental_revenue)}
              </p>
            </Card>

            <Card className="p-5">
              <span className="text-xs text-gray-500 font-medium">Total Unit Berputar</span>
              <p className="text-2xl font-black text-gray-900 mt-1">
                {data.total_units_sold + data.total_rented_units} Unit
              </p>
              <p className="text-xs text-gray-400 mt-1">Produk & Alsintan</p>
            </Card>
          </div>

          {/* Breakdown Tables */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="p-6 space-y-4">
              <h3 className="font-bold text-sm text-[#252525] flex items-center gap-2">
                <Package className="w-4 h-4 text-[#174D2B]" />
                Distribusi Penjualan Komoditas Panen
              </h3>
              <div className="divide-y divide-gray-100">
                {data.top_3_best_selling_products.map((p, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between text-xs sm:text-sm">
                    <div>
                      <p className="font-bold text-gray-900">{p.name}</p>
                      <p className="text-xs text-gray-400">Total terjual: {p.total_sold} unit</p>
                    </div>
                    <span className="font-bold text-[#174D2B]">{formatRupiah(p.revenue)}</span>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 space-y-4">
              <h3 className="font-bold text-sm text-[#252525] flex items-center gap-2">
                <Tractor className="w-4 h-4 text-[#C8102E]" />
                Distribusi Sewa Alat Mesin
              </h3>
              <div className="divide-y divide-gray-100">
                {data.top_3_rented_items.map((r, idx) => (
                  <div key={idx} className="py-3 flex items-center justify-between text-xs sm:text-sm">
                    <div>
                      <p className="font-bold text-gray-900">{r.name}</p>
                      <p className="text-xs text-gray-400">Disewa: {r.total_rented} kali</p>
                    </div>
                    <span className="font-bold text-[#C8102E]">{formatRupiah(r.revenue)}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      ) : null}
    </div>
  );
};

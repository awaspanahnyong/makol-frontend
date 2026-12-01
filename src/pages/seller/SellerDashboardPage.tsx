import React, { useEffect, useState } from 'react';
import {
  DollarSign,
  ShoppingBag,
  Package,
  TrendingUp,
  Tractor,
  Calendar,
  Award,
  RefreshCw,
  AlertCircle
} from 'lucide-react';
import { dashboardService } from '@/services/dashboard.service';
import { SellerDashboardResponse } from '@/types';
import { formatRupiah } from '@/utils/formatters';
import { StatCard } from '@/components/dashboard/StatCard';
import { SalesChart } from '@/components/dashboard/SalesChart';
import { RentalChart } from '@/components/dashboard/RentalChart';
import { Card } from '@/components/common/Card';
import { Button } from '@/components/common/Button';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';

export const SellerDashboardPage: React.FC = () => {
  const [data, setData] = useState<SellerDashboardResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDashboardData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await dashboardService.getSellerDashboard();
      setData(res.data);
    } catch {
      setError('Gagal memuat analitik dashboard seller. Pastikan Anda memiliki akses produsen.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <LoadingSpinner size="lg" text="Memuat data statistik seller..." />
      </div>
    );
  }

  if (error || !data) {
    return (
      <div className="bg-white rounded-3xl p-10 text-center border border-red-200 max-w-lg mx-auto my-12 space-y-4">
        <AlertCircle className="w-12 h-12 text-red-500 mx-auto" />
        <h3 className="text-lg font-bold text-gray-900">{error || 'Data Tidak Ditemukan'}</h3>
        <Button
          variant="outline"
          size="sm"
          onClick={fetchDashboardData}
          leftIcon={<RefreshCw className="w-4 h-4" />}
        >
          Muat Ulang
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#174D2B]">
            Dashboard Produsen & Penjual
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-[#252525] mt-1">
            Ringkasan Statistik Koperasi
          </h1>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            Pantau arus pendapatan penjualan hasil tani dan kinerja penyewaan alat mesin.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={fetchDashboardData}
          leftIcon={<RefreshCw className="w-4 h-4" />}
        >
          Perbarui Data
        </Button>
      </div>

      {/* Product Sales Stats Section */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Kinerja Penjualan Produk Hasil Tani
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Pendapatan Produk"
            value={formatRupiah(data.total_sales_revenue)}
            subtitle="Dari pesanan berstatus lunas"
            icon={<DollarSign className="w-6 h-6" />}
            iconBgColor="bg-emerald-50 text-[#174D2B]"
          />
          <StatCard
            title="Total Pesanan Produk"
            value={`${data.total_orders} Pesanan`}
            subtitle="Transaksi pembelian selesai"
            icon={<ShoppingBag className="w-6 h-6" />}
            iconBgColor="bg-blue-50 text-blue-700"
          />
          <StatCard
            title="Total Unit Terjual"
            value={`${data.total_units_sold} Unit`}
            subtitle="Kuantitas terakumulasi"
            icon={<Package className="w-6 h-6" />}
            iconBgColor="bg-amber-50 text-amber-700"
          />
          <StatCard
            title="Rata-rata Nilai Pesanan"
            value={formatRupiah(data.average_order_value)}
            subtitle="AOV Penjualan produk"
            icon={<TrendingUp className="w-6 h-6" />}
            iconBgColor="bg-rose-50 text-[#C8102E]"
          />
        </div>
      </div>

      {/* Equipment Rental Stats Section */}
      <div className="space-y-4">
        <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
          Kinerja Penyewaan Alat Mesin Pertanian
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Total Pendapatan Sewa"
            value={formatRupiah(data.total_rental_revenue)}
            subtitle="Dari penyewaan lunas"
            icon={<DollarSign className="w-6 h-6" />}
            iconBgColor="bg-[#C8102E]/10 text-[#C8102E]"
          />
          <StatCard
            title="Total Pesanan Sewa"
            value={`${data.total_rental_orders} Sewa`}
            subtitle="Transaksi penyewaan alat"
            icon={<Tractor className="w-6 h-6" />}
            iconBgColor="bg-purple-50 text-purple-700"
          />
          <StatCard
            title="Total Unit Mesin Disewa"
            value={`${data.total_rented_units} Unit`}
            subtitle="Akumulasi mesin beroperasi"
            icon={<Calendar className="w-6 h-6" />}
            iconBgColor="bg-emerald-50 text-emerald-700"
          />
          <StatCard
            title="Rata-rata Nilai Sewa"
            value={formatRupiah(data.average_rental_order_value)}
            subtitle="Rata-rata per penyewaan"
            icon={<TrendingUp className="w-6 h-6" />}
            iconBgColor="bg-cyan-50 text-cyan-700"
          />
        </div>
      </div>

      {/* Interactive Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                Tren Penjualan Produk (7 Hari Terakhir)
              </h3>
              <p className="text-xs text-gray-400">Total nominal omset panen per hari</p>
            </div>
            <span className="w-3 h-3 rounded-full bg-[#174D2B]" />
          </div>
          <SalesChart data={data.sales_last_7_days || []} />
        </Card>

        {/* Rental Chart */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-gray-900">
                Tren Pendapatan Sewa Alat (7 Hari Terakhir)
              </h3>
              <p className="text-xs text-gray-400">Total pendapatan tarif sewa harian</p>
            </div>
            <span className="w-3 h-3 rounded-full bg-[#C8102E]" />
          </div>
          <RentalChart data={data.rental_revenue_last_7_days || []} />
        </Card>
      </div>

      {/* Top 3 Lists */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Top 3 Products */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-bold text-gray-900">Top 3 Produk Terlaris</h3>
          </div>

          {data.top_3_best_selling_products && data.top_3_best_selling_products.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {data.top_3_best_selling_products.map((prod, idx) => (
                <div key={prod.product_id || idx} className="py-3 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-[#174D2B] font-extrabold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-bold text-gray-900">{prod.name}</p>
                      <p className="text-gray-400 text-xs">Terjual: {prod.total_sold} unit</p>
                    </div>
                  </div>
                  <span className="font-extrabold text-[#174D2B]">
                    {formatRupiah(prod.revenue)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-400 py-4 text-center">Belum ada data penjualan produk teratas.</p>
          )}
        </Card>

        {/* Top 3 Rentals */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-gray-100 pb-3">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="text-sm font-bold text-gray-900">Top 3 Alat Paling Sering Disewa</h3>
          </div>

          {data.top_3_rented_items && data.top_3_rented_items.length > 0 ? (
            <div className="divide-y divide-gray-100">
              {data.top_3_rented_items.map((rent, idx) => (
                <div key={rent.rental_item_id || idx} className="py-3 flex items-center justify-between text-xs sm:text-sm">
                  <div className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-rose-100 text-[#C8102E] font-extrabold text-xs flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <p className="font-bold text-gray-900">{rent.name}</p>
                      <p className="text-gray-400 text-xs">Total Disewa: {rent.total_rented} kali</p>
                    </div>
                  </div>
                  <span className="font-extrabold text-[#C8102E]">
                    {formatRupiah(rent.revenue)}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-gray-400 py-4 text-center">Belum ada data sewa alat teratas.</p>
          )}
        </Card>
      </div>
    </div>
  );
};

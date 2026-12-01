import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { DailySales } from '@/types';
import { formatRupiah } from '@/utils/formatters';

export const SalesChart: React.FC<{ data: DailySales[] }> = ({ data }) => {
  if (!data || data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-sm text-gray-400">
        Belum ada data penjualan 7 hari terakhir.
      </div>
    );
  }

  const chartData = data.map((d) => ({
    date: d.date,
    penjualan: d.sales,
    pesanan: d.orders_count || 0,
  }));

  return (
    <div className="w-full h-72">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#174D2B" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#174D2B" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
          <XAxis
            dataKey="date"
            tickLine={false}
            stroke="#9CA3AF"
            fontSize={11}
            tickFormatter={(val) => {
              try {
                const parts = val.split('-');
                return parts.length >= 3 ? `${parts[2]}/${parts[1]}` : val;
              } catch {
                return val;
              }
            }}
          />
          <YAxis
            tickLine={false}
            stroke="#9CA3AF"
            fontSize={11}
            tickFormatter={(val) => {
              if (val >= 1000000) return `${(val / 1000000).toFixed(1)}jt`;
              if (val >= 1000) return `${(val / 1000).toFixed(0)}rb`;
              return val;
            }}
          />
          <Tooltip
            formatter={(value: number) => [formatRupiah(value), 'Penjualan']}
            labelFormatter={(label) => `Tanggal: ${label}`}
            contentStyle={{
              backgroundColor: '#FFFFFF',
              borderRadius: '8px',
              border: '1px solid #E5E7EB',
              fontSize: '12px',
              boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
            }}
          />
          <Area
            type="monotone"
            dataKey="penjualan"
            stroke="#174D2B"
            strokeWidth={2.5}
            fillOpacity={1}
            fill="url(#colorSales)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};

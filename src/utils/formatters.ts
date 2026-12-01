import { OrderStatus, ProductCategory, PricingType, RentalDurationType, UserRole } from '@/types';

/**
 * Format number to Indonesian Rupiah (IDR)
 */
export function formatRupiah(amount: number | null | undefined): string {
  if (amount === null || amount === undefined || isNaN(amount)) {
    return 'Rp 0';
  }
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format ISO date string to localized Indonesian date
 */
export function formatDate(dateString: string | null | undefined, includeTime: boolean = true): string {
  if (!dateString) return '-';
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return dateString;

    const options: Intl.DateTimeFormatOptions = {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      ...(includeTime
        ? {
            hour: '2-digit',
            minute: '2-digit',
          }
        : {}),
    };

    return new Intl.DateTimeFormat('id-ID', options).format(date);
  } catch {
    return dateString;
  }
}

/**
 * Get human readable category label
 */
export function getCategoryLabel(category: ProductCategory | string): string {
  switch (category?.toLowerCase()) {
    case 'kelapa':
      return 'Kelapa Segar';
    case 'jagung':
      return 'Jagung & Pangan';
    case 'turunan':
      return 'Produk Olahan & Turunan';
    default:
      return category || 'Umum';
  }
}

/**
 * Get human readable pricing type
 */
export function getPricingTypeLabel(pricingType: PricingType | string | undefined): string {
  switch (pricingType) {
    case 'per_hour':
      return 'Per Jam';
    case 'per_day':
      return 'Per Hari';
    case 'per_week':
      return 'Per Minggu';
    default:
      return 'Sewa';
  }
}

/**
 * Get human readable duration label
 */
export function getDurationTypeLabel(duration: RentalDurationType | string | null | undefined): string {
  switch (duration) {
    case 'hour':
      return 'Jam';
    case 'day':
      return 'Hari';
    case 'week':
      return 'Minggu';
    default:
      return duration || '';
  }
}

/**
 * Order status configuration with label and color classes
 */
export function getOrderStatusConfig(status: OrderStatus | string): {
  label: string;
  badgeClass: string;
} {
  switch (status?.toLowerCase()) {
    case 'paid':
      return {
        label: 'Lunas',
        badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
      };
    case 'pending':
      return {
        label: 'Menunggu Pembayaran',
        badgeClass: 'bg-amber-50 text-amber-700 border-amber-200',
      };
    case 'failed':
      return {
        label: 'Gagal / Dibatalkan',
        badgeClass: 'bg-rose-50 text-rose-700 border-rose-200',
      };
    default:
      return {
        label: status || 'Tidak Diketahui',
        badgeClass: 'bg-gray-100 text-gray-700 border-gray-200',
      };
  }
}

/**
 * Role display label
 */
export function getRoleLabel(role: UserRole | string): string {
  switch (role) {
    case 'SUPERADMIN':
      return 'Superadmin Koperasi';
    case 'SELLER':
      return 'Anggota Produsen (Seller)';
    case 'BUYER':
      return 'Anggota Pembeli';
    default:
      return role || 'Pengguna';
  }
}

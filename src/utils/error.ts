import axios, { AxiosError } from 'axios';
import { ErrorResponse } from '@/types';

/**
 * Parses and extracts a user-friendly error message from any error
 */
export function extractErrorMessage(error: unknown, fallback: string = 'Terjadi kesalahan sistem. Silakan coba lagi.'): string {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ErrorResponse | { message?: string; error?: string }>;
    const data = axiosError.response?.data;

    if (data) {
      if (typeof data === 'object') {
        if ('message' in data && typeof data.message === 'string' && data.message.trim().length > 0) {
          // If details are present, append the first validation detail
          if ('error' in data && data.error && typeof data.error === 'object' && 'details' in data.error && data.error.details) {
            const detailEntries = Object.entries(data.error.details);
            if (detailEntries.length > 0) {
              const [field, msgs] = detailEntries[0];
              if (Array.isArray(msgs) && msgs.length > 0) {
                return `${data.message} (${field}: ${msgs[0]})`;
              }
            }
          }
          return data.message;
        }
        if ('error' in data && typeof data.error === 'string') {
          return data.error;
        }
      }
    }

    if (axiosError.message === 'Network Error') {
      return 'Gagal terhubung ke server backend. Pastikan server aktif di http://localhost:8000.';
    }

    if (axiosError.code === 'ECONNABORTED') {
      return 'Koneksi timeout. Silakan periksa jaringan Anda.';
    }

    if (axiosError.response?.status === 401) {
      return 'Sesi Anda telah kedaluwarsa atau tidak valid. Silakan login kembali.';
    }

    if (axiosError.response?.status === 403) {
      return 'Akses ditolak. Anda tidak memiliki izin untuk tindakan ini.';
    }

    if (axiosError.response?.status === 404) {
      return 'Data yang diminta tidak ditemukan.';
    }

    if (axiosError.response?.status === 500) {
      return 'Terjadi kendala pada server backend (500). Silakan coba beberapa saat lagi.';
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}

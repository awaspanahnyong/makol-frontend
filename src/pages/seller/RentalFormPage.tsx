import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, Save, AlertCircle, Tractor } from 'lucide-react';
import { rentalService } from '@/services/rental.service';
import { PricingType } from '@/types';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useNotificationStore } from '@/stores/notificationStore';

const rentalSchema = z.object({
  name: z.string().min(3, 'Nama alat minimal 3 karakter').max(255, 'Maksimal 255 karakter'),
  pricing_type: z.enum(['per_hour', 'per_day', 'per_week'] as const, {
    required_error: 'Pilih skema tarif sewa utama',
  }),
  available_units: z.coerce.number().min(0, 'Jumlah unit tidak boleh negatif'),
  price_per_hour: z.coerce.number().min(0).optional().nullable(),
  price_per_day: z.coerce.number().min(0).optional().nullable(),
  price_per_week: z.coerce.number().min(0).optional().nullable(),
  description: z.string().max(1000, 'Maksimal 1000 karakter').optional(),
  image_url: z.string().url('Format URL gambar tidak valid').or(z.literal('')).optional(),
});

type RentalFormData = z.infer<typeof rentalSchema>;

export const RentalFormPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const isEditMode = Boolean(id);

  const [initialLoading, setInitialLoading] = useState(isEditMode);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const { success, error: notifyError } = useNotificationStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<RentalFormData>({
    resolver: zodResolver(rentalSchema),
    defaultValues: {
      name: '',
      pricing_type: 'per_day',
      available_units: 1,
      price_per_hour: null,
      price_per_day: 150000,
      price_per_week: null,
      description: '',
      image_url: '',
    },
  });

  useEffect(() => {
    if (isEditMode && id) {
      setInitialLoading(true);
      rentalService
        .getRentalItemById(id)
        .then((res) => {
          const r = res.data;
          setValue('name', r.name);
          setValue('pricing_type', r.pricing_type);
          setValue('available_units', r.available_units);
          setValue('price_per_hour', r.price_per_hour);
          setValue('price_per_day', r.price_per_day);
          setValue('price_per_week', r.price_per_week);
          setValue('description', r.description || '');
          setValue('image_url', r.images?.[0] || '');
        })
        .catch(() => {
          setFormError('Gagal memuat data alat mesin yang akan diedit.');
        })
        .finally(() => setInitialLoading(false));
    }
  }, [isEditMode, id, setValue]);

  const onSubmit = async (data: RentalFormData) => {
    setSubmitting(true);
    setFormError(null);
    try {
      const images = data.image_url && data.image_url.trim() ? [data.image_url.trim()] : undefined;

      const payload = {
        name: data.name,
        pricing_type: data.pricing_type as PricingType,
        available_units: data.available_units,
        price_per_hour: data.price_per_hour ? Number(data.price_per_hour) : null,
        price_per_day: data.price_per_day ? Number(data.price_per_day) : null,
        price_per_week: data.price_per_week ? Number(data.price_per_week) : null,
        description: data.description || undefined,
        images,
      };

      if (isEditMode && id) {
        await rentalService.updateRentalItem(id, payload);
        success('Data alat pertanian berhasil diperbarui!');
      } else {
        await rentalService.createRentalItem(payload);
        success('Alat mesin baru berhasil didaftarkan ke katalog sewa!');
      }

      navigate('/seller/penyewaan');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan data alat mesin.';
      setFormError(msg);
      notifyError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <LoadingSpinner size="lg" text="Memuat formulir alat sewa..." />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Link
          to="/seller/penyewaan"
          className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
            Mekanisasi Koperasi
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#252525]">
            {isEditMode ? 'Edit Alat Mesin Pertanian' : 'Tambah Alat Mesin Baru'}
          </h1>
        </div>
      </div>

      {formError && (
        <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{formError}</span>
        </div>
      )}

      {/* Form Card */}
      <Card className="p-6 sm:p-8">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Nama Alat / Mesin"
            required
            placeholder="Contoh: Traktor Sawah 50HP Quick Kubota"
            error={errors.name?.message}
            {...register('name')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Skema Penagihan Utama"
              required
              error={errors.pricing_type?.message}
              {...register('pricing_type')}
            >
              <option value="per_hour">Tarif Per Jam (per_hour)</option>
              <option value="per_day">Tarif Per Hari (per_day)</option>
              <option value="per_week">Tarif Per Minggu (per_week)</option>
            </Select>

            <Input
              label="Jumlah Unit Tersedia"
              type="number"
              required
              min={0}
              placeholder="3"
              error={errors.available_units?.message}
              {...register('available_units')}
            />
          </div>

          {/* Rates Breakdown */}
          <div className="p-4 rounded-2xl bg-gray-50 border border-gray-200/80 space-y-3">
            <h4 className="text-xs font-bold text-gray-700 uppercase tracking-wider">
              Daftar Tarif Sewa (Isi sesuai skema yang didukung)
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <Input
                label="Tarif Per Jam (IDR)"
                type="number"
                min={0}
                placeholder="25000"
                error={errors.price_per_hour?.message}
                {...register('price_per_hour')}
              />
              <Input
                label="Tarif Per Hari (IDR)"
                type="number"
                min={0}
                placeholder="150000"
                error={errors.price_per_day?.message}
                {...register('price_per_day')}
              />
              <Input
                label="Tarif Per Minggu (IDR)"
                type="number"
                min={0}
                placeholder="800000"
                error={errors.price_per_week?.message}
                {...register('price_per_week')}
              />
            </div>
          </div>

          <Input
            label="URL Foto Alat Mesin (Opsional)"
            type="url"
            placeholder="https://images.unsplash.com/photo-..."
            helperText="Tautan langsung ke foto unit alat pertanian."
            error={errors.image_url?.message}
            {...register('image_url')}
          />

          <div>
            <label className="block text-sm font-medium text-[#252525] mb-1.5">
              Deskripsi & Kondisi Spesifikasi Mesin (Opsional)
            </label>
            <textarea
              rows={3}
              placeholder="Tuliskan kapasitas mesin, kelengkapan operator/bahan bakar, dan anjuran penggunaan lahan..."
              className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#174D2B]"
              {...register('description')}
            />
            {errors.description && (
              <p className="mt-1 text-xs text-red-600 font-medium">
                {errors.description.message}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
            <Link to="/seller/penyewaan">
              <Button type="button" variant="secondary" size="md">
                Batal
              </Button>
            </Link>
            <Button
              type="submit"
              variant="accent"
              size="md"
              isLoading={submitting}
              leftIcon={<Save className="w-4 h-4" />}
            >
              {isEditMode ? 'Simpan Perubahan' : 'Terbitkan Alat Sewa'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

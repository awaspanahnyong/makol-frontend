import React, { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { ArrowLeft, Save, AlertCircle, Package } from 'lucide-react';
import { productService } from '@/services/product.service';
import { ProductCategory } from '@/types';
import { Input } from '@/components/common/Input';
import { Select } from '@/components/common/Select';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { LoadingSpinner } from '@/components/common/LoadingSpinner';
import { useNotificationStore } from '@/stores/notificationStore';

const productSchema = z.object({
  name: z.string().min(3, 'Nama produk minimal 3 karakter').max(255, 'Maksimal 255 karakter'),
  category: z.enum(['kelapa', 'jagung', 'turunan'] as const, {
    required_error: 'Pilih kategori produk',
  }),
  price: z.coerce.number().min(0, 'Harga tidak boleh negatif'),
  unit: z.string().min(1, 'Satuan wajib diisi (contoh: kg, butir, ton)'),
  stock: z.coerce.number().min(0, 'Stok tidak boleh negatif'),
  short_description: z.string().max(500, 'Maksimal 500 karakter').optional(),
  image_url: z.string().url('Format URL gambar tidak valid').or(z.literal('')).optional(),
});

type ProductFormData = z.infer<typeof productSchema>;

export const ProductFormPage: React.FC = () => {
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
  } = useForm<ProductFormData>({
    resolver: zodResolver(productSchema),
    defaultValues: {
      name: '',
      category: 'kelapa',
      price: 0,
      unit: 'kg',
      stock: 0,
      short_description: '',
      image_url: '',
    },
  });

  useEffect(() => {
    if (isEditMode && id) {
      setInitialLoading(true);
      productService
        .getProductById(id)
        .then((res) => {
          const p = res.data;
          setValue('name', p.name);
          setValue('category', p.category);
          setValue('price', p.price);
          setValue('unit', p.unit);
          setValue('stock', p.stock);
          setValue('short_description', p.short_description || '');
          setValue('image_url', p.image_url || '');
        })
        .catch(() => {
          setFormError('Gagal memuat data produk yang akan diedit.');
        })
        .finally(() => setInitialLoading(false));
    }
  }, [isEditMode, id, setValue]);

  const onSubmit = async (data: ProductFormData) => {
    setSubmitting(true);
    setFormError(null);
    try {
      const payload = {
        name: data.name,
        category: data.category as ProductCategory,
        price: data.price,
        unit: data.unit,
        stock: data.stock,
        short_description: data.short_description || undefined,
        image_url: data.image_url || undefined,
      };

      if (isEditMode && id) {
        await productService.updateProduct(id, payload);
        success('Data produk berhasil diperbarui!');
      } else {
        await productService.createProduct(payload);
        success('Produk baru berhasil ditambahkan ke katalog koperasi!');
      }

      navigate('/seller/produk');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menyimpan data produk.';
      setFormError(msg);
      notifyError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (initialLoading) {
    return (
      <div className="min-h-[50vh] flex items-center justify-center">
        <LoadingSpinner size="lg" text="Memuat formulir produk..." />
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6 pb-12">
      {/* Top Breadcrumb & Title */}
      <div className="flex items-center gap-3">
        <Link
          to="/seller/produk"
          className="p-2 text-gray-500 hover:text-gray-900 hover:bg-gray-100 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#174D2B]">
            Manajemen Katalog
          </span>
          <h1 className="text-xl sm:text-2xl font-extrabold text-[#252525]">
            {isEditMode ? 'Edit Komoditas Produk' : 'Tambah Produk Baru'}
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
            label="Nama Produk Komoditas"
            required
            placeholder="Contoh: Kelapa Tua Kupas Pilihan"
            error={errors.name?.message}
            {...register('name')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Select
              label="Kategori Produk"
              required
              error={errors.category?.message}
              {...register('category')}
            >
              <option value="kelapa">Kelapa Segar (kelapa)</option>
              <option value="jagung">Jagung & Pangan (jagung)</option>
              <option value="turunan">Produk Turunan & Olahan (turunan)</option>
            </Select>

            <Input
              label="Satuan Unit"
              required
              placeholder="Contoh: kg, butir, ton, karung"
              error={errors.unit?.message}
              {...register('unit')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Harga Satuan (Rupiah)"
              type="number"
              required
              min={0}
              placeholder="15000"
              error={errors.price?.message}
              {...register('price')}
            />

            <Input
              label="Jumlah Stok Tersedia"
              type="number"
              required
              min={0}
              placeholder="100"
              error={errors.stock?.message}
              {...register('stock')}
            />
          </div>

          <Input
            label="URL Gambar Produk (Opsional)"
            type="url"
            placeholder="https://images.unsplash.com/photo-..."
            helperText="Tautan langsung ke foto hasil panen berkualitas."
            error={errors.image_url?.message}
            {...register('image_url')}
          />

          <div>
            <label className="block text-sm font-medium text-[#252525] mb-1.5">
              Deskripsi Singkat Produk (Opsional)
            </label>
            <textarea
              rows={3}
              placeholder="Tuliskan spesifikasi, grade mutu, atau kondisi panen komoditas..."
              className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#174D2B]"
              {...register('short_description')}
            />
            {errors.short_description && (
              <p className="mt-1 text-xs text-red-600 font-medium">
                {errors.short_description.message}
              </p>
            )}
          </div>

          <div className="pt-4 border-t border-gray-100 flex items-center justify-end gap-3">
            <Link to="/seller/produk">
              <Button type="button" variant="secondary" size="md">
                Batal
              </Button>
            </Link>
            <Button
              type="submit"
              variant="primary"
              size="md"
              isLoading={submitting}
              leftIcon={<Save className="w-4 h-4" />}
            >
              {isEditMode ? 'Simpan Perubahan' : 'Terbitkan Produk'}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  );
};

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { UserPlus, Lock, Mail, Phone, User as UserIcon, Eye, EyeOff, AlertCircle, CheckCircle2 } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';

const registerSchema = z
  .object({
    name: z.string().min(2, 'Nama lengkap minimal 2 karakter'),
    email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
    phone_number: z
      .string()
      .min(10, 'Nomor telepon minimal 10 digit')
      .max(15, 'Nomor telepon maksimal 15 digit')
      .regex(/^[0-9]+$/, 'Nomor telepon hanya boleh angka'),
    password: z.string().min(8, 'Kata sandi minimal 8 karakter'),
    confirm_password: z.string().min(1, 'Konfirmasi kata sandi wajib diisi'),
  })
  .refine((data) => data.password === data.confirm_password, {
    message: 'Konfirmasi kata sandi tidak cocok',
    path: ['confirm_password'],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

export const RegisterPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const { register: registerUser, isLoading } = useAuthStore();
  const { success } = useNotificationStore();
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      phone_number: '',
      password: '',
      confirm_password: '',
    },
  });

  const onSubmit = async (data: RegisterFormData) => {
    setAuthError(null);
    try {
      // Rule: Always register as BUYER from public UI
      await registerUser({
        name: data.name,
        email: data.email,
        phone_number: data.phone_number,
        password: data.password,
        role: 'BUYER',
      });

      success('Pendaftaran anggota berhasil! Anda telah masuk secara otomatis.');
      navigate('/', { replace: true });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal mendaftar anggota.';
      setAuthError(msg);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-lg w-full bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-lg space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block">
            <img src="/logo.png" alt="Logo Koperasi Makol" className="h-14 w-auto mx-auto object-contain" />
          </Link>
          <h2 className="text-2xl font-extrabold text-[#252525] tracking-tight">
            Pendaftaran Anggota Koperasi
          </h2>
          <p className="text-xs text-gray-500">
            Bergabung dengan keluarga besar Koperasi Produsen Makol Maju Bersama
          </p>
        </div>

        {/* Member Benefit Note */}
        <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 flex items-start gap-2.5 text-xs text-emerald-800">
          <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-600 mt-0.5" />
          <span>
            Pendaftaran publik terbuka untuk <strong>Anggota Pembeli</strong>. Akses kemitraan produsen (Seller) diberikan melalui verifikasi pengurus koperasi.
          </span>
        </div>

        {/* Error Alert */}
        {authError && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{authError}</span>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Nama Lengkap"
            required
            placeholder="Contoh: Budi Santoso"
            leftIcon={<UserIcon className="w-4 h-4" />}
            error={errors.name?.message}
            {...register('name')}
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Alamat Email"
              type="email"
              required
              placeholder="nama@email.com"
              leftIcon={<Mail className="w-4 h-4" />}
              error={errors.email?.message}
              {...register('email')}
            />

            <Input
              label="Nomor Telepon / WhatsApp"
              type="tel"
              required
              placeholder="081234567890"
              leftIcon={<Phone className="w-4 h-4" />}
              error={errors.phone_number?.message}
              {...register('phone_number')}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Kata Sandi (min. 8 karakter)"
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
              rightIcon={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-600 focus:outline-none"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              }
              error={errors.password?.message}
              {...register('password')}
            />

            <Input
              label="Ulangi Kata Sandi"
              type={showPassword ? 'text' : 'password'}
              required
              placeholder="••••••••"
              leftIcon={<Lock className="w-4 h-4" />}
              error={errors.confirm_password?.message}
              {...register('confirm_password')}
            />
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full mt-2"
            isLoading={isLoading}
            leftIcon={<UserPlus className="w-4 h-4" />}
          >
            Daftar Sekarang
          </Button>
        </form>

        {/* Footer Link */}
        <div className="text-center pt-4 border-t border-gray-100 text-xs text-gray-600">
          Sudah memiliki akun anggota?{' '}
          <Link to="/login" className="font-bold text-[#174D2B] hover:underline">
            Masuk di Sini
          </Link>
        </div>
      </div>
    </div>
  );
};

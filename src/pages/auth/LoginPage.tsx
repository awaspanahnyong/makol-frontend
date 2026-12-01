import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { LogIn, Lock, Mail, Eye, EyeOff, AlertCircle } from 'lucide-react';
import { useAuthStore } from '@/stores/authStore';
import { useNotificationStore } from '@/stores/notificationStore';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';

const loginSchema = z.object({
  email: z.string().min(1, 'Email wajib diisi').email('Format email tidak valid'),
  password: z.string().min(1, 'Password wajib diisi'),
});

type LoginFormData = z.infer<typeof loginSchema>;

export const LoginPage: React.FC = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);

  const { login, isLoading } = useAuthStore();
  const { success } = useNotificationStore();
  const navigate = useNavigate();
  const location = useLocation();

  const from = (location.state as { from?: { pathname: string } })?.from?.pathname;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: '',
      password: '',
    },
  });

  const onSubmit = async (data: LoginFormData) => {
    setAuthError(null);
    try {
      const user = await login(data);
      success(`Selamat datang kembali, ${user.name || user.email}!`);

      // Determine redirect route based on role or original destination
      if (from && from !== '/login' && from !== '/daftar') {
        navigate(from, { replace: true });
      } else {
        if (user.role === 'SUPERADMIN') {
          navigate('/admin', { replace: true });
        } else if (user.role === 'SELLER') {
          navigate('/seller', { replace: true });
        } else {
          navigate('/', { replace: true }); // BUYER goes to marketplace
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal masuk akun.';
      setAuthError(msg);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-3xl p-8 sm:p-10 border border-gray-200/80 shadow-lg space-y-6">
        {/* Brand Header */}
        <div className="text-center space-y-2">
          <Link to="/" className="inline-block">
            <img src="/logo.png" alt="Logo Koperasi Makol" className="h-14 w-auto mx-auto object-contain" />
          </Link>
          <h2 className="text-2xl font-extrabold text-[#252525] tracking-tight">
            Masuk ke Koperasi Makol
          </h2>
          <p className="text-xs text-gray-500">
            Akses layanan marketplace hasil tani dan mekanisasi pertanian
          </p>
        </div>

        {/* Error Alert */}
        {authError && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-red-700">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="leading-relaxed">{authError}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
            label="Kata Sandi"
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

          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full mt-2"
            isLoading={isLoading}
            leftIcon={<LogIn className="w-4 h-4" />}
          >
            Masuk Sekarang
          </Button>
        </form>

        {/* Footer Link */}
        <div className="text-center pt-4 border-t border-gray-100 text-xs text-gray-600">
          Belum terdaftar sebagai anggota?{' '}
          <Link to="/daftar" className="font-bold text-[#174D2B] hover:underline">
            Daftar Anggota Baru
          </Link>
        </div>
      </div>
    </div>
  );
};

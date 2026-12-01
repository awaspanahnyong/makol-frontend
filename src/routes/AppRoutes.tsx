import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { PublicLayout } from '@/components/layout/PublicLayout';
import { DashboardLayout } from '@/components/layout/DashboardLayout';
import { ProtectedRoute } from './ProtectedRoute';

// Public Pages
import { HomePage } from '@/pages/public/HomePage';
import { AboutPage } from '@/pages/public/AboutPage';
import { ProductsPage } from '@/pages/public/ProductsPage';
import { ProductDetailPage } from '@/pages/public/ProductDetailPage';
import { RentalsPage } from '@/pages/public/RentalsPage';
import { RentalDetailPage } from '@/pages/public/RentalDetailPage';
import { ContactPage } from '@/pages/public/ContactPage';
import { NotFoundPage } from '@/pages/public/NotFoundPage';

// Auth Pages
import { LoginPage } from '@/pages/auth/LoginPage';
import { RegisterPage } from '@/pages/auth/RegisterPage';

// Buyer Pages
import { CartPage } from '@/pages/buyer/CartPage';
import { CheckoutPage } from '@/pages/buyer/CheckoutPage';
import { OrderHistoryPage } from '@/pages/buyer/OrderHistoryPage';
import { OrderDetailPage } from '@/pages/buyer/OrderDetailPage';
import { ProfilePage } from '@/pages/buyer/ProfilePage';

// Seller Pages
import { SellerDashboardPage } from '@/pages/seller/SellerDashboardPage';
import { SellerProductsPage } from '@/pages/seller/SellerProductsPage';
import { ProductFormPage } from '@/pages/seller/ProductFormPage';
import { SellerRentalsPage } from '@/pages/seller/SellerRentalsPage';
import { RentalFormPage } from '@/pages/seller/RentalFormPage';
import { SellerOrdersPage } from '@/pages/seller/SellerOrdersPage';

// Superadmin Pages
import { AdminDashboardPage } from '@/pages/superadmin/AdminDashboardPage';
import { AdminUsersPage } from '@/pages/superadmin/AdminUsersPage';
import { AdminProductsPage } from '@/pages/superadmin/AdminProductsPage';
import { AdminRentalsPage } from '@/pages/superadmin/AdminRentalsPage';
import { AdminOrdersPage } from '@/pages/superadmin/AdminOrdersPage';

export const AppRoutes: React.FC = () => {
  return (
    <Routes>
      {/* 1. Public & Buyer Marketplace Layout */}
      <Route element={<PublicLayout />}>
        {/* Public Routes */}
        <Route path="/" element={<HomePage />} />
        <Route path="/tentang-kami" element={<AboutPage />} />
        <Route path="/produk" element={<ProductsPage />} />
        <Route path="/produk/:id" element={<ProductDetailPage />} />
        <Route path="/penyewaan" element={<RentalsPage />} />
        <Route path="/penyewaan/:id" element={<RentalDetailPage />} />
        <Route path="/kontak" element={<ContactPage />} />

        {/* Auth Routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/daftar" element={<RegisterPage />} />

        {/* Buyer Routes (Protected) */}
        <Route
          path="/keranjang"
          element={
            <ProtectedRoute>
              <CartPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/checkout"
          element={
            <ProtectedRoute allowedRoles={['BUYER', 'SUPERADMIN']}>
              <CheckoutPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pesanan"
          element={
            <ProtectedRoute>
              <OrderHistoryPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pesanan/:id"
          element={
            <ProtectedRoute>
              <OrderDetailPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profil"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />

        {/* 404 Route within Public Layout */}
        <Route path="*" element={<NotFoundPage />} />
      </Route>

      {/* 2. Seller Hub Layout (Role: SELLER or SUPERADMIN) */}
      <Route
        path="/seller"
        element={
          <ProtectedRoute allowedRoles={['SELLER', 'SUPERADMIN']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<SellerDashboardPage />} />
        <Route path="produk" element={<SellerProductsPage />} />
        <Route path="produk/tambah" element={<ProductFormPage />} />
        <Route path="produk/:id/edit" element={<ProductFormPage />} />
        <Route path="penyewaan" element={<SellerRentalsPage />} />
        <Route path="penyewaan/tambah" element={<RentalFormPage />} />
        <Route path="penyewaan/:id/edit" element={<RentalFormPage />} />
        <Route path="pesanan" element={<SellerOrdersPage />} />
      </Route>

      {/* 3. Superadmin Layout (Role: SUPERADMIN only) */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={['SUPERADMIN']}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<AdminDashboardPage />} />
        <Route path="pengguna" element={<AdminUsersPage />} />
        <Route path="produk" element={<AdminProductsPage />} />
        <Route path="penyewaan" element={<AdminRentalsPage />} />
        <Route path="pesanan" element={<AdminOrdersPage />} />
      </Route>
    </Routes>
  );
};

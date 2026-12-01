import React, { useEffect, useState } from 'react';
import { Search, UserCheck, Shield, UserX, Edit2, AlertCircle, RefreshCw, Eye } from 'lucide-react';
import { adminService } from '@/services/admin.service';
import { User, UserRole } from '@/types';
import { formatDate, getRoleLabel } from '@/utils/formatters';
import { Button } from '@/components/common/Button';
import { Card } from '@/components/common/Card';
import { Modal } from '@/components/common/Modal';
import { Select } from '@/components/common/Select';
import { Pagination } from '@/components/common/Pagination';
import { ConfirmDialog } from '@/components/common/ConfirmDialog';
import { TableRowSkeleton } from '@/components/common/Skeleton';
import { useNotificationStore } from '@/stores/notificationStore';

export const AdminUsersPage: React.FC = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Role Edit Modal State
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [roleModalOpen, setRoleModalOpen] = useState(false);
  const [newRole, setNewRole] = useState<UserRole>('BUYER');
  const [updatingRole, setUpdatingRole] = useState(false);

  // Deactivate State
  const [deactivateId, setDeactivateId] = useState<string | null>(null);
  const [deactivating, setDeactivating] = useState(false);

  const { success, error: notifyError } = useNotificationStore();

  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await adminService.getUsers({
        page,
        limit: 10,
        search: search || undefined,
      });
      setUsers(res.data || []);
      if (res.meta?.totalPages) setTotalPages(res.meta.totalPages);
    } catch {
      setError('Gagal memuat daftar anggota pengguna koperasi.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPage(1);
    fetchUsers();
  };

  const handleOpenRoleModal = (user: User) => {
    setSelectedUser(user);
    setNewRole(user.role);
    setRoleModalOpen(true);
  };

  const handleSaveRole = async () => {
    if (!selectedUser) return;
    try {
      setUpdatingRole(true);
      await adminService.updateUser(selectedUser.id, { role: newRole });
      success(`Peran akun "${selectedUser.email}" berhasil diperbarui menjadi ${newRole}!`);
      setRoleModalOpen(false);
      setSelectedUser(null);
      fetchUsers();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal memperbarui peran pengguna.';
      notifyError(msg);
    } finally {
      setUpdatingRole(false);
    }
  };

  const handleToggleActive = async (user: User) => {
    try {
      const updatedStatus = user.is_active === false ? true : false;
      await adminService.updateUser(user.id, { is_active: updatedStatus });
      success(`Status akun ${user.email} berhasil diubah.`);
      fetchUsers();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal mengubah status aktif.';
      notifyError(msg);
    }
  };

  const handleDeactivate = async () => {
    if (!deactivateId) return;
    try {
      setDeactivating(true);
      await adminService.deactivateUser(deactivateId);
      success('Akun anggota berhasil dinonaktifkan.');
      setDeactivateId(null);
      fetchUsers();
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Gagal menonaktifkan akun.';
      notifyError(msg);
    } finally {
      setDeactivating(false);
    }
  };

  return (
    <div className="space-y-6 pb-10">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#C8102E]">
            Superadmin Management
          </span>
          <h1 className="text-2xl font-extrabold text-[#252525] mt-1">
            Manajemen Anggota Koperasi
          </h1>
          <p className="text-xs text-gray-500 mt-1">
            Kelola hak akses pengguna, berikan peran SELLER kepada anggota produsen panen, atau aktivasi akun.
          </p>
        </div>

        <Button
          variant="secondary"
          size="sm"
          onClick={fetchUsers}
          leftIcon={<RefreshCw className="w-4 h-4" />}
        >
          Muat Ulang
        </Button>
      </div>

      {/* Search Bar */}
      <Card className="p-4">
        <form onSubmit={handleSearchSubmit} className="flex items-center gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Cari anggota berdasarkan nama atau email..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2 text-sm rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#174D2B]"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-3" />
          </div>
          <Button type="submit" variant="primary" size="md">
            Cari
          </Button>
        </form>
      </Card>

      {/* Table Card */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs sm:text-sm">
            <thead className="bg-gray-50 border-b border-gray-100 text-gray-500 font-bold uppercase tracking-wider text-[11px]">
              <tr>
                <th className="px-6 py-4">Anggota</th>
                <th className="px-6 py-4">No. Telepon</th>
                <th className="px-6 py-4">Peran (Role)</th>
                <th className="px-6 py-4">Status Akun</th>
                <th className="px-6 py-4">Terdaftar</th>
                <th className="px-6 py-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {loading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRowSkeleton key={i} cols={6} />
                ))
              ) : users.length > 0 ? (
                users.map((u) => {
                  const roleBadgeStyles = {
                    SUPERADMIN: 'bg-rose-100 text-[#C8102E] border-rose-200',
                    SELLER: 'bg-emerald-100 text-[#174D2B] border-emerald-200',
                    BUYER: 'bg-blue-100 text-blue-800 border-blue-200',
                  };

                  const isActive = u.is_active !== false;

                  return (
                    <tr key={u.id} className="hover:bg-gray-50/70 transition-colors">
                      <td className="px-6 py-4">
                        <div>
                          <p className="font-bold text-gray-900">{u.name || 'Anggota Koperasi'}</p>
                          <p className="text-gray-400 text-xs">{u.email}</p>
                        </div>
                      </td>
                      <td className="px-6 py-4 text-gray-700 font-mono text-xs">
                        {u.phone_number || '-'}
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-bold border ${
                            roleBadgeStyles[u.role] || 'bg-gray-100 text-gray-700'
                          }`}
                        >
                          <Shield className="w-3 h-3" />
                          {u.role}
                        </span>
                      </td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold ${
                            isActive
                              ? 'bg-emerald-50 text-emerald-700'
                              : 'bg-rose-50 text-rose-700'
                          }`}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              isActive ? 'bg-emerald-500' : 'bg-rose-500'
                            }`}
                          />
                          {isActive ? 'Aktif' : 'Nonaktif'}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-gray-500">{formatDate(u.created_at, false)}</td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => handleOpenRoleModal(u)}
                            leftIcon={<Edit2 className="w-3.5 h-3.5" />}
                          >
                            Ubah Role
                          </Button>

                          <button
                            type="button"
                            onClick={() => handleToggleActive(u)}
                            className={`p-1.5 rounded-lg text-xs font-semibold ${
                              isActive
                                ? 'text-amber-700 hover:bg-amber-50'
                                : 'text-emerald-700 hover:bg-emerald-50'
                            }`}
                            title={isActive ? 'Nonaktifkan Akun' : 'Aktifkan Akun'}
                          >
                            {isActive ? <UserX className="w-4 h-4" /> : <UserCheck className="w-4 h-4" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-gray-400">
                    Tidak ada anggota pengguna ditemukan.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={(p) => setPage(p)}
          className="pb-4"
        />
      </Card>

      {/* Role Change Modal */}
      <Modal
        isOpen={roleModalOpen}
        onClose={() => {
          setRoleModalOpen(false);
          setSelectedUser(null);
        }}
        title="Ubah Peran Anggota Koperasi"
        description={`Pilih peran baru untuk akun ${selectedUser?.email}`}
      >
        <div className="space-y-4">
          <Select
            label="Tingkat Hak Akses (Role)"
            value={newRole}
            onChange={(e) => setNewRole(e.target.value as UserRole)}
          >
            <option value="BUYER">BUYER (Anggota Pembeli Produk & Sewa)</option>
            <option value="SELLER">SELLER (Anggota Produsen / Penjual Hasil Bumi)</option>
            <option value="SUPERADMIN">SUPERADMIN (Pengurus Inti Koperasi)</option>
          </Select>

          <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-900 leading-relaxed">
            Peran <strong>SELLER</strong> memberikan akses ke Dashboard Seller untuk mempublikasikan katalog hasil panen serta alat pertanian.
          </div>

          <div className="pt-2 flex items-center justify-end gap-3">
            <Button
              variant="secondary"
              size="md"
              onClick={() => setRoleModalOpen(false)}
              disabled={updatingRole}
            >
              Batal
            </Button>
            <Button
              variant="primary"
              size="md"
              onClick={handleSaveRole}
              isLoading={updatingRole}
            >
              Simpan Peran Baru
            </Button>
          </div>
        </div>
      </Modal>

      {/* Deactivate Dialog */}
      <ConfirmDialog
        isOpen={Boolean(deactivateId)}
        onClose={() => setDeactivateId(null)}
        onConfirm={handleDeactivate}
        title="Nonaktifkan Akun Anggota?"
        message="Akun yang dinonaktifkan tidak akan dapat masuk atau bertransaksi di platform sampai diaktifkan kembali."
        confirmText="Ya, Nonaktifkan"
        cancelText="Batal"
        isDanger={true}
        isLoading={deactivating}
      />
    </div>
  );
};

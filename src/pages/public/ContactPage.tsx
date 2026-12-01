import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle2 } from 'lucide-react';
import { Card } from '@/components/common/Card';
import { Input } from '@/components/common/Input';
import { Button } from '@/components/common/Button';
import { useNotificationStore } from '@/stores/notificationStore';

export const ContactPage: React.FC = () => {
  const { success } = useNotificationStore();
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    success('Pesan Anda telah berhasil dikirimkan ke sekretariat Koperasi Makol.');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Title */}
      <div className="text-center space-y-3">
        <span className="text-xs font-bold uppercase tracking-wider text-[#C8102E]">
          Layanan Komunikasi
        </span>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-[#252525] tracking-tight">
          Hubungi <span className="text-[#174D2B]">Koperasi Makol</span>
        </h1>
        <p className="text-sm sm:text-base text-gray-500 max-w-2xl mx-auto">
          Ada pertanyaan seputar pembelian hasil tani, penyewaan alat mesin pertanian,
          atau pendaftaran keanggotaan produsen? Tim pengurus kami siap membantu.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          <Card className="p-6 space-y-6">
            <h3 className="font-bold text-lg text-[#252525]">Informasi Sekretariat</h3>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-[#174D2B] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Alamat Kantor</h4>
                <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                  Sentra Produksi Agrikultur Koperasi Makol, Indonesia.
                  (Informasi detail lokasi dapat dikonfirmasi melalui pengurus).
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-rose-50 text-[#C8102E] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Email Resmi</h4>
                <p className="text-xs text-gray-600 mt-0.5">info@koperasimakol.id</p>
                <p className="text-xs text-gray-400 mt-0.5">Respon dalam 1x24 jam kerja</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-900">Jam Operasional Layanan</h4>
                <p className="text-xs text-gray-600 mt-0.5">Senin - Jumat: 08.00 - 16.30 WIB</p>
                <p className="text-xs text-gray-600">Sabtu: 08.00 - 13.00 WIB (Penyewaan Alat Aktif)</p>
              </div>
            </div>
          </Card>

          {/* Quick Notice */}
          <div className="p-5 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1">
            <p className="font-bold">Pengajuan Kemitraan Produsen / Seller:</p>
            <p className="leading-relaxed">
              Bagi petani pemilik kebun kelapa atau jagung yang ingin memasarkan hasil panen melalui koperasi, Anda dapat mendaftar sebagai anggota terlebih dahulu kemudian menghubungi pengurus superadmin untuk aktivasi peran produsen.
            </p>
          </div>
        </div>

        {/* Message Form */}
        <div className="lg:col-span-7">
          <Card className="p-6 sm:p-10">
            {submitted ? (
              <div className="text-center py-12 space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 mx-auto flex items-center justify-center">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Pesan Berhasil Terkirim!</h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto">
                  Terima kasih telah menghubungi Koperasi Makol. Pesan Anda telah dicatat dan pengurus kami akan segera menindaklanjuti.
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', phone: '', subject: '', message: '' });
                  }}
                >
                  Kirim Pesan Lainnya
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-bold text-[#252525] mb-2">Formulir Pesan & Konsultasi</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Nama Lengkap"
                    required
                    placeholder="Contoh: Ahmad Fauzi"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                  <Input
                    label="Alamat Email"
                    type="email"
                    required
                    placeholder="nama@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <Input
                    label="Nomor Telepon / WhatsApp"
                    placeholder="081234567890"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                  <Input
                    label="Perihal / Subjek"
                    required
                    placeholder="Contoh: Info Kemitraan Panen"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-[#252525] mb-1.5">
                    Pesan Pertanyaan <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    rows={4}
                    required
                    placeholder="Tuliskan pertanyaan atau kebutuhan Anda secara jelas..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full rounded-lg border border-gray-300 p-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#174D2B] focus:border-[#174D2B]"
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  className="w-full mt-2"
                  rightIcon={<Send className="w-4 h-4" />}
                >
                  Kirim Pesan Sekarang
                </Button>
              </form>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
};

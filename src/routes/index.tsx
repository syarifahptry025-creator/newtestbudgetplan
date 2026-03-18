import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: PlanoraSyarifyPage,
})

function PlanoraSyarifyPage() {
  const [selectedTheme, setSelectedTheme] = useState<'green' | 'purple'>('green')

  const themeColors = {
    green: {
      bg: 'bg-emerald-50',
      border: 'border-emerald-400',
      accent: 'bg-emerald-500',
      text: 'text-emerald-700',
      ring: 'ring-emerald-400',
      label: 'Green Elegant',
      gradient: 'from-emerald-400 to-teal-500',
      preview: 'bg-gradient-to-br from-emerald-100 to-teal-100',
      swatch: 'bg-emerald-500',
    },
    purple: {
      bg: 'bg-purple-50',
      border: 'border-purple-400',
      accent: 'bg-purple-500',
      text: 'text-purple-700',
      ring: 'ring-purple-400',
      label: 'Cutest Purple',
      gradient: 'from-purple-400 to-pink-400',
      preview: 'bg-gradient-to-br from-purple-100 to-pink-100',
      swatch: 'bg-purple-500',
    },
  }

  const theme = themeColors[selectedTheme]

  return (
    <div className="font-['Poppins',sans-serif] bg-white text-gray-800">

      {/* ── HERO ── */}
      <section className="relative overflow-hidden bg-gradient-to-br from-blue-700 via-blue-600 to-teal-500 text-white py-24 px-6">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,white,transparent_60%)]" />
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <span className="inline-block mb-4 px-4 py-1 rounded-full bg-white/20 text-sm font-semibold tracking-wide uppercase">
            Digital Budget Planner
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold leading-tight mb-6">
            Hidup Terstruktur Dimulai dari{' '}
            <span className="text-emerald-300">Keuangan yang Terencana</span>
          </h1>
          <p className="text-lg md:text-xl text-blue-100 mb-10 max-w-xl mx-auto">
            PlanoraSyarify hadir sebagai solusi perencanaan keuangan digital yang
            islami, praktis, dan mudah digunakan untuk semua kalangan.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#beli"
              className="px-8 py-4 bg-emerald-400 hover:bg-emerald-300 text-white font-bold rounded-xl shadow-lg transition-colors text-lg"
            >
              Beli Sekarang
            </a>
            <a
              href="#manfaat"
              className="px-8 py-4 bg-white/20 hover:bg-white/30 text-white font-semibold rounded-xl border border-white/40 transition-colors text-lg"
            >
              Lihat Fitur
            </a>
          </div>
        </div>
      </section>

      {/* ── PROBLEMS ── */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-800">
            Kamu Pernah Merasakan Ini?
          </h2>
          <p className="text-gray-500 mb-12 text-lg">
            Masalah keuangan yang sering dihadapi banyak orang
          </p>
          <div className="grid md:grid-cols-3 gap-6 text-left">
            {[
              {
                icon: '😩',
                title: 'Gaji Habis Tanpa Jejak',
                desc: 'Uang sudah habis padahal baru pertengahan bulan, tapi tidak tahu kemana perginya.',
              },
              {
                icon: '📉',
                title: 'Tidak Punya Tabungan',
                desc: 'Selalu berencana menabung, tapi selalu gagal karena tidak ada sistem yang membantu.',
              },
              {
                icon: '😰',
                title: 'Cemas soal Masa Depan',
                desc: 'Tidak ada dana darurat dan tidak tahu harus mulai dari mana untuk merencanakan keuangan.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="font-bold text-lg mb-2 text-gray-800">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── BENEFITS ── */}
      <section id="manfaat" className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
              Kenapa Pilih PlanoraSyarify?
            </h2>
            <p className="text-gray-500 text-lg">
              Tiga keunggulan utama yang akan mengubah cara kamu mengelola keuangan
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: '🔄',
                title: 'Tracking Otomatis',
                badge: 'Smart',
                desc: 'Catat setiap transaksi dengan mudah dan lihat ringkasan pengeluaran secara real-time. Tidak perlu hitung manual lagi!',
                color: 'from-blue-50 to-blue-100',
                accent: 'text-blue-600',
                badgeColor: 'bg-blue-100 text-blue-700',
              },
              {
                icon: '🎯',
                title: 'Saving Goals',
                badge: 'Target',
                desc: 'Tentukan tujuan tabungan kamu — liburan, menikah, atau dana darurat — dan pantau perkembangannya setiap hari.',
                color: 'from-emerald-50 to-teal-100',
                accent: 'text-emerald-600',
                badgeColor: 'bg-emerald-100 text-emerald-700',
              },
              {
                icon: '♾️',
                title: 'Akses Lifetime',
                badge: 'Sekali Bayar',
                desc: 'Bayar sekali, pakai selamanya. Termasuk semua update fitur terbaru tanpa biaya tambahan.',
                color: 'from-purple-50 to-pink-100',
                accent: 'text-purple-600',
                badgeColor: 'bg-purple-100 text-purple-700',
              },
            ].map((item) => (
              <div
                key={item.title}
                className={`rounded-2xl p-8 bg-gradient-to-br ${item.color} border border-white shadow-md hover:shadow-lg transition-shadow`}
              >
                <span className={`inline-block text-xs font-semibold px-3 py-1 rounded-full mb-4 ${item.badgeColor}`}>
                  {item.badge}
                </span>
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className={`text-xl font-bold mb-3 ${item.accent}`}>{item.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THEME PICKER ── */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-teal-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
            Pilih Tema Favoritmu
          </h2>
          <p className="text-gray-500 text-lg mb-10">
            Tampilan yang kamu suka bikin semangat pakai setiap hari
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-10">
            {(['green', 'purple'] as const).map((t) => {
              const tc = themeColors[t]
              const active = selectedTheme === t
              return (
                <button
                  key={t}
                  onClick={() => setSelectedTheme(t)}
                  className={`flex items-center gap-3 px-7 py-4 rounded-2xl border-2 font-semibold transition-all cursor-pointer ${
                    active
                      ? `${tc.border} ${tc.bg} ${tc.text} shadow-md ring-2 ${tc.ring}`
                      : 'border-gray-200 bg-white text-gray-600 hover:border-gray-300'
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full ${tc.swatch} ${active ? 'scale-110' : ''} transition-transform`} />
                  {tc.label}
                </button>
              )
            })}
          </div>
          {/* Theme Preview Card */}
          <div className={`rounded-3xl p-8 ${theme.preview} border-2 ${theme.border} shadow-xl transition-all duration-300`}>
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${theme.gradient} flex items-center justify-center text-white font-bold`}>
                P
              </div>
              <div className="text-left">
                <div className={`font-bold ${theme.text}`}>PlanoraSyarify</div>
                <div className="text-xs text-gray-400">Dashboard</div>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              {['Pemasukan', 'Pengeluaran', 'Tabungan'].map((label) => (
                <div key={label} className="bg-white rounded-xl p-3 shadow-sm">
                  <div className="text-xs text-gray-400 mb-1">{label}</div>
                  <div className={`font-bold text-sm ${theme.text}`}>Rp ~~~</div>
                </div>
              ))}
            </div>
            <div className={`h-2 rounded-full bg-gradient-to-r ${theme.gradient} opacity-60`} />
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
              Apa Kata Mereka?
            </h2>
            <p className="text-gray-500 text-lg">Ribuan pengguna sudah merasakan manfaatnya</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: 'Aisyah Rahmawati',
                role: 'Ibu Rumah Tangga',
                avatar: 'AR',
                rating: 5,
                text: 'Subhanallah, akhirnya keuangan rumah tangga saya lebih teratur. Fitur saving goals banget bikin semangat nabung buat anak sekolah!',
              },
              {
                name: 'Rizky Firmansyah',
                role: 'Fresh Graduate',
                avatar: 'RF',
                rating: 5,
                text: 'Dari yang dulu gaji habis entah kemana, sekarang udah punya dana darurat 3 bulan. Tracking otomatisnya simpel banget dipake.',
              },
              {
                name: 'Siti Nurhaliza',
                role: 'Freelancer',
                avatar: 'SN',
                rating: 5,
                text: 'Sebagai freelancer penghasilan naik turun, PlanoraSyarify bantu banget buat tetap disiplin dan punya tujuan finansial yang jelas.',
              },
            ].map((t) => (
              <div
                key={t.name}
                className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-6 border border-blue-100 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex mb-3">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <span key={i} className="text-yellow-400 text-lg">★</span>
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center text-white font-bold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-800 text-sm">{t.name}</div>
                    <div className="text-xs text-gray-400">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── HOW TO BUY ── */}
      <section id="beli" className="py-20 px-6 bg-gray-50">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-blue-800 mb-4">
            Cara Pembelian
          </h2>
          <p className="text-gray-500 text-lg mb-12">Mudah, cepat, dan aman</p>
          <div className="space-y-4">
            {[
              { step: '01', title: 'Pilih Paket', desc: 'Pilih paket yang sesuai kebutuhanmu — Basic atau Premium Lifetime.' },
              { step: '02', title: 'Hubungi via WhatsApp', desc: 'Klik tombol WhatsApp dan kirim pesan konfirmasi pembelian.' },
              { step: '03', title: 'Lakukan Pembayaran', desc: 'Transfer ke rekening yang diberikan admin (BCA / BSI / Dana / GoPay).' },
              { step: '04', title: 'Terima Produk', desc: 'File dikirim langsung ke WhatsApp kamu dalam 1x24 jam setelah pembayaran.' },
            ].map((item, idx) => (
              <div
                key={item.step}
                className="flex items-start gap-5 bg-white rounded-2xl p-5 border border-gray-200 shadow-sm text-left"
              >
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-teal-500 text-white font-extrabold flex items-center justify-center flex-shrink-0 text-sm">
                  {item.step}
                </div>
                <div>
                  <h3 className="font-bold text-gray-800 mb-1">{item.title}</h3>
                  <p className="text-gray-500 text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-24 px-6 bg-gradient-to-br from-blue-700 via-blue-600 to-teal-500 text-white text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Mulai Perjalanan Finansialmu Hari Ini
          </h2>
          <p className="text-blue-100 text-lg mb-10">
            Jangan tunda lagi. Ribuan orang sudah lebih tenang dengan keuangan
            mereka — giliran kamu!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#beli"
              className="px-10 py-4 bg-emerald-400 hover:bg-emerald-300 text-white font-bold rounded-xl shadow-lg transition-colors text-lg"
            >
              💳 Beli Sekarang
            </a>
            <a
              href="https://wa.me/6281234567890?text=Halo%20kak%2C%20saya%20ingin%20tanya%20tentang%20PlanoraSyarify"
              target="_blank"
              rel="noopener noreferrer"
              className="px-10 py-4 bg-green-500 hover:bg-green-400 text-white font-bold rounded-xl shadow-lg transition-colors text-lg flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat WhatsApp
            </a>
          </div>
          <p className="mt-8 text-blue-200 text-sm">
            ✅ Garansi uang kembali 7 hari &nbsp;·&nbsp; 🔒 Pembayaran aman &nbsp;·&nbsp; 📦 Pengiriman instan
          </p>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="bg-blue-900 text-blue-200 text-center py-6 text-sm">
        © 2024 PlanoraSyarify · Dibuat dengan ❤️ untuk keuangan yang lebih baik
      </footer>
    </div>
  )
}

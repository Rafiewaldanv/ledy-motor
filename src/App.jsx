import React, { useState } from 'react';
import {
  Wrench,
  Bike,
  Droplets,
  Box,
  CheckCircle,
  Phone,
  MapPin,
  Star,
  Menu,
  X,
  Clock,
  Send,
  ArrowRight,
  Settings,
  ExternalLink,
} from 'lucide-react';

const WHATSAPP_NUMBER = '6282373183670';
const WHATSAPP_DISPLAY = '0823-7318-3670';
const WORKSHOP_ADDRESS =
  'Jl. Kombes H. Umar, Basemah Serasan, Kec. Pagar Alam Sel., Kota Pagar Alam, Sumatera Selatan 31529';
const GOOGLE_MAPS_URL =
  'https://www.google.com/maps?aep=154&aioh=3&lns_mode=cvst&rlz=1C1GCEB_enID1146ID1147&udm=50&mstk=AUtExfCbXeH3kjx6v5EfM7V8HD3gDXfRzvSRWaHsTxgBI4qj5lZEvPkAMLfIit3gqtJg-eYWAuQPN7AaWz32CSKUZEnJrG0qCJHUjP6OBypb63TXHjLf_nwJezAAh2Ovh3IT7yE6UW6Bbzl_PUjU5wwi6PfJi-6HJBLEvaK7nq8bOzeBqrMkJPjIjEXPMw611BQPRUzaQlE6GMbMxndkUUeugLs7FUFgDEEgGncosnmeXD6vhvfVYuip9CXZV71voavAEkReMSZI61O6EQlMcmaHEMscGad6gIAZnE2a7RAnpU98r51lqgVwCBnVCu_sOB9cCxc9G7b_S5USsQ&hl=id-ID&pvq=Cg0vZy8xMWZjdGN5bTFnEg8gACgBOAqQAQGgAQCoAQFKKGxlZHkgbW90b3IgYWRhIGRpamFsYW4gYXBhIHNlc3VhaSBnIG1hcHOAAQI&fvr=1&vet=10CAAQoqAOahcKEwiQzoPRmc6YAxUAAAAAHQAAAAAQJw..i&cs=1&um=1&ie=UTF-8&fb=1&gl=id&sa=X&ftid=0x2e376bd80f4b2a2b:0x443146780e488b94';

const services = [
  {
    title: 'Perbaikan Segala Kerusakan Motor',
    description:
      'Tune-up, turun mesin, kelistrikan, ganti oli, hingga servis rutin berbagai jenis motor agar kembali prima.',
    icon: Bike,
    tag: 'Servis Motor',
  },
  {
    title: 'Servis Mesin Rumput',
    description:
      'Perawatan mesin potong rumput, pembersihan karburator, perbaikan tarikan engkol, dan penyetelan pengapian.',
    icon: Wrench,
    tag: 'Mesin Kebun',
  },
  {
    title: 'Servis Pompa Air / Sanyo',
    description:
      'Atasi pompa mati atau bocor, gulung dinamo, ganti kapasitor, hingga perbaikan daya hisap air rumah tangga.',
    icon: Droplets,
    tag: 'Pompa Air',
  },
  {
    title: 'Jual Beli Alat Pertanian & Sanyo Bekas',
    description:
      'Terima jual beli mesin senso (chainsaw), mesin potong rumput, pompa air/Sanyo bekas layak pakai, serta alat pertanian dengan harga jujur.',
    icon: Box,
    tag: 'Alat Pertanian',
  },
];

const whyUsPoints = [
  {
    title: 'Berpengalaman Sejak 2005',
    description:
      'Lebih dari dua dekade dipercaya masyarakat Pagaralam menangani ribuan unit motor, mesin kebun, hingga pompa air.',
  },
  {
    title: 'Mekanik Ahli & Jujur',
    description:
      'Diagnosa kerusakan dijelaskan secara terbuka sebelum pengerjaan dimulai, tanpa penggantian komponen yang tidak perlu.',
  },
  {
    title: 'Serba Bisa & Harga Bersahabat',
    description:
      'Satu bengkel untuk berbagai kebutuhan mesin harian maupun perkebunan dengan biaya jasa yang ramah di kantong.',
  },
];

const testimonials = [
  {
    name: 'Hendra Wijaya',
    role: 'Pelanggan Servis Motor • Dempo',
    quote:
      'Motor saya brebet parah saat mau naik ke kebun kopi, dibawa ke Ledy Motor langsung ketemu penyakitnya. Tarikan enteng lagi dan ongkosnya sangat bersahabat.',
  },
  {
    name: 'Pak Darman',
    role: 'Petani Kopi • Pagar Alam Utara',
    quote:
      'Sudah lama langganan servis mesin rumput dan alat pertanian di sini. Mekaniknya jujur, kalau komponen masih bisa diperbaiki tidak pernah disuruh ganti baru.',
  },
  {
    name: 'Ibu Rina Marlina',
    role: 'Warga Pagar Alam Selatan',
    quote:
      'Pompa air Sanyo di rumah mati total pagi-pagi, langsung diantar ke Jl. Kombes H. Umar. Sore harinya sudah selesai diperbaiki dan air mengalir lancar lagi.',
  },
];

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });
  const [lastWaUrl, setLastWaUrl] = useState('');

  const defaultWaLink = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Halo LEDY MOTOR, saya ingin menanyakan layanan servis atau alat pertanian & Sanyo bekas.'
  )}`;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (lastWaUrl) setLastWaUrl('');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    const rawMessage = `Halo LEDY MOTOR,\n\nNama: ${formData.name.trim()}\nNo. HP/WA: ${formData.phone.trim()}\nPesan/Keluhan: ${formData.message.trim()}`;
    const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(rawMessage)}`;

    setLastWaUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans antialiased selection:bg-orange-500 selection:text-white overflow-x-hidden">
      {/* 1. NAVBAR */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2">
          <a href="#beranda" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-sm group-hover:bg-orange-600 transition-colors">
              <Wrench className="w-4 h-4 sm:w-5 sm:h-5" />
            </div>
            <span className="text-lg sm:text-2xl font-heading font-extrabold tracking-tight text-gray-800">
              LEDY <span className="text-orange-500">MOTOR</span>
            </span>
          </a>

          <nav aria-label="Navigasi Utama" className="hidden md:flex items-center gap-8">
            <a href="#beranda" className="text-sm font-semibold text-gray-800 hover:text-orange-500 transition-colors">
              Beranda
            </a>
            <a href="#layanan" className="text-sm font-semibold text-gray-600 hover:text-orange-500 transition-colors">
              Layanan
            </a>
            <a href="#tentang" className="text-sm font-semibold text-gray-600 hover:text-orange-500 transition-colors">
              Tentang Kami
            </a>
            <a href="#kontak" className="text-sm font-semibold text-gray-600 hover:text-orange-500 transition-colors">
              Kontak
            </a>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <a
              href={defaultWaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 sm:gap-2 bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-semibold px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl shadow-sm transition-all shrink-0"
            >
              <Phone className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span>Hubungi via WA</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden inline-flex items-center justify-center p-2 rounded-xl text-gray-800 hover:bg-gray-50 border border-gray-200"
              aria-label="Buka menu navigasi"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-4 pt-3 pb-5 space-y-1.5 shadow-md">
            {[
              { label: 'Beranda', href: '#beranda' },
              { label: 'Layanan', href: '#layanan' },
              { label: 'Tentang Kami', href: '#tentang' },
              { label: 'Kontak', href: '#kontak' },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-sm font-semibold text-gray-800 hover:bg-orange-50 hover:text-orange-500 transition-colors"
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main>
        {/* 2. HERO SECTION */}
        <section
          id="beranda"
          className="relative overflow-hidden bg-gradient-to-br from-orange-50 via-white to-gray-50 border-b border-gray-100"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-orange-200 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
                <span className="text-xs sm:text-sm font-semibold text-gray-800">
                  Bengkel Terpercaya Warga Pagaralam • Buka Setiap Hari
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-heading font-extrabold text-gray-800 leading-tight tracking-tight">
                Bengkel Serba Bisa di Pagaralam{' '}
                <span className="text-orange-500">Sejak 2005</span>
              </h1>

              <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-2xl">
                Solusi lengkap dan terpercaya untuk{' '}
                <span className="font-semibold text-gray-800">servis motor</span>, perawatan{' '}
                <span className="font-semibold text-gray-800">mesin rumput</span>, perbaikan{' '}
                <span className="font-semibold text-gray-800">pompa air</span>, hingga jual beli{' '}
                <span className="font-semibold text-gray-800">alat pertanian dan Sanyo bekas</span>.
              </p>

              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-4 pt-2">
                <a
                  href="#layanan"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-orange-500 hover:bg-orange-600 active:scale-[0.99] text-white text-sm sm:text-base font-semibold px-3.5 sm:px-6 py-3 sm:py-3.5 rounded-xl shadow-sm hover:shadow-md transition-all whitespace-nowrap"
                >
                  <span>Lihat Layanan</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </a>

                <a
                  href={GOOGLE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 sm:gap-2 bg-white hover:bg-gray-50 active:scale-[0.99] text-gray-800 border border-gray-300 hover:border-gray-400 text-sm sm:text-base font-semibold px-3.5 sm:px-6 py-3 sm:py-3.5 rounded-xl shadow-sm transition-all whitespace-nowrap"
                >
                  <MapPin className="w-4 h-4 text-orange-500 shrink-0" />
                  <span>Lokasi Kami</span>
                  <ExternalLink className="hidden sm:inline w-3.5 h-3.5 opacity-60 shrink-0" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md w-full">
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-3xl bg-gradient-to-tr from-orange-500/25 via-orange-300/20 to-gray-200/40 blur-xl"
                />

                <div className="relative rounded-3xl bg-gradient-to-br from-gray-800 via-gray-800 to-gray-900 p-5 sm:p-8 text-white shadow-xl border border-gray-700 overflow-hidden">
                  <div
                    aria-hidden="true"
                    className="absolute -right-12 -top-12 w-48 h-48 rounded-full border-[18px] border-orange-500/20"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute -left-10 -bottom-12 w-40 h-40 rounded-full bg-gradient-to-tr from-orange-500/30 to-transparent"
                  />

                  <div className="relative flex items-center justify-between mb-5 sm:mb-6">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-md shrink-0">
                        <Settings className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
                      </div>
                      <div>
                        <p className="text-xs uppercase tracking-wider text-orange-400 font-bold">
                          Est. 2005
                        </p>
                        <p className="text-sm sm:text-base font-heading font-bold text-white">
                          LEDY MOTOR
                        </p>
                      </div>
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/10 text-orange-300 border border-white/10 shrink-0">
                      Buka Tiap Hari
                    </span>
                  </div>

                  <div className="relative grid grid-cols-2 gap-2.5 sm:gap-3 mb-5 sm:mb-6">
                    <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-3.5 sm:p-4 border border-white/10">
                      <Bike className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500 mb-2" />
                      <p className="text-xs sm:text-sm font-bold text-white">Servis Motor</p>
                      <p className="text-[11px] sm:text-xs text-gray-300 mt-0.5">
                        Tune-up &amp; Turun Mesin
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-3.5 sm:p-4 border border-white/10">
                      <Wrench className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500 mb-2" />
                      <p className="text-xs sm:text-sm font-bold text-white">Mesin Rumput</p>
                      <p className="text-[11px] sm:text-xs text-gray-300 mt-0.5">
                        Perawatan Kebun
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-3.5 sm:p-4 border border-white/10">
                      <Droplets className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500 mb-2" />
                      <p className="text-xs sm:text-sm font-bold text-white">Pompa Air</p>
                      <p className="text-[11px] sm:text-xs text-gray-300 mt-0.5">
                        Sanyo &amp; Dinamo
                      </p>
                    </div>
                    <div className="rounded-2xl bg-white/10 backdrop-blur-sm p-3.5 sm:p-4 border border-white/10">
                      <Box className="w-5 h-5 sm:w-6 sm:h-6 text-orange-500 mb-2" />
                      <p className="text-xs sm:text-sm font-bold text-white">Alat Pertanian</p>
                      <p className="text-[11px] sm:text-xs text-gray-300 mt-0.5">
                        &amp; Sanyo Bekas
                      </p>
                    </div>
                  </div>

                  <div className="relative rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 p-3.5 sm:p-4 flex items-center justify-between gap-3 shadow-md">
                    <div>
                      <p className="text-xs text-orange-100 font-medium">Pengalaman Bengkel</p>
                      <p className="text-sm sm:text-base font-extrabold text-white">
                        20+ Tahun Melayani Warga
                      </p>
                    </div>
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0">
                      <CheckCircle className="w-5 h-5 text-white" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. SERVICES SECTION */}
        <section id="layanan" className="py-14 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10 sm:mb-12">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-500">
                Layanan Kami
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-gray-800">
                Semua Kebutuhan Mesin &amp; Motor dalam Satu Tempat
              </h2>
              <p className="mt-3 text-gray-600 text-sm sm:text-base">
                Ditangani langsung oleh mekanik berpengalaman dengan pengerjaan rapi, cepat, dan
                transparan.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {services.map((service) => {
                const IconComponent = service.icon;
                return (
                  <article
                    key={service.title}
                    className="group bg-white rounded-2xl p-6 border border-gray-200/80 shadow-sm hover:shadow-lg hover:border-orange-300 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-5">
                        <div className="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 group-hover:bg-orange-500 group-hover:text-white flex items-center justify-center transition-colors duration-300">
                          <IconComponent className="w-6 h-6" />
                        </div>
                        <span className="text-xs font-semibold text-gray-500 bg-gray-50 px-2.5 py-1 rounded-full border border-gray-100">
                          {service.tag}
                        </span>
                      </div>

                      <h3 className="text-lg font-heading font-bold text-gray-800 group-hover:text-orange-500 transition-colors mb-2.5">
                        {service.title}
                      </h3>

                      <p className="text-sm text-gray-600 leading-relaxed">
                        {service.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-gray-100">
                      <a
                        href="#kontak"
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-orange-500 group-hover:gap-2.5 transition-all"
                      >
                        <span>Konsultasi Sekarang</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* 4. ABOUT / WHY US SECTION */}
        <section id="tentang" className="py-14 sm:py-24 bg-gray-50 border-y border-gray-100">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div>
                <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-500">
                  Tentang Kami
                </span>
                <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-gray-800">
                  Mengapa Memilih Kami?
                </h2>
                <p className="mt-3 text-gray-600 text-sm sm:text-base leading-relaxed">
                  Berdiri sejak tahun 2005 di Pagaralam, kami mengutamakan ketelitian kerja dan
                  kejujuran dalam setiap perbaikan agar mesin Anda awet digunakan.
                </p>
              </div>

              <ul className="space-y-4">
                {whyUsPoints.map((point) => (
                  <li
                    key={point.title}
                    className="flex items-start gap-3.5 sm:gap-4 bg-white p-4 sm:p-5 rounded-2xl border border-gray-200/80 shadow-sm"
                  >
                    <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-orange-50 text-orange-500 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base sm:text-lg font-heading font-bold text-gray-800">
                        {point.title}
                      </h3>
                      <p className="mt-1 text-sm text-gray-600 leading-relaxed">
                        {point.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl bg-gradient-to-br from-orange-500 to-orange-600 p-6 sm:p-8 text-white shadow-lg relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute -right-8 -bottom-8 w-44 h-44 rounded-full bg-white/10"
                />
                <div
                  aria-hidden="true"
                  className="absolute right-12 -top-10 w-28 h-28 rounded-full bg-white/10"
                />

                <div className="relative space-y-5 sm:space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/20 text-xs font-bold">
                    <Wrench className="w-3.5 h-3.5" />
                    <span>Profil Bengkel</span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-heading font-extrabold leading-snug">
                    Satu Bengkel Andalan untuk Motor &amp; Mesin Kerja Anda
                  </h3>

                  <p className="text-sm text-orange-50 leading-relaxed">
                    Mulai dari kendaraan harian, mesin potong rumput kebun kopi, pompa air rumah,
                    hingga jual beli alat pertanian &amp; Sanyo bekas—semua ditangani dengan sepenuh hati.
                  </p>

                  <div className="space-y-3 pt-3 border-t border-white/20 text-sm">
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-start gap-3 hover:text-orange-100 transition-colors group"
                    >
                      <MapPin className="w-5 h-5 text-orange-200 shrink-0 mt-0.5" />
                      <span className="font-medium leading-snug underline decoration-white/40 group-hover:decoration-white">
                        {WORKSHOP_ADDRESS}
                      </span>
                    </a>
                    <div className="flex items-center gap-3">
                      <Clock className="w-5 h-5 text-orange-200 shrink-0" />
                      <span className="font-medium">Buka Setiap Hari, 08.00 – 17.30 WIB</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. TESTIMONIALS SECTION */}
        <section className="py-14 sm:py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
              <span className="text-xs sm:text-sm font-bold uppercase tracking-wider text-orange-500">
                Testimoni Pelanggan
              </span>
              <h2 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-heading font-extrabold text-gray-800">
                Kata Warga Pagaralam Tentang Kami
              </h2>
              <p className="mt-3 text-gray-600 text-sm sm:text-base">
                Kepercayaan pelanggan adalah bukti nyata kualitas pengerjaan kami sejak 2005.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
              {testimonials.map((item) => (
                <article
                  key={item.name}
                  className="bg-gray-50 rounded-2xl p-6 sm:p-7 border border-gray-200/80 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div
                      className="flex items-center gap-1 mb-4"
                      aria-label="Rating 5 dari 5 bintang"
                    >
                      {[...Array(5)].map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-5 h-5 text-orange-500 fill-orange-500"
                        />
                      ))}
                    </div>

                    <p className="text-sm sm:text-base text-gray-700 leading-relaxed italic">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-gray-200/80">
                    <p className="font-bold text-gray-800 text-base">{item.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{item.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* 6. CONTACT & FOOTER SECTION */}
      <footer id="kontak" className="bg-gray-800 text-white pt-14 sm:pt-20 pb-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 pb-12 sm:pb-14 border-b border-gray-700">
            <div className="lg:col-span-5 space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0">
                  <Wrench className="w-5 h-5" />
                </div>
                <span className="text-2xl font-heading font-extrabold tracking-tight text-white">
                  LEDY <span className="text-orange-500">MOTOR</span>
                </span>
              </div>

              <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
                Bengkel serba bisa di Pagaralam sejak 2005 untuk perbaikan motor, mesin rumput,
                pompa air (Sanyo), serta jual beli alat pertanian dan Sanyo bekas.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gray-700/80 text-orange-500 flex items-center justify-center shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Alamat Bengkel
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5 leading-relaxed break-words">
                      {WORKSHOP_ADDRESS}
                    </p>
                    <a
                      href={GOOGLE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-orange-400 hover:text-orange-300 mt-1.5"
                    >
                      <span>Buka Petunjuk Arah di Google Maps</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gray-700/80 text-orange-500 flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      Jam Operasional
                    </p>
                    <p className="text-sm sm:text-base font-semibold text-white mt-0.5">
                      Buka Setiap Hari, 08.00 – 17.30 WIB
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-gray-700/80 text-orange-500 flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gray-400 font-semibold">
                      WhatsApp Bengkel
                    </p>
                    <a
                      href={defaultWaLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm sm:text-base font-semibold text-orange-400 hover:text-orange-300 mt-0.5 inline-flex items-center gap-1.5"
                    >
                      <span>Admin</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white text-gray-800 rounded-2xl p-5 sm:p-8 shadow-lg">
                <h3 className="text-xl sm:text-2xl font-heading font-extrabold text-gray-800">
                  Kirim Pesan atau Tanya Estimasi Servis
                </h3>
                <p className="text-sm text-gray-600 mt-1 mb-6">
                  Isi formulir di bawah ini untuk langsung terhubung ke WhatsApp mekanik kami ({WHATSAPP_DISPLAY}).
                </p>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="name"
                        className="block text-sm font-semibold text-gray-800 mb-1.5"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="Contoh: Hendra Wijaya"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-sm font-semibold text-gray-800 mb-1.5"
                      >
                        Nomor HP / WhatsApp Anda
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={handleInputChange}
                        placeholder="Contoh: 0823-xxxx-xxxx"
                        className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="block text-sm font-semibold text-gray-800 mb-1.5"
                    >
                      Pesan / Keluhan Mesin
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Ceritakan keluhan motor, mesin rumput, pompa air, atau alat pertanian & Sanyo bekas yang dicari..."
                      className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white font-bold text-sm px-6 py-3.5 rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Pesan via WhatsApp</span>
                  </button>

                  {lastWaUrl && (
                    <p className="text-xs font-medium text-green-700 bg-green-50 border border-green-200 rounded-xl px-3.5 py-2.5">
                      Pesan siap dikirim ke WhatsApp LEDY MOTOR ({WHATSAPP_DISPLAY}). Jika tab WhatsApp belum terbuka otomatis,{' '}
                      <a
                        href={lastWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline font-bold text-green-800"
                      >
                        klik di sini untuk mengirim langsung
                      </a>
                      .
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>

          <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left text-xs sm:text-sm text-gray-400">
            <p>&copy; {new Date().getFullYear()} LEDY MOTOR Pagaralam. Hak Cipta Dilindungi.</p>
            <p>Basemah Serasan, Kec. Pagar Alam Sel. • Buka Setiap Hari Sejak 2005</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

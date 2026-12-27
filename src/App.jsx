import { useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, Clock, History, MapPin, MessageCircle } from 'lucide-react'
import Navigasi from './Navigasi.jsx'
import { TautanWa } from './TautanWa.jsx'
import { linkWa, tabBaru, waMe } from './wa.js'
import { pasangGerak } from './gerak.js'

const NOMOR_TAMPIL = '0823-7318-3670'
const ALAMAT = 'Jl. Kombes H. Umar, Basemah Serasan, Kec. Pagar Alam Sel., Kota Pagar Alam, Sumatera Selatan 31529'
const MAPS =
  'https://www.google.com/maps/search/?api=1&query=LEDY%20MOTOR%20Pagar%20Alam&query_place_id=ChIJKypLD9hrNy4RlItIDnhGMUQ'
const TAHUN_INI = new Date().getFullYear()

const FAKTA = [
  { Ikon: History, judul: 'Sejak 2005', isi: 'Lebih dari 20 tahun pegang mesin' },
  { Ikon: Clock, judul: 'Buka setiap hari', isi: 'Pukul 08.00–17.30 WIB' },
  { Ikon: MapPin, judul: 'Basemah Serasan', isi: 'Jl. Kombes H. Umar, Pagar Alam' },
]

const LAYANAN = [
  {
    judul: 'Servis motor',
    isi: 'Tune-up, turun mesin, kelistrikan, ganti oli, sampai servis rutin motor bebek dan matic.',
    gambar: 'bebek',
    lebar: 1500,
    tinggi: 854,
    alt: 'Motor bebek oranye putih',
    kartu: 'bg-orange-50 lg:col-span-7',
    ukuran: 'w-[92%] max-w-[540px]',
    ajakan: 'Tanya servis motor',
    pesan: 'Halo Ledy Motor, saya butuh bantuan servis motor.\nJenis motor: \nKeluhan: ',
  },
  {
    judul: 'Servis mesin rumput',
    isi: 'Bersihkan karburator, perbaiki tarikan engkol, dan setel pengapian mesin potong rumput.',
    gambar: 'rumput',
    lebar: 1300,
    tinggi: 874,
    alt: 'Mesin potong rumput gendong',
    kartu: 'bg-gray-50 lg:col-span-5',
    ukuran: 'w-[92%] max-w-[420px]',
    ajakan: 'Tanya mesin rumput',
    pesan: 'Halo Ledy Motor, saya butuh bantuan servis mesin rumput.\nMerek mesin: \nKeluhan: ',
  },
  {
    judul: 'Servis pompa air',
    isi: 'Pompa mati atau bocor, gulung dinamo, ganti kapasitor, dan perbaikan daya hisap Sanyo.',
    gambar: 'pompa',
    lebar: 1000,
    tinggi: 932,
    alt: 'Pompa air listrik rumah tangga',
    kartu: 'bg-gray-50 lg:col-span-5',
    ukuran: 'w-[74%] max-w-[320px]',
    ajakan: 'Tanya pompa air',
    pesan: 'Halo Ledy Motor, saya butuh bantuan servis pompa air.\nMerek pompa: \nKeluhan: ',
  },
  {
    judul: 'Jual beli alat bekas',
    isi: 'Mesin senso, mesin potong rumput, pompa air atau Sanyo bekas layak pakai, dan alat pertanian.',
    gambar: 'senso',
    lebar: 1240,
    tinggi: 433,
    alt: 'Mesin senso oranye',
    kartu: 'bg-orange-50 lg:col-span-7',
    ukuran: 'w-[96%] max-w-[580px]',
    ajakan: 'Tanya alat bekas',
    pesan: 'Halo Ledy Motor, saya mau jual atau beli alat bekas.\nNama alat: ',
  },
]

const LANGKAH = [
  {
    judul: 'Ceritakan keluhannya',
    isi: 'Datang langsung, atau kirim keluhan lewat WhatsApp dulu.',
    Gambar: () => (
      <div className="flex w-full max-w-[260px] flex-col gap-2.5 text-sm font-semibold leading-snug">
        <p className="self-end rounded-2xl rounded-br-md bg-orange-500 text-white px-4 py-3">Motor saya brebet waktu tanjakan</p>
        <p className="self-start rounded-2xl rounded-bl-md bg-white px-4 py-3 shadow-lembut">Bawa ke bengkel ya, kami cek dulu</p>
      </div>
    ),
  },
  {
    judul: 'Kerusakan dijelaskan',
    isi: 'Hasil pemeriksaan dibicarakan terbuka sebelum mesin dikerjakan.',
    Gambar: () => (
      <img
        src="./gambar/mesin.webp"
        alt="Mesin motor bebek dari dekat"
        loading="lazy"
        className="h-44 w-44 rounded-full object-cover object-[28%_50%] ring-8 ring-white"
      />
    ),
  },
  {
    judul: 'Baru dikerjakan',
    isi: 'Komponen yang tidak perlu diganti tidak kami ganti.',
    Gambar: () => (
      <img src="./gambar/busi.webp" alt="Busi motor" width="128" height="564" loading="lazy" className="h-48 w-auto rotate-[38deg]" />
    ),
  },
]

function Gambar({ nama, lebar, ...props }) {
  return (
    <img
      src={`./gambar/${nama}.webp`}
      srcSet={`./gambar/${nama}-700.webp 700w, ./gambar/${nama}.webp ${lebar}w`}
      {...props}
    />
  )
}

function Beranda() {
  return (
    <section id="beranda" className="px-3 pt-[4.5rem] sm:px-5 lg:pt-[88px]">
      <div className="relative mx-auto flex max-w-[1480px] flex-col overflow-hidden rounded-[2rem] bg-orange-50 lg:h-[calc(100svh-112px)] lg:max-h-[780px] lg:min-h-[560px] lg:rounded-[3rem]">
        <div
          aria-hidden="true"
          className="absolute -right-[18%] top-[38%] aspect-square w-[105%] rounded-full bg-orange-100 sm:w-[80%] lg:right-[7%] lg:top-[7%] lg:h-[74%] lg:w-auto"
        />
        <div className="relative z-10 px-5 pt-9 sm:px-10 lg:flex lg:h-full lg:w-[58%] lg:flex-col lg:justify-center lg:pb-24 lg:pl-[clamp(2.5rem,calc(50vw-608px),9.5rem)] lg:pr-0 lg:pt-0">
          <h1
            className="text-[min(2.875rem,11.8vw)] sm:text-6xl lg:text-[clamp(3.25rem,min(6vw,11svh),5.5rem)] !leading-[1.02]"
            aria-label="Bengkel serba bisa di Pagaralam"
          >
            {['Bengkel', 'serba bisa', 'di Pagaralam'].map((baris, i) => (
              <span key={baris} className={`baris ${i === 2 ? 'text-orange-500' : ''}`} aria-hidden="true">
                <span style={{ '--i': i }}>{baris}</span>
              </span>
            ))}
          </h1>
          <p className="mt-4 max-w-[26rem] text-[1.0625rem] font-medium leading-relaxed text-gray-600 lg:mt-6 lg:text-lg">
            Motor bebek, matic, mesin rumput, sampai pompa air rumah. Ceritakan keluhannya, kami periksa dulu.
          </p>
          <div className="mt-6 flex flex-wrap gap-3 lg:mt-8">
            <TautanWa className="tombol-utama">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Tanya lewat WhatsApp
            </TautanWa>
            <a href={MAPS} target="_blank" rel="noopener noreferrer" className="tombol-putih">
              Lihat lokasi
            </a>
          </div>
        </div>
        <div className="jalan h-[52px] sm:h-16 lg:h-24" aria-hidden="true" />
        <div className="motor-utama relative z-10 mb-4 ml-auto mr-[3%] mt-6 w-[94%] max-w-[560px] sm:mb-5 lg:absolute lg:bottom-9 lg:right-[4%] lg:mb-0 lg:w-[min(48%,84svh)] lg:max-w-[760px]">
          <div className="datang relative">
            <div className="bayangan" />
            <Gambar
              nama="matic"
              lebar="1500"
              sizes="(min-width: 1024px) 50vw, 94vw"
              alt="Motor matic putih dengan aksen oranye"
              width="1500"
              height="992"
              fetchPriority="high"
              className="relative h-auto w-full"
            />
          </div>
        </div>
      </div>
      <ul className="wadah grid gap-5 py-9 sm:grid-cols-3 lg:py-12">
        {FAKTA.map(({ Ikon, judul, isi }) => (
          <li key={judul} className="flex items-center gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-orange-50 text-orange-500">
              <Ikon className="h-[1.375rem] w-[1.375rem]" aria-hidden="true" />
            </span>
            <span>
              <strong className="block font-extrabold">{judul}</strong>
              <span className="text-[0.9375rem] font-medium text-gray-600">{isi}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  )
}

function Tentang() {
  return (
    <section id="tentang" className="wadah py-10 lg:py-14">
      <div className="grid gap-5 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-16" data-muncul>
        <h2 className="judul">Dari zaman motor bebek sampai motor matic</h2>
        <p className="max-w-md text-[1.0625rem] font-medium leading-relaxed text-gray-600 lg:text-lg">
          Sejak 2005, warga Pagaralam membawa motor harian, mesin kebun, dan pompa air rumah ke bengkel yang sama.
        </p>
      </div>
      <div className="jalan-waktu relative mt-9 h-[256px] overflow-hidden rounded-[2rem] bg-orange-50 sm:h-[400px] lg:mt-14 lg:h-[540px] lg:rounded-[3rem]">
        <p
          className="angka-tahun absolute inset-x-0 top-[6%] text-center text-[clamp(7.5rem,27vw,21rem)] font-extrabold leading-none tracking-[-0.06em] text-orange-200 [font-variant-numeric:tabular-nums]"
          aria-hidden="true"
        >
          {TAHUN_INI}
        </p>
        <div className="jalan h-[56px] sm:h-[72px] lg:h-[96px]" aria-hidden="true" />
        <div className="motor-bebek absolute bottom-[22px] left-[2%] w-[46%] sm:bottom-7 lg:bottom-10 lg:left-[5%] lg:w-[41%]">
          <div className="bayangan" />
          <Gambar
            nama="bebek"
            lebar="1500"
            sizes="(min-width: 1024px) 500px, 46vw"
            alt="Motor bebek oranye putih"
            width="1500"
            height="854"
            loading="lazy"
            className="relative h-auto w-full"
          />
        </div>
        <div className="motor-matic absolute bottom-[22px] right-[2%] w-[48%] sm:bottom-7 lg:bottom-10 lg:right-[5%] lg:w-[43%]">
          <div className="bayangan" />
          <Gambar
            nama="matic"
            lebar="1500"
            sizes="(min-width: 1024px) 530px, 48vw"
            alt="Motor matic putih dengan aksen oranye"
            width="1500"
            height="992"
            loading="lazy"
            className="relative h-auto w-full"
          />
        </div>
      </div>
    </section>
  )
}

function Layanan() {
  return (
    <section id="layanan" className="wadah py-10 lg:py-16">
      <div className="max-w-2xl" data-muncul>
        <h2 className="judul">Empat urusan mesin, satu bengkel</h2>
        <p className="mt-4 text-[1.0625rem] font-medium leading-relaxed text-gray-600 lg:text-lg">
          Pilih yang kamu butuhkan. Pesan WhatsApp-nya sudah kami siapkan, tinggal lengkapi keluhannya.
        </p>
      </div>
      <div className="mt-9 grid gap-4 md:grid-cols-2 lg:mt-14 lg:grid-cols-12 lg:gap-6">
        {LAYANAN.map((l) => (
          <article
            key={l.judul}
            className={`flex flex-col overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:rounded-[2.5rem] lg:p-10 ${l.kartu}`}
          >
            <div className="flex h-[220px] items-center justify-center sm:h-[260px] lg:h-[320px]">
              <Gambar
                nama={l.gambar}
                lebar={l.lebar}
                width={l.lebar}
                height={l.tinggi}
                sizes="(min-width: 1024px) 560px, (min-width: 768px) 45vw, 88vw"
                alt={l.alt}
                loading="lazy"
                data-gambar
                className={`h-auto max-h-full object-contain ${l.ukuran}`}
              />
            </div>
            <h3 className="mt-6 text-[1.75rem] lg:text-4xl">{l.judul}</h3>
            <p className="mb-6 mt-3 max-w-md font-medium leading-relaxed text-gray-600">{l.isi}</p>
            <TautanWa pesan={l.pesan} className="tombol-putih group mt-auto self-start">
              {l.ajakan}
              <ArrowRight className="h-5 w-5 text-orange-500 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </TautanWa>
          </article>
        ))}
      </div>
    </section>
  )
}

function CaraKerja() {
  return (
    <section id="cara-kerja" className="px-3 py-6 sm:px-5 lg:py-10">
      <div className="mx-auto max-w-[1480px] rounded-[2rem] bg-gray-50 py-14 lg:rounded-[3rem] lg:py-24">
        <div className="wadah !px-4 sm:!px-8">
          <h2 className="judul max-w-2xl" data-muncul>
            Dijelaskan dulu, baru dikerjakan
          </h2>
          <ol className="daftar-langkah relative mt-9 grid gap-10 lg:mt-16 lg:grid-cols-3 lg:gap-8">
            <li className="pointer-events-none absolute inset-x-[16%] top-[278px] hidden lg:block" aria-hidden="true">
              <span className="garis-langkah block border-t-[3px] border-dashed border-orange-500" />
            </li>
            {LANGKAH.map(({ judul, isi, Gambar: Isi }, i) => (
              <li key={judul} data-muncul>
                <div className="grid h-60 place-items-center overflow-hidden rounded-[2rem] bg-orange-50 px-5">
                  <Isi />
                </div>
                <span className="relative mt-4 grid h-12 w-12 place-items-center rounded-full bg-orange-500 text-lg font-extrabold text-white ring-8 ring-gray-50 lg:mx-auto">
                  {i + 1}
                </span>
                <h3 className="mt-3 text-2xl lg:text-center lg:text-[1.75rem]">{judul}</h3>
                <p className="mt-2 max-w-sm font-medium leading-relaxed text-gray-600 lg:mx-auto lg:text-center">{isi}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}

function Formulir() {
  const [url, setUrl] = useState('')

  const kirim = (e) => {
    e.preventDefault()
    const d = new FormData(e.currentTarget)
    const isi = (k) => d.get(k).trim()
    const pesan = `Halo Ledy Motor,\n\nNama: ${isi('nama')}\nNo. HP/WA: ${isi('hp')}\nKeluhan: ${isi('keluhan')}`
    const tujuan = linkWa(pesan)
    setUrl(waMe(pesan))
    if (tabBaru(tujuan)) window.open(tujuan, '_blank', 'noopener,noreferrer')
    else window.location.href = tujuan
  }

  return (
    <form
      id="formulir"
      onSubmit={kirim}
      onChange={() => url && setUrl('')}
      className="rounded-[1.75rem] bg-white p-5 text-gray-800 shadow-lembut sm:p-8 lg:rounded-[2.25rem] lg:p-10"
    >
      <h3 className="text-2xl lg:text-3xl">Tulis keluhannya</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="font-bold">
          Nama
          <input className="isian" name="nama" autoComplete="name" required pattern=".*\S.*" title="Isi nama Anda" />
        </label>
        <label className="font-bold">
          Nomor HP
          <input
            className="isian"
            name="hp"
            type="tel"
            autoComplete="tel"
            required
            pattern="[0-9+ \-]{8,20}"
            title="Isi nomor HP, misalnya 0812 3456 7890"
            placeholder="0812 3456 7890"
          />
        </label>
        <label className="font-bold sm:col-span-2">
          Keluhan mesin
          <textarea className="isian resize-y" name="keluhan" rows="4" required placeholder="Motor brebet waktu tanjakan" />
        </label>
      </div>
      <button type="submit" className="tombol-utama mt-6 w-full">
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        Kirim lewat WhatsApp
      </button>
      <p role="status" className="mt-4 text-center font-medium empty:hidden">
        {url && (
          <>
            WhatsApp belum terbuka?{' '}
            <a href={url} target="_blank" rel="noopener noreferrer" className="font-bold text-orange-500 underline">
              Buka pesan ke {NOMOR_TAMPIL}
            </a>
          </>
        )}
      </p>
    </form>
  )
}

function Kontak() {
  return (
    <section id="kontak" className="px-3 py-6 sm:px-5 lg:py-10">
      <div className="mx-auto max-w-[1480px] rounded-[2rem] bg-gradient-to-br from-orange-500 to-orange-600 text-white lg:rounded-[3rem]">
        <div className="wadah grid gap-9 !px-4 pb-4 pt-12 sm:!px-8 sm:pb-8 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-20">
          <div className="px-1 sm:px-0" data-muncul>
            <h2 className="judul">Mampir ke bengkel, atau tanya dulu</h2>
            <address className="mt-6 max-w-md text-[1.0625rem] font-semibold not-italic leading-relaxed lg:text-lg">{ALAMAT}</address>
            <p className="mt-3 text-[1.0625rem] font-semibold lg:text-lg">Buka setiap hari, 08.00–17.30 WIB</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={MAPS}
                target="_blank"
                rel="noopener noreferrer"
                className="tombol bg-white text-gray-800 hover:bg-orange-50"
              >
                <MapPin className="h-5 w-5 text-orange-500" aria-hidden="true" />
                Buka Google Maps
              </a>
              <TautanWa className="tombol text-white ring-2 ring-inset ring-white/70 hover:bg-white hover:text-gray-800">{NOMOR_TAMPIL}</TautanWa>
            </div>
          </div>
          <Formulir />
        </div>
      </div>
    </section>
  )
}

export default function App() {
  const root = useRef(null)
  useLayoutEffect(() => pasangGerak(root.current), [])

  return (
    <div ref={root}>
      <Navigasi />
      <main>
        <Beranda />
        <Tentang />
        <Layanan />
        <CaraKerja />
        <Kontak />
      </main>
      <footer className="mt-6 bg-gray-800 text-sm font-medium text-gray-300">
        <div className="wadah flex flex-col gap-2 py-8 lg:flex-row lg:justify-between">
        <p>© {TAHUN_INI} Ledy Motor, Pagaralam</p>
        <p>Gambar ilustrasi dibuat dengan AI di Canva, serta foto Unsplash dari Mohannad Alahmad dan ObjectType RAW.</p>
        </div>
      </footer>
    </div>
  )
}

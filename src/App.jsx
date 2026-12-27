import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowRight, MapPin, Menu, MessageCircle, X } from 'lucide-react'
import Pengendara from './Pengendara.jsx'
import { linkWa, waMe } from './wa.js'
import { pasangGerak } from './gerak.js'

const NOMOR_TAMPIL = '0823-7318-3670'
const ALAMAT = 'Jl. Kombes H. Umar, Basemah Serasan, Kec. Pagar Alam Sel., Kota Pagar Alam, Sumatera Selatan 31529'
const MAPS =
  'https://www.google.com/maps/search/?api=1&query=LEDY%20MOTOR%20Pagar%20Alam&query_place_id=ChIJKypLD9hrNy4RlItIDnhGMUQ'

const PESAN_UMUM = 'Halo Ledy Motor, saya butuh bantuan. Masalahnya: '

const TAHUN_INI = new Date().getFullYear()
const TAHUN = Array.from({ length: TAHUN_INI - 2005 + 1 }, (_, i) => 2005 + i)

const MENU = [
  ['Tentang', '#tentang'],
  ['Layanan', '#layanan'],
  ['Cara kerja', '#cara-kerja'],
  ['Lokasi', '#kontak'],
]

const LAYANAN = [
  {
    judul: 'Servis motor',
    isi: 'Tune-up, turun mesin, kelistrikan, ganti oli, sampai servis rutin berbagai jenis motor.',
    foto: 'suspensi',
    alt: 'Tangan mekanik memperbaiki roda belakang motor',
    ajakan: 'Minta bantuan servis motor',
    pesan: 'Halo Ledy Motor, saya butuh bantuan servis motor.\nJenis motor: \nKeluhan: ',
  },
  {
    judul: 'Servis mesin rumput',
    isi: 'Bersihkan karburator, perbaiki tarikan engkol, dan setel pengapian mesin potong rumput.',
    foto: 'rumput',
    posisi: 'object-[12%_50%]',
    alt: 'Mesin potong rumput gendong dipakai di kebun',
    ajakan: 'Minta bantuan mesin rumput',
    pesan: 'Halo Ledy Motor, saya butuh bantuan servis mesin rumput.\nMerek mesin: \nKeluhan: ',
  },
  {
    judul: 'Servis pompa air',
    isi: 'Pompa mati atau bocor, gulung dinamo, ganti kapasitor, dan perbaikan daya hisap Sanyo.',
    foto: 'pompa',
    alt: 'Pompa air listrik bekas menunggu diperbaiki',
    ajakan: 'Minta bantuan pompa air',
    pesan: 'Halo Ledy Motor, saya butuh bantuan servis pompa air.\nMerek pompa: \nKeluhan: ',
  },
  {
    judul: 'Jual beli alat bekas',
    isi: 'Mesin senso, mesin potong rumput, pompa air atau Sanyo bekas layak pakai, dan alat pertanian.',
    foto: 'senso',
    alt: 'Mesin senso di lantai bengkel',
    ajakan: 'Tanya alat bekas',
    pesan: 'Halo Ledy Motor, saya mau jual atau beli alat bekas.\nNama alat: ',
  },
]

const LANGKAH = [
  {
    judul: 'Ceritakan keluhannya',
    isi: 'Bawa langsung ke bengkel, atau kirim keluhan lewat WhatsApp dulu.',
    foto: 'bengkel',
    alt: 'Motor bebek di dalam bengkel',
  },
  {
    judul: 'Kerusakan dijelaskan dulu',
    isi: 'Hasil pemeriksaan dibicarakan terbuka sebelum mesin dikerjakan.',
    foto: 'mesin-matic',
    alt: 'Mesin motor matic dibuka oleh mekanik',
  },
  {
    judul: 'Baru dikerjakan',
    isi: 'Komponen yang tidak perlu diganti tidak kami ganti.',
    foto: 'perkakas',
    alt: 'Deretan tang dan perkakas bengkel',
  },
]

function Foto({ nama, sizes, ...props }) {
  return (
    <img
      src={`./foto/${nama}.webp`}
      srcSet={`./foto/${nama}-800.webp 800w, ./foto/${nama}.webp 1200w`}
      sizes={sizes}
      loading="lazy"
      decoding="async"
      {...props}
    />
  )
}

// Di HP tautan membuka aplikasi, jadi tidak perlu tab baru yang tertinggal kosong.
const tabBaru = (url) => (url.startsWith('https://web.') ? '_blank' : undefined)

function TautanWa({ pesan, ...props }) {
  const url = linkWa(pesan)
  return <a href={url} target={tabBaru(url)} rel="noopener noreferrer" {...props} />
}

function TombolWa({ pesan = PESAN_UMUM, className = 'tombol-oranye', children }) {
  return (
    <TautanWa pesan={pesan} className={className}>
      <MessageCircle className="h-5 w-5" aria-hidden="true" />
      {children}
    </TautanWa>
  )
}

function Navigasi() {
  const [buka, setBuka] = useState(false)
  const [gelap, setGelap] = useState(false)

  useEffect(() => {
    const cek = () => setGelap(window.scrollY > 40)
    cek()
    window.addEventListener('scroll', cek, { passive: true })
    return () => window.removeEventListener('scroll', cek)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${gelap || buka ? 'bg-aspal' : 'bg-gradient-to-b from-aspal from-20% to-transparent'}`}
      onKeyDown={(e) => e.key === 'Escape' && setBuka(false)}
    >
      <div className="flex h-[72px] items-center justify-between px-[--g]">
        <a href="#beranda" className="flex min-h-[48px] items-center gap-3 font-heading text-2xl font-extrabold uppercase">
          <img src="./favicon.svg" alt="" className="h-9 w-9" />
          Ledy Motor
        </a>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-8 lg:flex">
          {MENU.map(([label, href]) => (
            <a key={href} href={href} className="py-3 font-semibold hover:text-oranye">
              {label}
            </a>
          ))}
          <TombolWa>WhatsApp</TombolWa>
        </nav>
        <button
          type="button"
          onClick={() => setBuka(!buka)}
          className="-mr-3 grid h-12 w-12 place-items-center lg:hidden"
          aria-label={buka ? 'Tutup menu' : 'Buka menu'}
          aria-expanded={buka}
        >
          {buka ? <X /> : <Menu />}
        </button>
      </div>
      {buka && (
        <nav aria-label="Navigasi utama" className="px-[--g] pb-8 pt-2 lg:hidden">
          {MENU.map(([label, href]) => (
            <a
              key={href}
              href={href}
              onClick={() => setBuka(false)}
              className="block py-3 font-heading text-4xl font-extrabold uppercase"
            >
              {label}
            </a>
          ))}
        </nav>
      )}
    </header>
  )
}

function Pembuka() {
  return (
    <section id="beranda" className="relative flex h-[100svh] min-h-[640px] items-end overflow-hidden lg:items-center">
      <div className="lengkung" aria-hidden="true">
        <div className="jendela">
          <div className="bingkai">
            <img src="./foto/vario.webp" alt="" fetchPriority="high" className="h-full w-full object-cover" />
            <div className="lampu left-[36%]" />
            <div className="lampu left-[61%]" />
          </div>
        </div>
      </div>
      <div className="relative w-full px-[--g] pb-10 lg:pb-0 lg:pt-16">
        <h1 className="text-[clamp(3.5rem,min(8vw,17svh),9rem)]" aria-label="Bengkel serba bisa di Pagaralam">
          {['Bengkel', 'serba bisa', 'di Pagaralam'].map((baris, i) => (
            <span key={baris} className="baris" aria-hidden="true">
              <span style={{ '--i': i }}>{baris}</span>
            </span>
          ))}
        </h1>
        <div>
          <p className="mt-5 max-w-md text-lg text-marka">
            Servis motor, mesin rumput, dan pompa air sejak 2005. Buka setiap hari 08.00–17.30 WIB.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <TombolWa>Tanya lewat WhatsApp</TombolWa>
            <a
              href={MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="tombol border-2 border-marka hover:bg-marka hover:text-aspal"
            >
              Lihat lokasi
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Tentang() {
  return (
    <section id="tentang" className="relative flex min-h-[100svh] items-end overflow-hidden">
      <div className="buka-foto absolute inset-0">
        <Foto
          nama="bengkel-vario"
          sizes="100vw"
          alt="Motor matic dan motor bebek menunggu servis di bengkel kecil"
          className="h-full w-full object-cover object-[62%_50%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-aspal from-5% via-aspal/70 via-35% to-transparent to-65%" />
      </div>
      <div className="marka" />
      <div className="relative w-full px-[--g] pb-20 pt-[40svh] lg:flex lg:items-end lg:justify-between lg:gap-16">
        <div>
          <p className="font-heading text-4xl font-bold uppercase lg:text-5xl">Sejak 2005</p>
          <p className="font-heading text-[clamp(8rem,27vw,24rem)] font-extrabold leading-none text-oranye" aria-hidden="true">
            <span className="odometer">
              <div>
                {TAHUN.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </div>
            </span>
          </p>
        </div>
        <div className="max-w-md lg:pb-8" data-muncul>
          <h2 className="text-4xl lg:text-5xl">Lebih dari 20 tahun pegang mesin</h2>
          <p className="mt-4 text-lg">
            Warga Pagaralam membawa motor harian, mesin kebun, dan pompa air rumah ke bengkel yang sama.
          </p>
        </div>
      </div>
    </section>
  )
}

function Layanan() {
  return (
    <section id="layanan" className="relative overflow-hidden bg-aspal">
      <div className="lintasan relative">
        <div className="marka" />
        <div className="pembuka-layanan md:col-span-2" data-muncul>
          <h2 className="text-[clamp(3.25rem,8vw,8rem)]">Satu jalan, empat urusan mesin</h2>
          <p className="mt-5 max-w-lg text-lg text-abu">
            Dari motor harian sampai mesin kebun dan pompa air rumah.
          </p>
        </div>
        {LAYANAN.map((l) => (
          <article key={l.judul} className="perhentian">
            <Foto
              nama={l.foto}
              sizes="(min-width: 1024px) 44vw, (min-width: 768px) 50vw, 100vw"
              alt={l.alt}
              className={`foto aspect-[4/3] w-full rounded-[2rem] rounded-br-[7rem] object-cover ${l.posisi ?? ''}`}
            />
            <div className="mt-5">
              <h3 className="text-5xl lg:text-[clamp(3rem,4.6vw,5rem)]">{l.judul}</h3>
              <p className="mt-3 max-w-md text-lg text-abu">{l.isi}</p>
              <TautanWa
                pesan={l.pesan}
                className="mt-3 inline-flex min-h-[48px] items-center gap-2 font-semibold text-oranye hover:text-marka"
              >
                {l.ajakan} <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </TautanWa>
            </div>
          </article>
        ))}
      </div>
      <div className="jalan" aria-hidden="true" />
      <Pengendara />
    </section>
  )
}

function CaraKerja() {
  const [aktif, setAktif] = useState(0)
  const daftar = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entri) => entri.forEach((e) => e.isIntersecting && setAktif(Number(e.target.dataset.ke))),
      { rootMargin: '-50% 0px -50% 0px' },
    )
    daftar.current.querySelectorAll('li').forEach((li) => io.observe(li))
    return () => io.disconnect()
  }, [])

  return (
    <section id="cara-kerja" className="relative -mt-10 rounded-t-[2.5rem] bg-marka text-aspal lg:-mt-20 lg:rounded-t-[5rem]">
      <div className="marka" />
      <div className="px-[--g] pt-24 lg:pt-32">
        <h2 className="max-w-5xl text-[clamp(3.25rem,8vw,8rem)]" data-muncul>
          Dijelaskan dulu, baru dibongkar
        </h2>
      </div>
      <div className="px-[--g] pb-32 lg:grid lg:grid-cols-2 lg:gap-[6vw]">
        <div className="hidden lg:block">
          <div className="sticky top-[14svh] mt-16 h-[72svh] overflow-hidden rounded-[2.5rem] rounded-tr-[12rem]">
            {LANGKAH.map((l, i) => (
              <Foto
                key={l.foto}
                nama={l.foto}
                sizes="45vw"
                alt={l.alt}
                aria-hidden={aktif !== i}
                className={`absolute inset-0 h-full w-full object-cover transition-[clip-path] duration-700 ease-out ${
                  i <= aktif ? '[clip-path:inset(0)]' : '[clip-path:inset(100%_0_0_0)]'
                }`}
              />
            ))}
          </div>
        </div>
        <ol ref={daftar}>
          {LANGKAH.map((l, i) => (
            <li key={l.judul} data-ke={i} className="mt-14 lg:mt-0 lg:flex lg:min-h-[78svh] lg:flex-col lg:justify-center">
              <Foto nama={l.foto} sizes="100vw" alt={l.alt} className="mb-5 aspect-[4/3] w-full rounded-[2rem] rounded-tr-[7rem] object-cover lg:hidden" />
              <h3 className="text-5xl lg:text-7xl">{l.judul}</h3>
              <p className="mt-4 max-w-md text-lg lg:text-xl">{l.isi}</p>
            </li>
          ))}
        </ol>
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
    <form id="formulir" onSubmit={kirim} onChange={() => url && setUrl('')} className="rounded-[2rem] rounded-tr-[5rem] bg-aspal p-6 text-marka sm:p-10">
      <h3 className="text-4xl">Tulis keluhannya</h3>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <label className="font-semibold">
          Nama
          <input className="isian" name="nama" autoComplete="name" required pattern=".*\S.*" title="Isi nama Anda" />
        </label>
        <label className="font-semibold">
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
        <label className="font-semibold sm:col-span-2">
          Keluhan mesin
          <textarea className="isian resize-y" name="keluhan" rows="4" required placeholder="Motor brebet waktu tanjakan" />
        </label>
      </div>
      <button type="submit" className="tombol-oranye mt-6 w-full sm:w-auto">
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        Kirim lewat WhatsApp
      </button>
      <p role="status" className="mt-4 empty:hidden">
        {url && (
          <>
            WhatsApp belum terbuka?{' '}
            <a href={url} target="_blank" rel="noopener noreferrer" className="font-semibold underline">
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
    <section id="kontak" className="relative -mt-10 rounded-t-[2.5rem] bg-oranye text-aspal lg:-mt-20 lg:rounded-t-[5rem]">
      <div className="marka !bottom-auto h-[22rem] !text-aspal lg:h-[60%]" />
      <div className="grid gap-14 px-[--g] py-24 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-[6vw] lg:py-32">
        <div>
          <h2 className="text-[clamp(4rem,11vw,11rem)]" data-muncul>
            Sampai di bengkel
          </h2>
          <address className="mt-8 max-w-md text-xl font-semibold not-italic">{ALAMAT}</address>
          <p className="mt-3 text-xl font-semibold">Setiap hari, 08.00–17.30 WIB</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={MAPS}
              target="_blank"
              rel="noopener noreferrer"
              className="tombol bg-aspal text-marka hover:bg-marka hover:text-aspal"
            >
              <MapPin className="h-5 w-5" aria-hidden="true" />
              Buka Google Maps
            </a>
            <TombolWa className="tombol border-2 border-aspal hover:bg-aspal hover:text-marka">{NOMOR_TAMPIL}</TombolWa>
          </div>
        </div>
        <Formulir />
      </div>
    </section>
  )
}

function TombolMelayang() {
  const [tampil, setTampil] = useState(false)

  useEffect(() => {
    const terlihat = new Set()
    const io = new IntersectionObserver((entri) => {
      entri.forEach((e) => (e.isIntersecting ? terlihat.add(e.target.id) : terlihat.delete(e.target.id)))
      setTampil(terlihat.size === 0)
    })
    ;['beranda', 'kontak'].forEach((id) => io.observe(document.getElementById(id)))
    return () => io.disconnect()
  }, [])

  return (
    <div
      className={`fixed inset-x-4 bottom-[max(1rem,env(safe-area-inset-bottom))] z-40 transition-[transform,visibility] duration-300 lg:hidden ${
        tampil ? '' : 'invisible translate-y-[200%]'
      }`}
    >
      <TombolWa className="tombol-oranye w-full shadow-[0_6px_24px_rgb(0_0_0/0.35)]">Tanya lewat WhatsApp</TombolWa>
    </div>
  )
}

export default function App() {
  const root = useRef(null)
  useLayoutEffect(() => pasangGerak(root.current), [])

  return (
    <div ref={root}>
      <Navigasi />
      <main>
        <Pembuka />
        <Tentang />
        <Layanan />
        <CaraKerja />
        <Kontak />
      </main>
      <footer className="px-[--g] py-10 text-abu">
        <p>© {TAHUN_INI} Ledy Motor, Pagaralam</p>
        <p className="mt-2 max-w-3xl text-sm">
          Foto ilustrasi dari Unsplash: Visual Karsa, Hobi industri, Ryan Le, Mufid Majnun, Zoshua Colah, MChe Lee,
          Michael Fenton, Kelvin Zyteng, Quilia.
        </p>
      </footer>
      <TombolMelayang />
    </div>
  )
}

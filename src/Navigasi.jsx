import { useEffect, useRef, useState } from 'react'
import { History, House, ListChecks, MapPin, Menu, MessageCircle, Wrench, X } from 'lucide-react'
import { TautanWa } from './TautanWa.jsx'

const MENU = [
  { id: 'beranda', label: 'Beranda', Ikon: House },
  { id: 'tentang', label: 'Tentang', Ikon: History },
  { id: 'layanan', label: 'Layanan', Ikon: Wrench },
  { id: 'cara-kerja', label: 'Cara kerja', Ikon: ListChecks },
  { id: 'kontak', label: 'Lokasi', Ikon: MapPin },
]

function useBagianAktif() {
  const [aktif, setAktif] = useState('beranda')
  const terkunci = useRef(0)

  useEffect(() => {
    const io = new IntersectionObserver(
      (entri) => entri.forEach((e) => e.isIntersecting && Date.now() > terkunci.current && setAktif(e.target.id)),
      { rootMargin: '-45% 0px -54% 0px' },
    )
    MENU.forEach(({ id }) => io.observe(document.getElementById(id)))
    return () => io.disconnect()
  }, [])

  // Menu yang dipencet langsung menyala; bagian yang hanya dilewati saat menggulir diabaikan.
  const pilih = (id) => {
    terkunci.current = Date.now() + 1000
    setAktif(id)
  }
  return [aktif, pilih]
}

export default function Navigasi() {
  const [aktif, pilih] = useBagianAktif()
  const [turun, setTurun] = useState(false)
  const laci = useRef(null)
  const urutan = MENU.findIndex((m) => m.id === aktif)

  useEffect(() => {
    const cek = () => setTurun(window.scrollY > 12)
    cek()
    window.addEventListener('scroll', cek, { passive: true })
    return () => window.removeEventListener('scroll', cek)
  }, [])

  // Laci yang masih terbuka saat layar melebar akan mengunci halaman.
  useEffect(() => {
    const lebar = window.matchMedia('(min-width: 1024px)')
    const tutup = () => lebar.matches && laci.current.close()
    lebar.addEventListener('change', tutup)
    return () => lebar.removeEventListener('change', tutup)
  }, [])

  const merek = (
    <>
      <img src="./favicon.svg" alt="" width="36" height="36" />
      <span>
        Ledy <span className="text-orange-500">Motor</span>
      </span>
    </>
  )

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 bg-white transition-shadow duration-300 ${turun ? 'shadow-[0_1px_0_#e5e7eb,0_8px_24px_-16px_rgb(31_41_55/0.3)]' : ''}`}
    >
      <div className="wadah flex h-16 items-center justify-between lg:h-[76px]">
        <a
          href="#beranda"
          onClick={() => pilih('beranda')}
          className="flex min-h-[44px] items-center gap-2.5 whitespace-nowrap rounded-xl text-lg font-extrabold tracking-tight lg:w-44"
        >
          {merek}
        </a>

        <nav aria-label="Navigasi utama" className="hidden w-[560px] rounded-full bg-gray-50 p-1 ring-1 ring-inset ring-gray-200 lg:block">
          <div className="relative grid grid-cols-5">
            <span
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1/5 rounded-full bg-orange-500 transition-transform duration-300 ease-out"
              style={{ transform: `translateX(${urutan * 100}%)` }}
            />
            {MENU.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => pilih(id)}
                aria-current={aktif === id ? 'location' : undefined}
                className={`relative flex h-11 items-center justify-center whitespace-nowrap rounded-full text-[0.9375rem] font-bold transition-colors duration-200 ${
                  aktif === id ? 'text-white' : 'text-gray-600 hover:text-orange-500'
                }`}
              >
                {label}
              </a>
            ))}
          </div>
        </nav>

        <div className="flex items-center gap-2 lg:w-44 lg:justify-end">
          <TautanWa aria-label="WhatsApp" className="tombol-utama !min-h-[44px] text-[0.9375rem] max-lg:!w-11 max-lg:!px-0 lg:!px-5">
            <MessageCircle className="h-5 w-5" aria-hidden="true" />
            <span className="max-lg:hidden">WhatsApp</span>
          </TautanWa>
          <button
            type="button"
            onClick={() => laci.current.showModal()}
            aria-label="Buka menu"
            className="-mr-2 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-gray-50 lg:hidden"
          >
            <Menu className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>
      </div>

      <dialog
        ref={laci}
        aria-label="Menu"
        onClick={(e) => e.target === laci.current && laci.current.close()}
        className="laci fixed inset-y-0 left-auto right-0 m-0 h-[100dvh] max-h-none w-[min(20rem,85vw)] max-w-none rounded-l-[2rem] bg-white p-0 text-gray-800"
      >
        <div className="flex h-full flex-col overflow-y-auto px-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <div className="flex h-16 shrink-0 items-center justify-between">
            <span className="flex items-center gap-2.5 text-lg font-extrabold tracking-tight">{merek}</span>
            <button
              type="button"
              onClick={() => laci.current.close()}
              aria-label="Tutup menu"
              className="-mr-2 grid h-11 w-11 place-items-center rounded-full transition-colors hover:bg-gray-50"
            >
              <X className="h-6 w-6" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Navigasi utama" className="mt-3 grid gap-1.5">
            {MENU.map(({ id, label, Ikon }) => (
              <a
                key={id}
                href={`#${id}`}
                onClick={() => {
                  pilih(id)
                  laci.current.close()
                }}
                aria-current={aktif === id ? 'location' : undefined}
                className={`flex h-14 items-center gap-4 rounded-2xl px-4 text-[1.0625rem] font-bold transition-colors ${
                  aktif === id ? 'bg-orange-500 text-white' : 'hover:bg-orange-50 active:bg-orange-50'
                }`}
              >
                <Ikon className={`h-5 w-5 ${aktif === id ? '' : 'text-orange-500'}`} aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>
          <div className="mt-auto pt-6">
            <TautanWa className="tombol-utama w-full">
              <MessageCircle className="h-5 w-5" aria-hidden="true" />
              Tanya lewat WhatsApp
            </TautanWa>
            <p className="mt-3 text-center text-sm font-medium text-gray-600">Buka setiap hari, 08.00–17.30 WIB</p>
          </div>
        </div>
      </dialog>
    </header>
  )
}

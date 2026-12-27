import { useEffect, useRef, useState } from 'react'
import { History, House, ListChecks, MapPin, MessageCircle, Wrench } from 'lucide-react'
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

function Menu({ aktif, pilih, bawah }) {
  const urutan = MENU.findIndex((m) => m.id === aktif)
  return (
    <div className="relative grid grid-cols-5">
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1/5 bg-jeruk-300 transition-transform duration-300 ease-out ${bawah ? 'rounded-[1.25rem]' : 'rounded-full'}`}
        style={{ transform: `translateX(${urutan * 100}%)` }}
      />
      {MENU.map(({ id, label, Ikon }) => (
        <a
          key={id}
          href={`#${id}`}
          onClick={() => pilih(id)}
          aria-current={aktif === id ? 'location' : undefined}
          className={`relative flex items-center justify-center whitespace-nowrap font-bold transition-colors duration-200 ${
            bawah ? 'h-14 flex-col gap-1 rounded-[1.25rem] text-[0.6875rem] min-[375px]:text-xs' : 'h-11 rounded-full text-[0.9375rem]'
          } ${aktif === id ? 'text-tinta' : 'text-redup hover:text-tinta'}`}
        >
          {bawah && <Ikon className="h-5 w-5" strokeWidth={aktif === id ? 2.6 : 2} aria-hidden="true" />}
          {label}
        </a>
      ))}
    </div>
  )
}

export default function Navigasi() {
  const [aktif, pilih] = useBagianAktif()
  const [turun, setTurun] = useState(false)

  useEffect(() => {
    const cek = () => setTurun(window.scrollY > 12)
    cek()
    window.addEventListener('scroll', cek, { passive: true })
    return () => window.removeEventListener('scroll', cek)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-40 bg-white transition-shadow duration-300 ${turun ? 'shadow-[0_1px_0_#ffebdb,0_8px_24px_-16px_rgb(168_67_0/0.35)]' : ''}`}
      >
        <div className="wadah flex h-16 items-center justify-between lg:h-[76px]">
          <a href="#beranda" onClick={() => pilih('beranda')} className="flex min-h-[44px] items-center gap-2.5 whitespace-nowrap rounded-xl text-lg font-extrabold tracking-tight lg:w-44">
            <img src="./favicon.svg" alt="" width="36" height="36" />
            Ledy Motor
          </a>
          <nav aria-label="Navigasi utama" className="hidden w-[560px] rounded-full bg-jeruk-50 p-1 ring-1 ring-inset ring-jeruk-100 lg:block">
            <Menu aktif={aktif} pilih={pilih} />
          </nav>
          <div className="flex justify-end lg:w-44">
            <TautanWa className="tombol-utama !min-h-[44px] !px-4 text-[0.9375rem] min-[375px]:!px-5">
              <MessageCircle className="h-[1.125rem] w-[1.125rem]" aria-hidden="true" />
              WhatsApp
            </TautanWa>
          </div>
        </div>
      </header>
      <nav
        aria-label="Navigasi bawah"
        className="fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 mx-auto max-w-md rounded-[1.625rem] bg-white p-1.5 shadow-lembut ring-1 ring-jeruk-100 lg:hidden"
      >
        <Menu aktif={aktif} pilih={pilih} bawah />
      </nav>
    </>
  )
}

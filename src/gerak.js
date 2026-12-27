import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Semua keadaan awal dipasang di sini, jadi halaman tetap utuh tanpa GSAP.
export function pasangGerak(root) {
  const mm = gsap.matchMedia(root)

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '#beranda', start: 'top top', end: 'bottom top', scrub: 0.4 },
      })
      .to('.motor-utama', { x: () => window.innerWidth * 0.1 }, 0)
      .fromTo('#beranda .jalan', { '--geser': '0px' }, { '--geser': '-288px' }, 0)

    const angka = root.querySelector('.angka-tahun')
    const tahun = { nilai: 2005 }
    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.jalan-waktu', start: 'top 85%', end: 'center 45%', scrub: 0.5 },
      })
      .fromTo('.motor-bebek', { xPercent: -70 }, { xPercent: 0 }, 0)
      .fromTo('.motor-matic', { xPercent: -190 }, { xPercent: 0 }, 0)
      .fromTo('.jalan-waktu .jalan', { '--geser': '0px' }, { '--geser': '-576px' }, 0)
      .to(
        tahun,
        {
          nilai: Number(angka.textContent),
          onUpdate: () => {
            angka.textContent = Math.round(tahun.nilai)
          },
        },
        0,
      )

    gsap.utils.toArray('[data-gambar]').forEach((el) => {
      gsap.fromTo(
        el,
        { y: 36, rotation: -2.5 },
        { y: -10, rotation: 0, ease: 'none', scrollTrigger: { trigger: el.closest('article'), start: 'top bottom', end: 'center 45%', scrub: 0.5 } },
      )
    })

    gsap.fromTo(
      '.garis-langkah',
      { clipPath: 'inset(0 100% 0 0)' },
      { clipPath: 'inset(0 0% 0 0)', ease: 'none', scrollTrigger: { trigger: '.daftar-langkah', start: 'top 75%', end: 'center 50%', scrub: 0.5 } },
    )

    gsap.utils.toArray('[data-muncul]').forEach((el) => {
      gsap.from(el, { y: 24, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 92%' } })
    })
  })

  document.fonts.ready.then(() => ScrollTrigger.refresh())
  return () => mm.revert()
}

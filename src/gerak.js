import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Semua keadaan awal dipasang di sini, jadi halaman tetap utuh tanpa GSAP.
export function pasangGerak(root) {
  const mm = gsap.matchMedia(root)

  // Komputer: layar tertahan dan jalan melaju ke samping.
  // Harus dipasang pertama karena pin menggeser posisi pemicu di bawahnya.
  mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px) and (min-height: 600px)', () => {
    const layanan = root.querySelector('#layanan')
    const lintasan = root.querySelector('.lintasan')
    layanan.classList.add('melaju')
    const jarak = () => lintasan.scrollWidth - window.innerWidth
    const tl = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: { trigger: layanan, start: 'top top', end: () => `+=${jarak()}`, pin: true, scrub: 0.5, invalidateOnRefresh: true },
    })
    tl.to(lintasan, { x: () => -jarak() }, 0)
      .fromTo('.jalan', { '--geser': '0px' }, { '--geser': () => `${-jarak()}px` }, 0)
      .fromTo('.roda', { rotation: 0, transformOrigin: '50% 50%' }, { rotation: 2880 }, 0)
      .fromTo('.pengendara', { x: 0 }, { x: () => window.innerWidth * 0.42 }, 0)
    // Tab ke tautan di luar layar: gulir ke perhentiannya, jangan biarkan browser menggeser section.
    const saatFokus = (e) => {
      const perhentian = e.target.closest('.perhentian')
      if (!perhentian || !e.target.matches(':focus-visible')) return
      layanan.scrollLeft = 0
      window.scrollTo(0, tl.scrollTrigger.start + Math.min(perhentian.offsetLeft - window.innerWidth * 0.1, jarak()))
    }
    layanan.addEventListener('focusin', saatFokus)
    return () => {
      layanan.removeEventListener('focusin', saatFokus)
      layanan.classList.remove('melaju')
    }
  })

  mm.add('(prefers-reduced-motion: no-preference)', () => {
    gsap.to('.bingkai', {
      yPercent: 6,
      ease: 'none',
      scrollTrigger: { trigger: '#beranda', start: 'top top', end: 'bottom top', scrub: true },
    })

    gsap.fromTo(
      '.buka-foto',
      { clipPath: 'inset(22% 24% 22% 24% round 160px)' },
      {
        clipPath: 'inset(0% 0% 0% 0% round 0px)',
        ease: 'none',
        scrollTrigger: { trigger: '#tentang', start: 'top 80%', end: 'top top', scrub: true },
      },
    )
    gsap.fromTo(
      '.odometer > div',
      { yPercent: 0 },
      {
        yPercent: (_, el) => -100 * (1 - 1 / el.children.length),
        ease: 'none',
        scrollTrigger: { trigger: '#tentang', start: 'top 45%', end: 'top -15%', scrub: 0.6 },
      },
    )

    gsap.utils.toArray('.marka').forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'inset(0 0 100% 0)' },
        {
          clipPath: 'inset(0 0 0% 0)',
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 70%', end: 'bottom 70%', scrub: true },
        },
      )
    })

    gsap.utils.toArray('[data-muncul]').forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 88%' },
      })
    })
  })

  // HP dan tablet: motor menyeberangi layar mengikuti scroll.
  mm.add('(prefers-reduced-motion: no-preference) and (max-width: 1023px), (prefers-reduced-motion: no-preference) and (max-height: 599px)', () => {
    gsap
      .timeline({
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: '.jalan', start: 'top bottom', end: 'bottom 15%', scrub: 0.4 },
      })
      .fromTo('.pengendara', { x: -170 }, { x: () => window.innerWidth }, 0)
      .fromTo('.roda', { rotation: 0, transformOrigin: '50% 50%' }, { rotation: 1080 }, 0)
  })

  document.fonts.ready.then(() => ScrollTrigger.refresh())
  return () => mm.revert()
}

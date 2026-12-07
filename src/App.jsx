import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

const projects = [
  {
    number: '01',
    category: 'ARTIFICIAL INTELLIGENCE / LLM / RAG',
    title: 'IKU RAG Chatbot',
    discipline: 'AI ENGINEERING',
    description: 'An AI-powered chatbot for higher education quality assurance. It uses Retrieval-Augmented Generation to find relevant context in institutional documents and generate answers about Indikator Kinerja Utama (IKU), including formula-based calculations.',
    focus: ['LLM integration', 'RAG pipeline', 'PDF processing', 'RAGAS evaluation'],
    href: 'https://drive.google.com/drive/folders/16wMuESLKBc_b2_h57_uyHF-fsva_DNbX?usp=sharing',
    link: 'OPEN PROJECT FILES',
    kind: 'rag',
  },
  {
    number: '02',
    category: 'COMPUTER VISION / EMBEDDED SYSTEM / IoT',
    title: 'BoxGuard AI',
    discipline: 'AI ENGINEERING',
    description: 'A packaging-box quality-control system that combines YOLO-based computer vision with embedded hardware. Multiple ESP32-CAM modules capture packaging images, while the system supports automated inspection and conveyor-based sorting.',
    focus: ['YOLO object detection', 'ESP32-CAM', 'MQTT', 'Automated sorting', 'Kubernetes'],
    href: 'https://drive.google.com/file/d/1onzF2QY-plEywpBDwV3kRuNYOIjlVV_B/view?usp=drivesdk',
    link: 'WATCH PROJECT VIDEO',
    kind: 'boxguard',
  },
  {
    number: '03',
    category: 'INTERNET OF THINGS / EMBEDDED SYSTEM',
    title: 'GateMate',
    discipline: 'IoT ENGINEERING',
    description: 'An automatic gate prototype built with ESP32, an HC-SR04 ultrasonic sensor, and a servo motor. The system combines distance-based automation with an OLED display and remote interaction through a Telegram Bot.',
    focus: ['ESP32', 'HC-SR04', 'Servo motor', 'OLED display', 'Telegram Bot'],
    href: 'https://youtu.be/poS077dcDqI',
    link: 'WATCH PROJECT VIDEO',
    kind: 'gate',
  },
]

const expertise = [
  {
    no: '01',
    title: 'Web Development',
    subtitle: 'From interface to application logic.',
    description: 'Creating responsive interfaces and integrated web applications by connecting frontend, backend services, APIs, and databases.',
    tools: ['React', 'JavaScript', 'HTML', 'CSS', 'Laravel', 'PHP', 'FastAPI', 'RESTful API', 'SQL', 'CRUD'],
  },
  {
    no: '02',
    title: 'Artificial Intelligence',
    subtitle: 'Making information more useful.',
    description: 'Exploring language models, retrieval systems, and computer vision to develop solutions that work with contextual information and visual data.',
    tools: ['Python', 'LLM', 'RAG', 'RAGAS', 'Computer Vision', 'YOLO'],
  },
  {
    no: '03',
    title: 'Internet of Things',
    subtitle: 'Connecting software with the physical world.',
    description: 'Integrating microcontrollers, sensors, actuators, and communication protocols to develop connected and automated systems.',
    tools: ['ESP32', 'ESP32-CAM', 'HC-SR04', 'MQTT', 'Arduino IDE', 'Embedded Systems'],
  },
]

const experience = [
  { date: '2024 — 2026', role: 'Head of Human Resources Development', place: 'FORMASI', image: '/images/formasi.jpg', size: 'tall' },
  { date: '2024 — 2026', role: 'Deputy Head of Human Resources Development', place: 'FORKOM TRI SV UGM', image: '/images/forkom.jpg', size: 'short' },
  { date: '2025', role: 'Public Relations & Publications Staff', place: 'UGM FC', image: '/images/ugm-fc.jpg', size: 'wide' },
  { date: '2025', role: 'Public Relations & Publications Staff', place: 'FAKANSI', image: '/images/fakansi.jpg', size: 'short' },
  { date: '2025', role: 'Public Relations Staff', place: 'TGES', image: '/images/tges.jpg', size: 'tall' },
  { date: '2025', role: 'Security Staff', place: 'TED', image: '/images/ted.jpg', size: 'short' },
]

const certificates = [
  'HCIA-AI V4.0 Course',
  'HCIA-Big Data V3.5 Course',
  'HCIA-Data Center Facility V2.0 Course',
  'Python Essentials 1 & 2',
  'CCNA: Introduction to Networks',
  'CyberOps Associate',
  'Introduction to IoT',
]

function Arrow({ diagonal = true }) {
  return <span className="arrow" aria-hidden="true">{diagonal ? '↗' : '↓'}</span>
}

function SectionIndex({ number, label, note, inverse = false }) {
  return (
    <div className={`section-index${inverse ? ' inverse' : ''}`}>
      <span>{number} <i>/</i> {label}</span>
      {note ? <span>{note}</span> : null}
    </div>
  )
}

function ProjectArtwork({ kind }) {
  if (kind === 'rag') {
    return (
      <div className="artwork artwork-rag" aria-label="Conceptual illustration of the RAG chatbot workflow">
        <div className="artwork-orbit orbit-a" />
        <div className="artwork-orbit orbit-b" />
        <div className="rag-paper paper-back"><span>IKU / REFERENCE</span><i /><i /><i /><i /></div>
        <div className="rag-paper paper-front"><span>DOCUMENT 01.PDF</span><b>IKU</b><i /><i /><i /><small>KNOWLEDGE BASE</small></div>
        <div className="rag-core"><span>AI</span><b>RAG</b><small>RETRIEVAL<br/>AUGMENTED<br/>GENERATION</small></div>
        <div className="rag-answer"><span>GENERATED RESPONSE</span><b>Relevant context.<br/>Clear answers.</b><small>LLM / RAGAS</small></div>
        <div className="artwork-caption"><span>DOCUMENT</span><span>RETRIEVAL</span><span>RESPONSE</span></div>
      </div>
    )
  }

  if (kind === 'boxguard') {
    return (
      <div className="artwork artwork-boxguard" aria-label="Conceptual illustration of AI packaging inspection">
        <div className="scan-grid" />
        <div className="camera-rig"><span className="camera-lens" /><small>ESP32-CAM / 01</small></div>
        <div className="belt-platform"><span /><span /><span /><span /></div>
        <div className="package package-one"><i /><i /></div>
        <div className="package package-two"><i /><i /></div>
        <div className="detection-frame frame-one"><b>BOX / OBJECT</b></div>
        <div className="detection-frame frame-two"><b>YOLO / INSPECTION</b></div>
        <div className="sort-arrow">SORT <span>→</span></div>
        <div className="artwork-caption"><span>VISION</span><span>DETECTION</span><span>SORTING</span></div>
      </div>
    )
  }

  return (
    <div className="artwork artwork-gate" aria-label="Conceptual illustration of an IoT automatic gate">
      <div className="gate-sky" />
      <div className="sensor-wave wave-one" /><div className="sensor-wave wave-two" /><div className="sensor-wave wave-three" />
      <div className="sensor-unit"><b>HC<br/>SR04</b><span /></div>
      <div className="gate-column" />
      <div className="gate-beam"><i /><i /><i /><i /><i /></div>
      <div className="gate-status"><span /> SYSTEM READY <small>ESP32 / SERVO CONTROL</small></div>
      <div className="artwork-caption"><span>DETECT</span><span>PROCESS</span><span>OPEN</span></div>
    </div>
  )
}

function CurtainIntro({ onSkip }) {
  return (
    <div className="curtain-intro" role="status" aria-label="Opening portfolio introduction">
      <div className="curtain-backdrop" />
      <div className="curtain-panel curtain-left" aria-hidden="true">
        <span className="curtain-panel-note">A PERSONAL PORTFOLIO</span>
      </div>
      <div className="curtain-panel curtain-right" aria-hidden="true">
        <span className="curtain-panel-note">YOGYAKARTA · INDONESIA</span>
      </div>
      <div className="curtain-valance" aria-hidden="true" />
      <div className="curtain-center-copy">
        <p>WELCOME TO THE WORLD OF</p>
        <h2>DAFA<span>.</span></h2>
        <div className="curtain-center-rule"><i /></div>
        <span>WEB DEVELOPMENT · CODE · AI · IoT</span>
      </div>
      <button className="curtain-skip" type="button" onClick={onSkip}>SKIP INTRO <b>↗</b></button>
      <div className="curtain-bottom-note" aria-hidden="true"><span>CREATIVE TECHNOLOGY</span><span>EST. 2026</span></div>
    </div>
  )
}


function ScrollTransition({ mode, number, kicker, title, note, destination }) {
  return (
    <div className={`scene-bridge bridge-${mode}`} data-mode={mode} aria-hidden="true">
      <div className="scene-bridge-stage">
        <div className="bridge-surface" />
        <div className="bridge-grid-glow" />
        <div className="bridge-fragments">
          {Array.from({ length: 24 }).map((_, index) => (
            <span className="bridge-fragment" key={index} />
          ))}
        </div>
        <div className="bridge-copy">
          <div className="bridge-meta">
            <span>{number} / INTERLUDE</span>
            <span>{kicker}</span>
          </div>
          <div className="bridge-center">
            <p className="bridge-eyebrow">A MOMENT TO RESET</p>
            <h2>{title}</h2>
            <p className="bridge-note">{note}</p>
          </div>
          <div className="bridge-footer">
            <span>SCROLL TO REASSEMBLE</span>
            <span className="bridge-down">↓</span>
            <span>{destination}</span>
          </div>
        </div>
        <div className="bridge-flash" />
      </div>
    </div>
  )
}

function AmbientOrbit({ variant, label, index, showLabel = true }) {
  return (
    <div className={`ambient-orbit ambient-${variant}`} aria-hidden="true">
      <span className="ambient-ring ambient-ring-outer" />
      <span className="ambient-ring ambient-ring-inner" />
      <span className="ambient-orbit-track" />
      <span className="ambient-orbit-node node-a" />
      <span className="ambient-orbit-node node-b" />
      <span className="ambient-orbit-node node-c" />
      <span className="ambient-orbit-star">✳</span>
      <span className="ambient-orbit-cross">＋</span>
      {showLabel && label ? <span className="ambient-orbit-label">{label}</span> : null}
      <span className="ambient-orbit-index">{index}</span>
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [active, setActive] = useState('home')
  const [scrollProgress, setScrollProgress] = useState(0)
  const [showTop, setShowTop] = useState(false)
  const [headerSolid, setHeaderSolid] = useState(false)
  const [introVisible, setIntroVisible] = useState(true)
  const introTimelineRef = useRef(null)

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const previousOverflow = document.body.style.overflow
    let observer

    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      setScrollProgress(max > 0 ? Math.min(100, (window.scrollY / max) * 100) : 0)
      setShowTop(window.scrollY > 650)
      setHeaderSolid(window.scrollY > 30)
    }

    const context = gsap.context(() => {
      const playHeroIntro = () => {
        const hero = gsap.timeline({ defaults: { ease: 'power4.out' } })
        hero.fromTo('.site-header', { y: -34, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.85 })
          .from('.hero-topline span', { y: 16, autoAlpha: 0, duration: 0.55, stagger: 0.12 }, '-=0.5')
          .from('.hero-kicker', { y: 22, autoAlpha: 0, duration: 0.7 }, '-=0.24')
          .from('.hero-title .line-inner', { yPercent: 125, rotate: 2, duration: 1.15, stagger: 0.14 }, '-=0.2')
          .from('.hero-copy, .hero-actions', { y: 28, autoAlpha: 0, duration: 0.8, stagger: 0.15 }, '-=0.48')
          // The hero portrait is intentionally visible from the first frame.
          // The curtain intro already provides the reveal, so the photo itself
          // should not be hidden behind a second mask animation.
          .from('.portrait-index, .hero-portrait-caption', { y: 18, autoAlpha: 0, duration: 0.65, stagger: 0.1 }, '-=0.45')
          .from('.portrait-seal', { scale: 0.35, rotation: -80, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.7)' }, '-=0.55')
          .from('.hero-bottomline span', { y: 15, autoAlpha: 0, duration: 0.6, stagger: 0.1 }, '-=0.45')
      }

      if (!reducedMotion) {
        document.body.style.overflow = 'hidden'
        const curtain = gsap.timeline({
          defaults: { ease: 'power4.inOut' },
          onComplete: () => {
            document.body.style.overflow = previousOverflow
            setIntroVisible(false)
            introTimelineRef.current = null
            ScrollTrigger.refresh()
          },
        })
        introTimelineRef.current = curtain
        curtain.fromTo('.curtain-center-copy', { y: 26, autoAlpha: 0, scale: 0.97 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.9, ease: 'power3.out' })
          .fromTo('.curtain-skip', { autoAlpha: 0 }, { autoAlpha: 0.72, duration: 0.45 }, '-=0.38')
          .fromTo('.curtain-bottom-note span', { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 0.6, duration: 0.45, stagger: 0.1 }, '-=0.32')
          .to('.curtain-center-copy', { y: -18, autoAlpha: 0, duration: 0.42, ease: 'power2.in' }, 'open')
          .to('.curtain-left', { xPercent: -108, rotationY: -8, duration: 1.55, ease: 'power4.inOut' }, 'open')
          .to('.curtain-right', { xPercent: 108, rotationY: 8, duration: 1.55, ease: 'power4.inOut' }, 'open')
          .to('.curtain-valance', { yPercent: -130, autoAlpha: 0.2, duration: 1.15, ease: 'power3.inOut' }, 'open+=0.08')
          .to('.curtain-backdrop', { autoAlpha: 0, duration: 0.85 }, 'open+=0.48')
          .add(playHeroIntro, 'open+=0.34')
      } else {
        setIntroVisible(false)
        gsap.set('.site-header', { clearProps: 'all' })
      }

      // Atmospheric hero movement and depth.
      if (!reducedMotion) {
        gsap.to('.hero-blue-wash', {
          xPercent: -12,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.2 },
        })
        gsap.to('.hero-portrait-image', {
          yPercent: 10,
          scale: 1.08,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 1.1 },
        })
        gsap.to('.portrait-seal', {
          rotation: 18,
          y: -22,
          ease: 'none',
          scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true },
        })

        // Section titles and images enter with editorial-style masking.
        gsap.utils.toArray('[data-reveal]').forEach((element) => {
          gsap.fromTo(element,
            { y: 56, autoAlpha: 0, clipPath: 'inset(0 0 8% 0)' },
            { y: 0, autoAlpha: 1, clipPath: 'inset(0 0 0% 0)', duration: 1.15, ease: 'power3.out', scrollTrigger: { trigger: element, start: 'top 88%', once: true } },
          )
        })

        gsap.utils.toArray('.section-index').forEach((element) => {
          gsap.fromTo(element, { clipPath: 'inset(0 100% 0 0)' }, {
            clipPath: 'inset(0 0% 0 0)',
            duration: 1.2,
            ease: 'power3.inOut',
            scrollTrigger: { trigger: element, start: 'top 90%', once: true },
          })
        })

        gsap.utils.toArray('[data-parallax]').forEach((element) => {
          gsap.fromTo(element, { yPercent: -7 }, {
            yPercent: 7,
            ease: 'none',
            scrollTrigger: { trigger: element.closest('section') || element, start: 'top bottom', end: 'bottom top', scrub: true },
          })
        })

        gsap.utils.toArray('.ambient-orbit').forEach((element, index) => {
          gsap.to(element, {
            y: index % 2 === 0 ? -42 : 36,
            rotation: index % 2 === 0 ? 7 : -7,
            ease: 'none',
            scrollTrigger: {
              trigger: element.closest('section') || element,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.5,
            },
          })
        })

        gsap.utils.toArray('.project-story').forEach((element, index) => {
          const artwork = element.querySelector('.project-artwork')
          const copy = element.querySelector('.project-copy')
          gsap.fromTo(artwork, { clipPath: index % 2 === 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)', scale: 1.06 }, {
            clipPath: 'inset(0 0 0 0)', scale: 1,
            duration: 1.35, ease: 'power3.inOut',
            scrollTrigger: { trigger: element, start: 'top 78%', once: true },
          })
          gsap.fromTo(copy, { x: index % 2 === 0 ? 42 : -42, autoAlpha: 0 }, {
            x: 0, autoAlpha: 1, duration: 1.05, ease: 'power3.out',
            scrollTrigger: { trigger: element, start: 'top 76%', once: true },
          })
        })

        gsap.utils.toArray('.artwork').forEach((element) => {
          gsap.to(element, {
            yPercent: -5,
            ease: 'none',
            scrollTrigger: { trigger: element, start: 'top bottom', end: 'bottom top', scrub: 1.2 },
          })
        })

        gsap.utils.toArray('.experience-photo').forEach((element) => {
          gsap.fromTo(element, { clipPath: 'inset(14% 0 14% 0)', scale: 1.06 }, {
            clipPath: 'inset(0% 0 0% 0)', scale: 1,
            duration: 1.1, ease: 'power3.inOut',
            scrollTrigger: { trigger: element, start: 'top 88%', once: true },
          })
        })

        gsap.fromTo('.manifesto-main p', { yPercent: 35, autoAlpha: 0 }, {
          yPercent: 0, autoAlpha: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.manifesto', start: 'top 72%', end: 'center center', scrub: 0.8 },
        })
        gsap.to('.statement-word', {
          xPercent: -16,
          ease: 'none',
          scrollTrigger: { trigger: '.manifesto', start: 'top bottom', end: 'bottom top', scrub: true },
        })
        gsap.from('.contact-section h2 em', {
          yPercent: 65,
          rotate: 4,
          autoAlpha: 0,
          duration: 1.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.contact-section', start: 'top 74%', once: true },
        })


        // Pinned interludes create a deliberate pause between major chapters.
        // Each one uses a different breakup / rebuild pattern, then reverses naturally on scroll-up.
        gsap.utils.toArray('.scene-bridge').forEach((bridge) => {
          const mode = bridge.dataset.mode
          const layer = bridge.querySelector('.bridge-fragments')
          const fragments = gsap.utils.toArray('.bridge-fragment', bridge)
          const surface = bridge.querySelector('.bridge-surface')
          const copy = bridge.querySelector('.bridge-copy')
          const flash = bridge.querySelector('.bridge-flash')

          const scatter = fragments.map((_, index) => {
            const col = index % 6
            const row = Math.floor(index / 6)
            if (mode === 'blinds') {
              const direction = col % 2 === 0 ? -1 : 1
              return { x: direction * (210 + col * 25), y: (row - 1.5) * 28, rotationY: direction * 76, rotationZ: direction * (5 + row * 2) }
            }
            if (mode === 'orbit') {
              const angle = (index / fragments.length) * Math.PI * 2
              const radius = 230 + (row * 46) + ((col % 2) * 28)
              return { x: Math.cos(angle) * radius, y: Math.sin(angle) * radius * 0.78, rotationZ: (index % 2 ? 1 : -1) * (55 + col * 3), rotationX: (row - 1.5) * 24 }
            }
            const centerX = col - 2.5
            const centerY = row - 1.5
            return { x: centerX * (108 + row * 8), y: centerY * (112 + col * 5), rotationZ: (index % 2 ? 1 : -1) * (24 + ((index * 7) % 22)) }
          })

          const rebuild = fragments.map((_, index) => {
            const col = index % 6
            const row = Math.floor(index / 6)
            if (mode === 'blinds') return { x: (col - 2.5) * 5, y: (row - 1.5) * 3, rotationY: 0, rotationZ: 0 }
            if (mode === 'orbit') return { x: (col - 2.5) * 7, y: (row - 1.5) * 7, rotationX: 0, rotationZ: (index % 3 - 1) * 2 }
            return { x: (col - 2.5) * 4, y: (row - 1.5) * 5, rotationZ: 0 }
          })

          const timeline = gsap.timeline({
            scrollTrigger: {
              trigger: bridge,
              start: 'top top',
              // Keep the interlude pinned for a much longer reading window.
              // This expands the distance between chapters, not just the speed
              // of the animation, so the rebuilt title remains on screen long
              // enough to be read before the next section is released.
              end: () => `+=${Math.round(window.innerHeight * (window.innerWidth < 760 ? 1.4 : 1.7))}`,
              // Pin the whole transition wrapper, not only its inner stage.
              // This keeps its z-index layer above the incoming section while
              // ScrollTrigger holds the transition in place.
              pin: bridge,
              pinSpacing: true,
              scrub: 1.55,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          })

          timeline.to(fragments, {
            x: (index) => scatter[index].x,
            y: (index) => scatter[index].y,
            rotationZ: (index) => scatter[index].rotationZ || 0,
            rotationX: (index) => scatter[index].rotationX || 0,
            rotationY: (index) => scatter[index].rotationY || 0,
            scale: mode === 'blinds' ? 0.84 : 0.62,
            autoAlpha: 0.24,
            stagger: { amount: mode === 'orbit' ? 0.32 : 0.22, from: mode === 'orbit' ? 'center' : 'edges' },
            duration: 1,
            ease: mode === 'blinds' ? 'power3.in' : 'power2.in',
          }, 0)
          .fromTo(surface,
            { clipPath: mode === 'orbit' ? 'circle(0% at 50% 50%)' : mode === 'blinds' ? 'inset(0 50% 0 50%)' : 'inset(48% 48% 48% 48%)', scale: 0.72, rotation: mode === 'orbit' ? -18 : 0 },
            { clipPath: mode === 'orbit' ? 'circle(76% at 50% 50%)' : 'inset(0 0 0 0)', scale: 1, rotation: 0, duration: 0.8, ease: 'power3.inOut' },
            0.28,
          )
          .fromTo(copy,
            { y: 54, autoAlpha: 0, filter: 'blur(12px)' },
            { y: 0, autoAlpha: 1, filter: 'blur(0px)', duration: 0.62, ease: 'power3.out' },
            0.53,
          )
          // A soft bloom replaces the previous hard white flash.
          .to(flash, { autoAlpha: 0.14, duration: 0.22, ease: 'sine.out' }, 1.02)
          .to(flash, { autoAlpha: 0, duration: 0.52, ease: 'sine.inOut' }, 1.18)
          // Hold the rebuilt scene briefly so the title can be read.
          .to({}, { duration: 0.34 })
          .to(layer, {
            scale: mode === 'blinds' ? 0.72 : mode === 'orbit' ? 0.62 : 0.68,
            rotation: mode === 'mosaic' ? -5 : mode === 'orbit' ? 8 : 0,
            duration: 0.74,
            ease: 'power3.inOut',
          }, 'reform')
          .to(fragments, {
            x: (index) => rebuild[index].x,
            y: (index) => rebuild[index].y,
            rotationZ: (index) => rebuild[index].rotationZ || 0,
            rotationX: 0,
            rotationY: 0,
            scale: 0.86,
            autoAlpha: 0.82,
            stagger: { amount: 0.3, from: 'edges' },
            duration: 0.76,
            ease: 'power3.out',
          }, 'reform+=0.08')
          .to(copy, { y: -10, duration: 0.74, ease: 'power2.inOut' }, 'reform')
          // Keep a faint trace of the rebuilt scene until the next page arrives.
          // Do not cover the viewport with an opaque destination-color sheet.
          .addLabel('handoff', 'reform+=2.85')
          .to(copy, {
            y: -18,
            autoAlpha: 0.28,
            filter: 'blur(4px)',
            duration: 0.58,
            ease: 'power2.inOut',
          }, 'handoff')
          .to(fragments, {
            scale: 0.84,
            autoAlpha: 0.38,
            rotationZ: (index) => (index % 2 ? 5 : -5),
            stagger: { amount: 0.18, from: 'center' },
            duration: 0.62,
            ease: 'power2.inOut',
          }, 'handoff')
          .to(layer, {
            scale: 1.035,
            rotation: 0,
            filter: 'blur(3px)',
            autoAlpha: 0.55,
            duration: 0.72,
            ease: 'power2.inOut',
          }, 'handoff+=0.02')
          .to(surface, {
            scale: 1.045,
            filter: 'blur(5px)',
            duration: 0.72,
            ease: 'power2.inOut',
          }, 'handoff+=0.02')
          // The next section now appears directly after the bridge releases.
          // Its own reveal animations handle the entrance; no maroon-to-gray
          // background crossfade is applied here.
        })
      }

      const sections = document.querySelectorAll('section[id]')
      observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id)
        })
      }, { rootMargin: '-35% 0px -55% 0px' })
      sections.forEach((section) => observer.observe(section))
    })

    update()
    window.addEventListener('scroll', update, { passive: true })

    return () => {
      observer?.disconnect()
      window.removeEventListener('scroll', update)
      introTimelineRef.current?.kill()
      document.body.style.overflow = previousOverflow
      context.revert()
    }
  }, [])

  const skipIntro = () => {
    if (introTimelineRef.current) introTimelineRef.current.progress(1)
    else setIntroVisible(false)
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <main>
      {introVisible && <CurtainIntro onSkip={skipIntro} />}
      <div className="reading-progress"><span style={{ transform: `scaleX(${scrollProgress / 100})` }} /></div>
      <header className={`site-header${headerSolid ? ' header-solid' : ''}`}>
        <a className="wordmark" href="#home" aria-label="Dafa, back to home" onClick={closeMenu}>DAFA<span>.</span></a>
        <button className={`menu-button${menuOpen ? ' is-open' : ''}`} type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
        <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
          {[['about', 'ABOUT'], ['expertise', 'EXPERTISE'], ['projects', 'PROJECTS'], ['experience', 'JOURNEY']].map(([id, label]) => (
            <a key={id} href={`#${id}`} className={active === id ? 'nav-active' : ''} onClick={closeMenu}>{label}</a>
          ))}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>LET’S TALK <Arrow /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-blue-wash" />
        <div className="hero-topline"><span>PORTFOLIO / 2026</span><span>YOGYAKARTA, INDONESIA</span></div>
        <div className="hero-layout">
          <div className="hero-text-block">
            <p className="hero-kicker"><span className="kicker-dot" /> INTERNET ENGINEERING STUDENT / UGM</p>
            <h1 className="hero-title">
              <span className="line"><span className="line-inner">Building Digital</span></span>
              <span className="line"><span className="line-inner">Solutions Through</span></span>
              <span className="line"><span className="line-inner"><em>Web Development,</em></span></span>
              <span className="line"><span className="line-inner">Code, AI <i>&amp;</i> IoT<span className="hero-dot">.</span></span></span>
            </h1>
            <p className="hero-copy">I’m Dafa, an Internet Engineering student at Universitas Gadjah Mada. I develop for the web and work across AI and IoT to turn ideas into useful digital solutions.</p>
            <div className="hero-actions">
              <a className="hero-cta" href="#projects">VIEW MY WORK <Arrow /></a>
              <a className="hero-secondary" href="#about">GET TO KNOW ME <Arrow diagonal={false} /></a>
            </div>
          </div>
          <div className="hero-portrait" data-parallax>
            <div className="hero-portrait-frame">
              <img className="hero-portrait-image" src="/images/portrait-hero.jpg" alt="Portrait of Dafa Dzaki Putra Husada" />
            </div>
            <span className="portrait-index">01 — 03 / DAFA DZAKI</span>
            <div className="portrait-seal"><b>WITH<br/>PURPOSE</b></div>
            <p className="hero-portrait-caption">CURIOUS BY NATURE. <i>MAKER BY PRACTICE.</i></p>
          </div>
        </div>
        <div className="hero-bottomline"><span>SCROLL TO DISCOVER</span><span className="hero-scroll-mark">↓</span><span>WEB DEVELOPMENT · AI · IoT</span></div>
      </section>

      <div className="ticker" aria-label="Areas of interest">
        <div className="ticker-track">
          {Array.from({ length: 2 }).map((_, i) => <span className="ticker-set" key={i}>WEB DEVELOPMENT <b>✳</b> ARTIFICIAL INTELLIGENCE <b>✳</b> INTERNET OF THINGS <b>✳</b> FULL-STACK DEVELOPMENT <b>✳</b> COMPUTER VISION <b>✳</b></span>)}
        </div>
      </div>

      <ScrollTransition
        mode="mosaic"
        number="01"
        kicker="FROM THE BIG PICTURE"
        title={<>A new <em>perspective.</em></>}
        note="A small pause between the first impression and the person behind the work."
        destination="NOW ENTERING / ABOUT"
      />

      <section className="about-section" id="about">
        <AmbientOrbit variant="about" label="" index="01" showLabel={false} />
        <div className="page-pad">
          <SectionIndex number="01" label="A LITTLE ABOUT ME" note="THE PERSON BEHIND THE PROJECTS" />
          <div className="about-grid">
            <div className="about-image-area" data-reveal>
              <div className="about-image-frame"><img src="/images/portrait-about.jpg" alt="Dafa at Universitas Gadjah Mada" loading="lazy" /></div>
              <span className="image-note">CAMPUS DAYS / YOGYAKARTA</span>
              <span className="image-number">FIG. 01</span>
            </div>
            <div className="about-copy" data-reveal>
              <p className="eyebrow">A STUDENT OF INTERNET ENGINEERING</p>
              <h2>Curiosity is<br/>where I <em>start.</em></h2>
              <p className="about-lead">I’m an Internet Engineering student at Universitas Gadjah Mada with a strong interest in developing technology that connects people, information, and devices.</p>
              <p>My work spans web development, artificial intelligence, and the Internet of Things. I enjoy understanding how a system works as a whole, from the interface people use to the logic, data, and hardware behind it.</p>
              <div className="about-facts">
                <div><span>STUDY PROGRAM</span><strong>Internet Engineering Technology</strong></div>
                <div><span>UNIVERSITY</span><strong>Universitas Gadjah Mada</strong></div>
                <div><span>BASED IN</span><strong>Yogyakarta, Indonesia</strong></div>
              </div>
              <a className="text-link" href="https://linkedin.com/in/dafadz/" target="_blank" rel="noreferrer">CONNECT ON LINKEDIN <Arrow /></a>
            </div>
          </div>
        </div>
      </section>

      <section className="manifesto" aria-label="Personal statement">
        <div className="manifesto-top"><span>THE WAY I THINK</span><span>FROM AN IDEA TO AN IMPLEMENTATION</span></div>
        <div className="manifesto-main"><span className="manifesto-small">I LIKE TO UNDERSTAND<br/>HOW THINGS WORK.</span><p>Then <em>make</em><br/>them work.</p></div>
        <div className="manifesto-word-wrap"><span className="statement-word">CODE · CONNECT · CREATE · CODE · CONNECT · CREATE ·</span></div>
        <div className="manifesto-bottom"><span>WEB / AI / IoT</span><span>LEARN BY DOING, GROW BY SHARING.</span></div>
      </section>

      <section className="expertise-section page-pad" id="expertise">
        <AmbientOrbit variant="expertise" label="" index="02" showLabel={false} />
        <SectionIndex number="02" label="AREAS OF FOCUS" note="" />
        <div className="expertise-intro" data-reveal>
          <p className="eyebrow">A CONNECTED SET OF INTERESTS</p>
          <h2>Different tools.<br/><em>One curiosity.</em></h2>
          <p>I bring together software, intelligence, and connected devices to understand problems and create practical solutions.</p>
        </div>
        <div className="expertise-list">
          {expertise.map((item) => (
            <article className="expertise-row" key={item.no} data-reveal>
              <span className="expertise-number">{item.no}</span>
              <div className="expertise-title"><h3>{item.title}</h3><p>{item.subtitle}</p></div>
              <div className="expertise-detail"><p>{item.description}</p><div className="tool-list">{item.tools.map((tool) => <span key={tool}>{tool}</span>)}</div></div>
              <span className="expertise-arrow">↗</span>
            </article>
          ))}
        </div>
      </section>

      <ScrollTransition
        mode="blinds"
        number="02"
        kicker="TURNING IDEAS INTO SYSTEMS"
        title={<>Ideas become <em>systems.</em></>}
        note="The pieces shift, connect, and take a new shape."
        destination="NOW ENTERING / PROJECTS"
      />

      <section className="projects-section" id="projects">
        <div className="page-pad project-pad">
          <SectionIndex number="03" label="SELECTED PROJECTS" note="IDEAS TURNED INTO WORKING SYSTEMS" inverse />
          <div className="projects-intro" data-reveal>
            <div><p className="eyebrow eyebrow-light">A SELECTION OF RECENT WORK</p><h2>Things I’ve<br/><em>helped create.</em></h2></div>
            <p>Each project is an opportunity to connect concepts with implementation, whether through AI, embedded systems, or software development.</p>
          </div>
          <div className="project-list">
            {projects.map((project) => (
              <article className={`project-story project-${project.kind}`} key={project.number}>
                <div className="project-artwork"><ProjectArtwork kind={project.kind} /></div>
                <div className="project-copy" data-reveal>
                  <div className="project-eyebrow"><span>{project.number} / 03</span><span>{project.discipline}</span></div>
                  <p className="project-category">{project.category}</p>
                  <h3>{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-focus">{project.focus.map((focus) => <span key={focus}>{focus}</span>)}</div>
                  <a className="project-link" href={project.href} target="_blank" rel="noreferrer">{project.link} <Arrow /></a>
                </div>
              </article>
            ))}
          </div>
          <p className="project-footnote">SELECTED PROJECTS / MORE DETAILS AND DOCUMENTATION ARE AVAILABLE THROUGH THE PROJECT LINKS.</p>
        </div>
      </section>

      <ScrollTransition
        mode="orbit"
        number="03"
        kicker="PEOPLE & EXPERIENCE"
        title={<>Ideas that <em>connect.</em></>}
        note="Technology is shaped by the people, teams, and experiences around it."
        destination="NOW ENTERING / JOURNEY"
      />

      <section className="experience-section page-pad" id="experience">
        <AmbientOrbit variant="experience" label="PEOPLE / PROCESS" index="04" />
        <SectionIndex number="04" label="BEYOND THE SCREEN" note="PEOPLE, TEAMS, AND EXPERIENCES" />
        <div className="experience-intro" data-reveal>
          <p className="eyebrow">LEARNING THROUGH COLLABORATION</p>
          <h2>Good work is<br/>built <em>together.</em></h2>
          <p>Alongside technical projects, I have been involved in student organizations and event committees, learning to coordinate, communicate, and work with different teams.</p>
        </div>
        <div className="experience-gallery">
          {experience.map((item, index) => (
            <article className={`experience-item experience-${item.size}`} key={item.place} data-reveal>
              <div className="experience-photo"><img src={item.image} alt={`${item.place} activity`} loading="lazy" /></div>
              <div className="experience-caption"><span>{item.date}</span><span>0{index + 1}</span></div>
              <h3>{item.place}</h3>
              <p>{item.role}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="education-section page-pad" id="education">
        <AmbientOrbit variant="education" label="LEARN / REPEAT" index="05" />
        <SectionIndex number="05" label="EDUCATION & LEARNING" note="ALWAYS ROOM TO LEARN SOMETHING NEW" />
        <div className="education-layout">
          <div className="education-column" data-reveal>
            <p className="eyebrow">EDUCATION</p>
            <h2>The learning<br/><em>continues.</em></h2>
            <div className="education-entry"><span>2024 — PRESENT</span><div><strong>Universitas Gadjah Mada</strong><small>Internet Engineering Technology</small></div></div>
            <div className="education-entry"><span>2021 — 2024</span><div><strong>SMA Negeri 1 Boyolali</strong><small>Senior High School</small></div></div>
          </div>
          <div className="certification-column" data-reveal>
            <p className="eyebrow">SELECTED CERTIFICATIONS</p>
            <ul>{certificates.map((item, index) => <li key={item}><span>{String(index + 1).padStart(2, '0')}</span>{item}<b>↗</b></li>)}</ul>
            <p className="certification-note">Selected courses from Huawei ICT Academy and Cisco Networking Academy.</p>
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-inner page-pad">
          <SectionIndex number="06" label="GET IN TOUCH" note="OPEN TO INTERNSHIPS & COLLABORATIONS" inverse />
          <p className="eyebrow eyebrow-light">HAVE SOMETHING IN MIND?</p>
          <h2>Let’s make<br/><em>it happen.</em></h2>
          <div className="contact-lower">
            <p>Have an idea, an opportunity, or a project to discuss? I’d be glad to hear from you.</p>
            <div className="contact-links">
              <a href="mailto:daffaa238@gmail.com">daffaa238@gmail.com <Arrow /></a>
              <a href="https://github.com/dafadzaki115" target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
              <a href="https://linkedin.com/in/dafadz/" target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a>
            </div>
          </div>
          <div className="contact-bottom"><span>YOGYAKARTA, INDONESIA</span><span>WEB DEVELOPMENT · CODE · AI & IoT.</span></div>
        </div>
      </section>

      <footer className="site-footer"><a className="wordmark footer-mark" href="#home" aria-label="Dafa, back to top">DAFA<span>.</span></a><span>BUILT WITH CURIOSITY & CONTINUOUS LEARNING</span><a href="#home">BACK TO TOP ↑</a><span>© 2026 DAFA DZAKI PUTRA HUSADA</span></footer>
      <button className={`back-top${showTop ? ' back-top-visible' : ''}`} type="button" aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>↑</button>
    </main>
  )
}

export default App

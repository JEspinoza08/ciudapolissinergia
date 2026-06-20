import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  TrendingUp,
  Leaf,
  HeartHandshake,
  Home,
  ShieldCheck,
  Trees,
  Sparkles,
  GraduationCap,
  Building2,
  Star,
  MapPin,
  Phone,
  Mail,
  User,
  MessageCircle,
  Menu,
  X,
  Instagram,
  Facebook,
  Linkedin,
  ChevronDown,
} from "lucide-react";

const LOGO = "/ciudapolis-logo.svg";



const HERO_IMG = "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=2400&q=80";
const ABOUT_IMG = "https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1800&q=80";

const PROJECTS = [
  {
    name: "Bosques de Sinergia",
    location: "Valle de los Encinos",
    desc: "Lotes campestres rodeados de bosque nativo, con senderos y áreas comunes ecológicas.",
    img: "https://images.unsplash.com/photo-1542718610-a1d656d1884c?auto=format&fit=crop&w=1400&q=80",
  },
  {
    name: "Mirador del Río",
    location: "Cuenca Alta",
    desc: "Vistas panorámicas, arquitectura sostenible y acceso privado al río.",
    img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
  },
  {
    name: "Reserva Verde",
    location: "Sierra Norte",
    desc: "Comunidad cerrada con reserva natural protegida y amenidades wellness.",
    img: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=1400&q=80",
  },
  {
    name: "Altos del Pinar",
    location: "Meseta Sur",
    desc: "Lotes premium entre pinares, listos para construir tu hogar ideal.",
    img: "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=1400&q=80",
  },
  {
    name: "Hacienda Sinergia",
    location: "Valle Central",
    desc: "Concepto hacienda contemporánea con cultivos orgánicos y club ecuestre.",
    img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1400&q=80",
  },
  {
    name: "Lago Esmeralda",
    location: "Reserva del Lago",
    desc: "Proyecto a orillas del lago, con muelle privado y zonas de meditación.",
    img: "https://images.unsplash.com/photo-1505843513577-22bb7d21e455?auto=format&fit=crop&w=1400&q=80",
  },
];

const GALLERY = [
  { src: "https://images.unsplash.com/photo-1518780664697-55e3ad937233?auto=format&fit=crop&w=1200&q=80", h: "tall" },
  { src: "https://images.unsplash.com/photo-1430285561322-7808604715df?auto=format&fit=crop&w=1200&q=80", h: "short" },
  { src: "https://images.unsplash.com/photo-1499678329028-101435549a4e?auto=format&fit=crop&w=1200&q=80", h: "short" },
  { src: "https://images.unsplash.com/photo-1493809842364-78817add7ffb?auto=format&fit=crop&w=1200&q=80", h: "tall" },
  { src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1200&q=80", h: "tall" },
  { src: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1200&q=80", h: "short" },
  { src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80", h: "short" },
  { src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80", h: "tall" },
];

const BENEFITS = [
  { icon: TrendingUp, title: "Inversión con proyección", text: "Proyectos con gran potencial de valorización a corto y mediano plazo." },
  { icon: Leaf, title: "Naturaleza y sostenibilidad", text: "Entornos rodeados de áreas verdes, biodiversidad y tranquilidad." },
  { icon: HeartHandshake, title: "Acompañamiento personalizado", text: "Asesoría especializada durante todo el proceso de compra." },
  { icon: Home, title: "Calidad de vida", text: "Espacios pensados para disfrutar plenamente en familia." },
];

const WHY = [
  { icon: TrendingUp, title: "Alta valorización", text: "Ubicaciones estratégicas con plusvalía sostenida." },
  { icon: Trees, title: "Entorno natural", text: "Convive cada día con bosques, ríos y áreas verdes." },
  { icon: ShieldCheck, title: "Seguridad", text: "Comunidades cerradas con vigilancia 24/7." },
  { icon: Sparkles, title: "Calidad de vida", text: "Diseño wellness, amenidades y aire puro." },
  { icon: GraduationCap, title: "Asesoría especializada", text: "Equipo experto que acompaña cada paso." },
  { icon: Building2, title: "Proyectos para el futuro", text: "Master plans pensados para crecer contigo." },
];

const TESTIMONIALS = [
  { name: "María Restrepo", role: "Inversionista", text: "Encontré mucho más que un lote: un estilo de vida. El acompañamiento fue impecable de principio a fin." },
  { name: "Andrés Gómez", role: "Cliente desde 2023", text: "La valorización superó mis expectativas y mi familia disfruta cada fin de semana del entorno natural." },
  { name: "Lucía Vargas", role: "Familia Vargas", text: "Un proyecto serio, transparente y profundamente conectado con la naturaleza. Lo recomiendo sin dudar." },
];

const FAQS = [
  { q: "¿Cómo puedo separar un lote?", a: "Puedes separar tu lote con una cuota inicial flexible. Nuestro equipo te guiará paso a paso para reservar la unidad de tu preferencia." },
  { q: "¿Ofrecen financiamiento?", a: "Sí. Contamos con planes de financiamiento directo a cuotas mensuales y alianzas con entidades financieras para créditos hipotecarios." },
  { q: "¿Dónde se encuentran los proyectos?", a: "Nuestros proyectos están ubicados en zonas privilegiadas rodeadas de naturaleza, con fácil acceso a la ciudad y todas las amenidades." },
  { q: "¿Cómo es el proceso de compra?", a: "Asesoría inicial, visita guiada, separación del lote, firma de promesa de compraventa y escrituración. Te acompañamos en cada etapa." },
  { q: "¿Puedo agendar una visita?", a: "Por supuesto. Solicita tu visita por el formulario o por WhatsApp y coordinaremos un recorrido personalizado." },
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
};


function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-80px" }}
      variants={fadeUp}
      transition={{ delay }}
    >
      {children}
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { href: "#nosotros", label: "Nosotros" },
    { href: "#proyectos", label: "Proyectos" },
    { href: "#beneficios", label: "Beneficios" },
    { href: "#galeria", label: "Galería" },
    { href: "#faq", label: "FAQ" },
    { href: "#contacto", label: "Contacto" },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled ? "py-2" : "py-3"
      }`}
      style={{
        backgroundColor: "var(--forest)",
        boxShadow: scrolled ? "0 8px 30px rgba(0,0,0,0.18)" : "0 2px 10px rgba(0,0,0,0.12)",
      }}
    >
      <div className="container-px mx-auto flex max-w-7xl items-center justify-between">
        <a href="#top" className="flex items-center gap-3">
          <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-bone p-1.5">
            <img src={LOGO} alt="Ciudapolis Sinergia" className="h-full w-full object-contain" />
          </span>
          <span className="hidden sm:flex flex-col leading-tight text-bone">
            <span className="text-sm font-bold tracking-wide">CIUDAPOLIS</span>
            <span className="text-[10px] font-medium tracking-[0.3em] text-sand">SINERGIA</span>
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-bone/85 hover:text-bone transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-px after:w-0 after:bg-sand after:transition-all hover:after:w-full"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <a
            href="#contacto"
            className="inline-flex items-center rounded-full bg-sand px-5 py-2.5 text-sm font-semibold text-forest hover:bg-bone transition-colors"
          >
            Solicitar asesoría
          </a>
        </div>

        <button
          onClick={() => setOpen((v) => !v)}
          className="lg:hidden text-bone p-2"
          aria-label="Menú"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden overflow-hidden"
            style={{ backgroundColor: "var(--forest)" }}
          >
            <div className="container-px mx-auto flex max-w-7xl flex-col gap-1 py-4">
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-3 py-3 text-bone/90 hover:bg-white/10"
                >
                  {l.label}
                </a>
              ))}
              <a
                href="#contacto"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-full bg-sand px-5 py-3 text-center font-semibold text-forest"
              >
                Solicitar asesoría
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

function Hero() {
  return (
    <section id="top" className="relative min-h-screen w-full overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{ backgroundImage: `url(${HERO_IMG})` }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.5) 0%, rgba(0,0,0,0.55) 40%, rgba(0,0,0,0.7) 100%)",
        }}
      />
      <div className="relative z-10 flex min-h-screen items-center">
        <div className="container-px mx-auto max-w-7xl pt-32 pb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-[0.2em] text-bone backdrop-blur"
          >
            <Leaf size={14} /> ECO · LIVING · INVERSIÓN
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1 }}
            className="mt-6 max-w-4xl text-4xl font-light leading-[1.05] text-bone sm:text-5xl md:text-6xl lg:text-7xl"
          >
            Vive rodeado de <span className="italic font-medium text-sand">naturaleza</span> e invierte en tu <span className="italic font-medium text-sand">futuro</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.25 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-bone/85 sm:text-lg"
          >
            Descubre espacios diseñados para brindar tranquilidad, bienestar y una inversión con gran potencial de crecimiento.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href="#contacto"
              className="inline-flex items-center gap-2 rounded-full bg-bone px-7 py-3.5 text-sm font-semibold text-forest shadow-lg hover:bg-sand transition-all hover:-translate-y-0.5"
            >
              Solicitar asesoría
            </a>
            <a
              href="#proyectos"
              className="inline-flex items-center gap-2 rounded-full border border-bone/40 bg-white/5 px-7 py-3.5 text-sm font-semibold text-bone backdrop-blur hover:bg-white/15 transition-all"
            >
              Conocer proyectos
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 1 }}
            className="absolute bottom-8 left-1/2 -translate-x-1/2 text-bone/70"
          >
            <ChevronDown className="animate-bounce" size={28} />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="nosotros" className="py-24 md:py-32">
      <div className="container-px mx-auto max-w-7xl grid gap-14 lg:grid-cols-2 lg:items-center">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl shadow-card">
            <img src={ABOUT_IMG} alt="Naturaleza" className="h-[520px] w-full object-cover" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-bone/95 p-5 backdrop-blur">
              <div className="flex items-center gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-full bg-forest text-bone">
                  <Leaf size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-charcoal">+15 años</p>
                  <p className="text-xs text-muted-foreground">creando comunidades sostenibles</p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <span className="text-xs font-semibold tracking-[0.3em] text-olive">NOSOTROS</span>
          <h2 className="mt-3 text-3xl font-light leading-tight text-charcoal sm:text-4xl md:text-5xl">
            Un nuevo concepto de <span className="italic text-forest">vida y bienestar</span>
          </h2>
          <p className="mt-6 text-base leading-relaxed text-charcoal/75 md:text-lg">
            En <strong className="font-semibold text-forest">Ciudapolis Sinergia</strong> creemos que invertir es también construir una mejor calidad de vida. Nuestros proyectos están pensados para conectar a las personas con la naturaleza, ofreciendo espacios sostenibles y un entorno ideal para disfrutar en familia.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-6 border-t border-border pt-8">
            <div>
              <p className="text-3xl font-semibold text-forest">+1.2k</p>
              <p className="text-xs text-muted-foreground mt-1">Familias felices</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-forest">12</p>
              <p className="text-xs text-muted-foreground mt-1">Proyectos activos</p>
            </div>
            <div>
              <p className="text-3xl font-semibold text-forest">98%</p>
              <p className="text-xs text-muted-foreground mt-1">Satisfacción</p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Benefits() {
  return (
    <section id="beneficios" className="py-24 md:py-28 bg-muted/40">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.3em] text-olive">BENEFICIOS</span>
          <h2 className="mt-3 text-3xl font-light leading-tight text-charcoal sm:text-4xl md:text-5xl">
            Razones para elegir <span className="italic text-forest">nuestra propuesta</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {BENEFITS.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.08}>
              <div className="group h-full rounded-3xl bg-card p-8 shadow-soft transition-all duration-500 hover:-translate-y-2 hover:shadow-card">
                <div className="grid h-14 w-14 place-items-center rounded-2xl bg-forest/10 text-forest transition-colors group-hover:bg-forest group-hover:text-bone">
                  <b.icon size={24} />
                </div>
                <h3 className="mt-6 text-lg font-semibold text-charcoal">{b.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section id="proyectos" className="py-24 md:py-32">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-[0.3em] text-olive">PROYECTOS</span>
            <h2 className="mt-3 text-3xl font-light leading-tight text-charcoal sm:text-4xl md:text-5xl">
              Descubre nuestros <span className="italic text-forest">desarrollos</span>
            </h2>
          </div>
          <p className="max-w-md text-charcoal/70">
            Cada proyecto es una invitación a habitar la naturaleza sin renunciar al confort y la sofisticación.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((p, i) => (
            <Reveal key={p.name} delay={(i % 3) * 0.08}>
              <article className="group h-full overflow-hidden rounded-3xl bg-card shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-bone/95 px-3 py-1 text-[11px] font-semibold text-forest">
                    <MapPin size={12} /> {p.location}
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-charcoal">{p.name}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-charcoal/70">{p.desc}</p>
                  <a
                    href="#contacto"
                    className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest hover:text-olive transition-colors"
                  >
                    Solicitar información →
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function WhyUs() {
  return (
    <section className="py-24 md:py-32 bg-forest text-bone relative overflow-hidden">
      <div className="absolute inset-0 opacity-[0.06] pointer-events-none" style={{
        backgroundImage: "radial-gradient(circle at 20% 20%, white 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }} />
      <div className="container-px mx-auto max-w-7xl grid gap-14 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <span className="text-xs font-semibold tracking-[0.3em] text-sand">POR QUÉ NOSOTROS</span>
          <h2 className="mt-3 text-3xl font-light leading-tight sm:text-4xl md:text-5xl">
            ¿Por qué elegir <span className="italic text-sand">Ciudapolis Sinergia</span>?
          </h2>
          <p className="mt-6 max-w-md text-bone/75 leading-relaxed">
            Más que vender lotes, creamos comunidades sostenibles donde cada decisión —desde la arquitectura hasta la conservación— está pensada para tu bienestar y el de las próximas generaciones.
          </p>
          <a
            href="#contacto"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-sand px-6 py-3 text-sm font-semibold text-forest hover:bg-bone transition-colors"
          >
            Hablemos de tu inversión
          </a>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="grid gap-5 sm:grid-cols-2">
            {WHY.map((w) => (
              <div key={w.title} className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur transition-all hover:bg-white/10">
                <div className="grid h-11 w-11 place-items-center rounded-xl bg-sand text-forest">
                  <w.icon size={20} />
                </div>
                <h3 className="mt-4 text-base font-semibold">{w.title}</h3>
                <p className="mt-2 text-sm text-bone/70 leading-relaxed">{w.text}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Gallery() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="galeria" className="py-24 md:py-32">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.3em] text-olive">GALERÍA</span>
          <h2 className="mt-3 text-3xl font-light leading-tight text-charcoal sm:text-4xl md:text-5xl">
            Inspiración en cada <span className="italic text-forest">rincón</span>
          </h2>
        </Reveal>

        <div className="mt-14 columns-2 md:columns-3 lg:columns-4 gap-5 [column-fill:_balance]">
          {GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={(i % 4) * 0.05} className="mb-5 break-inside-avoid">
              <button
                onClick={() => setActive(g.src)}
                className={`group relative block w-full overflow-hidden rounded-2xl shadow-soft ${
                  g.h === "tall" ? "h-80 md:h-96" : "h-56 md:h-64"
                }`}
              >
                <img
                  src={g.src}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-forest/0 group-hover:bg-forest/30 transition-colors" />
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] grid place-items-center bg-black/85 p-4 backdrop-blur"
            onClick={() => setActive(null)}
          >
            <motion.img
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              src={active}
              alt=""
              className="max-h-[90vh] max-w-[95vw] rounded-2xl shadow-2xl"
            />
            <button
              onClick={() => setActive(null)}
              className="absolute top-6 right-6 grid h-11 w-11 place-items-center rounded-full bg-bone text-charcoal"
              aria-label="Cerrar"
            >
              <X size={20} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="py-24 md:py-32 bg-sand/40">
      <div className="container-px mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <span className="text-xs font-semibold tracking-[0.3em] text-olive">TESTIMONIOS</span>
          <h2 className="mt-3 text-3xl font-light leading-tight text-charcoal sm:text-4xl md:text-5xl">
            Historias que nos <span className="italic text-forest">inspiran</span>
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.1}>
              <div className="h-full rounded-3xl bg-card p-8 shadow-soft transition-all hover:-translate-y-1 hover:shadow-card">
                <div className="flex gap-1 text-[#D4A93B]">
                  {Array.from({ length: 5 }).map((_, k) => (
                    <Star key={k} size={16} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
                <p className="mt-5 text-sm leading-relaxed text-charcoal/80">"{t.text}"</p>
                <div className="mt-6 flex items-center gap-3 border-t border-border pt-5">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-forest text-bone font-semibold">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-charcoal">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" className="py-24 md:py-32">
      <div className="container-px mx-auto max-w-4xl">
        <Reveal className="text-center">
          <span className="text-xs font-semibold tracking-[0.3em] text-olive">PREGUNTAS FRECUENTES</span>
          <h2 className="mt-3 text-3xl font-light leading-tight text-charcoal sm:text-4xl md:text-5xl">
            Resolvemos tus <span className="italic text-forest">dudas</span>
          </h2>
        </Reveal>

        <div className="mt-14 flex flex-col gap-3">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.05}>
                <div className={`overflow-hidden rounded-2xl border bg-card transition-all ${isOpen ? "border-forest/30 shadow-soft" : "border-border"}`}>
                  <button
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >
                    <span className="text-base font-semibold text-charcoal">{f.q}</span>
                    <ChevronDown
                      size={20}
                      className={`shrink-0 text-forest transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
                      >
                        <p className="px-6 pb-6 text-sm leading-relaxed text-charcoal/75">{f.a}</p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contacto" className="py-24 md:py-32" style={{ backgroundColor: "#F1EAD7" }}>
      <div className="container-px mx-auto max-w-7xl grid gap-14 lg:grid-cols-2 lg:items-start">
        <Reveal>
          <span className="text-xs font-semibold tracking-[0.3em] text-olive">CONTACTO</span>
          <h2 className="mt-3 text-3xl font-light leading-tight text-charcoal sm:text-4xl md:text-5xl">
            Comencemos tu <span className="italic text-forest">próxima inversión</span>
          </h2>
          <p className="mt-6 max-w-md text-charcoal/75 leading-relaxed">
            Déjanos tus datos y un asesor especializado se pondrá en contacto contigo para brindarte toda la información que necesitas.
          </p>

          <div className="mt-10 flex flex-col gap-5">
            <div className="flex items-center gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-forest text-bone">
                <Phone size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-charcoal/60">Teléfono</p>
                <p className="font-semibold text-charcoal">+51 970 736 705</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-forest text-bone">
                <Mail size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-charcoal/60">Email</p>
                <p className="font-semibold text-charcoal">informes@ciudapolissinergia.com</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-forest text-bone">
                <MapPin size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-wider text-charcoal/60">Oficina</p>
                <p className="font-semibold text-charcoal">Ciudapolis Sinergia</p>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              alert("¡Gracias! Nos pondremos en contacto contigo pronto.");
            }}
            className="rounded-3xl bg-bone p-7 md:p-10 shadow-card"
          >
            <div className="flex flex-col gap-5">
              <Field icon={User} label="Nombre" placeholder="Tu nombre completo" type="text" required />
              <Field icon={Phone} label="Teléfono" placeholder="+51 970 736 705" type="tel" required />
              <Field icon={Mail} label="Correo electrónico" placeholder="tu@email.com" type="email" required />
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">Mensaje</label>
                <textarea
                  required
                  rows={4}
                  placeholder="Cuéntanos sobre tu interés..."
                  className="mt-2 w-full rounded-2xl border border-border bg-bone/70 px-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 transition-all resize-none"
                />
              </div>
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-4 text-sm font-semibold text-bone shadow-lg shadow-forest/20 hover:bg-olive transition-all hover:-translate-y-0.5"
              >
                Solicitar asesoría
              </button>
            </div>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  icon: Icon,
  label,
  ...props
}: { icon: any; label: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label className="text-xs font-semibold uppercase tracking-wider text-charcoal/60">{label}</label>
      <div className="relative mt-2">
        <Icon size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-charcoal/40" />
        <input
          {...props}
          className="w-full rounded-full border border-border bg-bone/70 pl-11 pr-4 py-3.5 text-sm text-charcoal placeholder:text-charcoal/40 focus:border-forest focus:outline-none focus:ring-2 focus:ring-forest/15 transition-all"
        />
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-charcoal text-bone/80">
      <div className="container-px mx-auto max-w-7xl py-16 grid gap-10 md:grid-cols-4">
        <div className="md:col-span-2">
          <div className="flex items-center gap-3">
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-bone p-1.5">
              <img src={LOGO} alt="Ciudapolis Sinergia" className="h-full w-full object-contain" />
            </span>
            <div className="flex flex-col leading-tight">
              <span className="text-sm font-bold tracking-wide text-bone">CIUDAPOLIS</span>
              <span className="text-[10px] font-medium tracking-[0.3em] text-sand">SINERGIA</span>
            </div>
          </div>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-bone/65">
            Creamos proyectos inmobiliarios que conectan el bienestar humano con la naturaleza, ofreciendo inversiones con propósito.
          </p>
          <div className="mt-6 flex gap-3">
            {[Instagram, Facebook, Linkedin].map((I, i) => (
              <a
                key={i}
                href="#"
                className="grid h-10 w-10 place-items-center rounded-full border border-white/15 hover:bg-forest hover:border-forest transition-colors"
                aria-label="social"
              >
                <I size={16} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <p className="text-sm font-semibold text-bone mb-4">Navegación</p>
          <ul className="flex flex-col gap-2 text-sm">
            <li><a href="#nosotros" className="hover:text-bone">Nosotros</a></li>
            <li><a href="#proyectos" className="hover:text-bone">Proyectos</a></li>
            <li><a href="#beneficios" className="hover:text-bone">Beneficios</a></li>
            <li><a href="#galeria" className="hover:text-bone">Galería</a></li>
            <li><a href="#faq" className="hover:text-bone">FAQ</a></li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold text-bone mb-4">Contacto</p>
          <ul className="flex flex-col gap-2 text-sm">
            <li>+51 970 736 705</li>
            <li>informes@ciudapolissinergia.com</li>
            <li>Ciudapolis Sinergia</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-px mx-auto max-w-7xl py-6 flex flex-col sm:flex-row justify-between gap-3 text-xs text-bone/55">
          <p>© {new Date().getFullYear()} Ciudapolis Sinergia. Todos los derechos reservados.</p>
          <p>Diseñado con propósito y naturaleza.</p>
        </div>
      </div>
    </footer>
  );
}

function WhatsAppFAB() {
  return (
    <a
      href="https://wa.me/51970736705?text=Hola%2C%20quiero%20más%20información"
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 right-6 z-40 grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl hover:scale-110 transition-transform"
      aria-label="WhatsApp"
    >
      <MessageCircle size={26} fill="currentColor" strokeWidth={0} />
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-30" />
    </a>
  );
}

export default function App() {
  return (
    <div className="bg-bone text-charcoal overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Benefits />
        <Projects />
        <WhyUs />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <WhatsAppFAB />
    </div>
  );
}

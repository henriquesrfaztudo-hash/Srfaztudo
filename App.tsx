import React, { useEffect, useState } from "react";
import { Phone, Mail, MapPin, ArrowRight, ArrowUpRight, Check, ShieldCheck, Sparkles, Clock, KeyRound, FileText, Eye, Hammer, Home, Star, ChevronDown, Wrench, PaintRoller, PlugZap, Droplets, Ruler, Layers, UtensilsCrossed, MessageCircle, Instagram, Facebook, Menu, X, Quote } from "lucide-react";
import logoUrl from "container:///mnt/data/src/assets/c92b0cae1c280f84-img-u7536833237541948582-1.jpg";
import kitchenUrl from "container:///mnt/data/src/assets/a2c7efa9612e2cc1-image_20261210_175836.webp";
import obraVialongaUrl from "container:///mnt/data/src/assets/4b0810be2ed4c170-obra_vialonga.webp";
import obraCorticadaUrl from "container:///mnt/data/src/assets/f20f69e933bf691e-obra_corticada.webp";
import obraTapadaCozinhaUrl from "container:///mnt/data/src/assets/35b64a8b9fd9f1c3-obra_tapada_cozinha.webp";
import obraMassamaUrl from "container:///mnt/data/src/assets/69fe383f15779520-obra_massama.webp";
import obraTapadaWcUrl from "container:///mnt/data/src/assets/a41664c1f7958eb0-obra_tapada_wc.webp";
import obraPovoaSantaIriaUrl from "container:///mnt/data/src/assets/5fd89b0adf1a4de3-obra_povoa_santa_iria.webp";

const PHONE = "967 796 776";
const TEL = "tel:+351967796776";
const WHATS = "https://wa.me/351967796776";
const FLOAT_WHATS = "https://wa.me/351967796776?text=Ol%C3%A1%20Sr.%20Faz%20Tudo%2C%20quero%20pedir%20um%20or%C3%A7amento";
const EMAIL = "henrique.srfaztudo@gmail.com";
const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbxszFM879nIkZoJl8MOVCB-PWU7RwzHd2jTNb4w45MJnR4PkvTVbvJ2UAO7dBh52vnSXQ/exec";
const GOOGLE_REVIEWS_URL = "https://www.google.com/maps/place/SENHOR+FAZ+TUDO+-+Faz+tudo+pelo+seu+lar+!/@38.7827948,-9.3165046,560m/data=!3m2!1e3!4b1!4m18!1m9!3m8!1s0xa72e3e68d6cd056d:0x79e6774d51902bf0!2sSENHOR+FAZ+TUDO+-+Faz+tudo+pelo+seu+lar+*21!8m2!3d38.7827948!4d-9.3139297!9m1!1b1!16s%2Fg%2F11k4zzy0_c!3m7!1s0xa72e3e68d6cd056d:0x79e6774d51902bf0!8m2!3d38.7827948!4d-9.3139297!9m1!1b1!16s%2Fg%2F11k4zzy0_c?entry=ttu";
const PINTEREST_URL = "https://pt.pinterest.com/srfaztudo/";
const INSTAGRAM_URL = "https://www.instagram.com/sr._faz_tudo";
const FACEBOOK_URL = "https://www.facebook.com/Sr.faztudo";

function PinterestIcon({ size = 20, className = "" }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 2C6.48 2 2 6.48 2 12c0 4.08 2.46 7.58 5.96 9.13-.08-.78-.16-1.98.03-2.83.17-.73 1.1-4.65 1.1-4.65s-.28-.56-.28-1.39c0-1.3.75-2.27 1.69-2.27.8 0 1.18.6 1.18 1.31 0 .8-.51 2-.77 3.11-.22.93.46 1.68 1.37 1.68 1.65 0 2.92-1.74 2.92-4.25 0-2.22-1.6-3.78-3.88-3.78-2.64 0-4.19 1.98-4.19 4.03 0 .8.31 1.65.69 2.12.08.09.09.17.07.27-.07.31-.24.98-.27 1.11-.04.18-.14.22-.33.13-1.25-.58-2.03-2.4-2.03-3.87 0-3.15 2.29-6.04 6.6-6.04 3.46 0 6.16 2.47 6.16 5.77 0 3.44-2.17 6.21-5.18 6.21-1.01 0-1.96-.53-2.29-1.15l-.62 2.37c-.23.87-.84 1.96-1.25 2.62.94.29 1.94.45 2.97.45 5.52 0 10-4.48 10-10S17.52 2 12 2z" />
    </svg>
  );
}

const services = [
  { icon: KeyRound, title: "Remodelações Chave na Mão", desc: "Coordenamos tudo: demolição, instalações, acabamentos e limpeza final. Entrega pronta a habitar.", tag: "Mais procurado", target: "#servicos" },
  { icon: UtensilsCrossed, title: "Remodelação de Cozinhas", desc: "Remodelação de cozinhas, do projeto à entrega, chave na mão. Layout funcional, bancadas, eletrodomésticos e iluminação.", tag: "Especialidade", target: "#cozinhas" },
  { icon: Droplets, title: "Remodelação de Casas de Banho", desc: "Do chão ao teto: sanitários, chuveiros, cerâmica, ventilação e acabamentos impecáveis.", tag: "", target: "#obras" },
  { icon: Wrench, title: "Montagem de Cozinhas", desc: "Montamos cozinhas de todas as marcas: IKEA, Leroy Merlin, Brico Depôt, MaxMat e outras. Móveis, bancada, eletrodomésticos, canalização, eletricidade e acabamentos.", tag: "IKEA · Leroy · Brico · MaxMat", target: "#cozinhas" },
  { icon: Layers, title: "Instalação de Pavimentos", desc: "Pavimento flutuante, vinílico e cerâmico. Preparação da base, rodapés e remates perfeitos.", tag: "", target: "#obras" },
  { icon: Ruler, title: "Cozinhas por Medida", desc: "Cozinhas desenhadas à medida da sua casa e do seu dia a dia, em parceria com a Beira's Design.", tag: "Parceria Beira's Design", target: "#cozinhas" },
  { icon: PaintRoller, title: "Pintura Interior", desc: "Preparação, reparação de paredes e pintura limpa, com proteção total da casa e do mobiliário.", tag: "", target: "#obras" },
  { icon: Hammer, title: "Montagens e Reparações", desc: "Móveis, portas, rodapés, estores, fechaduras e pequenas reparações feitas com rigor.", tag: "", target: "#servicos" },
  { icon: PlugZap, title: "Canalização e Eletricidade", desc: "Instalações seguras e certificadas, pontos de água e luz no sítio certo, sem improvisos.", tag: "", target: "#servicos" },
];

const projects = [
  { title: "Remodelação de cozinha em Vialonga", place: "Vialonga", scope: "Cozinha completa", time: "Armários, bancada e pavimento", image: obraVialongaUrl, alt: "Remodelação de cozinha branca com bancada preta em Vialonga - Sr. Faz Tudo" },
  { title: "Remodelação de moradia na Cortiçada", place: "Cortiçada", scope: "Moradia", time: "Interiores e acabamentos", image: obraCorticadaUrl, alt: "Remodelação de cozinha preta e branca com ilha na Cortiçada - Sr. Faz Tudo" },
  { title: "Remodelação de cozinha na Tapada das Mercês", place: "Tapada das Mercês", scope: "Cozinha completa", time: "Cozinha e casa de banho", image: obraTapadaCozinhaUrl, alt: "Remodelação de cozinha branca com bancada em madeira na Tapada das Mercês - Sr. Faz Tudo" },
  { title: "Remodelação completa de cozinha em Massamá", place: "Massamá", scope: "Cozinha completa", time: "Layout, luz e arrumação", image: obraMassamaUrl, alt: "Remodelação completa de cozinha branca e madeira em Massamá - Sr. Faz Tudo" },
  { title: "Remodelação de casa de banho na Tapada das Mercês", place: "Tapada das Mercês", scope: "Casa de banho", time: "Chuveiro, cerâmica e louças", image: obraTapadaWcUrl, alt: "Remodelação de casa de banho com duche walk-in e espelho LED na Tapada das Mercês - Sr. Faz Tudo" },
  { title: "Remodelação de apartamento na Póvoa de Santa Iria", place: "Póvoa de Santa Iria", scope: "Chave na mão", time: "Pintura, pavimento e montagens", image: obraPovoaSantaIriaUrl, alt: "Remodelação de apartamento com pavimento flutuante e pintura na Póvoa de Santa Iria - Sr. Faz Tudo" },
];

const testimonials = [
  { text: "O trabalho executado pela empresa foi excelente com elevado profissionalismo, qualidade e rapidez associado a uma grande simpatia do Sr. Henrique. Ficamos muito felizes com o resultado e recomendo a quem precise. Grande abraço a todos.", name: "José Nobre", stars: 5 },
  { text: "Trabalho de qualidade, profissional muitooo competente. Amei o trabalho feito em minha casa e recomendo muito.", name: "Gertrudes Rafael", stars: 5 },
  { text: "Só tenho a dizer bem. O trabalho foi executado com esmero, rapidez e ainda por cima boa disposição! Recomendo a 100% Obrigada Sr. Faz Tudo", name: "Elisabete Marques", stars: 5 },
  { text: "Encontrei esta empresa pela internet, vi as opiniões e decidi avançar com o orçamento. Pude então comprovar, o excelente profissionalismo, simpatia, preocupação diária de cumprir os timings definidos e de procurar as melhores soluções na resolução de imprevistos da equipa do Sr. Faz Tudo. Para mim, acabaram as preocupações de encontrar alguém para fazer futuras reparações, enquanto o Sr. Henrique trabalhar no ramo, tem um cliente.", name: "Luís Carlos Pinto", stars: 5 },
];

const faqs = [
  { q: "Quanto custa uma remodelação?", a: "Depende da área, dos materiais e do âmbito da obra. Depois da visita, recebe um orçamento detalhado e sem compromisso, com valores claros por tarefa. Sem surpresas no fim." },
  { q: "Quanto tempo demora?", a: "Uma casa de banho ou cozinha pode demorar dias a poucas semanas; uma remodelação completa demora mais. Antes de começar, definimos um calendário realista e mantemo-lo atualizado durante a obra." },
  { q: "Fazem orçamento gratuito?", a: "Sim. O primeiro contacto, a visita e o orçamento são gratuitos e sem compromisso. É a melhor forma de perceber exatamente o que a sua casa precisa." },
  { q: "Trabalham em que zonas?", a: "Sintra, Grande Lisboa e Fundão — incluindo Cascais, Oeiras, Lisboa, Mafra, Amadora, Almada e Setúbal. Fale connosco mesmo que a sua zona não esteja na lista." },
  { q: "Tratam de tudo ou preciso de chamar outros profissionais?", a: "Tratamos de tudo. Uma só equipa coordena demolição, canalização, eletricidade, carpintaria, pintura e limpeza. Não precisa de chamar mais ninguém." },
];

const serviceOptions = ["Remodelar apartamento","Remodelar cozinha","Remodelar casa de banho","Instalação de cozinhas IKEA","Instalação de cozinhas Leroy Merlin","Instalação de cozinhas Brico Depôt","Instalação de cozinhas MaxMat","Instalação de pavimento flutuante","Instalação de pavimento vinílico","Pintura de apartamento","Pintura de portas e aduelas","Outros serviços"];

async function api(action: string, args: Record<string, unknown>) {
  const res = await fetch("actions", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ action, args }) });
  const json = await res.json().catch(() => ({}));
  if (!res.ok || json?.error) throw new Error(json?.error || `Falha ao comunicar (${res.status})`);
  return json.data;
}

export default function App() {
  const [menu, setMenu] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [form, setForm] = useState({ name: "", email: "", service: "", message: "" });
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<{ saved: number; remaining: number; error: string | null; reloadError: string | null } | null>(null);
  const [apiDown, setApiDown] = useState(false);
  const [legalModal, setLegalModal] = useState<null | "privacidade" | "termos" | "cookies">(null);

  async function reloadRecords() {
    await api("records.list", { collection: "orcamentos" });
    setApiDown(false);
  }
  useEffect(() => { reloadRecords().catch(() => { setApiDown(true); }); }, []);

  useEffect(() => {
    document.title = "Sr. Faz Tudo | Remodelações Chave na Mão em Sintra, Grande Lisboa e Fundão";
    let meta = document.querySelector('meta[name="description"]') as HTMLMetaElement | null;
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", "Remodelações chave na mão em Sintra, Grande Lisboa e Fundão. Cozinhas por medida, casas de banho, pavimentos, pintura, canalização e eletricidade. Orçamento grátis. Ligue 967 796 776.");
    const areas = ["Sintra", "Grande Lisboa", "Fundão", "Cascais", "Oeiras", "Lisboa", "Mafra", "Amadora", "Almada", "Setúbal"];
    const jsonLd = {
      "@context": "https://schema.org",
      "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
      name: "Sr. Faz Tudo",
      description: "Remodelações chave na mão em Sintra, Grande Lisboa e Fundão. Cozinhas por medida, casas de banho, pavimentos, pintura, canalização e eletricidade. Orçamento grátis.",
      telephone: "+351967796776",
      email: "henrique.srfaztudo@gmail.com",
      areaServed: areas,
      priceRange: "€€",
      makesOffer: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.title, description: s.desc },
      })),
    };
    let script = document.querySelector('script[data-seo="sr-faz-tudo"]') as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.setAttribute("data-seo", "sr-faz-tudo");
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(jsonLd);
  }, []);

  async function createRow(row: Record<string, unknown>) {
    const key = `orcamento-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    return api("records.create", { collection: "orcamentos", value: row, idempotency_key: key });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    const data = { ...form };
    setBusy(true);
    setResult(null);
    try {
      await fetch(SCRIPT_URL, {
        method: "POST",
        mode: "no-cors",
        cache: "no-cache",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      setResult({ saved: 1, remaining: 0, error: null, reloadError: null });
      setForm({ name: "", email: "", service: "", message: "" });
      // Cópia de segurança no registo interno; nunca altera a mensagem do formulário real.
      try {
        await createRow({ ...data, createdLabel: new Date().toLocaleString("pt-PT") });
        await reloadRecords();
      } catch {
        /* o envio para o SCRIPT_URL já foi concluído */
      }
    } catch (err) {
      setResult({ saved: 0, remaining: 1, error: err instanceof Error ? err.message : String(err), reloadError: null });
    }
    setBusy(false);
  }

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => setForm({ ...form, [k]: e.target.value });

  return (
    <div data-safe-area-inset-root style={{ boxSizing: "border-box", paddingTop: "var(--safe-area-inset-top)" }} className="min-h-screen bg-[var(--paper)] text-[var(--ink)] overflow-x-clip">
      <div className="bg-[var(--navy)] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-1 px-4 py-2 text-[12px] font-medium sm:justify-between sm:px-6">
          <span className="flex items-center gap-2"><MapPin size={14} className="text-white" /> Sintra · Grande Lisboa · Fundão</span>
          <span className="hidden items-center gap-4 md:flex"><span className="flex items-center gap-1.5"><Check size={13} className="text-white" /> Orçamento gratuito</span><span className="flex items-center gap-1.5"><Check size={13} className="text-white" /> Resposta rápida</span></span>
          <span className="flex items-center gap-2">
            <a href={WHATS} target="_blank" rel="noopener" aria-label="WhatsApp Sr. Faz Tudo" title="WhatsApp" className="grid h-7 w-7 place-items-center rounded-full bg-[#25D366] text-white hover:brightness-110"><MessageCircle size={14} /></a>
            <a href={PINTEREST_URL} target="_blank" rel="noopener" aria-label="Pinterest Sr. Faz Tudo" title="Pinterest" className="grid h-7 w-7 place-items-center rounded-full bg-[#E60023] text-white hover:brightness-110"><PinterestIcon size={14} /></a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram Sr. Faz Tudo" title="Instagram" className="grid h-7 w-7 place-items-center rounded-full text-white hover:brightness-110" style={{ background: "linear-gradient(45deg,#F58529 0%,#DD2A7B 55%,#8134AF 100%)" }}><Instagram size={14} /></a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener" aria-label="Facebook Sr. Faz Tudo" title="Facebook" className="grid h-7 w-7 place-items-center rounded-full bg-[#1877F2] text-white hover:brightness-110"><Facebook size={14} /></a>
            <a href={TEL} className="flex items-center gap-2 font-bold text-white"> <Phone size={14} /> {PHONE}</a>
          </span>
        </div>
      </div>

      <header data-safe-area-sticky-top style={{ top: "var(--safe-area-inset-top)" }} className="sticky z-40 border-b border-[var(--line)] bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <a href="#inicio" aria-label="Sr. Faz Tudo — início" className="flex min-w-0 items-center gap-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white p-0.5 shadow-sm ring-1 ring-[var(--line)] sm:h-14 sm:w-14">
              <img src={logoUrl} alt="Logótipo Sr. Faz Tudo — Remodelações chave na mão em Sintra, Grande Lisboa e Fundão" width={56} height={56} loading="lazy" decoding="async" className="h-full w-full rounded-full object-cover" />
            </span>
            <span className="leading-none"><span className="block text-[19px] font-black tracking-tight text-[var(--navy)] sm:text-[21px]">Sr. Faz Tudo</span><span className="mt-1 block text-[10px] font-bold uppercase tracking-[0.16em] text-[var(--muted)]">Remodelações Chave na Mão</span></span>
          </a>
          <nav className="hidden items-center gap-6 text-[14px] font-semibold text-[#34404E] lg:flex">
            <a href="#inicio" className="hover:text-[var(--orange)]">Início</a><a href="#servicos" className="hover:text-[var(--orange)]">Serviços</a><a href="#cozinhas" className="hover:text-[var(--orange)]">Cozinhas</a><a href="#obras" className="hover:text-[var(--orange)]">Obras</a><a href="#testemunhos" className="hover:text-[var(--orange)]">Testemunhos</a><a href="#contactos" className="hover:text-[var(--orange)]">Contactos</a>
          </nav>
          <div className="flex items-center gap-2">
            <a href={TEL} className="hidden items-center gap-2 rounded-full border border-[var(--line)] px-3 py-2 text-[13px] font-bold md:flex"><Phone size={15} /> {PHONE}</a>
            <a href="#orcamento-final" className="hidden rounded-full bg-[var(--orange)] px-4 py-2.5 text-[13px] font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#cc0000] sm:flex">Pedir Orçamento Grátis</a>
            <button onClick={() => setMenu(!menu)} aria-label="Abrir menu" className="grid h-11 w-11 place-items-center rounded-full border border-[var(--line)] lg:hidden">{menu ? <X size={20} /> : <Menu size={20} />}</button>
          </div>
        </div>
        {menu && <nav className="border-t border-[var(--line)] bg-white px-4 pb-4 pt-2 lg:hidden">
          {[["Início", "#inicio"], ["Serviços", "#servicos"], ["Cozinhas", "#cozinhas"], ["Obras", "#obras"], ["Testemunhos", "#testemunhos"], ["Contactos", "#contactos"]].map(([label, href]) => <a key={href} href={href} onClick={() => setMenu(false)} className="block border-b border-gray-100 py-3 font-semibold">{label}</a>)}
          <a href="#orcamento-final" onClick={() => setMenu(false)} className="mt-4 block rounded-full bg-[var(--orange)] px-4 py-3 text-center font-bold uppercase tracking-wide text-white">Pedir Orçamento Grátis</a>
          <a href={TEL} className="mt-2 block rounded-full border px-4 py-3 text-center font-bold">Ligar {PHONE}</a>
        </nav>}
      </header>

      <main>
        <section id="inicio" className="relative overflow-hidden bg-[#3a1113] text-white">
          <img src={kitchenUrl} alt="Remodelação de cozinha branca com móveis em madeira em Sintra - Sr. Faz Tudo" width={1600} height={900} loading="eager" fetchPriority="high" decoding="async" className="absolute inset-0 h-full w-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-black/15" aria-hidden="true" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/10" aria-hidden="true" />
          <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 sm:px-6 lg:pb-20 lg:pt-20">
            <div>
              <div className="flex items-center gap-4">
                <span className="grid h-20 w-20 shrink-0 place-items-center rounded-full bg-white p-1 shadow-xl ring-4 ring-white/25 sm:h-24 sm:w-24">
                  <img src={logoUrl} alt="Logótipo Sr. Faz Tudo — Cozinha por medida em Lisboa e remodelações em Sintra" width={96} height={96} loading="lazy" decoding="async" className="h-full w-full rounded-full object-cover" />
                </span>
                <span className="inline-flex h-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[12px] font-bold"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Disponível para novas obras</span>
              </div>
              <h1 className="mt-6 max-w-3xl text-[clamp(2.2rem,6vw,4.3rem)] font-black leading-[0.98]">Remodelações Chave na Mão em Sintra, Grande Lisboa e Fundão</h1>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/80">Um só contacto, uma só equipa, do orçamento à entrega.</p>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-white/65">Faz tudo pelo seu lar — e nós tratamos de tudo por si. Sem stress, sem vários fornecedores, com a casa entregue limpa e pronta a habitar.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href="#orcamento-final" className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 font-bold uppercase tracking-wide text-[#C1272D] shadow-lg shadow-red-900/30 hover:bg-gray-100">Pedir Orçamento Grátis <ArrowRight size={18} /></a>
                <a href={TEL} className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 font-bold uppercase tracking-wide hover:bg-white/10"><Phone size={18} /> Ligar Agora</a>
                <a href={WHATS} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-3.5 font-bold uppercase tracking-wide text-white hover:brightness-110"><MessageCircle size={18} /> WhatsApp</a>
              </div>
              <div className="mt-9 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3">
                {[["Orçamento Grátis", "Sem compromisso"], ["Trabalho Limpo e Garantido", "Casa entregue impecável"], ["Chave na Mão", "Do início à entrega"]].map(([t, d]) => <div key={t} className="rounded-2xl border border-white/15 bg-white/5 p-4"><div className="flex items-center gap-2 text-white"><Check size={17} /><strong className="text-[14px] text-white">{t}</strong></div><p className="mt-1.5 text-[13px] text-white/65">{d}</p></div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="quem-somos" className="bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="relative overflow-hidden rounded-[28px] border border-[var(--line)] bg-[#FAFAFA] shadow-[0_8px_30px_rgba(11,29,51,.04)]">
              <div className="absolute inset-y-0 left-0 w-2 bg-[#C1272D]" aria-hidden="true" />
              <div className="p-6 pl-8 sm:p-10 sm:pl-12 lg:p-12 lg:pl-14">
                <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-black leading-tight text-[var(--navy)]">Quem Somos</h2>
                <p className="mt-4 max-w-3xl text-[16px] leading-relaxed text-[var(--muted)]">Nascemos em 2004 com uma missão clara: descomplicar as obras e manutenções em Portugal. Percebemos cedo que os clientes não procuravam só alguém que fizesse o trabalho, mas alguém em quem pudessem confiar as chaves da sua casa. Ao longo de duas décadas, crescemos com os nossos clientes e consolidámos a nossa presença em Sintra, Cascais, Oeiras, Lisboa e Fundão. Hoje, o Sr. Faz Tudo é sinónimo de experiência acumulada e rigor técnico.</p>
                <div className="mt-7 grid gap-3 sm:grid-cols-3">
                  {[[Clock, "Desde 2004"], [ShieldCheck, "20 anos de experiência"], [KeyRound, "Chave na Mão - tratamos de tudo"]].map(([Icon, label]: any) => (
                    <div key={label} className="flex items-center gap-3 rounded-2xl bg-white p-4 ring-1 ring-[var(--line)]">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#C1272D] text-white"><Icon size={20} /></span>
                      <strong className="text-[14px] leading-snug text-[var(--navy)]">{label}</strong>
                    </div>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a href="#servicos" className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#9E1F25]">Conhecer os nossos serviços <ArrowRight size={17} /></a>
                  <a href="#orcamento-final" className="inline-flex items-center gap-2 rounded-full border border-[#C1272D] px-6 py-3.5 text-sm font-bold uppercase tracking-wide text-[#C1272D] hover:bg-[#C1272D] hover:text-white">Pedir Orçamento Grátis</a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="servicos" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl"><p className="font-bold uppercase tracking-[0.16em] text-[var(--orange)]">Serviços</p><h2 className="mt-3 text-[clamp(1.9rem,4vw,3.2rem)] font-black leading-tight text-[var(--navy)]">O Que Fazemos Por Si</h2><p className="mt-3 text-[16px] leading-relaxed text-[var(--muted)]">Um só interlocutor para toda a obra. Escolha o serviço, peça orçamento e nós tratamos do resto.</p></div>
            <a href="#orcamento-final" className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-5 py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#cc0000]">Pedir Orçamento <ArrowUpRight size={17} /></a>
          </div>
          <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => <article key={s.title} className="group flex flex-col rounded-3xl border border-[var(--line)] bg-white p-6 shadow-[0_8px_30px_rgba(11,29,51,.05)] transition hover:-translate-y-1 hover:border-[var(--orange)]/50 hover:shadow-xl">
              <div className="flex items-start justify-between"><span className="grid h-12 w-12 place-items-center rounded-2xl bg-[var(--paper)] text-[var(--navy)] group-hover:bg-[var(--orange)] group-hover:text-white"><s.icon size={23} /></span><span className="text-[28px] font-black text-gray-100">0{i + 1}</span></div>
              {s.tag && <span className="mt-4 w-fit rounded-full bg-red-50 px-2.5 py-1 text-[11px] font-bold text-[var(--orange)]">{s.tag}</span>}
              <h3 className="mt-3 text-[19px] font-extrabold leading-snug text-[var(--navy)]">{s.title}</h3>
              <p className="mt-2 flex-1 text-[14px] leading-relaxed text-[var(--muted)]">{s.desc}</p>
              <span className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[var(--line)] pt-4"><a href="#orcamento-final" className="inline-flex min-h-[44px] items-center gap-2 text-[14px] font-bold uppercase tracking-wide text-[var(--navy)] hover:text-[var(--orange)]">Pedir Orçamento <ArrowRight size={16} /></a></span>
            </article>)}
          </div>
        </section>

        <section id="cozinhas" className="bg-[var(--navy)] text-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-2 lg:py-20">
            <div>
              <p className="font-bold uppercase tracking-[0.16em] text-white">Em destaque</p>
              <h2 className="mt-3 text-[clamp(2rem,4vw,3.4rem)] font-black leading-[1.02]">Cozinhas por Medida em Lisboa</h2>
              <p className="mt-4 text-[16px] leading-relaxed text-white/75">Uma cozinha pensada para a sua casa, para a sua rotina e para o seu orçamento. Desenho à medida, materiais duradouros e montagem cuidada ao milímetro.</p>
              <ul className="mt-6 space-y-3">{["Projeto à medida, sem soluções de catálogo forçadas", "Arrumação inteligente e bancadas à altura certa", "Eletrodomésticos, iluminação e acabamentos coordenados", "Montagem e entrega com a casa limpa"].map(x => <li key={x} className="flex gap-3 text-[15px]"><span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white text-[#C1272D]"><Check size={14} /></span>{x}</li>)}</ul>
              <div className="mt-7 rounded-2xl border border-white/15 bg-white/5 p-5"><p className="text-[12px] font-bold uppercase tracking-wider text-white">Parceria</p><p className="mt-2 text-[20px] font-extrabold">Beira's Design</p><p className="mt-1 text-[14px] text-white/65">Design de cozinhas por medida, em parceria com a Beira's Design — do projeto à montagem final.</p></div>
              <div className="mt-6 flex flex-wrap gap-3"><a href="#orcamento-final" className="rounded-full bg-white px-6 py-3.5 font-bold uppercase tracking-wide text-[#C1272D] hover:bg-gray-100">Pedir Orçamento Grátis</a><a href={WHATS} target="_blank" rel="noopener" className="rounded-full border border-white/25 px-5 py-3.5 font-bold uppercase tracking-wide">Falar no WhatsApp</a></div>
            </div>
            <div className="grid content-start gap-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="rounded-3xl bg-white p-5 text-[#C1272D]"><p className="text-[32px] font-black">À medida</p><p className="mt-1 text-sm text-[var(--muted)]">Cada centímetro aproveitado</p></div>
                <div className="rounded-3xl bg-[#232326] p-5 text-white"><p className="text-[32px] font-black">Sem stress</p><p className="mt-1 text-sm text-white/70">Uma equipa trata de tudo</p></div>
              </div>
              <div className="rounded-3xl bg-[var(--navy-2)] p-6"><p className="text-sm font-bold uppercase tracking-wider text-white/55">O processo</p><ol className="mt-4 space-y-4">{[["Visita e medidas", "Percebemos o espaço e o que precisa."], ["Projeto e materiais", "Proposta clara, com escolhas à vista."], ["Fabrico e montagem", "Execução cuidada e casa protegida."], ["Entrega limpa", "Pronta a usar, sem restos de obra."]].map(([t, d], i) => <li key={t} className="flex gap-4"><span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white font-black text-[var(--navy)]">{i + 1}</span><span><strong className="block">{t}</strong><span className="text-sm text-white/60">{d}</span></span></li>)}</ol></div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="max-w-2xl"><p className="font-bold uppercase tracking-[0.16em] text-[var(--orange)]">Como funciona</p><h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-black leading-tight text-[var(--navy)]">Do primeiro contacto à casa pronta</h2></div>
          <div className="mt-9 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {[[FileText, "Pedido de orçamento grátis", "Conte-nos o que precisa. Resposta rápida, sem compromisso."], [Eye, "Visita e orçamento sem compromisso", "Vemos o espaço, medimos e apresentamos valores claros."], [Hammer, "Obra com uma só equipa", "Coordenamos todos os trabalhos e mantemos tudo em ordem."], [Sparkles, "Entrega pronta a habitar, casa limpa", "Revisão final, limpeza e casa pronta a usar no próprio dia."]].map(([Icon, title, desc]: any, i) => <article key={title} className="relative rounded-3xl bg-white p-6 shadow-sm ring-1 ring-[var(--line)]"><span className="text-[42px] font-black text-[#C1272D]">0{i + 1}</span><span className="absolute right-5 top-6 grid h-11 w-11 place-items-center rounded-xl bg-[var(--navy)] text-white"><Icon size={20} /></span><h3 className="mt-5 pr-8 text-[18px] font-extrabold leading-snug text-[var(--navy)]">{title}</h3><p className="mt-2 text-[14px] leading-relaxed text-[var(--muted)]">{desc}</p></article>)}
          </div>
        </section>

        <section id="obras" className="bg-white py-14 lg:py-20">
          <div className="mx-auto max-w-7xl px-4 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="font-bold uppercase tracking-[0.16em] text-[var(--orange)]">Trabalhos recentes</p><h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-black leading-tight text-[var(--navy)]">Trabalhos Recentemente Efetuados</h2></div><a href="#orcamento-final" className="rounded-full border border-[var(--navy)] px-5 py-3 text-sm font-bold uppercase tracking-wide">Quero uma obra assim →</a></div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {projects.map(p => <article key={p.title + p.place} className="overflow-hidden rounded-3xl border border-[var(--line)] bg-[var(--paper)] shadow-sm">
                <div className="relative flex h-56 items-end overflow-hidden bg-[#232326] p-5 text-white sm:h-64"><img src={p.image} alt={p.alt} width={800} height={600} loading="lazy" decoding="async" className="absolute inset-0 h-full w-full object-cover" /><div className="absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent" aria-hidden="true" /><div className="relative"><span className="rounded-full bg-white/20 px-3 py-1 text-[11px] font-bold">{p.scope}</span></div></div>
                <div className="p-5"><p className="flex items-center gap-2 text-[13px] font-bold text-[var(--orange)]"><MapPin size={14} /> {p.place}</p><h3 className="mt-2 text-[18px] font-extrabold leading-snug">{p.title}</h3><p className="mt-1 text-[14px] text-[var(--muted)]">{p.time}</p><a href="#orcamento-final" className="mt-4 inline-flex items-center gap-2 text-[14px] font-bold uppercase tracking-wide text-[var(--navy)]">Pedir orçamento <ArrowRight size={15} /></a></div>
              </article>)}
            </div>
          </div>
        </section>

        <section id="testemunhos" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-xl">
              <p className="font-bold uppercase tracking-[0.16em] text-[var(--orange)]">Testemunhos</p>
              <h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-black leading-tight text-[var(--navy)]">O que dizem os nossos clientes</h2>
            </div>
            <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-white px-5 py-4 ring-1 ring-[var(--line)]">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[var(--navy)] text-lg font-black text-white">G</span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <strong className="text-[22px] font-black leading-none text-[var(--navy)]">4.6 ★</strong>
                  <span className="flex gap-0.5 text-[#C1272D]" aria-label="5 em 5 estrelas">{[1, 2, 3, 4, 5].map((i) => <Star key={i} size={16} fill="currentColor" />)}</span>
                  <strong className="text-[14px] font-extrabold text-[var(--navy)]">no Google</strong>
                </div>
                <p className="mt-1 text-[12px] font-medium text-[var(--muted)]">Avaliação dos nossos clientes no Google</p>
              </div>
              <a href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-[var(--navy)] px-4 py-2.5 text-[13px] font-bold uppercase tracking-wide text-white hover:bg-[#9E1F25]">Ver avaliações no Google <ArrowUpRight size={15} /></a>
            </div>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {testimonials.map(t => <blockquote key={t.name} className="flex flex-col rounded-3xl border border-[var(--line)] bg-white p-6 shadow-sm"><Quote className="shrink-0 text-[var(--orange)]" size={22} /><div className="mt-3 flex gap-0.5 text-[#C1272D]" aria-label="5 em 5 estrelas">{Array.from({ length: t.stars }).map((_, i) => <Star key={i} size={15} fill="currentColor" />)}</div><p className="mt-3 flex-1 text-[15px] font-semibold leading-relaxed">“{t.text}”</p><footer className="mt-4 border-t border-[var(--line)] pt-3 text-[13px] font-bold text-[var(--muted)]">{t.name} · Avaliação no Google</footer></blockquote>)}
          </div>
          <div className="mt-12 rounded-[28px] bg-white p-6 shadow-sm ring-1 ring-[var(--line)] sm:p-8"><h2 className="text-[clamp(1.6rem,3vw,2.2rem)] font-black leading-tight text-[var(--navy)]">Porquê Escolher o Sr. Faz Tudo em Sintra e Grande Lisboa?</h2><p className="mt-3 max-w-3xl text-[15px] leading-relaxed text-[var(--muted)]">Não somos apenas uma equipa de construção. Somos os parceiros que o ajudam a decidir entre o melhor pavimento para a sua sala ou a melhor configuração para a sua nova cozinha.</p><div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{[[ShieldCheck, "Experiência Comprovada", "20 anos de mercado, sabemos o que funciona e como evitar os problemas comuns de uma obra."], [KeyRound, "Serviço Chave na Mão", "Da remoção dos móveis antigos ao acabamento final, tratamos de tudo."], [Hammer, "Especialistas em Grandes Superfícies", "Especialistas na montagem de cozinhas de todas as marcas: IKEA, Leroy Merlin, Brico Depôt, MaxMat e outras, com acabamento profissional."]].map(([Icon, t, d]: any) => <div key={t} className="rounded-2xl bg-[var(--paper)] p-5"><span className="grid h-11 w-11 place-items-center rounded-xl bg-[var(--navy)] text-white"><Icon size={20} /></span><h3 className="mt-3 font-extrabold">{t}</h3><p className="mt-1 text-[14px] leading-relaxed text-[var(--muted)]">{d}</p></div>)}</div></div>
        </section>

        <section className="mx-auto max-w-4xl px-4 pb-14 sm:px-6 lg:pb-20">
          <div className="text-center"><p className="font-bold uppercase tracking-[0.16em] text-[var(--orange)]">Perguntas frequentes</p><h2 className="mt-3 text-[clamp(1.9rem,4vw,3rem)] font-black text-[var(--navy)]">Dúvidas? Nós esclarecemos.</h2></div>
          <div className="mt-8 space-y-3">{faqs.map((f, i) => <div key={f.q} className="overflow-hidden rounded-2xl border border-[var(--line)] bg-white"><button onClick={() => setOpenFaq(openFaq === i ? -1 : i)} aria-expanded={openFaq === i} className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-bold"><span>{f.q}</span><ChevronDown size={20} className={`shrink-0 transition ${openFaq === i ? "rotate-180" : ""}`} /></button>{openFaq === i && <p className="px-5 pb-5 text-[15px] leading-relaxed text-[var(--muted)]">{f.a}</p>}</div>)}</div>
        </section>

        {/* CONTACTOS + ORÇAMENTO — secção única e compacta */}
        <section id="contactos" className="bg-white py-10 lg:py-14">
          <div id="orcamento-final" className="mx-auto max-w-6xl scroll-mt-24 px-4 sm:px-6">
            <div className="text-center">
              <h2 className="text-[clamp(1.6rem,3.5vw,2.2rem)] font-black leading-tight text-[var(--navy)]">Contactos — Pedir Orçamento Gratuito</h2>
              <p className="mx-auto mt-2 max-w-2xl text-[14px] leading-relaxed text-[var(--muted)]">20 anos de experiência. Resposta rápida, sem compromisso.</p>
            </div>

            <div className="mt-6 grid gap-5 md:grid-cols-3 md:gap-6">
              {/* Info lateral */}
              <div className="space-y-4 md:col-span-1">
                <div>
                  <h3 className="mb-4 text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">Acesso Rápido</h3>
                  <div className="grid grid-cols-4 gap-2.5 sm:gap-3">
                    <a href={WHATS} target="_blank" rel="noopener" aria-label="WhatsApp Sr. Faz Tudo" className="flex h-[68px] flex-col items-center justify-center gap-1 rounded-2xl bg-[#25D366] text-white shadow-sm transition hover:-translate-y-1 hover:brightness-110 hover:shadow-lg">
                      <MessageCircle size={22} /><span className="text-[9px] font-bold uppercase tracking-tighter">WhatsApp</span>
                    </a>
                    <a href={PINTEREST_URL} target="_blank" rel="noopener" aria-label="Pinterest Sr. Faz Tudo" className="flex h-[68px] flex-col items-center justify-center gap-1 rounded-2xl bg-[#E60023] text-white shadow-sm transition hover:-translate-y-1 hover:brightness-110 hover:shadow-lg">
                      <PinterestIcon size={22} /><span className="text-[9px] font-bold uppercase tracking-tighter">Pinterest</span>
                    </a>
                    <a href="tel:351967796776" aria-label="Ligar Sr. Faz Tudo" className="flex h-[68px] flex-col items-center justify-center gap-1 rounded-2xl bg-[#C1272D] text-white shadow-sm transition hover:-translate-y-1 hover:brightness-110 hover:shadow-lg">
                      <Phone size={20} /><span className="text-[9px] font-bold uppercase tracking-tighter">Ligar</span>
                    </a>
                    <a href={`mailto:${EMAIL}`} aria-label="E-mail Sr. Faz Tudo" className="flex h-[68px] flex-col items-center justify-center gap-1 rounded-2xl bg-[#34404E] text-white shadow-sm transition hover:-translate-y-1 hover:brightness-125 hover:shadow-lg">
                      <Mail size={20} /><span className="text-[9px] font-bold uppercase tracking-tighter">E-mail</span>
                    </a>
                  </div>
                </div>

                <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                  <h3 className="mb-4 flex items-center text-[17px] font-bold text-gray-800"><Clock size={18} className="mr-2 text-[#cc0000]" /> Horário</h3>
                  <ul className="space-y-3 text-sm font-medium">
                    <li className="flex justify-between text-gray-600"><span>Segunda a Sexta:</span><span className="font-semibold text-gray-900">09:00 - 19:00</span></li>
                    <li className="flex justify-between text-gray-600"><span>Sábado:</span><span className="font-semibold text-gray-900">09:00 - 13:00</span></li>
                    <li className="mt-2 flex justify-between border-t pt-3 font-bold text-[#cc0000]"><span>Domingo:</span><span>Encerrado</span></li>
                  </ul>
                </div>

                <div>
                  <h3 className="mb-4 text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">Zonas de Atuação</h3>
                  <div className="flex flex-wrap gap-2">
                    {["Sintra","Cascais","Oeiras","Lisboa","Mafra","Fundão"].map(z => <span key={z} className="rounded-full bg-gray-200 px-3 py-1 text-xs font-bold italic text-gray-600">#{z}</span>)}
                  </div>
                </div>
                <div className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                  <h3 className="mb-2 text-[11px] font-black uppercase tracking-[0.2em] text-gray-400">Contactos diretos</h3>
                  <a href={TEL} className="flex items-center gap-2 py-1 text-[15px] font-black text-[var(--navy)]"><Phone size={16} className="text-[var(--orange)]" /> {PHONE}</a>
                  <a href={`mailto:${EMAIL}`} className="flex items-center gap-2 py-1 text-[13px] font-bold text-[var(--navy)] [overflow-wrap:anywhere]"><Mail size={15} className="shrink-0 text-[var(--orange)]" /> <span className="[overflow-wrap:anywhere]">{EMAIL}</span></a>
                  <div className="mt-2 flex flex-wrap gap-2">
                    <a href={WHATS} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3 py-1.5 text-[11px] font-bold text-white hover:brightness-110"><MessageCircle size={13} /> WhatsApp</a>
                    <a href={PINTEREST_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-[#E60023] px-3 py-1.5 text-[11px] font-bold text-white hover:brightness-110"><PinterestIcon size={13} /> Pinterest</a>
                    <a href={INSTAGRAM_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-bold text-white hover:brightness-110" style={{ background: "linear-gradient(45deg,#F58529 0%,#DD2A7B 55%,#8134AF 100%)" }}><Instagram size={13} /> @sr._faz_tudo</a>
                    <a href={FACEBOOK_URL} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] px-3 py-1.5 text-[11px] font-bold text-white hover:brightness-110"><Facebook size={13} /> Sr.faztudo</a>
                  </div>
                </div>
                {apiDown && <p className="text-[13px] font-semibold text-amber-600">O registo online está temporariamente indisponível. Ligue-nos ou envie WhatsApp.</p>}
              </div>

              {/* Formulário */}
              <div className="md:col-span-2">
                <div className="overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-xl">
                  <div className="border-b border-gray-100 bg-gray-50 py-2.5 text-center">
                    <span className="text-[11px] font-black uppercase tracking-[0.4em] text-gray-400">Pedir Orçamento Gratuito</span>
                  </div>
                  <form onSubmit={submit} className="space-y-3 p-4 sm:p-5">
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                      <div className="space-y-1">
                        <label htmlFor="f-name" className="ml-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">Nome</label>
                        <input id="f-name" name="name" type="text" required value={form.name} onChange={set("name")} placeholder="O seu nome" className="w-full rounded-xl border-[1.5px] border-gray-200 bg-[#f9fafb] px-3.5 py-2.5 text-[15px] outline-none transition focus:border-[#cc0000] focus:bg-white focus:shadow-[0_0_0_4px_rgba(204,0,0,0.05)]" />
                      </div>
                      <div className="space-y-1">
                        <label htmlFor="f-email" className="ml-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">E-mail</label>
                        <input id="f-email" name="email" type="email" required value={form.email} onChange={set("email")} placeholder="O seu e-mail" className="w-full rounded-xl border-[1.5px] border-gray-200 bg-[#f9fafb] px-3.5 py-2.5 text-[15px] outline-none transition focus:border-[#cc0000] focus:bg-white focus:shadow-[0_0_0_4px_rgba(204,0,0,0.05)]" />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="f-service" className="ml-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">Serviço Pretendido</label>
                      <div className="relative">
                        <select id="f-service" name="service" required value={form.service} onChange={set("service")} className="w-full cursor-pointer appearance-none rounded-xl border-[1.5px] border-gray-200 bg-[#f9fafb] px-3.5 py-2.5 text-[15px] outline-none transition focus:border-[#cc0000] focus:bg-white focus:shadow-[0_0_0_4px_rgba(204,0,0,0.05)]">
                          <option value="" disabled>Escolha o serviço...</option>
                          {serviceOptions.map(o => <option key={o} value={o}>{o}</option>)}
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-gray-400">
                          <ChevronDown size={16} />
                        </div>
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label htmlFor="f-message" className="ml-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">Sua Mensagem</label>
                      <textarea id="f-message" name="message" rows={3} required value={form.message} onChange={set("message")} placeholder="O que precisa que seja feito? (Ex: Medidas, zona da casa, urgência...)" className="w-full resize-none rounded-xl border-[1.5px] border-gray-200 bg-[#f9fafb] px-3.5 py-2.5 text-[15px] outline-none transition focus:border-[#cc0000] focus:bg-white focus:shadow-[0_0_0_4px_rgba(204,0,0,0.05)]" />
                    </div>

                    <button type="submit" disabled={busy} className="w-full cursor-pointer rounded-xl border-none bg-[#cc0000] py-3 font-extrabold uppercase text-white transition hover:-translate-y-0.5 hover:bg-[#a30000] hover:shadow-[0_10px_20px_rgba(204,0,0,0.2)] disabled:cursor-not-allowed disabled:translate-y-0 disabled:bg-gray-400 disabled:shadow-none">
                      {busy ? "A ENVIAR..." : "Enviar Pedido de Orçamento"}
                    </button>

                    {result && (
                      <div role="status" className={`mt-4 rounded-xl p-4 text-center text-sm font-bold ${result.error ? "border border-red-200 bg-red-100 text-red-700" : "border border-green-200 bg-green-100 text-green-700"}`}>
                        {result.error ? "Erro no envio. Por favor use o WhatsApp direto." : "Pedido enviado com sucesso! Entraremos em contacto em breve."}
                        {result.reloadError && <span className="mt-1 block text-xs font-medium">Aviso ao atualizar a lista: {result.reloadError}</span>}
                      </div>
                    )}
                  </form>
                </div>
              </div>
            </div>
          </div>
        </section>

      </main>

      <footer className="bg-[#1C1C1F] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3 lg:py-14">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-white p-1 shadow-md">
                <img src={logoUrl} alt="Logótipo Sr. Faz Tudo" width={56} height={56} loading="lazy" decoding="async" className="h-full w-full rounded-full object-cover" />
              </span>
              <div>
                <p className="text-[20px] font-black leading-tight">Sr. Faz Tudo</p>
                <p className="text-[13px] font-semibold text-[#E8B4B6]">Faz tudo pelo seu lar!</p>
              </div>
            </div>
            <div className="mt-6 space-y-2.5 text-[14px]">
              <a href={TEL} className="flex items-center gap-2.5 font-bold text-white hover:text-[#F0A3A6]"><Phone size={16} className="shrink-0 text-[#C1272D]" /> {PHONE}</a>
              <a href={`mailto:${EMAIL}`} className="flex items-center gap-2.5 font-semibold text-white/85 hover:text-[#F0A3A6] [overflow-wrap:anywhere]"><Mail size={16} className="shrink-0 text-[#C1272D]" /> <span className="[overflow-wrap:anywhere]">{EMAIL}</span></a>
              <p className="flex items-start gap-2.5 text-white/70"><MapPin size={16} className="mt-0.5 shrink-0 text-[#C1272D]" /> <span>Sintra · Cascais · Oeiras · Lisboa · Mafra · Fundão</span></p>
            </div>
            <div className="mt-6 flex flex-wrap gap-2">
              <a href={TEL} className="rounded-full bg-[#C1272D] px-5 py-2.5 text-[13px] font-bold uppercase tracking-wide text-white hover:bg-[#9E1F25]">Ligar {PHONE}</a>
              <a href="#orcamento-final" className="rounded-full border border-white/25 px-5 py-2.5 text-[13px] font-bold uppercase tracking-wide text-white hover:bg-white/10">Pedir Orçamento</a>
            </div>
            <div className="mt-4 flex flex-wrap gap-2" aria-label="Redes sociais">
              <a href={WHATS} target="_blank" rel="noopener" aria-label="WhatsApp Sr. Faz Tudo" title="WhatsApp" className="inline-flex items-center gap-1.5 rounded-full bg-[#25D366] px-3.5 py-2 text-[12px] font-bold text-white hover:brightness-110"><MessageCircle size={14} /> WhatsApp</a>
              <a href={PINTEREST_URL} target="_blank" rel="noopener" aria-label="Pinterest Sr. Faz Tudo" title="Pinterest" className="inline-flex items-center gap-1.5 rounded-full bg-[#E60023] px-3.5 py-2 text-[12px] font-bold text-white hover:brightness-110"><PinterestIcon size={14} /> Pinterest</a>
              <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram Sr. Faz Tudo" title="Instagram" className="inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[12px] font-bold text-white hover:brightness-110" style={{ background: "linear-gradient(45deg,#F58529 0%,#DD2A7B 55%,#8134AF 100%)" }}><Instagram size={14} /> Instagram</a>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener" aria-label="Facebook Sr. Faz Tudo" title="Facebook" className="inline-flex items-center gap-1.5 rounded-full bg-[#1877F2] px-3.5 py-2 text-[12px] font-bold text-white hover:brightness-110"><Facebook size={14} /> Facebook</a>
              <a href={`mailto:${EMAIL}`} aria-label="E-mail Sr. Faz Tudo" title="E-mail" className="inline-flex items-center gap-1.5 rounded-full bg-[#34404E] px-3.5 py-2 text-[12px] font-bold text-white hover:brightness-125"><Mail size={14} /> E-mail</a>
            </div>
          </div>
          <nav aria-label="Links rápidos">
            <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-white/50">Links rápidos</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] font-semibold">
              <li><a href="#inicio" className="text-white/85 hover:text-white hover:underline decoration-[#C1272D] decoration-2 underline-offset-4">Início</a></li>
              <li><a href="#quem-somos" className="text-white/85 hover:text-white hover:underline decoration-[#C1272D] decoration-2 underline-offset-4">Quem Somos</a></li>
              <li><a href="#servicos" className="text-white/85 hover:text-white hover:underline decoration-[#C1272D] decoration-2 underline-offset-4">O Que Fazemos Por Si</a></li>
              <li><a href="#obras" className="text-white/85 hover:text-white hover:underline decoration-[#C1272D] decoration-2 underline-offset-4">Obras</a></li>
              <li><a href="#testemunhos" className="text-white/85 hover:text-white hover:underline decoration-[#C1272D] decoration-2 underline-offset-4">Testemunhos</a></li>
              <li><a href="#contactos" className="text-white/85 hover:text-white hover:underline decoration-[#C1272D] decoration-2 underline-offset-4">Contactos / Pedir Orçamento</a></li>
            </ul>
          </nav>
          <nav aria-label="Links obrigatórios">
            <h3 className="text-[12px] font-black uppercase tracking-[0.2em] text-white/50">Informações legais</h3>
            <ul className="mt-4 space-y-2.5 text-[15px] font-semibold">
              <li><a href="https://www.livroreclamacoes.pt" target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-white/85 hover:text-white hover:underline decoration-[#C1272D] decoration-2 underline-offset-4">Livro de Reclamações <ArrowUpRight size={14} className="text-[#C1272D]" /></a></li>
              <li><button type="button" onClick={() => setLegalModal("privacidade")} className="text-left text-white/85 hover:text-white hover:underline decoration-[#C1272D] decoration-2 underline-offset-4">Política de Privacidade</button></li>
              <li><button type="button" onClick={() => setLegalModal("termos")} className="text-left text-white/85 hover:text-white hover:underline decoration-[#C1272D] decoration-2 underline-offset-4">Termos e Condições</button></li>
              <li><button type="button" onClick={() => setLegalModal("cookies")} className="text-left text-white/85 hover:text-white hover:underline decoration-[#C1272D] decoration-2 underline-offset-4">Política de Cookies</button></li>
            </ul>
            <p className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-[13px] leading-relaxed text-white/60">Orçamento gratuito e sem compromisso. Resposta rápida por telefone, WhatsApp ou e-mail.</p>
          </nav>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-[12px] text-white/55 sm:px-6 md:flex-row md:text-left">
            <p>© 2004 - 2026 Sr. Faz Tudo | Qualidade e Confiança</p>
            <p className="flex items-center gap-1.5"><span className="inline-block h-2 w-2 rounded-full bg-[#C1272D]" aria-hidden="true" /> Feito em Portugal</p>
          </div>
        </div>
      </footer>

      {legalModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/65 pt-[max(1rem,var(--safe-area-inset-top))] pb-8" role="dialog" aria-modal="true" aria-label={legalModal === "privacidade" ? "Política de Privacidade" : legalModal === "termos" ? "Termos e Condições" : "Política de Cookies"}>
          <div className="flex min-h-full items-center justify-center p-4">
            <div className="w-full max-w-lg rounded-3xl bg-white p-6 text-[var(--ink)] shadow-2xl sm:p-8">
              <div className="flex items-start justify-between gap-4">
                <h2 className="text-[22px] font-black leading-tight text-[var(--navy)]">{legalModal === "privacidade" ? "Política de Privacidade" : legalModal === "termos" ? "Termos e Condições" : "Política de Cookies"}</h2>
                <button type="button" onClick={() => setLegalModal(null)} aria-label="Fechar" className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-[var(--line)] hover:bg-[var(--paper)]"><X size={18} /></button>
              </div>
              {legalModal === "privacidade" && (
                <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-[var(--muted)]">
                  <p>Recolhemos apenas os dados que indicar no formulário de orçamento (nome, e-mail e mensagem) para responder ao seu pedido.</p>
                  <p>Não vendemos nem partilhamos os seus dados com terceiros para fins de marketing. Os dados são utilizados unicamente para prestar o serviço solicitado.</p>
                  <p>Pode pedir a consulta, correção ou eliminação dos seus dados a qualquer momento através de henrique.srfaztudo@gmail.com ou 967 796 776.</p>
                </div>
              )}
              {legalModal === "termos" && (
                <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-[var(--muted)]">
                  <p>Este site apresenta os serviços de remodelação do Sr. Faz Tudo. O pedido de orçamento através do formulário não constitui contrato.</p>
                  <p>Valores, prazos e âmbito da obra são confirmados após visita gratuita e apresentação de orçamento detalhado, sem compromisso.</p>
                  <p>Ao utilizar este site, aceita estas condições. Para dúvidas, contacte-nos por telefone ou e-mail.</p>
                </div>
              )}
              {legalModal === "cookies" && (
                <div className="mt-4 space-y-3 text-[14px] leading-relaxed text-[var(--muted)]">
                  <p>Utilizamos apenas cookies essenciais ao funcionamento do site e, quando aplicável, cookies de medição de audiência de forma anónima.</p>
                  <p>Não utilizamos cookies de publicidade nem vendemos dados de navegação.</p>
                  <p>Pode bloquear ou eliminar cookies nas definições do seu navegador sem perder o acesso ao conteúdo.</p>
                </div>
              )}
              <button type="button" onClick={() => setLegalModal(null)} className="mt-6 w-full rounded-full bg-[#C1272D] py-3 text-sm font-bold uppercase tracking-wide text-white hover:bg-[#9E1F25]">Fechar</button>
            </div>
          </div>
        </div>
      )}

      <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 border-t border-[var(--line)] bg-white shadow-[0_-8px_30px_rgba(0,0,0,.12)] lg:hidden">
        <a href={TEL} className="flex items-center justify-center gap-2 py-4 font-bold uppercase tracking-wide text-[var(--navy)]"><Phone size={18} /> Ligar Agora</a>
        <a href="#orcamento-final" className="flex items-center justify-center gap-2 bg-[var(--orange)] py-4 font-bold uppercase tracking-wide text-white">Pedir Orçamento Grátis</a>
      </div>
      <a href={FLOAT_WHATS} target="_blank" rel="noopener" aria-label="Pedir Orçamento no WhatsApp — Falar no WhatsApp" title="Falar no WhatsApp" className="group fixed bottom-[84px] right-4 z-[70] flex items-center lg:bottom-6 lg:right-6">
        <span className="pointer-events-none mr-2 translate-x-2 whitespace-nowrap rounded-full bg-[#232326] px-3.5 py-2 text-[12px] font-bold text-white opacity-0 shadow-lg transition-all duration-200 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100 group-active:translate-x-0 group-active:opacity-100">Falar no WhatsApp</span>
        <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full bg-[#25D366] text-white shadow-[0_8px_24px_rgba(37,211,102,0.45)] ring-4 ring-white/80 transition hover:scale-105 hover:brightness-110 active:scale-95 sm:h-[60px] sm:w-[60px]">
          <MessageCircle size={28} fill="currentColor" />
        </span>
      </a>
      <div className="h-14 lg:hidden" aria-hidden="true" />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Search, ShoppingCart, ChevronRight, Flame, Zap, Check, Star, ArrowRight } from "lucide-react";
import eclipseLogo from "../assets/eclipse-logo.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pulse Coding — A maior Black das IAs" },
      { name: "description", content: "Créditos Lovable, Claude, ChatGPT, Cursor e mais com até 70% OFF." },
      { property: "og:title", content: "Pulse Coding — A maior Black das IAs" },
      { property: "og:description", content: "Créditos Lovable, Claude, ChatGPT, Cursor e mais com até 70% OFF." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function useCountdown() {
  const [t, setT] = useState(0);
  useEffect(() => {
    const end = Date.now() + 1000 * 60 * 60 * 30;
    const i = setInterval(() => setT(Math.max(0, end - Date.now())), 1000);
    return () => clearInterval(i);
  }, []);
  const s = Math.floor(t / 1000);
  return [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, "0"));
}

const Icon = ({ bg, children }: { bg: string; children: ReactNode }) => (
  <div className={`mx-auto flex h-14 w-14 items-center justify-center rounded-2xl text-2xl font-black shadow-lg ${bg}`}>{children}</div>
);

function SectionHead({ logo, title, sub, badge, badgeCls }: { logo: ReactNode; title: string; sub: string; badge?: string; badgeCls?: string }) {
  return (
    <div className="mb-4 flex items-end justify-between">
      <div className="flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted text-sm">{logo}</div>
        <div>
          <div className="flex items-center gap-2">
            <h2 className="font-bold">{title}</h2>
            {badge && <span className={`glass rounded px-2 py-0.5 text-[10px] font-bold ${badgeCls}`}>{badge}</span>}
          </div>
          <p className="text-xs text-muted-foreground">{sub}</p>
        </div>
      </div>
      <a className="glass flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">Ver todos <ChevronRight className="h-3 w-3" /></a>
    </div>
  );
}

function ProductCard({ icon, qty, unit, price, old, label = "BLACK" }: { icon: ReactNode; qty: string; unit: string; price: string; old?: string; btn?: string; label?: string }) {
  return (
    <div className="glass flex flex-col overflow-hidden rounded-2xl border border-border">
      <div className="relative flex flex-col items-center px-4 pb-5 pt-5">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--blue)_35%,transparent),transparent_70%)]" />
        <div className="relative scale-125 pt-2">{icon}</div>
        <div className="relative mt-5 text-center"><span className="text-4xl font-black">{qty}</span> <span className="text-lg text-muted-foreground">{unit}</span></div>
      </div>
      <div className="flex flex-1 flex-col border-t border-border p-4">
        <div className="text-[10px] font-bold tracking-wider text-primary">⚡ {label}</div>
        <div className="mt-2 text-[10px] text-muted-foreground line-through">{old ?? "R$ 199,90"}</div>
        <div className="flex flex-wrap items-center gap-2"><span className="text-xl font-black">{price}</span><span className="glass rounded bg-teal/25 px-1 text-[10px] font-bold text-teal">-70%</span></div>
        <button className="glass mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue/25 py-2.5 text-sm font-bold text-blue"><ShoppingCart className="h-4 w-4" />Comprar</button>
        <button className="glass mt-2 flex w-full items-center justify-center gap-1 rounded-lg py-2.5 text-xs font-semibold text-foreground">Ver detalhes <ArrowRight className="h-3 w-3" /></button>
      </div>
    </div>
  );
}

function Banner({ cls, glow, accent, btn, icon, title, tag, desc, price }: { cls: string; glow: string; accent: string; btn: string; icon: ReactNode; title: string; tag: string; desc: string; price: string }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-6">
      <div className={`glass flex flex-col items-center gap-5 rounded-2xl border p-5 md:flex-row md:gap-6 ${cls}`}>
        <div className="relative shrink-0">
          <div className={`pointer-events-none absolute -inset-2 rounded-full blur-xl ${glow}`} />
          <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-foreground text-2xl text-background">{icon}</div>
        </div>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2"><b className="text-lg font-extrabold">{title}</b><span className={`rounded-full border border-current px-2.5 py-0.5 text-[10px] font-bold ${accent}`}>{tag}</span></div>
          <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {["Entrega imediata", "Garantia", "Suporte 24h"].map((t) => (
              <span key={t} className="flex items-center gap-1.5 rounded-full border border-border/80 bg-background/25 px-2.5 py-1 text-[10px] text-muted-foreground"><Check className={`h-3 w-3 ${accent}`} />{t}</span>
            ))}
          </div>
        </div>
        <div className="shrink-0 text-right">
          <div className={`text-[10px] font-bold tracking-[0.2em] ${accent}`}>A PARTIR DE</div>
          <div className="text-3xl font-black leading-none">{price}</div>
          <div className="mt-1 text-[10px] text-muted-foreground line-through">R$ 119,90</div>
        </div>
        <button className={`flex shrink-0 items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-black ${btn}`}>Comprar agora <ArrowRight className="h-4 w-4" /></button>
      </div>
      <div className="mt-2 text-right text-[10px] text-muted-foreground">Ver detalhes ›</div>
    </section>
  );
}

function Index() {
  const c = useCountdown();
  const [credits, setCredits] = useState(10000);
  return (
    <div className="min-h-screen pb-20">
      <header className="glass mx-auto mt-3 mb-6 flex max-w-6xl items-center justify-between gap-2 rounded-2xl border border-white/10 px-3 py-3 sm:gap-3 sm:px-4 shadow-lg shadow-black/10 backdrop-blur-xl">
        <a href="/" aria-label="Eclipse — início" className="flex min-w-0 items-center gap-2 sm:gap-2.5"><img src={eclipseLogo.url} alt="Logo Eclipse" className="h-7 sm:h-9 w-auto shrink-0 object-contain" /><span className="truncate text-xs font-extrabold tracking-[0.12em] text-foreground sm:text-sm sm:tracking-[0.18em]">ECLIPSE</span></a>
        <div className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground sm:gap-2">
          <span className="glass flex h-8 w-8 shrink-0 items-center sm:h-9 sm:w-9 justify-center rounded-full"><ShoppingCart className="h-4 w-4" /></span>
          <span className="glass hidden rounded-full px-3 py-2 sm:block">Afiliados</span>
          <span className="glass whitespace-nowrap rounded-full px-2.5 py-2 sm:px-3">Entrar</span>
          <button className="glass whitespace-nowrap rounded-full bg-secondary/25 px-3 py-2 font-bold sm:px-4 text-foreground">Cadastrar</button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4">
        <div className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground">
          <Search className="h-4 w-4" /><span className="flex-1">Buscar créditos, assinaturas e ferramentas de IA...</span>
          <button className="glass flex h-8 w-8 items-center justify-center rounded-full bg-secondary/30 text-foreground"><Search className="h-3 w-3" /></button>
        </div>

        <section className="dash-top glass relative mt-6 overflow-hidden rounded-2xl border border-primary/20 p-6 md:p-10">
          <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 left-1/3 h-56 w-56 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="relative grid items-center gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1.5 text-[10px] font-bold tracking-[0.2em] text-primary">
                <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_hsl(var(--primary))]" />
                CONHEÇA A ECLIPSE
              </div>
              <h1 className="max-w-xl text-4xl font-black leading-[1.08] md:text-6xl">Tecnologia que aproxima você do <span className="font-display italic text-primary">futuro.</span></h1>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground md:text-base">A Eclipse conecta pessoas às possibilidades da inteligência artificial, oferecendo acesso a serviços e ferramentas de IA com uma experiência simples, transparente e centrada no cliente.</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a href="#lovable" className="glass rounded-full border border-primary/30 bg-primary/20 px-7 py-3 text-sm font-black text-foreground transition hover:bg-primary/30">EXPLORAR SERVIÇOS <ArrowRight className="ml-2 inline h-4 w-4" /></a>
                <span className="text-xs text-muted-foreground">Sua jornada com IA começa aqui.</span>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-sm">
              <div className="glass relative overflow-hidden rounded-3xl border border-primary/25 p-5 shadow-2xl">
                <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full border border-primary/20" />
                <div className="absolute -right-6 -top-6 h-28 w-28 rounded-full border border-primary/30" />
                <div className="relative">
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/15 text-2xl font-black text-primary">E</div>
                    <span className="rounded-full border border-primary/20 bg-primary/10 px-3 py-1 text-[9px] font-bold tracking-widest text-primary">ECLIPSE</span>
                  </div>
                  <div className="mt-8">
                    <div className="text-[10px] font-bold tracking-[0.22em] text-muted-foreground">INTELIGÊNCIA ARTIFICIAL</div>
                    <div className="mt-2 text-2xl font-black leading-tight">Mais possibilidades.<br /><span className="text-primary">Menos barreiras.</span></div>
                    <p className="mt-3 text-xs leading-relaxed text-muted-foreground">Soluções de IA pensadas para fazer parte dos seus projetos, ideias e rotina.</p>
                  </div>
                  <div className="mt-7 grid grid-cols-3 gap-2">
                    <div className="rounded-xl border border-border/70 bg-background/30 p-3 text-center"><div className="text-lg">✦</div><div className="mt-1 text-[9px] font-bold">Inovação</div></div>
                    <div className="rounded-xl border border-border/70 bg-background/30 p-3 text-center"><div className="text-lg">◇</div><div className="mt-1 text-[9px] font-bold">Confiança</div></div>
                    <div className="rounded-xl border border-border/70 bg-background/30 p-3 text-center"><div className="text-lg">◎</div><div className="mt-1 text-[9px] font-bold">Cliente</div></div>
                  </div>
                </div>
              </div>
              <div className="absolute -bottom-4 -left-3 rounded-xl border border-primary/20 bg-card/90 px-4 py-3 shadow-xl backdrop-blur"><div className="text-[9px] font-bold tracking-widest text-primary">NOSSO COMPROMISSO</div><div className="mt-1 text-xs font-bold">Garantia e satisfação</div></div>
            </div>
          </div>
          <div className="relative mt-10 grid gap-3 border-t border-border/70 pt-6 sm:grid-cols-3">
            <div className="flex items-start gap-3 rounded-xl bg-background/20 p-3"><span className="text-xl text-primary">✓</span><div><div className="text-xs font-bold">Compromisso com você</div><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">Atendimento atento em cada etapa da sua experiência.</p></div></div>
            <div className="flex items-start gap-3 rounded-xl bg-background/20 p-3"><span className="text-xl text-primary">◇</span><div><div className="text-xs font-bold">Compra com garantia</div><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">Mais tranquilidade e clareza ao contratar nossos serviços.</p></div></div>
            <div className="flex items-start gap-3 rounded-xl bg-background/20 p-3"><span className="text-xl text-primary">✦</span><div><div className="text-xs font-bold">Satisfação em primeiro lugar</div><p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">Buscamos uma experiência positiva do início ao fim.</p></div></div>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-5xl px-4 pt-5">
        <div className="glass rounded-2xl border border-border p-5 md:p-6">
          <div className="mb-5 text-center">
            <h2 className="text-lg font-black md:text-xl">Compre com mais tranquilidade</h2>
            <p className="mt-1 text-xs text-muted-foreground">Uma experiência simples, segura e com suporte.</p>
          </div>
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
            {[
              ["🔒", "Pagamento seguro", "Checkout protegido para sua compra."],
              ["⚡", "Entrega rápida", "Receba em minutos, conforme a oferta."],
              ["✓", "Garantia de entrega", "Garantia para a entrega do pedido."],
              ["💬", "Suporte 24h", "Conte com suporte quando precisar."]
            ].map(([icon, title, desc]) => (
              <div key={title} className="glass rounded-xl border border-border/60 p-4 text-center">
                <div className="mb-2 text-2xl">{icon}</div>
                <div className="text-sm font-bold">{title}</div>
                <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <SectionHead logo={<Flame className="h-4 w-4 text-primary" />} title="Top mais vendidos" sub="Os favoritos da Black Coding" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["1", "text-blue", <Icon bg="bg-foreground text-blue">✦</Icon>, "12", "meses", "R$ 59,90", "bg-blue/30 text-foreground"],
            ["2", "text-lime", <Icon bg="bg-lime/20 text-lime">▶</Icon>, "500", "créditos", "R$ 199,90", "bg-lime/25 text-foreground"],
            ["3", "text-teal", <Icon bg="bg-muted text-foreground">◎</Icon>, "1", "mês", "R$ 49,90", "bg-teal/25 text-foreground"],
            ["4", "text-teal", <Icon bg="bg-muted text-foreground">✕</Icon>, "1", "mês", "R$ 59,90", "bg-teal/25 text-foreground"],
          ].map(([n, col, ic, q, u, p, b]) => (
            <div key={n as string} className="relative">
              <span className={`outline-num absolute -left-2 bottom-6 z-10 font-display text-6xl ${col}`}>{n as string}</span>
              <ProductCard icon={ic} qty={q as string} unit={u as string} price={p as string} btn={b as string} label="TOP" />
            </div>
          ))}
        </div>
      </section>

      <section id="lovable" className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo="♥" title="Lovable" sub="Créditos para criar apps com IA" badge="MAIS VENDIDO" badgeCls="grad-hot text-foreground" />
        <div className="glass grid overflow-hidden rounded-2xl border-t-2 border-pink  md:grid-cols-2">
          <div className="p-8">
            <div className="text-xs text-muted-foreground">Escolha a quantidade de créditos</div>
            <div className="mt-2 flex items-center gap-2"><span className="grad-hot h-7 w-7 rounded" /><span className="text-4xl font-black">{credits.toLocaleString("pt-BR")}</span><span className="text-xs text-muted-foreground">créditos</span></div>
            <input type="range" min={100} max={10000} step={100} value={credits} onChange={(e) => setCredits(+e.target.value)} className="mt-6 w-full accent-pink" />
            <div className="flex justify-between text-[10px] text-muted-foreground"><span>100</span><span>2.500</span><span>5.000</span><span>7.500</span><span>10.000</span></div>
            <div className="mt-4 text-[10px] text-muted-foreground">Arraste para ajustar</div>
          </div>
          <div className="bg-gradient-to-br from-pink/10 to-transparent p-8">
            <span className="glass rounded bg-pink/25 px-2 py-0.5 text-[10px] font-bold text-pink">OFERTA BLACK</span>
            <div className="mt-3 text-xs">Lovable {credits.toLocaleString("pt-BR")} créditos</div>
            <div className="text-3xl font-black text-teal">R$ {(credits * 0.05999).toFixed(2).replace(".", ",")}</div>
            <div className="text-[10px] text-teal">Economize 70%</div>
            <ul className="mt-4 space-y-1 text-xs text-muted-foreground">
              {["Entrega em até 10 minutos", "Créditos direto na sua conta", "Garantia total de entrega"].map((t) => <li key={t} className="flex items-center gap-2"><Check className="h-3 w-3 text-teal" />{t}</li>)}
            </ul>
            <div className="mt-6 flex items-center gap-4"><button className="glass bg-pink/25 flex-1 rounded-lg py-3 text-sm font-bold text-foreground">Comprar agora</button><span className="text-xs">Detalhes ›</span></div>
          </div>
        </div>
        <div className="mt-6 text-[10px] text-muted-foreground">Pacotes</div>
        <div className="mt-2 grid grid-cols-3 gap-3 md:grid-cols-6">
          {["100", "300", "500"].map((q) => (
            <div key={q} className="glass overflow-hidden rounded-xl  opacity-60">
              <div className="relative flex h-24 items-center justify-center bg-muted font-display text-3xl">{q}<span className="absolute inset-x-0 top-1/2 bg-red py-0.5 text-center text-[10px] font-bold">ESGOTADO</span></div>
              <div className="p-2 text-[10px]"><b>{q} créditos</b><div className="text-muted-foreground">Indisponível</div><div className="mt-3 text-center text-muted-foreground">Avise-me</div></div>
            </div>
          ))}
          {[["2000", "R$ 149,90"], ["5000", "R$ 329,90"], ["10.000", "R$ 599,90"]].map(([q, p]) => (
            <div key={q} className="glass overflow-hidden rounded-xl border border-orange ">
              <div className="grad-pack flex h-24 flex-col items-center justify-center"><span className="font-display text-3xl text-primary">{q}</span><span className="text-[10px] font-black">CRÉDITOS</span></div>
              <div className="p-2 text-[10px]"><b>{q} créditos</b><div className="text-muted-foreground line-through">R$ 999,90</div><div className="font-bold text-orange">{p}</div><button className="glass bg-pink/25 mt-2 w-full rounded py-1 font-bold">Comprar</button></div>
            </div>
          ))}
        </div>
      </section>

      <Banner cls="border-teal/30 bg-teal/5" glow="bg-teal/25" accent="text-teal" btn="bg-teal text-background shadow-lg shadow-teal/40" icon="◎" title="ChatGPT Plus" tag="OPENAI" desc="Acesso ao GPT mais avançado, imagens e voz." price="R$ 49,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo={<span className="text-claude">✺</span>} title="Claude" sub="Assinaturas Anthropic" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[["30", "dias", "R$ 79,90"], ["30", "dias Max", "R$ 249,90"], ["25", "dias", "R$ 59,90"], ["50", "dias", "R$ 129,90"]].map(([q, u, p], i) => (
            <ProductCard key={i} icon={<Icon bg="bg-claude text-foreground">✺</Icon>} qty={q!} unit={u!} price={p!} btn="bg-claude/25 text-claude" />
          ))}
        </div>
      </section>

      <Banner cls="border-secondary/40 bg-secondary/10" glow="bg-secondary/25" accent="text-secondary" btn="bg-secondary text-secondary-foreground shadow-lg shadow-secondary/40" icon="◉" title="Discord Nitro" tag="ASSINATURA" desc="Emojis, stickers, uploads maiores e boosts." price="R$ 82,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo={<Zap className="h-4 w-4 text-lime" />} title="Cursor" sub="Planos para programar com IA" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["50", "requests", "R$ 79,90", "bg-lime/25 text-foreground", "border-border from-lime/10", ""],
            ["100", "requests", "R$ 149,90", "bg-cyan/25 text-foreground", "border-cyan from-cyan/10", "POPULAR"],
            ["Ilimitado", "", "R$ 279,90", "bg-pink/25 text-foreground", "border-border from-pink/10", ""],
          ].map(([q, u, p, b, cl, tag]) => (
            <div key={q} className={`glass rounded-xl border-2 bg-gradient-to-b to-card p-5 ${cl}`}>
              <div className="flex justify-between text-[10px] text-muted-foreground"><span>Cursor Pro</span>{tag && <span className="glass rounded bg-cyan/25 px-2 font-bold text-foreground">{tag}</span>}</div>
              <div className="mt-3"><span className="font-display text-4xl">{q}</span> <span className="text-xs text-muted-foreground">{u}</span></div>
              <div className="text-[10px] text-muted-foreground">por mês</div>
              <ul className="mt-4 space-y-1 text-xs text-muted-foreground">{["Modelos premium", "Autocomplete ilimitado", "Suporte prioritário"].map((t) => <li key={t}>• {t}</li>)}</ul>
              <div className="mt-6 text-xl font-black">{p}</div>
              <div className="text-[10px] text-muted-foreground">pagamento único</div>
              <button className={`glass mt-3 w-full rounded-md py-2 text-xs font-bold ${b}`}>Assinar agora</button>
              <div className="mt-2 text-center text-[10px] text-muted-foreground">Ver detalhes</div>
            </div>
          ))}
        </div>
      </section>

      <Banner cls="border-blue/40 bg-blue/15" glow="bg-blue/25" accent="text-blue" btn="bg-blue text-foreground shadow-lg shadow-blue/40" icon="▶" title="Prime Video" tag="STREAMING" desc="Filmes, séries e esportes ao vivo." price="R$ 19,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo="▶" title="Streaming" sub="As melhores plataformas" badge="NOVO" badgeCls="bg-teal text-primary-foreground" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <ProductCard icon={<Icon bg="bg-blue text-foreground">▶</Icon>} qty="1" unit="mês" price="R$ 19,90" btn="bg-blue/25 text-blue" />
          <ProductCard icon={<Icon bg="bg-blue text-foreground">▶</Icon>} qty="6" unit="meses" price="R$ 99,90" btn="bg-blue/25 text-blue" />
          <ProductCard icon={<Icon bg="bg-foreground text-orange">◐</Icon>} qty="1" unit="mês" price="R$ 14,90" btn="bg-orange/25 text-orange" />
          <ProductCard icon={<Icon bg="bg-muted text-teal">≋</Icon>} qty="3" unit="meses" price="R$ 39,90" btn="bg-muted/25 text-muted-foreground" />
        </div>
      </section>

      <Banner cls="border-blue/40 bg-blue/15" glow="bg-blue/25" accent="text-blue" btn="bg-blue text-foreground shadow-lg shadow-blue/40" icon="✦" title="Google AI Pro" tag="GEMINI" desc="Gemini avançado, 2TB de armazenamento e mais." price="R$ 59,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo="▲" title="Antigravity" sub="Créditos de agentes IA" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[["25", "R$ 29,90"], ["50", "R$ 54,90"], ["100", "R$ 99,90"], ["200", "R$ 189,90"]].map(([q, p]) => (
            <ProductCard key={q} icon={<Icon bg="bg-gradient-to-b from-blue/40 to-muted text-cyan">▲</Icon>} qty={q!} unit="créditos" price={p!} btn="border border-blue bg-blue/25 text-blue" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo={<Star className="h-4 w-4" />} title="Manus" sub="Agente autônomo de IA" />
        <div className="grid gap-4 md:grid-cols-3">
          {[["2.000", "créditos", "R$ 89,90"], ["2.000", "créditos Pro", "R$ 119,90"], ["1", "mês", "R$ 99,90"]].map(([q, u, p], i) => (
            <ProductCard key={i} icon={<Icon bg="bg-foreground text-background">⌘</Icon>} qty={q!} unit={u!} price={p!} btn="bg-muted/25 text-foreground" />
          ))}
        </div>
      </section>

      <footer className="mx-auto mt-24 grid max-w-5xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
        <a className="glass rounded-md bg-red/25 py-2 text-center text-xs text-red">YouTube</a>
        <a className="glass rounded-md bg-blue/25 py-2 text-center text-xs text-blue">Telegram</a>
        <a className="glass rounded-md bg-card/25 py-2 text-center text-xs text-muted-foreground">Instagram</a>
        <a className="glass rounded-md bg-card/25 py-2 text-center text-xs text-muted-foreground">TikTok</a>
        <p className="col-span-full mt-8 text-center text-[10px] text-muted-foreground">© 2026 Pulse Coding</p>
      </footer>
    </div>
  );
}

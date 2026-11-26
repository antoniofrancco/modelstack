import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { Search, ShoppingCart, ChevronRight, Flame, Zap, Check, Star, ArrowRight } from "lucide-react";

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
            {badge && <span className={`rounded px-2 py-0.5 text-[10px] font-bold ${badgeCls}`}>{badge}</span>}
          </div>
          <p className="text-xs text-muted-foreground">{sub}</p>
        </div>
      </div>
      <a className="flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">Ver todos <ChevronRight className="h-3 w-3" /></a>
    </div>
  );
}

function ProductCard({ icon, qty, unit, price, old, btn, label = "BLACK" }: { icon: ReactNode; qty: string; unit: string; price: string; old?: string; btn: string; label?: string }) {
  return (
    <div className="rounded-xl border border-border bg-card p-4">
      <div className="mb-2 text-[10px] font-bold text-primary">⚡ {label}</div>
      {icon}
      <div className="mt-3 text-center"><span className="text-2xl font-black">{qty}</span> <span className="text-xs text-muted-foreground">{unit}</span></div>
      <div className="mt-6 text-[10px] text-muted-foreground line-through">{old ?? "R$ 199,90"}</div>
      <div className="flex items-center gap-2"><span className="font-black">{price}</span><span className="rounded bg-teal/20 px-1 text-[10px] font-bold text-teal">-70%</span></div>
      <button className={`mt-3 w-full rounded-md py-2 text-xs font-bold ${btn}`}>Comprar</button>
    </div>
  );
}

function Banner({ cls, btn, icon, title, tag, desc, price }: { cls: string; btn: string; icon: ReactNode; title: string; tag: string; desc: string; price: string }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-6">
      <div className={`flex flex-col items-center gap-4 rounded-2xl border p-5 md:flex-row ${cls}`}>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-foreground text-xl text-background">{icon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2"><b>{title}</b><span className="text-[10px] font-bold opacity-70">{tag}</span></div>
          <p className="text-xs text-muted-foreground">{desc}</p>
          <div className="mt-1 flex gap-3 text-[10px] text-muted-foreground"><span>✓ Entrega imediata</span><span>✓ Garantia</span><span>✓ Suporte 24h</span></div>
        </div>
        <div className="text-right"><div className="text-[10px] text-muted-foreground line-through">R$ 119,90</div><div className="text-xl font-black">{price}</div></div>
        <button className={`flex items-center gap-1 rounded-lg px-6 py-3 text-sm font-bold ${btn}`}>Comprar agora <ArrowRight className="h-4 w-4" /></button>
      </div>
      <div className="mt-2 text-right text-[10px] text-muted-foreground">Ver detalhes ›</div>
    </section>
  );
}

function Index() {
  const c = useCountdown();
  const [credits, setCredits] = useState(10000);
  useEffect(() => {
    const updateEclipseParallax = () => {
      const offset = Math.max(-24, Math.min(24, window.scrollY * -0.025));
      document.documentElement.style.setProperty("--eclipse-parallax", `${offset}px`);
    };

    updateEclipseParallax();
    window.addEventListener("scroll", updateEclipseParallax, { passive: true });
    return () => window.removeEventListener("scroll", updateEclipseParallax);
  }, []);
  return (
    <div className="min-h-screen pb-20">
      <div className="tape h-2" />
      <header className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
        <span className="flex items-center gap-2 text-sm font-bold"><span className="h-5 w-5 rounded bg-muted" />Pulse Coding</span>
        <div className="hidden items-center gap-1 rounded-full bg-card p-1 md:flex">
          {["bg-secondary", "bg-orange", "bg-blue", "bg-teal", "bg-muted", "bg-secondary", "bg-cyan", "bg-primary", "bg-muted"].map((b, i) => <span key={i} className={`h-6 w-6 rounded-full ${b}`} />)}
        </div>
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <ShoppingCart className="h-4 w-4" /><span>Afiliados</span><span>Entrar</span>
          <button className="rounded-md bg-secondary px-4 py-2 font-bold text-secondary-foreground">Cadastrar</button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4">
        <div className="flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm text-muted-foreground">
          <Search className="h-4 w-4" /><span className="flex-1">Buscar créditos, assinaturas e ferramentas de IA...</span>
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-secondary text-secondary-foreground"><Search className="h-3 w-3" /></span>
        </div>

        <section className="dash-top relative mt-6 grid items-center gap-6 overflow-hidden rounded-b-2xl bg-card p-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="text-[10px] font-bold tracking-widest text-primary">BLACK CODING 2026</div>
            <h1 className="mt-2 text-4xl font-black leading-tight md:text-5xl">A maior <span className="font-display text-5xl italic text-primary md:text-6xl">BLACK</span><br />das IAs <span className="text-primary">tá aqui!</span></h1>
            <p className="mt-3 text-xs text-muted-foreground">Até 70% OFF em créditos e assinaturas das melhores ferramentas de IA.</p>
            <div className="mt-4 flex items-center gap-2 text-xs">
              <span className="text-muted-foreground">Termina em:</span>
              {c.map((v, i) => <span key={i} className="rounded border border-primary/40 bg-primary/10 px-2 py-1 font-bold text-primary">{v}</span>)}
            </div>
            <div className="mt-6 flex items-center gap-4">
              <a href="#lovable" className="rounded-lg bg-primary px-8 py-3 text-sm font-black text-primary-foreground glow">VER OFERTAS BLACK</a>
              <span className="flex items-center gap-1 text-xs font-bold">Como funciona <ChevronRight className="h-3 w-3" /></span>
            </div>
            <div className="mt-6 flex gap-6 text-[10px] text-muted-foreground"><span>⭐ +20 mil clientes</span><span>🔒 Pagamento seguro</span><span>⚡ Entrega em minutos</span></div>
          </div>
          <div className="relative h-64">
            <div className="absolute left-0 top-16 w-52 -rotate-6 rounded-xl bg-primary p-4 text-primary-foreground shadow-2xl">
              <div className="font-display text-4xl">70% OFF</div>
              <div className="mt-2 rounded bg-primary-foreground px-2 py-1 text-[10px] font-bold text-primary">CUPOM: BLACK70</div>
              <div className="mt-4 flex justify-between border-t border-dashed border-primary-foreground pt-2 text-[10px] font-bold"><span>VÁLIDO ATÉ 30/11</span><span className="rounded bg-primary-foreground px-2 text-primary">USAR</span></div>
            </div>
            <div className="absolute right-4 top-0 h-60 w-32 rotate-3 rounded-2xl border-4 border-muted bg-background p-2 shadow-2xl">
              <div className="rounded-lg bg-primary p-2 font-display text-lg leading-none text-primary-foreground">BLACK<br />CODING</div>
              <div className="mt-2 space-y-1">{[0, 1, 2].map((i) => <div key={i} className="h-6 rounded bg-muted" />)}</div>
              <div className="mt-2 rounded bg-primary py-1 text-center text-[9px] font-bold text-primary-foreground">COMPRAR</div>
            </div>
          </div>
        </section>
      </div>

      <section className="mx-auto max-w-5xl px-4 py-10">
        <SectionHead logo={<Flame className="h-4 w-4 text-primary" />} title="Top mais vendidos" sub="Os favoritos da Black Coding" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["1", "text-blue", <Icon bg="bg-foreground text-blue">✦</Icon>, "12", "meses", "R$ 59,90", "bg-blue/30 text-foreground"],
            ["2", "text-lime", <Icon bg="bg-lime/20 text-lime">▶</Icon>, "500", "créditos", "R$ 199,90", "bg-lime text-primary-foreground"],
            ["3", "text-teal", <Icon bg="bg-muted text-foreground">◎</Icon>, "1", "mês", "R$ 49,90", "bg-teal/30 text-foreground"],
            ["4", "text-teal", <Icon bg="bg-muted text-foreground">✕</Icon>, "1", "mês", "R$ 59,90", "bg-teal/20 text-foreground"],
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
        <div className="grid overflow-hidden rounded-2xl border-t-2 border-pink bg-card md:grid-cols-2">
          <div className="p-8">
            <div className="text-xs text-muted-foreground">Escolha a quantidade de créditos</div>
            <div className="mt-2 flex items-center gap-2"><span className="grad-hot h-7 w-7 rounded" /><span className="text-4xl font-black">{credits.toLocaleString("pt-BR")}</span><span className="text-xs text-muted-foreground">créditos</span></div>
            <input type="range" min={100} max={10000} step={100} value={credits} onChange={(e) => setCredits(+e.target.value)} className="mt-6 w-full accent-pink" />
            <div className="flex justify-between text-[10px] text-muted-foreground"><span>100</span><span>2.500</span><span>5.000</span><span>7.500</span><span>10.000</span></div>
            <div className="mt-4 text-[10px] text-muted-foreground">Arraste para ajustar</div>
          </div>
          <div className="bg-gradient-to-br from-pink/10 to-transparent p-8">
            <span className="rounded bg-pink/20 px-2 py-0.5 text-[10px] font-bold text-pink">OFERTA BLACK</span>
            <div className="mt-3 text-xs">Lovable {credits.toLocaleString("pt-BR")} créditos</div>
            <div className="text-3xl font-black text-teal">R$ {(credits * 0.05999).toFixed(2).replace(".", ",")}</div>
            <div className="text-[10px] text-teal">Economize 70%</div>
            <ul className="mt-4 space-y-1 text-xs text-muted-foreground">
              {["Entrega em até 10 minutos", "Créditos direto na sua conta", "Garantia total de entrega"].map((t) => <li key={t} className="flex items-center gap-2"><Check className="h-3 w-3 text-teal" />{t}</li>)}
            </ul>
            <div className="mt-6 flex items-center gap-4"><button className="grad-hot flex-1 rounded-lg py-3 text-sm font-bold text-foreground">Comprar agora</button><span className="text-xs">Detalhes ›</span></div>
          </div>
        </div>
        <div className="mt-6 text-[10px] text-muted-foreground">Pacotes</div>
        <div className="mt-2 grid grid-cols-3 gap-3 md:grid-cols-6">
          {["100", "300", "500"].map((q) => (
            <div key={q} className="overflow-hidden rounded-xl bg-card opacity-60">
              <div className="relative flex h-24 items-center justify-center bg-muted font-display text-3xl">{q}<span className="absolute inset-x-0 top-1/2 bg-red py-0.5 text-center text-[10px] font-bold">ESGOTADO</span></div>
              <div className="p-2 text-[10px]"><b>{q} créditos</b><div className="text-muted-foreground">Indisponível</div><div className="mt-3 text-center text-muted-foreground">Avise-me</div></div>
            </div>
          ))}
          {[["2000", "R$ 149,90"], ["5000", "R$ 329,90"], ["10.000", "R$ 599,90"]].map(([q, p]) => (
            <div key={q} className="overflow-hidden rounded-xl border border-orange bg-card">
              <div className="grad-pack flex h-24 flex-col items-center justify-center"><span className="font-display text-3xl text-primary">{q}</span><span className="text-[10px] font-black">CRÉDITOS</span></div>
              <div className="p-2 text-[10px]"><b>{q} créditos</b><div className="text-muted-foreground line-through">R$ 999,90</div><div className="font-bold text-orange">{p}</div><button className="grad-hot mt-2 w-full rounded py-1 font-bold">Comprar</button></div>
            </div>
          ))}
        </div>
      </section>

      <Banner cls="border-teal/30 bg-teal/5" btn="bg-teal text-primary-foreground" icon="◎" title="ChatGPT Plus" tag="OPENAI" desc="Acesso ao GPT mais avançado, imagens e voz." price="R$ 49,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo={<span className="text-claude">✺</span>} title="Claude" sub="Assinaturas Anthropic" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[["30", "dias", "R$ 79,90"], ["30", "dias Max", "R$ 249,90"], ["25", "dias", "R$ 59,90"], ["50", "dias", "R$ 129,90"]].map(([q, u, p], i) => (
            <ProductCard key={i} icon={<Icon bg="bg-claude text-foreground">✺</Icon>} qty={q!} unit={u!} price={p!} btn="bg-claude/20 text-claude" />
          ))}
        </div>
      </section>

      <Banner cls="border-secondary/40 bg-secondary/10" btn="bg-secondary text-secondary-foreground" icon="◉" title="Discord Nitro" tag="ASSINATURA" desc="Emojis, stickers, uploads maiores e boosts." price="R$ 82,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo={<Zap className="h-4 w-4 text-lime" />} title="Cursor" sub="Planos para programar com IA" />
        <div className="grid gap-4 md:grid-cols-3">
          {[
            ["50", "requests", "R$ 79,90", "bg-lime text-primary-foreground", "border-border from-lime/10", ""],
            ["100", "requests", "R$ 149,90", "bg-cyan text-primary-foreground", "border-cyan from-cyan/10", "POPULAR"],
            ["Ilimitado", "", "R$ 279,90", "bg-pink text-foreground", "border-border from-pink/10", ""],
          ].map(([q, u, p, b, cl, tag]) => (
            <div key={q} className={`rounded-xl border-2 bg-gradient-to-b to-card p-5 ${cl}`}>
              <div className="flex justify-between text-[10px] text-muted-foreground"><span>Cursor Pro</span>{tag && <span className="rounded bg-cyan px-2 font-bold text-primary-foreground">{tag}</span>}</div>
              <div className="mt-3"><span className="font-display text-4xl">{q}</span> <span className="text-xs text-muted-foreground">{u}</span></div>
              <div className="text-[10px] text-muted-foreground">por mês</div>
              <ul className="mt-4 space-y-1 text-xs text-muted-foreground">{["Modelos premium", "Autocomplete ilimitado", "Suporte prioritário"].map((t) => <li key={t}>• {t}</li>)}</ul>
              <div className="mt-6 text-xl font-black">{p}</div>
              <div className="text-[10px] text-muted-foreground">pagamento único</div>
              <button className={`mt-3 w-full rounded-md py-2 text-xs font-bold ${b}`}>Assinar agora</button>
              <div className="mt-2 text-center text-[10px] text-muted-foreground">Ver detalhes</div>
            </div>
          ))}
        </div>
      </section>

      <Banner cls="border-blue/40 bg-blue/15" btn="bg-blue text-foreground" icon="▶" title="Prime Video" tag="STREAMING" desc="Filmes, séries e esportes ao vivo." price="R$ 19,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo="▶" title="Streaming" sub="As melhores plataformas" badge="NOVO" badgeCls="bg-teal text-primary-foreground" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <ProductCard icon={<Icon bg="bg-blue text-foreground">▶</Icon>} qty="1" unit="mês" price="R$ 19,90" btn="bg-blue/20 text-blue" />
          <ProductCard icon={<Icon bg="bg-blue text-foreground">▶</Icon>} qty="6" unit="meses" price="R$ 99,90" btn="bg-blue/20 text-blue" />
          <ProductCard icon={<Icon bg="bg-foreground text-orange">◐</Icon>} qty="1" unit="mês" price="R$ 14,90" btn="bg-orange/20 text-orange" />
          <ProductCard icon={<Icon bg="bg-muted text-teal">≋</Icon>} qty="3" unit="meses" price="R$ 39,90" btn="bg-muted text-muted-foreground" />
        </div>
      </section>

      <Banner cls="border-blue/40 bg-blue/15" btn="bg-blue text-foreground" icon="✦" title="Google AI Pro" tag="GEMINI" desc="Gemini avançado, 2TB de armazenamento e mais." price="R$ 59,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo="▲" title="Antigravity" sub="Créditos de agentes IA" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[["25", "R$ 29,90"], ["50", "R$ 54,90"], ["100", "R$ 99,90"], ["200", "R$ 189,90"]].map(([q, p]) => (
            <ProductCard key={q} icon={<Icon bg="bg-gradient-to-b from-blue/40 to-muted text-cyan">▲</Icon>} qty={q!} unit="créditos" price={p!} btn="border border-blue bg-blue/10 text-blue" />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo={<Star className="h-4 w-4" />} title="Manus" sub="Agente autônomo de IA" />
        <div className="grid gap-4 md:grid-cols-3">
          {[["2.000", "créditos", "R$ 89,90"], ["2.000", "créditos Pro", "R$ 119,90"], ["1", "mês", "R$ 99,90"]].map(([q, u, p], i) => (
            <ProductCard key={i} icon={<Icon bg="bg-foreground text-background">⌘</Icon>} qty={q!} unit={u!} price={p!} btn="bg-muted text-foreground" />
          ))}
        </div>
      </section>

      <footer className="mx-auto mt-24 grid max-w-5xl grid-cols-2 gap-4 px-4 md:grid-cols-4">
        <a className="rounded-md bg-red/20 py-2 text-center text-xs text-red">YouTube</a>
        <a className="rounded-md bg-blue/20 py-2 text-center text-xs text-blue">Telegram</a>
        <a className="rounded-md bg-card py-2 text-center text-xs text-muted-foreground">Instagram</a>
        <a className="rounded-md bg-card py-2 text-center text-xs text-muted-foreground">TikTok</a>
        <p className="col-span-full mt-8 text-center text-[10px] text-muted-foreground">© 2026 Pulse Coding</p>
      </footer>
    </div>
  );
}

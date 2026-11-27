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
            {badge && <span className={`glass rounded px-2 py-0.5 text-[10px] font-bold ${badgeCls}`}>{badge}</span>}
          </div>
          <p className="text-xs text-muted-foreground">{sub}</p>
        </div>
      </div>
      <a className="glass flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">Ver todos <ChevronRight className="h-3 w-3" /></a>
    </div>
  );
}

function ProductCard({ icon, qty, unit, price, old, btn, label = "BLACK" }: { icon: ReactNode; qty: string; unit: string; price: string; old?: string; btn: string; label?: string }) {
  return (
    <div className="glass rounded-xl border border-border  p-4">
      <div className="mb-2 text-[10px] font-bold text-primary">⚡ {label}</div>
      {icon}
      <div className="mt-3 text-center"><span className="text-2xl font-black">{qty}</span> <span className="text-xs text-muted-foreground">{unit}</span></div>
      <div className="mt-6 text-[10px] text-muted-foreground line-through">{old ?? "R$ 199,90"}</div>
      <div className="flex items-center gap-2"><span className="font-black">{price}</span><span className="glass rounded bg-teal/25 px-1 text-[10px] font-bold text-teal">-70%</span></div>
      <button className={`glass mt-3 w-full rounded-md py-2 text-xs font-bold ${btn}`}>Comprar</button>
    </div>
  );
}

function Banner({ cls, btn, icon, title, tag, desc, price }: { cls: string; btn: string; icon: ReactNode; title: string; tag: string; desc: string; price: string }) {
  return (
    <section className="mx-auto max-w-5xl px-4 py-6">
      <div className={`glass flex flex-col items-center gap-4 rounded-2xl border p-5 md:flex-row ${cls}`}>
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-foreground text-xl text-background">{icon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2"><b>{title}</b><span className="text-[10px] font-bold opacity-70">{tag}</span></div>
          <p className="text-xs text-muted-foreground">{desc}</p>
          <div className="mt-1 flex gap-3 text-[10px] text-muted-foreground"><span>✓ Entrega imediata</span><span>✓ Garantia</span><span>✓ Suporte 24h</span></div>
        </div>
        <div className="text-right"><div className="text-[10px] text-muted-foreground line-through">R$ 119,90</div><div className="text-xl font-black">{price}</div></div>
        <button className={`glass flex items-center gap-1 rounded-lg px-6 py-3 text-sm font-bold ${btn}`}>Comprar agora <ArrowRight className="h-4 w-4" /></button>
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
      <div className="tape h-2" />
      <header className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3">
        <span className="glass flex items-center gap-2 rounded-full py-1.5 pl-2 pr-4 text-sm font-bold"><span className="h-5 w-5 rounded-full bg-primary/45" />Eclipse</span>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="glass flex h-9 w-9 items-center justify-center rounded-full"><ShoppingCart className="h-4 w-4" /></span>
          <span className="glass hidden rounded-full px-3 py-2 sm:block">Afiliados</span>
          <span className="glass rounded-full px-3 py-2">Entrar</span>
          <button className="glass rounded-full bg-secondary/25 px-4 py-2 font-bold text-foreground">Cadastrar</button>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-4">
        <div className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm text-muted-foreground">
          <Search className="h-4 w-4" /><span className="flex-1">Buscar créditos, assinaturas e ferramentas de IA...</span>
          <button className="glass flex h-8 w-8 items-center justify-center rounded-full bg-secondary/30 text-foreground"><Search className="h-3 w-3" /></button>
        </div>

        <section className="dash-top glass relative mt-6 grid items-center gap-6 overflow-hidden rounded-b-2xl p-8 md:grid-cols-[1.2fr_1fr]">
          <div>
            <div className="text-[10px] font-bold tracking-widest text-primary">BLACK CODING 2026</div>
            <h1 className="mt-2 text-4xl font-black leading-tight md:text-5xl">A maior <span className="font-display text-5xl italic text-primary md:text-6xl">BLACK</span><br />das IAs <span className="text-primary">tá aqui!</span></h1>
            <p className="mt-3 text-xs text-muted-foreground">Até 70% OFF em créditos e assinaturas das melhores ferramentas de IA.</p>
            <div className="mt-4 flex items-center gap-2 text-xs">
              <span className="text-muted-foreground">Termina em:</span>
              {c.map((v, i) => <span key={i} className="glass rounded border border-primary/40 bg-primary/25 px-2 py-1 font-bold text-primary">{v}</span>)}
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href="#lovable" className="glass rounded-full bg-primary/25 px-8 py-3 text-sm font-black text-foreground">VER OFERTAS BLACK</a>
              <span className="glass flex items-center gap-1 rounded-full px-4 py-3 text-xs font-bold">Como funciona <ChevronRight className="h-3 w-3" /></span>
            </div>
            <div className="glass mt-6 rounded-xl border border-primary/20 p-4">
              <div className="mb-2 flex items-center gap-2"><span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary/20 font-black text-primary">E</span><span className="text-xs font-black tracking-wide">ECLIPSE</span></div>
              <p className="text-xs leading-relaxed text-muted-foreground">Na Eclipse, reunimos serviços e ferramentas de inteligência artificial em um só lugar, com foco em uma experiência simples, entrega confiável e satisfação de cada cliente.</p>
              <div className="mt-3 flex flex-wrap gap-2 text-[10px] font-medium"><span className="glass rounded-full px-3 py-1.5">✓ Compra com garantia</span><span className="glass rounded-full px-3 py-1.5">🔒 Segurança na compra</span><span className="glass rounded-full px-3 py-1.5">💬 Atendimento ao cliente</span></div>
            </div>
          </div>
          <div className="relative h-64">
            <div className="glass absolute left-0 top-16 w-56 -rotate-6 rounded-xl bg-primary/25 p-4 shadow-2xl">
              <div className="font-display text-3xl whitespace-nowrap text-primary">70% OFF</div>
              <div className="glass mt-2 rounded bg-primary/30 px-2 py-1 text-[10px] font-bold text-primary">CUPOM: BLACK70</div>
              <div className="mt-4 flex justify-between border-t border-dashed border-primary/40 pt-2 text-[10px] font-bold text-primary"><span>VÁLIDO ATÉ 30/11</span><span className="glass rounded bg-primary/30 px-2 text-primary">USAR</span></div>
            </div>
            <div className="glass absolute right-4 top-0 h-60 w-32 rotate-3 rounded-2xl bg-card/25 p-2 shadow-2xl">
              <div className="glass rounded-lg bg-primary/30 p-2 font-display text-lg leading-none text-primary">BLACK<br />CODING</div>
              <div className="mt-2 space-y-1">{[0, 1, 2].map((i) => <div key={i} className="glass h-6 rounded bg-muted/30" />)}</div>
              <div className="glass mt-2 rounded bg-primary/30 py-1 text-center text-[9px] font-bold text-primary">COMPRAR</div>
            </div>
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

      <Banner cls="border-teal/30 bg-teal/5" btn="bg-teal/25 text-foreground" icon="◎" title="ChatGPT Plus" tag="OPENAI" desc="Acesso ao GPT mais avançado, imagens e voz." price="R$ 49,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo={<span className="text-claude">✺</span>} title="Claude" sub="Assinaturas Anthropic" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[["30", "dias", "R$ 79,90"], ["30", "dias Max", "R$ 249,90"], ["25", "dias", "R$ 59,90"], ["50", "dias", "R$ 129,90"]].map(([q, u, p], i) => (
            <ProductCard key={i} icon={<Icon bg="bg-claude text-foreground">✺</Icon>} qty={q!} unit={u!} price={p!} btn="bg-claude/25 text-claude" />
          ))}
        </div>
      </section>

      <Banner cls="border-secondary/40 bg-secondary/10" btn="bg-secondary/25 text-foreground" icon="◉" title="Discord Nitro" tag="ASSINATURA" desc="Emojis, stickers, uploads maiores e boosts." price="R$ 82,90" />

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

      <Banner cls="border-blue/40 bg-blue/15" btn="bg-blue/25 text-foreground" icon="▶" title="Prime Video" tag="STREAMING" desc="Filmes, séries e esportes ao vivo." price="R$ 19,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo="▶" title="Streaming" sub="As melhores plataformas" badge="NOVO" badgeCls="bg-teal text-primary-foreground" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <ProductCard icon={<Icon bg="bg-blue text-foreground">▶</Icon>} qty="1" unit="mês" price="R$ 19,90" btn="bg-blue/25 text-blue" />
          <ProductCard icon={<Icon bg="bg-blue text-foreground">▶</Icon>} qty="6" unit="meses" price="R$ 99,90" btn="bg-blue/25 text-blue" />
          <ProductCard icon={<Icon bg="bg-foreground text-orange">◐</Icon>} qty="1" unit="mês" price="R$ 14,90" btn="bg-orange/25 text-orange" />
          <ProductCard icon={<Icon bg="bg-muted text-teal">≋</Icon>} qty="3" unit="meses" price="R$ 39,90" btn="bg-muted/25 text-muted-foreground" />
        </div>
      </section>

      <Banner cls="border-blue/40 bg-blue/15" btn="bg-blue/25 text-foreground" icon="✦" title="Google AI Pro" tag="GEMINI" desc="Gemini avançado, 2TB de armazenamento e mais." price="R$ 59,90" />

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

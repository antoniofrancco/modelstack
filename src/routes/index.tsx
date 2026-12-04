import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useId, type ReactNode } from "react";
import { Search, ShoppingCart, ChevronRight, Flame, Zap, Check, Star, ArrowRight, Home, Puzzle } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Eclipse — A maior Black das IAs" },
      { name: "description", content: "Créditos Lovable, Claude, ChatGPT, Cursor e mais com até 70% OFF." },
      { property: "og:title", content: "Eclipse — A maior Black das IAs" },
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

function SectionHead({ logo, title, sub, badge, badgeCls, href }: { logo: ReactNode; title: string; sub: string; badge?: string; badgeCls?: string; href?: string }) {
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
      <a href={href} className="glass flex items-center gap-1 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">Ver todos <ChevronRight className="h-3 w-3" /></a>
    </div>
  );
}

function ProductCard({ icon, qty, unit, price, old, label = "BLACK" }: { icon: ReactNode; qty: string; unit: string; price: string; old?: string; btn?: string; label?: string }) {
  return (
    <div className="glass flex flex-col overflow-hidden rounded-2xl border border-border max-md:h-full">
      <div className="relative flex flex-col items-center px-4 pb-5 pt-5 max-md:min-h-[176px]">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--blue)_35%,transparent),transparent_70%)]" />
        <div className="relative scale-125 pt-2">{icon}</div>
        <div className="relative mt-5 text-center max-md:flex max-md:min-h-[64px] max-md:flex-col max-md:items-center max-md:justify-center max-md:leading-tight"><span className="text-4xl font-black">{qty}</span> <span className="text-lg text-muted-foreground">{unit}</span></div>
      </div>
      <div className="flex flex-1 flex-col border-t border-border p-4">
        <div className="text-[10px] font-bold tracking-wider text-primary">⚡ {label}</div>
        <div className="mt-2 text-[10px] text-muted-foreground line-through">{old ?? "R$ 199,90"}</div>
        <div className="flex flex-wrap items-center gap-2 max-md:min-h-[64px] max-md:content-start max-md:gap-1"><span className="text-xl font-black max-md:whitespace-nowrap">{price}</span><span className="glass rounded bg-teal/25 px-1 text-[10px] font-bold text-teal">-70%</span></div>
        <button className="glass mt-4 flex w-full items-center justify-center gap-2 rounded-lg bg-blue/25 py-2.5 text-sm font-bold text-blue max-md:mt-auto max-md:h-11 max-md:shrink-0 max-md:gap-1"><ShoppingCart className="h-4 w-4" />Comprar</button>
        <button className="glass mt-2 flex w-full items-center justify-center gap-1 rounded-lg py-2.5 text-xs font-semibold text-foreground max-md:h-10 max-md:shrink-0 max-md:whitespace-nowrap">Ver detalhes <ArrowRight className="h-3 w-3" /></button>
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
          <div className={`relative flex h-14 w-14 items-center justify-center rounded-2xl text-2xl ${(title === "ChatGPT Plus" || title === "Google AI Pro" || title === "Prime Video") ? "bg-transparent text-black" : "bg-foreground text-background"}`}>{icon}</div>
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

function ClaudeMark({ className = "h-14 w-14" }: { className?: string }) {
  const gradientId = `claude-tile-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return <svg role="img" aria-label="Claude" viewBox="0 0 608 608" className={className + " block shrink-0"}><defs><linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e9b6a4"/><stop offset="1" stopColor="#d47756"/></linearGradient></defs><rect width="608" height="608" rx="138" fill={`url(#${gradientId})`}/><path fill="#fff8f4" transform="translate(-236 -372)" d="M421 474L435 455 449 453 461 456 469 466 535 606 542 624 546 620 557 486 564 470 578 460 590 467 597 479 573 610 579 610 653 517 670 503 688 503 703 524 697 545 623 649 627 651 742 628 756 634 760 643 755 656 610 690 739 699 756 710 762 723 738 740 610 710 609 714 712 808 715 819 708 828 700 825 609 752 607 757 659 836 662 854 651 863 636 861 563 749 560 750 548 884 543 891 529 897 518 890 512 875 539 736 534 736 441 858 432 864 417 857 417 845 514 723 510 721 395 794 374 799 365 790 367 775 493 700 494 693 330 685 319 672 319 666 329 659 495 671 495 667 365 574 354 562 353 550 364 537 381 538 490 618 493 615 427 498Z"/></svg>;
}

function AntigravityMark({ className = "h-14 w-14" }: { className?: string }) {
  return <img alt="Antigravity" src="data:image/webp;base64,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" className={className + " block shrink-0 object-contain"} />;
}

function PrimeMark() {
  return <img alt="Prime Video" src="data:image/webp;base64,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" className="block h-14 w-14 shrink-0 object-contain" />;
}

function GeminiMark({ className = "h-14 w-14" }: { className?: string }) {
  return <img alt="Gemini" src="data:image/webp;base64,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" className={className + " block shrink-0 object-contain"} />;
}

function ChatGPTMark({ className = "h-14 w-14" }: { className?: string }) {
  const gradientId = `chatgpt-tile-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return <svg role="img" aria-label="ChatGPT" viewBox="0 0 608 608" className={className + " block shrink-0"}><defs><linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1"><stop stopColor="#808080"/><stop offset=".8" stopColor="#050505"/><stop offset="1" stopColor="#000"/></linearGradient></defs><rect x="3" y="3" width="602" height="602" rx="138" fill={`url(#${gradientId})`} stroke="#888" strokeWidth="6"/><path fill="#fff" transform="translate(124 124) scale(15)" d="M22.3 9.8a5.9 5.9 0 0 0-.5-4.8 6 6 0 0 0-6.5-2.9A5.9 5.9 0 0 0 10.9 0a6 6 0 0 0-5.7 4.2A5.9 5.9 0 0 0 1.3 7a6 6 0 0 0 .7 7.1 5.9 5.9 0 0 0 .5 4.8 6 6 0 0 0 6.5 2.9 5.9 5.9 0 0 0 4.4 2.2 6 6 0 0 0 5.7-4.2 5.9 5.9 0 0 0 3.9-2.8 6 6 0 0 0-.7-7.2zM13.4 22.4a4.4 4.4 0 0 1-2.8-1l.1-.1 4.7-2.7a.8.8 0 0 0 .4-.7v-6.6l2 1.2v5.5a4.4 4.4 0 0 1-4.4 4.4zM3.9 18.1a4.4 4.4 0 0 1-.5-2.9l.1.1 4.7 2.7a.8.8 0 0 0 .8 0l5.7-3.3V17l-4.8 2.8a4.4 4.4 0 0 1-6-1.7zM2.7 7.8a4.4 4.4 0 0 1 2.3-1.9v5.5a.8.8 0 0 0 .4.7l5.7 3.3-2 1.2-4.8-2.8a4.4 4.4 0 0 1-1.6-6zm16.2 4.1-5.7-3.3 2-1.2 4.8 2.8a4.4 4.4 0 0 1-.7 7.9v-5.5a.8.8 0 0 0-.4-.7zm2-3.1-.1-.1-4.7-2.7a.8.8 0 0 0-.8 0L9.6 9.3V7l4.8-2.8a4.4 4.4 0 0 1 6.5 4.6zM8.5 12.7l-2-1.2V6a4.4 4.4 0 0 1 7.2-3.4l-.1.1-4.7 2.7a.8.8 0 0 0-.4.7zm1.1-2.1L12 9.2l2.4 1.4v2.8L12 14.8l-2.4-1.4z"/></svg>;
}

function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
      <style>{`@keyframes eclipse-whatsapp-float { 0%,100% { transform: translate3d(0,0,0); } 50% { transform: translate3d(0,-6px,0); } } .eclipse-whatsapp-float { animation: eclipse-whatsapp-float 5s cubic-bezier(.45,0,.55,1) infinite; will-change: transform; } @media (prefers-reduced-motion: reduce) { .eclipse-whatsapp-float { animation: none; } }`}</style>
      <a href="#" onClick={(e) => e.preventDefault()} aria-label="WhatsApp" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--whatsapp-x", `${(event.clientX - rect.left) / rect.width * 100}%`); event.currentTarget.style.setProperty("--whatsapp-y", `${(event.clientY - rect.top) / rect.height * 100}%`); }}
        className="eclipse-whatsapp-float group relative isolate flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-[#17191e]/90 shadow-lg backdrop-blur-xl transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-16 sm:w-16">
        <svg viewBox="0 0 24 24" aria-hidden="true" className="relative h-8 w-8 text-[#85888c] transition-colors duration-500 group-hover:text-[#e5e7eb] group-focus-visible:text-[#e5e7eb]"><path fill="currentColor" d="M12 1a11 11 0 0 0-9.5 16.5L1 23l5.7-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.7 16.7l-.4-.2-3 .8.8-2.9-.2-.4A9 9 0 0 1 12 3Z"/><path fill="currentColor" d="M8.1 6.7c-.4 0-.8.1-1.1.5-.5.5-.8 1.2-.8 2 0 1.5 1.1 3.1 2.6 4.6 1.6 1.6 3.5 2.8 5.3 3.1 1.1.2 2.5-.5 2.9-1.4.2-.5.2-1 .1-1.2-.2-.2-2.2-1.2-2.5-1.3-.4-.1-.6 0-.8.3l-.9 1c-.2.2-.4.2-.7.1-1.6-.7-2.9-1.8-3.7-3.4-.1-.3 0-.5.2-.7l.6-.7c.2-.3.3-.5.1-.8l-.9-2c-.1-.2-.2-.3-.4-.3Z"/></svg><span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ background: "radial-gradient(circle at var(--whatsapp-x, 50%) var(--whatsapp-y, 50%), rgba(255,255,255,0.32), transparent 65%)" }} />
      </a>
    </div>
  );
}

function DesktopDock() {
  const [active, setActive] = useState<number | null>(null);
  const items = [
    { name: "Início", href: "#inicio", icon: <Home className="h-5 w-5" /> },
    { name: "Serviços", href: "#servicos", icon: <Puzzle className="h-5 w-5" /> },
    { name: "Gemini", href: "#gemini", icon: <GeminiMark className="h-full w-full" /> },
    { name: "Claude", href: "#claude", icon: <ClaudeMark className="h-full w-full" /> },
    { name: "ChatGPT", href: "#chatgpt", icon: <ChatGPTMark className="h-full w-full" /> },
    { name: "Antigravity", href: "#antigravity", icon: <AntigravityMark className="h-full w-full" /> },
    { name: "Prime Video", href: "#prime", icon: <PrimeMark /> },
  ];
  return (
    <nav aria-label="Navegação de serviços" className="eclipse-desktop-dock hidden items-center gap-2 rounded-2xl border border-white/15 bg-black/35 px-2 py-1.5 backdrop-blur-xl" onMouseLeave={() => setActive(null)}>
      {items.map((item, i) => {
        const distance = active === null ? 99 : Math.abs(active - i);
        return <a key={item.name} href={item.href} aria-label={item.name} onMouseEnter={() => setActive(i)} onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--dock-x", `${(event.clientX - rect.left) / rect.width * 100}%`); event.currentTarget.style.setProperty("--dock-y", `${(event.clientY - rect.top) / rect.height * 100}%`); }} onFocus={() => setActive(i)} onBlur={() => setActive(null)} className="group relative flex h-9 w-9 shrink-0 items-center justify-center rounded-full outline-none focus-visible:ring-2 focus-visible:ring-primary">
          <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-white/15 bg-white/5 text-muted-foreground transition-[transform,filter,box-shadow] duration-200 ease-out group-hover:brightness-125 group-hover:saturate-150 group-hover:shadow-[0_0_12px_rgba(255,255,255,0.18)] motion-reduce:transform-none [&>img]:!h-full [&>img]:!w-full" style={{ transform: distance === 0 ? "translateY(-5px) scale(1.48)" : distance === 1 ? "translateY(-2px) scale(1.12)" : "none", zIndex: distance === 0 ? 2 : 1 }}>{item.icon}<span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-full opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ background: "radial-gradient(circle at var(--dock-x, 50%) var(--dock-y, 50%), rgba(255,255,255,0.32), transparent 65%)" }} /></span>
          <span className="pointer-events-none absolute left-1/2 top-full z-30 mt-3 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/15 bg-black/90 px-2 py-1 text-[11px] text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">{item.name}</span>
        </a>;
      })}
    </nav>
  );
}

function Index() {
  const c = useCountdown();
  const [credits, setCredits] = useState(10000);
  return (
    <div className="min-h-screen pb-20">
      <style>{`@media (min-width: 1024px) and (hover: hover) and (pointer: fine) { html { font-size: 125%; } .eclipse-desktop-dock { display: flex; } }`}</style>
      <header id="inicio" className="glass relative z-40 mx-auto mt-3 mb-6 flex max-w-6xl items-center justify-between gap-2 rounded-2xl border border-white/10 px-3 py-3 sm:gap-3 sm:px-4 shadow-lg shadow-black/10 backdrop-blur-xl">
        <a href="/" aria-label="Eclipse — início" className="flex min-w-0 items-center gap-2 sm:gap-2.5"><img src="/eclipse-header-new.webp" alt="Logo Eclipse" className="h-7 sm:h-9 w-auto shrink-0 object-contain" /></a>
        <DesktopDock />
        <div className="flex shrink-0 items-center gap-1.5 text-xs text-muted-foreground sm:gap-2">
          <span className="glass flex h-8 w-8 shrink-0 items-center sm:h-9 sm:w-9 justify-center rounded-full"><ShoppingCart className="h-4 w-4" /></span>
          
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
                <a href="#servicos" className="glass rounded-full border border-primary/30 bg-primary/20 px-7 py-3 text-sm font-black text-foreground transition hover:bg-primary/30">EXPLORAR SERVIÇOS <ArrowRight className="ml-2 inline h-4 w-4" /></a>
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

      <section id="servicos" className="mx-auto max-w-5xl px-4 py-10">
        <SectionHead logo={<Flame className="h-4 w-4 text-primary" />} title="Top mais vendidos" sub="Os favoritos da Black Coding" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[
            ["1", "text-blue", <GeminiMark />, "12", "meses", "R$ 59,90", "bg-blue/30 text-foreground"],
            ["2", "text-lime", <Icon bg="bg-lime/20 text-lime">▶</Icon>, "500", "créditos", "R$ 199,90", "bg-lime/25 text-foreground"],
            ["3", "text-teal", <ChatGPTMark />, "1", "mês", "R$ 49,90", "bg-teal/25 text-foreground"],
            ["4", "text-teal", <Icon bg="bg-muted text-foreground">✕</Icon>, "1", "mês", "R$ 59,90", "bg-teal/25 text-foreground"],
          ].map(([n, col, ic, q, u, p, b]) => (
            <div key={n as string} className="relative">
              <span className={`outline-num absolute -left-2 bottom-6 z-10 font-display text-6xl ${col}`}>{n as string}</span>
              <ProductCard icon={ic} qty={q as string} unit={u as string} price={p as string} btn={b as string} label="TOP" />
            </div>
          ))}
        </div>
      </section>

      <div id="chatgpt" className="scroll-mt-8"><Banner cls="border-teal/30 bg-teal/5" glow="bg-teal/25" accent="text-teal" btn="bg-teal text-background shadow-lg shadow-teal/40" icon={<ChatGPTMark />} title="ChatGPT Plus" tag="OPENAI" desc="Acesso ao GPT mais avançado, imagens e voz." price="R$ 49,90" /></div>

      <section id="claude" className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo={<ClaudeMark className="h-6 w-6" />} title="Claude" sub="Assinaturas Anthropic" href="/claude" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[["30", "dias", "R$ 79,90"], ["30", "dias Max", "R$ 249,90"], ["25", "dias", "R$ 59,90"], ["50", "dias", "R$ 129,90"]].map(([q, u, p], i) => (
            <ProductCard key={i} icon={<ClaudeMark />} qty={q!} unit={u!} price={p!} btn="bg-claude/25 text-claude" />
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

      <div id="prime" className="scroll-mt-8"><Banner cls="border-blue/40 bg-blue/15" glow="bg-blue/25" accent="text-blue" btn="bg-blue text-foreground shadow-lg shadow-blue/40" icon={<PrimeMark />} title="Prime Video" tag="STREAMING" desc="Filmes, séries e esportes ao vivo." price="R$ 19,90" /></div>

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo="▶" title="Streaming" sub="As melhores plataformas" badge="NOVO" badgeCls="bg-teal text-primary-foreground" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <ProductCard icon={<PrimeMark />} qty="1" unit="mês" price="R$ 19,90" btn="bg-blue/25 text-blue" />
          <ProductCard icon={<PrimeMark />} qty="6" unit="meses" price="R$ 99,90" btn="bg-blue/25 text-blue" />
          <ProductCard icon={<img alt="Crunchyroll" src="data:image/webp;base64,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" className="block h-14 w-14 shrink-0 object-contain" />} qty="1" unit="mês" price="R$ 14,90" btn="bg-orange/25 text-orange" />
          <ProductCard icon={<img alt="Spotify" src="data:image/webp;base64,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" className="block h-14 w-14 shrink-0 object-contain" />} qty="3" unit="meses" price="R$ 39,90" btn="bg-muted/25 text-muted-foreground" />
        </div>
      </section>

      <div id="gemini" className="scroll-mt-8"><Banner cls="border-blue/40 bg-blue/15" glow="bg-blue/25" accent="text-blue" btn="bg-blue text-foreground shadow-lg shadow-blue/40" icon={<GeminiMark />} title="Google AI Pro" tag="GEMINI" desc="Gemini avançado, 2TB de armazenamento e mais." price="R$ 59,90" /></div>

      <section id="antigravity" className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo={<AntigravityMark className="h-6 w-6" />} title="Antigravity" sub="Créditos de agentes IA" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {[["25", "R$ 29,90"], ["50", "R$ 54,90"], ["100", "R$ 99,90"], ["200", "R$ 189,90"]].map(([q, p]) => (
            <ProductCard key={q} icon={<AntigravityMark />} qty={q!} unit="créditos" price={p!} btn="border border-blue bg-blue/25 text-blue" />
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

      <footer className="mx-auto mt-24 max-w-5xl px-4">
        <div className="mx-auto grid w-fit grid-cols-4 gap-7 sm:gap-11">
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="YouTube" title="YouTube" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--social-x", `${(event.clientX - rect.left) / rect.width * 100}%`); event.currentTarget.style.setProperty("--social-y", `${(event.clientY - rect.top) / rect.height * 100}%`); }} className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl text-[#777777] transition-[color,filter] duration-200 ease-out hover:text-[#b0b0b0] hover:brightness-125 hover:saturate-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M23 7a4 4 0 0 0-4-3H5a4 4 0 0 0-4 3 28 28 0 0 0 0 10 4 4 0 0 0 4 3h14a4 4 0 0 0 4-3 28 28 0 0 0 0-10ZM10 8.5v7l6-3.5Z"/></svg><span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ background: "radial-gradient(circle at var(--social-x, 50%) var(--social-y, 50%), rgba(255,255,255,0.32), transparent 65%)" }} /></a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="Telegram" title="Telegram" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--social-x", `${(event.clientX - rect.left) / rect.width * 100}%`); event.currentTarget.style.setProperty("--social-y", `${(event.clientY - rect.top) / rect.height * 100}%`); }} className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl text-[#777777] transition-[color,filter] duration-200 ease-out hover:text-[#b0b0b0] hover:brightness-125 hover:saturate-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path fill="#909090" d="m5.5 11.8 12.1-4.7c.7-.3 1 .1.9.8l-1.9 9.2c-.1.7-.6.9-1.2.5l-4-3 4.2-4.1c.3-.3.1-.5-.3-.2l-5.2 3.3-4.5-1.1c-.6-.2-.6-.5-.1-.7Z"/></svg><span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ background: "radial-gradient(circle at var(--social-x, 50%) var(--social-y, 50%), rgba(255,255,255,0.32), transparent 65%)" }} /></a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram" title="Instagram" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--social-x", `${(event.clientX - rect.left) / rect.width * 100}%`); event.currentTarget.style.setProperty("--social-y", `${(event.clientY - rect.top) / rect.height * 100}%`); }} className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl text-[#777777] transition-[color,filter] duration-200 ease-out hover:text-[#b0b0b0] hover:brightness-125 hover:saturate-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5" fill="currentColor"/><rect x="4.7" y="4.7" width="14.6" height="14.6" rx="4" fill="none" stroke="#161616" strokeWidth="1.4"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="#161616" strokeWidth="1.4"/><circle cx="16.7" cy="7.4" r="1" fill="#161616"/></svg><span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ background: "radial-gradient(circle at var(--social-x, 50%) var(--social-y, 50%), rgba(255,255,255,0.32), transparent 65%)" }} /></a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="TikTok" title="TikTok" onPointerMove={(event) => { const rect = event.currentTarget.getBoundingClientRect(); event.currentTarget.style.setProperty("--social-x", `${(event.clientX - rect.left) / rect.width * 100}%`); event.currentTarget.style.setProperty("--social-y", `${(event.clientY - rect.top) / rect.height * 100}%`); }} className="group relative flex h-12 w-12 items-center justify-center overflow-hidden rounded-xl text-[#777777] transition-[color,filter] duration-200 ease-out hover:text-[#b0b0b0] hover:brightness-125 hover:saturate-150 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true"><path fill="currentColor" d="M13 1h4c.4 3 2 5 5 5.5v4a10 10 0 0 1-5-1.7V16a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3Z"/></svg><span aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-xl opacity-0 transition-opacity duration-200 group-hover:opacity-100" style={{ background: "radial-gradient(circle at var(--social-x, 50%) var(--social-y, 50%), rgba(255,255,255,0.32), transparent 65%)" }} /></a>
        </div>
        <p className="col-span-full mt-8 text-center text-[10px] text-muted-foreground">© 2026 ECLIPSE</p>
      </footer>
      <FloatingWhatsApp />
    </div>
  );
}

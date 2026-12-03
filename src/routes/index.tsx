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
  return <svg role="img" aria-label="Claude" viewBox="0 0 608 608" className={className + " block shrink-0"}><defs><linearGradient id="claude-tile-gradient" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e9b6a4"/><stop offset="1" stopColor="#d47756"/></linearGradient></defs><rect width="608" height="608" rx="138" fill="url(#claude-tile-gradient)"/><path fill="#fff8f4" transform="translate(-236 -372)" d="M421 474L435 455 449 453 461 456 469 466 535 606 542 624 546 620 557 486 564 470 578 460 590 467 597 479 573 610 579 610 653 517 670 503 688 503 703 524 697 545 623 649 627 651 742 628 756 634 760 643 755 656 610 690 739 699 756 710 762 723 738 740 610 710 609 714 712 808 715 819 708 828 700 825 609 752 607 757 659 836 662 854 651 863 636 861 563 749 560 750 548 884 543 891 529 897 518 890 512 875 539 736 534 736 441 858 432 864 417 857 417 845 514 723 510 721 395 794 374 799 365 790 367 775 493 700 494 693 330 685 319 672 319 666 329 659 495 671 495 667 365 574 354 562 353 550 364 537 381 538 490 618 493 615 427 498Z"/></svg>;
}

function AntigravityMark({ className = "h-14 w-14" }: { className?: string }) {
  return <img alt="Antigravity" src="data:image/webp;base64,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" className={className + " block shrink-0 object-contain"} />;
}

function PrimeMark() {
  return <img alt="Prime Video" src="data:image/webp;base64,UklGRrIKAABXRUJQVlA4WAoAAAAQAAAAbwAAbwAAQUxQSMkCAAABkETb2rE3T23btm03tp38/mvbtu2ZMXLspJ7ETmo7/r7vLX73vSsdRsQEkGmrN+87eqrVTJ3Wnoo5C5csW7pi24FD+zYuCHKysrKysXNw9vIP8PcL0CxZvnLFPC87GyvDraePHdyxHllqz8DTMekfSwVJFEVRECRmtCRJEjNe0itKOoXy4vdp19T9LKC57P5XIT/lm8j4WBw9u4N5mi7JYYyJAuPp29MjzeCRwrj8fX8zE7W+wLid0MMkblmM4/mTjGu8rZxx/bOrMZ1OSIzzxW6GdT9azrj/eYohTdd+ZQALuhjgmMUgRjbQ0/wKA7lbj08xipIROhqGMZgXdUwrxfG9x19HGdBNRNQwG0l6PaLJIhJxMtEGBnUjVQvHEl69WSGW5y2GFWMpHurHsEp2S8Awr7VoguHIV6ORwZHDka2BswLOLDiecBywVHySg3mTpAGTHapFE6a1BxOqdcCSAyc7VAMmB05+OJoXMWhexanhaMC8iFHD0YB5GatGEwMntsoTo0ETqwbzPFoDpiACzdcsJRjGQgBJYGSOZWJVp0JCUw4mBI0kA1NcoATzNUUFRvghd6yAwpjMUWRo2H8l4YcczJsHajB5kVo0EVpHQULy4Yna+UMZksqvCpfnP5EwJnd9AUbmUtWRu6JRu6CZ7/KpHMsipzIRy0K7SgnLnCkVDKt8WAkY99YvsJQMr/HQEkry+fGqFZ2yhB+P+BFajQIsgadriTp/QSKMIaKbSJ7VJiIXCchiIqI6j3G8bv0X+eFYTzprRaDIaqqLRpRgEN1I/2YMJ8jAOqEIkhsZQm2f8i+rOxneI413hUPJ2G7JfEsZQMa3usyzW53IlNUWfeLV9/W1yMT9rwlcujWCzDjtdhlvKsPtycxDd6VX8EPIPji6Gpm/3mDNqbC0oncf/ul3zzMiz84b3pAst0HL9p3+6Q6tGpKpAQBWUDggwgcAAHAjAJ0BKnAAcAA+USaORaOiIRNMBVQ4BQSyFnMg81mr/0v8K8DATXrI/kfcz7jvU9+Kd4B+sfqA/jf92/c72qv8d/APcn+nfsAf2v+3dYh6BH7T+mn+5fwZfuR+2XtE///OQOyn/M9Gb679qOUe8991MTrNPbD3ajj/9N/2nGjpXPlvQSZ+nq/2E/1p/5nY88mYpT/NHdmFoAur41BPNHSV2Fg4iRwnG1YHwfz9rlJLZDkUMZdH2nu5NrsPXHxtTgKOE5ejdgpGcFBmNrNEECpcVooT56C9OFSGE9RkSXPbsXloQELrlNE8s/OhN0mLyrvrbst92TorZp/Rkz/5bw774yPFyuxjPjbd86iCJLY6S5TT0l5cNAlny5KFekl3mOMY6gAA/v22dwdA4pKPRhNTzHgBMbNeXjeWC+VgEWh8IvKtmo5gKKwoCF/ukqvQa9NO65BfXSsDPYhzA5/r4MXwNab3nCgbGhThxKr48/vSwdLuEmsuKqVu4/Ey49D7/iY/S489vXve6+XzqlDKp/xdsh+93BkVEBbAwDEv94GisiKDD++Nd/+E4LvdnNclUk04fdu9Hky9dDt+TX/Wl9edqXN/33Jly4Iln6hO6n4qH/G/mqI95CD7xLDVeOa3sH93kaYl3Uf7vbcrBin9TgX2oBe6ow1GmaPEqvUybB4y82jKIMIBrEsQAO1O6DKpFJhsuhdXy7SQ++moTI41hWC0xvIKylzjyc4UPwryDBOh1gHnZPBd47gRW3ScKulnGwGhNzXNXOCA1TaXmXZFBbpyJhAYMkNbcChbip92vu5eSdvLDyNzgoEoKs2l0+ESdEqydn85+Zp86TlWAAS3s22EfBllsSgyoL9YbJLOuvU62xaNjQWqscXA1nnK1Li+suZf8uewyc4U/BJGQdeGLejNwFK8p2kI34JKb7CBfSsPiL4O1PmJ9qJpAwe4EluMZ2exo8BTOnO8Hg2fotJW4cjr1OLupi6wTZ6zXammS2sH3vB061BDLe3gxRd6UsUxY5vbokgN7F79XmKqIQJP26t0uJ4JTFSnH/UCHLMMUBTCqg1UomjsjGZHEXmDYzl0OdKkknadve3M2Lmq5/SkneIYQZSw8RRMmMGoWFyDrDzTsFi+zJTL8aDN0m5H8jH4oM+B04CdOROQI9GGt6FDPYRE64lIO9gA5xABGzjZpYc2uiRunIm+kboEo0jW3byf1XhndZPyD7AUdrIneoGL7SvhhJOxMhJA8zeMNhOAFdl8anwzTeLY1pUs2FNsIXBbTIrZ9bdHJ4hqjKtJcFEMZVkWBTaWE4R85staGd7tWNimvsrcy+J2eFxMS7C8BU1Z3LUBrR36ifSKt0luKtn3uSi76/OM2W1WOPSm7zSRlfGVf2eDzrmKiyNSfVcj2uUrZKV7GHRidOGrL8LFIGBdaJZTrXezKGRV3PZrC3qZSvP01NLsc+78x1UpY2NQVT8WYTLbos1rYc5QJWrQpGCi9Z/OK29KsykTk+YuKWp/Gi7TSe3Y39gnCcxCzg9zksIjgbi6WAwICb+OmhDZGUwLMfcHayN5SjB3he9hcIj6NApcXsOVfzUy2AcgBYbxcrkV0ASzCyoJpQyaNr5qijn/VZofhjzhP78vviddV+sPNFoMCyN6AuIWxqK9u/gHFdKYi3nL7lrM/3IIcQHXKsQxwzLSh+hR9ZEO7ppjAikGrRa6iKh7Z36odoTwtizy8Kd2390NC+s+UsBOwwBYVOjYo3pJi7C/6Dh6eHottOX90bauFO7gX9qxMg4//ombIh6sGoQtAXnOBjCFKznDO2oUg1bG5AH713Nue0wh8pRoSv6u8bEfjRydQarGusvGfQL8Dc5o41jhUjHfwYn0+rKD8wyVqZJ/x8gn+bVgerLGXb5o1YnN+F2fbtrZElXchmkA2zTu8leUNTXnIH7TWdbAZXRiMKl8KYp5fUIiCWKWsEINfa4+XZnX/7dypdiVJIJB/7KXO1s9l9Bl7Lur/2wBn+7Jrfwh/qkfrZSv1jOfT4gS9uwibLsJH1qPBpHnf3qBp4C7KMMqyFkcIAo3MK7FulDIvH5TrP7yskWzMoAGfZ+R1TthCDymxIuxmZz9xQZQvZyLa7/Bqp2ZlFqxLP8Rf+fXIE3tJd8XHLHMv4uZ/acUmLWbPQc+/Zg3FM4YZdUrYh/u8eP1ZMVOSeaIz5LWZjQ1nFQaslDw155PfCKMU8LL8aC2Z6wW/zJWUKg4eFbjozANUrUKwV2/Oupa91zSGWdekWpQARLCFU6vhvH+f/5h6xIFoCWe+v5p1WBQylkhjMjTWuMf5URF5DDTBV1YHLQZRJ2qNsdJtOjsx5mDt9z2/pyY3POb7+Ad4HtxN5Vlfm241riH6Rfzsz6xuBkhSsSjpO1t1/AhN4LT/tH2Vo3wmmsa+kAAECwFvE5hsnHIcw32Wxi7IzSp25b+Tpv1uMCHYl9uIhGnL3D3/rwgm8WefYTj0szR0JFdp/39BSf46+9hybBEhULsQVPe2cxaQLGY0VJznDw6KDu3pJJK68XV7KEUOtW2AU3KBLN9KEcSsnSP6/xllbMvec/V0l2Ill5D0O9Um7k0KtjdKOqEgPTF5v2PM8Xgta/HnmsKfDlrJMF3PVvyMRZPHxynMrpfxgAAAA==" className="block h-14 w-14 shrink-0 object-contain" />;
}

function GeminiMark({ className = "h-14 w-14" }: { className?: string }) {
  return <img alt="Gemini" src="data:image/webp;base64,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" className={className + " block shrink-0 object-contain"} />;
}

function ChatGPTMark({ className = "h-14 w-14" }: { className?: string }) {
  return <svg role="img" aria-label="ChatGPT" viewBox="0 0 608 608" className={className + " block shrink-0"}><defs><linearGradient id="chatgpt-tile-gradient" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#808080"/><stop offset=".8" stopColor="#050505"/><stop offset="1" stopColor="#000"/></linearGradient></defs><rect x="3" y="3" width="602" height="602" rx="138" fill="url(#chatgpt-tile-gradient)" stroke="#888" strokeWidth="6"/><path fill="#fff" transform="translate(124 124) scale(15)" d="M22.3 9.8a5.9 5.9 0 0 0-.5-4.8 6 6 0 0 0-6.5-2.9A5.9 5.9 0 0 0 10.9 0a6 6 0 0 0-5.7 4.2A5.9 5.9 0 0 0 1.3 7a6 6 0 0 0 .7 7.1 5.9 5.9 0 0 0 .5 4.8 6 6 0 0 0 6.5 2.9 5.9 5.9 0 0 0 4.4 2.2 6 6 0 0 0 5.7-4.2 5.9 5.9 0 0 0 3.9-2.8 6 6 0 0 0-.7-7.2zM13.4 22.4a4.4 4.4 0 0 1-2.8-1l.1-.1 4.7-2.7a.8.8 0 0 0 .4-.7v-6.6l2 1.2v5.5a4.4 4.4 0 0 1-4.4 4.4zM3.9 18.1a4.4 4.4 0 0 1-.5-2.9l.1.1 4.7 2.7a.8.8 0 0 0 .8 0l5.7-3.3V17l-4.8 2.8a4.4 4.4 0 0 1-6-1.7zM2.7 7.8a4.4 4.4 0 0 1 2.3-1.9v5.5a.8.8 0 0 0 .4.7l5.7 3.3-2 1.2-4.8-2.8a4.4 4.4 0 0 1-1.6-6zm16.2 4.1-5.7-3.3 2-1.2 4.8 2.8a4.4 4.4 0 0 1-.7 7.9v-5.5a.8.8 0 0 0-.4-.7zm2-3.1-.1-.1-4.7-2.7a.8.8 0 0 0-.8 0L9.6 9.3V7l4.8-2.8a4.4 4.4 0 0 1 6.5 4.6zM8.5 12.7l-2-1.2V6a4.4 4.4 0 0 1 7.2-3.4l-.1.1-4.7 2.7a.8.8 0 0 0-.4.7zm1.1-2.1L12 9.2l2.4 1.4v2.8L12 14.8l-2.4-1.4z"/></svg>;
}

function FloatingWhatsApp() {
  const [spot, setSpot] = useState({ x: 50, y: 50 });
  return (
    <div className="fixed bottom-5 right-5 z-50 sm:bottom-7 sm:right-7" style={{ marginBottom: "env(safe-area-inset-bottom)" }}>
      <style>{`@keyframes eclipse-whatsapp-breathe { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-5px) scale(1.055); } } .eclipse-whatsapp-float { animation: eclipse-whatsapp-breathe 3.6s ease-in-out infinite; } .eclipse-whatsapp-float:hover,.eclipse-whatsapp-float:focus-visible { animation-play-state: paused; } @media (prefers-reduced-motion: reduce) { .eclipse-whatsapp-float { animation: none; } }`}</style>
      <a href="#" onClick={(e) => e.preventDefault()} aria-label="WhatsApp" title="WhatsApp"
        onPointerMove={(e) => { const rect = e.currentTarget.getBoundingClientRect(); setSpot({ x: (e.clientX - rect.left) / rect.width * 100, y: (e.clientY - rect.top) / rect.height * 100 }); }}
        className="eclipse-whatsapp-float group relative isolate flex h-14 w-14 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-[#17191e]/90 shadow-lg backdrop-blur-xl transition-colors hover:border-white/50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-16 sm:w-16">
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100" style={{ background: `radial-gradient(circle at ${spot.x}% ${spot.y}%, rgba(255,255,255,.36), transparent 70%)` }} />
        <svg viewBox="0 0 24 24" aria-hidden="true" className="relative h-8 w-8 text-[#85888c] transition-colors duration-300 group-hover:text-[#e5e7eb] group-focus-visible:text-[#e5e7eb]"><path fill="currentColor" d="M12 1a11 11 0 0 0-9.5 16.5L1 23l5.7-1.5A11 11 0 1 0 12 1Zm0 2a9 9 0 1 1-4.7 16.7l-.4-.2-3 .8.8-2.9-.2-.4A9 9 0 0 1 12 3Z"/><path fill="currentColor" d="M8.1 6.7c-.4 0-.8.1-1.1.5-.5.5-.8 1.2-.8 2 0 1.5 1.1 3.1 2.6 4.6 1.6 1.6 3.5 2.8 5.3 3.1 1.1.2 2.5-.5 2.9-1.4.2-.5.2-1 .1-1.2-.2-.2-2.2-1.2-2.5-1.3-.4-.1-.6 0-.8.3l-.9 1c-.2.2-.4.2-.7.1-1.6-.7-2.9-1.8-3.7-3.4-.1-.3 0-.5.2-.7l.6-.7c.2-.3.3-.5.1-.8l-.9-2c-.1-.2-.2-.3-.4-.3Z"/></svg>
      </a>
    </div>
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

      <Banner cls="border-teal/30 bg-teal/5" glow="bg-teal/25" accent="text-teal" btn="bg-teal text-background shadow-lg shadow-teal/40" icon={<ChatGPTMark />} title="ChatGPT Plus" tag="OPENAI" desc="Acesso ao GPT mais avançado, imagens e voz." price="R$ 49,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo={<ClaudeMark className="h-6 w-6" />} title="Claude" sub="Assinaturas Anthropic" />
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

      <Banner cls="border-blue/40 bg-blue/15" glow="bg-blue/25" accent="text-blue" btn="bg-blue text-foreground shadow-lg shadow-blue/40" icon={<PrimeMark />} title="Prime Video" tag="STREAMING" desc="Filmes, séries e esportes ao vivo." price="R$ 19,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
        <SectionHead logo="▶" title="Streaming" sub="As melhores plataformas" badge="NOVO" badgeCls="bg-teal text-primary-foreground" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          <ProductCard icon={<PrimeMark />} qty="1" unit="mês" price="R$ 19,90" btn="bg-blue/25 text-blue" />
          <ProductCard icon={<PrimeMark />} qty="6" unit="meses" price="R$ 99,90" btn="bg-blue/25 text-blue" />
          <ProductCard icon={<Icon bg="bg-foreground text-orange">◐</Icon>} qty="1" unit="mês" price="R$ 14,90" btn="bg-orange/25 text-orange" />
          <ProductCard icon={<Icon bg="bg-muted text-teal">≋</Icon>} qty="3" unit="meses" price="R$ 39,90" btn="bg-muted/25 text-muted-foreground" />
        </div>
      </section>

      <Banner cls="border-blue/40 bg-blue/15" glow="bg-blue/25" accent="text-blue" btn="bg-blue text-foreground shadow-lg shadow-blue/40" icon={<GeminiMark />} title="Google AI Pro" tag="GEMINI" desc="Gemini avançado, 2TB de armazenamento e mais." price="R$ 59,90" />

      <section className="mx-auto max-w-5xl px-4 py-6">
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
        <div className="mx-auto grid w-fit grid-cols-4 gap-5 sm:gap-8">
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="YouTube" title="YouTube" className="flex h-12 w-12 items-center justify-center rounded-xl text-[#777777] transition-colors hover:text-[#b0b0b0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true"><path fill="currentColor" fillRule="evenodd" d="M23 7a4 4 0 0 0-4-3H5a4 4 0 0 0-4 3 28 28 0 0 0 0 10 4 4 0 0 0 4 3h14a4 4 0 0 0 4-3 28 28 0 0 0 0-10ZM10 8.5v7l6-3.5Z"/></svg></a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="Telegram" title="Telegram" className="flex h-12 w-12 items-center justify-center rounded-xl text-[#777777] transition-colors hover:text-[#b0b0b0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true"><circle cx="12" cy="12" r="11" fill="currentColor"/><path fill="#909090" d="m5.5 11.8 12.1-4.7c.7-.3 1 .1.9.8l-1.9 9.2c-.1.7-.6.9-1.2.5l-4-3 4.2-4.1c.3-.3.1-.5-.3-.2l-5.2 3.3-4.5-1.1c-.6-.2-.6-.5-.1-.7Z"/></svg></a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="Instagram" title="Instagram" className="flex h-12 w-12 items-center justify-center rounded-xl text-[#777777] transition-colors hover:text-[#b0b0b0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true"><rect x="1" y="1" width="22" height="22" rx="5" fill="currentColor"/><rect x="4.7" y="4.7" width="14.6" height="14.6" rx="4" fill="none" stroke="#161616" strokeWidth="1.4"/><circle cx="12" cy="12" r="3.6" fill="none" stroke="#161616" strokeWidth="1.4"/><circle cx="16.7" cy="7.4" r="1" fill="#161616"/></svg></a>
          <a href="#" onClick={(e) => e.preventDefault()} aria-label="TikTok" title="TikTok" className="flex h-12 w-12 items-center justify-center rounded-xl text-[#777777] transition-colors hover:text-[#b0b0b0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2"><svg viewBox="0 0 24 24" className="h-8 w-8" aria-hidden="true"><path fill="currentColor" d="M13 1h4c.4 3 2 5 5 5.5v4a10 10 0 0 1-5-1.7V16a7 7 0 1 1-7-7v4a3 3 0 1 0 3 3Z"/></svg></a>
        </div>
        <p className="col-span-full mt-8 text-center text-[10px] text-muted-foreground">© 2026 Pulse Coding</p>
      </footer>
      <FloatingWhatsApp />
    </div>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { ArrowLeft, KeyRound, Sparkles, Code2, FileText } from "lucide-react";
import eclipseLogo from "../assets/eclipse-logo.png.asset.json";

export const Route = createFileRoute("/claude")({
  head: () => ({ meta: [
    { title: "Claude | Eclipse" },
    { name: "description", content: "Conheça Claude e os serviços de acesso via API Key." },
    { property: "og:title", content: "Claude | Eclipse" },
    { property: "og:description", content: "Conheça Claude e os serviços de acesso via API Key." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: ClaudePage,
});

function ClaudeMark({ className = "h-14 w-14" }: { className?: string }) {
  return <svg role="img" aria-label="Claude" viewBox="0 0 608 608" className={className + " block shrink-0"}><defs><linearGradient id="claude-tile-gradient" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#e9b6a4"/><stop offset="1" stopColor="#d47756"/></linearGradient></defs><rect width="608" height="608" rx="138" fill="url(#claude-tile-gradient)"/><path fill="#fff8f4" transform="translate(-236 -372)" d="M421 474L435 455 449 453 461 456 469 466 535 606 542 624 546 620 557 486 564 470 578 460 590 467 597 479 573 610 579 610 653 517 670 503 688 503 703 524 697 545 623 649 627 651 742 628 756 634 760 643 755 656 610 690 739 699 756 710 762 723 738 740 610 710 609 714 712 808 715 819 708 828 700 825 609 752 607 757 659 836 662 854 651 863 636 861 563 749 560 750 548 884 543 891 529 897 518 890 512 875 539 736 534 736 441 858 432 864 417 857 417 845 514 723 510 721 395 794 374 799 365 790 367 775 493 700 494 693 330 685 319 672 319 666 329 659 495 671 495 667 365 574 354 562 353 550 364 537 381 538 490 618 493 615 427 498Z"/></svg>;
}

function ClaudePage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl px-4 pb-20 pt-5">
      <style>{`@media (min-width: 1024px) and (hover: hover) and (pointer: fine) { html { font-size: 125%; } }`}</style>
      <header className="glass mb-8 flex items-center justify-between rounded-2xl border border-border p-4">
        <a href="/" className="flex items-center gap-2 font-bold"><img src={eclipseLogo.url} alt="" className="h-8 w-8 object-contain" />ECLIPSE</a>
        <a href="/#claude" className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"><ArrowLeft className="h-4 w-4" />Voltar</a>
      </header>
      <section className="glass relative overflow-hidden rounded-3xl border border-[#d97757]/40 p-8 md:p-12">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(217,119,87,0.22),transparent_65%)]" />
        <div className="relative flex flex-col items-start gap-6">
          <ClaudeMark className="h-20 w-20" />
          <span className="rounded-full border border-[#d97757]/40 px-3 py-1 text-xs font-bold text-[#efaa92]">ANTHROPIC · INTELIGÊNCIA ARTIFICIAL</span>
          <h1 className="text-4xl font-black tracking-tight md:text-6xl">Conheça o Claude.</h1>
          <p className="max-w-2xl text-base leading-relaxed text-muted-foreground">Uma inteligência artificial desenvolvida pela Anthropic para escrever, analisar documentos, programar e auxiliar em tarefas complexas.</p>
          <div className="flex items-center gap-2 rounded-xl border border-[#d97757]/30 bg-[#d97757]/10 px-4 py-3 text-sm"><KeyRound className="h-5 w-5 text-[#efaa92]" />Ativação dos serviços via API Key</div>
          <a href="#ativacao" className="rounded-xl bg-[#d97757] px-5 py-3 text-sm font-bold text-black hover:brightness-110">Como funciona</a>
        </div>
      </section>
      <section className="mt-6 grid gap-4 md:grid-cols-3">
        {[[Sparkles,"Criação de conteúdo","Escrita, ideias e organização."],[Code2,"Programação","Auxílio na criação e revisão de código."],[FileText,"Análise","Interpretação e síntese de documentos."]].map(([Icon,title,desc]) => { const Feature = Icon as typeof Sparkles; return <div key={String(title)} className="glass rounded-2xl border border-border p-5"><Feature className="mb-3 h-6 w-6 text-[#efaa92]" /><h2 className="font-bold">{String(title)}</h2><p className="mt-2 text-sm text-muted-foreground">{String(desc)}</p></div>; })}
      </section>
      <section id="ativacao" className="glass mt-6 scroll-mt-6 rounded-2xl border border-border p-6">
        <h2 className="flex items-center gap-2 text-xl font-bold"><KeyRound className="h-5 w-5 text-[#efaa92]" />Como funciona a ativação?</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">Os serviços são ativados por meio de uma API Key, uma chave de acesso utilizada para autenticar solicitações à API. Mantenha sua chave em segurança e nunca a compartilhe publicamente. O acesso via API é distinto de uma assinatura do aplicativo Claude.</p>
        <a href="/#claude" className="mt-5 inline-flex rounded-xl border border-border px-4 py-2 text-sm font-bold hover:bg-white/10">Ver serviços disponíveis</a>
      </section>
    </main>
  );
}

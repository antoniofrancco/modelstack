import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Pulse Coding — A maior Black das IAs" },
      { name: "description", content: "Créditos Lovable, Cursor, Bolt e mais com até 70% OFF." },
      { property: "og:title", content: "Pulse Coding — A maior Black das IAs" },
      { property: "og:description", content: "Créditos Lovable, Cursor, Bolt e mais com até 70% OFF." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const sections = [
  { name: "Lovable", tag: "Mais vendido", items: [["100", "R$ 49,90"], ["500", "R$ 199,90"], ["1.000", "R$ 349,90"], ["5.000", "R$ 1.499,90"]] },
  { name: "Cursor", tag: "Pro", items: [["1 mês", "R$ 59,90"], ["3 meses", "R$ 159,90"], ["6 meses", "R$ 299,90"], ["12 meses", "R$ 549,90"]] },
  { name: "Bolt", tag: "Tokens", items: [["10M", "R$ 39,90"], ["26M", "R$ 89,90"], ["55M", "R$ 179,90"], ["120M", "R$ 349,90"]] },
  { name: "ChatGPT Plus", tag: "Assinatura", items: [["1 mês", "R$ 49,90"], ["3 meses", "R$ 139,90"], ["6 meses", "R$ 269,90"], ["12 meses", "R$ 499,90"]] },
];
const faqs = [
  ["Como recebo meus créditos?", "Após o pagamento, os créditos são entregues em até 10 minutos na sua conta."],
  ["É seguro?", "Sim. Mais de 20 mil clientes já compraram com a Pulse."],
  ["Quais formas de pagamento?", "Pix, cartão de crédito em até 12x e boleto."],
  ["Tem garantia?", "Garantia total: se não entregarmos, devolvemos 100% do valor."],
];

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

function Countdown() {
  const c = useCountdown();
  return (
    <div className="flex gap-3">
      {c.map((v, i) => (
        <div key={i} className="rounded-lg bg-muted px-4 py-3 text-center">
          <div className="font-display text-3xl text-primary">{v}</div>
          <div className="text-xs text-muted-foreground">{["dias", "horas", "min", "seg"][i]}</div>
        </div>
      ))}
    </div>
  );
}

function Index() {
  return (
    <div className="min-h-screen">
      <div className="tape h-3" />
      <header className="sticky top-0 z-10 border-b border-border bg-background/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
          <span className="font-display text-lg">PULSE<span className="text-primary">CODING</span></span>
          <nav className="hidden gap-6 text-sm text-muted-foreground md:flex">
            {sections.map((s) => <a key={s.name} href={`#${s.name}`} className="hover:text-foreground">{s.name}</a>)}
          </nav>
          <button className="rounded-full bg-secondary px-4 py-2 text-sm font-semibold text-secondary-foreground">Entrar</button>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2">
        <div>
          <span className="rounded-full border border-primary px-3 py-1 text-xs text-primary">BLACK CODING 2026</span>
          <h1 className="font-display mt-4 text-5xl leading-tight md:text-6xl">A maior <span className="text-primary">BLACK</span><br />das IAs tá aqui!</h1>
          <p className="mt-4 text-muted-foreground">Créditos e assinaturas das melhores ferramentas de IA com até 70% de desconto.</p>
          <a href="#Lovable" className="mt-8 inline-block rounded-lg bg-primary px-6 py-3 font-bold text-primary-foreground glow">Ver ofertas</a>
        </div>
        <div className="glow rounded-2xl border border-primary bg-card p-8 text-center">
          <div className="font-display text-6xl text-primary">70% OFF</div>
          <p className="mt-2 text-muted-foreground">Termina em</p>
          <div className="mt-4 flex justify-center"><Countdown /></div>
        </div>
      </section>

      {sections.map((s) => (
        <section key={s.name} id={s.name} className="mx-auto max-w-6xl px-4 py-8">
          <div className="mb-4 flex items-center gap-3">
            <h2 className="font-display text-2xl">{s.name}</h2>
            <span className="rounded bg-secondary px-2 py-0.5 text-xs text-secondary-foreground">{s.tag}</span>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            {s.items.map(([q, p]) => (
              <div key={q} className="rounded-xl border border-border bg-card p-5 transition hover:border-primary">
                <div className="font-display text-3xl">{q}</div>
                <div className="text-xs text-muted-foreground">{s.name}</div>
                <div className="mt-4 text-lg font-extrabold text-primary">{p}</div>
                <button className="mt-3 w-full rounded-md bg-accent py-2 text-sm font-bold text-accent-foreground">Comprar</button>
              </div>
            ))}
          </div>
        </section>
      ))}

      <div className="tape mt-12 h-3" />
      <section className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-4 py-14 md:flex-row">
        <div>
          <h2 className="font-display text-4xl">A BLACK CODING <span className="text-primary">ESTÁ NO AR</span></h2>
          <p className="mt-2 text-muted-foreground">Ofertas por tempo limitado. Não fique sem créditos.</p>
        </div>
        <Countdown />
      </section>
      <div className="tape h-3" />

      <section className="mx-auto max-w-3xl px-4 py-16">
        <h2 className="font-display mb-6 text-center text-3xl">Perguntas frequentes</h2>
        {faqs.map(([q, a]) => (
          <details key={q} className="mb-3 rounded-lg border border-border bg-card p-4">
            <summary className="cursor-pointer font-semibold">{q}</summary>
            <p className="mt-2 text-sm text-muted-foreground">{a}</p>
          </details>
        ))}
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-2xl border border-secondary bg-card p-10 text-center">
          <h2 className="font-display text-3xl">Faça parte da comunidade Pulse Coding</h2>
          <button className="mt-6 rounded-lg bg-accent px-6 py-3 font-bold text-accent-foreground">Entrar no grupo</button>
        </div>
      </section>
      <footer className="border-t border-border py-8 text-center text-sm text-muted-foreground">© 2026 Pulse Coding</footer>
    </div>
  );
}

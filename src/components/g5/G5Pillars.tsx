"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const pillars = [
  { icon: "/images/g5/oficial/genetica.png", title: "Genética", text: "Seleção das melhores linhagens Nelore." },
  { icon: "/images/g5/oficial/reposicao.png", title: "Reposição", text: "Produzindo fêmeas para renovar e fortalecer o rebanho." },
  { icon: "/images/g5/oficial/tecnologia.png", title: "Tecnologia", text: "Inovação e precisão em cada etapa do processo." },
  { icon: "/images/g5/oficial/habilidade-materna.png", title: "Habilidade materna", text: "Fêmeas com instinto, leite e longevidade." },
  { icon: "/images/g5/oficial/avanco-geracao.png", title: "Avanço de geração", text: "Acelerando o progresso genético do seu rebanho." },
];

export function G5Pillars() {
  const sectionRef = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.16 });

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="relative isolate overflow-hidden py-24">
      <div className="absolute inset-0 -z-30 bg-[linear-gradient(145deg,#05172d_0%,#082442_52%,#041427_100%)]" />
      <div className="absolute inset-0 -z-20 opacity-[.08] [background-image:linear-gradient(rgba(224,160,131,.24)_1px,transparent_1px),linear-gradient(90deg,rgba(224,160,131,.2)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="absolute -left-20 top-24 -z-10 h-px w-[42%] bg-gradient-to-r from-transparent via-[#e0a083]/35 to-transparent" />
      <div className="absolute right-0 top-1/3 -z-10 h-px w-[34%] bg-gradient-to-r from-transparent via-[#e0a083]/25 to-transparent" />
      <div className="absolute left-[7%] top-[28%] size-1.5 rounded-full bg-[#e0a083]/70 shadow-[0_0_14px_4px_rgba(224,160,131,.24)]" />
      <div className="absolute right-[8%] top-[18%] size-1 rounded-full bg-[#f2c09f]/70 shadow-[0_0_12px_3px_rgba(242,192,159,.2)]" />
      <div className="absolute bottom-[22%] left-[42%] size-1 rounded-full bg-[#e0a083]/60 shadow-[0_0_12px_3px_rgba(224,160,131,.18)]" />
      <div className="absolute -right-24 top-1/2 -z-10 hidden h-[620px] w-44 -translate-y-1/2 rotate-12 opacity-[.055] lg:block">
        <div className="absolute inset-y-0 left-0 w-px bg-[#e0a083]" />
        <div className="absolute inset-y-0 right-0 w-px bg-[#e0a083]" />
        {[8, 20, 32, 44, 56, 68, 80, 92].map((top) => <span key={top} className="absolute left-0 h-px w-full rotate-12 bg-[#e0a083]" style={{ top: `${top}%` }} />)}
      </div>

      <div className="container-site">
        <div className="mx-auto max-w-4xl text-center">
          <p className="text-sm font-bold uppercase tracking-[.24em] text-[#e0a083]">FertEmbryo G5</p>
          <h2 className="mt-4 font-serif text-4xl font-bold sm:text-5xl">Cinco fundamentos para o futuro do rebanho</h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-white/60">Uma estratégia completa para acelerar a evolução e formar matrizes capazes de produzir com consistência por muitas gerações.</p>
          <p className="mx-auto mt-4 max-w-3xl text-base font-medium leading-7 text-[#efc0a8]">Cada pilar representa uma etapa essencial na construção de matrizes Nelore superiores.</p>
        </div>

        <div className="relative mt-16">
          <div className="absolute left-[7%] right-[7%] top-[64px] z-0 hidden h-px bg-gradient-to-r from-transparent via-[#dfaa62] to-transparent shadow-[0_0_12px_rgba(224,160,131,.45)] lg:block" />
          <div className="relative z-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {pillars.map((pillar, index) => (
              <article
                key={pillar.title}
                onMouseMove={(event) => {
                  const rect = event.currentTarget.getBoundingClientRect();
                  event.currentTarget.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
                  event.currentTarget.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
                }}
                className={`group relative min-h-[405px] overflow-hidden rounded-[20px] border border-[#d18d6e]/30 bg-gradient-to-b from-[#0d3155]/95 to-[#061a31]/95 p-7 shadow-[0_18px_45px_rgba(0,44,91,.22)] transition duration-500 hover:-translate-y-2 hover:scale-[1.018] hover:border-[#efb590]/75 hover:shadow-[0_28px_65px_rgba(0,39,82,.38),0_0_24px_rgba(224,160,131,.12)] ${visible ? "translate-y-0 opacity-100" : "translate-y-8 opacity-0"}`}
                style={{ transitionDelay: `${index * 110}ms`, backgroundImage: "radial-gradient(260px circle at var(--spot-x, 50%) var(--spot-y, 30%), rgba(224,160,131,.12), transparent 58%), linear-gradient(to bottom, rgba(13,49,85,.97), rgba(6,26,49,.98))" }}
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="bg-gradient-to-b from-[#f1b99c] to-[#a85f43] bg-clip-text font-serif text-4xl text-transparent opacity-55">0{index + 1}</span>
                  <span className="relative block size-28 shrink-0 overflow-hidden rounded-full border-4 border-white bg-white shadow-[0_0_0_1px_rgba(224,160,131,.65),0_0_28px_rgba(224,160,131,.2)] transition duration-500 group-hover:scale-105 group-hover:shadow-[0_0_0_1px_rgba(239,181,144,.9),0_0_34px_rgba(224,160,131,.32)]">
                    <Image src={pillar.icon} alt={`Ícone ${pillar.title}`} fill className="scale-[.76] object-contain" sizes="112px" />
                  </span>
                </div>
                <div className="mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#efb177] to-transparent shadow-[0_0_9px_rgba(239,177,119,.65)]" />
                <h3 className="mt-7 text-xl font-bold uppercase leading-tight tracking-wide text-[#f0b294]">{pillar.title}</h3>
                <p className="mt-4 text-[15px] leading-7 text-white/68">{pillar.text}</p>
              </article>
            ))}
          </div>
        </div>

        <div className={`mt-14 rounded-2xl border border-[#dca26f]/35 bg-gradient-to-r from-[#071c34] via-[#0c3153] to-[#071c34] px-8 py-7 text-center shadow-[0_18px_50px_rgba(0,28,60,.28)] transition duration-700 delay-700 ${visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"}`}>
          <p className="font-serif text-2xl font-bold text-white sm:text-3xl">Cinco pilares. <span className="text-[#e7aa89]">Um único objetivo:</span> formar matrizes Nelore para rebanhos comerciais, mais produtivas, férteis, longevas e com baixo custo de implantação.</p>
        </div>
      </div>
    </section>
  );
}

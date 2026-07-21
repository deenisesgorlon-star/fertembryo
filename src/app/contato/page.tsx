import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { createSeoMetadata } from "@/lib/seo";

export const metadata: Metadata = createSeoMetadata({ title: "Contato e consultoria em genética bovina", description: "Fale com a FertEmbryo para encontrar sêmen bovino, embriões bovinos e animais adequados aos objetivos do seu rebanho.", path: "/contato", keywords: ["consultoria genética bovina", "contato FertEmbryo", "sêmen bovino", "embriões bovinos"] });

function WhatsAppIcon() {
  return <svg viewBox="0 0 24 24" aria-hidden="true" className="size-7 fill-current">
    <path d="M12 2a9.7 9.7 0 0 0-8.3 14.72L2.4 21.6l5-1.3A9.76 9.76 0 1 0 12 2Zm0 17.55a7.75 7.75 0 0 1-3.95-1.08l-.28-.17-2.96.78.79-2.88-.18-.3A7.75 7.75 0 1 1 12 19.55Zm4.25-5.8c-.23-.12-1.38-.68-1.6-.76-.21-.08-.37-.12-.53.12-.15.23-.6.76-.74.92-.13.15-.27.17-.5.05-.23-.11-.98-.36-1.87-1.15a7 7 0 0 1-1.29-1.6c-.13-.23 0-.35.1-.47.1-.1.23-.27.35-.4.11-.14.15-.24.23-.4.08-.15.04-.29-.02-.4-.06-.12-.53-1.28-.72-1.75-.2-.46-.39-.4-.53-.4h-.45c-.15 0-.4.06-.6.3-.22.23-.82.8-.82 1.96s.84 2.28.96 2.44c.11.15 1.66 2.53 4.02 3.55.56.24 1 .39 1.34.5.56.18 1.07.15 1.48.09.45-.07 1.38-.57 1.58-1.11.19-.55.19-1.02.13-1.11-.05-.1-.21-.16-.44-.28Z" />
  </svg>;
}

const whatsappContacts = [
  { label: "WhatsApp", href: "https://wa.me/5543991569210", ariaLabel: "Abrir WhatsApp do atendimento 43" },
  { label: "WhatsApp", href: "https://wa.me/5567996182732", ariaLabel: "Abrir WhatsApp do atendimento 67" },
];

export default function ContactPage() {
  return <main className="relative overflow-hidden bg-gradient-to-br from-[#061a31] via-[#0d3159] to-[#071b33] py-20 text-white">
    <div className="absolute -left-40 top-20 size-96 rounded-full bg-[#c9a45c]/10 blur-3xl" />
    <div className="absolute -right-40 bottom-0 size-[30rem] rounded-full bg-[#1f5787]/30 blur-3xl" />
    <section className="container-site relative grid gap-14 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
      <div className="py-4">
        <p className="eyebrow">Fale conosco</p>
        <h1 className="mt-4 font-serif text-5xl font-bold leading-tight sm:text-6xl">Vamos conversar sobre genética?</h1>
        <p className="mt-6 max-w-lg text-lg leading-8 text-white/70">Conte o que você procura. Nossa equipe retornará com informações e recomendações alinhadas ao seu objetivo.</p>
        <div className="mt-10">
          <p className="text-sm font-bold uppercase tracking-[.16em] text-[#d8b66f]">Atendimento pelo WhatsApp</p>
          <div className="mt-4 grid max-w-lg gap-3 sm:grid-cols-2">
            {whatsappContacts.map((contact) => <a key={contact.href} href={contact.href} target="_blank" rel="noreferrer" aria-label={contact.ariaLabel} className="flex items-center justify-center gap-3 rounded-xl border border-[#58d68d]/40 bg-[#25D366] px-5 py-4 font-bold text-[#052414] shadow-lg hover:-translate-y-1 hover:bg-[#43df7c] hover:shadow-xl">
              <WhatsAppIcon /> <span>{contact.label}</span>
            </a>)}
          </div>
        </div>
      </div>
      <ContactForm />
    </section>
  </main>;
}

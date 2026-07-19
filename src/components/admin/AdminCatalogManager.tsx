"use client";

import Link from "next/link";
import Image from "next/image";
import { FormEvent, useMemo, useState } from "react";
import { LogoutButton } from "./LogoutButton";
import { slugifyProductName } from "@/services/local-catalog";
import type { GeneticEvaluation, Product, ProductKind } from "@/types/catalog";
import { animalTaxonomy, embryoTaxonomy, semenTaxonomy } from "@/data/taxonomy";
import { geneticEvaluationPrograms } from "@/data/genetic-evaluations";

const labels = { semen: "Sêmen", embriao: "Embrião", animal: "Animal" } as const;
const emptyProduct: Product = { id: "", slug: "", name: "", kind: "semen", category: "", breed: "", description: "", pedigree: "", image: "", rating: 5, attributes: {} };
const taxonomies = { semen: semenTaxonomy, embriao: embryoTaxonomy, animal: animalTaxonomy };

export function AdminCatalogManager({ baseProducts, email }: { baseProducts: Product[]; email: string }) {
  const [catalog, setCatalog] = useState(baseProducts);
  const [editing, setEditing] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);
  const [formKind, setFormKind] = useState<ProductKind>("semen");
  const [formCategory, setFormCategory] = useState("");
  const [formBreed, setFormBreed] = useState("");
  const [imageData, setImageData] = useState("");
  const [evaluationRecords, setEvaluationRecords] = useState<GeneticEvaluation[]>([]);
  const [imageError, setImageError] = useState("");
  const [saving, setSaving] = useState(false);
  const [managerMessage, setManagerMessage] = useState("");

  const counts = useMemo(() => ({ semen: catalog.filter((p) => p.kind === "semen").length, embriao: catalog.filter((p) => p.kind === "embriao").length, animal: catalog.filter((p) => p.kind === "animal").length }), [catalog]);

  function startNew() { setEditing({ ...emptyProduct }); setFormKind("semen"); setFormCategory(""); setFormBreed(""); setImageData(""); setEvaluationRecords([]); setImageError(""); setManagerMessage(""); setOpen(true); }
  function startEdit(product: Product) { setEditing({ ...product, attributes: { ...product.attributes } }); setFormKind(product.kind); setFormCategory(product.category); setFormBreed(product.breed); setImageData(product.image); setEvaluationRecords(product.geneticEvaluationRecords ?? Object.entries(product.geneticEvaluations ?? {}).map(([program, value]) => ({ program, trait: "Resultado geral", value }))); setImageError(""); setOpen(true); }
  async function removeProduct(product: Product) {
    if (!window.confirm(`Remover “${product.name}” do catálogo?`)) return;
    setManagerMessage("");
    const response = await fetch(`/api/admin/catalog?id=${encodeURIComponent(product.id)}`, { method: "DELETE" });
    if (response.ok) { setCatalog((current) => current.filter((item) => item.id !== product.id)); setManagerMessage("Produto removido com sucesso."); }
    else setManagerMessage((await response.json()).message ?? "Não foi possível remover o produto.");
  }

  async function handleImage(file?: File) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { setImageError("Selecione um arquivo de imagem válido."); return; }
    setImageError("");
    try { setImageData(await optimizeImage(file)); }
    catch { setImageError("Não foi possível processar essa imagem."); }
  }

  function addEvaluation() { setEvaluationRecords((current) => [...current, { program: "ANCP", trait: geneticEvaluationPrograms.ANCP[0], value: "" }]); }
  function updateEvaluation(index: number, patch: Partial<GeneticEvaluation>) { setEvaluationRecords((current) => current.map((item, itemIndex) => itemIndex === index ? { ...item, ...patch } : item)); }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!editing) return;
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const attributes = Object.fromEntries(String(data.get("attributes") ?? "").split("\n").map((line) => line.split(":")).filter((parts) => parts.length >= 2).map(([key, ...value]) => [key.trim(), value.join(":").trim()]));
    const geneticEvaluations = Object.fromEntries([...new Set(evaluationRecords.map((item) => item.program))].map((program) => [program, `${evaluationRecords.filter((item) => item.program === program && item.value.trim()).length} avaliações`]));
    const product: Product = {
      ...editing,
      name,
      slug: editing.slug || `${slugifyProductName(name)}-${Date.now().toString().slice(-5)}`,
      kind: formKind,
      category: formCategory, breed: formBreed,
      description: String(data.get("description") ?? "").trim(), pedigree: String(data.get("pedigree") ?? "").trim(),
      image: imageData, videoUrl: String(data.get("videoUrl") ?? "").trim() || undefined,
      pdfUrl: String(data.get("pdfUrl") ?? "").trim() || undefined, rating: Number(data.get("rating") ?? 5), attributes, geneticEvaluations, geneticEvaluationRecords: evaluationRecords.filter((item) => item.value.trim()),
    };
    if (!imageData) { setImageError("Selecione uma foto para o produto."); return; }
    const exists = Boolean(product.id && catalog.some((item) => item.id === product.id));
    setSaving(true); setManagerMessage("");
    try {
      const response = await fetch("/api/admin/catalog", { method: exists ? "PUT" : "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(product) });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message ?? "Não foi possível salvar o produto.");
      const saved = result as Product;
      setCatalog((current) => exists ? current.map((item) => item.id === saved.id ? saved : item) : [saved, ...current]);
      setManagerMessage("Produto salvo no catálogo online com sucesso.");
      setOpen(false); setEditing(null);
    } catch (error) { setManagerMessage(error instanceof Error ? error.message : "Não foi possível salvar o produto."); }
    finally { setSaving(false); }
  }

  return <main className="min-h-[calc(100vh-108px)] bg-[#041326] text-white">
    <div className="border-b border-white/10 bg-[radial-gradient(circle_at_85%_20%,rgba(42,103,157,.25),transparent_28%),linear-gradient(135deg,#061a31,#0a3157)]"><div className="container-site flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.24em] text-[#dfa762]">Painel FertEmbryo</p><h1 className="mt-2 font-serif text-4xl font-bold">Gestão do catálogo</h1><p className="mt-2 text-sm text-white/55">Sessão ativa para {email}</p></div><div className="flex flex-wrap gap-3"><Link href="/" className="rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-bold text-white/80 hover:bg-white/10">Visualizar site</Link><LogoutButton /></div></div></div>
    <div className="container-site py-12">
      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{[["Total do catálogo", catalog.length, "itens cadastrados"], ["Sêmen", counts.semen, "reprodutores"], ["Embriões", counts.embriao, "matrizes"], ["Animais", counts.animal, "animais disponíveis"]].map(([title, value, note], index) => <article key={String(title)} className={`rounded-2xl border p-6 shadow-xl ${index === 0 ? "border-[#d8a65f]/25 bg-gradient-to-br from-[#0b2c4c] to-[#06192f]" : "border-white/10 bg-[#071d35]"}`}><p className="text-sm font-bold uppercase tracking-wider text-white/48">{title}</p><p className={`mt-4 font-serif text-5xl font-bold ${index === 0 ? "text-[#e5ac68]" : ""}`}>{value}</p><p className="mt-2 text-sm text-white/48">{note}</p></article>)}</section>
      {managerMessage && <p className="mt-6 rounded-xl border border-[#d8a65f]/25 bg-[#d8a65f]/10 px-5 py-4 text-sm font-bold text-[#f0c88f]">{managerMessage}</p>}
      <section className="mt-8 overflow-hidden rounded-2xl border border-white/10 bg-[#071d35] shadow-2xl"><div className="flex flex-col gap-4 border-b border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between"><div><p className="text-xs font-bold uppercase tracking-[.2em] text-[#dfa762]">Catálogo</p><h2 className="mt-1 font-serif text-2xl font-bold">Produtos cadastrados</h2></div><button onClick={startNew} className="rounded-xl bg-gradient-to-r from-[#a8662b] via-[#d79350] to-[#b56e32] px-5 py-3 text-sm font-bold shadow-lg hover:-translate-y-0.5 hover:brightness-110">+ Adicionar produto</button></div>
        <div className="divide-y divide-white/8">{catalog.map((product) => <div key={product.id} className="grid gap-3 px-6 py-4 hover:bg-white/[.025] md:grid-cols-[1fr_130px_120px_170px] md:items-center"><div><p className="font-bold text-white/90">{product.name}</p><p className="mt-1 text-sm text-white/42">{product.category}</p></div><p className="text-sm text-white/62">{product.breed}</p><span className="w-fit rounded-full border border-[#d8a65f]/25 bg-[#d8a65f]/8 px-3 py-1 text-xs font-bold text-[#e6b474]">{labels[product.kind]}</span><div className="flex gap-2"><button onClick={() => startEdit(product)} className="rounded-lg border border-white/15 px-3 py-2 text-xs font-bold hover:border-[#d8a65f]/50 hover:text-[#e6b474]">Editar</button><button onClick={() => removeProduct(product)} className="rounded-lg border border-red-300/15 px-3 py-2 text-xs font-bold text-red-200/70 hover:bg-red-950/40">Remover</button></div></div>)}</div>
      </section>
    </div>
    {open && editing && <div className="fixed inset-0 z-[80] overflow-y-auto bg-[#020a14]/85 p-4 backdrop-blur-sm"><div className="mx-auto my-8 max-w-3xl rounded-2xl border border-[#d8a65f]/30 bg-[#071d35] p-6 shadow-2xl sm:p-8"><div className="flex items-center justify-between"><h2 className="font-serif text-3xl font-bold">{catalog.some((p) => p.id === editing.id) ? "Editar produto" : "Novo produto"}</h2><button onClick={() => setOpen(false)} className="text-2xl text-white/55 hover:text-white">×</button></div><form onSubmit={submit} className="mt-7 grid gap-5 sm:grid-cols-2">
      <Field label="Nome"><input name="name" required defaultValue={editing.name} className="admin-input" /></Field><Field label="Tipo"><select name="kind" value={formKind} onChange={(event) => { const kind = event.target.value as ProductKind; setFormKind(kind); setFormCategory(""); setFormBreed(""); }} className="admin-input"><option value="semen">Sêmen</option><option value="embriao">Embrião</option><option value="animal">Animal</option></select></Field>
      <Field label="Categoria"><select name="category" required value={formCategory} onChange={(event) => { setFormCategory(event.target.value); setFormBreed(""); }} className="admin-input"><option value="">Selecione uma categoria</option>{Object.keys(taxonomies[formKind]).map((category) => <option key={category} value={category}>{category}</option>)}</select></Field><Field label="Raça"><select name="breed" required value={formBreed} onChange={(event) => setFormBreed(event.target.value)} disabled={!formCategory} className="admin-input disabled:cursor-not-allowed disabled:opacity-50"><option value="">Selecione uma raça</option>{(taxonomies[formKind][formCategory] ?? []).map((breed) => <option key={breed} value={breed}>{breed}</option>)}</select></Field>
      <Field label="Descrição" wide><textarea name="description" required rows={3} defaultValue={editing.description} className="admin-input" /></Field><Field label="Pedigree" wide><textarea name="pedigree" required rows={2} defaultValue={editing.pedigree} className="admin-input" /></Field>
      <Field label="Foto do produto" wide><div className="grid gap-4 rounded-xl border border-dashed border-white/20 bg-[#031326]/40 p-4 sm:grid-cols-[1fr_160px] sm:items-center"><div><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(event) => handleImage(event.target.files?.[0])} className="block w-full text-sm font-normal text-white/60 file:mr-4 file:rounded-lg file:border-0 file:bg-[#d79350] file:px-4 file:py-2.5 file:font-bold file:text-white hover:file:brightness-110" /><p className="mt-2 text-xs font-normal leading-5 text-white/38">Escolha uma foto JPG, PNG ou WebP. Ela será otimizada automaticamente.</p>{imageError && <p className="mt-2 text-xs font-bold text-red-200">{imageError}</p>}</div>{imageData && <div className="relative aspect-[4/3] overflow-hidden rounded-lg border border-white/15 bg-white/5"><Image src={imageData} alt="Prévia da foto" fill className="object-cover" sizes="160px" /></div>}</div></Field><Field label="URL do vídeo"><input name="videoUrl" type="url" defaultValue={editing.videoUrl} className="admin-input" /></Field><Field label="URL do PDF"><input name="pdfUrl" type="url" defaultValue={editing.pdfUrl} className="admin-input" /></Field>
      <Field label="Avaliação"><input name="rating" type="number" min="0" max="5" step="0.1" defaultValue={editing.rating} className="admin-input" /></Field><Field label="Informações técnicas adicionais" wide><p className="mb-2 text-xs font-normal leading-5 text-white/42">Use para dados específicos, por exemplo: Registro: ABC 123, Peso: 850 kg ou Nascimento: 05/2022. Digite um item por linha.</p><textarea name="attributes" rows={4} placeholder={"Registro: ABC 12345\nNascimento: 05/2022\nPeso: 850 kg"} defaultValue={Object.entries(editing.attributes).map(([key, value]) => `${key}: ${value}`).join("\n")} className="admin-input" /></Field>
      <Field label="Avaliações dos programas de genética" wide><div className="rounded-xl border border-white/12 bg-[#031326]/40 p-4"><div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"><p className="text-xs font-normal leading-5 text-white/48">A raça <strong className="text-[#e6b474]">{formBreed || "selecionada acima"}</strong> será vinculada automaticamente. Escolha o programa, a característica e informe o resultado.</p><button type="button" onClick={addEvaluation} className="shrink-0 rounded-lg bg-[#d79350] px-4 py-2.5 text-xs font-bold text-white hover:brightness-110">+ Adicionar avaliação</button></div>{evaluationRecords.length === 0 && <p className="mt-4 rounded-lg border border-dashed border-white/12 p-4 text-center text-xs font-normal text-white/35">Nenhuma avaliação cadastrada.</p>}<div className="mt-4 space-y-3">{evaluationRecords.map((evaluation, index) => <div key={index} className="grid gap-2 rounded-xl border border-white/10 bg-[#071d35] p-3 sm:grid-cols-[150px_1fr_150px_38px]"><select aria-label="Programa" value={evaluation.program} onChange={(event) => { const program = event.target.value; updateEvaluation(index, { program, trait: geneticEvaluationPrograms[program][0] }); }} className="admin-input">{Object.keys(geneticEvaluationPrograms).map((program) => <option key={program}>{program}</option>)}</select><select aria-label="Característica" value={evaluation.trait} onChange={(event) => updateEvaluation(index, { trait: event.target.value })} className="admin-input">{(geneticEvaluationPrograms[evaluation.program] ?? [evaluation.trait]).map((trait) => <option key={trait}>{trait}</option>)}</select><input aria-label="Resultado" value={evaluation.value} onChange={(event) => updateEvaluation(index, { value: event.target.value })} placeholder="Resultado" className="admin-input" /><button type="button" aria-label="Remover avaliação" onClick={() => setEvaluationRecords((current) => current.filter((_, itemIndex) => itemIndex !== index))} className="rounded-lg border border-red-300/15 text-red-200/75 hover:bg-red-950/40">×</button></div>)}</div></div></Field>
      <div className="flex justify-end gap-3 sm:col-span-2"><button type="button" onClick={() => setOpen(false)} disabled={saving} className="rounded-xl border border-white/15 px-5 py-3 font-bold text-white/70">Cancelar</button><button type="submit" disabled={saving} className="rounded-xl bg-gradient-to-r from-[#a8662b] via-[#d79350] to-[#b56e32] px-6 py-3 font-bold disabled:cursor-wait disabled:opacity-60">{saving ? "Salvando..." : "Salvar produto"}</button></div>
    </form></div></div>}
  </main>;
}

function Field({ label, wide = false, children }: { label: string; wide?: boolean; children: React.ReactNode }) { return <label className={`block text-sm font-bold text-white/75 ${wide ? "sm:col-span-2" : ""}`}>{label}<span className="mt-2 block">{children}</span></label>; }

function optimizeImage(file: File, maxSize = 1400, quality = .82): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = reject;
    reader.onload = () => {
      const image = new window.Image();
      image.onerror = reject;
      image.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
        const canvas = document.createElement("canvas");
        canvas.width = Math.round(image.width * scale); canvas.height = Math.round(image.height * scale);
        const context = canvas.getContext("2d");
        if (!context) { reject(new Error("Canvas indisponível")); return; }
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/webp", quality));
      };
      image.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

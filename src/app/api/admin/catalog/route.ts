import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/admin-auth";
import { productToRow, rowToProduct, supabaseRequest, type ProductRow } from "@/lib/supabase-catalog";
import type { Product } from "@/types/catalog";

async function authorized() {
  const store = await cookies();
  return Boolean(verifyAdminSession(store.get(ADMIN_COOKIE_NAME)?.value));
}

async function uploadImage(dataUrl: string, slug: string) {
  if (!dataUrl.startsWith("data:image/")) return dataUrl;
  const match = dataUrl.match(/^data:(image\/(?:jpeg|png|webp));base64,(.+)$/);
  if (!match) throw new Error("Formato de imagem inválido.");
  const extension = match[1] === "image/jpeg" ? "jpg" : match[1].split("/")[1];
  const fileName = `${slug}-${Date.now()}.${extension}`;
  const configUrl = (process.env.NEXT_PUBLIC_SUPABASE_URL ?? process.env.SUPABASE_URL)?.replace(/\/$/, "");
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!configUrl || !key) throw new Error("Armazenamento não configurado.");
  const response = await fetch(`${configUrl}/storage/v1/object/product-images/${fileName}`, {
    method: "POST", headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": match[1], "x-upsert": "true" },
    body: Buffer.from(match[2], "base64"),
  });
  if (!response.ok) throw new Error(await response.text());
  return `${configUrl}/storage/v1/object/public/product-images/${fileName}`;
}

async function replaceEvaluations(productId: string, product: Product) {
  await supabaseRequest(`/rest/v1/genetic_evaluations?product_id=eq.${encodeURIComponent(productId)}`, { method: "DELETE", headers: { Prefer: "return=minimal" } }, true);
  const records = product.geneticEvaluationRecords ?? [];
  if (records.length) await supabaseRequest("/rest/v1/genetic_evaluations", { method: "POST", headers: { Prefer: "return=minimal" }, body: JSON.stringify(records.map((record) => ({ product_id: productId, ...record }))) }, true);
}

export async function POST(request: Request) {
  if (!(await authorized())) return NextResponse.json({ message: "Acesso não autorizado." }, { status: 401 });
  try {
    const product = await request.json() as Product;
    product.image = await uploadImage(product.image, product.slug);
    const rows = await supabaseRequest<ProductRow[]>("/rest/v1/products?select=*", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify(productToRow(product)) }, true);
    await replaceEvaluations(rows[0].id, product);
    const complete = await supabaseRequest<ProductRow[]>(`/rest/v1/products?id=eq.${rows[0].id}&select=*,genetic_evaluations(program,trait,value)`, {}, true);
    return NextResponse.json(rowToProduct(complete[0]));
  } catch (error) { return NextResponse.json({ message: error instanceof Error ? error.message : "Erro ao salvar produto." }, { status: 500 }); }
}

export async function PUT(request: Request) {
  if (!(await authorized())) return NextResponse.json({ message: "Acesso não autorizado." }, { status: 401 });
  try {
    const product = await request.json() as Product;
    product.image = await uploadImage(product.image, product.slug);
    const rows = await supabaseRequest<ProductRow[]>(`/rest/v1/products?id=eq.${encodeURIComponent(product.id)}&select=*`, { method: "PATCH", headers: { Prefer: "return=representation" }, body: JSON.stringify(productToRow(product)) }, true);
    if (!rows[0]) return NextResponse.json({ message: "Produto não encontrado." }, { status: 404 });
    await replaceEvaluations(product.id, product);
    const complete = await supabaseRequest<ProductRow[]>(`/rest/v1/products?id=eq.${product.id}&select=*,genetic_evaluations(program,trait,value)`, {}, true);
    return NextResponse.json(rowToProduct(complete[0]));
  } catch (error) { return NextResponse.json({ message: error instanceof Error ? error.message : "Erro ao atualizar produto." }, { status: 500 }); }
}

export async function DELETE(request: Request) {
  if (!(await authorized())) return NextResponse.json({ message: "Acesso não autorizado." }, { status: 401 });
  const id = new URL(request.url).searchParams.get("id");
  if (!id) return NextResponse.json({ message: "Produto inválido." }, { status: 400 });
  try {
    await supabaseRequest(`/rest/v1/products?id=eq.${encodeURIComponent(id)}`, { method: "DELETE", headers: { Prefer: "return=minimal" } }, true);
    return NextResponse.json({ success: true });
  } catch (error) { return NextResponse.json({ message: error instanceof Error ? error.message : "Erro ao remover produto." }, { status: 500 }); }
}

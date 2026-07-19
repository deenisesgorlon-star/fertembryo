import type { Metadata } from "next";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { AdminCatalogManager } from "@/components/admin/AdminCatalogManager";
import { getProducts } from "@/services/catalog";
import { ADMIN_COOKIE_NAME, verifyAdminSession } from "@/lib/admin-auth";

export const metadata: Metadata = { title: "Painel Administrativo", robots: { index: false, follow: false } };

export default async function AdminDashboardPage() {
  const cookieStore = await cookies();
  const session = verifyAdminSession(cookieStore.get(ADMIN_COOKIE_NAME)?.value);
  if (!session) redirect("/admin");
  return <AdminCatalogManager baseProducts={await getProducts()} email={session.email} />;
}

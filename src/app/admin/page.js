import AdminDashboard from "@/components/admin/AdminDashboard";
import AdminLogin from "@/components/admin/AdminLogin";
import { adminConfigured, isAdmin } from "@/lib/adminAuth";

export const dynamic = "force-dynamic";
export const metadata = { title: "Orders", robots: { index: false, follow: false } };

export default async function AdminPage() {
  const signedIn = await isAdmin();
  return (
    <div className="min-h-screen bg-night">
      {signedIn ? <AdminDashboard /> : <AdminLogin configured={adminConfigured()} />}
    </div>
  );
}

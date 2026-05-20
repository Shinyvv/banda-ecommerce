import { AdminSidebar } from "@/components/admin/admin-sidebar";

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen bg-muted/30 md:grid md:grid-cols-[16rem_1fr]">
      <AdminSidebar />
      <div className="flex flex-col">{children}</div>
    </div>
  );
}

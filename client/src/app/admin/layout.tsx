import AdminShell from "@/components/admin/AdminShell";

export const metadata = {
  title: "Admin Workspace | Sagacious Digital",
  description: "Secure administration workspace for Sagacious Digital.",
};

export default function AdminLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <AdminShell>{children}</AdminShell>;
}

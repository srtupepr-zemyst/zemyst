import { Suspense } from "react";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { AdminTopNav } from "@/components/admin/AdminTopNav";
import { Container } from "@/components/layout/Container";
import { Skeleton } from "@/components/ui/skeleton";

async function AuthenticatedAdminShell({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();

  if (!session?.user) {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-[70vh] bg-ivory/60">
      <AdminTopNav adminEmail={session.user.email} />
      <div className="py-8 sm:py-10">
        <Container>{children}</Container>
      </div>
    </div>
  );
}

function AdminShellFallback() {
  return (
    <div className="min-h-[70vh] bg-ivory/60">
      <div className="h-24 border-b border-border bg-white" />
      <Container className="py-10">
        <Skeleton className="h-48 w-full rounded-3xl bg-white" />
      </Container>
    </div>
  );
}

export default function AdminDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <Suspense fallback={<AdminShellFallback />}>
      <AuthenticatedAdminShell>{children}</AuthenticatedAdminShell>
    </Suspense>
  );
}

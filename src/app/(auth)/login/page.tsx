import { redirect } from "next/navigation";
import { getCurrentUser, routeForRole } from "@/lib/auth";
import { LoginForm } from "@/features/auth/components/login-form";
import { ThemeToggle } from "@/components/shared/theme-toggle";

export default async function LoginPage() {
  const user = await getCurrentUser();
  if (user) redirect(routeForRole(user.role));

  return (
    <main className="relative flex min-h-screen items-center justify-center bg-muted/20 px-4 py-8 sm:py-10">
      <div className="absolute top-4 right-4">
        <ThemeToggle />
      </div>
      <LoginForm />
    </main>
  );
}

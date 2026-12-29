"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, Shield01Icon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { authClient, useSession } from "@/lib/auth-client";
import { loginSchema, type LoginInput } from "@/lib/validations";

export default function AdminLoginPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace("/admin");
    }
  }, [isPending, session, router]);

  const onSubmit = async (values: LoginInput) => {
    setSubmitting(true);
    try {
      const result = await authClient.signIn.email({
        email: values.email.trim().toLowerCase(),
        password: values.password,
      });

      if (result.error) {
        toast.error("Invalid email or password");
        return;
      }

      toast.success("Signed in successfully");
      router.push("/admin");
      router.refresh();
    } catch {
      toast.error("Invalid email or password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16 sm:py-24">
      <Container className="max-w-md">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-forest hover:underline"
          >
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              strokeWidth={2}
              className="size-4"
              aria-hidden="true"
            />
            Back to site
          </Link>
        </div>

        <div className="rounded-3xl border border-border bg-white p-6 sm:p-8">
          <div className="flex flex-col items-center text-center">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-leaf/50 text-forest">
              <HugeiconsIcon
                icon={Shield01Icon}
                strokeWidth={2}
                className="size-6"
                aria-hidden="true"
              />
            </div>
            <h1 className="mt-4 font-heading text-2xl font-semibold text-charcoal">
              Admin Sign In
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Sign in with your administrator email and password.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 space-y-4"
            noValidate
          >
            <div>
              <label
                htmlFor="admin-login-email"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Email
              </label>
              <Input
                id="admin-login-email"
                type="email"
                autoComplete="email"
                placeholder="admin@example.com"
                {...register("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "admin-login-email-error" : undefined
                }
                className="bg-ivory/60"
              />
              {errors.email ? (
                <p
                  id="admin-login-email-error"
                  className="mt-1 text-xs text-destructive"
                >
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="admin-login-password"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Password
              </label>
              <Input
                id="admin-login-password"
                type="password"
                autoComplete="current-password"
                placeholder="••••••••"
                {...register("password")}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "admin-login-password-error" : undefined
                }
                className="bg-ivory/60"
              />
              {errors.password ? (
                <p
                  id="admin-login-password-error"
                  className="mt-1 text-xs text-destructive"
                >
                  {errors.password.message}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              disabled={submitting}
              size="lg"
              className="mt-2 w-full"
            >
              {submitting ? "Signing in..." : "Sign In"}
            </Button>
          </form>
        </div>
      </Container>
    </section>
  );
}

"use client";

import { Suspense, useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, UserIcon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { customerAuthClient, useSession } from "@/lib/customer-auth-client";
import {
  consumerLoginSchema,
  type ConsumerLoginInput,
} from "@/lib/validations";

function LoginFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { data: session, isPending } = useSession();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ConsumerLoginInput>({
    resolver: zodResolver(consumerLoginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace("/account");
    }
  }, [isPending, session, router]);

  const onSubmit = async (values: ConsumerLoginInput) => {
    setSubmitting(true);
    try {
      const result = await customerAuthClient.signIn.email({
        email: values.email.trim().toLowerCase(),
        password: values.password,
      });

      if (result.error) {
        toast.error("Invalid email or password");
        return;
      }

      const from = searchParams.get("from");
      const destination = from && from.startsWith("/") ? from : "/account";

      toast.success("Signed in");
      router.push(destination);
      router.refresh();
    } catch {
      toast.error("Invalid email or password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Card className="rounded-3xl border border-border bg-white p-6 ring-0 sm:p-8">
      <div className="flex flex-col items-center text-center">
        <div className="flex size-12 items-center justify-center rounded-2xl bg-leaf/50 text-forest">
          <HugeiconsIcon
            icon={UserIcon}
            strokeWidth={2}
            className="size-6"
            aria-hidden="true"
          />
        </div>
        <h1 className="mt-4 font-heading text-2xl font-semibold text-charcoal">
          Sign in to Zemyst
        </h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Access your account and order history.
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="mt-6 space-y-4"
        noValidate
      >
        <div>
          <label
            htmlFor="login-email"
            className="mb-1.5 block text-sm font-medium text-charcoal"
          >
            Email
          </label>
          <Input
            id="login-email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            {...register("email")}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "login-email-error" : undefined}
            className="bg-ivory/60"
          />
          {errors.email ? (
            <p
              id="login-email-error"
              className="mt-1 text-xs text-destructive"
            >
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <label
            htmlFor="login-password"
            className="mb-1.5 block text-sm font-medium text-charcoal"
          >
            Password
          </label>
          <Input
            id="login-password"
            type="password"
            autoComplete="current-password"
            placeholder="••••••••"
            {...register("password")}
            aria-invalid={Boolean(errors.password)}
            aria-describedby={
              errors.password ? "login-password-error" : undefined
            }
            className="bg-ivory/60"
          />
          {errors.password ? (
            <p
              id="login-password-error"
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

      <p className="mt-6 border-t border-border/80 pt-5 text-center text-sm text-muted-foreground">
        New to Zemyst?{" "}
        <Link
          href="/signup"
          className="font-medium text-forest hover:underline"
        >
          Create an account
        </Link>
      </p>
    </Card>
  );
}

export default function LoginPage() {
  return (
    <section className="py-14 sm:py-20">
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
            Back to Home
          </Link>
        </div>

        <Suspense
          fallback={<Skeleton className="h-96 w-full rounded-3xl bg-white" />}
        >
          <LoginFormContent />
        </Suspense>
      </Container>
    </section>
  );
}

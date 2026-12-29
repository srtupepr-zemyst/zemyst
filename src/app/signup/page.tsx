"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { HugeiconsIcon } from "@hugeicons/react";
import { ArrowLeft01Icon, UserIcon } from "@hugeicons/core-free-icons";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { customerAuthClient, useSession } from "@/lib/customer-auth-client";
import { signupSchema, type SignupInput } from "@/lib/validations";

export default function SignupPage() {
  const router = useRouter();
  const { data: session, isPending } = useSession();
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignupInput>({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  useEffect(() => {
    if (!isPending && session?.user) {
      router.replace("/account");
    }
  }, [isPending, session, router]);

  const onSubmit = async (values: SignupInput) => {
    setSubmitting(true);
    try {
      const result = await customerAuthClient.signUp.email({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
      });

      if (result.error) {
        toast.error(
          result.error.message || "Unable to create account. Please try again."
        );
        return;
      }

      toast.success("Account created! Welcome to Zemyst.");
      router.push("/account");
      router.refresh();
    } catch {
      toast.error("Unable to create account. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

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
              Create your account
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Track your orders and pre-fill checkout details.
            </p>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="mt-6 space-y-4"
            noValidate
          >
            <div>
              <label
                htmlFor="signup-name"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Name
              </label>
              <Input
                id="signup-name"
                autoComplete="name"
                placeholder="Your full name"
                {...register("name")}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "signup-name-error" : undefined}
                className="bg-ivory/60"
              />
              {errors.name ? (
                <p
                  id="signup-name-error"
                  className="mt-1 text-xs text-destructive"
                >
                  {errors.name.message}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="signup-email"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Email
              </label>
              <Input
                id="signup-email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                {...register("email")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={
                  errors.email ? "signup-email-error" : undefined
                }
                className="bg-ivory/60"
              />
              {errors.email ? (
                <p
                  id="signup-email-error"
                  className="mt-1 text-xs text-destructive"
                >
                  {errors.email.message}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="signup-password"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Password
              </label>
              <Input
                id="signup-password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                {...register("password")}
                aria-invalid={Boolean(errors.password)}
                aria-describedby={
                  errors.password ? "signup-password-error" : undefined
                }
                className="bg-ivory/60"
              />
              {errors.password ? (
                <p
                  id="signup-password-error"
                  className="mt-1 text-xs text-destructive"
                >
                  {errors.password.message}
                </p>
              ) : null}
            </div>

            <div>
              <label
                htmlFor="signup-confirm-password"
                className="mb-1.5 block text-sm font-medium text-charcoal"
              >
                Confirm Password
              </label>
              <Input
                id="signup-confirm-password"
                type="password"
                autoComplete="new-password"
                placeholder="Re-enter your password"
                {...register("confirmPassword")}
                aria-invalid={Boolean(errors.confirmPassword)}
                aria-describedby={
                  errors.confirmPassword
                    ? "signup-confirm-password-error"
                    : undefined
                }
                className="bg-ivory/60"
              />
              {errors.confirmPassword ? (
                <p
                  id="signup-confirm-password-error"
                  className="mt-1 text-xs text-destructive"
                >
                  {errors.confirmPassword.message}
                </p>
              ) : null}
            </div>

            <Button
              type="submit"
              disabled={submitting}
              size="lg"
              className="mt-2 w-full"
            >
              {submitting ? "Creating account..." : "Create Account"}
            </Button>

            <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
              By creating an account you agree to our{" "}
              <a href="#terms" className="underline hover:text-forest">
                Terms
              </a>{" "}
              and{" "}
              <a href="#privacy" className="underline hover:text-forest">
                Privacy Policy
              </a>
              .
            </p>
          </form>

          <p className="mt-6 border-t border-border/80 pt-5 text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-medium text-forest hover:underline"
            >
              Sign in
            </Link>
          </p>
        </Card>
      </Container>
    </section>
  );
}

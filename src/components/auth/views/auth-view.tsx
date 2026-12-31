import Image from "next/image";
import Link from "next/link";
import type { FieldErrors, UseFormRegister } from "react-hook-form";

import type { AuthValues } from "@/components/auth/hooks/use-auth";
import { AlertCircleIcon, GoogleIcon } from "@/components/icons";
import { Spinner } from "@/components/shared/spinner";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";

const COPY = {
  "sign-in": {
    title: "Welcome back",
    subtitle: "Sign in to pick up where you left off.",
    submit: "Sign in",
    prompt: "New to Zing?",
    switchLabel: "Create an account",
    switchHref: "/sign-up",
  },
  "sign-up": {
    title: "Create your account",
    subtitle: "Start chatting with friends and family.",
    submit: "Create account",
    prompt: "Already have an account?",
    switchLabel: "Sign in",
    switchHref: "/sign-in",
  },
} as const;

interface AuthViewProps {
  readonly mode: keyof typeof COPY;
  readonly register: UseFormRegister<AuthValues>;
  readonly errors: FieldErrors<AuthValues>;
  readonly hasProviderError: boolean;
  readonly isSubmitting: boolean;
  readonly isRedirecting: boolean;
  readonly onSubmit: React.FormEventHandler<HTMLFormElement>;
  readonly onGoogle: () => void;
}

/** Sign-in and sign-up form. */
export const AuthView = ({
  mode,
  register,
  errors,
  hasProviderError,
  isSubmitting,
  isRedirecting,
  onSubmit,
  onGoogle,
}: AuthViewProps) => {
  const copy = COPY[mode];
  const isBusy = isSubmitting || isRedirecting;

  const fields = [
    ...(mode === "sign-up"
      ? [
          {
            name: "name",
            label: "Name",
            type: "text",
            autoComplete: "name",
            placeholder: "Your name",
          } as const,
        ]
      : []),
    {
      name: "email",
      label: "Email address",
      type: "email",
      autoComplete: "email",
      placeholder: "you@example.com",
    } as const,
    {
      name: "password",
      label: "Password",
      type: "password",
      autoComplete: mode === "sign-in" ? "current-password" : "new-password",
      placeholder:
        mode === "sign-in" ? "Enter your password" : "Choose a password",
    } as const,
  ];

  return (
    <main className="bg-surface flex min-h-dvh flex-col items-center justify-center px-4 py-10">
      <div className="w-full max-w-sm">
        <Link
          href="/"
          aria-label="Zing home"
          className="focus-visible:ring-ring/50 mx-auto block w-fit rounded-lg outline-none focus-visible:ring-3"
        >
          <Image
            src="/images/logo.png"
            alt=""
            width={48}
            height={48}
            priority
          />
        </Link>
        <h1 className="mt-4 text-center text-2xl font-bold">
          {copy.title}
        </h1>
        <p className="text-muted-foreground mt-1.5 text-center text-sm">
          {copy.subtitle}
        </p>

        <div className="bg-card mt-6 rounded-xl border p-6">
          {hasProviderError && (
            <p
              role="alert"
              className="text-destructive mb-5 flex gap-2 text-sm"
            >
              <AlertCircleIcon className="size-5 shrink-0" />
              Google sign-in did not finish. If you signed up with a password,
              use that instead.
            </p>
          )}

          <form onSubmit={onSubmit} noValidate>
            <FieldGroup className="gap-5">
              {fields.map(
                ({ name, label, type, autoComplete, placeholder }) => (
                  <Field
                    key={name}
                    data-invalid={Boolean(errors[name])}
                    className="gap-2"
                  >
                    <FieldLabel htmlFor={name}>{label}</FieldLabel>
                    <Input
                      id={name}
                      type={type}
                      autoComplete={autoComplete}
                      placeholder={placeholder}
                      aria-invalid={Boolean(errors[name])}
                      disabled={isBusy}
                      className="h-10"
                      {...register(name)}
                    />
                    <FieldError errors={[errors[name]]} />
                  </Field>
                ),
              )}
              <Button type="submit" size="lg" disabled={isBusy}>
                {isSubmitting && <Spinner />}
                {copy.submit}
              </Button>
            </FieldGroup>
          </form>

          <div className="text-muted-foreground my-5 flex items-center gap-3 text-sm">
            <span className="bg-border h-px flex-1" />
            or
            <span className="bg-border h-px flex-1" />
          </div>

          <Button
            type="button"
            variant="outline"
            size="lg"
            className="w-full"
            disabled={isBusy}
            onClick={onGoogle}
          >
            {isRedirecting ? <Spinner /> : <GoogleIcon />}
            Continue with Google
          </Button>
        </div>

        <p className="text-muted-foreground mt-6 text-center text-sm">
          {copy.prompt}{" "}
          <Link
            href={copy.switchHref}
            className="text-primary font-semibold underline-offset-4 hover:underline"
          >
            {copy.switchLabel}
          </Link>
        </p>
      </div>
    </main>
  );
};

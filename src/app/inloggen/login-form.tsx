"use client";

import { useActionState } from "react";
import { login, type LoginState } from "@/lib/auth";

const initialState: LoginState = { email: "", errors: {} };

const inputClass =
  "block h-[34px] w-full rounded-[4px] border border-[#ccc] bg-white px-3 py-1.5 text-[#555] " +
  "shadow-[inset_0_1px_1px_rgb(0_0_0/0.075)] placeholder:text-[#999] " +
  "focus:border-[#66afe9] focus:outline-none " +
  "focus:shadow-[inset_0_1px_1px_rgb(0_0_0/0.075),0_0_8px_rgb(102_175_233/0.6)]";

export function LoginForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(login, initialState);
  const { email, errors } = state;

  return (
    <form action={action}>
      <input type="hidden" name="next" value={next} />
      <FieldError id="email-error" message={errors.email} />
      <input
        className={inputClass}
        name="email"
        type="text"
        inputMode="email"
        autoComplete="username"
        autoCapitalize="none"
        maxLength={64}
        placeholder="E-mail"
        aria-label="E-mail"
        aria-invalid={Boolean(errors.email)}
        aria-describedby={errors.email && "email-error"}
        defaultValue={email}
      />
      <FieldError id="password-error" message={errors.password} />
      <input
        className={inputClass}
        name="wachtwoord"
        type="password"
        autoComplete="current-password"
        placeholder="Wachtwoord"
        aria-label="Wachtwoord"
        aria-invalid={Boolean(errors.password)}
        aria-describedby={errors.password && "password-error"}
      />
      <button
        type="submit"
        disabled={pending}
        className="h-[34px] cursor-pointer rounded-[4px] border border-[#ccc] bg-white px-3 py-1.5 hover:border-[#adadad] hover:bg-[#ebebeb] disabled:opacity-65"
      >
        Inloggen
      </button>
    </form>
  );
}

function FieldError({ id, message }: { id: string; message?: string }) {
  return (
    message && (
      <p id={id} role="alert" className="text-[red] italic">
        {message}
      </p>
    )
  );
}

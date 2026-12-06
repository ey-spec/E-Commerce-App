"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaArrowLeft, FaShieldHalved } from "react-icons/fa6";
import { codeSchema, type CodeData } from "@/schemas/forgot-password.schema";
import {
  sendResetCode,
  verifyResetCode,
} from "@/actions/forgot-password.action";
import { showError, showSuccess } from "@/lib/toast";
import IconField from "./IconField";
import SubmitButton from "./SubmitButton";

export default function CodeStep({
  email,
  onDone,
  onChangeEmail,
}: {
  email: string;
  onDone: () => void;
  onChangeEmail: () => void;
}) {
  const [resending, setResending] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CodeData>({
    resolver: zodResolver(codeSchema),
    defaultValues: { resetCode: "" },
  });

  async function onSubmit({ resetCode }: CodeData) {
    const res = await verifyResetCode(resetCode);
    if (res.status !== "success") {
      showError("Invalid code", res.message);
      return;
    }
    showSuccess("Code verified", "Now choose a new password");
    onDone();
  }

  async function resend() {
    setResending(true);
    try {
      const res = await sendResetCode(email);
      if (res.status === "success") {
        showSuccess("Code resent", "Check your email again");
      } else {
        showError("Could not resend code", res.message);
      }
    } finally {
      setResending(false);
    }
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <IconField
        id="resetCode"
        label="Verification Code"
        icon={FaShieldHalved}
        type="text"
        inputMode="numeric"
        maxLength={6}
        placeholder="••••••"
        autoComplete="one-time-code"
        className="text-center font-mono text-2xl tracking-[0.5em]"
        error={errors.resetCode?.message}
        {...register("resetCode")}
      />

      <div className="text-center">
        <p className="text-sm text-gray-500">
          Didn&apos;t receive the code?{" "}
          <button
            type="button"
            onClick={resend}
            disabled={resending}
            className="font-semibold text-primary-600 transition-colors hover:text-primary-700 disabled:opacity-50"
          >
            {resending ? "Sending..." : "Resend Code"}
          </button>
        </p>
      </div>

      <SubmitButton loading={isSubmitting} loadingText="Verifying...">
        Verify Code
      </SubmitButton>

      <div className="text-center">
        <button
          type="button"
          onClick={onChangeEmail}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-primary-600"
        >
          <FaArrowLeft className="text-xs" aria-hidden />
          Change email address
        </button>
      </div>
    </form>
  );
}
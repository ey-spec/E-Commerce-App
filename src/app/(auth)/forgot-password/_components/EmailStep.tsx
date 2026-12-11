"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaArrowLeft, FaEnvelope } from "react-icons/fa6";
import { emailSchema, type EmailData } from "@/schemas/forgot-password.schema";
import { sendResetCode } from "@/actions/forgot-password.action";
import { showError, showSuccess } from "@/lib/toast";
import IconField from "./IconField";
import SubmitButton from "./SubmitButton";

export default function EmailStep({
  onDone,
}: {
  onDone: (email: string) => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<EmailData>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  });

  async function onSubmit({ email }: EmailData) {
    const res = await sendResetCode(email);
    if (res.status !== "success") {
      showError("Could not send code", res.message);
      return;
    }
    showSuccess("Code sent", "Check your email for the 6-digit code");
    onDone(email);
  }

  return (
    <>
      <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <IconField
          id="email"
          label="Email Address"
          icon={FaEnvelope}
          type="email"
          placeholder="Enter your email address"
          autoComplete="email"
          error={errors.email?.message}
          {...register("email")}
        />

        <SubmitButton loading={isSubmitting} loadingText="Sending...">
          Send Reset Code
        </SubmitButton>

        <div className="text-center">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
          >
            <FaArrowLeft className="text-xs" aria-hidden />
            Back to Sign In
          </Link>
        </div>
      </form>

      <div className="mt-8 border-t border-gray-100 pt-6 text-center">
        <p className="text-gray-600">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-semibold text-primary-600 transition-colors hover:text-primary-700"
          >
            Sign In
          </Link>
        </p>
      </div>
    </>
  );
}
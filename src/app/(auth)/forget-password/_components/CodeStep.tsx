"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaKey } from "react-icons/fa6";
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
    onDone();
  }

  async function resend() {
    const res = await sendResetCode(email);
    if (res.status === "success") showSuccess("Code resent", "Check your email");
    else showError("Could not resend", res.message);
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <p className="text-center text-sm text-gray-500">
        Code sent to <span className="font-medium text-gray-800">{email}</span>
      </p>

      <IconField
        id="resetCode"
        label="Reset Code"
        icon={FaKey}
        inputMode="numeric"
        maxLength={6}
        placeholder="123456"
        autoComplete="one-time-code"
        error={errors.resetCode?.message}
        {...register("resetCode")}
      />

      <SubmitButton loading={isSubmitting} loadingText="Verifying...">
        Verify Code
      </SubmitButton>

      <div className="flex justify-between text-sm">
        <button
          type="button"
          onClick={resend}
          className="font-medium text-primary-600 hover:underline"
        >
          Resend code
        </button>
        <button
          type="button"
          onClick={onChangeEmail}
          className="text-gray-500 hover:underline"
        >
          Change email
        </button>
      </div>
    </form>
  );
}
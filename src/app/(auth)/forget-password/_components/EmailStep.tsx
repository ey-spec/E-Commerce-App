"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaEnvelope } from "react-icons/fa6";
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
    showSuccess("Code sent", "Check your email");
    onDone(email);
  }

  return (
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
    </form>
  );
}
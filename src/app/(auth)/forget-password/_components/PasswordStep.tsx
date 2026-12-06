"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  newPasswordSchema,
  type NewPasswordData,
} from "@/schemas/forgot-password.schema";
import { resetPassword } from "@/actions/forgot-password.action";
import { showError, showSuccess } from "@/lib/toast";
import PasswordField from "./PasswordField";
import SubmitButton from "./SubmitButton";

export default function PasswordStep({
  email,
  onDone,
}: {
  email: string;
  onDone: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<NewPasswordData>({
    resolver: zodResolver(newPasswordSchema),
    defaultValues: { newPassword: "", rePassword: "" },
  });

  async function onSubmit({ newPassword }: NewPasswordData) {
    const res = await resetPassword(email, newPassword);
    if (res.status !== "success") {
      showError("Reset failed", res.message);
      return;
    }
    showSuccess("Password updated", "Redirecting you to sign in...");
    onDone();
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <PasswordField
        id="password"
        label="New Password"
        placeholder="Enter new password"
        autoComplete="new-password"
        error={errors.newPassword?.message}
        {...register("newPassword")}
      />
      <PasswordField
        id="confirmPassword"
        label="Confirm Password"
        placeholder="Confirm new password"
        autoComplete="new-password"
        error={errors.rePassword?.message}
        {...register("rePassword")}
      />
      <SubmitButton loading={isSubmitting} loadingText="Saving...">
        Reset Password
      </SubmitButton>
    </form>
  );
}
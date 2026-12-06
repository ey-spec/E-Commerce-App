"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FaLock } from "react-icons/fa6";
import {
  newPasswordSchema,
  type NewPasswordData,
} from "@/schemas/forgot-password.schema";
import { resetPassword } from "@/actions/forgot-password.action";
import { showError, showSuccess } from "@/lib/toast";
import IconField from "./IconField";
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
    showSuccess("Password updated", "You can sign in now");
    onDone();
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <IconField
        id="newPassword"
        label="New Password"
        icon={FaLock}
        type="password"
        placeholder="Enter a new password"
        autoComplete="new-password"
        error={errors.newPassword?.message}
        {...register("newPassword")}
      />
      <IconField
        id="rePassword"
        label="Confirm Password"
        icon={FaLock}
        type="password"
        placeholder="Confirm your new password"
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
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import StepIndicator, { type Step } from "./StepIndicator";
import EmailStep from "./EmailStep";
import CodeStep from "./CodeStep";
import PasswordStep from "./PasswordStep";

const headings: Record<
  Step,
  (email: string) => { title: string; text: string }
> = {
  email: () => ({
    title: "Forgot Password?",
    text: "No worries, we'll send you a reset code",
  }),
  code: (email) => ({
    title: "Check Your Email",
    text: `Enter the 6-digit code sent to ${email}`,
  }),
  password: () => ({
    title: "Create New Password",
    text: "Your new password must be different from previous passwords",
  }),
};

export default function ForgotPasswordFlow() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const { title, text } = headings[step](email);

  return (
    <section className="w-full rounded-2xl bg-white p-8 shadow-xl lg:p-12">
      <div className="mb-8 text-center">
        <span className="text-3xl font-bold text-primary-600">
          Fresh<span className="text-gray-800">Cart</span>
        </span>
        <h1 className="mt-4 mb-2 text-2xl font-bold text-gray-800">{title}</h1>
        <p className="text-gray-600">{text}</p>
      </div>

      <StepIndicator current={step} />

      {step === "email" && (
        <EmailStep
          onDone={(value) => {
            setEmail(value);
            setStep("code");
          }}
        />
      )}

      {step === "code" && (
        <CodeStep
          email={email}
          onDone={() => setStep("password")}
          onChangeEmail={() => setStep("email")}
        />
      )}

      {step === "password" && (
        <PasswordStep email={email} onDone={() => router.push("/login")} />
      )}
    </section>
  );
}
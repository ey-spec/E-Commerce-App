"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { FaArrowLeft } from "react-icons/fa6";
import StepIndicator, { type Step } from "./StepIndicator";
import EmailStep from "./EmailStep";
import CodeStep from "./CodeStep";
import PasswordStep from "./PasswordStep";

const headings: Record<Step, { title: string; text: string }> = {
  email: {
    title: "Forgot Password?",
    text: "No worries, we'll send you a reset code",
  },
  code: {
    title: "Check your email",
    text: "Enter the 6-digit code we sent you",
  },
  password: {
    title: "Create a new password",
    text: "Choose a strong password you haven't used before",
  },
};

export default function ForgotPasswordFlow() {
  const router = useRouter();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const { title, text } = headings[step];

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

      <div className="mt-6 text-center">
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-sm font-medium text-primary-600 transition-colors hover:text-primary-700"
        >
          <FaArrowLeft className="text-xs" aria-hidden />
          Back to Sign In
        </Link>
      </div>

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
    </section>
  );
}
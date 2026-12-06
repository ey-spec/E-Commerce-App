import PerksStrip from "@/app/_components/PerksStrip";
import ForgotIllustration from "./_components/ForgotIllustration";
import ForgotPasswordFlow from "./_components/ForgotPasswordFlow";

export default function ForgetPasswordPage() {
  return (
    <>
      <div className="container mx-auto px-4 py-16">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <ForgotIllustration />
          <ForgotPasswordFlow />
        </div>
      </div>
      <PerksStrip />
    </>
  );
}
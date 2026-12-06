import { FaEnvelope, FaLock, FaShieldHalved } from "react-icons/fa6";

const badges = [
  { icon: FaEnvelope, label: "Email Verification" },
  { icon: FaShieldHalved, label: "Secure Reset" },
  { icon: FaLock, label: "Encrypted" },
];

export default function ForgotIllustration() {
  return (
    <section className="hidden text-center lg:block">
      <div className="relative flex h-96 w-full items-center justify-center overflow-hidden rounded-2xl bg-linear-to-br from-primary-50 via-green-50 to-emerald-50 shadow-lg">
        {/* decorative circles */}
        <span className="absolute top-8 left-8 size-24 rounded-full bg-primary-100/50" />
        <span className="absolute right-10 bottom-12 size-32 rounded-full bg-green-100/50" />
        <span className="absolute top-20 right-20 size-16 rounded-full bg-emerald-100/50" />

        <div className="relative z-10 flex flex-col items-center gap-6">
          <div className="flex size-28 rotate-3 items-center justify-center rounded-3xl bg-white shadow-xl transition-transform duration-300 hover:rotate-0">
            <div className="flex size-20 items-center justify-center rounded-2xl bg-primary-100">
              <FaLock className="text-4xl text-primary-600" aria-hidden />
            </div>
          </div>

          <div className="absolute top-4 -left-16 flex size-14 -rotate-12 items-center justify-center rounded-xl bg-white shadow-lg">
            <FaEnvelope className="text-xl text-primary-500" aria-hidden />
          </div>
          <div className="absolute top-8 -right-16 flex size-14 rotate-12 items-center justify-center rounded-xl bg-white shadow-lg">
            <FaShieldHalved className="text-xl text-green-500" aria-hidden />
          </div>

          <div className="flex gap-3" aria-hidden>
            <span className="size-3 animate-pulse rounded-full bg-primary-400" />
            <span className="size-3 animate-pulse rounded-full bg-primary-500 [animation-delay:150ms]" />
            <span className="size-3 animate-pulse rounded-full bg-primary-600 [animation-delay:300ms]" />
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-4">
        <h2 className="text-3xl font-bold text-gray-800">Reset Your Password</h2>
        <p className="text-lg text-gray-600">
          Don&apos;t worry, it happens to the best of us. We&apos;ll help you
          get back into your account in no time.
        </p>
        <ul className="flex items-center justify-center gap-8 text-sm text-gray-500">
          {badges.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center">
              <Icon className="me-2 text-primary-600" aria-hidden />
              {label}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
import type { ReactNode } from "react";
import { FaSpinner } from "react-icons/fa6";

export default function SubmitButton({
  loading,
  loadingText,
  children,
}: {
  loading: boolean;
  loadingText: string;
  children: ReactNode;
}) {
  return (
    <button
      type="submit"
      disabled={loading}
      aria-busy={loading}
      className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary-600 px-4 py-3 text-lg font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
    >
      {loading && <FaSpinner className="animate-spin" aria-hidden />}
      <span>{loading ? loadingText : children}</span>
    </button>
  );
}
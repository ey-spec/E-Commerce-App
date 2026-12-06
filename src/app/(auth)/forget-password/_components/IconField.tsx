import type { ComponentProps, ReactNode } from "react";
import type { IconType } from "react-icons";

type Props = ComponentProps<"input"> & {
  id: string;
  label: string;
  icon: IconType;
  error?: string;
  trailing?: ReactNode;
};

export default function IconField({
  id,
  label,
  icon: Icon,
  error,
  trailing,
  className = "",
  ...inputProps
}: Props) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-semibold text-gray-700"
      >
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          aria-invalid={!!error}
          className={`w-full rounded-xl border-2 border-gray-200 px-4 py-3 ps-12 transition-all focus:border-primary-500 focus:ring-2 focus:ring-primary-100 focus:outline-none ${
            trailing ? "pe-12" : ""
          } ${className}`}
          {...inputProps}
        />
        <Icon
          className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400"
          aria-hidden
        />
        {trailing && (
          <div className="absolute end-4 top-1/2 -translate-y-1/2">
            {trailing}
          </div>
        )}
      </div>
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
    </div>
  );
}
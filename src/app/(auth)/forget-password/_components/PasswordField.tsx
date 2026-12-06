"use client";
import { useState, type ComponentProps } from "react";
import { FaEye, FaEyeSlash, FaLock } from "react-icons/fa6";
import IconField from "./IconField";

type Props = Omit<
  ComponentProps<typeof IconField>,
  "icon" | "type" | "trailing"
>;

export default function PasswordField(props: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <IconField
      {...props}
      icon={FaLock}
      type={visible ? "text" : "password"}
      trailing={
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Hide password" : "Show password"}
          aria-pressed={visible}
          className="text-gray-400 hover:text-gray-600"
        >
          {visible ? <FaEyeSlash aria-hidden /> : <FaEye aria-hidden />}
        </button>
      }
    />
  );
}
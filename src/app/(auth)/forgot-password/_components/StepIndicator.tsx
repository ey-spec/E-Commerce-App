import type { IconType } from "react-icons";
import { FaCheck, FaEnvelope, FaKey, FaLock } from "react-icons/fa6";

export type Step = "email" | "code" | "password";

const steps: { id: Step; Icon: IconType }[] = [
  { id: "email", Icon: FaEnvelope },
  { id: "code", Icon: FaKey },
  { id: "password", Icon: FaLock },
];

const circleStyles = {
  done: "bg-primary-600 text-white",
  active: "bg-primary-600 text-white ring-4 ring-primary-100",
  idle: "bg-gray-100 text-gray-400",
};

export default function StepIndicator({ current }: { current: Step }) {
  const currentIndex = steps.findIndex((s) => s.id === current);

  function getState(index: number) {
    if (index < currentIndex) return "done";
    if (index === currentIndex) return "active";
    return "idle";
  }

  return (
    <ol className="mb-8 flex items-center justify-center" aria-label="Progress">
      {steps.map(({ id, Icon }, i) => {
        const state = getState(i);
        const isLast = i === steps.length - 1;

        return (
          <li
            key={id}
            className="flex items-center"
            aria-current={state === "active" ? "step" : undefined}
          >
            <div
              className={`flex size-10 items-center justify-center rounded-full text-sm font-semibold transition-all duration-300 ${circleStyles[state]}`}
            >
              {state === "done" ? (
                <FaCheck aria-hidden />
              ) : (
                <Icon className="text-xs" aria-hidden />
              )}
            </div>
            {!isLast && (
              <div
                className={`mx-2 h-0.5 w-16 transition-all duration-300 ${
                  i < currentIndex ? "bg-primary-600" : "bg-gray-200"
                }`}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
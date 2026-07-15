"use client";

import {
  forwardRef,
  TextareaHTMLAttributes,
  useRef,
  useState,
} from "react";

type Props = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label?: string;
  error?: string;
};

const Textarea = forwardRef<HTMLTextAreaElement, Props>(
  ({ label, error, className = "", ...props }, ref) => {
    const [focused, setFocused] = useState(false);

    const innerRef = useRef<HTMLTextAreaElement | null>(null);

    function resize() {
      const textarea = innerRef.current;

      if (!textarea) return;

      textarea.style.height = "0px";
      textarea.style.height = textarea.scrollHeight + "px";
    }

    return (
      <div className="relative w-full">
        {label && (
  <label
    className={`
      mb-3
      flex
      items-center
      gap-2
      text-sm
      font-semibold
      uppercase
      tracking-[0.18em]
      transition-all
      duration-300
      ${
        focused
          ? "text-red-400"
          : "text-gray-300"
      }
    `}
  >
    {label.includes("Ссыл") && (
      <span className="text-lg">
        🔗
      </span>
    )}

    {label}
  </label>
)}

        <div className="relative">
          {/* Свечение */}

          <div
            className={`
              pointer-events-none
              absolute
              inset-0
              rounded-2xl
              transition-all
              duration-500
              ${
                focused
                  ? "shadow-[0_0_35px_rgba(255,0,0,.22)]"
                  : ""
              }
            `}
          />

          <textarea
            {...props}
            ref={(element) => {
              innerRef.current = element;

              if (typeof ref === "function") {
                ref(element);
              } else if (ref) {
                ref.current = element;
              }
            }}
            
            onInput={resize}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`
              min-h-[120px]
max-h-[300px]
resize-y
transition-all
duration-300
              relative
              w-full
              resize-none
              overflow-hidden
              rounded-2xl
              border
              bg-white/[0.04]
              px-5
              py-4
              text-white
              outline-none
              backdrop-blur-x1
              transition-all
              duration-300
              placeholder:text-gray-500
              placeholder:leading-7

              ${
                focused
                  ? "border-red-500/70 bg-red-500/[0.05]"
                  : "border-white/10"
              }

              ${className}
            `}
          />

        
        </div>
{label?.includes("Ссыл") && (
  <p
    className="
      mt-3
      text-xs
      leading-6
      text-gray-500
    "
  >
    Поддерживаются:
    <span className="text-red-400">
      {" "}YouTube
    </span>,
    <span className="text-red-400">
      {" "}Imgur
    </span>,
    <span className="text-red-400">
      {" "}Discord
    </span>,
    <span className="text-red-400">
      {" "}Streamable
    </span>,
    <span className="text-red-400">
      {" "}Google Drive
    </span>.
  </p>
)}
        {error && (
          <p
            className="
              mt-2
              flex
              items-center
              gap-2
              text-sm
              text-red-400
            "
          >
            ⚠ {error}
          </p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export default Textarea;
"use client";

import {
  forwardRef,
  InputHTMLAttributes,
  useState,
} from "react";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  error?: string;
};

const Input = forwardRef<HTMLInputElement, Props>(
  ({ label, error, className = "", ...props }, ref) => {
    const [focused, setFocused] = useState(false);

    return (
      <div className="relative w-full">
        {/* Label */}

        {label && (
          <label
            className={`
              mb-3
              block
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
            {label}
          </label>
        )}

        {/* Input */}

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

          <input
            ref={ref}
            {...props}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className={`
              relative
              h-14
              w-full
              rounded-2xl
              border
              bg-white/[0.04]
              px-5
              text-white
              outline-none
              backdrop-blur-xl
              transition-all
              duration-300
              placeholder:text-gray-500

              ${
                focused
                  ? "border-red-500 bg-red-500/[0.05]"
                  : "border-white/10"
              }

              ${className}
            `}
          />

         
          
        </div>

        {/* Ошибка */}

        {error && (
          <p
            className="
              mt-2
              flex
              items-center
              gap-2
              text-sm
              text-red-400
              animate-in
              fade-in
            "
          >
            ⚠ {error}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export default Input;
"use client";

import { forwardRef, SelectHTMLAttributes } from "react";
import clsx from "clsx";

interface Props extends SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  options: string[];
  error?: string;
}

const Select = forwardRef<HTMLSelectElement, Props>(
  ({ label, options, error, className, ...props }, ref) => {
    return (
      <div className="space-y-3">
        <label
          className="
            text-sm
            font-semibold
            uppercase
            tracking-[0.18em]
            text-red-300
          "
        >
          {label}
        </label>

        <div className="relative">

          {/* Красное свечение */}

          <div
            className="
              pointer-events-none
              absolute
              inset-0
              rounded-2xl
              bg-red-600/0
              blur-xl
              transition-all
              duration-300
            "
          />

          <select
            ref={ref}
            {...props}
            className={clsx(
              `
              relative
              w-full
              appearance-none
              rounded-2xl
              border
              border-red-500/20
              bg-white/[0.04]
              px-5
              py-4
              text-white
              backdrop-blur-xl
              outline-none
              transition-all
              duration-300

              hover:border-red-500/40

              focus:border-red-500
              focus:bg-white/[0.06]
              focus:shadow-[0_0_25px_rgba(255,0,0,.18)]
              `,
              error &&
                "border-red-500 focus:shadow-[0_0_20px_rgba(255,0,0,.35)]",
              className
            )}
          >
            <option value="">Выберите...</option>

            {options.map((option) => (
              <option
                key={option}
                value={option}
                className="bg-[#111]"
              >
                {option}
              </option>
            ))}
          </select>

          {/* Стрелка */}

          <div
            className="
              pointer-events-none
              absolute
              right-5
              top-1/2
              -translate-y-1/2
              text-red-400
            "
          >
            ▼
          </div>

        </div>

        {error && (
          <p className="text-sm font-medium text-red-400">
            {error}
          </p>
        )}
      </div>
    );
  }
);

Select.displayName = "Select";

export default Select;
"use client";

import { forwardRef, InputHTMLAttributes, TextareaHTMLAttributes, SelectHTMLAttributes } from "react";
import { classNames } from "@/lib/utils";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, helperText, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-[#1A1A2E] mb-1.5">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={classNames(
            "w-full px-4 py-2.5 border rounded-lg bg-white text-[#1A1A2E] placeholder:text-gray-400",
            "focus:outline-none focus:ring-2 focus:ring-[#D4A574] focus:border-transparent",
            "transition-all duration-200",
            error ? "border-red-500 focus:ring-red-500" : "border-gray-300 hover:border-gray-400",
            "disabled:bg-gray-100 disabled:cursor-not-allowed",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          aria-describedby={error ? `${inputId}-error` : helperText ? `${inputId}-helper` : undefined}
          {...props}
        />
        {error && (
          <p id={`${inputId}-error`} className="mt-1.5 text-sm text-red-500" role="alert">
            {error}
          </p>
        )}
        {helperText && !error && (
          <p id={`${inputId}-helper`} className="mt-1.5 text-sm text-gray-500">
            {helperText}
          </p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaHTMLAttributes<HTMLTextAreaElement> & { label?: string; error?: string }>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={inputId} className="block text-sm font-medium text-[#1A1A2E] mb-1.5">
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={inputId}
          className={classNames(
            "w-full px-4 py-2.5 border rounded-lg bg-white text-[#1A1A2E] placeholder:text-gray-400 resize-y min-h-[100px]",
            "focus:outline-none focus:ring-2 focus:ring-[#D4A574] focus:border-transparent",
            "transition-all duration-200",
            error ? "border-red-500 focus:ring-red-500" : "border-gray-300 hover:border-gray-400",
            "disabled:bg-gray-100 disabled:cursor-not-allowed",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-sm text-red-500" role="alert">{error}</p>
        )}
      </div>
    );
  }
);

Textarea.displayName = "Textarea";

export const Select = forwardRef<HTMLSelectElement, SelectHTMLAttributes<HTMLSelectElement> & { label?: string; error?: string; options: { value: string; label: string }[] }>(
  ({ className, label, error, options, id, ...props }, ref) => {
    const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");

    return (
      <div className="w-full">
        {label && (
          <label htmlFor={selectId} className="block text-sm font-medium text-[#1A1A2E] mb-1.5">
            {label}
          </label>
        )}
        <select
          ref={ref}
          id={selectId}
          className={classNames(
            "w-full px-4 py-2.5 border rounded-lg bg-white text-[#1A1A2E]",
            "focus:outline-none focus:ring-2 focus:ring-[#D4A574] focus:border-transparent",
            "transition-all duration-200 appearance-none",
            "bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2016%2016%22%3E%3Cpath%20fill%3D%22%23666%22%20d%3D%22M4.646%207.646a.5.5%200%201%20.708-.708L8%2010.293l2.646-2.647a.5.5%200%201%20.708.708l-3%203a.5.5%200%201-.708%200l-3-3z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-right-3 bg-center pr-10",
            error ? "border-red-500 focus:ring-red-500" : "border-gray-300 hover:border-gray-400",
            "disabled:bg-gray-100 disabled:cursor-not-allowed",
            className
          )}
          aria-invalid={error ? "true" : "false"}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        {error && <p className="mt-1.5 text-sm text-red-500" role="alert">{error}</p>}
      </div>
    );
  }
);

Select.displayName = "Select";
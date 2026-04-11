import { useState, useRef } from "react";
import { Eye, EyeOff } from "lucide-react";

export default function PasswordField({
  id,
  label,
  value,
  onChange,
  placeholder = "Enter password",
  autoComplete = "current-password",
}) {
  const [show, setShow] = useState(false);
  const inputRef = useRef(null);
  const selectionRef = useRef({ start: 0, end: 0 });

  
  const toggleShow = () => {
    const el = inputRef.current;
    if (!el) return;

    // Save cursor position
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    selectionRef.current = { start, end };

    // Toggle visibility
    setShow((prev) => !prev);

    // Restore cursor AFTER DOM updates
    requestAnimationFrame(() => {
      const input = inputRef.current;
      if (!input) return;

      input.focus(); // Important

      try {
        input.setSelectionRange(
          selectionRef.current.start,
          selectionRef.current.end
        );
      } catch {
        // Ignore errors (some browsers)
      }
    });
  };

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-medium text-gray-700 mb-1"
      >
        {label}
      </label>

      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          type={show ? "text" : "password"}
          required
          autoComplete={autoComplete}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="appearance-none block w-full px-4 py-3 pr-12 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white/50 transition-all duration-200"
        />

        <button
          type="button"
          onMouseDown={(e) => e.preventDefault()} // ✅ Prevent focus loss
          onClick={toggleShow}
          className="absolute right-0 top-0 flex h-full min-w-[2.75rem] items-center justify-center text-gray-500 hover:text-gray-800 active:bg-gray-100/80"
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? (
            <EyeOff className="h-5 w-5" />
          ) : (
            <Eye className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  );
}
import { useState, useRef, useLayoutEffect } from "react";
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
  const restoreAfterToggleRef = useRef(false);

  useLayoutEffect(() => {
    if (!restoreAfterToggleRef.current) return;
    restoreAfterToggleRef.current = false;
    const el = inputRef.current;
    if (!el) return;
    const { start, end } = selectionRef.current;
    try {
      el.setSelectionRange(start, end);
    } catch {
      // Some browsers may reject invalid ranges
    }
  }, [show]);

  const toggleShow = () => {
    const el = inputRef.current;
    const len = typeof value === "string" ? value.length : 0;
    if (el) {
      const start = el.selectionStart ?? len;
      const end = el.selectionEnd ?? len;
      selectionRef.current = { start, end };
      restoreAfterToggleRef.current = true;
    }
    setShow((s) => !s);
  };

  return (
    <div>
      <label htmlFor={id} className="block text-sm font-medium text-gray-700 mb-1">
        {label}
      </label>
      <div className="relative">
        <input
          ref={inputRef}
          id={id}
          type={show ? "text" : "password"}
          required
          autoComplete={autoComplete}
          className="appearance-none relative z-0 block w-full px-4 py-3 pr-12 border border-gray-200 placeholder-gray-400 text-gray-900 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm bg-white/50 transition-all duration-200"
          placeholder={placeholder}
          value={value}
          onChange={onChange}
        />
        <button
          type="button"
          className="absolute right-0 top-0 z-10 flex h-full min-w-[2.75rem] cursor-pointer items-center justify-center rounded-r-xl text-gray-500 hover:text-gray-800 active:bg-gray-100/80 sm:min-w-11"
          onMouseDown={(e) => e.preventDefault()}
          onClick={toggleShow}
          aria-label={show ? "Hide password" : "Show password"}
        >
          {show ? <EyeOff className="h-5 w-5 shrink-0" aria-hidden /> : <Eye className="h-5 w-5 shrink-0" aria-hidden />}
        </button>
      </div>
    </div>
  );
}

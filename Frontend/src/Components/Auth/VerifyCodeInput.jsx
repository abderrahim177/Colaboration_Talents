import { useEffect, useRef, useState } from "react";

/**
 * Six single-digit boxes that behave like one code field: paste fills them
 * all, typing advances, backspace walks back. Digits always read left to
 * right, even when the page is RTL.
 */
export default function VerifyCodeInput({
  length = 6,
  value = "",
  onChange,
  onComplete,
  disabled = false,
  invalid = false,
  resetKey = 0,
}) {
  const [chars, setChars] = useState(() =>
    Array.from({ length }, (_, index) => value[index] || "")
  );
  const inputs = useRef([]);

  // A new code was sent: empty the boxes and focus the first one.
  useEffect(() => {
    setChars(Array.from({ length }, () => ""));
    if (!disabled) inputs.current[0]?.focus();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [resetKey]);

  const emit = (next) => {
    setChars(next);
    const joined = next.join("");
    onChange?.(joined);
    if (joined.length === length && next.every(Boolean)) onComplete?.(joined);
  };

  const focusBox = (index) => {
    const target = inputs.current[Math.min(Math.max(index, 0), length - 1)];
    target?.focus();
    target?.select?.();
  };

  const handleChange = (index, raw) => {
    const digits = raw.replace(/\D/g, "");
    if (!digits) return;

    if (digits.length > 1) {
      // Typed or pasted over a box: spread from here.
      const next = chars.slice();
      let cursor = index;
      for (const digit of digits) {
        if (cursor >= length) break;
        next[cursor] = digit;
        cursor += 1;
      }
      emit(next);
      focusBox(cursor);
      return;
    }

    const next = chars.slice();
    next[index] = digits;
    emit(next);
    if (index < length - 1) focusBox(index + 1);
  };

  const handleKeyDown = (index, event) => {
    if (event.key === "Backspace") {
      event.preventDefault();
      const next = chars.slice();
      if (next[index]) {
        next[index] = "";
        emit(next);
        return;
      }
      if (index > 0) {
        next[index - 1] = "";
        emit(next);
        focusBox(index - 1);
      }
      return;
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      focusBox(index - 1);
    }

    if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      focusBox(index + 1);
    }
  };

  const handlePaste = (event) => {
    event.preventDefault();
    const digits = (event.clipboardData?.getData("text") || "")
      .replace(/\D/g, "")
      .slice(0, length);
    if (!digits) return;
    const next = Array.from({ length }, (_, index) => digits[index] || "");
    emit(next);
    focusBox(digits.length >= length ? length - 1 : digits.length);
  };

  return (
    <div dir="ltr" className="grid grid-cols-6 gap-1.5 sm:gap-2">
      {chars.map((char, index) => (
        <input
          key={index}
          ref={(node) => {
            inputs.current[index] = node;
          }}
          value={char}
          onChange={(event) => handleChange(index, event.target.value)}
          onKeyDown={(event) => handleKeyDown(index, event)}
          onPaste={handlePaste}
          onFocus={(event) => event.target.select()}
          data-testid="code-digit"
          disabled={disabled}
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          aria-label={`Digit ${index + 1} of ${length}`}
          maxLength={length}
          className={`h-12 w-full min-w-0 rounded-xl border bg-surface text-center text-[20px] font-semibold text-fg outline-none transition-all duration-200 focus:ring-4 disabled:opacity-60 sm:h-14 sm:text-[22px] ${
            invalid
              ? "border-[#E4A3A3] focus:border-[#D98B8B] focus:ring-[#FBEDED]"
              : "border-line focus:border-ink-400 focus:ring-ink-900/5"
          }`}
        />
      ))}
    </div>
  );
}

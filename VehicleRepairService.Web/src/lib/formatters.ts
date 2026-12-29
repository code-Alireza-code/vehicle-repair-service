export function toEnglishDigits(value: string): string {
  return value.replace(/[۰-۹٠-٩]/g, (digit) => {
    const code = digit.charCodeAt(0);

    if (code >= 0x06f0 && code <= 0x06f9) {
      return String(code - 0x06f0);
    }

    return String(code - 0x0660);
  });
}

export function formatPersianNumber(
  value: number | string,
  useGrouping = true,
): string {
  const numericValue =
    typeof value === "number" ? value : Number(toEnglishDigits(value));

  return new Intl.NumberFormat("fa-IR", {
    useGrouping,
  }).format(numericValue);
}

export function formatPersianCurrency(value: number | string): string {
  return `${formatPersianNumber(value)} تومان`;
}

export function parseLocalizedNumber(value: string): number | undefined {
  const digits = toEnglishDigits(value).replace(/[^\d]/g, "");

  return digits ? Number(digits) : undefined;
}

export function formatLocalizedNumberInput(value: string): string {
  const digits = toEnglishDigits(value).replace(/[^\d]/g, "");

  return digits ? formatPersianNumber(Number(digits)) : "";
}

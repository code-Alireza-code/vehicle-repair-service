import { toEnglishDigits } from "./formatters";

export function getJalaliYear() {
  const currentJalaliYear = Number(
    new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
    })
      .format(new Date())
      .replace(/[^\d۰-۹]/g, "")
      .replace(/[۰-۹]/g, (digit) => toEnglishDigits(digit)),
  );

  return currentJalaliYear;
}

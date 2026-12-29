export function getJalaliYear() {
  const currentJalaliYear = Number(
    new Intl.DateTimeFormat("fa-IR-u-ca-persian", {
      year: "numeric",
    })
      .format(new Date())
      .replace(/[^\d۰-۹]/g, "")
      .replace(/[۰-۹]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0)),
  );

  return currentJalaliYear;
}

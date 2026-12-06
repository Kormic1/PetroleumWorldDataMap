import countryCodes from "i18n-iso-countries";

interface CountryFlagProps {
  code: string;
  className?: string;
}

export function CountryFlag({
  code,
  className
} : CountryFlagProps) {
  const alpha2 = countryCodes.alpha3ToAlpha2(code);

  if (!alpha2) return null;

  return (
    <span
      className={`fi fi-${alpha2.toLowerCase()} ${className}`}
      aria-label={`${code} flag`}
    />
  );
}
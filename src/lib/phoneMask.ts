export function stripNonDigits(value: string): string {
  return value.replace(/\D/g, "");
}

export function formatBrazilPhone(value: string): string {
  const digits = stripNonDigits(value).slice(0, 11);

  if (digits.length === 0) return "";
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7, 11)}`;
}

export function isValidBrazilPhone(value: string): boolean {
  const digits = stripNonDigits(value);
  if (digits.length < 10 || digits.length > 11) return false;
  // DDD between 11 and 99
  const ddd = Number(digits.slice(0, 2));
  if (Number.isNaN(ddd) || ddd < 11 || ddd > 99) return false;
  // Reject repeated identical digits like 11111111111
  if (/^(\d)\1+$/.test(digits)) return false;
  return true;
}

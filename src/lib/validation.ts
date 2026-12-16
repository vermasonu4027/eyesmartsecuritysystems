export function normalizeIndianMobile(value: string): string {
  const digits = value.replace(/[\s\-().]/g, '');
  return digits.replace(/^(\+91|91|0)(?=\d{10}$)/, '');
}

export function isValidIndianMobile(value: string): boolean {
  const normalized = normalizeIndianMobile(value);
  return /^[6-9]\d{9}$/.test(normalized);
}

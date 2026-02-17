/**
 * Format angka ke Rupiah atau mata uang lain.
 * Tanpa decimal secara default (minimumFractionDigits: 0).
 */
export function formatCurrency(
  amount: number,
  locale: string = "id-ID",
  currency: string = "IDR",
): string {
  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

/**
 * Format tanggal ke string.
 * Support Date object, ISO string, atau timestamp.
 */
export function formatDate(
  date: string | Date | number,
  locale: string = "id-ID",
): string {
  const d = date instanceof Date ? date : new Date(date);

  if (isNaN(d.getTime())) return "-";

  return d.toLocaleDateString(locale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  });
}

/**
 * Helper untuk menampilkan angka ribuan dengan pemisah titik.
 */
export function formatNumber(num: number, locale: string = "id-ID"): string {
  return new Intl.NumberFormat(locale).format(num);
}

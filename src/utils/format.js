export const toPersian = (value) => Number(value).toLocaleString("fa-IR");

const UNITS = [
  { value: 1_000_000_000, step: 1_000_000, label: "میلیارد" },
  { value: 1_000_000, step: 1_000, label: "میلیون" },
  { value: 1_000, step: 1_000, label: "هزار" },
];

export const formatPrice = (price) => {
  const n = Number(price);

  const unit = UNITS.find((u) => n >= u.value && n % u.step === 0);

  return unit
    ? `${toPersian(n / unit.value)} ${unit.label} تومان`
    : `${toPersian(n)} تومان`;
};

export const toEnglishDigits = (value) =>
  String(value)
    .replace(/[۰-۹]/g, (d) => "۰۱۲۳۴۵۶۷۸۹".indexOf(d))
    .replace(/[٠-٩]/g, (d) => "٠١٢٣٤٥٦٧٨٩".indexOf(d))
    .replace(/٫/g, ".")
    .replace(/[,٬،\s]/g, "");

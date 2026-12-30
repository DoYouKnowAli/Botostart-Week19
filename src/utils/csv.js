const cell = (value) => {
  const text = String(value).replace(/^[=+\-@]/, "'$&");
  return `"${text.replace(/"/g, '""')}"`;
};

export const downloadCsv = (products) => {
  const rows = [
    ["نام کالا", "موجودی", "قیمت", "شناسه"],
    ...products.map((p) => [p.name, p.quantity, p.price, p.id]),
  ];
  const csv = "\uFEFF" + rows.map((r) => r.map(cell).join(",")).join("\r\n");
  const url = URL.createObjectURL(new Blob([csv], { type: "text/csv" }));
  const link = Object.assign(document.createElement("a"), {
    href: url,
    download: "products.csv",
  });
  link.click();
  URL.revokeObjectURL(url);
};

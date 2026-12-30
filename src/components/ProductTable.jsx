import { formatPrice, toPersian } from "../utils/format";
import editIcon from "../assets/edit.svg";
import trashIcon from "../assets/trash.svg";
import styles from "./ProductTable.module.css";

function ProductTable({
  products,
  message,
  onEdit,
  onDelete,
  selected,
  onSelect,
}) {
  const ids = products.map((p) => p.id);
  const all = ids.length > 0 && ids.every((id) => selected.includes(id));
  const toggle = (id) =>
    onSelect(
      selected.includes(id)
        ? selected.filter((x) => x !== id)
        : [...selected, id],
    );

  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>
              <input
                type="checkbox"
                aria-label="انتخاب همه"
                checked={!message && all}
                disabled={Boolean(message)}
                onChange={() => onSelect(all ? [] : ids)}
              />
            </th>
            <th>نام کالا</th>
            <th>موجودی</th>
            <th>قیمت</th>
            <th>شناسه کالا</th>
            <th aria-label="عملیات"></th>
          </tr>
        </thead>
        <tbody>
          {!message &&
            products.map((product, index) => (
              <tr key={product.id} style={{ "--row": index }}>
                <td className={styles.check}>
                  <input
                    type="checkbox"
                    aria-label={`انتخاب ${product.name}`}
                    checked={selected.includes(product.id)}
                    onChange={() => toggle(product.id)}
                  />
                </td>
                <td data-label="نام کالا">{product.name}</td>
                <td data-label="موجودی">{toPersian(product.quantity)}</td>
                <td data-label="قیمت">{formatPrice(product.price)}</td>
                <td data-label="شناسه">{product.id}</td>
                <td className={styles.actions}>
                  <button
                    type="button"
                    aria-label="ویرایش"
                    onClick={() => onEdit(product)}
                  >
                    <img src={editIcon} alt="" />
                  </button>
                  <button
                    type="button"
                    aria-label="حذف"
                    onClick={() => onDelete(product)}
                  >
                    <img src={trashIcon} alt="" />
                  </button>
                </td>
              </tr>
            ))}
        </tbody>
      </table>
      {message && <p className={styles.message}>{message}</p>}
    </div>
  );
}

export default ProductTable;

import { useState } from "react";
import Button from "./Button";
import Input from "./Input";
import Modal from "./Modal";
import { createProduct, updateProduct } from "../services/api";
import { toEnglishDigits } from "../utils/format";
import styles from "./ProductFormModal.module.css";

const FIELDS = [
  { name: "name", label: "نام کالا", placeholder: "نام کالا" },
  { name: "quantity", label: "تعداد موجودی", placeholder: "تعداد" },
  { name: "price", label: "قیمت", placeholder: "قیمت" },
];

const toInput = (n) =>
  Number(n).toLocaleString("fa-IR", { useGrouping: false });

function ProductFormModal({ product, onClose, onSaved }) {
  const [form, setForm] = useState({
    name: product?.name ?? "",
    quantity: product ? toInput(product.quantity) : "",
    price: product ? toInput(product.price) : "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const title = product ? "ویرایش اطلاعات" : "ایجاد محصول جدید";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e, close) => {
    e.preventDefault();
    const name = form.name.trim();
    const quantity = toEnglishDigits(form.quantity);
    const price = toEnglishDigits(form.price);

    if (!name || !quantity || !price) {
      setError("همه‌ی فیلدها را پر کنید.");
      return;
    }
    if (!/^\d+$/.test(quantity) || !/^\d+(\.\d+)?$/.test(price)) {
      setError("موجودی و قیمت باید عدد معتبر باشند.");
      return;
    }

    const data = { name, quantity: Number(quantity), price: Number(price) };
    setLoading(true);
    try {
      if (product) await updateProduct(product.id, data);
      else await createProduct(data);
      close(onSaved);
    } catch {
      setError("ذخیره‌ی محصول ناموفق بود.");
      setLoading(false);
    }
  };

  return (
    <Modal label={title} onClose={onClose}>
      {(close) => (
        <form className={styles.form} onSubmit={(e) => handleSubmit(e, close)}>
          <h2 className={styles.title}>{title}</h2>

          {FIELDS.map((field) => (
            <label key={field.name} className={styles.field}>
              {field.label}
              <Input
                name={field.name}
                placeholder={field.placeholder}
                inputMode={field.name === "name" ? "text" : "numeric"}
                value={form[field.name]}
                onChange={handleChange}
              />
            </label>
          ))}

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <Button type="submit" disabled={loading}>
              {product ? "ویرایش" : "ایجاد"}
            </Button>
            <Button variant="secondary" onClick={() => close()}>
              انصراف
            </Button>
          </div>
        </form>
      )}
    </Modal>
  );
}

export default ProductFormModal;

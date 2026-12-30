import { useState } from "react";
import Button from "./Button";
import Modal from "./Modal";
import { deleteProducts } from "../services/api";
import icon from "../assets/delete-modal-icon.svg";
import styles from "./DeleteModal.module.css";

function DeleteModal({ ids, onClose, onDeleted }) {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleDelete = async (close) => {
    setLoading(true);
    setError("");
    try {
      await deleteProducts(ids);
      close(onDeleted);
    } catch {
      setError("حذف محصول ناموفق بود.");
      setLoading(false);
    }
  };

  return (
    <Modal label="حذف محصول" onClose={onClose}>
      {(close) => (
        <div className={styles.content}>
          <img src={icon} alt="" />
          <p>
            {ids.length > 1
              ? `آیا از حذف ${ids.length.toLocaleString("fa-IR")} محصول مطمئنید؟`
              : "آیا از حذف این محصول مطمئنید؟"}
          </p>

          {error && (
            <p className={styles.error} role="alert">
              {error}
            </p>
          )}

          <div className={styles.actions}>
            <Button
              variant="danger"
              onClick={() => handleDelete(close)}
              disabled={loading}
            >
              حذف
            </Button>
            <Button variant="secondary" onClick={() => close()}>
              لغو
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
}

export default DeleteModal;

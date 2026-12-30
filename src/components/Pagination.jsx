import { toPersian } from "../utils/format";
import styles from "./Pagination.module.css";

function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null;

  return (
    <nav className={styles.pagination} aria-label="صفحه‌بندی">
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          type="button"
          className={n === page ? styles.active : styles.page}
          aria-current={n === page ? "page" : undefined}
          onClick={() => onChange(n)}
        >
          {toPersian(n)}
        </button>
      ))}
    </nav>
  );
}

export default Pagination;

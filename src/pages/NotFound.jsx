import { Link } from "react-router-dom";
import styles from "./NotFound.module.css";

function NotFound() {
  return (
    <main className={styles.page}>
      <h1 className={styles.code}>۴۰۴</h1>
      <p>صفحه‌ای که دنبالش هستید پیدا نشد.</p>
      <Link className={styles.link} to="/products">
        بازگشت به صفحه‌ی اصلی
      </Link>
    </main>
  );
}

export default NotFound;

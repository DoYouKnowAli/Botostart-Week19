import { useEffect } from "react";
import styles from "./Toast.module.css";

function Toast({ text, onDone }) {
  useEffect(() => {
    if (!text) return;
    const timer = setTimeout(onDone, 3000);
    return () => clearTimeout(timer);
  }, [text, onDone]);

  return (
    <div role="status">{text && <p className={styles.toast}>{text}</p>}</div>
  );
}

export default Toast;

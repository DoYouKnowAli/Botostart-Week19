import styles from "./Button.module.css";

function Button({ children, type = "button", variant = "primary", ...props }) {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;

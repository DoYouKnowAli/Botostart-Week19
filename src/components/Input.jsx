import styles from "./Input.module.css";

function Input(props) {
  return (
    <input className={styles.input} aria-label={props.placeholder} {...props} />
  );
}

export default Input;

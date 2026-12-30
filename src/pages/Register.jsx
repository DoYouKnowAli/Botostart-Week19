import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import { register } from "../services/api";
import logo from "../assets/logo.svg";
import styles from "./Auth.module.css";

function Register() {
  const [form, setForm] = useState({
    username: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { username, password, confirmPassword } = form;

    if (!username.trim() || !password || !confirmPassword) {
      setError("همه‌ی فیلدها را پر کنید.");
      return;
    }
    if (password !== confirmPassword) {
      setError("رمز عبور و تکرار آن یکسان نیستند.");
      return;
    }

    setLoading(true);
    try {
      await register({ username, password });
      navigate("/login", { replace: true });
    } catch (err) {
      setError(
        err.response?.status === 400
          ? "این نام کاربری قبلاً ثبت شده است."
          : "ارتباط با سرور برقرار نشد.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className={styles.page}>
      <h1 className={styles.brand}>بوت کمپ بوتواستارت</h1>

      <form className={styles.card} onSubmit={handleSubmit}>
        <img className={styles.logo} src={logo} alt="" />
        <h2 className={styles.title}>فرم ثبت نام</h2>

        <Input
          name="username"
          placeholder="نام کاربری"
          autoComplete="username"
          value={form.username}
          onChange={handleChange}
        />
        <Input
          name="password"
          type="password"
          placeholder="رمز عبور"
          autoComplete="new-password"
          value={form.password}
          onChange={handleChange}
        />
        <Input
          name="confirmPassword"
          type="password"
          placeholder="تکرار رمز عبور"
          autoComplete="new-password"
          value={form.confirmPassword}
          onChange={handleChange}
        />

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <div className={styles.submit}>
          <Button type="submit" disabled={loading}>
            {loading ? "در حال ثبت نام..." : "ثبت نام"}
          </Button>
        </div>

        <Link className={styles.link} to="/login">
          حساب کاربری دارید؟
        </Link>
      </form>
    </main>
  );
}

export default Register;

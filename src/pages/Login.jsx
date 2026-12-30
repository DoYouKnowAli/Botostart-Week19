import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Button from "../components/Button";
import Input from "../components/Input";
import { login } from "../services/api";
import { setToken } from "../utils/token";
import logo from "../assets/logo.svg";
import styles from "./Auth.module.css";

function Login() {
  const [form, setForm] = useState({ username: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.username.trim() || !form.password) {
      setError("نام کاربری و رمز عبور را وارد کنید.");
      return;
    }

    setLoading(true);
    try {
      const { data } = await login(form);
      setToken(data.token);
      navigate("/products", { replace: true });
    } catch (err) {
      setError(
        err.response?.status === 400
          ? "نام کاربری یا رمز عبور اشتباه است."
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
        <h2 className={styles.title}>فرم ورود</h2>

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
          autoComplete="current-password"
          value={form.password}
          onChange={handleChange}
        />

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <div className={styles.submit}>
          <Button type="submit" disabled={loading}>
            {loading ? "در حال ورود..." : "ورود"}
          </Button>
        </div>

        <Link className={styles.link} to="/register">
          ایجاد حساب کاربری!
        </Link>
      </form>
    </main>
  );
}

export default Login;

import { useNavigate } from "react-router-dom";
import { getUsername, removeToken } from "../utils/token";
import searchIcon from "../assets/search.svg";
import profile from "../assets/profile.svg";
import exitIcon from "../assets/exit.svg";
import toggleIcon from "../assets/toggle.svg";
import { toggleTheme } from "../utils/theme";
import styles from "./Header.module.css";

function Header({ search, onSearch }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    removeToken();
    navigate("/login", { replace: true });
  };

  return (
    <header className={styles.header}>
      <label className={styles.search}>
        <img className="theme-icon" src={searchIcon} alt="" />
        <input
          type="search"
          placeholder="جستجو کالا"
          aria-label="جستجو کالا"
          value={search}
          onChange={(e) => onSearch(e.target.value)}
        />
      </label>

      <div className={styles.user}>
        <img className={`${styles.avatar} theme-icon`} src={profile} alt="" />
        <div>
          <p className={styles.name}>{getUsername()}</p>
          <p className={styles.role}>مدیر</p>
        </div>
      </div>

      <button
        type="button"
        className={styles.logout}
        onClick={toggleTheme}
        aria-label="تغییر حالت روشن و تاریک"
        title="حالت روشن / تاریک"
      >
        <img className="theme-icon" src={toggleIcon} alt="" />
      </button>

      <button
        type="button"
        className={styles.logout}
        onClick={handleLogout}
        aria-label="خروج"
        title="خروج"
      >
        <img src={exitIcon} alt="" />
      </button>
    </header>
  );
}

export default Header;

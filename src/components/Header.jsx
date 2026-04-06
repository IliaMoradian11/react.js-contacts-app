import styles from "./Header.module.css";

function Header() {
  return (
    <div className={styles.header}>
      <h1 className={styles.title}>Contact App</h1>
      <p className={styles.subtitle}>
        <a href="google.com">React Project</a> | React project
      </p>
    </div>
  );
}

export default Header;

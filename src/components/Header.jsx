import styles from "./Header.module.css";

function Header() {
  return (
    <div className={styles.header}>
      <h1 className={styles.title}>Contact App</h1>
      <p className={styles.subtitle}>
        <a href="https://react.dev" target="_blank">
          React Project
        </a>{" "}
        | React project
      </p>
    </div>
  );
}

export default Header;

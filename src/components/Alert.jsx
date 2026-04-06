import styles from "./Alert.module.css";

function Alert({ alert }) {
  return <div className={alert ? styles.alert : styles.dNone}>{alert}</div>;
}

export default Alert;

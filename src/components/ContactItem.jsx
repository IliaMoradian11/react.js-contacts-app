import styles from "./ContactItem.module.css";

function ContactItem({
  contact: { id, name, lastName, email, phone },
  removeHandler,
}) {
  return (
    <li className={styles.contact} data-id={id}>
      <div>
        {name} {lastName}
      </div>
      <div>
        <span>📬</span>
        <p>{email}</p>
      </div>
      <div>
        <span>📞</span>
        <p>{phone}</p>
      </div>
      <button type="button" onClick={removeHandler}>
        🗑️
      </button>
    </li>
  );
}

export default ContactItem;

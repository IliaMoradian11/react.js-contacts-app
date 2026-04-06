import styles from "./ContactsList.module.css";
import { v7 } from "uuid";

function ContactsList({ contacts, setContacts }) {
  function removeHandler(event) {
    setContacts(() =>
      contacts.filter((contact) => {
        if (contact.id !== event.target.parentElement.dataset.id) {
          return true;
        }
      }),
    );
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Contacts List</h2>
      <ul
        className={
          contacts.length
            ? styles.contactsContainer
            : styles.contactsContainerEmpty
        }
      >
        {contacts.length ? (
          contacts.map((contact) => (
            <li className={styles.contact} key={v7()} data-id={contact.id}>
              <div>{contact.name}</div>
              <div>
                <span>📬</span>
                <p>{contact.email}</p>
              </div>
              <div>
                <span>📞</span>
                <p>{contact.phoneNumber}</p>
              </div>
              <button type="button" onClick={removeHandler}>
                🗑️
              </button>
            </li>
          ))
        ) : (
          <p className={styles.noContact}>No Contacts Yet!</p>
        )}
      </ul>
    </div>
  );
}

export default ContactsList;

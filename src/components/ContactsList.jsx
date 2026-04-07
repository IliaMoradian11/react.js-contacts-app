import ContactItem from "./ContactItem";
import styles from "./ContactsList.module.css";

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
        className={`${styles.contactsContainer} ${!contacts.length && styles.empty}`}
      >
        {contacts.length ? (
          contacts.map((contact) => (
            <ContactItem
              key={contact.id}
              contact={contact}
              removeHandler={removeHandler}
            />
          ))
        ) : (
          <p className={styles.noContact}>No Contacts Yet!</p>
        )}
      </ul>
    </div>
  );
}

export default ContactsList;

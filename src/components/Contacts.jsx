import { useState } from "react";
import { v7 as uuidv7 } from "uuid";

import styles from "./Contacts.module.css";
import Alert from "./Alert";
import forms from "../Constants/forms";

function Contacts({ contacts, setContacts }) {
  const [contact, setContact] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "",
  });
  const [alert, setAlert] = useState(["", 0]);

  function changeHandler(event) {
    const name = event.target.name;
    const value = event.target.value;
    setContact((contact) => ({ ...contact, [name]: value }));
  }

  function submitHandler(event) {
    event.preventDefault();
    if (contact.name && contact.lastName && contact.email && contact.phone) {
      setAlert(["", 0]);
      setContacts(() => [
        ...contacts,
        {
          ...contact,
          id: uuidv7(),
        },
      ]);
      setContact({
        name: "",
        lastName: "",
        email: "",
        phone: "",
      });
      document.activeElement.blur();
    } else {
      setAlert(["Please enter valid data!", alert[1] + 1]);
    }
  }

  return (
    <div className={styles.contacts}>
      <form>
        {forms.map((form) => (
          <input
            key={form.name}
            type={form.type}
            className={styles.input}
            placeholder={form.placeholder}
            onChange={changeHandler}
            value={contact[form.name]}
            name={form.name}
          />
        ))}
        <button type="submit" onClick={submitHandler}>
          Add Contact
        </button>
      </form>
      <Alert alert={alert} setAlert={setAlert} />
    </div>
  );
}

export default Contacts;
